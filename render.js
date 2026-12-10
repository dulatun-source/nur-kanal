// Рендер карточек дуа: node render.js content/week1_ru.json ru
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [, , file, lang] = process.argv;
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const brand = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8')).channels[lang].brand;
const outDir = path.join(__dirname, 'out', lang);
fs.mkdirSync(outDir, { recursive: true });

const themes = {
  morning: { bg: 'radial-gradient(ellipse 75% 20% at 50% 0%,#f8e2ae 0%,#d9a65c 45%,rgba(43,90,94,0) 100%),linear-gradient(180deg,#2e6064 0%,#1b4246 60%,#12302f 100%)',
             gold: '#e8c66a', text: '#fffaf0', sub: '#f1e4c4' },
  night:   { bg: 'radial-gradient(ellipse at 50% 30%,#1d3b5c 0%,#0e1f33 55%,#081422 100%)',
             gold: '#c9a24a', text: '#f4ead2', sub: '#cbbd9c' },
};
const star = (cx, cy, r) => { const p = []; for (let i = 0; i < 16; i++) { const a = Math.PI * i / 8, rr = i % 2 ? r * 0.62 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}"/>`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function html(c, t) {
  const arLen = c.ar.length;
  const arSize = arLen < 40 ? 84 : arLen < 70 ? 72 : arLen < 110 ? 60 : 50;
  const txSize = c.text.length < 60 ? 54 : c.text.length < 100 ? 46 : 40;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Noto+Serif:ital,wght@0,500;0,700;1,500&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:${t.bg};font-family:'Noto Serif',serif;color:${t.text};position:relative;overflow:hidden}
.morning .moon{position:absolute;top:0;left:50%;margin-left:-60px;width:120px;height:60px;border-radius:0 0 120px 120px;background:#fbe7b5;box-shadow:0 0 60px 20px #f3c77a88}
.night .moon{position:absolute;top:95px;left:50%;margin-left:-28px;width:56px;height:56px;border-radius:50%;box-shadow:-12px 6px 0 0 ${t.gold}}
.frame{position:absolute;inset:40px;border:3px solid ${t.gold};border-radius:24px}
.frame2{position:absolute;inset:56px;border:1px solid ${t.gold}80;border-radius:16px}
svg.orn{position:absolute;fill:none;stroke:${t.gold};stroke-width:2.5}
.wrap{position:absolute;inset:150px 100px 150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:40px}
.title{font-size:34px;letter-spacing:5px;color:${t.gold};font-weight:700;text-shadow:0 2px 8px #0006}
.ar{font-family:'Amiri',serif;font-size:${arSize}px;line-height:1.75;direction:rtl;text-shadow:0 3px 12px #0007}
.line{width:220px;height:2px;background:linear-gradient(90deg,transparent,${t.gold},transparent)}
.tr{font-size:30px;font-style:italic;color:${t.sub};line-height:1.45;text-shadow:0 2px 6px #0006}
.text{font-size:${txSize}px;line-height:1.38;font-weight:500;text-shadow:0 2px 10px #0008}
.src{font-size:28px;color:${t.gold}}
.brand{position:absolute;bottom:78px;left:0;right:0;text-align:center;font-size:26px;letter-spacing:3px;color:${t.gold};opacity:.9}
</style></head><body class="${c.slot < '12' ? 'morning' : 'night'}">
<div class="moon"></div><div class="frame"></div><div class="frame2"></div>
${[[40, 40], [1040, 40], [40, 1310], [1040, 1310]].map(([x, y]) => `<svg class="orn" style="left:${x - 34}px;top:${y - 34}px" width="68" height="68">${star(34, 34, 30)}${star(34, 34, 14)}</svg>`).join('')}
<div class="wrap">
 <div class="title">${esc(c.title)}</div>
 <div class="ar">${esc(c.ar)}</div>
 <div class="tr">${esc(c.tr).replace(/-/g, '‑')}</div>
 <div class="line"></div>
 <div class="text">${esc(c.text)}</div>
 <div class="src">📚 ${esc(c.src)}</div>
</div>
<div class="brand">${esc(brand)}</div>
</body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const d of data.days) for (const c of d.posts) {
    if (c.type !== 'card') continue;
    const t = c.slot < '12' ? themes.morning : themes.night;
    await p.setContent(html(c, t), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const overflow = await p.evaluate(() => { const w = document.querySelector('.wrap'); return w.scrollHeight > w.clientHeight; });
    const f = path.join(outDir, `${d.date}_${c.slot.replace(':', '')}_${c.id}.png`);
    await p.screenshot({ path: f });
    console.log((overflow ? 'OVERFLOW ' : 'ok ') + f);
  }
  await b.close();
})();
