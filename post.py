#!/usr/bin/env python3
"""Публикация: python3 post.py 2026-12-11 06:30 [ru kz qq] [--dry]
Токен бота берётся из переменной окружения TELEGRAM_BOT_TOKEN."""
import datetime, json, os, sys, glob, time, urllib.request, urllib.error, uuid
import tags

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, 'config.json')))

def api(method, fields, photo=None):
    token = os.environ['TELEGRAM_BOT_TOKEN']
    url = f'https://api.telegram.org/bot{token}/{method}'
    b = uuid.uuid4().hex
    body = b''
    for k, v in fields.items():
        body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    if photo:
        body += (f'--{b}\r\nContent-Disposition: form-data; name="photo"; filename="card.png"\r\n'
                 f'Content-Type: image/png\r\n\r\n').encode() + open(photo, 'rb').read() + b'\r\n'
    body += f'--{b}--\r\n'.encode()
    req = urllib.request.Request(url, body, {'Content-Type': f'multipart/form-data; boundary={b}'})
    return send(req, 60)

def send(req, timeout):
    """Запрос к Telegram с повтором: сбой связи (обрыв соединения, таймаут) повторяется до 3 раз."""
    for attempt in range(3):
        try:
            return json.load(urllib.request.urlopen(req, timeout=timeout))
        except urllib.error.HTTPError as e:   # ответ Telegram с ошибкой — не сбой связи, не повторяем
            return json.load(e)
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            print('сбой связи:', str(e)[:80], '— повтор' if attempt < 2 else '— сдаюсь', flush=True)
            if attempt == 2: raise
            time.sleep(10 * (attempt + 1))

def week_post(lang, date, slot):
    # Ищем во всех неделях: content/week1_ru.json, content/week2_ru.json, ...
    for path in sorted(glob.glob(os.path.join(ROOT, 'content', f'week*_{lang}.json'))):
        for d in json.load(open(path))['days']:
            if d['date'] == date:
                for p in d['posts']:
                    if p['slot'] == slot:
                        return p

KEYCAP = {1: '1️⃣', 3: '3️⃣', 7: '7️⃣', 10: '🔟', 100: '💯'}

def zikr_list(lang, date, slot):
    z = json.load(open(os.path.join(ROOT, 'content', 'zikr_checklist.json')))
    part = z['slots'].get(slot)
    if not part or lang not in z['head'][part]:
        return None
    cyc = z.get('cycle', {}).get(part)
    if cyc and date >= z['cycle_from']:  # круг из 30 наборов: каждый — раз в месяц
        keys = cyc[(datetime.date.fromisoformat(date) - datetime.date.fromisoformat(z['cycle_from'])).days % len(cyc)]
    else:
        keys = z['sets'][part][datetime.date.fromisoformat(date).weekday()]
    words = z['count'][lang]
    out = [z['head'][part][lang]]
    for k in keys:
        e = z['zikr'][k]; n = e['n']; t = e[lang]
        w = words[0] if n == 1 else words[1] if n < 5 else words[2]
        out.append(f"{KEYCAP[n]} {w}\n{t['tr']}.\n{t['text']}.\n📚 {t['src']}")
    out.append(z['foot'][part][lang])
    return {'slot': slot, 'type': 'text', 'id': 'zikr_' + part, 'caption': '\n\n'.join(out)}

FIVE_FROM = '2027-01-02'  # 5 постов в день (владелец 02.01.2027), см. autopost.SLOTS5

def video_at(date, slot):
    return any(v['date'] == date and v['time'] == slot
               for v in json.load(open(os.path.join(ROOT, 'video', 'schedule.json'))))

def find(lang, date, slot):
    if date >= FIVE_FROM:
        if slot == '20:00' and video_at(date, slot):
            return None  # в 20:00 только ролик
        if slot == '09:00':
            # пост о священном месяце (бывший слот 10:00) выходит вместо аята дня
            for o in json.load(open(os.path.join(ROOT, 'content', 'oylar_posts.json')))['posts']:
                if o['date'] == date and lang in o['caption']:
                    return {'slot': slot, 'type': 'text', 'id': o['id'], 'caption': o['caption'][lang]}
            # пятница без ролика о джуме: пост о джуме (бывший 11:00) вместо аята дня
            j = week_post(lang, date, '11:00')
            if j and datetime.date.fromisoformat(date).weekday() == 4 and not any(
                    v['date'] == date and 'juma' in v['name']
                    for v in json.load(open(os.path.join(ROOT, 'video', 'schedule.json')))):
                return dict(j, slot=slot)
    p = week_post(lang, date, slot)
    if p:
        return p
    # Пятница: в 11:00 выходит пост о джуме, а напоминание 11:00 переезжает на свободный слот 13:00
    rem_slot = slot
    if slot == '13:00' and datetime.date.fromisoformat(date).weekday() == 4 and week_post(lang, date, '11:00'):
        rem_slot = '11:00'
    # Посты о священных месяцах (content/oylar_posts.json)
    for o in json.load(open(os.path.join(ROOT, 'content', 'oylar_posts.json')))['posts']:
        if o['date'] == date and o['slot'] == slot and lang in o['caption']:
            return {'slot': slot, 'type': 'text', 'id': o['id'], 'caption': o['caption'][lang]}
    # Короткий чек-лист утренних и вечерних зикров (content/zikr_checklist.json)
    z = zikr_list(lang, date, slot)
    if z:
        return z
    # Ежедневные короткие напоминания (content/napominaniya.json)
    N = json.load(open(os.path.join(ROOT, 'content', 'napominaniya.json')))
    # 18:00 и 21:30 — круг из 14 дуа, по одной теме в день
    rot = N.get('rotation', {}).get(rem_slot)
    if date >= FIVE_FROM:
        # один круг из 28 дуа на 18:00: каждая дуа — раз в 4 недели (владелец 02.01.2027)
        rot = (N['rotation']['18:00'] + N['rotation']['21:30']) if rem_slot == '18:00' else None
        if rot:
            e = rot[(datetime.date.fromisoformat(date) - datetime.date.fromisoformat(N['rotation_start'])).days % len(rot)]
            if lang in e:
                return {'slot': slot, 'type': 'text', 'id': e['id'], 'caption': e[lang]}
            return None
        if rem_slot not in ('06:30', '09:00', '16:00', '20:00'):
            return None
    if rot and date >= N['rotation_start']:
        e = rot[(datetime.date.fromisoformat(date) - datetime.date.fromisoformat(N['rotation_start'])).days % len(rot)]
        if lang in e:
            return {'slot': slot, 'type': 'text', 'id': e['id'], 'caption': e[lang]}
    rem = N['slots'].get(rem_slot, {})
    if lang in rem:
        return {'slot': slot, 'type': 'text', 'id': 'rem_' + rem_slot.replace(':', ''), 'caption': rem[lang]}

def tz_skip(lang):
    """Канал со своим часовым поясом публикуется только задачами с тем же --tz=..."""
    want = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--tz=')), CFG['timezone'])
    own = CFG['channels'][lang].get('timezone', CFG['timezone'])
    if own != want:
        print(lang, f'пропуск: у канала своё время ({own}), он публикуется отдельной задачей')
        return True
    return False

FAILED = []

def safe(method, fields, photo=None):
    """Ошибка одного канала не должна останавливать остальные."""
    try:
        return api(method, fields, photo)
    except Exception as e:
        return {'ok': False, 'description': str(e)[:120]}

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry' in sys.argv
    date, slot, langs = args[0], args[1], (args[2:] or ['ru', 'kz', 'qq', 'uz'])
    follow = []
    for lang in langs:
        if tz_skip(lang): continue
        p = find(lang, date, slot)
        if not p:
            print(f'{lang}: нет поста на {date} {slot}'); continue
        chat = CFG['channels'][lang]['chat_id']
        p = dict(p, caption=tags.add(p['caption'], p['id'], lang, 1024 if p['type'] == 'card' else 4096))
        if p['type'] == 'card':
            img = glob.glob(os.path.join(ROOT, 'out', lang, f"{date}_{slot.replace(':','')}_{p['id']}.png"))
            if not img:
                print(f'{lang}: нет поста на {date} {slot} (нет картинки карточки)'); continue
            if dry: print(lang, 'ФОТО', img, len(p['caption'])); continue
            r = safe('sendPhoto', {'chat_id': chat, 'caption': p['caption']}, img[0])
        else:
            if dry:
                print(lang, 'ТЕКСТ', len(p['caption']))
                if p.get('more'): follow.append((lang, chat, p['more']))
                continue
            r = safe('sendMessage', {'chat_id': chat, 'text': p['caption']})
        print(lang, 'OK' if r.get('ok') else r, flush=True)
        if not r.get('ok'):
            FAILED.append(lang); continue
        if p.get('more'): follow.append((lang, chat, p['more']))
    # Длинные тексты (суры, аяты, зикры) — отдельными сообщениями, не разом, а с паузой
    # FOLLOWUP_GAP секунд между ними (по умолчанию 4 минуты); все языки идут одновременно.
    gap = int(os.environ.get('FOLLOWUP_GAP', '240'))
    for i in range(max((len(m) for _, _, m in follow), default=0)):
        if dry:
            print(f'+{i+1} через {gap*(i+1)//60} мин:', [(l, len(m[i])) for l, _, m in follow if i < len(m)]); continue
        time.sleep(gap)
        for lang, chat, more in follow:
            if i < len(more):
                r = safe('sendMessage', {'chat_id': chat, 'text': more[i]})
                print(lang, f'+{i+1}', 'OK' if r.get('ok') else r, flush=True)

if __name__ == '__main__':
    main()
    if FAILED:
        print('НЕ ОТПРАВЛЕНО:', ' '.join(FAILED)); sys.exit(1)
