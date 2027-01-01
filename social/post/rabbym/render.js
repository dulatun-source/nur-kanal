// «Раббым біледі…» — карточка 1080×1350 (одобрено владельцем 01.01.2027)
const H=+(process.argv[2]||1350),OUT=process.argv[3]||'1.jpg';
const {chromium}=require('playwright');const path=require('path');
const F=path.resolve(__dirname,'../../../node_modules/@fontsource/montserrat/files');
const ff=(w)=>['cyrillic','cyrillic-ext','latin'].map(s=>`@font-face{font-family:M;font-weight:${w};src:url(file://${F}/montserrat-${s}-${w}-normal.woff2)}`).join('');
const L=['біледі','көреді','естиді','береді','емдейді','кешіреді','қорғайды','орындайды','бағыттайды','тастамайды','жауап береді','жақсы көреді'];
const html=`<html><head><style>${ff(400)}${ff(500)}${ff(700)}
body{margin:0;width:1080px;height:${H}px;background:radial-gradient(ellipse at 50% 40%,#1c1c20 0%,#0c0c0e 75%);font-family:M;color:#f2f2f2;display:flex;flex-direction:column;justify-content:center;padding-left:140px;box-sizing:border-box}
.l{font-size:50px;font-weight:400;line-height:1.52;letter-spacing:.3px}.l b{font-weight:400;color:#d9d9d9}
.last{margin-top:26px;font-size:50px;font-weight:700;color:#fff}
.h{position:absolute;top:60px;left:0;right:0;text-align:center;font-size:22px;letter-spacing:6px;color:#8a8a90;font-weight:500}
.f{position:absolute;bottom:56px;left:0;right:0;text-align:center;font-size:24px;color:#8a8a90;font-weight:500;letter-spacing:1px}
</style></head><body><div class=h>НҰР · ДҰҒА МЕН ЗІКІР</div>
${L.map(x=>`<div class=l>Раббым ${x}.</div>`).join('')}
<div class=last>Раббым маған жеткілікті ✨🤍</div><div class=f>@nur.dua.kz</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
const fs=require('fs');const hp=path.join(require('os').tmpdir(),'rabbym.html');fs.writeFileSync(hp,html);await p.goto('file://'+hp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:path.join(__dirname,OUT),type:'jpeg',quality:92});await b.close();})();
