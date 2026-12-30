#!/usr/bin/env python3
"""Ролик «Корни»: склейка 8 сцен vidIQ (src/s1..s8.mp4) + текст по языкам (kz, qq, ru).
Текст одобрен владельцем 30.12.2026 (tekst.md). Запуск: python3 build.py [kz qq ru]"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920
INTER = '/usr/share/fonts/opentype/inter/Inter-{}.otf'
HAFS = os.path.join(D, '..', '..', 'fonts', 'hafs.ttf')
AYAH = 'إِنَّ مَعَ الْعُسْرِ يُسْرًا'

T = {
 'kz': dict(l1=('Күтуден шаршадың ба —', 'мынаны көр.'), l2=('Ол үш жыл бойы', 'бос құмды суарды.'),
            l3=('Бірақ жер астында не болып жатқанын', 'ешкім көрмеді.'), stones='Шаршау. Қорқыныш. Қарыз.',
            l4='«Қанша жыл өтті, әлі құм. Таста».', l5='«Менің ісім — суару.\nНәтиже — Алладан».',
            l6=('Күн сайын.', 'Нәтижесіз.'), l7='«Уа, Алла, жеңілдет».',
            ayah='«Сөз жоқ, ауыртпалықпен бірге\nжеңілдік бар»', ref='«Иншира» сүресі, 94:6',
            l9=('Нәтиже әзірге көрінбесе —', 'тамыр өсіп жатыр.'), cta='Қазір кімге керек болса, соған жібер',
            handle='@nur_dua_kz'),
 'qq': dict(l1=('Күтиўден шаршадың ба —', 'мынаны көр.'), l2=('Ол үш жыл даўамында', 'бос қумды суўарды.'),
            l3=('Бирақ жер астында не болып атырғанын', 'ҳеш ким көрмеди.'), stones='Шаршаў. Қорқыў. Қарыз.',
            l4='«Сонша жыл өтти, еле де қум. Тасла».', l5='«Мениң исим — суўарыў.\nНәтийже — Аллаҳтан».',
            l6=('Ҳәр күни.', 'Нәтийжесиз.'), l7='«Аллаҳым, жеңиллет».',
            ayah='«Ҳақыйқатында, қыйыншылық пенен\nбирге жеңиллик бар»', ref='«Иншира» сүреси, 94:6',
            l9=('Нәтийже әзирше көринбесе —', 'тамыр өсип атыр.'), cta='Ҳәзир кимге керек болса, соған жибер',
            handle='@nur_dua_qq'),
 'ru': dict(l1=('Устал ждать —', 'посмотри это.'), l2=('Три года он поливал', 'пустой песок.'),
            l3=('Но никто не видел,', 'что происходит под землёй.'), stones='Усталость. Страх. Долги.',
            l4='«Столько лет — а тут один песок.\nБрось».', l5='«Моё дело — поливать.\nА результат — от Аллаха».',
            l6=('Каждый день.', 'Без результата.'), l7='«О Аллах, облегчи».',
            ayah='«Воистину, за тягостью\nнаступает облегчение»', ref='Коран, 94:6',
            l9=('Если результата пока не видно —', 'значит, растут корни.'), cta='Отправь тому, кому это сейчас нужно',
            handle='@nur_dua_ru'),
}

SCENES = [6.592, 6.592, 5.184, 6.592, 5.184, 5.184, 6.592, 9.44]
st = [sum(SCENES[:i]) for i in range(len(SCENES))]
TOTAL = sum(SCENES)


def font(w, s): return ImageFont.truetype(INTER.format(w), s)


def shadowed(img, draw_fn):
    sh = Image.new('L', (W, H), 0); draw_fn(ImageDraw.Draw(sh), True)
    sh = sh.filter(ImageFilter.GaussianBlur(10))
    dark = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dark.putalpha(sh.point(lambda v: int(v * .75)))
    img.alpha_composite(dark); draw_fn(ImageDraw.Draw(img), False)


def fit(d, text, f, maxw=980):
    while max(d.textlength(l, font=f) for l in text.split('\n')) > maxw and f.size > 30:
        f = ImageFont.truetype(f.path, f.size - 2)
    return f


def centered(d, y, text, f, fill, mask):
    f = fit(d, text, f)
    for line in text.split('\n'):
        w = d.textlength(line, font=f); d.text(((W - w) / 2, y), line, font=f, fill=255 if mask else fill)
        y += int(f.size * 1.25)
    return y


def title(lines, y=120):
    """Две строки: первая обычная, вторая жирная (как в образце)."""
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    a, b = lines
    def fn(d, m):
        yy = centered(d, y, a, font('Medium', 58), (255, 255, 255, 255), m)
        centered(d, yy + 4, b, font('Bold', 66), (255, 255, 255, 255), m)
    shadowed(img, fn); return img


def plain(text, y=140, size=60):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    shadowed(img, lambda d, m: centered(d, y, text, font('Bold', size), (255, 255, 255, 255), m)); return img


def bubble(text, y=70):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img); f = font('SemiBold', 46)
    lines = text.split('\n'); tw = max(d.textlength(l, font=f) for l in lines); lh = int(46 * 1.3)
    bw, bh = tw + 80, lh * len(lines) + 50; x0 = (W - bw) / 2
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle(
        (x0, y + 8, x0 + bw, y + bh + 8), 34, fill=(0, 0, 0, 110)); img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(12)))
    d.rounded_rectangle((x0, y, x0 + bw, y + bh), 34, fill=(255, 255, 255, 240))
    d.polygon([(W / 2 - 22, y + bh), (W / 2 + 22, y + bh), (W / 2, y + bh + 26)], fill=(255, 255, 255, 240))
    yy = y + 25
    for l in lines:
        w = d.textlength(l, font=f); d.text(((W - w) / 2, yy), l, font=f, fill=(25, 25, 30, 255)); yy += lh
    return img


def ayah_card(t):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    def fn(d, m):
        fa = ImageFont.truetype(HAFS, 104)
        w = d.textlength(AYAH, font=fa, direction='rtl', language='ar')
        d.text(((W - w) / 2, 80), AYAH, font=fa, direction='rtl', language='ar', fill=255 if m else (255, 255, 255, 255))
        yy = centered(d, 270, t['ayah'], font('SemiBold', 50), (255, 255, 255, 255), m)
        centered(d, yy + 14, t['ref'], font('SemiBold', 36), (255, 240, 210, 255), m)
    shadowed(img, fn); return img


def final(t):
    img = title(t['l9'], 120); d = ImageDraw.Draw(img); f = font('SemiBold', 34)
    w = d.textlength(t['cta'], font=f); x0 = (W - w) / 2 - 30
    d.rounded_rectangle((x0, 320, x0 + w + 60, 382), 31, fill=(255, 255, 255, 235))
    d.text((x0 + 30, 331), t['cta'], font=f, fill=(25, 25, 30, 255)); return img


def handle(t):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0)); f = font('SemiBold', 30)
    shadowed(img, lambda d, m: d.text(((W - d.textlength(t['handle'], font=f)) / 2, H - 120), t['handle'], font=f,
                                       fill=255 if m else (255, 255, 255, 190)))
    return img


def build(lang):
    t = T[lang]; out = os.path.join(D, 'out'); tmp = os.path.join(out, 'tmp_' + lang); os.makedirs(tmp, exist_ok=True)
    cards = [  # (картинка, начало, конец)
        (title(t['l1']), 0.3, 3.3), (title(t['l2']), 3.5, 6.4), (title(t['l3']), st[1] + .3, st[2] - .2),
        (plain(t['stones']), st[2] + .4, st[3] - .2), (bubble(t['l4']), st[3] + 1.2, st[4] - .15),
        (bubble(t['l5']), st[4] + .2, st[5] - .15), (title(t['l6']), st[5] + .3, st[6] - .2),
        (bubble(t['l7']), st[6] + .5, st[6] + 4.6), (ayah_card(t), st[7] + .2, st[7] + 4.8),
        (final(t), st[7] + 5.0, TOTAL - .05)]
    inputs, flt = [], []
    for i in range(8):
        inputs += ['-i', os.path.join(D, 'src', f's{i + 1}.mp4')]
    flt.append(''.join(f'[{i}:v]scale={W}:{H}:flags=lanczos,setsar=1,fps=30[v{i}];' for i in range(8)) +
               ''.join(f'[v{i}]' for i in range(8)) + 'concat=n=8:v=1:a=0[base]')
    cur = 'base'
    for k, (im, a, b) in enumerate(cards):
        p = os.path.join(tmp, f'c{k}.png'); im.save(p)
        inputs += ['-loop', '1', '-t', f'{TOTAL:.3f}', '-i', p]; n = 8 + k
        flt.append(f'[{n}:v]format=rgba,fade=t=in:st={a:.2f}:d=0.35:alpha=1,fade=t=out:st={b - .35:.2f}:d=0.35:alpha=1[o{k}];'
                   f'[{cur}][o{k}]overlay=0:0:enable=\'between(t,{a:.2f},{b:.2f})\'[x{k}]')
        cur = f'x{k}'
    hp = os.path.join(tmp, 'handle.png'); handle(t).save(hp)
    inputs += ['-loop', '1', '-t', f'{TOTAL:.3f}', '-i', hp]
    flt.append(f'[{8 + len(cards)}:v][{cur}]scale2ref[h][bb];[bb][h]overlay=0:0,format=yuv420p[vout]')
    dst = os.path.join(out, f'korni_{lang}.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-f', 'lavfi', '-t', f'{TOTAL:.3f}', '-i',
                    'anullsrc=r=44100:cl=stereo', '-filter_complex', ';'.join(flt), '-map', '[vout]',
                    '-map', f'{9 + len(cards)}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21',
                    '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', dst], check=True)
    print(dst, os.path.getsize(dst) // 1024, 'KB')


if __name__ == '__main__':
    for lang in (sys.argv[1:] or ['kz', 'qq', 'ru']):
        build(lang)
