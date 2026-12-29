// node overlay.js <папка серии> <lang> <куда PNG> — надписи для кадров серии «Сира»
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,dir,lang,out]=process.argv,R=path.resolve(__dirname,'../..');
const D=JSON.parse(fs.readFileSync(`${dir}/${lang}.json`,'utf8'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const logo='data:image/png;base64,'+fs.readFileSync(`${R}/oformlenie/avatar_${lang}.png`).toString('base64');
const css=`<link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/700.css"><link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/600.css">
<style>@font-face{font-family:Hafs;src:url(file://${R}/fonts/hafs.ttf)}
body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Montserrat,Hafs;color:#fff}
.top{position:absolute;top:70px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:10px;font-weight:600;font-size:28px;letter-spacing:1px;text-shadow:0 2px 10px #000}
.top img{width:100px;height:100px;border-radius:50%}.top b{font-size:32px;font-weight:700;color:#f3cf7a}
.shade{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(transparent,rgba(0,0,0,.55) 40%,rgba(0,0,0,.78))}
.shadet{position:absolute;left:0;right:0;top:0;height:330px;background:linear-gradient(rgba(0,0,0,.6),transparent)}
.box{position:absolute;left:80px;right:80px;bottom:330px;height:420px;display:flex;align-items:flex-end;justify-content:center}
.t{font-weight:700;font-size:54px;text-align:center;text-wrap:balance;line-height:1.32;text-shadow:0 3px 14px #000}
.a{position:absolute;left:70px;right:70px;top:430px;text-align:center}.a div{font-family:Hafs;font-size:92px;line-height:1.75;direction:rtl;color:#fbe7b2;text-shadow:0 3px 18px #000}
.a p{font-size:36px;font-weight:600;color:#f3cf7a}</style>`;
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});const f=`${out}/o.html`;
const shot=async(h,n)=>{fs.writeFileSync(f,`<html><head><meta charset="utf-8">${css}</head><body>${h}</body></html>`);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
 const bad=await p.evaluate(()=>{const t=document.querySelector('.t');return t&&(t.scrollHeight>420||t.scrollWidth>920)});if(bad)console.log('НЕ ВЛЕЗ',n);await p.screenshot({path:`${out}/${n}.png`,omitBackground:true})};
for(let i=0;i<D.scenes.length;i++){const a=(D.ayah||{})[i];
 await shot(`<div class="shade"></div><div class="shadet"></div><div class="top"><img src="${logo}"><div>${D.handle}</div><b>${esc(D.top)}</b></div>`+(a?`<div class="a"><div>${a[0]}</div><p>${a[1]}</p></div>`:''),`top_${i}`);
 for(let k=0;k<D.scenes[i].length;k++)await shot(`<div class="box"><div class="t">${esc(D.scenes[i][k])}</div></div>`,`${i}_${k}`)}
await b.close()})();
