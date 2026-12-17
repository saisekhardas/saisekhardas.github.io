# Branding tiles: every logo centred on a 4:3 tile (its own background colour, or light/dark for transparent ones);
# photo mockups are cropped to fill the tile. Writes grid (560x420) and full (1280x960) webp files.
# Usage (needs Python + Pillow): python tools/make-logo-tiles.py "<folder with logos>" public/assets/creatives/branding
# Sources: D:\Me\Portfolio\Some Sample Works\Logos and ...\Business Card. Mockup photos fill the tile: add their slug to FILL.
import sys, os
from PIL import Image, ImageOps, ImageChops

Image.MAX_IMAGE_PIXELS = None
src_dir, out_dir = sys.argv[1], sys.argv[2]
FILL = {'arvaani-logo-mockup-1', 'arvaani-logo-mockup-2', 'arvaani-logo-mockup-3', 'mockup', 'digital-narada-final-logo-04'}

def slug(name):
    import re
    s = re.sub(r'\.[A-Za-z]+$', '', name).lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def tile(im, W, H, key):
    im = im.convert('RGBA')
    if key in FILL:
        return ImageOps.fit(im.convert('RGB'), (W, H), Image.LANCZOS)
    corner = im.getpixel((2, 2))
    if corner[3] >= 250:
        bg = corner[:3]
        # trim the empty background around the logo, so every logo shows at a similar size
        diff = ImageChops.difference(im.convert('RGB'), Image.new('RGB', im.size, bg)).convert('L').point(lambda v: 255 if v > 40 else 0)
        bb = diff.getbbox()
        if bb:
            pad = int(max(im.size) * 0.01)
            im = im.crop((max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad)))
    else:
        # transparent: light tile for dark logos, dark tile for light logos
        bb = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
        if bb:
            im = im.crop(bb)
        small = im.resize((64, 64))
        px = [p for p in small.get_flattened_data() if p[3] > 128]
        lum = sum(0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2] for p in px) / max(len(px), 1) / 255
        bg = (17, 17, 20) if lum > 0.72 else (244, 242, 238)
    canvas = Image.new('RGB', (W, H), bg)
    box = im.copy()
    box.thumbnail((int(W * 0.74), int(H * 0.66)), Image.LANCZOS)
    # small logos would otherwise stay tiny: scale up to the box
    r = min(W * 0.74 / box.width, H * 0.66 / box.height)
    if r > 1.02:
        box = im.resize((max(1, int(im.width * min(W * 0.74 / im.width, H * 0.66 / im.height))),
                         max(1, int(im.height * min(W * 0.74 / im.width, H * 0.66 / im.height)))), Image.LANCZOS)
    canvas.paste(box, ((W - box.width) // 2, (H - box.height) // 2), box)
    return canvas

os.makedirs(os.path.join(out_dir, 'full'), exist_ok=True)
for name in sorted(os.listdir(src_dir)):
    if not name.lower().endswith(('.png', '.jpg', '.jpeg')):
        continue
    key = slug(name)
    im = Image.open(os.path.join(src_dir, name))
    if max(im.size) > 4000:
        im.thumbnail((4000, 4000), Image.LANCZOS)
    tile(im, 560, 420, key).save(os.path.join(out_dir, key + '.webp'), 'WEBP', quality=82, method=6)
    tile(im, 1280, 960, key).save(os.path.join(out_dir, 'full', key + '.webp'), 'WEBP', quality=84, method=6)
    print(key)
