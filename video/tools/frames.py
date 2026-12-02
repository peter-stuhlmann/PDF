"""Zeigt Start-Frame, Dauer und Sprungmarken (globale Frames) aller Szenen – hilfreich für Standbilder."""
import json, math, sys
from pathlib import Path
T = json.loads((Path(__file__).resolve().parent.parent / 'src/generated/timing.json').read_text(encoding='utf-8'))
FPS = 60; acc = 0
for k, sc in T.items():
    d = math.ceil((sc['lead'] + sc['duration'] + sc['tail']) * FPS)
    cues = {c: acc + round((sc['lead'] + v) * FPS) for c, v in sc['cues'].items()}
    if len(sys.argv) < 2 or k in sys.argv[1:]:
        print(k, acc, d, cues)
    acc += d
print('gesamt', acc, f'{acc / FPS:.1f}s')
