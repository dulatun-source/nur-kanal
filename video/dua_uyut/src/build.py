#!/usr/bin/env python3
"""Сборка ролика-дуа: [TEXTS=путь/texts.json NAME=имя] python3 build.py <рабочая_папка с c1.mp4 c2.mp4 c3.mp4 и ov_<lang>_*.png> <выход> [языки]
Кадр 1080×1920: чёрный фон, анимация 1080×608 по центру сверху, фразы под ней, музыка №4 по кругу."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.environ.get('TEXTS') or os.path.join(HERE, 'texts.json')))
NAME = os.environ.get('NAME', 'dua_uyut')
MUS = os.path.join(HERE, '..', '..', 'muzyka', '4_dua_uyut.m4a')
work, out = sys.argv[1], sys.argv[2]
langs = sys.argv[3:] or ['ru', 'kz', 'qq', 'uz', 'tj', 'en']
TOTAL, X = 30.0, 0.6   # длительность ролика, длина перехода между сценами
os.makedirs(out, exist_ok=True)
for l in langs:
    ins = ['-i', f'{work}/c1.mp4', '-i', f'{work}/c2.mp4', '-i', f'{work}/c3.mp4', '-stream_loop', '-1', '-i', MUS]
    for i in range(len(T['times'])):
        ins += ['-loop', '1', '-t', str(TOTAL), '-i', f'{work}/ov_{l}_{i+1}.png']
    ins += ['-loop', '1', '-t', str(TOTAL), '-i', f'{work}/ov_{l}_h.png']
    f = []
    for k in range(3):
        f.append(f'[{k}:v]scale=1080:-2:flags=lanczos,crop=1080:608,setsar=1,fps=30,trim=0:10,setpts=PTS-STARTPTS,format=yuv420p[v{k}]')
    f.append(f'[v0][v1]xfade=transition=fade:duration={X}:offset={10-X}[x1]')
    f.append(f'[x1][v2]xfade=transition=fade:duration={X}:offset={20-2*X},tpad=stop_mode=clone:stop_duration=3[sc]')
    f.append(f'color=black:s=1080x1920:r=30:d={TOTAL}[bg]')
    f.append('[bg][sc]overlay=0:600:shortest=1[b0]')
    last = 'b0'
    for i, (s, e) in enumerate(T['times']):
        k = 4 + i
        f.append(f'[{k}:v]format=rgba,fade=t=in:st={s}:d=0.5:alpha=1,fade=t=out:st={e-0.5}:d=0.5:alpha=1[o{i}]')
        f.append(f'[{last}][o{i}]overlay=0:0[b{i+1}]'); last = f'b{i+1}'
    h = 4 + len(T['times'])
    f.append(f'[{last}][{h}:v]overlay=0:0,fade=t=in:st=0:d=0.6,fade=t=out:st={TOTAL-1.2}:d=1.2,format=yuv420p[vv]')
    f.append(f'[3:a]atrim=0:{TOTAL},asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st={TOTAL-2.5}:d=2.5[a]')
    cmd = ['ffmpeg', '-loglevel', 'error', '-y', *ins, '-filter_complex', ';'.join(f), '-map', '[vv]', '-map', '[a]',
           '-t', str(TOTAL), '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '128k',
           '-movflags', '+faststart', f'{out}/{NAME}_{l}.mp4']
    subprocess.run(cmd, check=True)
    print(l, 'ok')
