// node dy.js lang  -> ov/<lang>/top.png, ov/<lang>/PP_K.png, ov/<lang>/sent.json
const { chromium } = require('playwright');
const fs = require('fs');
const lang = process.argv[2];
const V = process.env.V||''; // V=2 -> script_<lang>_v2.txt, ov2/
const P = fs.readFileSync(`${__dirname}/script_${lang}${V?'_v'+V:''}.txt`,'utf8').trim().split('\n').map(l=>l.replace(/^\d+\.\s*/,''));
const H = {kz:'@nur_dua_kz',qq:'@nur_dua_qq',uz:'@nur_dua_uz',ru:'@nur_dua_ru'};
const R = '/home/user/nur-kanal';
const out = `${__dirname}/ov${V}/${lang}`; fs.mkdirSync(out,{recursive:true});
// split into sentences, keep quotes together; merge very short pieces
function split(s){
  const parts = s.match(/[^.!?…]+(?:[.!?…]+[»"]?|$)\s*/g).map(x=>x.trim()).filter(Boolean);
  const r=[]; for(const p of parts){ if(r.length && (p.length<40 || r[r.length-1].length<40) && (r[r.length-1]+p).length<190) r[r.length-1]+=' '+p; else r.push(p);} return r;
}
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css = `<link rel="stylesheet" href="${R}/node_modules/@fontsource/montserrat/700.css"><link rel="stylesheet" href="${R}/node_modules/@fontsource/montserrat/600.css">
<style>body{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden;position:relative}
.top{position:absolute;top:70px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:10px}
.top img{width:104px;height:104px;border-radius:50%;box-shadow:0 4px 18px #0008}
.top div{font-family:Montserrat;font-weight:600;font-size:30px;color:#fff;letter-spacing:1px;text-shadow:0 2px 10px #000c}
.shade{position:absolute;left:0;right:0;bottom:0;height:820px;background:linear-gradient(transparent,rgba(0,0,0,.55) 35%,rgba(0,0,0,.75))}
.box{position:absolute;left:70px;right:70px;bottom:230px;height:440px;display:flex;align-items:flex-end;justify-content:center}
.t{font-family:Montserrat;font-weight:700;color:#fff;text-align:center;line-height:1.3;text-shadow:0 3px 14px #000}
</style>`;
(async()=>{
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1080,height:1920}});
  const logo='data:image/png;base64,'+fs.readFileSync(`${R}/oformlenie/avatar_${lang}.png`).toString('base64');
  const f=`${__dirname}/o.html`;
  fs.writeFileSync(f,`<html><head><meta charset="utf-8">${css}</head><body><div class="shade"></div><div class="top"><img src="${logo}"><div>${H[lang]}</div></div></body></html>`);
  await p.goto('file://'+f); await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`${out}/top.png`,omitBackground:true});
  const S=[];
  for(let i=0;i<P.length;i++){ const ss=split(P[i]); S.push(ss);
    for(let k=0;k<ss.length;k++){
      fs.writeFileSync(f,`<html><head><meta charset="utf-8">${css}</head><body><div class="box"><div class="t" id="t">${esc(ss[k])}</div></div></body></html>`);
      await p.goto('file://'+f); await p.evaluate(()=>document.fonts.ready);
      const fs_=await p.evaluate(()=>{const t=document.getElementById('t');let s=54;t.style.fontSize=s+'px';while((t.scrollHeight>430||t.scrollWidth>940)&&s>30){s-=2;t.style.fontSize=s+'px'}return s});
      if(fs_<=30) console.log('SMALL',i,k);
      await p.screenshot({path:`${out}/${String(i).padStart(2,'0')}_${k}.png`,omitBackground:true});
    }}
  fs.writeFileSync(`${out}/sent.json`,JSON.stringify(S));
  fs.unlinkSync(f); await b.close();
})();
