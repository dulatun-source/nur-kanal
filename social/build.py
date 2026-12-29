#!/usr/bin/env python3
"""Посты @nur_dua_kz → Instagram/TikTok: python3 social/build.py 2026-12-29 [2026-12-30 ...]
Для каждого дня: social/media/<дата>/<слот>/1.jpg… + social/media/<дата>/plan.json
(время, подпись, картинки или видео). Ночное аудио 22:00 не берётся (решение владельца)."""
import json, os, sys, glob, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import post, autopost, tags
from PIL import Image

def clean(t):  # маркеры ~…~ из Telegram в подписи не нужны
    return '\n'.join(l[1:-1] if len(l) > 2 and l.startswith('~') and l.endswith('~') else l for l in t.split('\n'))

def pad(src, dst):
    """Ролик для Instagram/TikTok: кадр уменьшается на 5 % (1000 px) и ставится по центру 1080×1920
    на фон цвета края самого ролика — поля почти незаметны (выбор владельца 29.12.2026,
    прежний вариант 880 px сверху оставлял пустоту). Telegram — без изменений."""
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src) and os.path.getmtime(dst) >= os.path.getmtime(__file__): return
    px = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-frames:v', '1', '-vf', 'crop=1:1:4:4',
                         '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout[:3]
    color = '0x%02x%02x%02x' % tuple(px) if len(px) == 3 else '0x040306'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf',
                    f'scale=1000:-2,pad=1080:1920:40:(oh-ih)/2:color={color},setsar=1',
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p',
                    '-c:a', 'copy', '-movflags', '+faststart', dst], check=True)

def day(d):
    out = os.path.join(ROOT, 'social', 'media', d); os.makedirs(out, exist_ok=True)
    plan, jobs = [], []
    for s in autopost.slots(d):
        p = post.find('kz', d, s)
        if not p: continue
        cap = tags.add(p['caption'], p['id'], 'kz', 2200)
        dst = os.path.join(out, s.replace(':', ''))
        os.makedirs(dst, exist_ok=True)
        if p['type'] == 'card':
            png = glob.glob(os.path.join(ROOT, 'out', 'kz', f"{d}_{s.replace(':','')}_{p['id']}.png"))
            if not png: print('нет карточки', d, s); continue
            Image.open(png[0]).convert('RGB').save(os.path.join(dst, '1.jpg'), quality=92)
        else:
            for f in glob.glob(os.path.join(dst, '*.jpg')): os.remove(f)
            jobs.append({'out': dst, 'text': p['caption'], 'night': s >= '12'})
        plan.append({'time': s, 'id': p['id'], 'title': clean(p['caption'].split('\n')[0])[:90], 'caption': clean(cap), 'dir': os.path.relpath(dst, ROOT)})
    # старые посты канала (social/archive.json) — по 6 в день в свободные слоты
    # выключено владельцем 29.12.2026: «сделай точно как в тг каналах, много постов не надо»
    for a in []:
        if a['date'] != d: continue
        if 'folder' in a:
            f = os.path.join(a['folder'], a['name'] + '_kz.mp4'); cap = json.load(open(os.path.join(ROOT, a['folder'], 'captions.json'))).get('kz')
            if cap: plan.append({'time': a['time'], 'id': a['id'], 'title': clean(cap.split('\n')[0])[:90], 'caption': clean(cap), 'video': f})
            continue
        p = post.find('kz', a['src_date'], a['src_slot'])
        cap = tags.add(p['caption'], p['id'], 'kz', 2200)
        dst = os.path.join(out, 'a' + a['time'].replace(':', '')); os.makedirs(dst, exist_ok=True)
        for f in glob.glob(os.path.join(dst, '*.jpg')): os.remove(f)
        if p['type'] == 'card':
            png = glob.glob(os.path.join(ROOT, 'out', 'kz', f"{a['src_date']}_{a['src_slot'].replace(':','')}_{p['id']}.png"))
            if not png: print('нет карточки', a); continue
            Image.open(png[0]).convert('RGB').save(os.path.join(dst, '1.jpg'), quality=92)
        else:
            jobs.append({'out': dst, 'text': p['caption'], 'night': a['src_slot'] >= '12'})
        plan.append({'time': a['time'], 'id': p['id'], 'title': clean(p['caption'].split('\n')[0])[:90], 'caption': clean(cap), 'dir': os.path.relpath(dst, ROOT)})
    for v in json.load(open(os.path.join(ROOT, 'video', 'schedule.json'))):
        if v['date'] != d: continue
        f = os.path.join(v['folder'], f"{v['name']}_kz.mp4"); c = os.path.join(ROOT, v['folder'], 'captions.json')
        if not os.path.exists(os.path.join(ROOT, f)) or not os.path.exists(c): continue
        cap = json.load(open(c)).get('kz')
        if not cap: continue
        sv = os.path.join(out, 'v' + v['time'].replace(':', '') + '.mp4'); pad(os.path.join(ROOT, f), sv)
        plan.append({'time': v['time'], 'id': v['name'], 'title': clean(cap.split('\n')[0])[:90], 'caption': clean(cap), 'video': os.path.relpath(sv, ROOT)})
    if jobs:
        jf = os.path.join(out, '_job.json'); json.dump(jobs, open(jf, 'w'), ensure_ascii=False)
        subprocess.run(['node', os.path.join(ROOT, 'social', 'slides.js'), jf], check=True); os.remove(jf)
    for e in plan:
        if 'dir' in e: e['images'] = sorted(os.path.relpath(f, ROOT) for f in glob.glob(os.path.join(ROOT, e.pop('dir'), '*.jpg')))
    plan.sort(key=lambda e: e['time'])
    json.dump({'date': d, 'posts': plan}, open(os.path.join(out, 'plan.json'), 'w'), ensure_ascii=False, indent=1)
    print(d, [(e['time'], len(e.get('images', [])) or 'video') for e in plan])

for d in sys.argv[1:]: day(d)
