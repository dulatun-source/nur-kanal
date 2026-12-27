// Даумат аль-Джандаль, 9 г. х. (Акрам, гл. 10; Ибн Хишам; Ибн Касир; Бухари 2615–2616). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'ДӘУМАТ ӘЛ-ЖӘНДАЛ',year:'630 ЖЫЛ',date:'ТӘБУК ЖОРЫҒЫ · ҺИЖРИ 9',north:'up',scale:.5,
 cam:t=>{const L=T.L,a=ss(L[2]+2.6,L[2]+4.2,t),b=ss(L[4]-.4,L[4]+1,t),o=1-ss(L[5]-.2,L[5]+1.1,t);return t<L[1]+1.2?[1-ss(L[1]-.7,L[1]+.7,t),1.45,373,1050]:[a*o,mix(1.7,1.8,b),mix(580,540,b),mix(815,905,b)]},
 sides:[{name:'ҰҚАЙДІР ӘСКЕРІ',text:'САНЫ БЕЛГІСІЗ',n:0,loss:()=>0},{name:'МҰСЫЛМАНДАР',n:420,loss:()=>0}],
 card:{date:'630 ЖЫЛ  |  ҺИЖРИ 9 ЖЫЛ',sub:'АҚЫРЕТ НЫҒМЕТІ МӘҢГІ',arSize:60,arGap:86,ar:['بَلْ تُؤْثِرُونَ ٱلْحَيَوٰةَ ٱلدُّنْيَا','وَٱلْـَٔاخِرَةُ خَيْرٌ وَأَبْقَىٰٓ'],
  tr:['«Бірақ сендер дүние тіршілігін','артық көресіңдер. Ал ақырет','әлдеқайда жақсы әрі мәңгі»'],ref:'«Ағла» сүресі, 16–17-аяттар',src:'Дереккөз: Бұхари, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const RP=[[-1200,1130],[60,1120],[300,1062]],C0=[545,955],OUT=[-120,1125],ROOF=[600,524];
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
const lane=(d,o)=>{const[x,y,u,v]=at0(RP,d);return[x-v*o,y+u*o]};
const OR=Array.from({length:7},(_,i)=>i);
function setup(L,E){Object.assign(T,{n0:L[2]-.7,dawn:L[4]+8.2,hide:L[2]+.4,up:L[2]+1.6,gate:L[2]+4.6,open:L[3]+3.7,ex:L[3]+4,rush:L[4]+.1,ring:L[4]+2.2,flee:L[4]+1.3,shut:L[4]+4.6,fg:L[4]+3.1,hd:L[4]+5.1,cap:L[4]+6.6,go:L[5]+.2,ret:L[5]+4.1});
 const j=(a=6)=>(R()-.5)*a,el=(x,y,a,b)=>{const q=R()*6.28,r=Math.sqrt(R());return[x+Math.cos(q)*r*a,y+Math.sin(q)*r*b]};
 const N=104;for(let i=0;i<N;i++){const r=i/4|0,o=(i%4-1.5)*21+j(5),b=26+r*23+j(5),J=R(),[cx,cy]=el(265,1090,175,46),sel=i<26,A=i%2,[hx,hy]=A?el(352,935,62,62):el(425,1160,92,30),a=(i+.5)/26*6.283,rx=C0[0]+Math.cos(a)*88,ry=C0[1]+Math.sin(a)*66;
  const k=[[-1,...lane(1270-b,o),1]];for(let z=1;z<=6;z++)k.push([mix(-1,L[1]-.4,z/6),...lane(mix(1270,1500,z/6)-b,o),1]);k.push([L[1]+1.6+J,cx,cy],[T.hide+J*.8,cx,cy],[T.hide+2.6+J,hx,hy]);
  if(sel)k.push([T.rush+J*.3,hx,hy],[T.ring+J*.6,rx,ry],[T.go+J*.3,rx,ry]);else k.push([T.go+.3+J*.6,hx,hy]);k.push([T.go+1.7+J*.7,250+j(120),1080+j(70)],[T.go+3.2+J*1.1,OUT[0]-J*60,OUT[1]+j(90)]);
  U.push({s:'h',v:R()<.3?0:2,k,d:0,die:1e9,ph:R()*7,face:(t,x,y)=>t>T.rush&&sel?[C0[0]-x,C0[1]-y]:[1,-.4],fl:i%18==6?['#12a077','#1fb3b0','#7fae2c'][(i/18|0)%3]:0})}
 {const k=[[-1,...lane(1285,0),1]];for(let z=1;z<=6;z++)k.push([mix(-1,L[1]-.4,z/6),...lane(mix(1285,1520,z/6),0),1]);
 T.kh={s:'h',v:1,d:0,die:1e9,ph:2,face:(t)=>t>T.rush?[1,-.2]:[1,-.5],k:[...k,[L[1]+1.4,385,1040],[T.hide+.3,385,1040],[T.hide+2.4,428,985],[T.rush,428,985],[T.ring,492,968],[T.cap-1,492,968],[T.cap-.1,527,962],[T.go,527,962],[T.go+1.6,270,1062],[T.go+3.4,-150,1125]]};U.push(T.kh)}
 // Укайдир: на башне, потом выезжает
 T.uk0={s:'p',v:1,d:0,die:1e9,ph:1,face:()=>[-.1,1],k:[[-9,...ROOF],[T.open-.5,...ROOF],[T.open-.49,600,1700]]};U.push(T.uk0);
 T.uk={s:'q',v:1,d:0,die:1e9,ph:3,face:()=>[-1,.1],k:[[-9,600,1700],[T.ex,600,1700],[T.ex+.01,600,748],[T.ex+1.2,592,850],[L[4]+.6,566,948],[T.cap,566,948],[T.cap+.01,566,1700]]};U.push(T.uk);
 T.uf={s:'p',v:1,d:0,die:1e9,ph:3,face:()=>[-1,.2],k:[[-9,566,1700],[T.cap,566,1700],[T.cap+.01,566,956],[T.go,566,956],[T.go+1.9,262,1070],[T.go+3.5,-160,1125],[T.ret-.05,-160,1125]]};U.push(T.uf);
 T.ur={s:'q',v:1,d:0,die:1e9,ph:3,face:()=>[1,0],k:[[-9,-60,1700],[T.ret,-60,1700],[T.ret+.01,-60,1120],[T.ret+1.2,220,1075,1],[T.ret+2.4,450,960,1],[T.ret+3.7,600,752],[T.ret+3.72,600,1700]]};U.push(T.ur);
 T.ha={s:'q',v:0,d:0,die:T.hd,ph:5,face:()=>[-.4,1],fr:t=>t>T.fg,k:[[-9,600,1700],[T.ex+.35,600,1700],[T.ex+.36,600,748],[T.ex+1.6,628,870],[L[4]+.9,596,985],[E,596,985]]};U.push(T.ha);
 for(let i=0;i<2;i++)U.push({s:'h',v:i*2,d:0,die:1e9,ph:i*3,face:()=>i?[-1,-.1]:[.4,-1],fr:t=>t>T.fg&&t<T.hd,k:[[-9,600,1700],[T.fg-.5,600,1700],[T.fg-.49,i?632:575,i?990:1018],[T.fg,i?620:584,i?988:1006],[T.hd+.3,i?620:584,i?988:1006],[T.go,i?634:570,i?995:1016],[T.go+1.8,260,1085],[T.go+3.6,-150,1130]]});
 for(let i=0;i<5;i++){const J=i*.17,x=600+(i%3-1)*34,y=905-(i/3|0)*32;U.push({s:'q',v:i%3,d:0,die:1e9,ph:i,face:()=>[-.5,1],k:[[-9,600,1700],[T.ex+.6+J,600,1700],[T.ex+.61+J,600,748],[T.ex+2+J,x,y],[T.flee+J*.6,x,y],[T.flee+1.9+J,600,762],[T.flee+2+J,600,748],[T.flee+2.02+J,600,1700]]})}
 for(let i=0;i<12;i++){const a=(i+.5)/14*2*Math.PI+.22,x=600+Math.cos(a)*205,y=600+Math.sin(a)*140-24;U.push({s:'p',v:i%4,d:0,die:1e9,ph:i,face:()=>[Math.cos(a),Math.sin(a)],k:[[-9,x,y]]})}
 // дикие коровы (аравийские ориксы)
 T.ox=OR.map(i=>{const g0=[[700,1030],[735,1000],[665,1062],[760,1055],[690,985],[640,1015],[722,1085]][i],w=[[575,778],[628,774],[552,800],[655,797],[603,804],[528,826],[680,826]][i],J=i*.13;return{d:0,k:[[-9,...g0],[L[1]+3+J,...g0],[L[1]+6+J*2,g0[0]-30,g0[1]+12],[T.up+J,g0[0]-30,g0[1]+12],[T.gate-.3+J,...w],[T.open+J*.4,...w],[T.open+1.4+J*.5,630+(i%3)*44,905+(i/3|0)*34],[T.open+3.2+J,745+(i%3)*46,1045+(i/3|0)*34],[T.open+5+J,1130+(i%3)*40,1080+(i/3|0)*34]],i}});
}
const night=t=>.5*ss(T.n0,T.n0+1.3,t)*(1-ss(T.dawn,T.dawn+1.8,t));
function under(t){}
function oryx(o,t){const p=pos(o,t),mv=Math.hypot(p[2],p[3])>6,at=t>T.gate-.2&&t<T.open,dir=mv?(p[2]<0?-1:1):(o.i%2?-1:1),z=.92,rub=at&&o.i<5?Math.sin(t*5+o.i)*2.2:0,st=mv?Math.sin(t*(p[2]>60||p[3]>60?17:9)+o.i)*3:0;
 ST(z*dir,0,0,z,p[0]+rub,p[1]);g.lineCap='round';g.fillStyle='rgba(16,8,2,.5)';g.beginPath();g.ellipse(4,3,17,5,0,0,7);g.fill();
 for(const[x,s]of[[-9,1],[-6,-1],[6,1],[9,-1]]){seg(g,x,-7,x+s*st,2,2.1,'#4b3626')}
 let G=g.createLinearGradient(0,-19,0,-4);G.addColorStop(0,'#fbf4e2');G.addColorStop(1,'#a9977a');g.fillStyle=G;g.beginPath();g.ellipse(0,-11,13,6.4,0,0,7);g.fill();
 seg(g,-12.5,-12,-15,-4,1.4,'#5a4330');const hy=at&&o.i<5?-19:-21;seg(g,10,-13,15.5,hy,5,'#efe5cd');g.fillStyle='#f3ead4';g.beginPath();g.ellipse(18,hy+1,5,3,.45,0,7);g.fill();g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(21.4,hy+2.8,2,1.6,0,0,7);g.fill();
 for(const q of[0,2.4]){g.strokeStyle='#241a12';g.lineWidth=1.3;g.beginPath();g.moveTo(15.5+q,hy-2);g.quadraticCurveTo(12+q,hy-11,7+q,hy-19);g.stroke()}g.lineCap='butt';ST(1,0,0,1,0,0)}
function fx(t){const L=T.L,n=night(t);
 dust(t,34,-60,330,1100,90,.26*win(t,-1,L[1]+.4,.8));for(const o of [...T.ox].sort((a,b)=>pos(a,t)[1]-pos(b,t)[1]))oryx(o,t);
 // ворота
 const op=ss(T.open,T.open+.5,t)*(1-ss(T.shut,T.shut+.4,t))+win(t,T.ret+3,T.ret+4.2,.3);if(op>0){A(op);const G=g.createRadialGradient(600,738,2,600,738,46);G.addColorStop(0,'rgba(255,190,90,.75)');G.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=G;g.fillRect(554,692,92,92);g.fillStyle='#1a0e06';g.fillRect(591,726,18,15);g.beginPath();g.arc(600,727,9,Math.PI,0);g.fill();A(1)}
 dust(t,16,540,650,850,130,.22*win(t,T.ex+.4,L[4]+1,.5));dust(t,30,400,680,960,130,.26*win(t,T.rush+.3,T.ring+1.2,.5));
 if(t>T.fg&&t<T.hd)sparks(t,9,i=>[600+(hs(i)-.5)*34,975+(hs(i+3)-.5)*26]);
 if(t>T.cap-.15&&t<T.cap+.7)sparks(t,10,i=>[556+(hs(i)-.5)*28,945+(hs(i+3)-.5)*22]);
 dust(t,34,0,520,1060,110,.24*win(t,T.go+.4,T.go+4,.6));
 if(n>0){A(1);g.fillStyle=`rgba(8,14,46,${n*.95})`;g.fillRect(-200,-200,1500,2300);
  // лунный свет и огни в крепости
  g.globalCompositeOperation='lighter';A(n);let G=g.createRadialGradient(590,860,20,590,860,330);G.addColorStop(0,'rgba(120,150,215,.34)');G.addColorStop(1,'rgba(120,150,215,0)');g.fillStyle=G;g.fillRect(250,520,680,680);
  for(const[x,y,r]of[[600,560,26],[574,570,18],[626,570,18],[470,600,14],[520,668,14],[690,655,14],[735,570,14],[655,510,13],[545,505,13],[455,560,12]]){const q=r*(1+.12*Math.sin(t*9+x));G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,'rgba(255,176,70,.95)');G.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}
  g.globalCompositeOperation='source-over';A(1)}}
// луна (в координатах экрана)
function moon(t){const a=night(t)/.5;if(a<=0)return;const x=955,y=400;A(a);let G=g.createRadialGradient(x,y,20,x,y,120);G.addColorStop(0,'rgba(214,226,255,.5)');G.addColorStop(1,'rgba(214,226,255,0)');g.fillStyle=G;g.fillRect(x-120,y-120,240,240);G=g.createRadialGradient(x-12,y-12,4,x,y,38);G.addColorStop(0,'#fffef2');G.addColorStop(1,'#c9d2e4');g.fillStyle=G;g.beginPath();g.arc(x,y,36,0,7);g.fill();g.fillStyle='rgba(140,152,180,.42)';for(const[u,v,r]of[[-10,-6,8],[9,5,6],[-3,14,5],[14,-12,4]]){g.beginPath();g.arc(x+u,y+v,r,0,7);g.fill()}A(1)}
// шёлковая накидка с золотым шитьём
function cloak(t){const a=win(t,T.L[6]+.1,TL.end-.1,.6);if(a<=0)return;A(a*.8);g.fillStyle='#07060a';g.fillRect(0,256,W,1160);A(a);const X=540,Y=800+Math.sin(t*1.1)*5;let G=g.createRadialGradient(X,Y,60,X,Y,470);G.addColorStop(0,'rgba(255,205,110,.36)');G.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=G;g.fillRect(40,320,1000,960);
 const sw=Math.sin(t*1.3)*7;g.save();g.translate(X,Y);
 const P=new Path2D(`M-58,-270 C-120,-262 -170,-240 -212,-196 L-322,58 C-306,84 -262,102 -226,104 L-170,-36 C-176,80 ${-196+sw},190 ${-214+sw},300 C-120,336 120,336 ${214+sw},300 C${196+sw},190 176,80 170,-36 L226,104 C262,102 306,84 322,58 L212,-196 C170,-240 120,-262 58,-270 C34,-236 -34,-236 -58,-270 Z`);
 g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=36;g.shadowOffsetY=18;G=g.createLinearGradient(-320,0,320,0);[[0,'#4a0d2c'],[.2,'#a12a5c'],[.34,'#6a1540'],[.5,'#b93a6d'],[.66,'#6a1540'],[.8,'#a12a5c'],[1,'#4a0d2c']].forEach(q=>G.addColorStop(...q));g.fillStyle=G;g.fill(P);g.shadowColor='transparent';
 g.save();g.clip(P);for(let i=-7;i<8;i++){G=g.createLinearGradient(i*46-16,0,i*46+16,0);G.addColorStop(0,'rgba(255,190,220,0)');G.addColorStop(.5,`rgba(255,200,225,${.1+.07*Math.sin(t*1.5+i)})`);G.addColorStop(1,'rgba(255,190,220,0)');g.fillStyle=G;g.fillRect(i*46-16,-280,32,640)}
 // шитьё пальмовыми листьями
 const leaf=(x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.strokeStyle='#f0c65c';g.lineWidth=2.4;g.beginPath();g.moveTo(0,24);g.quadraticCurveTo(3,0,0,-26);g.stroke();for(let k=0;k<6;k++)for(const d of[-1,1]){g.lineWidth=2;g.beginPath();g.moveTo(1,16-k*7);g.quadraticCurveTo(d*10,10-k*7,d*(17-k*1.9),2-k*7);g.stroke()}g.restore()};
 for(let r=0;r<5;r++)for(let q=-2;q<=2;q++)if(Math.abs(q)>0||r>4)leaf(q*66+(r%2?16:-6)*Math.sign(q)+sw*(r/5),-150+r*92,.92,q*.05);for(const d of[-1,1]){leaf(d*232,-70,.8,d*-.42);leaf(d*270,18,.8,d*-.42)}
 g.strokeStyle='#f3cf6f';g.lineWidth=22;g.setLineDash([]);g.beginPath();g.moveTo(-230+sw,300);g.quadraticCurveTo(0,344,230+sw,300);g.stroke();g.strokeStyle='#7a1a45';g.lineWidth=3;for(let i=-12;i<=12;i++){const x=i*18+sw,y=321-Math.abs(i)*Math.abs(i)*.14;g.beginPath();g.moveTo(x-5,y);g.lineTo(x,y-7);g.lineTo(x+5,y);g.lineTo(x,y+7);g.closePath();g.stroke()}
 g.fillStyle='#e9bf55';g.fillRect(-15,-262,30,620);g.fillStyle='#3a0a22';g.fillRect(-3,-262,6,620);g.fillStyle='#8a5a18';for(let y=-226;y<330;y+=34){g.beginPath();g.arc(-9,y,2.6,0,7);g.arc(9,y,2.6,0,7);g.fill()}g.restore();
 g.strokeStyle='#f3cf6f';g.lineWidth=6;g.stroke(P);g.lineWidth=13;for(const d of[-1,1]){g.beginPath();g.moveTo(d*318,54);g.quadraticCurveTo(d*280,92,d*228,98);g.stroke()}g.lineWidth=11;g.beginPath();g.moveTo(-60,-268);g.bezierCurveTo(-34,-232,34,-232,60,-268);g.stroke();g.restore();
 for(let i=0;i<22;i++){const z=(t*.45+hs(i))%1;A(a*Math.sin(z*3.14)*.9);g.fillStyle='#fff3c8';const x=X+(hs(i+2)-.5)*620,y=Y+(hs(i+9)-.5)*620;g.beginPath();g.moveTo(x,y-6);g.lineTo(x+1.6,y);g.lineTo(x,y+6);g.lineTo(x-1.6,y);g.fill();g.fillRect(x-5,y-.8,10,1.6)}A(1)}
function over(t){const L=T.L,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},K='ХАЛИД ИБН УӘЛИД (р.а.)';moon(t);
 M(T.kh,-104,K,GRN,win(t,.3,L[1]-.9),'Жасақ қолбасшысы',24);tag(330,1240,'МҰСЫЛМАН АТТЫЛАРЫ','Тәбуктен шыққан жасақ',win(t,L[0]+4.9,L[1]-.9));
 tag(600,390,'ДӘУМАТ ӘЛ-ЖӘНДАЛ','Қамалмен қоршалған қала',win(t,L[1]+.5,L[2]-.2));M(T.uk0,262,'ҰҚАЙДІР ИБН АБДУЛМӘЛІК',RED,win(t,L[1]+1,L[1]+4.6),'Қала билеушісі');
 M(T.kh,94,K,GRN,win(t,L[1]+1,L[4]+2.6));tag(540,1240,'«СЕН ОНЫ ЖАБАЙЫ СИЫР АУЛАП ЖҮРГЕНДЕ ТАБАСЫҢ»','Ибн Һишам',win(t,L[1]+5.6,L[2]-.2));tag(870,905,'ЖАБАЙЫ СИЫРЛАР',null,win(t,L[1]+6.4,L[2]-.2),...at(745,985));
 {const e=at(600,790);tag(e[0],e[1]+130,'ЖАБАЙЫ СИЫРЛАР','Мүйіздерін қақпаға сүйкеді',win(t,T.gate+.1,L[3]-.1),e[0],e[1]+34)}
 {const e=at(600,524);tag(e[0]-250,e[1]+130,'«МҰНДАЙДЫ КӨРІП ПЕ ЕДІҢ?»','Ұқайдірдің әйелі',win(t,L[3]+1,L[3]+3.7),e[0]-20,e[1]+10)}
 M(T.uk,-78,'ҰҚАЙДІР',RED,win(t,T.ex+1.1,L[4]+2.6),'Аңға шықты');
 M(T.kh,-104,K,GRN,win(t,L[4]+2.7,T.cap-.4));M(T.ha,96,'ХАССАН',RED,win(t,L[4]+3,T.hd+.5),'Ұқайдірдің бауыры');
 M(T.uf,-96,'ҰҚАЙДІР',RED,win(t,T.cap+.15,T.go+.1),'Тұтқынға түсті');M(T.kh,110,K,GRN,win(t,T.cap-.3,T.go+2.6));
 tag(540,390,'БІТІМ','Ұқайдір жизия төлеуге келісті',win(t,L[5]+3.6,L[6]-.1));M(T.ur,96,'ҰҚАЙДІР',RED,win(t,T.ret+.6,T.ret+3.3),'Қаласына қайтты');
 cloak(t);tag(540,410,'ЖІБЕК ШАПАН','Ұқайдірдің сыйлығы',win(t,L[6]+.6,L[6]+3.4));tag(540,410,'САҒД ИБН МҰҒАЗ (р.а.)','Ансарлардың көсемдерінің бірі',win(t,L[6]+5.8,TL.end-.2));
 tag(540,1240,'ЖӘННАТТАҒЫ ОРАМАЛДАРЫ БҰДАН ДА ӘСЕМ','Бұхари',win(t,L[6]+6.6,TL.end-.2))}
