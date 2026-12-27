# Cuts a big map render into Leaflet tiles.
# Usage: python tools/tiles.py fullmap.png tiles   (needs: pip install pillow)
# Then update MAP.width / MAP.height / MAP.levels at the top of app.js with the printed values.
import sys, os, math
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src, out = sys.argv[1], sys.argv[2]
T = 512
im = Image.open(src).convert('RGBA')
W, H = im.size
levels = math.ceil(math.log2(max(W, H) / T))  # top level fits one tile
for L in range(levels, -1, -1):
    f = 2 ** (levels - L)
    lvl = im if f == 1 else im.resize((math.ceil(W / f), math.ceil(H / f)), Image.LANCZOS)
    w, h = lvl.size
    for x in range(math.ceil(w / T)):
        os.makedirs(f'{out}/{L}/{x}', exist_ok=True)
        for y in range(math.ceil(h / T)):
            t = lvl.crop((x*T, y*T, min((x+1)*T, w), min((y+1)*T, h)))
            if t.size != (T, T):
                pad = Image.new('RGBA', (T, T), (0, 0, 0, 0)); pad.paste(t, (0, 0)); t = pad
            t.save(f'{out}/{L}/{x}/{y}.webp', 'WEBP', quality=82, method=5)
    print('level', L, w, h)
print('levels', levels, 'size', W, H)
