// Табук и Даумат аль-Джандаль, 9 г. х., полная версия одним файлом (Акрам, гл. 10; Ибн Хишам; Бухари 2615–2616, 4416, 4418; Тирмизи 3701). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ДАЎМАТ АЛ-ЖАНДАЛ',year:'630-ЖЫЛ',date:'ТӘБУК ЖҮРИСИ · ҲИЖРИЙ 9',north:'up',scale:.5,glow:1,img:{reg:'region.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg'},
 cam:t=>{const L=T.L,[a,m]=CFG.sides;a.name=t<T.c2?'РУМ ӘСКЕРИ':t<L[14]-.2?'УКАЙДИР ӘСКЕРИ':'БАНУ ҲАРИС';m.text=t<T.cb?'ЖЫЙНАЛЫП АТЫР':0;m.n=t<T.c2?30000:t<L[14]-.2?420:400;
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t);return[1,mix(p[1],q[1],s),mix(p[2],q[2],s),mix(p[3],q[3],s)]},
 sides:[{name:'РУМ ӘСКЕРИ',text:'САНЫ БЕЛГИСИЗ',n:0,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:30000,loss:()=>0}],
 card:{date:'630-ЖЫЛ  |  ҲИЖРИЙ 9-ЖЫЛ',sub:'ДАНАЛЫҚ ПЕНЕН ШАҚЫРЫЎ',arSize:60,arGap:86,ar:['ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ','وَٱلْمَوْعِظَةِ ٱلْحَسَنَةِ'],
  tr:['«Рәббиңниң жолына даналық пенен','ҳәм гөззал үгит-нәсият пенен шақыр»'],ref:'«Нахл» сүреси, 125-аяттан',src:'Дәрек: Бухарий, Термизий, Ибн Ҳишам; А. И. Акрам, «Аллаҳтың қылышы»'}};
// обзорная карта: настоящие координаты (geo.py)
const PT=(a,b)=>[540+(a-39.5)*51,340+(34.9-b)*57],MD=PT(39.6,24.5),TB=PT(36.6,28.4),DM=PT(39.9,29.8),DS=PT(36.3,33.5),HM=PT(36.7,34.75),AY=PT(35.0,29.6),AZ=PT(35.6,30.3),MQ=PT(34.9,28.4),NJ=PT(44.2,17.55);
const PM=[MD,[508,880],[458,800],[418,745],TB],PR=[[430,330],HM,DS,[366,480],[356,545],[362,590]],PB=[[362,590],[356,545],[366,480],DS],PD=[TB,[430,694],[490,655],DM],PE=[DM,[490,655],[430,694],TB],PN=[MD,[600,1010],[655,1110],[715,1220],NJ],PH=[DS,[372,520],[385,640],[418,745],[458,800],[508,880],MD],
 QA=[[AY,[345,665],TB],[AZ,[362,650],TB],[MQ,[345,722],TB]];
const RP=[[-1200,1130],[60,1120],[300,1062]],C0=[545,955],ROOF=[600,524];
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
const lane=(d,o)=>{const[x,y,u,v]=at0(RP,d);return[x-v*o,y+u*o]};
const OR=Array.from({length:7},(_,i)=>i);
const field=t=>t>=T.c1&&t<T.c2||t>=T.c3&&t<T.c4,mad=t=>t>=T.ca&&t<T.cb,_du=drawUnits,US={m:[],d:[]};
drawUnits=t=>{const s=mad(t)?US.m:field(t)?US.d:0;if(!s)return;U.length=0;U.push(...s);_du(t)};
let AR,RU,DEL,KH,NJC,MNF,CAM;
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
function setup(L,E){Object.assign(T,{ca:L[1]-.25,cb:L[4]-.25,c1:sn(7,1)-.25,c2:L[8]-.25,c3:L[9]-.25,c4:L[12]-.25});
 Object.assign(T,{hide:L[9]+1.9,up:L[9]+1.4,gate:L[9]+4.6,open:L[10]+3.6,ex:L[10]+3.9,rush:L[11]+.1,ring:L[11]+2.1,cap:L[11]+3.5,fg:L[11]+3,hd:L[11]+6.1,flee:L[11]+6.7,shut:L[11]+9});
 T.cam=[[0,1.6,470,645],[T.ca-.02,1.66,470,650],[T.ca,1.12,540,905,1],[T.cb-.02,1.2,540,915],[T.cb,1.7,480,740,1],[L[5]-.2,1.7,475,710],[L[5]+1,1.75,450,600],[L[6]-.3,1.75,450,600],[L[6]+.9,2.3,400,665],[L[7]-.2,2.3,400,665],[L[7]+.9,2,470,665],[T.c1-.02,2,475,665],[T.c1,1.3,590,740,1],[T.c2-.02,1.45,595,720],[T.c2,2.1,470,665,1],[T.c3-.02,2.15,476,665],[T.c3,1.35,500,860,1],[L[9]+3.2,1.4,520,860],[L[9]+4.6,1.7,580,815],[L[11]-.2,1.7,580,815],[L[11]+.9,1.85,560,900],[L[11]+6.6,1.85,560,900],[L[11]+8,1.6,575,850],[T.c4-.02,1.6,575,850],[T.c4,2.1,470,665,1],[L[13],2.1,465,670],[L[14]-.35,1.4,640,1090],[E,1.45,650,1095],[E+7,1.45,650,1095]];
 const j=(a=6)=>(R()-.5)*a,el=(x,y,a,b)=>{const q=R()*6.28,r=Math.sqrt(R());return[x+Math.cos(q)*r*a,y+Math.sin(q)*r*b]};
 const col=(n,w,sp,k,cv=0,o=5.5)=>Array.from({length:n},(_,i)=>[i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 AR=col(64,4,.036,'m',12);RU=col(64,4,.03,'p',12);DEL=col(6,2,.05,'m',2,5);KH=col(27,3,.048,'h',27,6);NJC=col(24,3,.03,'h',24,6);MNF=col(12,3,.13,'m',0,15);CAM=Array.from({length:5},(_,i)=>['cl',i%3,i*.16,0,i]);
 // === Медина: сбор войска
 for(let i=0;i<180;i++){const c=i%20,r=i/20|0,x=250+c*31+j(5),y=640+r*27+j(4),J=R(),s=T.ca-1.6+r*.95+J*1.4,cav=r<2;US.m.push({s:cav?'h':'m',v:i%3,d:0,die:1e9,ph:R()*7,face:()=>[.05,-1],fl:c%7==3&&r%3==1?['#12a077','#1fb3b0','#7fae2c'][r%3]:0,k:[[-9,540+j(300),1130+j(60)],[s,540+j(280),1120+j(40)],[s+3.6+J,x,y]]})}
 const one=(k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:2,face:()=>[0,-1],k,...o};US.m.push(u);return u};
 T.km=one([[-9,540,1000],[T.ca+.6,540,1000],[T.ca+2.4,625,598]],{s:'h'});T.os=one([[-9,690,1140],[L[2]-.4,690,1140],[L[2]+2.4,640,960]],{});T.al=one([[-9,440,1140],[L[2]+3.8,440,1140],[L[2]+5.6,400,985]],{v:2,face:()=>[0,1]});T.kb=one([[-9,800,1140],[sn(3,1)-.4,800,1140],[sn(3,1)+1,790,1010]],{v:0,face:()=>[-1,0]});
 // === Даумат
 const D=US.d;for(let i=0;i<104;i++){const r=i/4|0,o=(i%4-1.5)*21+j(5),b=26+r*17+j(5),J=R(),sel=i<26,A=i%2,[hx,hy]=A?el(352,935,62,62):el(425,1160,92,30),a=(i+.5)/26*6.283,rx=C0[0]+Math.cos(a)*88,ry=C0[1]+Math.sin(a)*66;
  const k=[[-9,-400,1130]];k.push([T.c3-.8,...lane(1500-b,o),1],[L[9]+1,...lane(1690-b,o),1],[L[9]+2.6+J*1.1,hx,hy]);if(sel)k.push([T.rush+J*.3,hx,hy],[T.ring+J*.6,rx,ry]);
  D.push({s:'h',v:R()<.3?0:2,k,d:0,die:1e9,ph:R()*7,face:(t,x,y)=>t>T.rush&&sel?[C0[0]-x,C0[1]-y]:[1,-.4],fl:i%18==6?['#12a077','#1fb3b0','#7fae2c'][(i/18|0)%3]:0})}
 T.kh={s:'h',v:1,d:0,die:1e9,ph:2,face:t=>t>T.rush?[1,-.2]:[1,-.5],k:[[-9,-400,1130],[T.c3-.8,...lane(1510,0),1],[L[9]+1,...lane(1700,0),1],[L[9]+2.6,428,985],[T.rush,428,985],[T.ring-.2,492,968],[T.cap-.7,492,968],[T.cap-.05,530,958],[E,530,958]]};D.push(T.kh);
 T.uk0={s:'p',v:1,d:0,die:1e9,ph:1,face:()=>[-.1,1],k:[[-9,...ROOF],[T.open-.5,...ROOF],[T.open-.49,600,1700]]};T.uk={s:'q',v:1,d:0,die:1e9,ph:3,face:()=>[-1,.1],k:[[-9,600,1700],[T.ex,600,1700],[T.ex+.01,600,748],[T.ex+1.2,592,850],[L[11]+.6,566,948],[T.cap,566,948],[T.cap+.01,566,1700]]};T.uf={s:'p',v:1,d:0,die:1e9,ph:3,face:()=>[-1,.2],k:[[-9,566,1700],[T.cap,566,1700],[T.cap+.01,572,960],[E,572,960]]};
 T.ha={s:'q',v:0,d:0,die:T.hd,ph:5,face:()=>[-.4,1],fr:t=>t>T.fg,k:[[-9,600,1700],[T.ex+.35,600,1700],[T.ex+.36,600,748],[T.ex+1.6,628,870],[L[11]+.9,612,995],[E,612,995]]};D.push(T.uk0,T.uk,T.uf,T.ha);
 for(let i=0;i<2;i++)D.push({s:'h',v:i*2,d:0,die:1e9,ph:i*3,face:()=>i?[-1,-.1]:[.4,-1],fr:t=>t>T.fg&&t<T.hd,k:[[-9,600,1700],[T.fg-.5,600,1700],[T.fg-.49,i?652:590,i?1000:1030],[T.fg,i?638:600,i?998:1018],[E,i?638:600,i?998:1018]]});
 for(let i=0;i<5;i++){const J=i*.17,x=640+(i%3-1)*34,y=895-(i/3|0)*32;D.push({s:'q',v:i%3,d:0,die:1e9,ph:i,face:()=>[-.5,1],k:[[-9,600,1700],[T.ex+.6+J,600,1700],[T.ex+.61+J,600,748],[T.ex+2+J,x,y],[T.flee+J*.6,x,y],[T.flee+1.7+J*.8,600,762],[T.flee+1.8+J*.8,600,748],[T.flee+1.82+J*.8,600,1700]]})}
 for(let i=0;i<12;i++){const a=(i+.5)/14*2*Math.PI+.22,x=600+Math.cos(a)*205,y=600+Math.sin(a)*140-24;D.push({s:'p',v:i%4,d:0,die:1e9,ph:i,face:()=>[Math.cos(a),Math.sin(a)],k:[[-9,x,y]]})}
 T.ox=OR.map(i=>{const g0=[[720,960],[755,940],[685,992],[780,1000],[715,915],[665,940],[745,1025]][i],w=[[575,778],[628,774],[552,800],[655,797],[603,804],[528,826],[680,826]][i],J=i*.13;return{d:0,k:[[-9,...g0],[T.up+J,...g0],[T.gate-.5+J,...w],[T.open+J*.4,...w],[T.open+1.4+J*.5,680+(i%3)*44,905+(i/3|0)*34],[T.open+3.2+J,775+(i%3)*46,1045+(i/3|0)*34],[T.open+5+J,1130+(i%3)*40,1080+(i/3|0)*34]],i}});
}
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
function under(t){const L=T.L;if(field(t))return;A(1);ST(1,0,0,1,0,0);if(mad(t)){g.drawImage(IMG.mad,0,0);
  party(t,[[700,1130],[690,1060],[650,985]],fr(L[2]-.2,L[2]+3,t,.05,.95),CAM,win(t,L[2]-.3,L[3]-.2,.4),.62,t<L[2]+3,'g');
  {const b=t>L[3]+2;party(t,b?[[330,985],[300,1050],[330,1130]]:[[330,1130],[300,1050],[330,985]],b?fr(L[3]+2.1,L[3]+4.2,t,.45,1.3):fr(L[3]-.6,L[3]+1,t,.2,.95),MNF,win(t,L[3]-.4,L[3]+4,.4),.52,1,'n')}
  return}
 g.drawImage(IMG.reg,0,0,1080,1920);
 if(t<L[6]){const back=t>L[5]+.5;if(!back)party(t,PR,fr(-1.5,L[1]-.5,t,.3,1),RU,1,.42,t<L[1],'r');else party(t,PB,fr(L[5]+.6,L[5]+4.6,t,.3,1.05),RU.map(q=>[q[0],q[1],q[2]*1.4,q[3],q[4]]),win(t,L[5],L[6]-.4,.5),.42,1,'r')}
 if(t<T.ca){const s=fr(1.4,L[1]-.7,t,.02,1);party(t,PH,s,[['cm',1,0,0,1]],win(t,1.2,L[1],.3),.55,1,'n')}
 if(t>=T.cb&&t<L[7]+9&&t<T.c1)party(t,PM,fr(T.cb-1.4,L[5]+.4,t,.18,1.02),AR,1,.42,t<L[5]+.4,'g');
 if(t>L[6]-.4&&t<T.c1)QA.forEach((p,i)=>party(t,p,fr(L[6]+.1+i*.6,L[6]+4+i*.5,t,.2,.86),DEL,win(t,L[6]-.3+i*.6,L[7]+.6,.4),.36,t<L[6]+4+i*.5,t>L[6]+4.4?'g':'n'));
 if(t>=T.c2&&t<T.c3)party(t,PD,fr(L[8]-1.2,L[9]-.6,t,.25,.93),KH,1,.36,1,'g');
 if(t>=T.c4&&t<L[14]-.4){const mv=t<L[12]+2.8;party(t,PE,fr(T.c4-1.2,L[12]+2.8,t,.35,1),KH,1,.36,mv,'g')}
 if(t>L[14]-.9){party(t,PN,fr(L[14]-.9,L[14]+5,t,.2,.96),NJC,cl((t-L[14]+.9)/.4),.5,t<L[14]+5,'g');halo(...NJ,60,'61,255,192',.55*cl((t-sn(14,1))/1))}
}
function oryx(o,t){const p=pos(o,t),mv=Math.hypot(p[2],p[3])>6,at=t>T.gate-.2&&t<T.open,dir=mv?(p[2]<0?-1:1):(o.i%2?-1:1),z=.92,rub=at&&o.i<5?Math.sin(t*5+o.i)*2.2:0,st=mv?Math.sin(t*(p[2]>60||p[3]>60?17:9)+o.i)*3:0;
 ST(z*dir,0,0,z,p[0]+rub,p[1]);g.lineCap='round';g.fillStyle='rgba(16,8,2,.5)';g.beginPath();g.ellipse(4,3,17,5,0,0,7);g.fill();
 for(const[x,s]of[[-9,1],[-6,-1],[6,1],[9,-1]]){seg(g,x,-7,x+s*st,2,2.1,'#4b3626')}
 let G=g.createLinearGradient(0,-19,0,-4);G.addColorStop(0,'#fbf4e2');G.addColorStop(1,'#a9977a');g.fillStyle=G;g.beginPath();g.ellipse(0,-11,13,6.4,0,0,7);g.fill();
 seg(g,-12.5,-12,-15,-4,1.4,'#5a4330');const hy=at&&o.i<5?-19:-21;seg(g,10,-13,15.5,hy,5,'#efe5cd');g.fillStyle='#f3ead4';g.beginPath();g.ellipse(18,hy+1,5,3,.45,0,7);g.fill();g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(21.4,hy+2.8,2,1.6,0,0,7);g.fill();
 for(const q of[0,2.4]){g.strokeStyle='#241a12';g.lineWidth=1.3;g.beginPath();g.moveTo(15.5+q,hy-2);g.quadraticCurveTo(12+q,hy-11,7+q,hy-19);g.stroke()}g.lineCap='butt';ST(1,0,0,1,0,0)}
function fx(t){const L=T.L;if(mad(t)){dust(t,40,250,860,900,240,.16*win(t,T.ca,L[3],.6));if(t>sn(3,2)+2){const p=pos(T.kb,t);halo(p[0],p[1]-8,46,'255,236,170',.45*cl((t-sn(3,2)-2)/.6))}
  const h=win(t,T.ca,L[3],.8);A(1);const G=g.createRadialGradient(840,430,60,840,430,900);G.addColorStop(0,`rgba(255,196,90,${.34*h})`);G.addColorStop(1,'rgba(255,160,60,0)');g.fillStyle=G;g.fillRect(-60,-60,1300,2000);fade(t);return}
 if(!field(t)){fade(t);return}
 const n=t>=T.c3?.5:0;dust(t,30,0,460,1090,100,.24*win(t,T.c3,L[9]+3,.6));for(const o of [...T.ox].sort((a,b)=>pos(a,t)[1]-pos(b,t)[1]))oryx(o,t);
 const op=ss(T.open,T.open+.5,t)*(1-ss(T.shut,T.shut+.4,t));if(op>0){A(op);const G=g.createRadialGradient(600,738,2,600,738,46);G.addColorStop(0,'rgba(255,190,90,.75)');G.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=G;g.fillRect(554,692,92,92);g.fillStyle='#1a0e06';g.fillRect(591,726,18,15);g.beginPath();g.arc(600,727,9,Math.PI,0);g.fill();A(1)}
 dust(t,16,540,650,850,130,.22*win(t,T.ex+.4,L[11]+1,.5));dust(t,30,400,680,960,130,.26*win(t,T.rush+.3,T.ring+1.2,.5));
 if(t>T.fg&&t<T.hd)sparks(t,9,i=>[616+(hs(i)-.5)*34,985+(hs(i+3)-.5)*26]);if(t>T.cap-.15&&t<T.cap+.7)sparks(t,10,i=>[556+(hs(i)-.5)*28,945+(hs(i+3)-.5)*22]);
 if(n>0){A(1);g.fillStyle=`rgba(8,14,46,${n*.9})`;g.fillRect(-200,-200,1500,2300);g.globalCompositeOperation='lighter';A(n);let G=g.createRadialGradient(590,900,20,590,900,380);G.addColorStop(0,'rgba(120,150,215,.42)');G.addColorStop(1,'rgba(120,150,215,0)');g.fillStyle=G;g.fillRect(200,520,780,780);
  for(const[x,y,r]of[[600,560,26],[574,570,18],[626,570,18],[470,600,14],[520,668,14],[690,655,14],[735,570,14],[655,510,13],[545,505,13],[455,560,12]]){const q=r*(1+.12*Math.sin(t*9+x));G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,'rgba(255,176,70,.95)');G.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}
  g.globalCompositeOperation='source-over';A(1)}fade(t)}
const night=t=>t>=T.c3&&t<T.c4?.5*Math.min(cl((t-T.c3)/.3),cl((T.c4-t)/.3)):0;
function fade(t){for(const s of[T.ca,T.cb,T.c1,T.c2,T.c3,T.c4]){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}
// луна (в координатах экрана)
function moon(t){const a=night(t)/.5;if(a<=0)return;const x=955,y=400;A(a);let G=g.createRadialGradient(x,y,20,x,y,120);G.addColorStop(0,'rgba(214,226,255,.5)');G.addColorStop(1,'rgba(214,226,255,0)');g.fillStyle=G;g.fillRect(x-120,y-120,240,240);G=g.createRadialGradient(x-12,y-12,4,x,y,38);G.addColorStop(0,'#fffef2');G.addColorStop(1,'#c9d2e4');g.fillStyle=G;g.beginPath();g.arc(x,y,36,0,7);g.fill();g.fillStyle='rgba(140,152,180,.42)';for(const[u,v,r]of[[-10,-6,8],[9,5,6],[-3,14,5],[14,-12,4]]){g.beginPath();g.arc(x+u,y+v,r,0,7);g.fill()}A(1)}
function sun(t){const a=win(t,T.ca+.2,T.L[3]-.2,.5);if(a<=0)return;const x=955,y=405;A(a);let G=g.createRadialGradient(x,y,10,x,y,130);G.addColorStop(0,'rgba(255,226,140,.8)');G.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=G;g.fillRect(x-130,y-130,260,260);g.strokeStyle='rgba(255,228,150,.8)';g.lineWidth=4;for(let i=0;i<12;i++){const b=i*.5236+t*.12,r=52+4*Math.sin(t*3+i);g.beginPath();g.moveTo(x+Math.cos(b)*r,y+Math.sin(b)*r);g.lineTo(x+Math.cos(b)*(r+18),y+Math.sin(b)*(r+18));g.stroke()}g.fillStyle='#ffeeb0';g.beginPath();g.arc(x,y,38,0,7);g.fill();A(1)}
// шёлковая накидка с золотым шитьём
function cloak(t){const a=win(t,T.L[13]+.1,T.L[14]-.1,.6);if(a<=0)return;A(a*.8);g.fillStyle='#07060a';g.fillRect(0,256,W,1160);A(a);const X=540,Y=800+Math.sin(t*1.1)*5;let G=g.createRadialGradient(X,Y,60,X,Y,470);G.addColorStop(0,'rgba(255,205,110,.36)');G.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=G;g.fillRect(40,320,1000,960);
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
function over(t){const L=T.L,E=TL.end,m=win,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al,ln=1)=>{const e=at(...p);ln?tag(e[0]+dx,e[1]+dy,a,b,al,...e):tag(e[0]+dx,e[1]+dy,a,b,al)},LD=(P,s,dy,a,al,b,o=.015)=>{if(al<=0)return;const p=along(P,Math.min(s,1)-o),e=at(p[0],p[1]-5);mark2(e[0],e[1],dy,a,GRN,al,b,22)},K='ХАЛИД ИБН ЎӘЛИД (р.а.)';moon(t);sun(t);
 if(t<T.ca){const e=T.ca-.35;G(HM,230,10,'ИРАКЛИЙ','Рум императоры, Ҳомс қаласы',m(t,.3,e));G(DS,-190,0,'ДАМАСК',null,m(t,.3,e));G(MD,190,-20,'МӘДИЙНА',null,m(t,.3,e));{const p=along(PR,fr(-1.5,L[1]-.5,t,.3,1)-.1);G([p[0],p[1]],260,40,'РУМ ӘСКЕРИ','Шамда жыйналып атыр',m(t,3.6,e))}{const p=along(PH,fr(1.4,L[1]-.7,t,.02,1));G([p[0],p[1]-8],-190,30,'ХАБАРШЫ',null,m(t,1.6,e))}}
 else if(t<T.cb){tag(540,1330,'МӘДИЙНА',null,m(t,T.ca+.2,L[2]-.2));tag(300,372,'ҚАТТЫ ЫССЫ','Қурма писетуғын ўақыт',m(t,L[1]+.3,sn(1,1)-.1));tag(216,372,'ЖҮРИСКЕ ТАЯРЛЫҚ','Узақ жол, аўыр сынақ',m(t,sn(1,1)+.1,L[2]-.2));M(T.km,-70,K,GRN,m(t,L[1]+2.6,T.cb-.3),null,22);
  M(T.os,118,'УСМАН ИБН АФФАН (р.а.)',GRN,m(t,L[2]+.2,sn(2,1)+.3),'1000 динар алып келди · Термизий',24);M(T.al,110,'ӘЛИЙ ИБН ӘБИЎ ТАЛИБ (р.а.)',GRN,m(t,sn(2,1)+.1,L[3]-.1),'Мәдийнадағы орынбасар · Бухарий',24);
  G([315,1060],40,150,'МУНАФЫҚЛАР','Халықты тоқтатпақшы болды',m(t,L[3]+.1,sn(3,1)+.2));tag(690,1030,'ШЫН МУСЫЛМАНЛАР ДА ҚАЛДЫ',null,m(t,sn(3,1)+.1,sn(3,2)-.1));M(T.kb,110,'КАЪБ ИБН МАЛИК (р.а.)',GRN,m(t,sn(3,2)-.1,T.cb-.3),t<sn(3,2)+3.5?'Жүристен қалып қойды':'Тәўбеси қабыл болды · Бухарий',24)}
 else if(t<T.c1){const e=T.c1-.35,s=fr(T.cb-1.4,L[5]+.4,t,.18,1.02);G(MD,190,-20,'МӘДИЙНА',null,m(t,T.cb+.2,L[5]+.3));G(TB,t<L[6]?-190:0,t<L[6]?0:120,'ТАБУК',null,m(t,T.cb+.3,e));LD(PM,s,t<L[5]?100:120,K,m(t,T.cb+.4,L[5]+4.2));tag(760,430,'≈30 000 ЖАЎЫНГЕР','Бир дерек бойынша',m(t,sn(4,1)+.1,L[5]-.2));
  G(DS,-190,-10,'ДАМАСК',null,m(t,L[5]+.8,L[6]-.1));{const p=along(PB,fr(L[5]+.6,L[5]+4.6,t,.3,1.05)-.12);G([p[0],p[1]],260,20,'РУМ ӘСКЕРИ ШЕГИНДИ',null,m(t,L[5]+1.2,sn(5,1)+.1))}tag(760,520,'УРЫС БОЛҒАН ЖОҚ',null,m(t,sn(5,1)+.1,L[6]-.1));
  const q=L[7]+.5;G(AY,-120,-70,'АЙЛА',null,m(t,L[6]+.2,q));G(AZ,190,-60,'ЖАРБА, АЗРУҲ',null,m(t,L[6]+.7,q));G(MQ,-120,100,'МАҚНА',null,m(t,L[6]+1.4,q));tag(760,430,'КЕЛИСИМ','Жизя төлеўге разы болды',m(t,L[6]+4,q));G(DM,60,-100,'ДАЎМАТ АЛ-ЖАНДАЛ',null,m(t,L[7]+.4,e))}
 else if(t<T.c2){tag(600,372,'ДАЎМАТ АЛ-ЖАНДАЛ','Қорған менен қоршалған қала',m(t,T.c1+.2,T.c2-.3));M(T.uk0,300,'УКАЙДИР ИБН АБДУЛМАЛИК',RED,m(t,T.c1+1.6,T.c2-.3),'Кинда қәўиминен, қала ҳүкимдары',24)}
 else if(t<T.c3){const e=T.c3-.35;G(TB,-215,120,'ТАБУК',null,m(t,T.c2+.2,e));G(DM,60,-100,'ДАЎМАТ АЛ-ЖАНДАЛ',null,m(t,T.c2+.2,e));LD(PD,fr(L[8]-1.2,L[9]-.6,t,.25,.93),105,K,m(t,T.c2+.4,e),'Топар сәркардасы');tag(540,1240,'«СЕН ОНЫ ЖАБАЙЫ СЫЙЫР АЎЛАП ЖҮРГЕНИНДЕ ТАБАСАҢ»','Ибн Ҳишам',m(t,L[8]+5.6,e))}
 else if(t<T.c4){M(T.kh,100,K,GRN,m(t,T.c3+.6,L[10]+.1),'Жасырынып күтти',24);{const e=at(600,790);tag(e[0],e[1]+130,'ЖАБАЙЫ СЫЙЫРЛАР','Шақларын дәрўазаға сүйкеди',m(t,T.gate+.1,L[10]-.1),e[0],e[1]+34)}
  {const e=at(600,524);tag(e[0]-250,e[1]+130,'«БУНДАЙДЫ КӨРИП ПЕ ЕДИҢ?»','Укайдирдиң ҳаялы',m(t,L[10]+.8,T.open-.1),e[0]-20,e[1]+10)}M(T.kh,110,K,GRN,m(t,L[10]+.2,T.cap-.05),null,22);M(T.uk,-78,'УКАЙДИР',RED,m(t,T.ex+.9,T.cap-.3),'Аңға шықты');M(T.ha,96,'ҲАССАН',RED,m(t,T.ex+2,L[11]-.1),'Укайдирдиң туўысқаны');
  M(T.kh,-150,K,GRN,m(t,T.cap+.15,T.hd+.6)+m(t,T.flee+1.9,T.c4-.3),null,24);M(T.uf,130,'УКАЙДИР',RED,m(t,T.cap+.15,T.cap+1.5),'Аттан түсти, тутқынға алынды');M(T.ha,96,'ҲАССАН',RED,m(t,L[11]+4.9,T.hd+.7),'Қарсыласып, өлтирилди');G([600,745],250,-60,'ДӘРЎАЗА ЖАБЫЛДЫ',null,m(t,T.shut-.25,T.c4-.25));M(T.uf,110,'УКАЙДИР',RED,m(t,T.hd+1,T.c4-.3),'Тутқында')}
 else if(t<L[13]-.3){const e=L[13]-.5;G(TB,-60,120,'ТАБУК',null,m(t,T.c4+.2,e));G(DM,60,-100,'ДАЎМАТ АЛ-ЖАНДАЛ',null,m(t,T.c4+.2,e));LD(PE,fr(T.c4-1.2,L[12]+2.8,t,.35,1),-110,K,m(t,T.c4+.4,e),'Укайдирди алып келди');tag(700,1090,'УКАЙДИР ӨЛТИРИЛМЕДИ',null,m(t,sn(12,1)+1.4,sn(12,2)-.1));tag(700,1090,'КЕЛИСИМ','Төлем берип, жизяға разы болды',m(t,sn(12,2)+.1,e))}
 else if(t>L[14]-.3){G(MD,-170,0,'МӘДИЙНА',null,m(t,L[14]+.1,E-.2));G(NJ,170,95,'НАЖРАН',t<sn(14,1)?'Бану Ҳарис қәўими · 631-жыл':'Урыссыз мусылман болды',m(t,L[14]+.4,E-.2));LD(PN,fr(L[14]-.9,L[14]+5,t,.2,.96),t<L[14]+3?100:-1,K,m(t,L[14]+.5,L[14]+3),'Исламға шақырыўға атланды');tag(270,1130,'ХАЛИД ИБН ЎӘЛИД (р.а.)','Пайғамбарымыз ﷺ тири ўақтындағы соңғы тапсырмасы',m(t,L[14]+3.6,E-.2))}
 cloak(t);tag(540,410,'ЖИПЕК ШАПАН','Укайдирдиң саўғасы',m(t,L[13]+.6,sn(13,1)));tag(540,410,'САЪД ИБН МУАЗ (р.а.)','Ансарлардың басшыларының бири',m(t,sn(13,1)+2.6,L[14]-.3));tag(540,1240,'ЖӘННЕТТЕГИ ОРАМАЛЛАРЫ БУННАН ДА ЖАҚСЫ','Бухарий',m(t,sn(13,1)+3.4,L[14]-.3))}
