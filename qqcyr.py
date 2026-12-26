#!/usr/bin/env python3
"""Каракалпакский: латиница (вариант проекта 2026) → кириллица.
python3 qqcyr.py "текст"  — показать перевод строки."""
import re, sys

# Как на канале t.me/paziyletuz (кириллица): Аллаҳ, ҳәм, ҳәдис, таҳәрат, разыяллаҳу,
# саллаллаҳу алайҳи ўа саллам, иншааллаҳ, Әбиў, Термизий, Байҳақий, дүнья, Шаъбан.
WORDS = {'áleyhi': 'алайҳи', 'Áleyhi': 'Алайҳи'}
STEMS = [('dúnya', 'дүнья'), ('dunya', 'дунья'), ('dárya', 'дәрья'), ('Dárya', 'Дәрья'), ('Dúnya', 'Дүнья'), ('DÚNYA', 'ДҮНЬЯ')]
DI = [('ya', 'я'), ('yu', 'ю'), ('yo', 'ё')]
M = {'a':'а','á':'ә','b':'б','c':'ц','d':'д','e':'е','f':'ф','g':'г','ğ':'ғ','h':'ҳ','x':'х',
     'ı':'ы','i':'и','j':'ж','k':'к','q':'қ','l':'л','m':'м','n':'н','ń':'ң','o':'о','ö':'ө',
     'p':'п','r':'р','s':'с','ş':'ш','ç':'ч','t':'т','u':'у','ú':'ү','v':'в','w':'ў','y':'й',
     'z':'з','ʼ':'ъ','’':'ъ'}
SKIP = re.compile(r'(@\w+|#\w+|https?://\S+|t\.me/\S+)')

BACK, FRONT = set('AOUI'), set('ÁÖÚE')
def _word(w):
    w = w.lstrip('ʼ’')  # ʻайн в начале слова в кириллице не пишем: ʼala → ала
    if w in WORDS:
        return WORDS[w]
    for la, cy in STEMS:
        if w.startswith(la):
            return cy + _word(w[len(la):]) if len(w) > len(la) else cy
    if len(w) > 1 and w.isupper() and 'I' in w:
        # капс: латинская I неоднозначна (ı/i) — решаем по сингармонизму
        back = any(ch in 'AOU' for ch in w) and not any(ch in FRONT for ch in w)
        w = w.replace('I', 'Ы' if back else 'И')
    out, i, n = [], 0, len(w)
    while i < n:
        c = w[i]; lo = c.lower()
        two = w[i:i+2].lower()
        hit = next((cy for la, cy in DI if two == la), None)
        # «ya» внутри слова после гласной i/ı тоже я (ráwiyat → рәўият); после согласной — тоже я
        if hit:
            out.append(hit.upper() if c.isupper() else hit); i += 2; continue
        cy = M.get(lo)
        if cy is None:
            out.append(c)
        else:
            out.append(cy.upper() if c.isupper() else cy)
        i += 1
    return ''.join(out)

def conv(s):
    if not isinstance(s, str):
        return s
    parts = SKIP.split(s)
    res = []
    for k, p in enumerate(parts):
        if k % 2:
            res.append(p); continue
        res.append(re.sub(r"[A-Za-zÁáĞğIıİÍíŃńÖöŞşÇçÚúʼ’]+", lambda m: _word(m.group(0)), p))
    return ''.join(res)

if __name__ == '__main__':
    print(conv(' '.join(sys.argv[1:]) if len(sys.argv) > 1 else sys.stdin.read()))
