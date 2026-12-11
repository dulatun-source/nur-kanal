#!/usr/bin/env python3
"""Публикация ролика во все каналы: python3 post_video.py video/juma juma [ru kz qq uz] [--dry]
Берёт <папка>/<имя>_<lang>.mp4 и подпись из <папка>/captions.json. Токен — TELEGRAM_BOT_TOKEN."""
import json, os, sys, subprocess, urllib.request, uuid

import tags
ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, 'config.json')))

def probe(path):
    try:
        out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                              'stream=width,height:format=duration', '-of', 'json', path],
                             capture_output=True, text=True).stdout
    except FileNotFoundError:
        out = ''
    j = json.loads(out or '{}')
    s = (j.get('streams') or [{}])[0]
    return s.get('width', 1080), s.get('height', 1920), round(float(j.get('format', {}).get('duration', 0)))

def send_video(chat, caption, path):
    token = os.environ['TELEGRAM_BOT_TOKEN']
    w, h, d = probe(path)
    fields = {'chat_id': chat, 'caption': caption, 'supports_streaming': 'true',
              'width': w, 'height': h, 'duration': d}
    b = uuid.uuid4().hex
    body = b''
    for k, v in fields.items():
        body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    body += (f'--{b}\r\nContent-Disposition: form-data; name="video"; filename="{os.path.basename(path)}"\r\n'
             f'Content-Type: video/mp4\r\n\r\n').encode() + open(path, 'rb').read() + b'\r\n'
    body += f'--{b}--\r\n'.encode()
    req = urllib.request.Request(f'https://api.telegram.org/bot{token}/sendVideo', body,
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
    folder, name, langs = args[0], args[1], (args[2:] or ['ru', 'kz', 'qq', 'uz'])
    caps = json.load(open(os.path.join(ROOT, folder, 'captions.json')))
    for lang in langs:
        if tz_skip(lang): continue
        path = os.path.join(ROOT, folder, f'{name}_{lang}.mp4')
        chat = CFG['channels'][lang]['chat_id']
        if not os.path.exists(path) or lang not in caps:
            print(lang, 'НЕТ файла или подписи'); continue
        if dry:
            print(lang, chat, os.path.getsize(path) // 1024, 'КБ', probe(path), 'подпись', len(caps[lang])); continue
        r = send_video(chat, tags.add(caps[lang], 'video_' + name, lang, 1024), path)
        print(lang, 'OK message_id', r['result']['message_id'] if r.get('ok') else r)

if __name__ == '__main__':
    main()
