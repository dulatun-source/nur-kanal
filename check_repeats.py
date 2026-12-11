#!/usr/bin/env python3
"""Проверка: полные тексты сур/аятов/зикров (поле more) не повторяются чаще, чем раз в 45 дней.
Запуск: python3 check_repeats.py  — код 1, если есть повтор."""
import datetime, glob, json, os, re, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
DAYS = 45
AR = re.compile(r'[؀-ۿ]')
bad = 0
for lang in ['uz', 'ru', 'kz', 'qq', 'tj', 'en']:
    seen = {}
    items = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'content', f'week*_{lang}.json'))):
        for d in json.load(open(path))['days']:
            for p in d['posts']:
                for m in p.get('more', []):
                    # ключ — первая арабская строка (без басмалы)
                    lines = [l for l in m.split('\n') if AR.search(l) and not l.startswith('بِسْمِ اللَّهِ الرَّحْمَٰنِ')]
                    items.append((d['date'], p['id'], lines[0][:60] if lines else m[:60]))
    for date, pid, key in sorted(items):
        dt = datetime.date.fromisoformat(date)
        if key in seen and (dt - seen[key][0]).days < DAYS:
            print(f'{lang}: {pid} ({date}) повторяет {seen[key][1]} ({seen[key][0]}) — меньше {DAYS} дней')
            bad += 1
        else:
            seen[key] = (dt, pid)
print('повторов нет' if not bad else f'повторов: {bad}')
sys.exit(1 if bad else 0)
