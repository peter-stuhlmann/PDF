"""Sucht im fertigen Video nach Einzelbild-Flackern in einem ruhigen Bildausschnitt
(z. B. Fortschrittsleiste): ein Bild weicht ab, das nächste ist wieder wie vorher.

Aufruf: python tools/check_flicker.py video.mp4 [x y w h]   (Koordinaten im Video; Standard: Leiste bei 720p)
"""
import collections, subprocess, sys
import numpy as np, imageio_ffmpeg

path = sys.argv[1]
x, y, w, h = map(int, sys.argv[2:6]) if len(sys.argv) >= 6 else (420, 10, 440, 50)
ff = imageio_ffmpeg.get_ffmpeg_exe()
p = subprocess.Popen([ff, '-v', 'error', '-i', path, '-vf', f'crop={w}:{h}:{x}:{y}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'],
                     stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
fr = []
while True:
    b = p.stdout.read(w * h)
    if len(b) < w * h:
        break
    fr.append(np.frombuffer(b, np.uint8).reshape(h, w).astype(np.int16))
hits = []
for k in range(1, len(fr) - 1):
    a, b, c = fr[k - 1], fr[k], fr[k + 1]
    # Einzelbild-Ausreißer: b weicht deutlich ab, a und c sind (fast) gleich
    if np.abs(b - a).max() > 30 and np.abs(c - a).max() <= 12:
        hits.append(k)
print(f'{len(fr)} Bilder geprüft, {len(hits)} Einzelbild-Ausreißer')
if hits:
    print('  Abstände:', collections.Counter(np.diff(hits)).most_common(4))
    print('  erste (s):', [round(k / 60, 2) for k in hits[:15]])
