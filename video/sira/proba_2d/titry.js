const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,cj,out]=process.argv,R=path.resolve(__dirname,'../../..'),C=JSON.parse(fs.readFileSync(cj));
const logo='data:image/png;base64,'+fs.readFileSync(`${R}/oformlenie/avatar_kz.png`).toString('base64');
const css=`<meta charset="utf-8"><link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/800.css"><link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/600.css"><style>
@font-face{font-family:Hafs;src:url(file://${R}/fonts/hafs.ttf)}body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Montserrat,Hafs;color:#fff;text-align:center}
.h{position:absolute;top:60px;left:0;right:0;font-weight:600;font-size:27px;line-height:1.4;text-shadow:0 2px 8px #000,0 0 3px #000}.h img{width:88px;border-radius:50%;display:block;margin:0 auto 6px}
.t{position:absolute;left:70px;right:70px;top:300px;height:330px;display:flex;align-items:center;justify-content:center}.t div{font-weight:800;font-size:66px;line-height:1.22;text-wrap:balance;-webkit-text-stroke:10px #14213d;paint-order:stroke fill;text-shadow:0 6px 16px rgba(0,0,0,.55)}
.a{position:absolute;left:60px;right:60px;top:620px;}.a div{font-family:Hafs;font-size:104px;line-height:1.8;direction:rtl;color:#fbe7b2;text-shadow:0 4px 18px #000}.a p{font-weight:600;font-size:38px;color:#fff;text-shadow:0 2px 8px #000}
.e{position:absolute;left:60px;right:60px;top:640px}.e b{font-weight:800;font-size:86px;color:#f3cf7a}.e p{font-weight:600;font-size:40px;line-height:1.5;text-shadow:0 2px 8px #000}</style>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}}),f=`${out}/o.html`;
const s=async(h,n)=>{fs.writeFileSync(f,css+h);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);if(await p.evaluate(()=>{const e=document.querySelector('.t div');return e&&(e.offsetHeight>330||e.scrollWidth>942)}))console.log('НЕ ВЛЕЗ',n);await p.screenshot({path:`${out}/${n}.png`,omitBackground:true})};
await s('','blank');await s(`<div class="h"><img src="${logo}">@nur_dua_kz<br>Дәріс: ұстаз Нұрсұлтан Рысмағанбетұлы</div>`,'head');
for(let i=0;i<C.length;i++){const t=C[i][2],n='c'+String(i).padStart(2,'0');
await s(t==='AYAH'?`<div class="a"><div>وَٱتَّخَذَ ٱللَّهُ إِبۡرَٰهِيمَ خَلِيلٗا</div><p>«Ниса» сүресі, 125-аят</p></div>`:t==='END'?`<div class="e"><b>Жалғасы бар</b><p>Дәріс: ұстаз Нұрсұлтан Рысмағанбетұлы<br>YouTube: ARAL MEŞITI</p></div>`:`<div class="t"><div>${t}</div></div>`,n)}
await b.close()})();
