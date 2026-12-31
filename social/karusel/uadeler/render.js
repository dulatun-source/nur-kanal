const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const REPO=path.resolve(__dirname,'../../..'), D=__dirname, W=1080,H=1350;
const S=JSON.parse(fs.readFileSync(path.join(D,'slides.json'),'utf8'));
const fonts=['montserrat/500.css','montserrat/700.css','montserrat/800.css','lora/500.css','lora/600.css','lora/400-italic.css'].map(f=>`<link rel="stylesheet" href="file://${REPO}/node_modules/@fontsource/${f}">`).join('');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
const page=(s,k)=>`<!DOCTYPE html><html><head><meta charset="utf-8">${fonts}<style>@font-face{font-family:Hafs;src:url(file://${REPO}/fonts/hafs.ttf)}
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#120c06 url(file://${D}/bg.jpg) center/cover;-webkit-font-smoothing:antialiased}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,2,.55) 0%,rgba(10,6,2,.25) 55%,rgba(0,0,0,0) 75%)}
.brand{position:absolute;top:55px;left:0;right:0;text-align:center;font-family:Montserrat;font-weight:700;font-size:24px;letter-spacing:6px;color:#e9c46a}
.wrap{position:absolute;left:110px;right:110px;top:135px;height:570px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:26px}
.t1{font-family:Montserrat;font-weight:800;font-size:84px;letter-spacing:3px;color:#f2c94c}
.t2{font-family:Lora;font-weight:500;font-size:46px;line-height:1.3;color:#f6efe2}
.ar{font-family:Hafs;font-size:60px;line-height:1.7;direction:rtl;color:#f2c94c}
.ln{width:520px;height:2px;background:linear-gradient(90deg,transparent,#c9a75a,transparent)}
.tr{font-family:Montserrat;font-weight:500;font-size:30px;line-height:1.4;color:#efe4cf;letter-spacing:.5px}
.m{font-family:Lora;font-weight:600;font-size:44px;line-height:1.32;color:#fff}
.s{font-family:Lora;font-style:italic;font-size:30px;color:#bfb3a0}
.foot{position:absolute;bottom:60px;left:70px;right:70px;display:flex;justify-content:space-between;align-items:flex-end;font-family:Montserrat;font-weight:500;font-size:24px;color:#efe4cf;border-bottom:1px solid rgba(239,228,207,.6);padding-bottom:12px}
.num{font-weight:700;color:#e9c46a}
</style></head><body><div class="sh"></div><div class="brand">НҰР · ДҰҒА МЕН ЗІКІР</div>
<div class="wrap" style="${s.ar&&s.ar.length>50?"zoom:.78":""}">${s.cover?`<div class="t1">${esc(s.t1)}</div><div class="t2">${esc(s.t2)}</div>`:`<div class="ar">${esc(s.ar)}</div><div class="ln"></div><div class="tr">${esc(s.tr)}</div><div class="m">${esc(s.m)}</div><div class="s">${esc(s.s)}</div>`}</div>
<div class="foot"><span>@nur.dua.kz</span><span class="num">${k<S.length?(k===1?'оңға жылжытыңыз →':`${k} / ${S.length}`):'сақтап қойыңыз 🤍'}</span></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:H}});const tmp=path.join(D,'_s.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(tmp,page(S[i],i+1));await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>{const w=document.querySelector('.wrap');return w.scrollHeight>w.clientHeight+2});if(o)console.log('OVERFLOW',i+1);
await p.screenshot({path:path.join(D,`${i+1}.jpg`),type:'jpeg',quality:92});}fs.unlinkSync(tmp);await b.close();})();
