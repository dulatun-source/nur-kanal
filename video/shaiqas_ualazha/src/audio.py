# голос + нашид без инструментов (muzyka/1) + синтезированные звуки битвы -> mix.wav
import json,numpy as np,subprocess,sys,wave
S=44100;T=json.load(open('timeline.json'));N=int(T['total']*S);L=[l['t'] for l in T['lines']];r=np.random.default_rng(3);t=np.arange(N)/S
def dec(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(S),'-f','f32le','-']),'f4')
def band(n,lo,hi):
    F=np.fft.rfft(r.standard_normal(n));f=np.fft.rfftfreq(n,1/S);F*=np.exp(-.5*((np.log(f+1)-np.log((lo*hi)**.5))/(np.log(hi/lo)/2))**2);x=np.fft.irfft(F,n);return x/np.std(x)
def env(p): return np.interp(t,[a for a,_ in p],[b for _,b in p])
vo=np.zeros(N)
for i,l in enumerate(T['lines']):
    x=dec(f'vo/0{i}.mp3');a=int(l['t']*S);vo[a:a+len(x)]+=x[:N-a]
vo*=.13/np.sqrt(np.mean(vo[np.abs(vo)>.01]**2))
fx=np.zeros(N);hit,push,sig,ch0,ch1,ring,E=L[3]+3.3,L[4],L[5]+1.4,L[5]+2.6,L[5]+6.2,L[5]+11.6,T['end']
fx+=band(N,150,700)*.012*(1+.5*np.sin(t*.7)+.3*np.sin(t*1.9+1))                                # ветер
fx+=band(N,250,1500)*(.75+.25*np.sin(t*3.1)*np.sin(t*1.3))*env([(0,0),(hit-1,0),(hit+.6,.03),(ch0,.03),(ch1,.045),(ring,.04),(E-2,.012),(E,0)])   # гул боя
def add(a,x):
    a=int(a*S)
    if 0<=a<N: x=x[:N-a];fx[a:a+len(x)]+=x
def thud(f,d,g): n=int(d*S);k=np.arange(n)/S;return g*np.sin(2*np.pi*f*k*np.exp(-k*3))*np.exp(-k*22)
for a in np.arange(.5,4.2,.5): [add(a+r.normal(0,.02),thud(r.uniform(60,85),.2,.05)) for _ in range(5)]   # шаг войска
for a in np.arange(L[3]+.9,hit,.42): [add(a+r.normal(0,.02),thud(r.uniform(60,85),.2,.06)) for _ in range(6)]
def gallop(a,b,g,n):
    for _ in range(n):
        o=a+r.random()*.4
        while o<b:
            for d in(0,.09,.19): add(o+d+r.normal(0,.008),thud(r.uniform(75,130),.12,g*np.sin(np.pi*(o-a)/(b-a))**.6))
            o+=r.uniform(.40,.47)
gallop(L[2]+.6,L[2]+7,.018,6);gallop(ch0,ch1+1.5,.05,14)
def clang(g):
    n=int(.35*S);k=np.arange(n)/S;f=r.uniform(1700,3300);return g*sum(np.sin(2*np.pi*f*m*k+r.random()*6)*np.exp(-k*(14+6*m))/m for m in(1,1.51,2.27,3.13))
for a,b,q,g in((hit,ch0,5,.013),(ch1,ring,9,.016),(ring,E-1.5,4,.010)):
    o=a
    while o<b: add(o,clang(g*r.uniform(.4,1)));o+=r.exponential(1/q)
for a in np.arange(L[3]+1.4,push+6,.22):                                                       # стрелы
    n=int(.3*S);add(a+r.random()*.2,band(n,1800,5200)*np.hanning(n)*.008*r.uniform(.4,1))
k=np.arange(int(1.9*S))/S;f=196*(1+.02*np.minimum(k/.25,1));ph=2*np.pi*np.cumsum(f)/S            # рог-сигнал
add(sig,.035*sum(np.sin(ph*m)/m for m in range(1,7))*np.minimum(k/.12,1)*np.clip((1.9-k)/.5,0,1))
mu=dec('../../muzyka/1_emotional_humming.m4a');mu=np.tile(mu,int(np.ceil(N/len(mu))))[:N];mu=mu/np.sqrt(np.mean(mu**2))*.022*np.clip(t/1.2,0,1)*np.clip((T['total']-t)/1.8,0,1)
fx*=np.clip((T['total']-t)/1.5,0,1)
print('RMS голос/фон/нашид',.13,np.sqrt(np.mean(fx**2)).round(4),.022,'пик фона',np.abs(fx).max().round(3))
m=vo+fx+mu;m=np.tanh(m*1.1)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((np.clip(m,-1,1)*32000).astype('<i2').tobytes());w.close()
