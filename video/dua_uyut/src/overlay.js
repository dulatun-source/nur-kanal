// Надписи для ролика-дуа: [TEXTS=путь/texts.json] node overlay.js <папка_проекта> → ov_<lang>_<n>.png (1080×1920, прозрачный фон)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = process.argv[2] || __dirname;
const T = JSON.parse(fs.readFileSync(process.env.TEXTS || path.join(__dirname, 'texts.json')));
const HANDLE = { ru: '@nur_dua_ru', kz: '@nur_dua_kz', qq: '@nur_dua_qq', uz: '@nur_dua_uz', tj: '@nur_dua_tj', en: '@nur_dua_en' };
const nm = p => 'node_modules/' + p;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const l of Object.keys(HANDLE).filter(l => !process.env.L || process.env.L.split(',').includes(l))) {
    const pages = [...T[l].map((t, i) => [String(i + 1), t, '']), ['h', '', HANDLE[l]]];
    for (const [n, t, h] of pages) {
      fs.writeFileSync(path.join(dir, '_ov.html'), `<html><head><meta charset="utf-8">
<link rel="stylesheet" href="${nm('@fontsource/montserrat/600.css')}">
<link rel="stylesheet" href="${nm('@fontsource/montserrat/500.css')}">
<style>body{margin:0;width:1080px;height:1920px;background:transparent;position:relative;font-family:Montserrat}
.t{position:absolute;left:110px;right:110px;top:1300px;text-align:center;color:#fff;font-weight:600;font-size:54px;line-height:1.32}
.h{position:absolute;left:0;right:0;bottom:150px;text-align:center;color:#ffffff88;font-weight:500;font-size:30px;letter-spacing:2px}
</style></head><body>${t ? `<div class="t">${t}</div>` : ''}${h ? `<div class="h">${h}</div>` : ''}</body></html>`);
      await p.goto('file://' + path.join(dir, '_ov.html'));
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, `ov_${l}_${n}.png`), omitBackground: true });
    }
  }
  await b.close();
})();
