import json,subprocess,sys
T=json.load(open('/home/user/nur-kanal/video/ne_odin/src/texts.json'))
L=['ru','uz','kz','qq','tj','en']; n=len(T['ru'])
mx=[max(len(T[l][i]) for l in L) for i in range(n)]
START,END,GAP,BASE=0.7,73.6,0.25,1.3
k=(END-START-GAP*(n-1)-BASE*n)/sum(mx)
times=[];t=START
for c in mx:
    d=BASE+k*c; times.append([round(t,2),round(t+d,2)]); t+=d+GAP
json.dump(times,open('times.json','w'))
def build(lang,out):
    args=['ffmpeg','-loglevel','error','-y','-loop','1','-framerate','30','-t','75','-i',f'{lang}/base.png']
    for i,(a,b) in enumerate(times): args+=['-loop','1','-framerate','30','-t',str(round(b-a,2)),'-i',f'{lang}/p{i:02d}.png']
    args+=['-i','music.mp3']
    f=[];prev='[0:v]'
    for i,(a,b) in enumerate(times):
        d=round(b-a,2)
        f.append(f'[{i+1}:v]format=rgba,fade=t=in:st=0:d=0.4:alpha=1,fade=t=out:st={d-0.4}:d=0.4:alpha=1,setpts=PTS-STARTPTS+{a}/TB[p{i}]')
        f.append(f'{prev}[p{i}]overlay=0:0:eof_action=pass[v{i}]'); prev=f'[v{i}]'
    f.append(f'{prev}fade=t=in:d=0.6,fade=t=out:st=74:d=1,format=yuv420p[vv]')
    f.append(f'[{n+1}:a]atrim=0:75,asetpts=PTS-STARTPTS,volume=7dB,afade=t=in:d=1,afade=t=out:st=72.5:d=2.5[a]')
    args+=['-filter_complex',';'.join(f),'-map','[vv]','-map','[a]','-t','75','-r','30','-c:v','libx264','-crf','21','-preset','medium','-c:a','aac','-b:a','128k','-movflags','+faststart',out]
    subprocess.run(args,check=True)
if __name__=='__main__':
    for l in sys.argv[2:]: build(l,f'{sys.argv[1]}/ne_odin_{l}.mp4'); print(l,'ok')
