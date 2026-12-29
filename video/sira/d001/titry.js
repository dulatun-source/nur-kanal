const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const W=process.argv[2],R=path.resolve(__dirname,'../../..'),L=JSON.parse(fs.readFileSync(`${W}/lay.json`));
const logo='data:image/png;base64,'+fs.readFileSync(`${R}/oformlenie/avatar_kz.png`).toString('base64');
const A={A1:['قُلۡ إِن كُنتُمۡ تُحِبُّونَ ٱللَّهَ فَٱتَّبِعُونِي يُحۡبِبۡكُمُ ٱللَّهُ وَيَغۡفِرۡ لَكُمۡ ذُنُوبَكُمۡ','«Әли Имран» сүресі, 31-аят'],A2:['وَرَفَعۡنَا لَكَ ذِكۡرَكَ','«Шарх» сүресі, 4-аят'],A3:['آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ','Азаннан кейінгі дұға (Бұхари)'],A4:['وَعَجِلۡتُ إِلَيۡكَ رَبِّ لِتَرۡضَىٰ','«Таһа» сүресі, 84-аят'],A5:['وَلَسَوۡفَ يُعۡطِيكَ رَبُّكَ فَتَرۡضَىٰٓ','«Духа» сүресі, 5-аят']};
const css=`<meta charset="utf-8"><link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/800.css"><link rel="stylesheet" href="file://${R}/node_modules/@fontsource/montserrat/600.css"><style>
@font-face{font-family:Saw;unicode-range:U+FDFA;src:url(file://${R}/node_modules/@fontsource/amiri/files/amiri-arabic-700-normal.woff2)}@font-face{font-family:Hafs;src:url(file://${R}/fonts/hafs.ttf)}body{margin:0;width:1920px;height:1080px;position:relative;overflow:hidden;font-family:Saw,Montserrat,Hafs;color:#fff;text-align:center}
.h{position:absolute;top:36px;left:44px;display:flex;align-items:center;gap:16px;text-align:left;font-weight:600;font-size:23px;line-height:1.35;-webkit-text-stroke:5px #14213d;paint-order:stroke fill}.h img{width:72px;border-radius:50%}
.t{position:absolute;left:150px;right:150px;bottom:56px;height:170px;display:flex;align-items:flex-end;justify-content:center}.t div{font-weight:800;font-size:56px;line-height:1.24;text-wrap:balance;-webkit-text-stroke:10px #14213d;paint-order:stroke fill;text-shadow:0 5px 14px rgba(0,0,0,.5)}

.t i{font-style:normal;font-size:1.25em;line-height:.8;-webkit-text-stroke:5px #14213d}.t s{text-decoration:none;white-space:nowrap}
.a{position:absolute;left:0;right:0;top:170px;height:590px;display:flex;align-items:center;justify-content:center}.a section{max-width:1420px;padding:34px 80px 40px;background:rgba(12,22,46,.8);border:2px solid #d9ae5b;border-radius:32px}.a div{font-family:Hafs;font-size:92px;line-height:1.85;direction:rtl;color:#fbe7b2;text-wrap:balance}.a p{margin:14px 0 0;font-weight:600;font-size:34px}
.e b{display:block;font-weight:800;font-size:80px;line-height:1.2;color:#f8d98d}.e p{font-size:36px;line-height:1.5}</style>`;
const H=`<div class="h"><img src="${logo}"><span>@nur_dua_kz<br>Дәріс: ұстаз Нұрсұлтан Рысмағанбетұлы</span></div>`;
(async()=>{const b=await chromium.launch();let n=0;await Promise.all([0,1,2,3].map(async w=>{const p=await b.newPage({viewport:{width:1920,height:1080}}),f=`${W}/o${w}.html`;
while(n<L.length){const i=n++,[, ,t,k]=L[i];let h=k==='END'?'':H;
if(t)h+=`<div class="t"><div>${t.replace(/\S+-\S+/g,'<s>$&</s>').replace(/ﷺ/g,'<i>ﷺ</i>')}</div></div>`;
if(k==='TITLE')h+=`<div class="a e"><section><b>Пайғамбарымыздың&nbsp;ﷺ өмірі</b><p>1-дәріс, 1-бөлім</p></section></div>`;
else if(k==='END')h+=`<div class="a e"><section><b>Жалғасы бар</b><p>Дәріс: ұстаз Нұрсұлтан Рысмағанбетұлы<br>YouTube: ARAL MEŞITI</p></section></div>`;
else if(k)h+=`<div class="a"><section><div>${A[k][0]}</div><p>${A[k][1]}</p></section></div>`;
fs.writeFileSync(f,css+h);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
const m=await p.evaluate(()=>{const e=document.querySelector('.t div');return e?[e.offsetHeight,e.scrollWidth]:[0,0]});if(m[0]>145||m[1]>1620)console.log('НЕ ВЛЕЗ',i,t,m);
await p.screenshot({path:`${W}/${String(i).padStart(3,'0')}.png`,omitBackground:true})}}));await b.close()})();
