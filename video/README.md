# GA4-Setup-Video

Erklärvideo zum Merkblatt `../ga4_setup_merkblatt.html`, gebaut mit [Remotion](https://remotion.dev).
Die Google-Oberflächen sind nachgebaut („Ghost UI“): Relevante Buttons und Menüs sind originalgetreu,
alles andere ist nur als graue Platzhalter angedeutet.

## Ablauf

```bash
npm install                 # einmalig
python tts/generate.py      # Sprechertext vertonen (nur geänderte Szenen)
npm run studio              # Vorschau im Browser
npm run render              # MP4 nach out/ga4-setup.mp4
```

## Text ändern

Der Sprechertext steht in `tts/script.json`. Marker wie `[[enable]]` stehen direkt vor dem Wort,
bei dem eine Aktion passieren soll (z. B. der Klick auf „Enable“). Nach einer Textänderung
`python tts/generate.py` ausführen: Länge der Szene, Klick-Zeitpunkte und Untertitel passen sich an.

## Stimme

Entwurf: kostenlose Microsoft-Neuralstimme über `edge-tts` (`de-DE-TanjaNeural`).
Für die finale Version wird `tts/generate.py` gegen ElevenLabs (Eleven v4) getauscht;
Szenen und Timing bleiben unverändert.

## Struktur

- `src/scenes/` – eine Datei pro Szene (Intro, Überblick, Schritt 1–5, Sicherheit, Outro)
- `src/ui/gcp.tsx`, `src/ui/ga.tsx` – nachgebaute Cloud-Console- und GA4-Screens
- `src/fx/` – Kamera/Browser, Cursor, Spotlight, Callouts, Untertitel, Fortschrittsleiste
- `tools/frames.py` – zeigt Start-Frames aller Szenen und Sprungmarken (für Standbilder)
