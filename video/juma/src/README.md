# Сборка ролика «Джума»

Шаблон: каждая фраза озвучки — своя сцена (кадр устаза Нура, неделя, хадис, три сунны, салават, «поделитесь»).

Нужно в рабочей папке (рядом с этими файлами):
- `vo/<lang>.mp3` — озвучка, сделанная по фразам (vidIQ `scriptLines`); начала фраз — в `timings.json`
- `frames/c1..c5/NNN.jpg` — кадры пяти клипов устаза: `ffmpeg -i clip.mp4 -vf scale=900:-1 -q:v 3 frames/cN/%03d.jpg`
- `npm i @fontsource/amiri @fontsource/montserrat`, `ava.jpeg`

Пробные кадры: `node render.js ru preview`; ролик: `node render.js ru` → `out/juma_ru.mp4`.
