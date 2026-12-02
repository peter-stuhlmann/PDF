"""Prüft die Aussprache indirekt: Jeder Audio-Abschnitt wird per ElevenLabs Speech-to-Text
transkribiert und Wort für Wort mit dem Skript (Anzeige-Text) verglichen.
Abweichungen deuten auf falsch ausgesprochene oder verschluckte Begriffe hin.

Aufruf: python tools/check_pronunciation.py --env-file <pfad> [szene ...]
"""
import difflib, json, re, sys, urllib.error, urllib.request, uuid
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tts'))
from generate import load_key, parse, split_segments  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
args = sys.argv[1:]
env_file = None
if '--env-file' in args:
    i = args.index('--env-file'); env_file = args[i + 1]; del args[i:i + 2]
key = load_key(env_file)
spec = json.loads((ROOT / 'tts/script.json').read_text(encoding='utf-8'))


def stt(path):
    b = uuid.uuid4().hex
    body = (f'--{b}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n'
            f'--{b}\r\nContent-Disposition: form-data; name="language_code"\r\n\r\ndeu\r\n'
            f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n').encode() \
        + path.read_bytes() + f'\r\n--{b}--\r\n'.encode()
    req = urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text', data=body, method='POST',
                                 headers={'xi-api-key': key, 'Content-Type': f'multipart/form-data; boundary={b}'})
    return json.load(urllib.request.urlopen(req, timeout=120)).get('text', '')


def norm(s):
    s = s.lower().replace('&', ' and ').replace('-', ' ')
    return re.findall(r'[a-zäöüß0-9@]+', s)


issues = 0
for scene in spec['scenes']:
    if args and scene['id'] not in args:
        continue
    for i, (raw, _) in enumerate(split_segments(scene['text'], spec['pause'], spec['pauseLong'])):
        want, _ = parse(raw)
        got = stt(ROOT / 'public/audio' / f"{scene['id']}_{i}.mp3")
        a, b = norm(want), norm(got)
        diff = [d for d in difflib.ndiff(a, b) if d[0] in '+-']
        if diff:
            issues += 1
            print(f"[{scene['id']}_{i}]\n  Skript: {want}\n  Gehört: {got}\n  Abweichung: {' '.join(diff)}")
print(f'\n{issues} Abschnitte mit Abweichungen')
