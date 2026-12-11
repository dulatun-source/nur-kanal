const { chromium } = require('playwright'); const z=require(__dirname+'/zakrep.json');
const html=([w,b])=>`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Noto+Serif:wght@600;700&display=block" rel="stylesheet">
<style>*{margin:0}body{width:1280px;height:720px;background:radial-gradient(ellipse at 50% 40%,#21466b 0%,#0f2238 60%,#081422 100%);font-family:'Noto Serif';color:#f2d27a;position:relative;overflow:hidden}
.f{position:absolute;inset:28px;border:3px solid #c9a24a;border-radius:20px}.f2{position:absolute;inset:42px;border:1px solid #c9a24a80;border-radius:14px}
.c{position:absolute;left:0;right:0;text-align:center}
.ar{top:165px;font-family:Amiri;font-size:120px;color:#fff3d6;text-shadow:0 0 40px #e8b84a55}
.w{top:385px;font-size:66px;color:#fff3d6}.b{top:500px;font-size:34px;letter-spacing:8px}
.m{position:absolute;top:62px;left:620px;width:44px;height:44px;border-radius:50%;box-shadow:-10px 5px 0 0 #f2d27a}
</style></head><body><div class="f"></div><div class="f2"></div><div class="m"></div>
<div class="c ar">السَّلَامُ عَلَيْكُمْ</div><div class="c w">${w}</div><div class="c b">${b}</div></body></html>`;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1280,height:720}});
for(const l of (process.argv.slice(2).length?process.argv.slice(2):['ru','kz','qq','uz','tj','en'])){await p.setContent(html(z[l].banner),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:__dirname+`/zakrep_${l}.png`});}await br.close();})();
