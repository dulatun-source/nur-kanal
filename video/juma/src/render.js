// node render.js ru [preview]  -> out/juma_ru.mp4 (or preview PNGs)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const W = __dirname;
const lang = process.argv[2], preview = process.argv[3] === 'preview';
const DATA = JSON.parse(fs.readFileSync(W + '/data.json', 'utf8'))[lang];
const TIMES = JSON.parse(fs.readFileSync(W + '/timings.json', 'utf8'))[lang];
const END = TIMES[11] + 1.3, FPS = 30;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.addInitScript(([d, t, e]) => { window.DATA = d; window.TIMES = t; window.END = e; }, [DATA, TIMES, END]);
  await p.goto('file://' + W + '/page.html');
  await p.evaluate(() => document.fonts.ready);
  const step = async t => {
    await p.evaluate(async t => {
      window.setTime(t);
      await Promise.all([...document.images].filter(i => i.src).map(i => i.decode().catch(() => {})));
    }, t);
  };
  if (preview) {
    fs.mkdirSync(W + '/prev', { recursive: true });
    for (let i = 0; i < 11; i++) {
      const t = (TIMES[i] + TIMES[i + 1]) / 2 + 0.4;
      await step(Math.min(t, TIMES[i + 1] - 0.05));
      await p.screenshot({ path: `${W}/prev/${lang}_${i}.jpg`, type: 'jpeg', quality: 80 });
    }
    await b.close(); return;
  }
  fs.mkdirSync(W + '/out', { recursive: true });
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-i', `${W}/vo/${lang}.mp3`, '-filter_complex', '[1:a]adelay=0|0,apad[a]', '-map', '0:v', '-map', '[a]',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k',
    '-shortest', '-movflags', '+faststart', `${W}/out/juma_${lang}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.ceil(END * FPS);
  for (let f = 0; f < N; f++) {
    await step(f / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
  console.log(lang, 'done', N, 'frames');
})();
