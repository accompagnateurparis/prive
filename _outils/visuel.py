"""Visuels réseaux sociaux Gentleman sur mesure.
Usage :
  python3 visuel.py avant-apres IMG_AVANT "Texte avant" IMG_APRES "Texte après" sortie.jpg [fr|en]
  python3 visuel.py citation IMG "Grand texte" "Petit texte (source)" sortie.jpg
  python3 visuel.py simple IMG "SURTITRE" "Titre" sortie.jpg
Format 1080x1350 (Instagram/Facebook portrait). Images : ../img/*.jpg du site ou _outils/images/*.
"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
D = os.path.dirname(os.path.abspath(__file__))
f = lambda n, s: ImageFont.truetype(os.path.join(D, 'fonts', n + '.ttf'), s)
W, H = 1080, 1350; GOLD = (200, 169, 106); CREAM = (246, 241, 232)
def cover(im, w, h):
    r = max(w / im.width, h / im.height); im = im.resize((int(im.width * r) + 1, int(im.height * r) + 1), Image.LANCZOS)
    x = (im.width - w) // 2; y = (im.height - h) // 2; return im.crop((x, y, x + w, y + h))
def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines
def header(d, txt='GENTLEMAN SUR MESURE  ·  ACCOMPAGNATEURPARIS.FR'):
    d.rectangle([0, 0, W, 70], fill=(8, 10, 16, 170)); d.text((60, 20), txt, font=f('inter-latin-500-normal', 22), fill=GOLD)
def avant_apres(a, ta, b, tb, out, lang='fr'):
    la, lb = ('AVANT', 'APRÈS') if lang == 'fr' else ('BEFORE', 'AFTER')
    A = ImageEnhance.Brightness(ImageEnhance.Color(cover(Image.open(a).convert('RGB'), W, H // 2)).enhance(0.35)).enhance(0.8)
    B = cover(Image.open(b).convert('RGB'), W, H // 2)
    im = Image.new('RGB', (W, H)); im.paste(A, (0, 0)); im.paste(B, (0, H // 2)); d = ImageDraw.Draw(im, 'RGBA')
    for y0, lab, txt in [(0, la, ta), (H // 2, lb, tb)]:
        lines = wrap(d, txt, f('cormorant-garamond-latin-500-italic', 60), W - 120); hh = 80 + 66 * len(lines)
        d.rectangle([0, y0 + H // 2 - hh, W, y0 + H // 2], fill=(8, 10, 16, 150))
        d.text((60, y0 + H // 2 - hh + 20), lab, font=f('inter-latin-500-normal', 26), fill=GOLD)
        for i, ln in enumerate(lines): d.text((60, y0 + H // 2 - hh + 56 + 66 * i), ln, font=f('cormorant-garamond-latin-500-italic', 60), fill=CREAM)
    d.line([(0, H // 2), (W, H // 2)], fill=GOLD, width=4); header(d); im.save(out, quality=90)
def citation(img, big, small, out):
    im = ImageEnhance.Brightness(cover(Image.open(img).convert('RGB'), W, H)).enhance(0.55); d = ImageDraw.Draw(im, 'RGBA')
    d.rectangle([0, 0, W, H], fill=(8, 10, 16, 90)); header(d)
    lines = wrap(d, big, f('cormorant-garamond-latin-600-normal', 92), W - 160); y = H // 2 - len(lines) * 50
    d.line([(80, y - 40), (160, y - 40)], fill=GOLD, width=3)
    for i, ln in enumerate(lines): d.text((80, y + i * 100), ln, font=f('cormorant-garamond-latin-600-normal', 92), fill=CREAM)
    for i, ln in enumerate(wrap(d, small, f('inter-latin-500-normal', 28), W - 160)): d.text((80, y + len(lines) * 100 + 40 + i * 40), ln, font=f('inter-latin-500-normal', 28), fill=GOLD)
    im.save(out, quality=90)
def simple(img, eb, title, out):
    im = cover(Image.open(img).convert('RGB'), W, H); d = ImageDraw.Draw(im, 'RGBA'); header(d)
    lines = wrap(d, title, f('cormorant-garamond-latin-500-italic', 72), W - 120); hh = 110 + 80 * len(lines)
    d.rectangle([0, H - hh, W, H], fill=(8, 10, 16, 165)); d.text((60, H - hh + 30), eb, font=f('inter-latin-500-normal', 26), fill=GOLD)
    for i, ln in enumerate(lines): d.text((60, H - hh + 70 + 80 * i), ln, font=f('cormorant-garamond-latin-500-italic', 72), fill=CREAM)
    im.save(out, quality=90)
if __name__ == '__main__':
    m = sys.argv[1]
    if m == 'avant-apres': avant_apres(*sys.argv[2:7], *(sys.argv[7:8] or ['fr']))
    elif m == 'citation': citation(*sys.argv[2:6])
    elif m == 'simple': simple(*sys.argv[2:6])
