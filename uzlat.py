#!/usr/bin/env python3
"""Перевод узбекского текста на новый латинский алфавит (2026):
Oʻ→Ö, Gʻ→Ğ, Sh→Ş, Ch→Ç. Апостроф ʼ (tutuq belgisi) остаётся.
python3 uzlat.py  — переводит все uz-тексты проекта на месте."""
import json, re, glob, os, sys

KEEP = ['Ishoq']          # s+h — две разные буквы (إسحاق), не Ş
APOS = 'ʻ‘'

KEEP_QQ = ['Ishaq']

def conv_qq(s):
    """Каракалпакский: Ǵ→Ğ, Ó→Ö, Sh→Ş, Ch→Ç (á, ı, ń, ú, w остаются)."""
    if not isinstance(s, str):
        return s
    guard = {}
    for i, w in enumerate(KEEP_QQ):
        tok = f'\x00{i}\x00'
        s = re.sub(rf'\b{w}', tok, s)
        guard[tok] = w
    s = s.replace('Ǵ', 'Ğ').replace('ǵ', 'ğ').replace('Ó', 'Ö').replace('ó', 'ö')
    s = re.sub(r'[Ss][Hh]', lambda m: 'Ş' if m.group(0)[0].isupper() else 'ş', s)
    s = re.sub(r'[Cc][Hh]', lambda m: 'Ç' if m.group(0)[0].isupper() else 'ç', s)
    for tok, w in guard.items():
        s = s.replace(tok, w)
    return s

def conv(s):
    if not isinstance(s, str):
        return s
    guard = {}
    for i, w in enumerate(KEEP):
        tok = f'\x00{i}\x00'
        s = re.sub(rf'\b{w}', tok, s)
        guard[tok] = w
    for a in APOS:
        s = s.replace('O' + a, 'Ö').replace('o' + a, 'ö').replace('G' + a, 'Ğ').replace('g' + a, 'ğ')
    def dg(m, up, low):
        t = m.group(0)
        if t[0].isupper():
            return up
        return low
    s = re.sub(r'[Ss][Hh]', lambda m: dg(m, 'Ş', 'ş'), s)
    s = re.sub(r'[Cc][Hh]', lambda m: dg(m, 'Ç', 'ç'), s)
    for tok, w in guard.items():
        s = s.replace(tok, w)
    return s

SKIP = {'id', 'slot', 'type', 'date', 'ar', 'slots'}

def walk(o, key=None):
    if isinstance(o, dict):
        return {k: (v if k in SKIP else walk(v, k)) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, key) for v in o]
    return conv(o)

def dump(path, data):
    raw = open(path).read()
    indent = 1 if raw.startswith('{\n ') and not raw.startswith('{\n  ') else 2
    out = json.dumps(data, ensure_ascii=False, indent=indent)
    if raw.endswith('\n'):
        out += '\n'
    open(path, 'w').write(out)

def main():
    root = os.path.dirname(os.path.abspath(__file__))
    os.chdir(root)
    for f in sorted(glob.glob('content/week*_uz.json')):
        dump(f, walk(json.load(open(f))))
    n = json.load(open('content/napominaniya.json'))
    for v in n['slots'].values():
        if 'uz' in v:
            v['uz'] = conv(v['uz'])
    dump('content/napominaniya.json', n)
    t = json.load(open('content/tags.json'))
    for v in t['vocab'].values():
        if 'uz' in v:
            v['uz'] = conv(v['uz'])
    dump('content/tags.json', t)

if __name__ == '__main__':
    main()
