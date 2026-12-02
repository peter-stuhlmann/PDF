"""Prüft eine PNG-Sequenz auf periodisches Einzelbild-Springen eines Bildausschnitts.
Aufruf: python tools/check_jitter.py <ordner> x y w h"""
import glob, sys, numpy as np
from PIL import Image
d, x, y, w, h = sys.argv[1], *map(int, sys.argv[2:6])
fs = sorted(glob.glob(f'{d}/*.png'))
fr = [np.asarray(Image.open(p).convert('L')).astype(int)[y:y + h, x:x + w] for p in fs]
spk = [k for k in range(1, len(fr)) if np.abs(fr[k] - fr[k - 1]).max() > 30]
print(f'{len(fr)} Bilder, Sprünge bei:', spk[:40])
