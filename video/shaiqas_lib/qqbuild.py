# Каракалпакские версии: python3 shaiqas_lib/qqbuild.py <битва> [...]
# берёт kz-ролик shaiqas_<битва>_tolyq, тексты из shaiqas_<битва>_tolyq_qq/src/qq.txt и общий словарь shaiqas_lib/qq_dict.txt
# qq.txt: 15 строк «ТИТР | текст», затем строка --, затем надписи «казахский => каракалпакский» (новые или отличные от словаря),
# затем необязательная строка ++ и правки кода «старое ==> новое» (сдвиг подписей, время событий)
import json,re,sys,os,shutil
L=os.path.dirname(os.path.abspath(__file__));V=os.path.dirname(L)
KZ='[ҰҺІұһі]';CY='[А-Яа-яӘҒҚҢӨҰҮҺІәғқңөұүһі]'
def load(p): return dict(x.split(' => ',1) for x in open(p).read().split('\n') if ' => ' in x)
def build(ch):
    k=f'{V}/shaiqas_{ch}_tolyq/src/';o=f'{V}/shaiqas_{ch}_tolyq_qq/src/'
    G=load(L+'/qq_dict.txt');t=open(o+'qq.txt').read().strip('\n').split('\n')
    i=t.index('--');e=t.index('++') if '++' in t else len(t);head=t[:i]
    assert len(head)==15,(ch,len(head));TT,Q=map(list,zip(*[x.split(' | ',1) for x in head]))
    D=dict(x.split(' => ',1) for x in t[i+1:e] if x);E=[x.split(' ==> ',1) for x in t[e+1:] if x]
    j=json.load(open(k+'script.json'));spl=lambda s:re.split(r'(?<=[.?!]) (?=[А-ЯӘҒҚҢӨҰҮҺІЎҲ«])',s)
    TK=json.load(open(k+'timeline.json'))['lines']  # число фраз сверяем с казахским таймингом
    for n,(a,b) in enumerate(zip(TK,Q)): assert len(a['c'])==len(spl(b)),(ch,n,a['c'],spl(b))
    s=open(k+'battle.js').read();miss=[];used=set()
    def rep(m):
        v=m[1]
        if not re.search(CY,v): return m[0]
        w=D.get(v,G.get(v));used.add(v)
        if w is None: miss.append(v);return m[0]
        return "'"+w+"'"
    out=[]
    for l in s.split('\n'):
        if l.lstrip().startswith('//'): out.append(l);continue
        out.append(re.sub(r"'([^'\n]*)'",rep,l))
    s='\n'.join(out)
    if miss: print(ch,'НЕТ ПЕРЕВОДА:',*dict.fromkeys(miss),sep='\n  ');return False
    if set(D)-used: print(ch,'лишнее:',set(D)-used)
    code=re.sub(r'//.*','',s);bad=[x for x in re.findall(r"'([^'\n]*)'",code) if re.search(KZ,x)]+[x for x in Q+TT if re.search(KZ,x)]
    assert not bad,(ch,bad)
    assert s.count('const CFG={')==1
    s=s.replace('const CFG={',"const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],",1)
    for a,b in E: assert s.count(a)==1,(ch,a,s.count(a));s=s.replace(a,b)
    open(o+'battle.js','w').write(s);json.dump({'uz':j['uz'],'ru':j['ru'],'qq':Q,'titles':TT},open(o+'script.json','w'),ensure_ascii=False,indent=1)
    for f in os.listdir(k):
        if f.endswith(('.jpg','.html')) or f in('timeline.json','sound.py') and not os.path.exists(o+f): shutil.copy(k+f,o+f)
    if not os.path.exists(o+'vo/00.mp3'):  # до озвучки — казахский тайминг, каракалпакский текст
        T=json.load(open(k+'timeline.json'))
        for l,q in zip(T['lines'],Q): l['c']=[[c[0],p] for c,p in zip(l['c'],spl(q))]
        json.dump(T,open(o+'timeline.json','w'),ensure_ascii=False,indent=1)
    vo=[x.replace('ﷺ','саллаллаһу алайһи уа саллам').translate(str.maketrans({'ҳ':'һ','Ҳ':'Һ','ў':'у','Ў':'У','ъ':''})) for x in Q]
    json.dump(vo,open(o+'voice.json','w'),ensure_ascii=False);n=sum(map(len,vo))
    G.update({a:b for a,b in D.items() if a not in G});open(L+'/qq_dict.txt','w').write('\n'.join(f'{a} => {b}' for a,b in G.items())+'\n')
    print(ch,'готово, голос',n,'знаков','!!! больше 2000' if n>=2000 else '');return True
if __name__=='__main__': [build(c) for c in sys.argv[1:]]
