// Хунайн, 8 г. х. (Акрам, гл. 8 и карта 6; Ибн Хишам; Бухари, Муслим). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'ХУНАЙН ШАЙҚАСЫ',year:'630 ЖЫЛ',date:'ШӘУУӘЛ · ҺИЖРИ 8',north:'up',scale:.5,
 cam:t=>{const L=T.L,q=ss(L[3]-.6,L[3]+.8,t),b=ss(L[4]+5.6,L[4]+7.2,t);return[ss(L[1]+7.2,L[1]+8.9,t)*(1-ss(L[5]+1.4,L[5]+2.8,t)),1.75,mix(590,600,q),mix(850,mix(1000,880,b),q)]},
 sides:[{name:'ҺАУАЗИН МЕН САҚИФ',n:12000,loss:t=>70*ss(T.hit,T.L[5]+7.5,t)},{name:'МҰСЫЛМАНДАР',n:12000,loss:t=>4*ss(T.hit,T.L[5]+6,t)}],
 card:{date:'630 ЖЫЛ  |  ҺИЖРИ 8 ЖЫЛ',sub:'КӨПТІККЕ ЕМЕС, АЛЛАҒА СЕН',arSize:58,arGap:84,ar:['وَيَوْمَ حُنَيْنٍ ۙ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ','فَلَمْ تُغْنِ عَنكُمْ شَيْـًٔا'],
  tr:['«…Хунайн күні көптіктерің өздеріңе','ұнаған еді, бірақ ол сендерге','ешқандай пайда бермеді…»'],ref:'«Тәубе» сүресі, 25-аяттан',src:'Дереккөз: Бұхари, Мүслим, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const PM=[[-500,1270],[-60,1270],[220,1240],[430,1200],[570,1090],[610,940],[590,780],[560,620],[600,480],[740,390],[960,385],[1300,300]],PE=[[1000,388],[740,390],[600,480],[560,620],[590,780],[610,940],[570,1090]];
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
function dOf(p,y){let lo=0,hi=1100;for(let i=0;i<24;i++){const m=(lo+hi)/2;at0(p,m)[1]<y?lo=m:hi=m}return lo}
// движение по дороге: st=[[t, где голова]..], back — отставание, o — вбок; можно и назад
function road(p,st,back,o){const k=[];st.forEach(([t,d],i)=>{const n=i?Math.max(1,Math.ceil(Math.abs(d-st[i-1][1])/38)):1;for(let j=1;j<=n;j++){const q=j/n,D=(i?mix(st[i-1][1],d,q):d)-back,[x,y,u,v]=at0(p,D);k.push([i?mix(st[i-1][0],t,q):t,x-v*o,y+u*o,1])}});return k}
const cx=y=>{let i=5;const V=[[220,1240],[430,1200],[570,1090],[610,940],[590,780],[560,620],[600,480]];for(i=0;i<V.length-2&&y<V[i+1][1];i++);const[a,b]=V[i],[c,e]=V[i+1];return mix(a,c,(y-b)/(e-b))},hw=y=>y<700?mix(42,70,cl((y-620)/80)):mix(70,78,cl((y-700)/420));
const EXIT=[1190,330],R0=i=>hs(i)-.5;
function setup(L,E){Object.assign(T,{n0:L[1]-.6,mv:L[1]+.5,hid:L[1]+5.2,dawn:L[1]+4.9,go:L[1]+4.7,in:L[2]-.35,shot:L[2]-.1,fall:L[2]+4.3,fl:L[2]+4.6,fl2:L[3]+.4,adv:L[2]+7.2,d0:L[3]+5,d1:L[3]+6.4,d2:L[3]+9,call:L[4]+.4,back:L[4]+2.9,form:L[4]+5.4,hit:L[4]+6.8,push:L[5]+.2,ride:L[5]+.5,ch:L[5]+1.6,aw:L[5]+7.6});
 const j=(a=6)=>(R()-.5)*a;
 T.D=[{x:590,y:1035,my:1120,py:950,t0:T.d0,t1:T.d1,t2:T.d2,t3:T.d2+2,nm:'ӘЛИ ИБН ӘБУ ТӘЛІП (р.а.)',sm:'Бір ансармен бірге',np:'ЖАУДЫҢ ТУ ҰСТАУШЫСЫ',sp:'Һауазин жауынгері'}];
 const bas=()=>{for(;;){const x=640+R()*380,y=330+R()*125;if(((x-800)/200)**2+((y-392)/66)**2<1)return[x,y]}},camp=()=>{for(;;){const x=20+R()*400,y=1160+R()*170;if(((x-215)/195)**2+((y-1245)/78)**2<1)return[x,y]}};
 // мусульмане: конница Халида впереди, пехота за ней
 const n=330,h=28;for(let i=0;i<n+h;i++){const cav=i<h,w=cav?5:10,q=(cav?i:i-h)%w,r=(cav?i:i-h)/w|0,back=(cav?r*19:118+r*13)+j(4),o=(q-(w-1)/2)*(cav?19:12)+j(4),[x,y]=camp(),J=R(),kh=i==2;
  let fx0,fy;if(J<.42)[fx0,fy]=camp();else{fx0=300+R()*225;fy=1155+R()*85}
  const[bx,by]=[fx0,fy],[ax,ay]=bas(),s0=T.fl+J*.9+Math.min(1.1,back/420),k=[[-9,x-430,y],[-2+J*.5,x-430,y],[L[0]+2+J*.9,x,y],...road(PM,[[T.go+J*.35,760],[T.in,1470]],back,o),[s0-.02,...at0(PM,1470-back).slice(0,2).map((v,z)=>v+(z?at0(PM,1470-back)[2]*o:-at0(PM,1470-back)[3]*o))]];
  const dE=1470-back;if(dE>1130)k.push(...road(PM,[[s0,dE],[s0+1.4,1110]],0,o*1.1));k.push([Math.max(s0+2.2,T.fl2+J*1.2),bx,by],[T.back+J*.7,bx,by],...road(PM,[[T.form,1255],[T.hit,1330],[T.push,1450],[T.ch,1530],[T.aw-1.6,1990]],back*.86,o*.92));
  if(back<330)k.push([T.aw-.2+J*.6,ax,ay]);
  const u={s:cav?'h':'m',v:kh?1:R()<.1?3:R()*3|0,k,d:0,die:kh?T.fall:(!cav&&(i==h+12||i==h+16)?T.hit+.8+J:!cav&&(i==h+25||i==h+37)?T.aw-2.2+J*.5:1e9),ph:R()*7,face:(t,a,b)=>t<T.go?[1,R0(i)]:t>T.fl2&&t<T.back?[.6,-1]:[.1,-1],fr:t=>back<150&&(t>T.hit&&t<T.ch||t>T.shot+.5&&t<T.fl||t>T.aw-.6&&t<T.aw+.9),fl:(cav?i==8:r%4==2&&q==4)?['#12a077','#1fb3b0','#7fae2c','#2f9e5a'][r%4==2&&!cav?(r/4|0)%4:0]:0};
  if(kh){T.kh=u;u.die=T.fall;u.k=[...k.filter(z=>z[0]<T.shot),[T.shot+1.2,...pos(u,T.shot+1).slice(0,2)],[T.fall-.9,...pos(u,T.shot+1).slice(0,2)],[T.fall-.02,556,985],[E,556,985]]}U.push(u)}
 // Халид снова в седле
 T.kh2={s:'h',v:1,d:0,die:1e9,ph:2,face:()=>[.3,-1],k:[[-9,556,1700],[T.ride-.7,556,1700],[T.ride-.68,556,985],[T.ride+.5,556,985],...road(PM,[[T.ch,1300],[T.aw-1.2,1960]],-20,0),[T.aw,850,440]]};U.push(T.kh2);
 // те, кто остался стоять
 for(let i=0;i<9;i++){const x=628+(i%3)*17+j(5),y=1082+(i/3|0)*16+j(5);const u={s:'m',v:i%4,k:[[-9,x,1700],[T.go,x,1700],[T.go+.02,300,1235],...road(PM,[[T.go+.1,860],[T.in+.2,1110]],0,30),[T.fl,x,y],[T.form,x,y],[T.push+J0(i),x-20,y-90],...road(PM,[[T.ch+.3,1330],[T.aw,1600]],(i/3|0)*14,(i%3-1)*14)],d:0,die:1e9,ph:R()*7,face:()=>[-.3,-1]};if(i==4)T.ab=u;if(i==1)T.st=u;U.push(u)}
 {const x=512,y=1078;U.push({s:'m',v:1,k:[[-9,x,1700],[T.d0,x,1700],[T.d0+.02,600,1100],[T.d1,x+10,1052],[T.d2+.4,x+10,1052],[T.d2+2,600,1100],[T.d2+2.02,x,1700]],d:0,die:1e9,ph:2,face:()=>[1,-.4],fr:t=>t>T.d1&&t<T.d2})}
 // хавазин и сакиф
 for(let i=0;i<340;i++){const[x,y]=bas(),J=R(),dep=i<250,side=i%2?1:-1,hy=dep?650+R()*300:560+R()*85,hx=dep?cx(hy)+side*(hw(hy)+4+R()*46):cx(hy)+j(62),front=dep&&i%5<3,ayy=front?838+R()*132:hy,axx=front?cx(ayy)+(R()-.5)*2*(hw(ayy)-10):hx,ps=dOf(PE,hy),z=T.push+.1+J*.8,by=mix(610,780,R()),bx=cx(by)+j(90);
  const k=[[-9,x+430,y-60],[L[0]+4.9+J*.8,x+430,y-60],[L[0]+7.6+J,x,y],[T.mv+J*.9,x,y],...road(PE,[[T.mv+1.2+J*.7,260+J*60],[T.hid-.7,ps]],0,(hx-cx(hy))*-.35),[T.hid+J*.3,hx,hy]];
  if(front)k.push([T.adv-.6+J*.8,hx,hy],[T.adv+1.2+J*.6,axx,ayy],[T.hit,axx,ayy],[T.push,axx,ayy-92]);else k.push([T.hit+.8,hx,hy]);
  k.push([z,front?axx:hx,front?ayy-94:hy],[z+1,bx,by]);const dB=dOf(PE,by);k.push(...road(PE,[[z+1.05,dB],[T.aw-1.9+J*.7,150-J*120]],0,j(50)),[T.aw+.4+J*1.3,EXIT[0],EXIT[1]+j(60)]);
  U.push({s:'p',v:R()*4|0,k,d:0,die:front&&i%17==0?T.hit+.3+R()*2:i%29==5?T.aw-2.4+R():1e9,ph:R()*7,face:(t,a,b)=>t<T.mv?[-1,R0(i)]:t<T.adv&&dep?[-side,.3]:[0,1],fr:t=>dep&&(t>T.shot&&t<T.fl2-.6||front&&t>T.hit-.1&&t<T.push+.3),fl:i%31==4?['#b5101a','#8a1f4a','#8f5a12'][i%3]:0})}
 T.ml={s:'q',v:1,d:0,die:1e9,ph:1,face:()=>[-.2,1],k:[[-9,1180,330],[L[0]+5,1180,330],[L[0]+7.6,760,398],[T.mv+.6,760,398],...road(PE,[[T.mv+.8,250],[T.hid-.3,520]],0,0),[T.push+.2,...at0(PE,520).slice(0,2)],...road(PE,[[T.push+.4,520],[T.aw-1.6,60]],0,0),[T.aw+.8,...EXIT]]};U.push(T.ml);
}
const J0=i=>hs(i+5)*.6,night=t=>.6*ss(T.n0,T.n0+1.1,t)*(1-ss(T.dawn,T.dawn+2.2,t));
function under(t){if(t>T.fall&&t<T.ride-.6){const q=cl((t-T.fall)/.35)*1.45;A(1);const G=g.createRadialGradient(556,990,0,556,990,30);G.addColorStop(0,'rgba(61,255,192,.4)');G.addColorStop(1,'rgba(61,255,192,0)');g.fillStyle=G;g.fillRect(526,960,60,60);ST(Math.cos(q)*.62,Math.sin(q)*.5,-Math.sin(q)*.62,Math.cos(q)*.62,553,992);g.drawImage(SPR.m[1][1][0],-32,-52,64,64);ST(1,0,0,1,0,0)}}
function fx(t){const L=T.L,n=night(t);
 dust(t,26,20,400,1245,110,.2*win(t,L[0]+.2,L[0]+4.6,.8));dust(t,18,700,980,390,80,.2*win(t,L[0]+5,L[0]+9,.8));dust(t,28,520,680,1000,260,.2*win(t,T.go+1,T.in+.4,.6));
 // стрелы с обоих склонов
 {const from=s=>i=>{const y=mix(660,940,hs(i+4));return[cx(y)+s*(hw(y)+8+hs(i)*34),y]},to=i=>{const y=mix(740,1000,hs(i+6));return[cx(y)+(hs(i)-.5)*70,y]};volley(t,T.shot,T.fl2-.2,20,from(1),to,'#ff6a50');volley(t,T.shot,T.fl2-.2,20,from(-1),to,'#ff6a50')}
 dust(t,40,510,690,930,320,.3*win(t,T.shot+.8,T.fl2+1.2,.6));dust(t,26,260,600,1150,120,.24*win(t,T.fl+.6,L[3]+2,.6));
 duels(t,T.D);
 // голос аль-Аббаса
 {const a=win(t,T.call,T.back+1.6,.4);if(a>0){const p=pos(T.ab,t);for(let i=0;i<5;i++){const q=((t-T.call)/2.1+i/5)%1;if((t-T.call)/2.1<i/5-.0&&t<T.call+2.1)continue;A(a*(1-q)*.8);g.strokeStyle='#7dffd6';g.lineWidth=3.2*(1-q)+.8;g.beginPath();g.ellipse(p[0],p[1]-6,24+q*330,(24+q*330)*.72,0,0,7);g.stroke()}A(1)}}
 dust(t,34,500,700,1080,170,.24*win(t,T.back+.4,T.hit,.6));
 {const y=mix(925,820,ss(T.hit,T.push+.4,t));if(t>T.hit-.1&&t<T.ch)sparks(t,30,i=>{const v=y+(hs(i+3)-.5)*26;return[cx(v)+(hs(i)-.5)*140,v]});dust(t,30,530,670,y,80,.28*win(t,T.hit-.4,T.ch+.4,.5))}
 dust(t,34,540,640,620,260,.24*win(t,T.ch-.6,T.aw-1,.6));dust(t,34,660,980,395,100,.24*win(t,T.aw-2.4,T.aw+1.6,.6));if(t>T.aw-2.6&&t<T.aw+.3)sparks(t,14,i=>[mix(680,900,hs(i)),mix(360,430,hs(i+3))]);
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.95})`;g.fillRect(0,-200,W,2200)}}
function over(t){const L=T.L,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)};
 tag(290,800,'ХУНАЙН АҢҒАРЫ',null,win(t,.3,L[1]-.2),556,800);tag(840,500,'АУТАС','Һауазин мен Сақиф лагері',win(t,L[0]+5.4,L[0]+7.9));
 tag(215,1110,'МҰСЫЛМАН ӘСКЕРІ','≈12 000',win(t,L[0]+1.2,T.go));
 M(T.ml,t<T.mv+1?100:-92,'МӘЛИК ИБН АУФ',RED,Math.max(win(t,L[0]+7.9,T.mv+.4),win(t,T.mv+2.2,L[1]+7.1)),'Һауазин қолбасшысы');
 {const a=win(t,T.hid-1.6,L[1]+8.4),e=at(420,810),f=at(790,810);tag(e[0]-60,e[1]-40,'ТҰЗАҚ',null,a,...at(485,800));tag(f[0]+40,f[1]-40,'ТҰЗАҚ',null,a,...at(690,800))}
 M(T.kh,118,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[1]+6.7,T.fall),'Алдыңғы топтың басшысы');{const e=at(556,985);mark2(e[0],e[1],110,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,T.fall+.05,L[3]-.1),'Ауыр жараланды')}
 // стойкие
 M(T.st,96,'ӘБУ БӘКІР · ОМАР · ӘЛИ · АББАС (р.а.)',GRN,win(t,L[3]+3.6,T.d0+1),'Шегінбеген сахабалардың бірқатары');
 duelNames(t,T.D);
 M(T.ab,104,'АББАС (р.а.)',GRN,win(t,T.call-.3,T.back+.1),'Пайғамбарымыздың ﷺ көкесі');
 tag(330,900,'«ЛӘББӘЙК!»','Сахабалардың жауабы',win(t,T.back+.15,T.hit-.4));
 {const a=win(t,T.hit-.5,T.push+.3),q=ss(T.hit-.5,T.push,t),p=[[610,990],[606,900],[596,800]].map(v=>at(...v));route(p,q,a*.85,undefined,20)}
 // погоня
 M(T.kh2,110,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,T.ride-.4,L[5]+7),'Қайтадан атқа қонды');
 tag(270,700,'ЗҮБӘЙР ИБН ӘЛ-АУУАМ (р.а.)','Атты әскердің басшысы',win(t,L[5]+2.9,L[5]+6.6));
 M(T.ml,330,'МӘЛИК ИБН АУФ',RED,win(t,L[5]+4.4,T.aw-.6),'Кейін мұсылман болды');
 tag(790,520,'ӘБУ АМИР ӘЛ-АШАРИ (р.а.)','Аутаста шаһид болды',win(t,L[5]+7,L[6]+.6));
 tag(540,800,'«КӨПТІКТЕРІҢ СЕНДЕРГЕ ПАЙДА БЕРМЕДІ»','«Тәубе» сүресі, 25-аяттан',win(t,L[6]+.8,L[6]+5.2));
 M(T.kh2,110,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[6]+5.4,TL.end-.2))}
