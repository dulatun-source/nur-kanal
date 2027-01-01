"""Диспетчер автопостинга для GitHub Actions.

Запуск: python3 autopost.py "<cron>" [--dry]   — из расписания workflow
        python3 autopost.py HH:MM [--dry]      — вручную, время слота по UTC
Cron ставится на минуту раньше слота (59/29), слот = время запуска по cron + 1 мин.
Скрипт сам находит,
какие слоты в это мгновение наступают в часовых поясах каналов, и вызывает
post.py / post_audio.py / post_video.py для нужных языков.
Если запуск опоздал больше чем на 2 часа — ничего не публикует.
"""
import datetime, json, os, subprocess, sys
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(ROOT, 'config.json')))
SLOTS_OLD = ['06:30', '07:00', '07:30', '09:00', '10:00', '11:00', '12:30', '13:00', '15:00',
             '16:00', '16:30', '18:00', '20:00', '21:30', '22:30']
# С 28.12.2026 по решению владельца — меньше постов: утренняя карточка, аят дня, салават,
# вечерний зикр, дуа 18:00, дуа за семью (+ ночное аудио 22:00, ролики и посты о месяцах в 10:00).
SLOTS_NEW = ['06:30', '09:00', '10:00', '12:30', '16:00', '18:00', '21:30']
SLOTS_FROM = '2026-12-28'
# С 02.01.2027 (владелец): 5 постов в день и все — утро, аят дня, вечерний зикр, дуа 18:00,
# ролик 20:00 (если ролика нет — текст недели на 20:00). Без 12:30, 21:30 и ночного аудио.
SLOTS5 = ['06:30', '09:00', '16:00', '18:00', '20:00']
SLOTS5_FROM = '2027-01-02'
SLOTS = SLOTS5


def slots(d):
    return SLOTS5 if d >= SLOTS5_FROM else SLOTS_NEW if d >= SLOTS_FROM else SLOTS_OLD


def audio_on(d):
    return d < SLOTS5_FROM
AUDIO = '22:00'
MAX_LATE = datetime.timedelta(hours=2)


def groups():
    g = {}
    for lang, ch in CFG['channels'].items():
        g.setdefault(ch.get('timezone', CFG['timezone']), []).append(lang)
    return g


def slot_instant(at, now):
    """Время слота: 'now' — ближайшие :00/:30; иначе cron или HH:MM (последнее подходящее)."""
    if at == 'now':
        t = now.replace(second=0, microsecond=0)
        base = t.replace(minute=0)
        mins = (t - base).total_seconds() / 60
        return base + datetime.timedelta(minutes=30 * round(mins / 30))
    if ':' in at:
        h, m = map(int, at.split(':'))
        mins, hours, shift = {m}, {h}, 0
    else:
        f = at.split()
        mins = {int(x) for x in f[0].split(',')}
        hours = {int(x) for x in f[1].split(',')}
        shift = 1
    t = (now + datetime.timedelta(minutes=5)).replace(second=0, microsecond=0)
    for _ in range(26 * 60):
        if t.minute in mins and t.hour in hours:
            return t + datetime.timedelta(minutes=shift)
        t -= datetime.timedelta(minutes=1)
    raise SystemExit('не нашёл время слота для ' + at)


def run(cmd, dry):
    cmd = ['python3'] + cmd + (['--dry'] if dry else [])
    print('>>', ' '.join(cmd), flush=True)
    return subprocess.run(cmd, cwd=ROOT).returncode


def main():
    at = sys.argv[1]
    dry = '--dry' in sys.argv
    if CFG.get('autopost') != 'github':
        print('В config.json не включён "autopost": "github" — режим проверки, без отправки')
        dry = True
    now = datetime.datetime.now(datetime.timezone.utc)
    inst = slot_instant(at, now)
    late = now - inst
    print(f'Слот {inst:%Y-%m-%d %H:%M} UTC, опоздание {late}')
    if late > MAX_LATE and not dry:
        print('Запуск опоздал больше чем на 2 часа — пропуск'); return 0
    videos = json.load(open(os.path.join(ROOT, 'video', 'schedule.json')))
    # Журнал уже выполненных слотов (ветка autopost-log): защита от двойных постов
    pf = os.environ.get('POSTED_FILE')
    posted = set(open(pf).read().split('\n')) if pf and os.path.exists(pf) else set()
    rc = 0
    for tz, langs in groups().items():
        loc = inst.astimezone(ZoneInfo(tz))
        d, t = loc.strftime('%Y-%m-%d'), loc.strftime('%H:%M')
        flag = [f'--tz={tz}']
        key = f'{tz} {d} {t}'
        if key in CFG.get('skip', []):
            print(f'{key}: уже опубликовано вручную — пропуск'); continue
        if key in posted:
            print(f'{key}: этот слот уже выполнен другим запуском — пропуск'); continue
        if not dry and pf and (t in slots(d) or (t == AUDIO and audio_on(d)) or any(v['date'] == d and v['time'] == t for v in videos)):
            with open(pf, 'a') as f:
                f.write(key + '\n')
        if t in slots(d):
            rc |= run(['post.py', d, t] + langs + flag, dry)
        if t == AUDIO and audio_on(d):
            rc |= run(['post_audio.py', d] + langs + flag, dry)
        for v in videos:
            if v['date'] == d and v['time'] == t:
                rc |= run(['post_video.py', v['folder'], v['name']] + langs + flag, dry)
    # Оглавление «Найдите нужную дуа»: добавить хэштеги тем, по которым только что вышли посты
    if not dry:
        run(['katalog.py'], dry)
    return rc


if __name__ == '__main__':
    sys.exit(main())
