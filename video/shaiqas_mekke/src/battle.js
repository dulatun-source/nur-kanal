// Взятие Мекки, 8 г. х. (Акрам, гл. 7 и карта 5; Бухари; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'МЕККЕНІҢ АЛЫНУЫ',year:'630 ЖЫЛ',date:'РАМАЗАН · ҺИЖРИ 8',north:'up',scale:.5,
 cam:t=>{const L=T.L;return t<L[4]+9.8?[ss(L[3]-.1,L[3]+1.1,t)*(1-ss(L[4]+8.6,L[4]+9.7,t)),1.75,768,672]:[ss(L[5]+.1,L[5]+1.2,t)*(1-ss(L[6]+9.4,L[6]+10.6,t)),1.75,520,850]},
 sides:[{name:t=>t>T.L[3]&&t<T.L[4]+8.6?'ИКРИМА МЕН САФУАН ТОБЫ':'ҚҰРАЙШ',text:'САНЫ БЕЛГІСІЗ',n:0,loss:()=>0},{name:'МҰСЫЛМАНДАР',n:10000,loss:t=>2*ss(T.hit,T.L[4]+7.5,t)}],
 card:{date:'630 ЖЫЛ  |  ҺИЖРИ 8 ЖЫЛ',sub:'ЖЕҢІС ПЕН КЕШІРІМ КҮНІ',arSize:60,arGap:84,ar:['وَقُلْ جَآءَ ٱلْحَقُّ وَزَهَقَ ٱلْبَٰطِلُ','إِنَّ ٱلْبَٰطِلَ كَانَ زَهُوقًا'],
  tr:['«Айт: “Ақиқат келді, жалған жойылды.','Шынында, жалған жойылуға тиіс”»'],ref:'«Исра» сүресі, 81-аят',src:'Дереккөз: Бұхари, Мүслим, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const P={a:[[225,385],[300,455],[390,620],[455,745]],h:[[1500,330],[1080,520],[900,610],[760,700],[655,775]],z:[[190,1900],[250,1440],[290,1270],[380,1080],[445,955]],l:[[720,1900],[690,1440],[660,1270],[600,1090],[560,950]]};
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
// движение колонны по дороге: st=[[t, где голова]..], back — отставание, o — вбок
function road(p,st,back,o){const k=[];st.forEach(([t,d],i)=>{const n=i?Math.max(1,Math.ceil((d-st[i-1][1])/38)):1;for(let j=1;j<=n;j++){const q=j/n,D=(i?mix(st[i-1][1],d,q):d)-back,[x,y,u,v]=at0(p,D);k.push([i?mix(st[i-1][0],t,q):t,x-v*o,y+u*o,1])}});return k}
const C0=[520,850],ring=(a,r)=>[C0[0]+Math.cos(a)*r*1.28,C0[1]+6+Math.sin(a)*r];
const HOME=[[330,700],[372,730],[300,770],[350,790],[290,840],[345,860],[300,910],[340,935],[560,690],[600,715],[640,735],[680,790],[720,830],[700,880],[745,870],[660,920],[640,960],[590,980],[480,985],[440,960]];
function setup(L,E){Object.assign(T,{raid:L[0]+2.2,rh:L[0]+5.6,mar:L[0]+7.7,n0:L[1]-.6,su:L[1]+1.6,su2:L[1]+4.4,su3:L[1]+7.4,su4:L[1]+11.2,dawn:L[1]+10.3,out:L[1]+10.6,go:L[2]+.9,shot:L[3]+3.6,ch:L[4]+.2,hit:L[4]+1.3,run:L[4]+3.3,ent:L[4]+6,idol:L[5]+2.8,idol2:L[5]+6.4});
 const j=(a=6)=>(R()-.5)*a;
 // стан и четыре колонны
 const spec={a:{n:104,w:8,h:0,st:[[T.go+.6,40],[L[2]+7,215],[T.ent,215],[L[5]+.4,330]],arc:[-2.55,-1.35]},h:{n:74,w:6,h:26,st:[[T.go+.4,400],[L[2]+7.2,640],[T.ch,640],[T.hit,734],[T.run,752],[T.ent,800],[L[5]+.6,930]],arc:[-1.15,.1]},
  z:{n:92,w:7,h:0,st:[[T.go+.2,410],[L[2]+7,820],[T.ent,820],[L[5]+.4,1010]],arc:[1.95,3.1]},l:{n:92,w:7,h:0,st:[[T.go+.2,410],[L[2]+7,800],[T.ent,800],[L[5]+.4,980]],arc:[.75,1.9]}};
 let ci=0;const camp=()=>{for(;;){const x=60+R()*335,y=300+R()*165;if(((x-225)/172)**2+((y-385)/84)**2<1&&y>296)return[x,y]}};
 for(const c in spec){const s=spec[c],W0=s.w;for(let i=0;i<s.n+s.h;i++){const cav=i<s.h,w=cav?5:W0,r=cav?i/5|0:((i-s.h)/w|0),q=(cav?i:i-s.h)%w,back=(cav?r*19:(s.h?112:0)+r*12.5)+j(4),o=(q-(w-1)/2)*(cav?17:11.5)+j(4),[x,y]=camp(),J=R(),kh=c=='h'&&i==2;
   const X=x,Y=y,k=[[-9,X-60+j(30),Y-330],[T.mar+J*.9,X-60,Y-330],[T.mar+3.4+J*1.1,X,Y]];
   if(c=='a'){k.push([T.out+J*.5,X,Y]);const rd=road(P.a,s.st,back*.72-20,o);k.push(...rd)}
   else k.push([T.out+J*.7,X,Y],[T.out+2.2+J*.8,X-30,Y-300],[T.go-.02,X,150],...road(P[c],s.st.map(([t,d],n)=>[t+(n&&n<s.st.length?J*.25:0),d]),back,o));
   // первые ряды выходят на площадь у Каабы, остальные стоят в проходах
   if(cav?i<10:(i-s.h)<44){const m=cav?i:(i-s.h),a=mix(s.arc[0],s.arc[1],(m%15)/14)+j(.05),rr=92+(m/15|0)*9+j(3),[rx,ry]=ring(a,rr);k.push([L[5]+1.6+J*.8,rx,ry])}
   k.push([E,...k[k.length-1].slice(1)]);
   const u={s:cav?'h':'m',v:kh?1:R()<.1?3:R()*3|0,k,d:0,die:1e9,ph:R()*7,face:(t,a,b)=>t>L[5]?[C0[0]-a,C0[1]-b]:t<T.go?[R0(i),1]:c=='h'?[-1,.6]:c=='a'?[.6,1]:[.2,-1],fr:t=>c=='h'&&back<60&&t>T.hit&&t<T.run+.4,fl:(cav?i==7:(i-s.h)%17==4)?{a:'#12a077',h:'#1fb3b0',z:'#7fae2c',l:'#2f9e5a'}[c]:0};
   if(c=='h'&&!cav&&(i==s.h+1||i==s.h+4))u.die=T.hit+.9+J;if(kh)T.kh=u;if(i==(s.h?2:3))T[c]=u;U.push(u)}}
 // жители и воины города
 for(let i=0;i<46;i++){const h=HOME[i%20],a=R()*6.28,[x,y]=ring(a,58+R()*50),J=R(),hx=h[0]+j(16),hy=h[1]+12,a2=mix(.5,2.65,R()),[x2,y2]=ring(a2,40+R()*27);
  U.push({s:'p',v:R()*4|0,k:[[-9,x,y],[T.su4+.2+J*1.2,x,y],[T.su4+2.4+J*2,hx,hy],[T.su4+2.42+J*2,hx,1700],[L[5]+7+J*.9,hx,1700],[L[5]+7.02+J*.9,hx,hy],[L[6]+.3+J*.9,x2,y2],[L[6]+7+J*2,x2,y2],[L[6]+7.02+J*2,x2,1700]],d:0,die:1e9,ph:R()*7,face:(t,x,y)=>t>L[5]?[C0[0]-x,C0[1]-y]:[j0(i),1]});
  U.push({s:'m',v:R()*3|0,k:[[-9,x2,1700],[L[6]+7+J*2,x2,1700],[L[6]+7.02+J*2,x2,y2]],d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[C0[0]-x,C0[1]-y]})}
 // ночной набег на хузаа (юго-запад)
 for(let i=0;i<22;i++){const J=R(),o=(i%4-1.5)*15+j(5),p=[...P.z].reverse(),st=[[T.raid,0],[T.rh-.2,232]],k=road(p,st,(i/4|0)*13,o);U.push({s:'p',v:i%4,k:[[-9,...ring(R()*6.28,60+R()*30)],...k,[T.rh+1.7,k[k.length-1][1]-6,k[k.length-1][2]+26],[T.n0,k[k.length-1][1]-6,k[k.length-1][2]+26],[T.n0+.02,300,1700]],d:J*.15,die:1e9,ph:R()*7,face:()=>[-.2,1],fr:t=>i<9&&t>T.rh-.1&&t<T.rh+2.2,fl:i==5?'#8f5a12':0})}
 for(let i=0;i<14;i++){const x=312+(i%5-2)*17+j(6),y=1226+(i/5|0)*19+j(6);U.push({s:'m',v:i%3,k:[[-9,x,y],[T.rh+2,x,y],[T.n0+.4,x-10,y+60],[T.n0+3,x-30,1700]],d:0,die:i<7?T.rh+.2+R()*1.6:1e9,ph:R()*7,face:()=>[.2,-1],fr:t=>i<7&&t>T.rh-.1})}
 // отряд у Хандамы
 for(let i=0;i<54;i++){const cav=i<2,r=cav?5.6:(i-2)/9|0,q=cav?i*4+2:(i-2)%9,D=758+r*14+j(5),o=(q-4)*11.5+j(5),[x0,y0,u,v]=at0(P.h,D),x=x0-v*o,y=y0+u*o,J=R(),h=HOME[8+i%8];
  const un={s:cav?'q':'p',v:cav?i*2:R()*4|0,k:[[-9,x,1700],[L[2]+8,h[0],1700],[L[2]+8.02,h[0],h[1]],[L[3]+1.2+J,x,y],[T.hit-.1,x,y],[T.run+J*.5+(r<1?.4:0),x-10,y+8],[T.run+2.4+J*1.2,h[0]+j(20),h[1]+10],[T.run+2.42+J*1.2,h[0],1700]],d:0,die:!cav&&(i-2)%4==1&&i<50?T.hit+.3+R()*2.2:1e9,ph:R()*7,face:()=>[1,-.6],fr:t=>r<2&&t>T.hit-.1&&t<T.run,fl:i==15?'#b5101a':i==33?'#8a1f4a':0};if(cav)T[i?'sf':'ik']=un;U.push(un)}
 // Абу Суфьян едет в стан и обратно
 const rA=[...P.a].reverse(),q=len(P.a)-70;T.ab={d:0,k:[[-9,470,775],[T.su,470,775],...road(rA,[[T.su+.1,0],[T.su2,q]],0,0),[T.su3,...at0(rA,q).slice(0,2)],...road(P.a,[[T.su3+.1,70],[T.su4-.4,len(P.a)]],0,0),[T.su4,400,742],[T.su4+1.4,400,742],[T.su4+1.42,400,1700]]};
 U.push({s:'q',v:1,...T.ab,k:[...T.ab.k.filter(k=>k[0]<=T.su3),[T.su3+.02,300,1700]],die:1e9,ph:1,face:()=>[-1,-1]});U.push({s:'h',v:2,...T.ab,k:[[-9,300,1700],[T.su3,300,1700],...T.ab.k.filter(k=>k[0]>T.su3)],die:1e9,ph:1,face:()=>[1,1]});
}
const R0=i=>hs(i)-.5,j0=i=>hs(i+90)-.5;
const night=t=>.66*ss(T.n0,T.n0+1.2,t)*(1-ss(T.dawn,T.dawn+1.6,t));
const IDOL=Array.from({length:40},(_,i)=>{const a=i/40*6.283+hs(i)*.12,r=44+(i%3)*13+hs(i+7)*4;return[...ring(a,r),i]}).sort((a,b)=>a[1]-b[1]);
function kaaba(){const x=520,y=850,w=27,h=46;g.fillStyle='rgba(10,6,2,.5)';g.beginPath();g.moveTo(x+w,y+16);g.lineTo(x+w+34,y+30);g.lineTo(x+w+20,y+34);g.lineTo(x-w+16,y+34);g.lineTo(x-w,y+17);g.fill();
 g.fillStyle='#b89a6c';g.fillRect(x-w-3,y+13,2*w+6,6);let G=g.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,'#3a3431');G.addColorStop(1,'#151211');g.fillStyle=G;g.fillRect(x-w,y+15-h,2*w,h);g.fillStyle='#57504a';g.beginPath();g.moveTo(x-w,y+15-h);g.lineTo(x-w+7,y+4-h);g.lineTo(x+w-7,y+4-h);g.lineTo(x+w,y+15-h);g.fill();
 g.fillStyle='#7a6040';g.fillRect(x+6,y-10,10,17);g.fillStyle='#4a3923';g.fillRect(x+8,y-8,6,15);g.strokeStyle='rgba(255,235,200,.16)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-w+i*9,y+15-h);g.lineTo(x-w+i*9,y+15);g.stroke()}}
function under(t){for(const[x,y,i]of IDOL){const t0=mix(T.idol,T.idol2,hs(i+3)),q=cl((t-t0)/.45),al=1-cl((t-t0-2.2)/1.4);if(al<=0)continue;A(al);g.save();g.translate(x,y+6);g.fillStyle='rgba(12,7,2,.4)';g.beginPath();g.ellipse(4,1,7,3,0,0,7);g.fill();g.rotate((i%2?1:-1)*q*q*1.5);const G=g.createLinearGradient(-5,0,5,0);G.addColorStop(0,'#c9bda6');G.addColorStop(1,'#6f6656');g.fillStyle=G;g.fillRect(-4,-15-i%3*2,8,15+i%3*2);g.fillRect(-5.5,-3,11,4);g.beginPath();g.arc(0,-17-i%3*2,3.6,0,7);g.fill();g.restore();A(1)}
 kaaba()}
const FIRES=Array.from({length:30},(_,i)=>{const a=i*2.4,r=Math.sqrt((i+.6)/30);return[225+Math.cos(a)*r*172,382+Math.sin(a)*r*80]});
function fx(t){const L=T.L,n=night(t);
 dust(t,26,70,390,400,120,.2*win(t,T.mar,T.mar+4,.8));dust(t,16,270,360,1235,40,.3*win(t,T.rh-.3,T.rh+2.4,.4));if(t>T.rh&&t<T.rh+2)sparks(t,8,i=>[mix(275,350,hs(i)),1206+hs(i+2)*14]);
 for(const[x0,x1,y]of[[270,420,560],[860,1060,560],[250,370,1200],[610,700,1200]])dust(t,14,x0,x1,y,90,.2*win(t,T.go,L[2]+7.6,.8));
 // Хандама
 volley(t,T.shot-.4,T.hit+.2,13,i=>[mix(745,810,hs(i)),mix(640,725,hs(i+4))],i=>[mix(880,960,hs(i)),mix(565,640,hs(i+6))],'#ff6a50');volley(t,T.ch-1.6,T.hit,8,i=>[mix(890,960,hs(i)),mix(570,630,hs(i+4))],i=>[mix(740,810,hs(i)),mix(650,720,hs(i+6))],'#3cc7a0');
 dust(t,26,790,960,625,80,.3*win(t,T.ch,T.run+.6,.5));if(t>T.hit&&t<T.run)sparks(t,20,i=>{const o=mix(-48,48,hs(i));return[841-o*-.54,648+o*.84]});dust(t,22,620,800,740,70,.25*win(t,T.run,T.run+3,.5));
 dust(t,20,440,610,868,70,.26*win(t,T.idol,T.idol2+1,.6));
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.95})`;g.fillRect(0,-200,W,2200)}
 const f=win(t,T.n0+.9,T.dawn+.9,.9);if(f>0)FIRES.forEach(([x,y],i)=>{const a=cl(f*3-hs(i+20)*2),k=.8+.2*Math.sin(t*9+i*2)+.12*Math.sin(t*23+i);if(a<=0)return;A(a);let G=g.createRadialGradient(x,y,0,x,y,44*k);G.addColorStop(0,'rgba(255,170,70,.62)');G.addColorStop(.4,'rgba(255,120,40,.22)');G.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=G;g.fillRect(x-50,y-50,100,100);g.fillStyle='#ff9a35';g.beginPath();g.moveTo(x-4,y+3);g.quadraticCurveTo(x-6,y-5,x+Math.sin(t*8+i)*2,y-13*k);g.quadraticCurveTo(x+6,y-5,x+4,y+3);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.arc(x,y,2.3,0,7);g.fill();A(1)});
 // дом Абу Суфьяна — мягкий свет
 const h=win(t,T.su3+.6,L[2]+.4,.5);if(h>0){A(h);const G=g.createRadialGradient(400,745,0,400,745,60);G.addColorStop(0,'rgba(120,255,190,.5)');G.addColorStop(1,'rgba(120,255,190,0)');g.fillStyle=G;g.fillRect(330,680,140,130);A(1)}}
function over(t){const L=T.L,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)};
 tag(520,590,'МЕККЕ','Құрайыш қаласы',win(t,.3,L[0]+5.4));{const a=win(t,.8,L[0]+5.4);tag(520,935,'ҚАҒБА',null,a)}
 {const a=win(t,T.raid+.6,T.rh-.3);route([[425,985],[372,1085],[318,1170]],ss(T.raid+.4,T.raid+2,t),a,'#e8674f',16)}
 tag(590,1262,'ХҰЗАҒА ТАЙПАСЫ','Мұсылмандардың одақтасы',win(t,L[0]+4.4,T.n0),345,1240);tag(590,1160,'БІТІМ БҰЗЫЛДЫ','Құрайыш қолдаған шабуыл',win(t,T.rh-.2,T.n0));
 tag(235,520,'МҰСЫЛМАН ӘСКЕРІ','≈10 000',win(t,T.mar+1.6,L[1]+.3));
 // ночь
 M(T.kh,96,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[1]+.4,L[1]+3.3),'Қолбасшылардың бірі');
 M(T.ab,84,'ӘБУ СУФИЯН',RED,win(t,T.su,T.su2+.2),'Құрайыш басшысы');M(T.ab,96,'ӘБУ СУФИЯН (р.а.)',GRN,win(t,T.su2+.25,T.su3+.2),'Мұсылман болды');
 tag(400,820,'ӘБУ СУФИЯННЫҢ ҮЙІ','Кірген адам аман',win(t,T.su3+.7,L[2]+.5));
 // четыре колонны
 {const a=(d,e=L[3]-.1)=>win(t,L[2]+d,e);M(T.a,-74,'ӘБУ УБАЙДА ИБН ӘЛ-ЖАРРАХ (р.а.)',GRN,a(1.7),'Солтүстік-батыстан',20);M(T.z,-150,'ЗҮБӘЙР ИБН ӘЛ-АУУАМ (р.а.)',GRN,a(2.75),'Оңтүстік-батыстан',20);M(T.l,-74,'ӘЛИ ИБН ӘБУ ТӘЛІП (р.а.)',GRN,a(3.7),'Оңтүстіктен',20);M(T.kh,-84,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,a(4.4),'Солтүстік-шығыстан, Хандама арқылы',20);
  tag(540,775,'ҚАРСЫЛЫҚ БОЛМАСА, СОҒЫСПАУ','Пайғамбарымыздың ﷺ бұйрығы',win(t,L[2]+7.1,L[3]-.1))}
 // Хандама
 M(T.kh,-96,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[3]+1,L[4]+8.4),t<T.ch?'Садақ жаңбыры астында':'Шабуылға шықты');
 M(T.ik,150,'ИКРИМА ИБН ӘБУ ЖӘҺІЛ',RED,win(t,L[3]+2.5,T.run+.3),'Кейін мұсылман болды',20);M(T.sf,64,'САФУАН ИБН УМАЙЯ',RED,win(t,L[3]+3.1,T.run+.3),'Кейін мұсылман болды',20);
 tag(540,1290,'ХАНДАМА',null,win(t,L[3]+1.2,L[4]+8.4));tag(330,1190,'ҚАРСЫ ШЫҚҚАНДАР ҚАШТЫ',null,win(t,T.run+.4,L[4]+5.6));
 // Кааба
 tag(540,520,'ҚАҒБА АЙНАЛАСЫНДА 360 ПҰТ БОЛҒАН','Бұхари',win(t,L[5]+1.3,L[5]+5.4));tag(540,520,'«АҚИҚАТ КЕЛДІ, ЖАЛҒАН ЖОЙЫЛДЫ»','«Исра» сүресі, 81-аят',win(t,L[5]+5.5,L[6]-.2));
 tag(540,520,'«БАРЫҢДАР, СЕНДЕР АЗАТСЫҢДАР»','Риуаят · Ибн Һишам',win(t,L[6]+1.2,L[6]+5.3));tag(540,520,'ИКРИМА (р.а.) · САФУАН (р.а.)','Кейін мұсылман болды',win(t,L[6]+5.5,L[6]+9.3));
 M(T.kh,-84,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[6]+10.6,TL.end-.2));tag(520,1010,'МЕККЕ ПҰТТАРДАН ТАЗАРДЫ',null,win(t,L[6]+10.6,TL.end-.2))}
