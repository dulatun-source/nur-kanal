// Текстовый пост Telegram → картинки 1080×1350 для Instagram и TikTok (карусель).
// node social/slides.js <job.json>   job: [{"out":"social/out/x", "text":"...", "night":true}]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const REPO = path.join(__dirname, '..');
const W = 1080, H = 1350;
const brand = JSON.parse(fs.readFileSync(path.join(REPO, 'config.json'), 'utf8')).channels.kz.brand;
const fonts = ['amiri/400.css', 'montserrat/500.css', 'montserrat/700.css', 'lora/500.css', 'lora/600.css', 'lora/400.css', 'lora/400-italic.css']
  .map(f => `<link rel="stylesheet" href="file://${REPO}/node_modules/@fontsource/${f}">`).join('');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/،/g, '<span style="font-family:Amiri">،</span>').replace(/ﷺ/g, '<span style="font-family:Amiri;font-weight:400">ﷺ</span>').replace(/\n/g, '<br>');
function starPattern(id, size, color, op, sw = 1.2) {
  const c = size / 2, r = size * 0.34;
  const sq = rot => { const p = []; for (let i = 0; i < 4; i++) { const a = rot + Math.PI / 2 * i + Math.PI / 4; p.push((c + r * Math.cos(a)).toFixed(2) + ',' + (c + r * Math.sin(a)).toFixed(2)); } return p.join(' '); };
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><g fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="${sw}">
    <polygon points="${sq(0)}"/><polygon points="${sq(Math.PI / 4)}"/><line x1="0" y1="${c}" x2="${c - r}" y2="${c}"/><line x1="${c + r}" y1="${c}" x2="${size}" y2="${c}"/>
    <line x1="${c}" y1="0" x2="${c}" y2="${c - r}"/><line x1="${c}" y1="${c + r}" x2="${c}" y2="${size}"/></g></pattern>`;
}
const arch = (x, y, w, h, pk) => { const cx = x + w / 2; return `M${x},${y + h} L${x},${y + pk} Q${x},${y + pk * .35} ${cx},${y} Q${x + w},${y + pk * .35} ${x + w},${y + pk} L${x + w},${y + h} Z`; };
const AR = /[\u0600-\u06FF]/;
function para(t) {
  t = t.trim();
  if (AR.test(t) && !/[а-яәіңғүұқөһ]/i.test(t)) return `<div class="ar">${esc(t)}</div>`;
  if (/^~[\s\S]*~$/.test(t)) return `<div class="mean">${esc(t.slice(1, -1))}</div>`;
  return `<div class="p">${t.split('\n').map(l => /^(📚|📖)/.test(l) ? `<span class="src">${esc(l)}</span>` : esc(l)).join('<br>')}</div>`;
}
function page(title, body, night, k, n, scale) {
  const P = night ? { bg: '#0f1e33', pat: '#c9a75a', panel: '#13263f', line: '#c9a75a', label: '#c9a75a', ar: '#f6ecd3', tx: '#f3ead6', src: '#c9a75a' }
                  : { bg: '#efe6d2', pat: '#b08a3e', panel: '#fbf7ee', line: '#b08a3e', label: '#0f5a46', ar: '#0d3d31', tx: '#1d2a26', src: '#9a7634' };
  const f = 38 * scale;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${fonts}<style>@font-face{font-family:Hafs;src:url(file://${REPO}/fonts/hafs.ttf)}
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
svg{position:absolute;inset:0}
.wrap{position:absolute;left:150px;right:150px;top:300px;bottom:175px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:${28 * scale}px}
.label{font-family:Montserrat;font-weight:700;font-size:26px;letter-spacing:4px;line-height:1.4;color:${P.label};text-transform:uppercase}
.p{font-family:Lora;font-weight:500;font-size:${f}px;line-height:1.42;color:${P.tx}}
.mean{font-family:Lora;font-weight:600;font-size:${f}px;line-height:1.4;color:${P.tx}}
.ar{font-family:Hafs;font-size:${f * 1.3}px;line-height:1.75;direction:rtl;color:${P.ar}}
.src{font-family:Montserrat;font-weight:500;font-size:${Math.max(22, f * .66)}px;color:${P.src}}
.brand{position:absolute;bottom:118px;left:0;right:0;text-align:center;font-family:Montserrat;font-weight:700;font-size:20px;letter-spacing:5px;color:${P.line}}
.num{position:absolute;top:186px;left:0;right:0;text-align:center;font-family:Montserrat;font-weight:700;font-size:22px;letter-spacing:3px;color:${P.line}}
</style></head><body><svg width="${W}" height="${H}"><defs>${starPattern('pt', 90, P.pat, night ? .22 : .35)}</defs>
<rect width="${W}" height="${H}" fill="${P.bg}"/><rect width="${W}" height="${H}" fill="url(#pt)"/>
<path d="${arch(90, 90, 900, 1170, 260)}" fill="${P.panel}" stroke="${P.line}" stroke-width="3"/>
<path d="${arch(108, 112, 864, 1130, 250)}" fill="none" stroke="${P.line}" stroke-opacity=".55" stroke-width="1.5"/></svg>
${n > 1 ? `<div class="num">${k} / ${n}</div>` : ''}
<div class="wrap">${k === 1 ? `<div class="label">${esc(title)}</div>` : ''}${body.map(para).join('')}</div>
<div class="brand">${esc(brand)}</div></body></html>`;
}
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: W, height: H } });
  const tmp = path.join(REPO, '_slide.html'); process.on('exit', () => { try { fs.unlinkSync(tmp); } catch (e) {} });
  const over = async (html) => { fs.writeFileSync(tmp, html); await pg.goto('file://' + tmp, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready);
    return pg.evaluate(() => { const w = document.querySelector('.wrap'); return w.scrollHeight > w.clientHeight + 2; }); };
  for (const j of jobs) {
    const ps = j.text.split(/\n\s*\n/).map(s => s.trim()).filter(s => s && !/^#/.test(s));
    const title = ps.shift();
    // раскладываем абзацы по слайдам
    // сначала пробуем уместить всё на одну картинку (шрифт можно уменьшить до 75%)
    let one = false; for (let s = 1; s >= .75 && !one; s -= .05) one = !(await over(page(title, ps, j.night, 1, 1, s)));
    const slides = []; let cur = [];
    if (one) slides.push(ps); else for (const p of ps) {
      if (cur.length && await over(page(title, [...cur, p], j.night, slides.length + 1, 2, 1))) { slides.push(cur); cur = []; }
      cur.push(p);
    }
    if (cur.length) slides.push(cur);
    // короткий хвост (одна строка) — переносим на предыдущий слайд
    if (slides.length > 1 && slides[slides.length - 1].join('').length < 160 && !(await over(page(title, [...slides[slides.length - 2], ...slides[slides.length - 1]], j.night, 2, 2, .8)))) { const t = slides.pop(); slides[slides.length - 1].push(...t); }
    fs.mkdirSync(j.out, { recursive: true });
    for (let i = 0; i < slides.length; i++) {
      let s = 1; while (s > .6 && await over(page(title, slides[i], j.night, i + 1, slides.length, s))) s -= .04;
      await pg.screenshot({ path: path.join(j.out, `${i + 1}.jpg`), type: 'jpeg', quality: 92 });
    }
    console.log(j.out, slides.length);
  }
  await b.close();
})();
