const W=1080,H=1920,g=c.getContext('2d');let TL,BG,titles;
const F='"DejaVu Sans"',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const R=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
// --- войска ---
const U=[];const T={};
function disc(u,v){return[u*Math.sqrt(1-v*v/2),v*Math.sqrt(1-u*u/2)]}
function setup(){const L=TL.lines.map(l=>l.t);
 Object.assign(T,{arr:L[0]+4,night0:L[2]-.5,ride0:L[2]+.6,ride1:L[2]+7.2,dawn:L[3]-.3,adv0:L[3]+.9,hit:L[3]+3.3,push0:L[4]+.3,push1:L[4]+6.5,sig:L[5]+1.4,ch0:L[5]+2.6,ch1:L[5]+6.2,ring1:L[5]+11.6,rout:L[6]+.2,L});
 const PC=62,PR=19,E1=u=>9*Math.sin(u*7+1)+7*Math.sin(u*17)+4*Math.sin(u*31+2);
 for(let r=0;r<PR;r++)for(let q=0;q<PC;q++){const u=q/(PC-1)*2-1,v=r/(PR-1)*2-1,j=()=>(R()-.5)*6,x=540+u*345+j(),y=765+v*105+j()+E1(u),[du,dv]=disc(u,v),jj=R(),flee=R()<.022;
  const k=[[-9,x+14,y-90],[T.arr,x,y],[T.hit-.2,x,y],[T.hit+.3,x,y+3],[T.push0,x,y],[T.push1,x+u*5,y+118+(1-v)*8],[T.ch1-.6,x,y+124],[T.ring1,540+du*245+j()*2,872+dv*108+j()*2]];
  let die=1e9;if(flee){die=1e9;const a=T.ring1+jj*2.5;k.push([a,k[7][1],k[7][2]],[a+5+R()*2,-60-R()*80,760+R()*260])}
  else{const e=Math.max(Math.abs(u),Math.abs(v));die=e>.8&&R()<.30?T.hit+R()*(T.ring1-T.hit):T.ch1+1+(1-e*.8+R()*.45)*(TL.end-T.ch1-2.4)}
  U.push({s:'p',v:R()*4|0,k,d:R()*.35,die,h:Math.PI/2,ph:R()*7,z:.98,fr:v>.7,fl:(r==1||r==10||r==17)&&q%8==(r==10?1:5)?'#b5101a':0})}
 const MC=62,MR=10;
 for(let r=0;r<MR;r++)for(let q=0;q<MC;q++){const u=q/(MC-1)*2-1,v=r/(MR-1)*2-1,j=()=>(R()-.5)*6,x=540+u*345+j(),y=1190+v*52+j()+E1(u),a=Math.PI/2-u*1.72,rx=278+r*10,ry=140+r*10;
  const k=[[-9,x+40,y+230],[T.arr,x,y],[T.adv0,x,y],[T.hit,x,y-262],[T.push0,x,y-262],[T.push1,x,y-138],[T.ch1-.6,x,y-134],[T.ring1,540+Math.cos(a)*rx+j(),872+Math.sin(a)*ry+j()],[TL.end-.5,540+Math.cos(a)*(rx-90),872+Math.sin(a)*(ry-58)]];
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.35,die:r<3&&R()<.28?T.hit+R()*(T.ring1-T.hit):1e9,h:-Math.PI/2,ph:R()*7,z:.98,fr:r<3,fl:(r==2||r==7)&&q%8==(r==2?4:0)?'#12a077':0})}
 // конница: 2 отряда; обход с юга (слева на карте)
 for(let s=0;s<2;s++)for(let i=0;i<56;i++){const q=i%14,r=i/14|0,j=()=>(R()-.5)*5,gx=s?735:345,hx=gx+(q-6.5)*18+j(),hy=386+r*17+j(),o=(s*56+i)/112*1.6,D=T.ride1-T.ride0-1.6;
  const P=[[540+(q-6.5)*26,1290+r*15],[250+j()*2,1300+j()*3],[96+j()*3,1210+j()*2],[66+j()*4,900],[72+j()*4,600],[120+j()*3,415+j()*2],[hx,hy]],A=[0,.16,.28,.5,.7,.84,1];
  const a=(s?Math.PI*1.5+.12:Math.PI+.35)+(q/13)*(Math.PI/2-.47),k=P.map((p,n)=>[T.ride0+o+A[n]*D,p[0],p[1]]);k.unshift([-9,P[0][0],P[0][1]+180],[T.arr,...P[0]]);
  k.push([T.ch0,hx,hy],[T.ch0+1.5,gx+(q-6.5)*17+j(),560+r*18],[T.ch1,gx+(q-6.5)*18+j(),712+r*18],[T.ring1,540+Math.cos(a)*(272+r*20),872+Math.sin(a)*(128+r*19)],[TL.end-.5,540+Math.cos(a)*(205+r*19),872+Math.sin(a)*(96+r*17)]);
  U.push({s:'h',v:R()*4|0,k,d:R()*.2,die:1e9,h:-Math.PI/2,ph:R()*7,z:1.3,cav:1})}
}
function pos(u,t){t-=u.d;const k=u.k;let i=0;while(i<k.length-1&&k[i+1][0]<t)i++;const a=k[i],b=k[Math.min(i+1,k.length-1)];if(a===b||b[0]<=a[0])return[b[1],b[2],0,0];
 let s=cl((t-a[0])/(b[0]-a[0]));if(!(u.cav&&i>0&&i<8))s=s*s*(3-2*s);return[mix(a[1],b[1],s),mix(a[2],b[2],s),b[1]-a[1],b[2]-a[2]]}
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
window.draw=function(t){const L=T.L,E=TL.end;g.setTransform(1,0,0,1,0,0);A(1);g.fillStyle='#000';g.fillRect(0,0,W,H);
 const sh=win(t,T.ch1-.2,T.ch1+1.2,.3)*3;g.save();g.translate(Math.sin(t*61)*sh,Math.cos(t*53)*sh);g.drawImage(BG,0,0);
 // подписи местности
 const fight=t>T.hit-.3&&t<E;
 // павшие: лежащие фигуры, гаснут
 for(const u of U)if(t>u.die&&t<u.die+7){const p=pos(u,u.die);A(.6*cl((u.die+7-t)/4));const f=cl((t-u.die)/.35)*1.45*(u.ph>3.5?1:-1);g.setTransform(Math.cos(f)*.42*1,Math.sin(f)*.30,-Math.sin(f)*.42,Math.cos(f)*.42*(1-.35*Math.abs(f)),p[0],p[1]+7);g.filter='none';g.drawImage(SPR[u.s][u.v][1][0],-32,-52,64,64)}
 A(1);g.setTransform(1,0,0,1,0,0);
 const vis=[];for(const u of U)if(t<=u.die){const p=pos(u,t);vis.push([u,p])}vis.sort((a,b)=>a[1][1]-b[1][1]);
 for(const[u,p]of vis){const mv=Math.hypot(p[2],p[3])>14,fg=fight&&(u.fr||t>T.ch1&&u.s!='m'&&u.ph>5||u.cav&&t>T.ch1);let x=p[0],y=p[1],dx=p[2],dy=p[3];
  if(u.cav){if(t>T.ch1+.8){dx=540-x;dy=872-y}else if(!mv){dx=0;dy=t>T.ride1-1?1:-1}}
  else if(u.s=='p'){if(t>T.ch1&&u.die>1e8&&t>T.ring1){}else if(t>T.ch1){dx=x-540;dy=(y-872)*2}else{dx=0;dy=1}}
  else{if(t>T.ch1+1){dx=540-x;dy=(872-y)*1.6}else{dx=0;dy=-1}}
  const d=Math.abs(dx)>Math.abs(dy)*1.15?2:dy<0?0:1,fl=d==2&&dx<0?-1:1;let f=mv||u.cav&&t>T.ch0&&t<T.ring1?Math.floor(t*(u.cav?11:7)+u.ph)&3:1;
  if(fg&&!u.cav){const q=(t*1.7+u.ph)%1.6;f=q<.35?4:q<.62?5:f;x+=Math.sin(t*5+u.ph)*1.6}
  const z=(u.cav?.8:.52)*(.95+.1*(u.ph/7));g.setTransform(z*fl,0,0,z,x+Math.sin(t*61)*sh,y+7+(mv&&!u.cav&&f%2?-.8:0));g.drawImage(SPR[u.s][u.v][d][f],-32,-52,64,64);
  if(u.fl){g.setTransform(1,0,0,1,x,y);seg(g,0,2,0,-30,2,'#2b1a0e');g.fillStyle=u.fl;g.beginPath();g.moveTo(0,-31);for(let i=0;i<=5;i++)g.lineTo(i*4.4,-31+Math.sin(t*7+u.ph+i*.9)*i*.45);for(let i=5;i>=0;i--)g.lineTo(i*4.4,-18+Math.sin(t*7+u.ph+i*.9)*i*.45);g.fill();g.fillStyle='rgba(255,235,170,.75)';g.fillRect(8,-27,4,4)}}
 g.setTransform(1,0,0,1,0,0);
 // пыль
 const dust=(n,x0,x1,y,sp,al)=>{for(let i=0;i<n;i++){const life=1.6,q=(t/life+hs(i))%1,id=Math.floor(t/life+hs(i))*91+i,x=mix(x0,x1,hs(id)),yy=y+(hs(id+5)-.5)*sp-q*16,r=14+q*34;const G=g.createRadialGradient(x,yy,0,x,yy,r);const a=al*Math.sin(q*3.14);G.addColorStop(0,`rgba(214,182,130,${a})`);G.addColorStop(1,'rgba(214,182,130,0)');g.fillStyle=G;g.fillRect(x-r,yy-r,2*r,2*r)}};
 const front=mix(872,990,ss(T.push0,T.push1,t));
 if(t>T.adv0&&t<T.ch1+1)dust(40,190,890,front+8,44,.2*win(t,T.adv0+.6,T.ch1+1,.8));
 if(t>T.ch0&&t<T.ring1){const y=mix(440,735,ss(T.ch0,T.ch1,t));dust(26,230,460,y-30,90,.42);dust(26,620,850,y-30,90,.42)}
 if(t>T.ch1&&t<E)dust(46,300,780,872,300,.15*win(t,T.ch1,E+.5,1));
 // стычки: искры на линии
 if(t>T.hit&&t<E-1)for(let i=0;i<26;i++){const id=Math.floor(t*7+hs(i)*7)*37+i,q=(t*7+hs(i)*7)%1;let x,y;if(t<T.ch1){x=mix(200,880,hs(id));y=front+(hs(id+3)-.5)*22}else{const a=hs(id)*6.283;x=540+Math.cos(a)*mix(250,170,ss(T.ring1,E,t));y=872+Math.sin(a)*mix(116,76,ss(T.ring1,E,t))}
  A((1-q)*.95);g.strokeStyle='#fff3c4';g.lineWidth=1.8;for(let k=0;k<4;k++){const b=hs(id+k)*6.28;g.beginPath();g.moveTo(x+Math.cos(b)*2,y+Math.sin(b)*2);g.lineTo(x+Math.cos(b)*(4+q*9),y+Math.sin(b)*(4+q*9));g.stroke()}}A(1);
 // стрелы
 const vol=(a,b,n,y0,y1,col)=>{if(t<a||t>b)return;for(let i=0;i<n;i++){const D=.95,q=(t/D+hs(i+n))%1,id=Math.floor(t/D+hs(i+n))*53+i;const x0=mix(220,860,hs(id)),x1=x0+(hs(id+1)-.5)*110,f=p=>[mix(x0,x1,p),mix(y0,y1,p)-Math.sin(p*3.14)*24],p=f(q),o=f(Math.max(0,q-.13));A(win(t,a,b,.3)*Math.min(1,(1-q)*5,q*8));g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(...o);g.lineTo(...p);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],3.4,0,7);g.fill()}A(1)};
 vol(T.adv0+.2,T.push1,16,front+75,front-110,'#3cc7c0');vol(T.adv0+.6,T.push1+1,18,front-80,front+85,'#e0523c');
 // ночь
 const N=ss(T.night0,T.night0+1.1,t)*(1-ss(T.dawn-.2,T.dawn+1.1,t));
 if(N>0){A(N);g.globalCompositeOperation='multiply';g.fillStyle='#33436f';g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';
  const fire=(x,y,r)=>{r*=.85+.15*Math.sin(t*13+x)+.08*Math.sin(t*23+y);const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,205,120,.95)');G.addColorStop(.18,'rgba(255,140,50,.6)');G.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)};
  for(let i=0;i<11;i++)fire(225+i*63,700+hs(i)*140,46);for(let i=0;i<8;i++)fire(240+i*86,1170+hs(i+30)*50,40);g.globalCompositeOperation='source-over';A(1)}
 // большие стрелки направления и ярлыки
 {const a=win(t,L[1]+3.4,T.night0+.2),s=ss(L[1]+3.4,L[1]+5,t);fat(line(1040,610,850,625,Math.max(.12,s)),a,22,'#e8674f');tag(880,535,'ЕКІНШІ ПАРСЫ ӘСКЕРІ','Баһман бастап келе жатыр',a)}
 {const P=[[430,1300],[260,1300],[130,1235],[84,1100],[66,900],[70,640],[105,470],[200,405]],s=ss(T.ride0,T.ride1-.4,t),a=win(t,T.ride0,T.dawn+.2),n=60,o=[];for(let i=0;i<=n*s;i++){const q=i/n*(P.length-1),k=Math.min(P.length-2,q|0),f=q-k,p=P[Math.max(0,k-1)],b=P[k],d=P[k+1],e=P[Math.min(P.length-1,k+2)];o.push([0,1].map(z=>.5*(2*b[z]+(d[z]-p[z])*f+(2*p[z]-5*b[z]+4*d[z]-e[z])*f*f+(3*b[z]-p[z]-3*d[z]+e[z])*f*f*f)))}
  if(o.length>4&&a>0){A(a);g.setLineDash([20,13]);g.strokeStyle='#f6e7c6';g.lineWidth=7;g.beginPath();o.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([]);const m=o.length;fat(o.slice(-4),a,12)}
  tag(540,985,'~2 000 АТТЫ ЖАУЫНГЕР','Түнгі жасырын жорық',win(t,T.ride0,T.ride0+4.2));tag(540,350,'ЖАСЫРЫН ЖАСАҚ','Жотаның артында күтіп тұр',win(t,T.ride1-.6,T.adv0+1.2))}
 {const a=win(t,T.adv0,T.hit+.3);for(const x of[330,540,750])fat(line(x,1120,x,1010,Math.max(.2,ss(T.adv0,T.hit-.6,t))),a*.95,22)}
 {const a=win(t,T.push0,T.push0+3.4);for(const x of[330,540,750])fat(line(x,790,x,900,Math.max(.2,ss(T.push0,T.push0+1.6,t))),a*.95,22,'#e8674f')}
 {const a=win(t,T.ch0+.2,T.ch1+1);for(const x of[345,735])fat(line(x,475,x+(x<540?20:-20),660,Math.max(.15,ss(T.ch0,T.ch1-1,t))),a*.95,24)}
 {const a=win(t,L[5]+9.4,L[6]+.5);for(const s of[-1,1])fat(Array.from({length:14},(_,i)=>{const b=Math.PI/2-s*(.5+1.15*i/13*Math.max(.2,ss(L[5]+9.4,L[5]+11.2,t)));return[540+Math.cos(b)*400,872+Math.sin(b)*230]}),a*.95,20);fat(line(540,1185,540,1090,1),a*.95,22)}
 // знамёна
 const my=mix(mix(1190,928,ss(T.adv0,T.hit,t)),1054,ss(T.push0,T.push1,t))+(t<T.arr?ss(0,1,1-t/T.arr)*200:0)-0,mf=t>T.ring1?mix(1054,1030,ss(T.ring1,E,t)):my;
 const py=mix(mix(765,884,ss(T.push0,T.push1,t)),872,ss(T.ch1,T.ring1,t));
 // сигнал
 {const q=(t-T.sig);if(q>0&&q<2.4)for(let i=0;i<3;i++){const r=(q*230-i*70);if(r>0){A((1-q/2.4)*.9);g.strokeStyle='#fff6d6';g.lineWidth=6;g.beginPath();g.arc(540,mf,r,0,7);g.stroke()}}A(1);tag(540,mf-105,'ХАЛИДТІҢ БЕЛГІСІ',null,win(t,T.sig,T.sig+2))}
 {const aa=Math.min(cl((t-L[1]-.1)/.35),cl((L[6]+2.1-t)/.3))*(1-win(t,L[1]+3.4,T.night0+.2)),R='#ff5a4d',M='#3dffc0',fl=win(t,T.adv0+.5,T.ch0-.2),dn=60*ss(T.adv0,T.adv0+.6,t)*(1-ss(T.ch0,T.ch0+.6,t));
 mark(540,py,610,py-(t<L[5]?150:0)-(t<L[5]?0:165),'ӘНДӘРЗАҒАР',R,aa,t<L[1]+3.4?'Парсылардың қолбасшысы':null);
 mark2(430,py+88,-70,'ХАЗАРМАРД',R,win(t,T.hit+.5,L[4]-.05),'Жекпе-жекте Халидтен жеңілді');
 mark2(250,mf+6,92,'АСЫМ ИБН АМР (р.а.)',M,fl,t<T.hit+1.5?'Қанат қолбасшысы':null);mark2(830,mf+6,92,'АДИ ИБН ХАТИМ (р.а.)',M,fl,t<T.hit+1.5?'Қанат қолбасшысы':null);
 {const c=win(t,T.ride1+.2,T.ch0-.05);mark2(345,425,58,'БУСР ИБН ӘБУ РУҺМ',M,c,'Атты жасақ қолбасшысы');mark2(735,425,58,'САИД ИБН МУРРА',M,c,'Атты жасақ қолбасшысы')}
 mark(540,mf+12,620,mf+128+dn,'ХАЛИД ИБН УӘЛИД (р.а.)','#3dffc0',Math.min(cl((t-L[0]-6)/.35),cl((E-t)/.3)),t<L[1]+.1?'Мұсылмандардың қолбасшысы':null)}
 {const a=L[6]+2,s=ss(a,a+3.2,t),x=mix(330,95,s),y=mix(900,1010,s);if(t>a){A(win(t,a,E,.3));g.setLineDash([12,10]);g.strokeStyle='#ffb09c';g.lineWidth=5;g.beginPath();g.moveTo(330,900);g.lineTo(x,y);g.stroke();g.setLineDash([]);A(1);tag(200,1075,'ӘНДӘРЗАҒАР ҚАШТЫ','Айдалада шөлден өлді',win(t,a+.2,E),x,y)}}
 tag(300,512,'ЖОТА',null,Math.max(win(t,1,L[1]+6),win(t,T.ride0+2,T.ride1)));tag(985,1010,'ЕВФРАТ САЛАСЫ',null,win(t,1.4,L[2]));
 tag(540,300+90,'ЕКІ АТТЫ ЖАСАҚ',null,win(t,T.ch0-.1,T.ch0+2.6));tag(330,1255,'ҚОРШАУ ТҰЙЫҚТАЛДЫ',null,win(t,T.ring1-1.2,L[6]+1.2));
 g.restore();
 // рамка видоискателя
 g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;for(const[x,y,a,b]of[[24,322,1,1],[1056,322,-1,1],[24,1385,1,-1],[1056,1385,-1,-1]]){g.beginPath();g.moveTo(x+a*34,y);g.lineTo(x,y);g.lineTo(x,y+b*34);g.stroke()}
 // стрелка севера (на карте север справа)
 A(.9);txt('СОЛТҮСТІК',34,1349,19,'#fff');g.strokeStyle=g.fillStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(190,1342);g.lineTo(240,1342);g.stroke();g.beginPath();g.moveTo(255,1342);g.lineTo(237,1333);g.lineTo(237,1351);g.fill();A(1);
 // шапка
 let G=g.createLinearGradient(0,255,0,320);G.addColorStop(0,'#050508');G.addColorStop(1,'rgba(5,5,8,0)');g.fillStyle='#050508';g.fillRect(0,0,W,256);g.fillStyle=G;g.fillRect(0,255,W,65);
 if(t%1.2<.8){g.fillStyle='#e23b3b';g.beginPath();g.arc(44,42,11,0,7);g.fill()}txt('REC',66,51,24,'#e8e8e8','left','bold','"DejaVu Sans Mono"');txt('00:00:'+String(Math.floor(t)%60).padStart(2,0).replace(/^/,'')+'',150,51,24,'#e8e8e8','left','bold','"DejaVu Sans Mono"');if(t>=60){g.fillStyle='#050508';g.fillRect(148,25,150,34);txt('00:01:'+String(Math.floor(t)-60).padStart(2,0),150,51,24,'#e8e8e8','left','bold','"DejaVu Sans Mono"')}
 txt('ШАЙҚАС КАРТАСЫ',1044,51,24,'#f2f2f2','right');txt('УӘЛӘЖА ШАЙҚАСЫ',34,136,53);txt('633 ЖЫЛ',1044,131,35,'#f2f2f2','right');
 const pl=20000*(.12*ss(T.hit,T.ch1,t)+.63*ss(T.ch1,L[6]+1,t)+.25*ss(L[6]+1,E,t)),ml=2000*(.75*ss(T.hit,T.ch1,t)+.25*ss(T.ch1,E,t));
 const num=n=>'≈'+String(Math.round(n/10)*10).replace(/(\d)(?=(\d{3})+$)/g,'$1 ');
 for(const[x,n,v,m,cc]of[[34,'ПАРСЫЛАР',30000-pl,30000,'#d9534a'],[590,'МҰСЫЛМАНДАР',15000-ml,30000,'#22b08a']]){g.fillStyle=cc;g.fillRect(x,168,5,30);txt(n,x+18,194,27,'#f2f2f2');txt(num(v),x,247,48);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,264,450,5);g.fillStyle=cc;g.fillRect(x,264,450*v/m,5)}
 txt('САНДАР ШАМАМЕН АЛЫНҒАН · ШАРТТЫ КӨРСЕТІЛІМ',34,301,17,'rgba(255,255,255,.8)');
 // финальная карточка
 const e=ss(E-.2,E+.6,t);if(e>0){A(e*.86);g.fillStyle='#050508';g.fillRect(0,270,W,1200);A(e);txt('УӘЛӘЖА ШАЙҚАСЫ',540,740,72,'#fff','center');g.fillStyle='#e5b25d';g.fillRect(390,780,300,5);txt('633 ЖЫЛ  |  ҺИЖРИ 12 ЖЫЛ',540,842,36,'#e5b25d','center');txt('ҚОС ҚАНАТТЫ ҚОРШАУ',540,900,34,'#e8e8e8','center');
  g.direction='rtl';txt('وَمَا ٱلنَّصْرُ إِلَّا مِنْ عِندِ ٱللَّهِ',540,1065,66,'#fff','center','normal','Hafs');g.direction='ltr';txt('«Жеңіс тек Алланың қасынан ғана»',540,1145,33,'#e8e8e8','center','normal');txt('«Әнфал» сүресі, 10-аят',540,1192,25,'#b9b9b9','center','normal');
  txt('Дереккөз: ат-Табари; А. И. Акрам, «Алланың қылышы»',540,1335,22,'#a8a8a8','center','normal');A(1)}
 // нижняя плашка
 G=g.createLinearGradient(0,1365,0,1432);G.addColorStop(0,'rgba(5,5,8,0)');G.addColorStop(1,'#050508');g.fillStyle=G;g.fillRect(0,1365,W,67);g.fillStyle='#050508';g.fillRect(0,1431,W,489);
 let p=0;for(let i=0;i<7;i++)if(t>=L[i]-.28)p=i;const ln=TL.lines[p];let ci=0;ln.c.forEach((q,i)=>{if(t>=ln.t+q[0]-.05)ci=i});
 txt(`КЕЗЕҢ 0${p+1} / 07`,34,1468,25,'#e5b25d');txt('САФАР · ҺИЖРИ 12',1044,1468,25,'#e8e8e8','right');
 const pa=cl((t-(L[p]-.28))/.3);A(p?pa:1);let z=56;g.font=`bold ${z}px ${F}`;while(g.measureText(titles[p]).width>1010){z--;g.font=`bold ${z}px ${F}`}txt(titles[p],34,1540,z);
 const ct=ln.t+ln.c[ci][0]-.05;A(p||ci?cl((t-ct)/.2):1);wrap(ln.c[ci][1],900,35).forEach((s,i)=>txt(s,34,1636+i*46,35,'#d2d2d2','left','normal'));A(1);
 for(let i=0;i<7;i++){const a=i?L[i]-.28:0,b=i<6?L[i+1]-.28:E,x=34+i*145;g.fillStyle='#4a4a4e';g.fillRect(x,1572,137,7);g.fillStyle='#e5b25d';g.fillRect(x,1572,137*cl((t-a)/(b-a)),7)}
}
window.ready=(async()=>{TL=await(await fetch('timeline.json')).json();titles=(await(await fetch('script.json')).json()).kz_titles;BG=new Image;BG.src='terrain.jpg';await BG.decode();await document.fonts.load('60px Hafs','النصر');setup();draw(+(new URLSearchParams(location.search).get('t')||0));return TL.total})();
