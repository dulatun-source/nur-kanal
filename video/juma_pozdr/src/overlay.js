const { chromium } = require('playwright');
const fs = require('fs');
const T = {
  ru: ['Джума', 'мубарак!', '@nur_dua_ru'],
  kz: ['Жума', 'мүбәрак болсын!', '@nur_dua_kz'],
  qq: ['Juma', 'mubárek bolsın!', '@nur_dua_qq'],
  uz: ['Juma', 'muborak boʻlsin!', '@nur_dua_uz'],
  tj: ['Ҷумъа', 'муборак бод!', '@nur_dua_tj'],
  en: ['Jumu‘ah', 'Mubarak!', '@nur_dua_en'],
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [l, [a, s, h]] of Object.entries(T).filter(e=>e[0]==(process.env.L||e[0]))) {
    const logo = 'data:image/png;base64,' + fs.readFileSync(`/home/user/nur-kanal/oformlenie/avatar_${l}.png`).toString('base64');
    fs.writeFileSync('o.html', `<html><head><meta charset="utf-8">
<link rel="stylesheet" href="node_modules/@fontsource/great-vibes/400.css">
<link rel="stylesheet" href="node_modules/@fontsource/montserrat/700.css">
<style>body{margin:0;width:1080px;height:1920px;background:transparent;position:relative}
.t{position:absolute;left:0;right:0;top:690px;text-align:center;color:#0c2c4f}
.a{font-family:'Great Vibes';font-size:270px;line-height:1;text-shadow:0 0 30px #fff,0 0 12px #fff}
.s{font-family:Montserrat;font-weight:700;font-size:62px;margin-top:-10px;letter-spacing:1px;text-shadow:0 0 24px #fff,0 0 10px #fff}
.ub{position:relative;display:inline-block;z-index:2}.ub::after{content:'';position:absolute;left:-2%;width:62%;top:79%;height:9px;border-radius:5px;background:#0c2c4f;transform:rotate(-8deg)}
.top{position:absolute;top:70px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:12px}
.top img{width:120px;height:120px;border-radius:50%;box-shadow:0 4px 18px #0004}
.top div{font-family:Montserrat;font-weight:700;font-size:30px;color:#fff;text-shadow:0 2px 8px #0008}
</style></head><body><div class="top"><img src="${logo}"><div>${h}</div></div>
<div class="t"><div class="a">${a.replace('ұ','<span class="ub">у</span>')}</div><div class="s">${s}</div></div></body></html>`);
    await p.goto('file://' + __dirname + '/o.html'); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `ov_${l}.png`, omitBackground: true });
  }
  await b.close();
})();
