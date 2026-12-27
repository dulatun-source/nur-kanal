#!/usr/bin/env python3
"""Закреплённый пост-оглавление «Найдите нужную дуа».
В оглавление попадают только хэштеги, у которых в канале УЖЕ есть хотя бы один пост
(начиная с katalog.json → since, когда посты начали выходить с хэштегами).
Запуск: python3 katalog.py [--dry]  — после каждой публикации его вызывает autopost.py."""
import datetime, json, os, sys
from zoneinfo import ZoneInfo
ROOT = os.path.dirname(os.path.abspath(__file__))
sys.argv = [sys.argv[0]] + [a for a in sys.argv[1:]]
DRY = '--dry' in sys.argv
import post, autopost
T = json.load(open(os.path.join(ROOT, 'content', 'tags.json')))
K = json.load(open(os.path.join(ROOT, 'content', 'katalog.json')))
V = T['vocab']
LAB={
'muammo':('🆘',{'uz':'Muammoga — duo','ru':'Дуа от беды','kz':'Қиындыққа — дұға','qq':'Қыйыншылыққа — дуўа','tj':'Дуо барои мушкил','en':'A dua for your problem'}),
'qarz':('💰',{'uz':'Qarz qiynasa','ru':'Если мучает долг','kz':'Қарыз қинаса','qq':'Қарыз қыйнаса','tj':'Агар қарз азоб диҳад','en':'When debt weighs on you'}),
'rizq':('🍞',{'uz':'Rizq va baraka','ru':'Достаток и баракат','kz':'Ризық пен береке','qq':'Ризық ҳәм берекет','tj':'Ризқ ва баракат','en':'Provision and barakah'}),
'ish':('💼',{'uz':'Iş va mehnat','ru':'Работа и труд','kz':'Жұмыс пен еңбек','qq':'Жумыс ҳәм мийнет','tj':'Кор ва меҳнат','en':'Work'}),
'xavotir':('😟',{'uz':'Xavotir va qörquv','ru':'Тревога и страх','kz':'Уайым мен қорқыныш','qq':'Қәўип ҳәм қорқыныш','tj':'Ташвиш ва тарс','en':'Anxiety and fear'}),
'gam':('😔',{'uz':'Ğam va tuşkunlik','ru':'Грусть и уныние','kz':'Қайғы мен мұң','qq':'Қайғы ҳәм муң','tj':'Ғаму андӯҳ','en':'Sadness and grief'}),
'kasallik':('🤒',{'uz':'Kasallikda — şifo söraş','ru':'Болезнь — просьба об исцелении','kz':'Ауырғанда — шипа сұрау','qq':'Аўырғанда — шыпа сораў','tj':'Дар беморӣ — талаби шифо','en':'Illness — asking for healing'}),
'oila':('🏡',{'uz':'Oila tinçligi','ru':'Мир в семье','kz':'Отбасы тыныштығы','qq':'Шаңарақ тынышлығы','tj':'Оромии оила','en':'Peace in the family'}),
'farzand':('👶',{'uz':'Farzandlar','ru':'Дети','kz':'Балалар','qq':'Перзентлер','tj':'Фарзандон','en':'Children'}),
'uyqu':('🌙',{'uz':'Uyqu oldidan','ru':'Перед сном','kz':'Ұйқы алдында','qq':'Уйқы алдында','tj':'Пеш аз хоб','en':'Before sleep'}),
'himoya':('🛡',{'uz':'Himoya','ru':'Защита','kz':'Қорғаныс','qq':'Қорғаныў','tj':'Ҳимоя','en':'Protection'}),
'tavba':('🤲',{'uz':'Tavba','ru':'Покаяние','kz':'Тәубе','qq':'Таўба','tj':'Тавба','en':'Repentance'}),
'istigfor':('🕊',{'uz':'Istiğfor','ru':'Истигфар','kz':'Истиғфар','qq':'Истиғфар','tj':'Истиғфор','en':'Istighfar'}),
'sabr':('⏳',{'uz':'Sabr','ru':'Терпение','kz':'Сабыр','qq':'Сабыр','tj':'Сабр','en':'Patience'}),
'shukr':('🌿',{'uz':'Şukr','ru':'Благодарность','kz':'Шүкір','qq':'Шүкир','tj':'Шукр','en':'Gratitude'}),
'qalb':('❤️',{'uz':'Qalb xotirjamligi','ru':'Покой сердца','kz':'Жүрек тыныштығы','qq':'Жүрек тынышлығы','tj':'Оромии дил','en':'Peace of heart'}),
'odob':('🌸',{'uz':'Odob va xulq','ru':'Нрав и поведение','kz':'Әдеп пен мінез','qq':'Әдеп ҳәм минез','tj':'Одоб ва ахлоқ','en':'Good character'}),
'safar':('✈️',{'uz':'Safar','ru':'В дороге','kz':'Сапарда','qq':'Сапарда','tj':'Дар сафар','en':'Travel'}),
'ilm':('📚',{'uz':'Ilm va imtihon','ru':'Знание и экзамены','kz':'Білім мен емтихан','qq':'Билим ҳәм имтихан','tj':'Илм ва имтиҳон','en':'Knowledge and exams'}),
'oxirat':('🌌',{'uz':'Oxirat','ru':'Ахират','kz':'Ақырет','qq':'Ақырет','tj':'Охират','en':'The Hereafter'}),
'roza':('🌙',{'uz':'Röza','ru':'Пост','kz':'Ораза','qq':'Ораза','tj':'Рӯза','en':'Fasting'}),
'salovot':('🌹',{'uz':'Salovot','ru':'Салават','kz':'Салауат','qq':'Салаўат','tj':'Салавот','en':'Salawat'}),
'tong':('☀️',{'uz':'Tonggi zikrlar','ru':'Утренние зикры','kz':'Таңғы зікірлер','qq':'Таңғы зикирлер','tj':'Зикрҳои субҳ','en':'Morning adhkar'}),
'kech':('🌆',{'uz':'Keçki zikrlar','ru':'Вечерние зикры','kz':'Кешкі зікірлер','qq':'Кешки зикирлер','tj':'Зикрҳои шом','en':'Evening adhkar'}),
'juma':('🕌',{'uz':'Juma','ru':'Пятница','kz':'Жұма','qq':'Жума','tj':'Ҷумъа','en':'Jumuah'}),
'oyat':('📖',{'uz':'Kun oyati','ru':'Аят дня','kz':'Күн аяты','qq':'Күн аяты','tj':'Ояти рӯз','en':'Ayah of the day'}),
'duokuchi':('💫',{'uz':'Duo kuçi haqida','ru':'О силе дуа','kz':'Дұға күші туралы','qq':'Дуўа күши ҳаққында','tj':'Дар бораи қуввати дуо','en':'The power of dua'}),
'qissa':('📜',{'uz':'Qissalar','ru':'Истории','kz':'Хикаялар','qq':'Қыссалар','tj':'Қиссаҳо','en':'Stories'}),
}
PROB=['qarz','rizq','ish','xavotir','gam','kasallik','oila','farzand','uyqu','himoya','tavba','istigfor','sabr','shukr','qalb','odob','safar','ilm','oxirat','roza','salovot']
TYPE=['muammo','tong','kech','juma','oyat','duokuchi','qissa']
HEAD={'uz':('📌 Kerakli duoni toping','Muammongizga mos tegni bosing — kanaldagi şu mavzudagi barça duolar çiqadi:','Rukunlar:','Har kuni yangi duolar qöşilib boradi. Kanalni döstlaringizga ham ulaşing 🤍'),
'ru':('📌 Найдите нужную дуа','Нажмите на хэштег своей проблемы — появятся все дуа канала на эту тему:','Рубрики:','Каждый день добавляются новые дуа. Поделитесь каналом с близкими 🤍'),
'kz':('📌 Қажетті дұғаны табыңыз','Мәселеңізге сай хэштегті басыңыз — арнадағы осы тақырыптағы барлық дұғалар шығады:','Айдарлар:','Күн сайын жаңа дұғалар қосылып отырады. Арнаны жақындарыңызбен бөлісіңіз 🤍'),
'qq':('📌 Керекли дуўаны табың','Мәселенизге сәйкес ҳештегти басың — каналдағы усы темадағы барлық дуўалар шығады:','Рубрикалар:','Ҳәр күни жаңа дуўалар қосылып барады. Каналды жақынларыңыз бенен бөлисиң 🤍'),
'tj':('📌 Дуои лозимаро ёбед','Ба ҳэштеги мушкили худ пахш кунед — ҳамаи дуоҳои канал дар ин мавзӯъ пайдо мешаванд:','Рубрикаҳо:','Ҳар рӯз дуоҳои нав илова мешаванд. Каналро бо наздиконатон мубодила кунед 🤍'),
'en':('📌 Find the dua you need','Tap the hashtag of your situation — all of the channel’s duas on that topic will appear:','Sections:','New duas are added every day. Share the channel with your loved ones 🤍')}
EMPTY = {'uz': 'Duolar şu yerda mavzular böyiça yiğilib boradi: har bir yangi mavzu çiqişi bilan bu röyxat tölib boradi 🤍',
 'ru': 'Здесь дуа собираются по темам: с каждым новым постом этот список пополняется 🤍',
 'kz': 'Мұнда дұғалар тақырып бойынша жиналып отырады: әр жаңа жазбамен бұл тізім толығып отырады 🤍',
 'qq': 'Бул жерде дуўалар темалар бойынша жыйналып барады: ҳәр жаңа жазба менен бул дизим толып барады 🤍',
 'tj': 'Дар ин ҷо дуоҳо аз рӯи мавзӯъ ҷамъ мешаванд: бо ҳар паёми нав ин рӯйхат пур мешавад 🤍',
 'en': 'Duas are gathered here by topic: this list grows with every new post 🤍'}


def published_keys(lang, now):
    """Ключи тем у постов, которые уже вышли в канале с хэштегами."""
    tz = ZoneInfo(post.CFG['channels'][lang].get('timezone', post.CFG['timezone']))
    # since_lang: для канала, сменившего хэштеги (qq перешёл на кириллицу), считаем посты с даты смены
    since = datetime.datetime.fromisoformat(K.get('since_lang', {}).get(lang, K['since']))
    videos = json.load(open(os.path.join(ROOT, 'video', 'schedule.json')))
    keys, day = set(), since.astimezone(tz).date()
    while day <= now.astimezone(tz).date():
        d = day.isoformat()
        times = [(t, None) for t in autopost.slots(d)] + [(autopost.AUDIO, 'audio')] + \
                [(v['time'], 'video_' + v['name']) for v in videos if v['date'] == d]
        for t, kind in times:
            inst = datetime.datetime.fromisoformat(f'{d}T{t}').replace(tzinfo=tz)
            if not (since <= inst <= now):
                continue
            if kind == 'audio':
                pid = 'audio_' + str(day.weekday())
            elif kind:
                pid = kind
            else:
                p = post.find(lang, d, t)
                pid = p and p['id']
            keys.update(T['posts'].get(pid, []))
        day += datetime.timedelta(days=1)
    return keys


def build(lang, used):
    h = HEAD[lang]
    a = [f"{LAB[k][0]} {LAB[k][1][lang]} — #{V[k][lang]}" for k in PROB if k in used]
    b = [f"{LAB[k][0]} {LAB[k][1][lang]} — #{V[k][lang]}" for k in TYPE if k in used]
    if not a and not b:
        return f"{h[0]}\n\n{EMPTY[lang]}"
    s = f"{h[0]}\n\n{h[1]}"
    if a: s += "\n\n" + "\n".join(a)
    if b: s += f"\n\n{h[2]}\n" + "\n".join(b)
    return s + f"\n\n{h[3]}"


def main():
    now = datetime.datetime.now(datetime.timezone.utc)
    for lang, mid in K['message_id'].items():
        if lang not in post.CFG['channels']:   # отключённый канал (tj)
            continue
        text = build(lang, published_keys(lang, now))
        if DRY:
            print(lang, len(text), text.count('#'), 'тегов'); continue
        try:
            r = post.api('editMessageText', {'chat_id': post.CFG['channels'][lang]['chat_id'], 'message_id': mid, 'text': text})
            print(lang, 'оглавление обновлено' if r.get('ok') else r.get('description'))
        except Exception as e:  # «message is not modified» и т. п. — не ошибка
            print(lang, 'оглавление без изменений', str(e)[:60])


if __name__ == '__main__':
    main()
