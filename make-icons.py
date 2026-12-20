"""Puts the Feather Studio logo on the Android icon and start-up screen (run after `npx cap add android`)."""
import glob, os
from PIL import Image
RES = 'android/app/src/main/res'
ICON = Image.open('www/icon-512.png').convert('RGB')
SAFE = Image.open('www/icon-maskable-512.png').convert('RGB')
BG = ICON.getpixel((4, 4))
SIZES = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
for d, px in SIZES.items():
    folder = f'{RES}/mipmap-{d}'
    ICON.resize((px, px), Image.LANCZOS).save(f'{folder}/ic_launcher.png')
    # round version: same picture cut to a circle
    big = ICON.resize((px * 4, px * 4), Image.LANCZOS).convert('RGBA')
    mask = Image.new('L', big.size, 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).ellipse((0, 0, big.size[0] - 1, big.size[1] - 1), fill=255)
    big.putalpha(mask); big.resize((px, px), Image.LANCZOS).save(f'{folder}/ic_launcher_round.png')
    # adaptive icon foreground is 108dp: use the version with a safe margin
    fp = round(px * 108 / 48)
    SAFE.resize((fp, fp), Image.LANCZOS).save(f'{folder}/ic_launcher_foreground.png')
hexbg = '#%02x%02x%02x' % BG
open(f'{RES}/values/ic_launcher_background.xml', 'w').write(f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{hexbg}</color>\n</resources>\n')
# start-up screen: dark page with the logo in the middle
for f in glob.glob(f'{RES}/drawable*/splash.png'):
    w, h = Image.open(f).size
    canvas = Image.new('RGB', (w, h), BG)
    s = int(min(w, h) * 0.42)
    canvas.paste(ICON.resize((s, s), Image.LANCZOS), ((w - s) // 2, (h - s) // 2))
    canvas.save(f)
print('icons ready, background', hexbg)
