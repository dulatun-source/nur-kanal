import json,subprocess,sys
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
START,P=1.0,0.75
def build(lang,out):
    n=24; D=[dur(f'vo/{lang}/{i:02d}.mp3') for i in range(n)]
    st=[];t=START
    for i,d in enumerate(D):
        st.append(t); t+=d+(1.2 if i in (2,7,10,14,18,20,21) else P)
    total=round(t+2.0,2)
    show=[(max(0,st[i]-0.2), (st[i+1]-0.15) if i<n-1 else total-1.0) for i in range(n)]
    args=['ffmpeg','-loglevel','error','-y','-loop','1','-framerate','30','-t',str(total),'-i',f'{lang}/base.png']
    for i,(a,b) in enumerate(show): args+=['-loop','1','-framerate','30','-t',str(round(b-a,2)),'-i',f'{lang}/p{i:02d}.png']
    for i in range(n): args+=['-i',f'vo/{lang}/{i:02d}.mp3']
    args+=['-stream_loop','-1','-i','music.mp3']
    f=[];prev='[0:v]'
    for i,(a,b) in enumerate(show):
        d=round(b-a,2)
        f.append(f'[{i+1}:v]format=rgba,fade=t=in:st=0:d=0.3:alpha=1,fade=t=out:st={d-0.3}:d=0.3:alpha=1,setpts=PTS-STARTPTS+{a:.3f}/TB[p{i}]')
        f.append(f'{prev}[p{i}]overlay=0:0:eof_action=pass[v{i}]'); prev=f'[v{i}]'
    f.append(f'{prev}fade=t=in:d=0.6,fade=t=out:st={total-1}:d=1,format=yuv420p[vv]')
    for i in range(n):
        ms=int(st[i]*1000); f.append(f'[{n+1+i}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms}[s{i}]')
    f.append(''.join(f'[s{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,volume=1.0[voice]')
    f.append(f'[{2*n+1}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{total},asetpts=PTS-STARTPTS,volume=-3dB,afade=t=in:d=1,afade=t=out:st={total-3}:d=3[mus]')
    f.append('[voice][mus]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95[a]')
    args+=['-filter_complex',';'.join(f),'-map','[vv]','-map','[a]','-t',str(total),'-r','30','-c:v','libx264','-crf','23','-preset','medium','-c:a','aac','-b:a','128k','-movflags','+faststart',out]
    subprocess.run(args,check=True)
    json.dump({'starts':st,'total':total},open(f'vo/{lang}_times.json','w'))
    print(lang,'ok',total)
for l in sys.argv[2:]: build(l,f'{sys.argv[1]}/ne_odin_{l}.mp4')
