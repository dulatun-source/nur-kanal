#!/usr/bin/env python3
"""Очередь старых постов @nur_dua_kz (до 29.12.2026) для Instagram/TikTok: по 6 в день
(решение владельца, 28.12.2026). python3 social/archive.py → social/archive.json"""
import sys, os, json, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import post, autopost
SLOTS = ['07:30', '11:00', '14:00', '15:00', '17:00', '22:30']
START, END = datetime.date(2026, 12, 29), datetime.date(2026, 12, 29)
SKIP = {'badr_tolyq', 'oy_rajab_1'}             # «Ережеп айы кірді» — устарело
FRIDAY = {'d1_jumua', 'w2d1_jumua', 'w3d1_jumua', 'juma_pozdr', 'juma_25dek'}
THURSDAY = {'w2d7_friday'}        # «Жұма түні келе жатыр»
seen, fut, items = set(), set(), []
d = datetime.date(2026, 12, 10)
while d < datetime.date(2027, 2, 1):
    s = d.isoformat()
    for t in autopost.slots(s):
        p = post.find('kz', s, t)
        if not p: continue
        if d < END:
            if p['id'] not in seen: seen.add(p['id']); items.append({'id': p['id'], 'src_date': s, 'src_slot': t})
        else: fut.add(p['id'])
    d += datetime.timedelta(1)
items = [i for i in items if i['id'] not in fut and i['id'] not in SKIP]
for v in json.load(open(os.path.join(ROOT, 'video', 'schedule.json'))):
    if v['date'] < END.isoformat() and os.path.exists(os.path.join(ROOT, v['folder'], v['name'] + '_kz.mp4')):
        items.append({'id': v['name'], 'src_date': v['date'], 'src_slot': v['time'], 'folder': v['folder'], 'name': v['name']})
items.sort(key=lambda i: (not i['id'].startswith('oy_rajab'), i['src_date'], i['src_slot']))  # Ережеп — пока не кончился месяц
out, day, free = [], START, {}
MORNING, EVENING = ['07:30', '11:00'], ['17:00', '22:30']
def part(i):   # утренние посты — утром, вечерние и ночные — вечером
    x = i['id']
    if 'morning' in x or x in ('zikr_tong', 'rem_0700'): return MORNING
    if 'night' in x or 'evening' in x: return EVENING
    return SLOTS
def slot_on(want, allowed):
    k = START
    while True:
        f = free.setdefault(k, list(SLOTS))
        if want(k):
            for t in f:
                if t in allowed: f.remove(t); return k, t
        k += datetime.timedelta(1)
for i in items:
    if i['id'] in FRIDAY: k, t = slot_on(lambda k: k.weekday() == 4, SLOTS)
    elif i['id'] in THURSDAY: k, t = slot_on(lambda k: k.weekday() == 3, SLOTS)
    else: k, t = slot_on(lambda k: True, part(i))
    out.append(dict(i, date=k.isoformat(), time=t))
out.sort(key=lambda i: (i['date'], i['time']))
json.dump(out, open(os.path.join(ROOT, 'social', 'archive.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), out[0]['date'], '→', out[-1]['date'])
