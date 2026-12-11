#!/usr/bin/env python3
"""Публикация: python3 post.py 2026-12-11 06:30 [ru kz qq] [--dry]
Токен бота берётся из переменной окружения TELEGRAM_BOT_TOKEN."""
import datetime, json, os, sys, glob, time, urllib.request, uuid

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
    return json.load(urllib.request.urlopen(req, timeout=60))

def week_post(lang, date, slot):
    # Ищем во всех неделях: content/week1_ru.json, content/week2_ru.json, ...
    for path in sorted(glob.glob(os.path.join(ROOT, 'content', f'week*_{lang}.json'))):
        for d in json.load(open(path))['days']:
            if d['date'] == date:
                for p in d['posts']:
                    if p['slot'] == slot:
                        return p

def find(lang, date, slot):
    p = week_post(lang, date, slot)
    if p:
        return p
    # Пятница: в 11:00 выходит пост о джуме, а напоминание 11:00 переезжает на свободный слот 13:00
    rem_slot = slot
    if slot == '13:00' and datetime.date.fromisoformat(date).weekday() == 4 and week_post(lang, date, '11:00'):
        rem_slot = '11:00'
    # Ежедневные короткие напоминания (content/napominaniya.json)
    rem = json.load(open(os.path.join(ROOT, 'content', 'napominaniya.json')))['slots'].get(rem_slot, {})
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

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry' in sys.argv
    date, slot, langs = args[0], args[1], (args[2:] or ['ru', 'kz', 'qq', 'uz'])
    for lang in langs:
        if tz_skip(lang): continue
        p = find(lang, date, slot)
        if not p:
            print(f'{lang}: нет поста на {date} {slot}'); continue
        chat = CFG['channels'][lang]['chat_id']
        if p['type'] == 'card':
            img = glob.glob(os.path.join(ROOT, 'out', lang, f"{date}_{slot.replace(':','')}_{p['id']}.png"))
            if not img:
                print(f'{lang}: нет поста на {date} {slot} (нет картинки карточки)'); continue
            if dry: print(lang, 'ФОТО', img, len(p['caption'])); continue
            r = api('sendPhoto', {'chat_id': chat, 'caption': p['caption']}, img[0])
        else:
            if dry: print(lang, 'ТЕКСТ', len(p['caption']), '+', [len(m) for m in p.get('more', [])]); continue
            r = api('sendMessage', {'chat_id': chat, 'text': p['caption']})
        print(lang, 'OK' if r.get('ok') else r)
        # Длинные тексты (суры, аяты, зикры) уходят отдельными сообщениями сразу после поста
        for i, m in enumerate(p.get('more', []), 1):
            time.sleep(1)
            r = api('sendMessage', {'chat_id': chat, 'text': m})
            print(lang, f'+{i}', 'OK' if r.get('ok') else r)

if __name__ == '__main__':
    main()
