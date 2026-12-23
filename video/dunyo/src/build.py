# python3 build.py lang out.mp4 [i,j,...]   (paragraph indexes; default all)
import json,subprocess,sys,os
L=sys.argv[1]; OUT=sys.argv[2]
IDX=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else list(range(44))
D=os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
V=os.environ.get('V','')  # V=2 -> v2 script/voice/overlays
OV=f'ov{V}'; VO=f'vo{V}'
S=json.load(open(f'{OV}/{L}/sent.json'))
BREAK={8,17,30,40}   # longer pause after section ends
FPS=30; tmp=f'/tmp/claude-0/s/946050129653/scratchpad/seg{V}_{L}'; os.makedirs(tmp,exist_ok=True)
segs=[]
for i in IDX:
    o=f'{tmp}/{i:02d}.mp4'
    if os.environ.get('RESUME') and os.path.exists(o): segs.append(o); continue
    a=f'{VO}/{L}/{i:02d}.mp3'; ad=dur(a); pre=0.5; post=1.4 if i in BREAK else 0.7
    T=round(pre+ad+post,3); n=int(T*FPS)+1
    ss=S[i]; w=[len(s) for s in ss]; tot=sum(w); t=pre; spans=[]
    for k,x in enumerate(w):
        d=ad*x/tot; spans.append((max(0,t-0.25), t+d if k<len(w)-1 else T)); t+=d
    zin = i%2==0
    z = f"'1+0.10*on/{n}'" if zin else f"'1.10-0.10*on/{n}'"
    args=['ffmpeg','-loglevel','error','-y','-loop','1','-framerate',str(FPS),'-t',str(T),'-i',f'img/{i:02d}.jpg','-i',f'{OV}/{L}/top.png']
    for k in range(len(ss)): args+=['-loop','1','-framerate',str(FPS),'-t',str(T),'-i',f'{OV}/{L}/{i:02d}_{k}.png']
    args+=['-i',a]
    f=[f"[0:v]scale=2160:3840,zoompan=z={z}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps={FPS}[bg]",
       "[bg][1:v]overlay=0:0[v0]"]
    prev='[v0]'
    for k,(s0,s1) in enumerate(spans):
        f.append(f"[{k+2}:v]format=rgba,fade=t=in:st={s0:.2f}:d=0.3:alpha=1,fade=t=out:st={max(s0,s1-0.3):.2f}:d=0.3:alpha=1[o{k}]")
        f.append(f"{prev}[o{k}]overlay=0:0:enable='between(t,{s0:.2f},{s1:.2f})'[v{k+1}]"); prev=f'[v{k+1}]'
    f.append(f"{prev}fade=t=in:d=0.4,fade=t=out:st={T-0.4}:d=0.4,format=yuv420p[vv]")
    ai=len(ss)+2; ms=int(pre*1000)
    f.append(f"[{ai}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},apad,atrim=0:{T}[a]")
    subprocess.run(args+['-filter_complex',';'.join(f),'-map','[vv]','-map','[a]','-t',str(T),'-r',str(FPS),'-c:v','libx264','-crf','22','-preset','veryfast','-c:a','aac','-b:a','128k',o+'.part.mp4'],check=True)
    os.replace(o+'.part.mp4',o)
    segs.append(o); print(i,round(T,1),flush=True)
lst=f'{tmp}/list.txt'; open(lst,'w').write(''.join(f"file '{s}'\n" for s in segs))
cat=f'{tmp}/cat.mp4'
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy',cat],check=True)
tot=dur(cat)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',cat,'-stream_loop','-1','-i','../../muzyka/1_emotional_humming.m4a','-filter_complex',
 f"[1:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{tot},asetpts=PTS-STARTPTS,volume=0.12,afade=t=in:d=2,afade=t=out:st={tot-3}:d=3[m];[0:a][m]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]",
 '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart',OUT],check=True)
print('done',OUT,round(tot,1))
