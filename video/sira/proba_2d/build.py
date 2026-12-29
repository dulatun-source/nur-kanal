"""Проба «рисованный 2D + голос ұстаза», 60 с: python3 build.py <папка со звуком l1.mp3 l2.mp3> <выход.mp4>
Звук лекций в репозиторий не кладём: нет разрешения ARAL MEŞITI."""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); A, OUT = sys.argv[1:3]; T = A + '/tmp'; os.makedirs(T, exist_ok=True)
run = lambda c: subprocess.run(c, check=True)
# куски речи: файл, начало, конец (с), место в ролике
P = [('l1', 24.28, 50.62, 0.0), ('l2', 81.25, 94.05, 26.7), ('l2', 312.2, 328.85, 39.8)]
END = 60.0
M = 'Мен — атам Ибраһимнің дұғасымын'
# время слов сверено двумя распознавателями; начало слова в записи: l1 = 24+t, l2 = 80.9+t и 311.5+t
CAP = [(0, 24.3, 26.4, 'Пайғамбар ﷺ айтты дейді:'), (0, 26.42, 30.3, f'«{M}»'), (0, 30.55, 34.9, f'«{M}»'),
 (0, 35.3, 37.15, 'Демек, Пайғамбардың ﷺ дүниеге келуіне'), (0, 37.17, 38.4, 'кім себепші болып тұр?'), (0, 38.55, 40.6, 'Ибраһим пайғамбар себепші болып тұр'),
 (0, 40.82, 42.9, 'Демек, Ибраһим деген кім?'), (0, 43.18, 44.4, 'Ол қайдан келген?'), (0, 44.46, 46.75, 'Мына Меккеде бұрын-соңды'), (0, 46.8, 48.65, 'адамдар өмір сүрген бе, сүрмеген бе?'), (0, 48.76, 50.62, 'Сүрген болса, олар қайдан келген?'),
 (1, 81.4, 85.1, 'Демек, Пайғамбардың ﷺ өмірін білу үшін'), (1, 85.14, 86.7, 'кімнің өмірін білу керек екен?'), (1, 86.92, 88.85, 'Ибраһим пайғамбардың өмірін білу керек екен'),
 (1, 88.96, 91.85, 'Ибраһимнің (ғ.с.) өмірі Пайғамбардың ﷺ'), (1, 91.9, 94.0, 'өмірімен өте қатты маңызды'),
 (2, 312.3, 314.75, 'AYAH'), (2, 314.8, 316.3, 'дейді Алла Тағала Құран Кәрімде'), (2, 316.45, 321.6, 'Алла Тағала Ибраһимді Өзіне сүйікті дос етті дейді'),
 (2, 322.3, 325.98, 'Демек, Ибраһим (ғ.с.) Алла Тағаланың жер бетіндегі'), (2, 326.02, 328.8, 'сол кездегі ең сүйікті пендесі болған екен')]
CAP = [(p, a, b, t.replace(' ﷺ', '\u00a0ﷺ')) for p, a, b, t in CAP]
caps = [[round(P[p][3] + a - P[p][1], 2), round(P[p][3] + b - P[p][1], 2), t] for p, a, b, t in CAP] + [[56.7, END, 'END']]
# кадры: конец (с), клип, увеличение, сдвиг x, сдвиг y (0..1), зеркально
V = [(6.2, 0, 1, .5, .5, 0), (10.9, 2, 1, .5, .5, 0), (14.2, 3, 1, .5, .5, 0), (18.8, 1, 1, .5, .5, 0), (22.4, 2, 1.45, .6, .2, 0), (26.7, 3, 1.5, .85, .55, 0),
     (32.2, 0, 1.4, .5, .55, 1), (36.9, 1, 1.25, .2, .8, 1), (39.8, 2, 1.2, .4, .5, 1), (44.0, 4, 3.0, .3, 0, 0), (49.7, 1, 1.5, .55, .1, 0), (53.6, 3, 1.2, .2, .4, 1),
     (56.7, 0, 1.15, .5, .6, 0), (END, 4, 3.0, .7, 0, 1)]
def seg(i):
    a = V[i-1][0] if i else 0; e, c, z, x, y, m = V[i]; n = round(e * 30) - round(a * 30); d = n / 30
    s = max(1, d / 5.0); w, h = round(1080 * z / 2) * 2, round(1920 * z / 2) * 2
    f = f"setpts={s}*PTS,fps=30,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-1080)*{x}:(ih-1920)*{y}" + (',hflip' if m else '') + ',tpad=stop_mode=clone:stop_duration=1,setsar=1,format=yuv420p'
    o = f'{T}/v{i:02d}.mkv'; run(['ffmpeg', '-v', 'error', '-y', '-i', f'{H}/klip/c{c}.mp4', '-an', '-vf', f, '-frames:v', str(n), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-threads', '1', o]); return o
json.dump(caps, open(f'{T}/caps.json', 'w'), ensure_ascii=False)
run(['node', f'{H}/titry.js', f'{T}/caps.json', T])
with ThreadPoolExecutor(4) as ex: vs = list(ex.map(seg, range(len(V))))
open(f'{T}/l.txt', 'w').write(''.join(f"file '{v}'\n" for v in vs))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{T}/l.txt', '-c', 'copy', f'{T}/v.mkv'])
# титры одной прозрачной дорожкой: список PNG с длительностями
ev = []; t = 0
for i, (a, b, _) in enumerate(caps):
    b = min(b, caps[i+1][0]) if i + 1 < len(caps) else b
    if a - t > .02: ev.append(('blank', a - t))
    ev.append((f'c{i:02d}', b - a)); t = b
open(f'{T}/t.txt', 'w').write('ffconcat version 1.0\n' + ''.join(f"file '{T}/{n}.png'\nduration {d:.3f}\n" for n, d in ev) + f"file '{T}/{ev[-1][0]}.png'\n")
c = ['ffmpeg', '-v', 'error', '-y', '-i', f'{T}/v.mkv', '-f', 'concat', '-safe', '0', '-i', f'{T}/t.txt', '-i', f'{T}/head.png']
for s, a, b, _ in P: c += ['-ss', str(a), '-t', str(b - a), '-i', f'{A}/{s}.mp3']
c += ['-stream_loop', '-1', '-i', f'{H}/../../muzyka/1_emotional_humming.m4a']
f = [f'[1:v]fps=30,format=rgba[t];[0:v][2:v]overlay[h];[h][t]overlay=eof_action=repeat,fade=t=out:st={END-.6}:d=0.6[v]']
for i, (s, a, b, at) in enumerate(P):
    d = b - a; f.append(f'[{i+3}:a]aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=11,aresample=44100,afade=t=in:d=0.08,afade=t=out:st={d-.12}:d=0.12,adelay={int(at*1000)}:all=1[p{i}]')
f.append(f'[6:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{END},volume=0.10,afade=t=in:d=1.5,afade=t=out:st={END-2.5}:d=2.5[m];[p0][p1][p2][m]amix=inputs=4:normalize=0:duration=longest,alimiter=limit=0.9:level=0,atrim=0:{END}[a]')
run(c + ['-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]', '-t', str(END), '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT])
print('готово', OUT)
