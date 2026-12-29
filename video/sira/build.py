"""Сборка серии «Сира»: python3 video/sira/build.py 004_fil kz <выход.mp4> <временная папка>"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__))
E, L, OUT, TMP = sys.argv[1:5]
D = os.path.join(H, E); J = json.load(open(f'{D}/{L}.json')); S = J['scenes']; FPS = 30
SAL = {'kz': 'оған Алланың салауаты мен сәлемі болсын'}.get(L, 'ﷺ')
run = lambda a: subprocess.run(a, check=True)
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def pauses(f):
    # середины пауз диктора — к ним привязываем смену текста
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=n=-35dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [(float(a) + float(b)) / 2 for a, b in re.findall(r'silence_start: ([\d.]+).*?silence_end: ([\d.]+)', e, re.S)]
os.makedirs(TMP, exist_ok=True)
run(['node', f'{H}/overlay.js', D, L, f'{TMP}/ov'])
def seg(i):
    a = f'{D}/vo/{L}/{i:02d}.mp3'; ad = dur(a); pre = .4; last = i == len(S) - 1
    n = round((pre + ad + (2.2 if last else .6)) * FPS); T = n / FPS
    w = [len(s.replace('ﷺ', SAL)) for s in S[i]]; t = pre; sp = []; P = pauses(a); acc = 0
    for k, x in enumerate(w):
        acc += x; g = ad * acc / sum(w); c = min(P, key=lambda q: abs(q - g), default=g)
        ok = abs(c - g) < 1.5 and k < len(w) - 1
        if k < len(w) - 1: print(f'сцена {i} граница {k}: расчёт {g:.1f} -> {c:.1f}' if ok else f'сцена {i} граница {k}: ПАУЗЫ НЕТ, {g:.1f}')
        e = pre + (c if ok else g); sp.append((max(0, t - .15), T if k == len(w) - 1 else e - .15)); t = e
    z = f'1+0.12*on/{n}' if i % 2 == 0 else f'1.12-0.12*on/{n}'
    c = ['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/img/{J["img"][i]:02d}.jpg', '-i', f'{TMP}/ov/top_{i}.png']
    for k in range(len(w)): c += ['-loop', '1', '-framerate', str(FPS), '-t', str(T), '-i', f'{TMP}/ov/{i}_{k}.png']
    c += ['-i', a]
    f = [f"[0:v]scale=2160:3840,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x1920:fps={FPS}[b]", '[b][1:v]overlay=0:0[v0]']
    for k, (s, e) in enumerate(sp):
        f += [f'[{k+2}:v]format=rgba,fade=t=in:st={s:.2f}:d=0.25:alpha=1,fade=t=out:st={e-.25:.2f}:d=0.25:alpha=1[o{k}]',
              f"[v{k}][o{k}]overlay=0:0:enable='between(t,{s:.2f},{e:.2f})'[v{k+1}]"]
    f += [f'[v{len(w)}]fade=t=in:d=0.35,fade=t=out:st={T-.35}:d=0.35,format=yuv420p[v]',
          f'[{len(w)+2}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=400|400,apad,atrim=0:{T}[a]']
    o = f'{TMP}/{i:02d}.mkv'
    run(c + ['-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]', '-frames:v', str(n), '-c:v', 'libx264', '-crf', '21', '-preset', 'veryfast', '-threads', '1', '-c:a', 'pcm_s16le', o])
    return o
with ThreadPoolExecutor(4) as ex: segs = list(ex.map(seg, range(len(S))))
open(f'{TMP}/l.txt', 'w').write(''.join(f"file '{os.path.abspath(s)}'\n" for s in segs))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/l.txt', '-c', 'copy', f'{TMP}/cat.mkv'])
T = dur(f'{TMP}/cat.mkv')
run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/cat.mkv', '-stream_loop', '-1', '-i', f'{H}/../muzyka/1_emotional_humming.m4a', '-filter_complex',
     f'[1:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{T},volume=0.12,afade=t=in:d=2,afade=t=out:st={T-3}:d=3[m];[0:a][m]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]',
     '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT])
print('готово', OUT, round(T, 1), 'с', os.path.getsize(OUT) // 1024, 'КБ')
