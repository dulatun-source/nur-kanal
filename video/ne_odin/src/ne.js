// node ne.js texts.json lang outdir
const { chromium } = require('playwright');
const fs = require('fs');
const [,, tf, lang, out] = process.argv;
const T = JSON.parse(fs.readFileSync(tf))[lang];
const H = {ru:'@nur_dua_ru',kz:'@nur_dua_kz',qq:'@nur_dua_qq',uz:'@nur_dua_uz',tj:'@nur_dua_tj',en:'@nur_dua_en'};
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
fs.mkdirSync(out, {recursive:true});
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const logo = 'data:image/png;base64,' + fs.readFileSync(`/home/user/nur-kanal/oformlenie/avatar_${lang}.png`).toString('base64');
  const man = 'data:image/jpeg;base64,' + fs.readFileSync(__dirname + '/man.jpg').toString('base64');
  const css = `<link rel="stylesheet" href="node_modules/@fontsource/montserrat/800.css"><link rel="stylesheet" href="node_modules/@fontsource/montserrat/600.css">
<style>body{margin:0;width:1080px;height:1920px;background:transparent;position:relative;overflow:hidden}
.bg{position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(#f3eae1,#f3eae1)}.bg img{position:absolute;left:0;top:150px;width:1080px;height:1920px;object-fit:cover;-webkit-mask-image:linear-gradient(transparent 0,#000 260px)}
.top{position:absolute;top:90px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:10px}
.top img{width:112px;height:112px;border-radius:50%;box-shadow:0 4px 16px #0003}
.top div{font-family:Montserrat;font-weight:600;font-size:30px;color:#1d4a46;letter-spacing:1px}
.box{position:absolute;left:70px;right:70px;top:300px;height:380px;display:flex;align-items:center;justify-content:center}
.t{font-family:Montserrat;font-weight:800;color:#163f3b;text-align:center;line-height:1.22;text-shadow:0 6px 18px rgba(20,60,56,.35)}
</style>`;
  fs.writeFileSync(__dirname + '/o.html', `<html><head><meta charset="utf-8">${css}</head><body><div class="bg"><img src="${man}"></div><div class="top"><img src="${logo}"><div>${H[lang]}</div></div></body></html>`);
  await p.goto('file://' + __dirname + '/o.html'); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/base.png` });
  for (let i = 0; i < T.length; i++) {
    fs.writeFileSync(__dirname + '/o.html', `<html><head><meta charset="utf-8">${css}</head><body><div class="box"><div class="t" id="t">${esc(T[i])}</div></div></body></html>`);
    await p.goto('file://' + __dirname + '/o.html'); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => { const t = document.getElementById('t'); let s = 66; t.style.fontSize = s + 'px';
      while ((t.scrollHeight > 370 || t.scrollWidth > 940) && s > 36) { s -= 2; t.style.fontSize = s + 'px'; } });
    await p.screenshot({ path: `${out}/p${String(i).padStart(2,'0')}.png`, omitBackground: true });
  }
  await b.close();
})();
