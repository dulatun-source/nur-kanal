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
SLOTS = ['06:30', '07:00', '09:00', '11:00', '12:30', '13:00', '15:00',
         '16:30', '18:00', '20:00', '21:30', '22:30']
AUDIO = '22:00'
MAX_LATE = datetime.timedelta(hours=2)


def groups():
    g = {}
    for lang, ch in CFG['channels'].items():
        g.setdefault(ch.get('timezone', CFG['timezone']), []).append(lang)
    return g


def slot_instant(at, now):
    """Последнее мгновение (не позже now+5 мин), совпадающее с cron или HH:MM."""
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
    rc = 0
    for tz, langs in groups().items():
        loc = inst.astimezone(ZoneInfo(tz))
        d, t = loc.strftime('%Y-%m-%d'), loc.strftime('%H:%M')
        flag = [f'--tz={tz}']
        if f'{tz} {d} {t}' in CFG.get('skip', []):
            print(f'{tz} {d} {t}: уже опубликовано вручную — пропуск'); continue
        if t in SLOTS:
            rc |= run(['post.py', d, t] + langs + flag, dry)
        if t == AUDIO:
            rc |= run(['post_audio.py', d] + langs + flag, dry)
        for v in videos:
            if v['date'] == d and v['time'] == t:
                rc |= run(['post_video.py', v['folder'], v['name']] + langs + flag, dry)
    return rc


if __name__ == '__main__':
    sys.exit(main())
