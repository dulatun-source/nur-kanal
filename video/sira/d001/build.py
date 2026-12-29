#!/usr/bin/env python3
"""Дәріс 1, 16:9. build.py <папка: d1.mp3, words.json, v1..v5.mp4> <выход.mp4>  (звук ұстаза в репозиторий не кладём)"""
import sys,json,re,os,subprocess,shutil
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.abspath(__file__)); S,OUT=sys.argv[1:3]; W=S+'/w'; ZV='--zvuk' in sys.argv  # --zvuk: планы уже готовы, только звук и склейка
if not ZV: shutil.rmtree(W,1); os.makedirs(W)
A0,FPS,X=35.4,25,0.6
nz=lambda s:re.sub(r'[^\w ]','',s.lower()).strip()
w=json.load(open(S+'/words.json')); w=[x for x in (w['words'] if isinstance(w,dict) else w) if x.get('type','word')=='word' and nz(x['text'])]
T=[nz(x['text']) for x in w]; caps=[];shots=[];cards=[];i=0;pend=[]
for l in open(D+'/titry_kz.txt'):
    l=l.strip('\n')
    if not l or l[0]=='#':continue
    if l[0] in '@!':pend.append(l);continue
    a,t=[x.strip(' ') for x in l.split('|')]; a=nz(a).split()
    for j in range(i,min(i+40,len(w))):
        if T[j:j+len(a)]==a or all(j+k<len(w) and T[j+k].startswith(a[k]) for k in range(len(a))):break
    else:
        print('НЕТ ЯКОРЯ',l,'после',T[i-1:i+12]);break
    if j-i>14:print('далеко',j-i,l)
    if caps:caps[-1][1]=w[j-1]['end']
    s=w[j]['start']-.08
    for p in pend:(shots if p[0]=='@' else cards).append([p[1:],s])
    pend=[];caps.append([s,0,t]);i=j+1
end=next((w[k-1]['end'] for k in range(i,len(w)) if T[k-1:k+2] in(['және','екінші','мысал'],)),None)
k=next((k for k in range(i,len(w)-1) if T[k]=='және' and T[k+1]=='екінші'),None)
end=w[k-1]['end'] if k else w[min(i+8,len(w)-1)]['end']
caps[-1][1]=end; A1=end+.45; print('конец речи',end)
TOT=A1-A0+5.5; q=lambda t:round(max(0,t)*FPS)/FPS
for n,c in enumerate(caps):
    c[0]=q(c[0]-A0); e=c[1]-A0+.35; nx=caps[n+1][0]-A0 if n+1<len(caps) else 9e9; c[1]=q(nx if nx-e<1 else e)
shots=[[a,q(s-A0)] for a,s in shots]; shots[0][1]=0
cz=[]
for a,s in cards:
    if a=='0':cz[-1][1]=q(s-A0)
    else:cz.append([q(s-A0),0,a])
fin=q(A1-A0)
TOT=q(TOT)
# слои: в каждый момент — титр + карточка; END в конце
ev=sorted({0,TOT,fin,8.4}|{x for c in caps+cz for x in c[:2]})
lay=[]
for a,b in zip(ev,ev[1:]):
    if b-a<.02:continue
    c=next((c[2] for c in caps if c[0]<=a<c[1]),''); k=next((c[2] for c in cz if c[0]<=a<c[1]),'')
    if a>=fin:c,k='','END'
    elif a<.02 or a<8.4 and not k:k='TITLE'
    if lay and lay[-1][2:]==[c,k]:lay[-1][1]=b
    else:lay.append([a,b,c,k])
json.dump(lay,open(W+'/lay.json','w'),ensure_ascii=False)
json.dump(caps,open(W+'/caps.json','w'),ensure_ascii=False)
if not ZV: subprocess.run(['node',D+'/titry.js',W],check=True)
if '--titry' in sys.argv:sys.exit()
def src(n,off,d,idx):
    """входы ffmpeg и фильтр одного плана: плавное движение, непрерывное и в хвосте перехода"""
    a,s=shots[n];L=(shots[n+1][1] if n+1<len(shots) else TOT)-s+X; F=round(L*FPS);o=round(off*FPS);m=n%4
    z=min(.16,.05+.006*L); p=f'((on+{o})/{F})'
    ze=f'1+{z}*{p}' if m in(0,2) else f'1+{z}*(1-{p})'
    xe={0:'(iw-iw/zoom)/2',1:'(iw-iw/zoom)/2',2:'(iw-iw/zoom)*.75',3:'(iw-iw/zoom)*.25'}[m]
    zp=f"zoompan=z='{ze}':x='{xe}':y='(ih-ih/zoom)*.45':d=%s:s=1920x1080:fps={FPS}"
    if a[0]=='v':
        return ['-i',f'{S}/{a}.mp4'],f"[{idx}:v]setpts=1.7*(PTS-STARTPTS),fps={FPS},scale=2880:1620:flags=lanczos,tpad=stop_mode=clone:stop_duration=60,trim=start={off}:duration={d},setpts=PTS-STARTPTS,"+zp%1+f",trim=duration={d},setsar=1"
    f=re.match(r'\d+',a)[0]
    return ['-i',f'{D}/img/{f}.jpg'],f"[{idx}:v]scale=2880:1620:flags=lanczos,"+zp%round(d*FPS)+",setsar=1"
def seg(n):
    s=shots[n][1];e=shots[n+1][1] if n+1<len(shots) else TOT;d=round(e-s,3)
    inp,f=src(n,X if n else 0,d,0);f+='[c];'
    if n:
        L=s-shots[n-1][1]; i2,f2=src(n-1,L+(X if n>1 else 0),X,1)
        inp+=i2;f+=f2+f'[p];[p][c]xfade=transition=fade:duration={X}:offset=0[v];'
    else:f+='[c]null[v];'
    ls=[(max(a,s),min(b,e),i) for i,(a,b,_,_) in enumerate(lay) if a<e and b>s]
    with open(f'{W}/l{n}.txt','w') as h:
        for a,b,i in ls:h.write(f"file '{W}/{i:03d}.png'\nduration {b-a:.3f}\n")
        h.write(f"file '{W}/{ls[-1][2]:03d}.png'\n")
    k=2 if n else 1
    f+=f"[{k}:v]fps={FPS},format=rgba[t];[v][t]overlay=eof_action=repeat:format=auto,"+(f'fade=t=in:d=0.8,' if n==0 else '')+(f'fade=t=out:st={d-1}:d=1,' if e==TOT else '')+'format=yuv420p[o]'
    r=subprocess.run(['ffmpeg','-v','error','-y',*inp,'-f','concat','-safe','0','-i',f'{W}/l{n}.txt','-filter_complex',f,'-map','[o]','-frames:v',str(round(d*FPS)),'-threads','2','-c:v','libx264','-preset','veryfast','-crf','22','-maxrate','3M','-bufsize','6M',f'{W}/s{n:02d}.mp4'],capture_output=True,text=True)
    if r.returncode or r.stderr:print(n,shots[n],r.stderr[-600:])
only=[int(x) for x in os.environ.get('ONLY','').split(',') if x] or range(len(shots))
if not ZV:
  with ThreadPoolExecutor(4) as p:list(p.map(seg,only))
if os.environ.get('ONLY'):sys.exit()
open(W+'/all.txt','w').write(''.join(f"file 's{n:02d}.mp4'\n" for n in range(len(shots))))
tish='*'.join(['0.10']+[f'clip(max({a-.3:.2f}-t,t-{b:.2f})/0.9,0,1)' for a,b,_ in cz])  # под аятами нашид стихает
af=f"[1:a]atrim={A0}:{A1},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,highpass=f=70,afade=t=in:d=0.3,afade=t=out:st={A1-A0-.3}:d=0.3,apad[a];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume='{tish}':eval=frame[m];[a][m]amix=2:normalize=0:duration=first,atrim=0:{TOT},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,afade=t=out:st={TOT-2}:d=2[o]"
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',W+'/all.txt','-i',S+'/d1.mp3','-stream_loop','-1','-i',D+'/../../muzyka/1_emotional_humming.m4a','-filter_complex',af,'-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(TOT),'-movflags','+faststart',OUT],check=True)
print(OUT,TOT)
