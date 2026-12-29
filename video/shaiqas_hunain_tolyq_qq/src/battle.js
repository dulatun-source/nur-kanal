// Хунайн, 8 г. х., полная версия одним файлом (Акрам, гл. 8 и карта 6; Бухари 4315–4323; Муслим 1775; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ҲУНАЙН УРЫСЫ',year:'630-ЖЫЛ',date:'ШАЎЎАЛ · ҲИЖРИЙ 8',north:'up',scale:.5,glow:1,img:{reg:'region.jpg'},
 cam:t=>{const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],s=a===b||b[4]?0:ss(a[0],b[0],t);return[1,mix(a[1],b[1],s),mix(a[2],b[2],s),mix(a[3],b[3],s)]},
 sides:[{name:'ҲАЎАЗИН ҲӘМ САҚИФ',n:12000,loss:t=>70*ss(T.hit,T.L[14]+3,t)},{name:'МУСЫЛМАНЛАР',n:12000,loss:t=>4*ss(T.hit,T.L[14]+2,t)}],
 card:{date:'630-ЖЫЛ  |  ҲИЖРИЙ 8-ЖЫЛ',sub:'КӨПЛИККЕ ЕМЕС, АЛЛАҲҒА СҮЙЕН',arSize:58,arGap:84,ar:['ثُمَّ أَنزَلَ ٱللَّهُ سَكِينَتَهُۥ','عَلَىٰ رَسُولِهِۦ وَعَلَى ٱلْمُؤْمِنِينَ'],
  tr:['«Соңынан Аллаҳ Расулына ҳәм','мөминлерге Өз тынышлығын','түсирди…»'],ref:'«Тәўбе» сүреси, 26-аяттан',src:'Дәрек: Бухарий, Муслим, Ибн Ҳишам; А. И. Акрам, «Аллаҳтың қылышы»'}};
const PM=[[-500,1270],[-60,1270],[220,1240],[430,1200],[570,1090],[610,940],[590,780],[560,620],[600,480],[740,390],[960,385],[1300,300]],PE=[[1000,388],[740,390],[600,480],[560,620],[590,780],[610,940],[570,1090]];
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
function dOf(p,y){let lo=0,hi=1100;for(let i=0;i<24;i++){const m=(lo+hi)/2;at0(p,m)[1]<y?lo=m:hi=m}return lo}
// движение по дороге: st=[[t, где голова]..], back — отставание, o — вбок; можно и назад
function road(p,st,back,o){const k=[];st.forEach(([t,d],i)=>{const n=i?Math.max(1,Math.ceil(Math.abs(d-st[i-1][1])/38)):1;for(let j=1;j<=n;j++){const q=j/n,D=(i?mix(st[i-1][1],d,q):d)-back,[x,y,u,v]=at0(p,D);k.push([i?mix(st[i-1][0],t,q):t,x-v*o,y+u*o,1])}});return k}
const cx=y=>{let i=5;const V=[[220,1240],[430,1200],[570,1090],[610,940],[590,780],[560,620],[600,480]];for(i=0;i<V.length-2&&y<V[i+1][1];i++);const[a,b]=V[i],[c,e]=V[i+1];return mix(a,c,(y-b)/(e-b))},hw=y=>y<700?mix(42,70,cl((y-620)/80)):mix(70,78,cl((y-700)/420));
const EXIT=[1190,330],R0=i=>hs(i)-.5,J0=i=>hs(i+5)*.6,clr=y=>cx(y);
// обзорная карта: дороги
const RH=[[1190,335],[1040,370],[900,425],[760,500]],RS=[[905,1110],[900,980],[892,820],[850,650],[760,520]],RM=[[170,1170],[330,1090],[480,990],[590,850],[640,720]],R2=[[60,1230],[110,1200],[170,1170],[330,1090],[480,990],[590,850]];
const field=t=>t>=T.c1&&t<T.c2||t>=T.c3,_du=drawUnits;drawUnits=t=>{if(field(t))_du(t)};
let HW,SQ,MU,NEW,FAM,SHP;
function setup(L,E){Object.assign(T,{c1:L[1]-.25,c2:L[2]-.25,c3:L[3]-.25,ml1:L[1]+4.4,
 n0:L[4]-.8,mv:L[4]+.3,hid:L[4]+4.9,go:L[4]+5,in:L[5]+4.3,shot:L[5]+4.5,dawn:L[5]+4.8,fall:L[6]+1.9,fl:L[6]+2.7,fl2:L[6]+6.6,adv:L[7]+.6,
 ch0:L[8]+.1,d0:L[8]+3.9,d1:L[8]+4.8,d2:L[8]+6.7,call:L[9]+4.6,back:L[9]+7.2,hun:L[10]+.5,form:L[10]+2.6,hit:L[10]+3.9,push:L[10]+6.6,
 wd:L[11]+.5,brk:L[11]+4.9,ride:L[12]+.7,ch:L[12]+4.6,ps:L[12]+7.2,aw:L[13]+1.5,af:L[13]+3.4,ab:L[13]+6.4,ex:L[13]+7.6});
 T.cam=[[0,1,540,828],[T.c1-.02,1.04,555,822],[T.c1,1.75,765,520,1],[T.c2-.02,1.75,771,500],[T.c2,1,540,828,1],[T.c3-.02,1.05,530,840],
  [T.c3,1.55,350,1090,1],[L[4]-.6,1.55,360,1080],[L[4]+1.2,1,540,828],[T.go+.4,1,540,828],[L[5]+2.4,1.75,590,880],[L[6]+3,1.75,590,900],[L[6]+5,1.6,540,1010],[L[7]+.6,1.75,590,1010],[L[9]+2.6,1.75,590,1010],[L[9]+4.6,1.5,540,1010],[L[10]+.6,1.7,590,960],[L[10]+6,1.7,590,900],[L[11]+2,1.6,600,730],[L[12]-.2,1.6,600,720],[L[12]+1.3,1.7,590,930],[T.ch,1.7,590,900],[T.ps-.4,1.6,640,640],[L[13]+1,1.75,770,490],[L[14]+3.6,1.75,770,490],[L[14]+6.4,1.1,560,772],[E,1.12,565,772]];
 const j=(a=6)=>(R()-.5)*a;
 const col=(n,w,cv,sp)=>{const o=[];for(let i=0;i<n;i++)o.push([i<cv?'h':'m',i%3,(i/w|0)*sp+R()*.003,((i%w)-(w-1)/2)*9+(R()-.5)*3,R()*7]);return o},fam=(n,w,sp)=>{const o=[];for(let i=0;i<n;i++)o.push([i%5==4?'cl':'p',i%4,(i/w|0)*sp+R()*.004,((i%w)-(w-1)/2)*10+(R()-.5)*3,R()*7]);return o};
 HW=fam(70,5,.027);SQ=fam(56,4,.021);MU=col(110,6,24,.019);NEW=col(36,4,0,.02);
 FAM=[];for(let i=0;i<14;i++)FAM.push({v:i%3,x:868+R()*130,y:338+R()*88,t0:L[1]-1+i*.32,ph:R()*7,fl:R()<.5});SHP=[];for(let i=0;i<46;i++)SHP.push([905+j(150),452+j(34)-(i%2)*8,L[1]+.2+R()*3,R()*7,i%5]);
 T.D=[{x:640,y:1030,my:1100,py:950,t0:T.d0,t1:T.d1,t2:T.d2,t3:T.d2+1.7,nm:'ӘЛИЙ ИБН ӘБИЎ ТАЛИБ (р.а.)',sm:'Бир ансар менен бирге',np:'ДУШПАН БАЙРАҚШЫСЫ',sp:'Ҳаўазин жаўынгери'}];
 const bas=()=>{for(;;){const x=610+R()*250,y=330+R()*125;if(((x-740)/150)**2+((y-392)/62)**2<1)return[x,y]}},camp=()=>{for(;;){const x=20+R()*400,y=1160+R()*170;if(((x-215)/195)**2+((y-1245)/78)**2<1)return[x,y]}};
 // мусульмане: конница Халида впереди, пехота за ней
 const n=330,h=28;for(let i=0;i<n+h;i++){const cav=i<h,w=cav?5:10,q=(cav?i:i-h)%w,r=(cav?i:i-h)/w|0,back=(cav?r*19:118+r*13)+j(4),o=(q-(w-1)/2)*(cav?19:12)+j(4),J=R(),kh=i==2;
  let[x,y]=camp();if(cav){x=482-r*19+j(4);y=1150+q*20+j(4)}else x=mix(20,375,(x-20)/400);
  let bx,by;if(J<.4)[bx,by]=camp();else{bx=300+R()*225;by=1155+R()*85}
  const[ax,ay]=bas(),s0=T.fl+J*.9+Math.min(1.1,back/420),dE=1470-back,z0=at0(PM,dE),aw=back<330;
  const k=[[-9,x-430,y],[T.c3-.6+J*.4,x-430,y],[T.c3+2+J*.9,x,y],...road(PM,[[T.go+J*.35,760],[T.in,1470]],back,o),[s0-.02,z0[0]-z0[3]*o,z0[1]+z0[2]*o]];
  if(dE>1130)k.push(...road(PM,[[s0,dE],[s0+1.4,1110]],0,o*1.1));k.push([Math.max(s0+2.2,T.fl2-.4+J*1.2),bx,by]);
  if(cav)k.push([T.form,bx,by],...road(PM,[[T.form+2,1080],[T.ride+.5,1080],[T.ch-.6,1235],[T.ch,1260],[T.ps-.8,1640],[T.ps,1660],[T.aw+.9,1960]],back*.8-10,o));
  else{const e=!cav&&back<215,tb=e?T.back-.1:T.back+J*.9;k.push([tb,bx,by],...road(PM,e?[[T.hun+1.2,1262],[T.form,1275],[T.hit,1330],[T.push,1452],[T.wd+1.6,1530],[T.brk,1570],[T.brk+1.2,1640],[T.ps-1.2,1650]]:[[T.form+.2,1262],[T.hit,1330],[T.push,1452],[T.wd+1.6,1530],[T.brk,1570],[T.brk+1.2,1640],[T.ps-1.2,1650]],back*.8,o*.92));
   if(aw)k.push(...road(PM,[[T.ps-1.1,1650],[T.aw,1930]],back*.8,o*.92),[T.aw+.8+J*.6,ax,ay]);else k.push(...road(PM,[[T.ps-1.1,1650],[T.aw+1,1740]],back*.8,o*.92))}
  k.push([E+7,...k[k.length-1].slice(1)]);
  const u={s:cav?'h':'m',v:kh?1:R()<.1?3:R()*3|0,k,d:0,die:kh?T.fall:!cav&&(i==h+12||i==h+36)?T.hit+.8+J:!cav&&i==h+25?T.aw+1.4+J*.5:1e9,ph:R()*7,face:(t,a,b)=>t<T.go?[1,R0(i)]:t>T.fl2&&t<T.back?[.6,-1]:t>T.aw?[1,R0(i)]:[.1,-1],fr:t=>back<190&&(t>T.hit&&t<T.brk+.6||t>T.shot+.5&&t<T.fl||aw&&t>T.aw+.4&&t<T.ab),fl:(cav?i==8:r%4==2&&q==4)?['#12a077','#1fb3b0','#7fae2c','#2f9e5a'][r%4==2&&!cav?(r/4|0)%4:0]:0};
  if(cav&&i==6)T.zb=u;if(kh){T.kh=u;u.k=[...k.filter(z=>z[0]<T.shot),[T.shot+1.2,...pos(u,T.shot+1).slice(0,2)],[T.fall-.9,...pos(u,T.shot+1).slice(0,2)],[T.fall-.02,556,985],[E,556,985]]}U.push(u)}
 // Халид снова в седле
 T.kh2={s:'h',v:1,d:0,die:1e9,ph:2,face:()=>[.3,-1],k:[[-9,556,1700],[T.ride-.7,556,1700],[T.ride-.68,556,985],[T.ch-.7,556,985],...road(PM,[[T.ch,1290],[T.ps-.8,1670],[T.ps,1690],[T.aw+.9,1965]],0,0),[E+7,...at0(PM,1965).slice(0,2)]]};U.push(T.kh2);
 // Абу Амир и Абу Муса
 for(const[nm,o,dy]of[['aa',-16,-8],['am',14,26]]){const u=T[nm]={s:'m',v:nm=='aa'?2:0,d:0,die:nm=='aa'?T.af:1e9,ph:R()*7,face:()=>[1,.1],fr:t=>t>T.aw+.4&&t<T.ab,k:[[-9,560,1700],[T.ps-.6,560,1700],[T.ps-.58,...at0(PM,1690).slice(0,2)],...road(PM,[[T.ps-.5,1690],[T.aw,1915]],0,o),[T.aw+.7,770,400+dy],[T.ab,775,400+dy],[T.ex+.6,850,398+dy],[E+7,850,398+dy]]};U.push(u)}
 // те, кто остался стоять
 for(let i=0;i<9;i++){const x=628+(i%3)*17+j(5),y=1082+(i/3|0)*16+j(5);const u={s:'m',v:i%4,k:[[-9,x,1700],[T.go,x,1700],[T.go+.02,300,1235],...road(PM,[[T.go+.1,860],[T.in+.2,1110]],0,30),[T.fl,x,y],[T.push,x,y],[T.wd+2+J0(i),x-24,y-110],[E+7,x-24,y-110]],d:0,die:1e9,ph:R()*7,face:()=>[-.3,-1]};if(i==4)T.abb=u;if(i==1)T.st=u;U.push(u)}
 // хавазин (впереди) и сакиф (за ними)
 for(let i=0;i<340;i++){const[x,y]=bas(),J=R(),dep=i<250,side=i%2?1:-1,hy=dep?650+R()*300:560+R()*85,hx=dep?cx(hy)+side*(hw(hy)+4+R()*46):cx(hy)+j(62),front=dep&&i%5<3,ayy=front?838+R()*132:hy,axx=front?cx(ayy)+(R()-.5)*2*(hw(ayy)-10):hx,ps=dOf(PE,hy);
  const k=[[-9,x,y],[T.mv+J*.7,x,y],...road(PE,[[T.mv+.9+J*.6,260+J*60],[T.hid-.7,ps]],0,(hx-cx(hy))*-.35),[T.hid+J*.3,hx,hy]];
  if(front)k.push([T.adv-.6+J*.8,hx,hy],[T.adv+1.4+J*.6,axx,ayy],[T.hit,axx,ayy],[T.push,axx,ayy-100]);else k.push([T.wd-.6,hx,hy]);
  const gate=()=>{const y1=478+R()*92;return[y1,cx(y1)+j(76)]},[gy,gx]=gate();
  if(front){const z=T.wd+J*1.1,p0=dOf(PE,ayy-100);k.push([z,axx,ayy-100],...road(PE,[[z+.1,p0],[z+1.9,dOf(PE,gy)]],0,(gx-cx(gy))*-1),[z+2.1,gx,gy],[T.ps-1+J*.5,gx,gy]);}
  else{const y1=655+R()*95,x1=cx(y1)+(R()-.5)*2*(hw(y1)-8);k.push([T.wd+1+J*.5,x1,y1],[T.brk+J*.7,x1,y1-6],...road(PE,[[T.brk+.1+J*.7,dOf(PE,y1)],[T.brk+2.4+J*.6,330-J*120]],0,j(46)))}
  k.push([T.aw-.6+J*.7,x,y],[T.ab+J*.9,x,y],[T.ab+2+J*1.3,EXIT[0],EXIT[1]+j(60)]);
  U.push({s:'p',v:R()*4|0,k,d:0,die:front&&i%13==0?T.hit+.3+R()*2.4:!front&&i%17==5?T.wd+2+R()*3:i%23==7?T.aw+1+R()*4:1e9,ph:R()*7,face:(t,a,b)=>t<T.mv?[-1,R0(i)]:t<T.adv&&dep?[-side,.3]:t>T.aw-.6?[-1,.1]:[0,1],fr:t=>dep&&t>T.shot&&t<T.fl2-.6||front&&t>T.hit-.1&&t<T.push+.3||!front&&t>T.wd+1.6&&t<T.brk+.3||t>T.aw+.4&&t<T.ab&&x<800,fl:i%31==4?(front?'#b5101a':'#8f5a12'):0})}
 T.ml={s:'q',v:1,d:0,die:1e9,ph:1,face:()=>[-.2,1],k:[[-9,760,398],[T.mv+.4,760,398],...road(PE,[[T.mv+.6,250],[T.hid-.3,520]],0,0),[T.wd,...at0(PE,520).slice(0,2)],...road(PE,[[T.wd+.2,520],[T.wd+2,400],[T.ps-.8,400],[T.aw-.4,200]],0,0),[T.ab+.2,820,392],[T.ab+1.5,850,390],[T.ab+2.7,985,386],[T.ab+3.6,...EXIT],[E+7,...EXIT]]};U.push(T.ml);
 T.dr={s:'p',v:3,d:0,die:T.aw+3.6,ph:3,face:()=>[-1,.2],k:[[-9,840,430],[E+7,840,430]]};U.push(T.dr);
}
const night=t=>t<T.c3?0:.6*ss(T.n0,T.n0+1.1,t)*(1-ss(T.dawn-1,T.dawn+1.6,t));
const spr=(im,x,y,z,rot=0,al=1)=>{if(al<=0)return;A(al);const c=Math.cos(rot)*Math.abs(z),s=Math.sin(rot)*Math.abs(z),f=z<0?-1:1;ST(c*f,s*f,-s,c,x,y);g.drawImage(im,-32,-52,64,64);ST(1,0,0,1,0,0);A(1)};
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
let RED2;const redCamel=f=>{RED2=RED2||[0,1,2,3].map(i=>{const a=CML.m[1][i],c=document.createElement('canvas');c.width=a.width;c.height=a.height;const x=c.getContext('2d');x.drawImage(a,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(178,38,18,.42)';x.fillRect(0,0,c.width,c.height);return c});return outl(RED2[f],'#ffb09a')};
function under(t){const L=T.L;
 if(!field(t)){A(1);ST(1,0,0,1,0,0);g.drawImage(IMG.reg,0,0);
  if(t<T.c1){party(t,RH,mix(.3,1.05,ss(L[0]-.4,L[0]+4.6,t)),HW,1,.56,t<L[0]+4.6,'r');party(t,RS,mix(.25,1,ss(L[0]-.2,L[0]+5,t)),SQ,1,.56,t<L[0]+5,'r')}
  else{party(t,R2,mix(.02,.6,ss(L[2]+2.3,L[2]+7.6,t)),NEW,win(t,L[2]+2.2,T.c3+1,.4),.54,1,'g');party(t,RM,mix(.24,.98,ss(L[2]-.4,L[2]+9.6,t)),MU,1,.56,1,'g')}return}
 // семьи и стада хавазинитов в Автасе
 if(t<T.c2||t>T.mv+1){for(const f of FAM){const s=t<T.c2?ss(f.t0,f.t0+2.4,t):1,x=mix(1130,f.x,s),mv=s<1&&s>0;const im=CML.l[f.v][mv?Math.floor(t*5+f.ph)&3:1];spr(im,x,f.y,(mv||f.fl)?-.62:.62)}
  for(const[x,y,t0,ph,c]of SHP){const s=t<T.c2?ss(t0,t0+3,t):1,X=mix(x+260,x,s)+Math.sin(t*.7+ph)*2,Y=y+Math.cos(t*.6+ph);A(1);g.fillStyle='rgba(12,7,2,.4)';g.beginPath();g.ellipse(X+2,Y+3,6,2.4,0,0,7);g.fill();g.fillStyle=c?'#e9dfca':'#5a4634';g.beginPath();g.ellipse(X,Y,5.4,3.5,0,0,7);g.fill();g.fillStyle='#3a2c20';g.beginPath();g.arc(X-5.4,Y-1.2,1.9,0,7);g.fill()}}
}
function fx(t){const L=T.L,n=night(t);if(!field(t)){fade(t);return}
 dust(t,20,860,1050,390,90,.2*win(t,T.c1,L[1]+5,.6));dust(t,26,20,420,1235,120,.2*win(t,T.c3,L[3]+3,.6));dust(t,28,520,680,1000,260,.2*win(t,T.go+1,T.in+.4,.6));
 {const from=s=>i=>{const y=mix(660,940,hs(i+4));return[cx(y)+s*(hw(y)+8+hs(i)*34),y]},to=i=>{const y=mix(740,1000,hs(i+6));return[cx(y)+(hs(i)-.5)*70,y]};volley(t,T.shot,T.fl2-1.4,20,from(1),to,'#ff6a50');volley(t,T.shot,T.fl2-1.4,20,from(-1),to,'#ff6a50')}
 dust(t,40,510,690,930,320,.3*win(t,T.shot+.8,T.fl2+1,.6));dust(t,26,260,600,1150,120,.24*win(t,T.fl+.6,L[7]+2,.6));
 if(t>T.fall&&t<T.ride-.6){const q=cl((t-T.fall)/.35)*1.45;halo(556,990,34,'61,255,192',.5);A(1);ST(Math.cos(q)*.62,Math.sin(q)*.5,-Math.sin(q)*.62,Math.cos(q)*.62,553,992);g.drawImage(outl(SPR.m[1][1][0],'#d2fff0'),-32,-52,64,64);ST(1,0,0,1,0,0)}
 // знаменосец на рыжем верблюде гонится за бегущими
 if(t>T.ch0&&t<T.d1+.2){const al=cl((t-T.ch0)/.4)*cl((T.d1+.2-t)/.4),s=ss(T.ch0-.6,T.d0+.3,t),y=mix(850,985,s),x=cx(y)-26+Math.sin(t*1.3)*16;
  for(let i=0;i<5;i++){const yy=y+82+i*23+(1-s)*10,xx=cx(Math.min(yy,1080))-40+i*17-Math.max(0,yy-1040)*.5;spr(outl(SPR.m[i%3][1][Math.floor(t*8+i)&3],'#d2fff0'),xx,yy,.6,0,al*cl((T.d0-t)/.4))}
  const f=s<1?Math.floor(t*6)&3:1;halo(x,y-10,46,'255,90,70',.4*al);spr(redCamel(f),x,y,.95,0,al);A(al);g.strokeStyle='#2a1a10';g.lineWidth=2.6;g.beginPath();g.moveTo(x+4,y-14);g.lineTo(x+10,y-72);g.stroke();g.fillStyle='#0c0c0e';g.strokeStyle='#cfc6b4';g.lineWidth=1;g.beginPath();g.moveTo(x+10,y-72);g.quadraticCurveTo(x+24,y-78+Math.sin(t*6)*3,x+38,y-70);g.lineTo(x+37,y-50);g.quadraticCurveTo(x+22,y-58+Math.sin(t*6)*3,x+8,y-52);g.closePath();g.fill();g.stroke();A(1)}
 duels(t,T.D);
 // голос аль-Аббаса
 {const a=win(t,T.call,T.back+1.6,.4);if(a>0){const p=pos(T.abb,t);for(let i=0;i<5;i++){const q=((t-T.call)/2.1+i/5)%1;if((t-T.call)/2.1<i/5&&t<T.call+2.1)continue;A(a*(1-q)*.8);g.strokeStyle='#7dffd6';g.lineWidth=3.2*(1-q)+.8;g.beginPath();g.ellipse(p[0],p[1]-6,24+q*330,(24+q*330)*.72,0,0,7);g.stroke()}A(1)}}
 dust(t,34,500,700,1080,170,.22*win(t,T.back+.4,T.hit,.6));
 {const y=mix(935,820,ss(T.hit,T.push,t));if(t>T.hit-.1&&t<T.wd+.3)sparks(t,30,i=>{const v=y+(hs(i+3)-.5)*26;return[cx(v)+(hs(i)-.5)*140,v]});dust(t,30,530,670,y,80,.28*win(t,T.hit-.4,T.wd+.4,.5))}
 if(t>T.wd+1.7&&t<T.brk+.4)sparks(t,28,i=>{const v=752+(hs(i+3)-.5)*26;return[cx(v)+(hs(i)-.5)*130,v]});dust(t,30,520,670,740,90,.28*win(t,T.wd+1.5,T.brk+.8,.5));
 dust(t,34,540,650,560,200,.26*win(t,T.ch+.8,T.ps+.8,.6));if(t>T.ps-1.6&&t<T.ps-.3)sparks(t,18,i=>[mix(550,660,hs(i)),mix(560,600,hs(i+3))]);
 dust(t,34,640,900,395,110,.26*win(t,T.aw-.4,T.ab+1.4,.6));if(t>T.aw+.4&&t<T.ab)sparks(t,24,i=>[mix(660,850,hs(i)),mix(350,440,hs(i+3))]);
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.95})`;g.fillRect(-40,-200,W+80,2400)}
 fade(t)}
function fade(t){for(const s of[T.c1,T.c2,T.c3]){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-40,-200,W+80,2400);A(1)}}}
function over(t){const L=T.L,E=TL.end,m=win,M=(x,y,...r)=>{const[a,b]=at(x,y);mark2(a,b,...r)},Q=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t);M(q[0],q[1],dy,s,c,a,b,sz)},G=(x,y,a,b,al,px,py)=>{const p=at(x,y),q=px!=null?at(px,py):[];tag(p[0],p[1],a,b,al,...q)},KH='ХАЛИД ИБН ЎӘЛИД (р.а.)';
 if(t<T.c1){const e=T.c1-.35;G(170,1070,'МЕККЕ',null,m(t,.2,e));G(905,1265,'ТАИФ','Сақиф қәўиминиң қаласы',m(t,.2,e));G(560,1120,'ҲУНАЙН АЛАБЫ',null,m(t,.4,e),540,930);
  G(600,390,'ҲАЎАЗИН',null,m(t,L[0]+1.5,L[0]+4.6),880,425);G(700,800,'САҚИФ',null,m(t,L[0]+2.2,L[0]+4.6),872,740);
  G(330,420,'МАЛИК ИБН АЎФ','Отыз жасар сәркарда',m(t,L[0]+4.8,e),745,492);G(420,560,'АЎТАС','Жыйналған әскер: ≈12 000',m(t,L[0]+4.9,e),700,520)}
 else if(t<T.c2){const e=T.c2-.35;tag(790,1150,'ШАҢАРАҚЛАР ҲӘМ МАЛ ЛАГЕРДЕ','Малик: «Ҳәр ким өз шаңарағын қорғап урысады»',m(t,L[1]+.8,L[1]+4.3));
  Q(T.dr,88,'ДУРАЙД ИБН АС-СИММА',RED,m(t,L[1]+4.6,e),'Көзи көрмейтуғын тәжирийбели жаўынгер',22);tag(540,440,'«ОЛАРДЫ ҚӘЎИПСИЗ ЖЕРГЕ ҚАЙТАР»','Дурайдтың мәсләҳәти',m(t,L[1]+6,L[1]+8.9));Q(T.ml,-96,'МАЛИК ИБН АЎФ',RED,m(t,L[1]+.5,e),t>L[1]+9.4?'Мәсләҳәтти тыңламады':'Ҳаўазин сәркардасы',22)}
 else if(t<T.c3){const e=T.c3-.35,s=mix(.24,.98,ss(L[2]-.4,L[2]+9.6,t)),p=along(RM,s-.02);G(170,1070,'МЕККЕ',null,m(t,L[2]+.1,e));G(790,430,'АЎТАС','Душпан лагери',m(t,L[2]+.3,e));G(870,1260,'ТАИФ',null,m(t,L[2]+.1,e));
  M(p[0],p[1]-8,-110,KH,GRN,m(t,L[2]+.4,e),'Алдыңғы топардың басшысы',22);tag(790,1010,'ЕКИ МЫҢ МЕККЕЛИ ҚОСЫЛДЫ','Барлығы ≈12 000',m(t,L[2]+3,L[2]+5.7));tag(790,1010,'САФЎАН ИБН УМАЙЯ','Жүз саўыт берди, кейин мусылман болды',m(t,L[2]+5.9,e))}
 else{
  tag(620,470,'«АЗЛЫҒЫМЫЗДАН ЖЕҢИЛМЕЙМИЗ»','Көпликке исениў сынаққа айланды',m(t,L[3]+1.1,L[3]+4));Q(T.kh,-100,KH,GRN,m(t,L[3]+4.1,L[4]-.7),'Бану Сулайм · 700 жаўынгер');G(150,1075,'МУСЫЛМАН ӘСКЕРИ','≈12 000',m(t,L[3]+.6,L[4]+.8));
  {const p=pos(T.ml,t);G(300,400,'МАЛИК ИБН АЎФ','Әскерин түнде көширди',m(t,L[4]+.1,T.go-.1),p[0],p[1]-8)}
  {const a=m(t,T.hid-1.5,L[5]+4.2),e=at(420,810),f=at(790,810);tag(e[0]-60,e[1]-40,'ҚАҚПАН',null,a,...at(485,800));tag(f[0]+40,f[1]-40,'ҚАҚПАН',null,a,...at(690,800))}
  Q(T.kh,118,KH,GRN,m(t,L[5]+2.2,T.fall),t>T.shot?'Оқ астында қалды':'Тар жерге биринши кирди');M(556,985,110,KH,GRN,m(t,T.fall+.05,L[7]-.3),'Аўыр жараланды');
  // стойкие
  Q(T.st,96,'ӘБИЎ БӘКИР · УМАР · ӘЛИЙ · АББАС (р.а.)',GRN,m(t,L[7]+3.3,L[8]+.1),'Шегинбеген саҳабалардың базылары');tag(270,470,'ҚӘЎИП ЎАҚТЫНДА ТУРАҚЛЫЛЫҚ',null,m(t,L[7]+.8,L[7]+3.2));
  tag(280,560,'ҚЫЗЫЛ ТҮЙЕЛИ БАЙРАҚШЫ','Қолында қара байрақ',m(t,T.ch0+.4,T.d0+.2),...at(cx(930)-30,mix(850,985,ss(T.ch0-.6,T.d0+.3,t))-16));duelNames(t,T.D);
  Q(T.abb,104,'АББАС (р.а.)',GRN,m(t,L[9]+2.4,T.back+.3),'Пайғамбарымыздың ﷺ әкесиниң туўысқаны');tag(215,540,'«ЛӘББАЙК!»','Саҳабалардың жуўабы · Муслим',m(t,T.back+.4,L[10]+.2));
  // контратака
  tag(225,560,'ДӘСЛЕПКИ ЖҮЗ АДАМ',null,m(t,L[10]+.5,L[10]+3));tag(225,560,'ЖАППАЙ ҚАРСЫ ҲҮЖИМ',null,m(t,L[10]+3.2,L[10]+6.4));{const a=m(t,T.hit-.5,T.push+.3),q=ss(T.hit-.5,T.push,t),p=[[610,1000],[606,900],[596,800]].map(v=>at(...v));route(p,q,a*.85,undefined,20)}
  if(t>T.back)M(556,985,110,KH,GRN,m(t,L[10]+.2,L[11]+.3),'Жарадар болып атыр',20);
  // отход Малика
  {const p=pos(T.ml,t),q=at(p[0],p[1]-8);tag(240,470,'МАЛИК ИБН АЎФ','Ҳаўазинди өткелге алып кетти',m(t,L[11]+.4,L[11]+4.3),q[0],Math.max(345,q[1]))}tag(840,860,'САҚИФ','Артта қалып урысты',m(t,L[11]+2.4,T.brk+1),...at(645,720));
  // Халид и Зубайр
  Q(T.kh2,110,KH,GRN,m(t,T.ride-.4,T.ps+.4),t<T.ch?'Бану Сулаймды қайта жыйнады':'Қайтадан урыста');Q(T.zb,-96,'ЗУБАЙР ИБН АЛ-АЎЎАМ (р.а.)',GRN,m(t,L[12]+4.9,T.ps+.6),'Атлы әскердиң басшысы',20);{const a=at(600,520);tag(a[0]+300,a[1]+70,'ТАР ӨТКЕЛ',null,m(t,L[12]+5.2,T.ps+.6),...a)}
  // Автас
  Q(T.aa,-104,'ӘБИЎ АМИР АЛ-АШЪАРИЙ (р.а.)',GRN,m(t,L[13]+.4,T.af),'Аўтасқа жиберилген топардың басшысы',20);tag(250,900,'ӘБИЎ АМИР ШЕЙИТ БОЛДЫ','Бухарий',m(t,T.af+.1,L[13]+5));Q(T.am,112,'ӘБИЎ МУСА АЛ-АШЪАРИЙ (р.а.)',GRN,m(t,L[13]+5,L[13]+7.7),'Басшылықты қолына алды',20);
  Q(T.kh2,150,KH,GRN,m(t,L[13]+7.9,L[14]+4.4),'Аўтасқа келип қосылды',20);
  Q(T.ml,-100,'МАЛИК ИБН АЎФ',RED,m(t,L[13]+8,L[13]+9.9),'Таифқа қашты, кейин мусылман болды',20);
  tag(700,1010,'ТӨРТ МУСЫЛМАН ШЕЙИТ БОЛДЫ','Душпаннан жетписке жақын адам өлди',m(t,L[14]+.2,L[14]+4.4));tag(780,1130,'АЛТЫ МЫҢ ТУТҚЫН АЗАТ ЕТИЛДИ','Ҳаўазин мусылман болып келгеннен кейин',m(t,L[14]+4.5,L[14]+7.4));
  tag(540,1275,'«КӨПЛИГИҢИЗ СИЗЛЕРГЕ ПАЙДА БЕРМЕДИ»','«Тәўбе» сүреси, 25-аяттан',m(t,L[14]+7.6,E-.1));Q(T.kh2,110,KH,GRN,m(t,L[14]+7,E-.2))}}
