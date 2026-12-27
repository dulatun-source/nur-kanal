// Общий движок серии «Шайқас картасы». Каждая битва задаёт: CFG (шапка, числа, финал), setup(L,E), under(t), over(t), fx(t)
const W=1080,H=1920,g=c.getContext('2d');let TL,BG,titles;
const F='"DejaVu Sans",Amiri',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const U=[],T={},RED='#ff5a4d',GRN='#3dffc0';
// юнит: s 'p'|'m'|'h'|'q'(вражеская конница), k:[[t,x,y,линейно?]..], d задержка, die, fr(t) бьётся, face(t,x,y)->[dx,dy], fl цвет знамени
function pos(u,t){t-=u.d;const k=u.k;let i=0;while(i<k.length-1&&k[i+1][0]<t)i++;const a=k[i],b=k[Math.min(i+1,k.length-1)];if(a===b||b[0]<=a[0])return[b[1],b[2],0,0];
 let s=cl((t-a[0])/(b[0]-a[0]));if(!b[3])s=s*s*(3-2*s);return[mix(a[1],b[1],s),mix(a[2],b[2],s),(b[1]-a[1])/(b[0]-a[0]),(b[2]-a[2])/(b[0]-a[0])]}
const A=t=>g.globalAlpha=cl(t);
function txt(s,x,y,sz,col='#fff',al='left',w='bold',fam=F){g.font=`${w} ${sz}px ${fam}`;g.textAlign=al;g.fillStyle=col;g.fillText(s,x,y)}
function tag(x,y,a,b,al,px,py){if(al<=0)return;A(al);g.font=`bold 25px ${F}`;let w=g.measureText(a).width;if(b){g.font=`20px ${F}`;w=Math.max(w,g.measureText(b).width)}w+=36;const h=b?76:40;x=cl(x,w/2+14,W-w/2-14);
 if(px!=null){g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(px,py);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px,py,5,0,7);g.fill()}
 g.fillStyle='rgba(8,8,10,.93)';g.fillRect(x-w/2,y-h/2,w,h);txt(a,x,y+(b?-7:9),25,'#fff','center');if(b)txt(b,x,y+23,20,'#d8d8d8','center','normal');A(1)}
function fat(pts,al,w=20,col='#f6e7c6'){if(al<=0)return;A(al);const n=pts.length,[x1,y1]=pts[n-1],[x0,y0]=pts[Math.max(0,n-4)],a=Math.atan2(y1-y0,x1-x0);
 for(const[o,cc]of[[5,'rgba(0,0,0,.45)'],[0,col]]){g.strokeStyle=g.fillStyle=cc;g.lineWidth=w;g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]+o,p[1]+o):g.moveTo(p[0]+o,p[1]+o));g.stroke();
 g.save();g.translate(x1+o,y1+o);g.rotate(a);g.beginPath();g.moveTo(w*1.5,0);g.lineTo(-2,-w*1.15);g.lineTo(-2,w*1.15);g.fill();g.restore()}A(1)}
function mark(x,y,lx,ly,s,col,al,b){if(al<=0)return;A(al);const k=24,m=11;g.lineWidth=4;for(const[o,c]of[[2,'rgba(0,0,0,.55)'],[0,col]]){g.strokeStyle=c;for(const[a,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.moveTo(x+a*k+o,y+d*(k-m)+o);g.lineTo(x+a*k+o,y+d*k+o);g.lineTo(x+a*(k-m)+o,y+d*k+o);g.stroke()}
 g.beginPath();g.moveTo(x+Math.sign(lx-x)*14+o,y+Math.sign(ly-y)*k+o);g.lineTo(lx+o,ly+o);g.stroke()}
 g.font=`bold 27px ${F}`;let w=g.measureText(s).width;if(b){g.font=`20px ${F}`;w=Math.max(w,g.measureText(b).width)}w+=30;const h=b?74:44,ty=ly-h/2;g.fillStyle='rgba(8,8,10,.94)';g.fillRect(lx,ty,w,h);g.fillStyle=col;g.fillRect(lx-3,ty,6,h);txt(s,lx+16,ty+32,27);if(b)txt(b,lx+16,ty+60,20,'#d8d8d8','left','normal');A(1)}
function mark2(x,y,dy,s,col,al,b,sz=22){if(al<=0)return;A(al);const k=20,m=9,v=Math.sign(dy);for(const[o,c]of[[2,'rgba(0,0,0,.55)'],[0,col]]){g.strokeStyle=c;g.lineWidth=4;for(const[a,d]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.moveTo(x+a*k+o,y+d*(k-m)+o);g.lineTo(x+a*k+o,y+d*k+o);g.lineTo(x+a*(k-m)+o,y+d*k+o);g.stroke()}g.beginPath();g.moveTo(x+o,y+v*k+o);g.lineTo(x+o,y+dy+o);g.stroke()}
 g.font=`bold ${sz}px ${F}`;let w=g.measureText(s).width;if(b){g.font=`18px ${F}`;w=Math.max(w,g.measureText(b).width)}w+=26;const h=b?64:38,ty=y+dy-(v<0?h:0),X=cl(x,w/2+14,W-w/2-14);g.fillStyle='rgba(8,8,10,.94)';g.fillRect(X-w/2,ty,w,h);g.fillStyle=col;g.fillRect(X-w/2,v<0?ty+h-4:ty,w,4);txt(s,X,ty+(v<0?26:29),sz,'#fff','center');if(b)txt(b,X,ty+(v<0?49:53),18,'#d8d8d8','center','normal');A(1)}
const win=(t,a,b,f=.35)=>Math.min(cl((t-a)/f),cl((b-t)/f));
const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const line=(x0,y0,x1,y1,s)=>Array.from({length:9},(_,i)=>[mix(x0,x1,s*i/8),mix(y0,y1,s*i/8)]);
function wrap(s,w,sz){g.font=`${sz}px ${F}`;const o=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(g.measureText(n).width>w){o.push(l);l=q}else l=n}o.push(l);return o}
function dust(t,n,x0,x1,y,sp,al){if(al<=0)return;for(let i=0;i<n;i++){const life=1.6,q=(t/life+hs(i))%1,id=Math.floor(t/life+hs(i))*91+i,x=mix(x0,x1,hs(id)),yy=y+(hs(id+5)-.5)*sp-q*16,r=14+q*34,G=g.createRadialGradient(x,yy,0,x,yy,r),a=al*Math.sin(q*3.14);G.addColorStop(0,`rgba(214,182,130,${a})`);G.addColorStop(1,'rgba(214,182,130,0)');g.fillStyle=G;g.fillRect(x-r,yy-r,2*r,2*r)}}
function sparks(t,n,at){for(let i=0;i<n;i++){const id=Math.floor(t*7+hs(i)*7)*37+i,q=(t*7+hs(i)*7)%1,[x,y]=at(id);A((1-q)*.95);g.strokeStyle='#fff3c4';g.lineWidth=1.8;for(let k=0;k<4;k++){const b=hs(id+k)*6.28;g.beginPath();g.moveTo(x+Math.cos(b)*2,y+Math.sin(b)*2);g.lineTo(x+Math.cos(b)*(4+q*9),y+Math.sin(b)*(4+q*9));g.stroke()}}A(1)}
function volley(t,a,b,n,from,to,col){if(t<a||t>b)return;for(let i=0;i<n;i++){const D=.95,z=t/D+hs(i+n),q=z%1,id=Math.floor(z)*53+i,[x0,y0]=from(id),[x1,y1]=to(id+1),f=p=>[mix(x0,x1,p),mix(y0,y1,p)-Math.sin(p*3.14)*24],p=f(q),o=f(Math.max(0,q-.13));A(win(t,a,b,.3)*Math.min(1,(1-q)*5,q*8));g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(...o);g.lineTo(...p);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],3,0,7);g.fill()}A(1)}
// сглаженная кривая по точкам (для стрелок), s — доля пути
function curve(P,s=1,n=60){const o=[];for(let i=0;i<=n*s;i++){const q=i/n*(P.length-1),k=Math.min(P.length-2,q|0),f=q-k,p=P[Math.max(0,k-1)],b=P[k],d=P[k+1],e=P[Math.min(P.length-1,k+2)];o.push([0,1].map(z=>.5*(2*b[z]+(d[z]-p[z])*f+(2*p[z]-5*b[z]+4*d[z]-e[z])*f*f+(3*b[z]-p[z]-3*d[z]+e[z])*f*f*f)))}return o}
function route(P,s,al,col='#f6e7c6',w=16){const o=curve(P,Math.max(.12,s));fat(o,al*.95,w,col)}
function drawUnits(t){
 for(const u of U)if(t>u.die&&t<u.die+7){const p=pos(u,u.die);A(.6*cl((u.die+7-t)/4));const f=cl((t-u.die)/.35)*1.45*(u.ph>3.5?1:-1);g.setTransform(Math.cos(f)*.42,Math.sin(f)*.30,-Math.sin(f)*.42,Math.cos(f)*.42*(1-.35*Math.abs(f)),p[0],p[1]+7);g.drawImage(SPR[u.s=='q'||u.s=='p'?'p':'m'][u.v][1][0],-32,-52,64,64)}
 A(1);const vis=[];for(const u of U)if(t<=u.die){const p=pos(u,t);if(p[1]<1480&&p[1]>200)vis.push([u,p])}vis.sort((a,b)=>a[1][1]-b[1][1]);
 for(const[u,p]of vis){const cav=u.s=='h'||u.s=='q',mv=Math.hypot(p[2],p[3])>6,fg=!mv&&u.fr&&u.fr(t);let x=p[0],y=p[1],[dx,dy]=mv?[p[2],p[3]]:u.face(t,x,y);
  const d=Math.abs(dx)>Math.abs(dy)*1.15?2:dy<0?0:1,fl=d==2&&dx<0?-1:1;let f=mv||cav&&fg?Math.floor(t*(cav?11:7)+u.ph)&3:1;
  if(fg&&!cav){const q=(t*1.7+u.ph)%1.6;f=q<.35?4:q<.62?5:f;x+=Math.sin(t*5+u.ph)*1.6}
  const z=(cav?.8:CFG.scale||.52)*(.95+.1*(u.ph/7));g.setTransform(z*fl,0,0,z,x,y+7+(mv&&!cav&&f%2?-.8:0));g.drawImage(SPR[u.s][u.v][d][f],-32,-52,64,64);
  if(u.fl){g.setTransform(1,0,0,1,x,y);seg(g,0,2,0,-30,2,'#2b1a0e');g.fillStyle=u.fl;g.beginPath();g.moveTo(0,-31);for(let i=0;i<=5;i++)g.lineTo(i*4.4,-31+Math.sin(t*7+u.ph+i*.9)*i*.45);for(let i=5;i>=0;i--)g.lineTo(i*4.4,-18+Math.sin(t*7+u.ph+i*.9)*i*.45);g.fill();g.fillStyle='rgba(255,235,170,.75)';g.fillRect(8,-27,4,4)}}
 g.setTransform(1,0,0,1,0,0)}
window.draw=function(t){const L=T.L,E=TL.end;g.setTransform(1,0,0,1,0,0);A(1);g.fillStyle='#000';g.fillRect(0,0,W,H);g.drawImage(BG,0,0);under(t);drawUnits(t);fx(t);A(1);over(t);A(1);
 g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;for(const[x,y,a,b]of[[24,322,1,1],[1056,322,-1,1],[24,1385,1,-1],[1056,1385,-1,-1]]){g.beginPath();g.moveTo(x+a*34,y);g.lineTo(x,y);g.lineTo(x,y+b*34);g.stroke()}
 A(.9);txt('СОЛТҮСТІК',34,1349,19);g.save();g.translate(CFG.north=='up'?205:222,1342);if(CFG.north=='up')g.rotate(-Math.PI/2);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(-26,0);g.lineTo(12,0);g.stroke();g.beginPath();g.moveTo(26,0);g.lineTo(9,-9);g.lineTo(9,9);g.fill();g.restore();A(1);
 // шапка
 let G=g.createLinearGradient(0,255,0,320);G.addColorStop(0,'#050508');G.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle='#050508';g.fillRect(0,0,W,256);g.fillStyle=G;g.fillRect(0,255,W,65);
 const mono='"DejaVu Sans Mono"';if(t%1.2<.8){g.fillStyle='#e23b3b';g.beginPath();g.arc(44,42,11,0,7);g.fill()}txt('REC',66,51,24,'#e8e8e8','left','bold',mono);txt(`00:0${t/60|0}:${String(t%60|0).padStart(2,0)}`,150,51,24,'#e8e8e8','left','bold',mono);
 txt('ШАЙҚАС КАРТАСЫ',1044,51,24,'#f2f2f2','right');txt(CFG.title,34,136,53);txt(CFG.year,1044,131,35,'#f2f2f2','right');
 const num=n=>'≈'+String(Math.round(n)).replace(/(\d)(?=(\d{3})+$)/g,'$1 '),mx=Math.max(...CFG.sides.map(s=>s.n));
 CFG.sides.forEach((s,i)=>{const x=i?590:34,v=s.n-s.loss(t),cc=i?'#22b08a':'#d9534a';g.fillStyle=cc;g.fillRect(x,168,5,30);txt(s.name,x+18,194,27,'#f2f2f2');txt(num(v),x,247,48);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,264,450,5);g.fillStyle=cc;g.fillRect(x,264,450*v/mx,5)});
 txt('САНДАР ШАМАМЕН АЛЫНҒАН · ШАРТТЫ КӨРСЕТІЛІМ',34,301,17,'rgba(255,255,255,.8)');
 // финальная карточка
 const e=ss(E-.2,E+.6,t),c=CFG.card;if(e>0){A(e*.9);g.fillStyle='#050508';g.fillRect(0,270,W,1200);A(e);let z=72;g.font=`bold ${z}px ${F}`;while(g.measureText(CFG.title).width>980)g.font=`bold ${--z}px ${F}`;txt(CFG.title,540,700,z,'#fff','center');g.fillStyle='#e5b25d';g.fillRect(390,740,300,5);txt(c.date,540,802,36,'#e5b25d','center');txt(c.sub,540,860,34,'#e8e8e8','center');
  g.direction='rtl';c.ar.forEach((s,i)=>txt(s,540,990+i*92,c.arSize||62,'#fff','center','normal','Hafs'));g.direction='ltr';const y=990+c.ar.length*92;c.tr.forEach((s,i)=>txt(s,540,y+i*44,32,'#e8e8e8','center','normal'));txt(c.ref,540,y+c.tr.length*44+6,25,'#b9b9b9','center','normal');txt(c.src,540,1335,22,'#a8a8a8','center','normal');A(1)}
 // нижняя плашка
 G=g.createLinearGradient(0,1365,0,1432);G.addColorStop(0,'rgba(5,5,8,0)');G.addColorStop(1,'#050508');g.fillStyle=G;g.fillRect(0,1365,W,67);g.fillStyle='#050508';g.fillRect(0,1431,W,489);
 const n=L.length;let p=0;for(let i=0;i<n;i++)if(t>=L[i]-.28)p=i;const ln=TL.lines[p];let ci=0;ln.c.forEach((q,i)=>{if(t>=ln.t+q[0]-.05)ci=i});
 txt(`КЕЗЕҢ 0${p+1} / 0${n}`,34,1468,25,'#e5b25d');txt(CFG.date,1044,1468,25,'#e8e8e8','right');
 A(p?cl((t-(L[p]-.28))/.3):1);let z=56;g.font=`bold ${z}px ${F}`;while(g.measureText(titles[p]).width>1010)g.font=`bold ${--z}px ${F}`;txt(titles[p],34,1540,z);
 A(p||ci?cl((t-(ln.t+ln.c[ci][0]-.05))/.2):1);wrap(ln.c[ci][1],900,35).forEach((s,i)=>txt(s,34,1636+i*46,35,'#d2d2d2','left','normal'));A(1);
 const bw=(1010-(n-1)*8)/n;for(let i=0;i<n;i++){const a=i?L[i]-.28:0,b=i<n-1?L[i+1]-.28:E,x=34+i*(bw+8);g.fillStyle='#4a4a4e';g.fillRect(x,1572,bw,7);g.fillStyle='#e5b25d';g.fillRect(x,1572,bw*cl((t-a)/(b-a)),7)}
}
window.ready=(async()=>{TL=await(await fetch('timeline.json')).json();titles=(await(await fetch('script.json')).json()).kz_titles;BG=new Image;BG.src='terrain.jpg';await BG.decode();await document.fonts.load('60px Hafs','النصر');await document.fonts.load('35px Amiri','ﷺ');T.L=TL.lines.map(l=>l.t);setup(T.L,TL.end);draw(+(new URLSearchParams(location.search).get('t')||0));return TL.total})();
