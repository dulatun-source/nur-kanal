// Рендер карточек дуа: node render.js content/week1_ru.json ru [cardId...]
// Нужны шрифты: npm install (см. package.json). Утро чередует дизайн A (светлый) и B (изумруд) по дням,
// вечер — тёмно-синий вариант A.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const REPO = __dirname;
const [, , file, lang, ...only] = process.argv;
const outDir = path.join(REPO, 'out', lang);
let variant = 'A';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const brand = JSON.parse(fs.readFileSync(path.join(REPO, 'config.json'), 'utf8')).channels[lang].brand;
fs.mkdirSync(outDir, { recursive: true });
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/،/g, '<span style="font-family:Amiri">،</span>').replace(/ﷺ/g, '<span style="font-family:Amiri;font-weight:400">ﷺ</span>');
const W = 1080, H = 1350;

const fonts = ['amiri/400.css', 'amiri/700.css', 'montserrat/500.css', 'montserrat/700.css', 'lora/500.css', 'lora/600.css', 'lora/400.css', 'lora/400-italic.css']
  .map(f => `<link rel="stylesheet" href="node_modules/@fontsource/${f}">`).join('');

// 8-конечная звезда (два квадрата) — паттерн
function starPattern(id, size, color, op, sw = 1.2) {
  const c = size / 2, r = size * 0.34;
  const sq = (rot) => { const p = []; for (let i = 0; i < 4; i++) { const a = rot + Math.PI / 2 * i + Math.PI / 4; p.push((c + r * Math.cos(a)).toFixed(2) + ',' + (c + r * Math.sin(a)).toFixed(2)); } return p.join(' '); };
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">
   <g fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="${sw}">
    <polygon points="${sq(0)}"/><polygon points="${sq(Math.PI / 4)}"/>
    <line x1="0" y1="${c}" x2="${c - r}" y2="${c}"/><line x1="${c + r}" y1="${c}" x2="${size}" y2="${c}"/>
    <line x1="${c}" y1="0" x2="${c}" y2="${c - r}"/><line x1="${c}" y1="${c + r}" x2="${c}" y2="${size}"/>
   </g></pattern>`;
}
// Стрельчатая арка (михраб)
function archPath(x, y, w, h, peak) {
  const cx = x + w / 2;
  return `M${x},${y + h} L${x},${y + peak} Q${x},${y + peak * 0.35} ${cx},${y} Q${x + w},${y + peak * 0.35} ${x + w},${y + peak} L${x + w},${y + h} Z`;
}
function sizes(c) {
  const a = c.ar.length, t = c.text.length;
  const tx = t < 60 ? 46 : t < 100 ? 42 : t < 150 ? 38 : 34;
  return {
    ar: a < 40 ? 80 : a < 70 ? 68 : a < 110 ? 58 : a < 160 ? 50 : 44,
    tx,
    // транскрипция — того же размера, что и перевод (правило владельца, 17.12.2026)
    tr: tx,
  };
}
const sun = (cx, cy, col) => `<g fill="${col}"><circle cx="${cx}" cy="${cy}" r="26"/>${Array.from({ length: 12 }, (_, i) => { const a = Math.PI / 6 * i; return `<rect x="${cx - 3}" y="${cy - 52}" width="6" height="16" rx="3" transform="rotate(${i * 30} ${cx} ${cy})"/>`; }).join('')}</g>`;
const moon = (cx, cy, col, cut) => `<circle cx="${cx}" cy="${cy}" r="28" fill="${col}"/><circle cx="${cx + 12}" cy="${cy - 8}" r="24" fill="${cut}"/>`;

const V = {
  // A — светлый: кремовая бумага, тонкий паттерн, зелёный текст
  A: night => {
    const P = night ? { bg: '#0f1e33', pat: '#c9a75a', panel: '#13263f', line: '#c9a75a', label: '#c9a75a', ar: '#f6ecd3', tx: '#f3ead6', tr: '#c9bc9c', src: '#c9a75a' }
                    : { bg: '#efe6d2', pat: '#b08a3e', panel: '#fbf7ee', line: '#b08a3e', label: '#0f5a46', ar: '#0d3d31', tx: '#1d2a26', tr: '#6b5f48', src: '#9a7634' };
    return { P, svg: `<rect width="${W}" height="${H}" fill="${P.bg}"/><rect width="${W}" height="${H}" fill="url(#pt)"/>
      <path d="${archPath(90, 90, 900, 1170, 260)}" fill="${P.panel}" stroke="${P.line}" stroke-width="3"/>
      <path d="${archPath(108, 112, 864, 1130, 250)}" fill="none" stroke="${P.line}" stroke-opacity=".55" stroke-width="1.5"/>
      ${night ? moon(540, 200, P.line, P.panel) : sun(540, 205, P.line)}`, defs: starPattern('pt', 90, P.pat, night ? .22 : .35), top: 290 };
  },
  // B — изумруд и золото
  B: night => {
    const P = night ? { bg: '#0b1626', pat: '#d4af5f', line: '#d4af5f', label: '#d4af5f', ar: '#fff7e2', tx: '#f5ecd6', tr: '#cdbf9e', src: '#d4af5f', panel: '#0e1d33' }
                    : { bg: '#0d3b33', pat: '#e3c171', line: '#e3c171', label: '#e3c171', ar: '#fffaf0', tx: '#f7f0dc', tr: '#cfe0d6', src: '#e3c171', panel: '#0f463c' };
    return { P, svg: `<rect width="${W}" height="${H}" fill="${P.bg}"/><rect width="${W}" height="${H}" fill="url(#pt)"/>
      <path d="${archPath(80, 80, 920, 1190, 280)}" fill="${P.panel}" stroke="${P.line}" stroke-width="4"/>
      <path d="${archPath(100, 104, 880, 1146, 268)}" fill="none" stroke="${P.line}" stroke-opacity=".6" stroke-width="1.5"/>
      ${night ? moon(540, 210, P.line, P.panel) : sun(540, 215, P.line)}`, defs: starPattern('pt', 120, P.pat, .16, 1.5), top: 300 };
  },
  // C — плоский пейзаж: небо, солнце/луна, силуэт мечети
  C: night => {
    const P = night ? { sky: ['#0a1426', '#13243f', '#1d3557'], sil: '#060d19', bg: '#0b1528', line: '#d4af5f', label: '#d4af5f', ar: '#fff7e2', tx: '#f2ead6', tr: '#b9b2a0', src: '#d4af5f', panel: '#0b1528' }
                    : { sky: ['#f7c873', '#f3a96b', '#e98c6a'], sil: '#123c38', bg: '#123c38', line: '#f2c66d', label: '#f2c66d', ar: '#fffaf0', tx: '#f7f0dc', tr: '#cfe0d6', src: '#f2c66d', panel: '#123c38' };
    const sky = `<rect width="${W}" height="140" fill="${P.sky[0]}"/><rect y="140" width="${W}" height="110" fill="${P.sky[1]}"/><rect y="250" width="${W}" height="150" fill="${P.sky[2]}"/>`;
    const orb = night ? `${moon(800, 130, '#f4e3b0', P.sky[0])}${[[150, 70], [260, 160], [420, 60], [640, 110], [950, 210], [90, 230], [980, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f4e3b0"/>`).join('')}`
                      : `<circle cx="540" cy="330" r="120" fill="#fff1c9"/>`;
    // силуэт: купол + 2 минарета + домики
    const s = P.sil, base = 400;
    const mosque = `<g fill="${s}">
      <rect x="0" y="${base - 40}" width="${W}" height="${H}"/>
      <rect x="400" y="${base - 120}" width="280" height="120"/>
      <path d="M420,${base - 120} Q420,${base - 250} 540,${base - 285} Q660,${base - 250} 660,${base - 120} Z"/>
      <rect x="537" y="${base - 320}" width="6" height="40"/><circle cx="540" cy="${base - 324}" r="8"/>
      <rect x="320" y="${base - 260}" width="34" height="260"/><path d="M314,${base - 260} L337,${base - 310} L360,${base - 260} Z"/><rect x="310" y="${base - 200}" width="54" height="10"/>
      <rect x="726" y="${base - 260}" width="34" height="260"/><path d="M720,${base - 260} L743,${base - 310} L766,${base - 260} Z"/><rect x="716" y="${base - 200}" width="54" height="10"/>
      <path d="M150,${base - 40} L150,${base - 90} Q150,${base - 150} 210,${base - 160} Q270,${base - 150} 270,${base - 90} L270,${base - 40} Z"/>
      <path d="M810,${base - 40} L810,${base - 90} Q810,${base - 150} 870,${base - 160} Q930,${base - 150} 930,${base - 90} L930,${base - 40} Z"/>
      <rect x="0" y="${base - 70}" width="150" height="40"/><rect x="930" y="${base - 70}" width="150" height="40"/>
    </g>`;
    return { P, svg: `${sky}${orb}${mosque}<rect x="60" y="${base + 10}" width="960" height="2" fill="${P.line}" opacity=".7"/>
      <rect x="40" y="40" width="1000" height="1270" rx="0" fill="none" stroke="${P.line}" stroke-width="3"/>`, defs: '', top: 440 };
  },
};

function html(c, night) {
  const { P, svg, defs, top } = V[variant](night);
  const z = sizes(c);
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${fonts}<style>@font-face{font-family:Hafs;src:url(fonts/hafs.ttf)}
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
svg.bg{position:absolute;inset:0}
.wrap{position:absolute;left:150px;right:150px;top:${top}px;bottom:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:30px}
.label{font-family:Montserrat;font-weight:700;font-size:24px;letter-spacing:6px;color:${P.label};text-transform:uppercase}
.ar{font-family:Hafs;font-weight:400;font-size:${Math.round(z.ar*1.12)}px;line-height:1.8;direction:rtl;color:${P.ar}}
.tr{font-family:Lora;font-style:normal;font-weight:400;font-size:${z.tr}px;line-height:1.45;color:${P.tr}}
.div{display:flex;align-items:center;gap:14px;color:${P.line}}.div i{display:block;width:110px;height:2px;background:${P.line}}.div b{width:10px;height:10px;transform:rotate(45deg);background:${P.line}}
.tx{font-family:Lora;font-weight:600;font-size:${z.tx}px;line-height:1.4;color:${P.tx}}
.src{font-family:Montserrat;font-weight:500;font-size:24px;letter-spacing:1px;color:${P.src}}
.brand{position:absolute;bottom:${variant === 'C' ? 70 : 118}px;left:0;right:0;text-align:center;font-family:Montserrat;font-weight:700;font-size:20px;letter-spacing:5px;color:${P.line};text-transform:uppercase;opacity:.9}
</style></head><body>
<svg class="bg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${svg}</svg>
<div class="wrap">
 <div class="label">${esc(c.title)}</div>
 <div class="ar">${esc(c.ar)}</div>
 <div class="tr">${esc(c.tr).replace(/-/g, '‑')}</div>
 <div class="div"><i></i><b></b><i></i></div>
 <div class="tx">${esc(c.text).replace(/-/g, "‑")}</div>
 <div class="src">${esc(c.src)}</div>
</div>
<div class="brand">${esc(brand)}</div>
</body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const tmp = path.join(__dirname, '_card.html');
  process.on('exit', () => { try { fs.unlinkSync(tmp); } catch (e) {} });
  for (const d of data.days) for (const c of d.posts) {
    if (c.type !== 'card' || (only.length && !only.includes(c.id))) continue;
    const night = c.slot >= '12';
    variant = night ? 'A' : (data.days.indexOf(d) % 2 ? 'B' : 'A');
    fs.writeFileSync(tmp, html(c, night));
    await p.goto('file://' + tmp, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    // если не помещается — равномерно уменьшаем арабский, транскрипцию и перевод
    const of = await p.evaluate(() => {
      const w = document.querySelector('.wrap'), els = [...w.querySelectorAll('.ar,.tr,.tx')];
      const base = els.map(e => parseFloat(getComputedStyle(e).fontSize));
      for (let k = 1; k > 0.6 && w.scrollHeight > w.clientHeight + 2; k -= 0.03) els.forEach((e, i) => e.style.fontSize = base[i] * k + 'px');
      return w.scrollHeight > w.clientHeight + 2; });
    const f = path.join(outDir, `${d.date}_${c.slot.replace(':', '')}_${c.id}.png`);
    await p.screenshot({ path: f });
    console.log((of ? 'OVERFLOW ' : 'ok ') + f);
  }
  await b.close();
})();
