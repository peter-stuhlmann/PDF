"""Sucht im gerenderten Video Frames, in denen Inhalte über den rechten Rand des Browserfensters
ragen bzw. Browserleiste und Inhalt nicht bündig abschließen (z. B. Zuschnitt-Fehler, Flackern).

Aufruf:  python tools/check_edges.py out/video.mp4 [bis_sekunde]
Benötigt: pip install numpy imageio-ffmpeg
"""
import subprocess, sys
import numpy as np, imageio_ffmpeg

path = sys.argv[1]
until = float(sys.argv[2]) if len(sys.argv) > 2 else 1e9
ff = imageio_ffmpeg.get_ffmpeg_exe()
probe = subprocess.run([ff, '-i', path], capture_output=True, text=True).stderr
w, h = map(int, __import__('re').search(r', (\d{3,4})x(\d{3,4})', probe).groups())
FPS = 20
p = subprocess.Popen([ff, '-v', 'error', '-i', path, '-vf', f'fps={FPS}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
hits, i = [], 0
while True:
    buf = p.stdout.read(w * h)
    if len(buf) < w * h or i / FPS > until:
        break
    a = np.frombuffer(buf, np.uint8).reshape(h, w); i += 1
    ys = np.arange(h // 24, h - h // 24, 2)
    rows = a[ys, w // 2:] >= 70
    has = rows.any(1)
    if has.sum() < len(ys) * 0.6:
        continue  # kein Browserfenster im Bild
    edge = w // 2 + (rows.shape[1] - 1 - np.argmax(rows[:, ::-1], 1))
    e = edge[has]; med = int(np.median(e))
    if med < w * 0.85:
        continue
    d = e - med
    bad = (np.abs(d) >= 2) & (np.abs(d) <= w // 90)
    # einzelne Zeilen an den abgerundeten Ecken ignorieren; auffällig sind zusammenhängende Bereiche
    if bad.sum() >= 12:
        hits.append((round(i / FPS, 2), med, int(d[bad].min()), int(d[bad].max()), int(bad.sum())))
print(f'{i} Frames geprüft, {len(hits)} auffällig')
for x in hits[:50]:
    print('  t=%6.2fs  Rand=%d  Abweichung %d..%d px  (%d Zeilen)' % x)
