// Рендер прозрачных слоёв текста 1080×1920 для ролика «Облегчение»
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const T = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = process.argv[3]; const NM = process.argv[4];
const H = { ru: '@nur_dua_ru', uz: '@nur_dua_uz', kz: '@nur_dua_kz', qq: '@nur_dua_qq', en: '@nur_dua_en' };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const css = `<link rel="stylesheet" href="file://${NM}/@fontsource/lora/400.css"><link rel="stylesheet" href="file://${NM}/@fontsource/montserrat/500.css"><style>
*{margin:0}body{width:1080px;height:1920px;background:transparent;position:relative}
.b{position:absolute;left:120px;right:120px;text-align:center;font-family:Lora;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.85)}
.h{position:absolute;bottom:52px;left:0;right:0;text-align:center;font-family:Montserrat;font-weight:500;font-size:30px;color:rgba(255,255,255,.75);letter-spacing:1px}</style>`;
  for (const l of Object.keys(H)) {
    const t = T[l]; fs.mkdirSync(path.join(out, l), { recursive: true });
    const scenes = [
      `<div class="b" style="top:680px;font-size:56px;line-height:1.45">${t[0]}</div><div class="b" id="s" style="font-size:56px;text-align:right;padding-right:40px">${t[1]}</div>`,
      `<div class="b" style="top:640px;font-size:60px;line-height:1.45">${t[2]}</div><div class="b" id="s" style="font-size:34px">${t[3]}</div>`];
    for (let i = 0; i < 2; i++) {
      const f = path.join(out, '_o.html'); fs.writeFileSync(f, `<html><head><meta charset="utf-8">${css}</head><body>${scenes[i]}<div class="h">${H[l]}</div></body></html>`);
      await p.goto('file://' + path.resolve(f));
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(() => { const a = document.querySelector('.b'), s = document.getElementById('s'); s.style.top = (a.offsetTop + a.offsetHeight + 50) + 'px'; });
      await p.screenshot({ path: path.join(out, l, `s${i + 1}.png`), omitBackground: true });
    }
  }
  await b.close();
})();
