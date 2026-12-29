// Общий движок серии «Шайқас картасы». Каждая битва задаёт: CFG (шапка, числа, финал), setup(L,E), under(t), over(t), fx(t)
const W=1080,H=1920,g=c.getContext('2d');let TL,BG,titles;
const F='"DejaVu Sans",Amiri',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
const IMG={},U=[],T={},RED='#ff5a4d',GRN='#3dffc0';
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
 for(const u of U)if(t>u.die&&t<u.die+7){const p=pos(u,u.die);A(.6*cl((u.die+7-t)/4));const f=cl((t-u.die)/.35)*1.45*(u.ph>3.5?1:-1);ST(Math.cos(f)*.42,Math.sin(f)*.30,-Math.sin(f)*.42,Math.cos(f)*.42*(1-.35*Math.abs(f)),p[0],p[1]+7);g.drawImage(SPR[u.s=='q'||u.s=='p'?'p':'m'][u.v][1][0],-32,-52,64,64)}
 A(1);const vis=[];for(const u of U)if(t<=u.die){const p=pos(u,t);if(p[1]<1480&&p[1]>200){p[0]=part(p[0],t);vis.push([u,p])}}vis.sort((a,b)=>a[1][1]-b[1][1]);
 for(const[u,p]of vis){const cav=u.s=='h'||u.s=='q',mv=Math.hypot(p[2],p[3])>6,fg=!mv&&u.fr&&u.fr(t);let x=p[0],y=p[1]-(u.lift?u.lift(t):0),[dx,dy]=mv?[p[2],p[3]]:u.face(t,x,y);
  const d=Math.abs(dx)>Math.abs(dy)*1.15?2:dy<0?0:1,fl=d==2&&dx<0?-1:1;let f=mv||cav&&fg?Math.floor(t*(cav?11:7)+u.ph)&3:1;
  if(fg&&!cav){const q=(t*1.7+u.ph)%1.6;f=q<.35?4:q<.62?5:f;x+=Math.sin(t*5+u.ph)*1.6}
  const z=(cav?.8:CFG.scale||.52)*(.95+.1*(u.ph/7));ST(z*fl,0,0,z,x,y+7+(mv&&!cav&&f%2?-.8:0));{const im=SPR[u.s][u.v][d][f];g.drawImage(CFG.glow?outl(im,u.s=='p'||u.s=='q'?'#e3302a':'#22d6a2'):im,-32,-52,64,64)}
  if(u.fl){ST(1,0,0,1,x,y);seg(g,0,2,0,-30,2,'#2b1a0e');g.fillStyle=u.fl;g.beginPath();g.moveTo(0,-31);for(let i=0;i<=5;i++)g.lineTo(i*4.4,-31+Math.sin(t*7+u.ph+i*.9)*i*.45);for(let i=5;i>=0;i--)g.lineTo(i*4.4,-18+Math.sin(t*7+u.ph+i*.9)*i*.45);g.fill();g.fillStyle='rgba(255,235,170,.75)';g.fillRect(8,-27,4,4)}}
 ST(1,0,0,1,0,0)}
// камера: CFG.cam(t) -> [приближение 0..1, z, cx, cy]; at() переводит точку карты в точку экрана
let CM=[1,0,0];const ST=(a,b,c,d,e,f)=>g.setTransform(a*CM[0],b*CM[0],c*CM[0],d*CM[0],e*CM[0]+CM[1],f*CM[0]+CM[2]),at=(x,y)=>[x*CM[0]+CM[1],y*CM[0]+CM[2]];
function camera(t){const c=CFG.cam&&CFG.cam(t);if(!c||c[0]<=0){CM=[1,0,0];return}const[k,zz,cx,cy]=c,z=1+(zz-1)*k;CM=[z,mix(cx,540,k)-cx*z,mix(cy,828,k)-cy*z]}
// ряды расступаются перед бойцами: CFG.gap(t) -> [[x, сила 0..1], ...]
function part(x,t){if(CFG.gap)for(const[c,k]of CFG.gap(t)){const d=x-c;if(k>0&&Math.abs(d)<46)return mix(x,c+(d<0?-1:1)*(19+Math.abs(d)*27/46),k)}return x}
// боец — знак: круглый щит со стягом и мечом (людей крупно не рисуем)
function token(x,y,m,ang,al,flash,t){if(al<=0)return;const[c1,c2,c3]=m?['#37d6b0','#0d7f68','#063d33']:['#ef5a4e','#a3161c','#4d070b'],s=m?-1:1,R0=17;A(al);g.save();g.translate(x,y);
 g.fillStyle='rgba(20,10,2,.45)';g.beginPath();g.ellipse(6,9,R0+3,R0-3,0,0,7);g.fill();
 g.lineCap='round';seg(g,s*3,0,s*17,-50,3.4,'#2b1a0e');seg(g,s*3,0,s*17,-50,1.6,'#8a6236');                 // древко и стяг
 const X=s*17,Y=-50,n=9;g.beginPath();for(let i=0;i<=n;i++)g.lineTo(X+s*i*4.6,Y+i*.8+Math.sin(t*6-i*.75)*i*.42);for(let i=n;i>=0;i--)g.lineTo(X-s*5+s*i*4.6,Y+25+i*.8+Math.sin(t*6-i*.75)*i*.42);g.closePath();
 let G=g.createLinearGradient(X,Y,X+s*42,Y+26);G.addColorStop(0,c2);G.addColorStop(.45,c1);G.addColorStop(1,c2);g.fillStyle=G;g.fill();g.lineWidth=1.2;g.strokeStyle='rgba(255,240,205,.6)';g.stroke();
 if(ang!=null){g.save();g.rotate(ang);g.lineCap='butt';seg(g,8,0,45,0,5.4,'#1b1712');seg(g,8,0,44,0,3.6,'#dfe4e6');seg(g,8,-.8,44,-.8,1.2,'#fff');seg(g,20,-6,20,6,3.4,'#c79a4b');g.restore()}                    // меч
 G=g.createRadialGradient(-5,-6,1,0,0,R0);G.addColorStop(0,c1);G.addColorStop(.62,c2);G.addColorStop(1,c3);g.fillStyle=G;g.beginPath();g.arc(0,0,R0,0,7);g.fill();g.lineWidth=2.6;g.strokeStyle='#d8b06a';g.stroke();
 g.lineWidth=1;g.strokeStyle='rgba(255,235,190,.55)';g.beginPath();g.arc(0,0,R0*.62,0,7);g.stroke();g.fillStyle='#f0d9a4';for(let i=0;i<10;i++){const b=i*.6283;g.beginPath();g.arc(Math.cos(b)*R0*.81,Math.sin(b)*R0*.81,1.15,0,7);g.fill()}
 G=g.createRadialGradient(-1.5,-1.5,0,0,0,5);G.addColorStop(0,'#fff4d2');G.addColorStop(1,'#a87a35');g.fillStyle=G;g.beginPath();g.arc(0,0,4.6,0,7);g.fill();
 if(flash>0){A(al*flash);g.fillStyle='#fff';g.beginPath();g.arc(0,0,R0+1,0,7);g.fill()}g.restore();A(1)}
// поединки: {x,y, my,py откуда выходят, t0 вышли, t1 сошлись, t2 противник пал, tm встали друг против друга (если бой начинается позже), go:[t,x,y] победитель идёт на помощь, t3 вернулся, nm,np подписи, sm,sp вторая строка}
function duels(t,list){const O=[];for(const d of list){if(t<d.t0||t>d.t3)continue;const s=ss(d.t0,d.tm||d.t1,t),fight=t>=d.t1&&t<d.t2,hit=fight?Math.pow(Math.abs(Math.sin((t-d.t1)*4.1+d.x)),6):0,G0=34;
  let mx=d.x-G0+hit*7,my=mix(d.my,d.y,s),ma=-.62+hit*.55,al=cl((d.t3-t)/.5)*cl((t-d.t0)/.3);
  if(t>=d.t2)ma=-.9;if(d.go&&t>d.go[0]){const q=ss(d.go[0],d.go[0]+.8,t);mx=mix(d.x-G0,d.go[1],q);my=mix(d.y,d.go[2],q);if(q>=1&&t<d.go[3])ma=-.62+.5*Math.abs(Math.sin(t*4))}
  const bk=ss(d.t3-1.4,d.t3,t);my=mix(my,d.my,bk);O.push([mx,my,1,ma,al,0]);
  const px=d.x+G0-hit*7,py=mix(d.py,d.y,s),q=cl((t-d.t2)/.55);O.push([px,py,0,Math.PI+.62-hit*.55,(1-q)*cl((t-d.t0)/.3),t>d.t2?1-q:0]);
  if(t>d.t2&&t<d.t2+1.3){const e=(t-d.t2)/1.3;for(let i=0;i<34;i++){const b=hs(i+d.x)*6.28,r=(10+hs(i+40)*58)*Math.sqrt(e);A((1-e)*.9);g.fillStyle=i%3?'#c9302c':'#e8c28a';g.beginPath();g.arc(px+Math.cos(b)*r,py+Math.sin(b)*r*.7-e*8,1+hs(i+9)*2.2,0,7);g.fill()}A(1)}}
 O.sort((a,b)=>a[1]-b[1]);for(const[x,y,m,a,al,f]of O)token(x,y,m,a,al,f,t);
 for(const d of list)if(t>d.t1&&t<d.t2){const h=Math.pow(Math.abs(Math.sin((t-d.t1)*4.1+d.x)),6),X=d.x,Y=d.y-20;const G=g.createRadialGradient(X,Y,0,X,Y,20);G.addColorStop(0,`rgba(255,246,205,${.95*h})`);G.addColorStop(1,'rgba(255,210,110,0)');g.fillStyle=G;g.fillRect(X-20,Y-20,40,40);
   A(h);g.strokeStyle='#fff6d2';g.lineWidth=1.6;for(let k=0;k<8;k++){const b=hs(k+Math.floor(t*4.1/3.14)*7+d.x)*6.28,r=6+hs(k+3)*17;g.beginPath();g.moveTo(X+Math.cos(b)*4,Y+Math.sin(b)*4);g.lineTo(X+Math.cos(b)*r,Y+Math.sin(b)*r);g.stroke()}A(1)}}
function duelNames(t,list){for(const d of list){const a=Math.min(cl((t-(d.tm||d.t1)+.35)/.35),cl((d.t3-.9-t)/.4));if(a<=0)continue;const[X,Y]=at(d.x,d.y);const box=(n,sub,col,y,al)=>{if(al<=0)return;A(al);g.font=`bold 23px ${F}`;let w=g.measureText(n).width;if(sub){g.font=`17px ${F}`;w=Math.max(w,g.measureText(sub).width)}w+=30;const h=sub?62:40,x=cl(X,w/2+12,W-w/2-12);g.fillStyle='rgba(8,8,10,.94)';g.fillRect(x-w/2,y,w,h);g.fillStyle=col;g.fillRect(x-w/2,y,5,h);txt(n,x+2,y+28,23,'#fff','center');if(sub)txt(sub,x+2,y+51,17,'#d8d8d8','center','normal');A(1)};
  box(d.nm,d.sm,GRN,Y+42,a*(d.go&&t>d.go[0]?cl((d.go[0]+.4-t)/.4):1));box(d.np,d.sp,RED,Y+(d.sm?110:88),a*cl((d.t2+1-t)/.4))}}
// подписи экрана; другой язык — CFG.ui
const UI=['СОЛТҮСТІК','ШАЙҚАС КАРТАСЫ','САНДАР ШАМАМЕН АЛЫНҒАН · ШАРТТЫ КӨРСЕТІЛІМ','КЕЗЕҢ'],ui=i=>(CFG.ui||UI)[i];
// TL.warp — ролик на другом языке: карта живёт по времени исходной озвучки
const warp=t=>{const w=TL.warp;if(!w)return t;let i=1;while(i<w.length-1&&w[i][0]<=t)i++;const a=w[i-1],b=w[i];return a[1]+(t-a[0])*(b[1]-a[1])/(b[0]-a[0])};
window.draw=function(rt){const t=warp(rt),L=T.L,E=TL.end;g.setTransform(1,0,0,1,0,0);A(1);g.fillStyle='#000';g.fillRect(0,0,W,H);camera(t);ST(1,0,0,1,0,0);g.drawImage(BG,0,0);under(t);drawUnits(t);fx(t);A(1);g.setTransform(1,0,0,1,0,0);over(t);A(1);
 g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;for(const[x,y,a,b]of[[24,322,1,1],[1056,322,-1,1],[24,1385,1,-1],[1056,1385,-1,-1]]){g.beginPath();g.moveTo(x+a*34,y);g.lineTo(x,y);g.lineTo(x,y+b*34);g.stroke()}
 A(.9);txt(ui(0),34,1349,19);g.save();g.translate(CFG.north=='up'?205:222,1342);{const na=CFG.northA&&CFG.northA(t);g.rotate(na!=null?na:CFG.north=='up'?-Math.PI/2:0)}g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(-26,0);g.lineTo(12,0);g.stroke();g.beginPath();g.moveTo(26,0);g.lineTo(9,-9);g.lineTo(9,9);g.fill();g.restore();A(1);
 // шапка
 let G=g.createLinearGradient(0,255,0,320);G.addColorStop(0,'#050508');G.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle='#050508';g.fillRect(0,0,W,256);g.fillStyle=G;g.fillRect(0,255,W,65);
 const mono='"DejaVu Sans Mono"';if(rt%1.2<.8){g.fillStyle='#e23b3b';g.beginPath();g.arc(44,42,11,0,7);g.fill()}txt('REC',66,51,24,'#e8e8e8','left','bold',mono);txt(`00:0${rt/60|0}:${String(rt%60|0).padStart(2,0)}`,150,51,24,'#e8e8e8','left','bold',mono);
 txt(ui(1),1044,51,24,'#f2f2f2','right');txt(CFG.title,34,136,53);txt(CFG.year,1044,131,35,'#f2f2f2','right');
 const num=n=>'≈'+String(Math.round(n)).replace(/(\d)(?=(\d{3})+$)/g,'$1 '),mx=Math.max(...CFG.sides.map(s=>s.n));
 CFG.sides.forEach((s,i)=>{const x=i?590:34,v=s.n-s.loss(t),cc=s.col||(i?'#22b08a':'#d9534a');g.fillStyle=cc;g.fillRect(x,168,5,30);{const n=typeof s.name=='function'?s.name(t):s.name;g.font=`bold 27px ${F}`;txt(n,x+18,194,Math.min(27,27*430/g.measureText(n).width),'#f2f2f2')};s.text?txt(s.text,x,243,34):txt(num(v),x,247,48);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,264,450,5);g.fillStyle=cc;g.fillRect(x,264,450*v/mx,5)});
 txt(ui(2),34,301,17,'rgba(255,255,255,.8)');
 // финальная карточка
 const e=ss(E-.2,E+.6,t),c=CFG.card;if(e>0){A(e*.9);g.fillStyle='#050508';g.fillRect(0,270,W,1200);A(e);let z=72;g.font=`bold ${z}px ${F}`;while(g.measureText(CFG.title).width>980)g.font=`bold ${--z}px ${F}`;txt(CFG.title,540,700,z,'#fff','center');g.fillStyle='#e5b25d';g.fillRect(390,740,300,5);txt(c.date,540,802,36,'#e5b25d','center');txt(c.sub,540,860,34,'#e8e8e8','center');
  g.direction='rtl';c.ar.forEach((s,i)=>txt(s,540,990+i*(c.arGap||92),c.arSize||62,'#fff','center','normal','Hafs'));g.direction='ltr';const y=990+c.ar.length*(c.arGap||92);c.tr.forEach((s,i)=>txt(s,540,y+i*44,32,'#e8e8e8','center','normal'));txt(c.ref,540,y+c.tr.length*44+6,25,'#b9b9b9','center','normal');txt(c.src,540,Math.max(1335,y+c.tr.length*44+58),22,'#a8a8a8','center','normal');A(1)}
 // нижняя плашка
 G=g.createLinearGradient(0,1365,0,1432);G.addColorStop(0,'rgba(5,5,8,0)');G.addColorStop(1,'#050508');g.fillStyle=G;g.fillRect(0,1365,W,67);g.fillStyle='#050508';g.fillRect(0,1431,W,489);
 const n=L.length;let p=0;for(let i=0;i<n;i++)if(t>=L[i]-.28)p=i;const ln=TL.lines[p];let ci=0;ln.c.forEach((q,i)=>{if(t>=ln.t+q[0]-.05)ci=i});
 txt(`${ui(3)} ${String(p+1).padStart(2,0)} / ${String(n).padStart(2,0)}`,34,1468,25,'#e5b25d');txt(CFG.date,1044,1468,25,'#e8e8e8','right');
 A(p?cl((t-(L[p]-.28))/.3):1);let z=56;g.font=`bold ${z}px ${F}`;while(g.measureText(titles[p]).width>1010)g.font=`bold ${--z}px ${F}`;txt(titles[p],34,1540,z);
 A(p||ci?cl((t-(ln.t+ln.c[ci][0]-.05))/.2):1);wrap(ln.c[ci][1],900,35).forEach((s,i)=>txt(s,34,1636+i*46,35,'#d2d2d2','left','normal'));A(1);
 const bw=(1010-(n-1)*8)/n;for(let i=0;i<n;i++){const a=i?L[i]-.28:0,b=i<n-1?L[i+1]-.28:E,x=34+i*(bw+8);g.fillStyle='#4a4a4e';g.fillRect(x,1572,bw,7);g.fillStyle='#e5b25d';g.fillRect(x,1572,bw*cl((t-a)/(b-a)),7)}
}
window.ready=(async()=>{TL=await(await fetch('timeline.json')).json();titles=(q=>q.titles||q.kz_titles)(await(await fetch('script.json')).json());BG=new Image;BG.src='terrain.jpg';await BG.decode();for(const k in CFG.img||{}){IMG[k]=new Image;IMG[k].src=CFG.img[k];await IMG[k].decode()}await document.fonts.load('60px Hafs','النصر');await document.fonts.load('35px Amiri','ﷺ');T.L=TL.lines.map(l=>l.t);setup(T.L,TL.end);draw(+(new URLSearchParams(location.search).get('t')||0));return TL.total})();
