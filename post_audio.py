#!/usr/bin/env python3
"""Ночное аудио Корана: python3 post_audio.py 2026-12-11 [ru kz qq uz tj en] [--dry]
Берёт запись по дню недели из audio/nochnoe.json. Токен — TELEGRAM_BOT_TOKEN."""
import datetime, json, os, sys, urllib.request, urllib.error, uuid
import tags

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, 'config.json')))
DATA = json.load(open(os.path.join(ROOT, 'audio', 'nochnoe.json')))
PERFORMER = {'ru': 'Махир аль-Муаккили', 'kz': 'Махир әл-Муайқили', 'qq': 'Махир ал-Муайқилий',
             'uz': 'Mohir al-Muayqiliy', 'tj': 'Моҳир ал-Муайқилӣ', 'en': 'Maher al-Muaiqly'}

def send_audio(chat, caption, title, performer, path, thumb):
    token = os.environ['TELEGRAM_BOT_TOKEN']
    fields = {'chat_id': chat, 'caption': caption, 'title': title, 'performer': performer}
    b = uuid.uuid4().hex
    body = b''
    for k, v in fields.items():
        body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    body += (f'--{b}\r\nContent-Disposition: form-data; name="audio"; filename="{os.path.basename(path)}"\r\n'
             f'Content-Type: audio/mpeg\r\n\r\n').encode() + open(path, 'rb').read() + b'\r\n'
    if os.path.exists(thumb):
        body += (f'--{b}\r\nContent-Disposition: form-data; name="thumbnail"; filename="cover.jpg"\r\n'
                 f'Content-Type: image/jpeg\r\n\r\n').encode() + open(thumb, 'rb').read() + b'\r\n'
    body += f'--{b}--\r\n'.encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{token}/sendAudio', body,
                                 {'Content-Type': f'multipart/form-data; boundary={b}'})
    try:
        return json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        return json.load(e)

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
    date, langs = args[0], (args[1:] or ['ru', 'kz', 'qq', 'uz', 'tj', 'en'])
    e = DATA['days'][str(datetime.date.fromisoformat(date).weekday())]
    path = os.path.join(ROOT, 'audio', 'nochnoe', e['file'])
    thumb = os.path.join(ROOT, 'audio', 'nochnoe', 'cover.jpg')
    for lang in langs:
        if tz_skip(lang): continue
        if lang not in e['caption'] or not os.path.exists(path):
            print(f'{lang}: нет аудио или подписи на {date}'); continue
        chat = CFG['channels'][lang]['chat_id']
        if dry:
            print(lang, 'АУДИО', e['file'], os.path.getsize(path) // 1024, 'КБ', 'подпись', len(e['caption'][lang])); continue
        cap = tags.add(e['caption'][lang], 'audio_' + str(datetime.date.fromisoformat(date).weekday()), lang, 1024)
        r = send_audio(chat, cap, e['title'][lang], PERFORMER[lang], path, thumb)
        print(lang, 'OK message_id', r['result']['message_id'] if r.get('ok') else r)

if __name__ == '__main__':
    main()
