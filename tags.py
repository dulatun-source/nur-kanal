"""Хэштеги для навигации: content/tags.json → строка «#тег1 #тег2» на языке канала.
vocab — ключ темы → тег на каждом языке; posts — id поста → список ключей."""
import json, os
_T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content', 'tags.json')))

def line(pid, lang):
    tags = [_T['vocab'][k][lang] for k in _T['posts'].get(pid, []) if lang in _T['vocab'].get(k, {})]
    return ' '.join('#' + t for t in tags)

def add(text, pid, lang, limit=None):
    """Дописывает хэштеги в конец текста; если не влезает в limit символов — оставляет как есть."""
    l = line(pid, lang)
    if not l or ('#' + l.split()[0].lstrip('#')) in text:
        return text
    new = text.rstrip() + '\n\n' + l
    return text if limit and len(new) > limit else new
