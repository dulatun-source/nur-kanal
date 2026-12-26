const { chromium } = require('playwright'); const fs=require('fs');
const star=(cx,cy,r,k)=>{let p=[];for(let i=0;i<16;i++){const a=Math.PI*i/8-Math.PI/2,rr=i%2?r*k:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return p.join(' ')};
const L={ru:['НУР','дуа и зикр'],kz:['НҰР','дұға мен зікір'],qq:['НУР','дуўа ҳәм зикир'],uz:['NUR','duo va zikr']};
const html=([name,sub])=>`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Noto+Serif:wght@700&display=block" rel="stylesheet">
<style>*{margin:0}body{width:640px;height:640px;background:radial-gradient(circle at 50% 45%,#21466b 0%,#0f2238 60%,#081422 100%);position:relative;overflow:hidden;font-family:'Noto Serif'}
svg{position:absolute;inset:0}.c{position:absolute;left:0;right:0;text-align:center;color:#f2d27a}
.ar{top:150px;font-family:Amiri;font-size:190px;line-height:1;text-shadow:0 0 40px #e8b84a66}
.nm{top:378px;font-size:72px;letter-spacing:14px;text-indent:14px;text-shadow:0 0 20px #e8b84a44}
.sb{top:470px;font-size:30px;letter-spacing:3px;color:#d9bd76}
</style></head><body>
<svg width="640" height="640"><polygon points="${star(320,320,300,0.80)}" fill="none" stroke="#c9a24a" stroke-width="4" opacity=".85"/>
<polygon points="${star(320,320,282,0.80)}" fill="none" stroke="#c9a24a" stroke-width="1.5" opacity=".5"/>
<circle cx="320" cy="118" r="26" fill="#f2d27a"/><circle cx="332" cy="111" r="23" fill="#16304d"/></svg>
<div class="c ar">نور</div><div class="c nm">${name}</div><div class="c sb">${sub}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:640}});
for(const l in L){await p.setContent(html(L[l]),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:`/home/user/kanal/oformlenie/avatar_${l}.png`});}
await p.setViewportSize({width:760,height:200});
await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:20px;padding:20px">${Object.keys(L).map(l=>`<img src="data:image/png;base64,${fs.readFileSync('/home/user/kanal/oformlenie/avatar_'+l+'.png').toString('base64')}" style="width:160px;height:160px;border-radius:50%">`).join('')}</body>`);
await p.screenshot({path:'/home/user/kanal/oformlenie/preview_krug.png'});await b.close();})();
