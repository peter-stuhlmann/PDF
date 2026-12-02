"""Vertont tts/script.json und erzeugt Timing + Untertiteldateien.

Sprechertext-Syntax in script.json:
  [[cue]]  Sprungmarke direkt vor dem Wort, bei dem eine Aktion passiert (z. B. ein Klick)
  /        kurze Pause  (script.json: "pause")
  //       lange Pause  (script.json: "pauseLong")

Aussprache: "pronounce" in script.json ersetzt Begriffe nur im GESPROCHENEN Text
(z. B. "JSON" → "Jason"). Untertitel und Sprungmarken behalten die richtige Schreibweise.

Anbieter ("provider" in script.json):
  elevenlabs  – finale Stimme (Eleven v4). API-Key aus Umgebungsvariable ELEVENLABS_API_KEY
                oder per  --env-file <pfad>  (Datei mit ELEVENLABS_API_KEY=...).
  edge        – kostenlose Entwurfsstimme (edge-tts)

Bereits erzeugte Szenen werden wiederverwendet (Hash über Text, Stimme, Modell, Aussprache, Pausen).
Ein Render in anderer Auflösung (720p → 4K) nutzt daher exakt dieselben Audiodateien.

Erzeugt:
  public/audio/<szene>_<n>.mp3     Audio je Abschnitt
  src/generated/timing.json        Abschnitte, Sprungmarken, Untertitel, Szenen-Dauer
  out/untertitel/ga4-setup.de.srt  Untertitel (Deutsch) für das ganze Video
  out/untertitel/ga4-setup.de.vtt

Aufruf:  python tts/generate.py [--env-file PFAD] [--force] [szenen-id ...]
"""
import asyncio
import base64
import hashlib
import json
import math
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "tts" / "script.json"
AUDIO_DIR = ROOT / "public" / "audio"
TIMING = ROOT / "src" / "generated" / "timing.json"
SUB_DIR = ROOT / "out" / "untertitel"
CUE_RE = re.compile(r"\[\[(\w+)\]\]")
FPS = 60
DEFAULT_LEAD = 0.5
DEFAULT_TAIL = 1.0


# --------------------------------------------------------------------------- Text
def parse(text: str):
    """Entfernt [[cue]]-Marker; liefert bereinigten Text + Zeichenpositionen der Cues."""
    cues, clean, pos = {}, [], 0
    for m in CUE_RE.finditer(text):
        clean.append(text[pos:m.start()])
        cues[m.group(1)] = len("".join(clean))
        pos = m.end()
    clean.append(text[pos:])
    return "".join(clean).strip(), cues


def split_segments(text: str, pause: float, pause_long: float):
    """Zerlegt den Text an / bzw. // in Abschnitte; liefert [(text, pause_danach)]."""
    parts = re.split(r"\s*(//|/)\s*", text.strip())
    segs = []
    for i in range(0, len(parts), 2):
        sep = parts[i + 1] if i + 1 < len(parts) else None
        segs.append((parts[i], pause_long if sep == "//" else pause if sep == "/" else 0.0))
    return segs


def to_spoken(display: str, pronounce: dict):
    """Wendet die Aussprache-Liste an. Liefert gesprochenen Text und eine Abbildung
    Anzeige-Position → Position im gesprochenen Text."""
    if not pronounce:
        return display, list(range(len(display) + 1))
    keys = sorted(pronounce, key=len, reverse=True)
    rx = re.compile(r"(?<![A-Za-z0-9])(" + "|".join(re.escape(k) for k in keys) + r")(?![A-Za-z0-9])")
    out, dmap, i = [], [], 0
    for m in rx.finditer(display):
        for ch in display[i:m.start()]:
            dmap.append(sum(map(len, out)))
            out.append(ch)
        start = sum(map(len, out))
        dmap += [start] * (m.end() - m.start())
        out.append(pronounce[m.group(1)])
        i = m.end()
    for ch in display[i:]:
        dmap.append(sum(map(len, out)))
        out.append(ch)
    dmap.append(sum(map(len, out)))
    return "".join(out), dmap


# --------------------------------------------------------------------------- Anbieter
def load_key(env_file):
    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key and env_file:
        txt = Path(env_file).read_text(encoding="utf-8")
        m = re.search(r"^\s*ELEVENLABS_API_KEY\s*=\s*[\"']?([^\"'\r\n]+)", txt, re.M)
        key = m.group(1).strip() if m else None
    if not key:
        sys.exit("ELEVENLABS_API_KEY fehlt (Umgebungsvariable oder --env-file).")
    return key


def synth_elevenlabs(text: str, spec, key: str, mp3: Path):
    """Liefert (Startzeit je Zeichen, Endzeit je Zeichen, Dateidauer)."""
    el = spec["elevenlabs"]
    body = {"text": text, "model_id": el["model"]}
    if el.get("voice_settings"):
        body["voice_settings"] = el["voice_settings"]
    url = f'https://api.elevenlabs.io/v1/text-to-speech/{el["voice_id"]}/with-timestamps?output_format=mp3_44100_128'
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method="POST",
                                 headers={"xi-api-key": key, "Content-Type": "application/json"})
    try:
        d = json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e:
        sys.exit(f"ElevenLabs-Fehler {e.code}: {e.read().decode()[:300]}")
    audio = base64.b64decode(d["audio_base64"])
    mp3.write_bytes(audio)
    al = d.get("alignment") or d.get("normalized_alignment")
    starts, ends = al["character_start_times_seconds"], al["character_end_times_seconds"]
    if len(starts) != len(text):  # Sicherheitsnetz: Länge an Text angleichen
        starts = (starts + [starts[-1]] * len(text))[:len(text)]
        ends = (ends + [ends[-1]] * len(text))[:len(text)]
    return starts, ends, len(audio) * 8 / 128000


async def synth_edge(text: str, spec, mp3: Path):
    import edge_tts
    comm = edge_tts.Communicate(text, spec["voice"], rate=spec.get("rate", "+0%"), boundary="WordBoundary")
    words, size = [], 0
    with open(mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"]); size += len(ch["data"])
            elif ch["type"] == "WordBoundary":
                words.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
    # Wortzeiten auf Zeichen umlegen
    starts, ends, cur = [0.0] * len(text), [0.0] * len(text), 0
    low = text.lower()
    for w, s, e in words:
        idx = low.find(w.lower(), cur)
        if idx < 0:
            continue
        for k in range(idx, idx + len(w)):
            starts[k], ends[k] = s, e
        cur = idx + len(w)
    last = 0.0
    for k in range(len(text)):  # Lücken (Leerzeichen, Satzzeichen) auffüllen
        if starts[k] == 0.0 and k > 0:
            starts[k], ends[k] = last, last
        last = ends[k] or last
    return starts, ends, size / 6000


# --------------------------------------------------------------------------- Timing
def time_at(starts, text, q):
    """Startzeit des ersten Nicht-Leerzeichens ab Position q im gesprochenen Text."""
    while q < len(text) and text[q].isspace():
        q += 1
    return starts[min(q, len(starts) - 1)] if starts else 0.0


def group_captions(tokens, end_time: float, max_words=9):
    clauses, cur = [], []
    for tok in tokens:
        cur.append(tok)
        if tok["text"][-1] in ".:,?!" or tok["text"] == "–":
            clauses.append(cur); cur = []
    if cur:
        clauses.append(cur)
    merged = []
    for cl in clauses:
        if merged and (len(merged[-1]) <= 3 or len(cl) <= 2) and len(merged[-1]) + len(cl) <= max_words \
                and merged[-1][-1]["text"][-1] not in ".?!":
            merged[-1] = merged[-1] + cl
        else:
            merged.append(cl)
    groups = []
    for cl in merged:
        parts = -(-len(cl) // max_words)
        size = -(-len(cl) // parts)
        groups += [cl[i:i + size] for i in range(0, len(cl), size)]
    return [{"start": g[0]["t"], "end": round(groups[i + 1][0]["t"] if i + 1 < len(groups) else end_time, 3), "words": g}
            for i, g in enumerate(groups)]


async def build_scene(scene, spec, key):
    sid = scene["id"]
    for old in AUDIO_DIR.glob(f"{sid}_*.mp3"):
        old.unlink()
    segments, cues, captions, t = [], {}, [], 0.0
    for i, (raw, gap) in enumerate(split_segments(scene["text"], spec["pause"], spec["pauseLong"])):
        display, cue_pos = parse(raw)
        spoken, dmap = to_spoken(display, spec.get("pronounce", {}))
        mp3 = AUDIO_DIR / f"{sid}_{i}.mp3"
        if spec["provider"] == "elevenlabs":
            starts, ends, file_dur = synth_elevenlabs(spoken, spec, key, mp3)
        else:
            starts, ends, file_dur = await synth_edge(spoken, spec, mp3)
        # maßgeblich ist das Ende des letzten gesprochenen Lauts (nachfolgende Stille zählt nicht)
        spoken_end = max((e for c, e in zip(spoken, ends) if not c.isspace()), default=file_dur)
        dur = min(file_dur, spoken_end + 0.2)
        for k, p in cue_pos.items():
            cues[k] = round(t + time_at(starts, spoken, dmap[p]), 3)
        tokens = [{"text": m.group(0), "t": round(t + time_at(starts, spoken, dmap[m.start()]), 3)}
                  for m in re.finditer(r"\S+", display)]
        captions += group_captions(tokens, t + dur)
        segments.append({"file": mp3.name, "start": round(t, 3), "duration": round(dur, 3), "spoken": spoken})
        t += dur + gap
    duration = segments[-1]["start"] + segments[-1]["duration"]
    return {"duration": round(duration, 3), "segments": segments, "cues": cues, "captions": captions}


# --------------------------------------------------------------------------- Untertitel
def fmt_time(sec: float, sep: str):
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02}{sep}{ms:03}"


def write_subtitles(timing, order):
    SUB_DIR.mkdir(parents=True, exist_ok=True)
    cues, scene_start = [], 0.0
    for sid in order:
        sc = timing[sid]
        frames = math.ceil((sc["lead"] + sc["duration"] + sc["tail"]) * FPS)
        for c in sc["captions"]:
            text = " ".join(w["text"] for w in c["words"])
            start = scene_start + sc["lead"] + c["start"]
            end = min(scene_start + sc["lead"] + c["end"], start + 6.0)
            cues.append((start, max(end - 0.05, start + 0.4), text))
        scene_start += frames / FPS
    srt = "\n".join(f"{i}\n{fmt_time(a, ',')} --> {fmt_time(b, ',')}\n{txt}\n" for i, (a, b, txt) in enumerate(cues, 1))
    vtt = "WEBVTT\n\n" + "\n".join(f"{fmt_time(a, '.')} --> {fmt_time(b, '.')}\n{txt}\n" for a, b, txt in cues)
    (SUB_DIR / "ga4-setup.de.srt").write_text(srt, encoding="utf-8")
    (SUB_DIR / "ga4-setup.de.vtt").write_text(vtt, encoding="utf-8")
    return len(cues), scene_start


# --------------------------------------------------------------------------- Hauptprogramm
async def main():
    args = sys.argv[1:]
    env_file = None
    if "--env-file" in args:
        i = args.index("--env-file"); env_file = args[i + 1]; del args[i:i + 2]
    force = "--force" in args
    only = {a for a in args if not a.startswith("--")}

    spec = json.loads(SCRIPT.read_text(encoding="utf-8"))
    key = load_key(env_file) if spec["provider"] == "elevenlabs" else None
    voice_sig = json.dumps(spec.get("elevenlabs") if spec["provider"] == "elevenlabs" else [spec.get("voice"), spec.get("rate")], sort_keys=True)
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMING.parent.mkdir(parents=True, exist_ok=True)
    timing = json.loads(TIMING.read_text(encoding="utf-8")) if TIMING.exists() else {}

    for scene in spec["scenes"]:
        sid = scene["id"]
        sig = f'v3|{spec["provider"]}|{voice_sig}|{json.dumps(spec.get("pronounce", {}), sort_keys=True)}|{spec["pause"]}|{spec["pauseLong"]}|{scene["text"]}'
        h = hashlib.sha1(sig.encode()).hexdigest()
        old = timing.get(sid, {})
        cached = old.get("hash") == h and all((AUDIO_DIR / s["file"]).exists() for s in old.get("segments", [{"file": "-"}]))
        if cached and not force and not (only and sid in only):
            entry = old
            print(f"  = {sid} (unverändert, vorhandenes Audio)")
        else:
            entry = await build_scene(scene, spec, key)
            entry["hash"] = h
            print(f"  + {sid}: {entry['duration']:.1f}s in {len(entry['segments'])} Abschnitten")
        entry["lead"] = scene.get("lead", DEFAULT_LEAD)
        entry["tail"] = scene.get("tail", DEFAULT_TAIL)
        timing[sid] = entry

    order = [s["id"] for s in spec["scenes"]]
    timing = {k: timing[k] for k in order}
    TIMING.write_text(json.dumps(timing, ensure_ascii=False, indent=1), encoding="utf-8")
    n, total = write_subtitles(timing, order)
    print(f"Videolänge: {total:.1f}s ({int(total // 60)}:{int(total % 60):02d}), {n} Untertitel → {SUB_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
