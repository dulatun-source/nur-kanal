// Мута, 8 г. х. (Акрам, гл. 6; Ибн Хишам; аль-Вакиди). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'МУТА ШАЙҚАСЫ',year:'629 ЖЫЛ',date:'ЖҰМАДА ӘЛ-УЛА · ҺИЖРИ 8',north:'up',scale:.5,
 cam:t=>t>T.cut&&t<T.cut2?[1,1.9,545,935]:[ss(T.L[4]-.5,T.L[4]+.9,t)*(1-ss(T.back-.4,T.back+.6,t)),1.8,745,850],
 gap:t=>[[745,ss(T.out-.6,T.out+.2,t)*(1-ss(T.back-.3,T.back+.4,t))]],
 sides:[{name:t=>t>T.out&&t<T.back?'МӘЛИК ИБН ЗАФИЛА':'ҒАССАН МЕН ВИЗАНТИЯ',n:100000,loss:()=>0},{name:t=>t>T.out&&t<T.back?'ҚҰТБА ИБН ҚАТАДА (р.а.)':'МҰСЫЛМАНДАР',n:3000,loss:t=>12*ss(T.hit,T.L[5],t)}],
 card:{date:'629 ЖЫЛ  |  ҺИЖРИ 8 ЖЫЛ',sub:'ТУДЫ ЖЕРГЕ ТҮСІРМЕГЕН ЕРЛЕР',arSize:54,arGap:80,ar:['وَلَا تَحْسَبَنَّ ٱلَّذِينَ قُتِلُوا فِى سَبِيلِ ٱللَّهِ','أَمْوَٰتًا ۚ بَلْ أَحْيَآءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ'],
  tr:['«Алла жолында өлтірілгендерді өлі деп','ойлама. Керісінше, олар тірі, Раббыларының','қасында ризықтандырылады»'],ref:'«Әли Имран» сүресі, 169-аят',src:'Дереккөз: Бұхари, Ибн Һишам, Уақиди; А. И. Акрам, «Алланың қылышы»'}};
function setup(L,E){Object.assign(T,{cut:L[0]+3.2,cut2:L[1]-.25,env:L[0]+8.4,mar:L[1]+.3,mar2:L[1]+2.6,foe:L[1]+6.6,foe2:L[1]+9.4,adv:L[1]+9.6,hit:L[2]-.1,z:L[2]+1.9,j:L[2]+8,a:L[2]+10.7,take:L[3]+2.4,push:L[3]+5,out:L[4]-.5,meet:L[4]+1.1,kill:L[4]+4.9,back:L[4]+6,ret:L[4]+5.7,ng:L[5]+.2,sw:L[5]+1.3,sw2:L[5]+4.8,dawn:L[5]+4.7,fear:L[5]+6.2,go:L[5]+8.2});
 T.D=[{x:745,y:850,my:965,py:735,t0:T.out,t1:T.meet,t2:T.kill,t3:T.back,nm:'ҚҰТБА ИБН ҚАТАДА (р.а.)',sm:'Оң қанат басшысы',np:'МӘЛИК ИБН ЗАФИЛА',sp:'Ғассан қолбасшысы'}];
 const j=(a=6)=>(R()-.5)*a,wav=u=>9*Math.sin(u*6+1)+5*Math.sin(u*17),X=(k,n)=>k; const c=T.cut;
 // противник: гассаниты и союзники
 const C=78,Q=22;for(let r=0;r<Q;r++)for(let q=0;q<C;q++){const u=q/(C-1)*2-1,v=r/(Q-1),x=520+u*408+j(),y=430+v*318+j()+wav(u),J=R(),nx=520+u*430+j(40);
  U.push({s:'p',v:R()*4|0,k:[[-9,x,y],[c,x,y],[c+.02,x,y-600],[T.foe+J*.6,x,y-600],[T.foe2+J*.8,x,y],[T.adv+.2,x,y],[T.hit+.2,x,y+118*(.55+.45*v)],[T.push+J*.5,x,y+118*(.55+.45*v)],[T.push+2.4,x,y+62],[T.out-.3,x,y+38],[T.ret+J*.6,x,y+30],[T.ret+2.6+J*.4,x,y-46],[T.fear+J*1.2,x,y-46],[T.fear+2.6+J*1.4,nx,y-140-70*(1-v)+j(30)],[L[6]+4+J*2,nx,y-150-70*(1-v)],[E-2+J*2,nx,y-420]],d:R()*.25,die:v>.93&&R()<.22?T.hit+1+R()*(T.back-T.hit):1e9,ph:R()*7,face:()=>[0,1],
   fr:t=>v>.88&&(t>T.hit&&t<T.out-1),fl:(r==2||r==11||r==19)&&q%10==(r==11?2:7)?(q>52?'#8a1f4a':q<26?'#8f5a12':'#b5101a'):0})}
 for(let i=0;i<48;i++){const s=i%2,m=i>>1,x=(s?955:62)+(m%3-1)*20+j(4),y=470+(m/3|0)*27+j(4),J=R();U.push({s:'q',v:i%4,k:[[-9,x,y],[c,x,y],[c+.02,x,y-600],[T.foe+J*.5,x,y-600],[T.foe2,x,y],[T.adv,x,y],[T.hit+.2,x,y+110],[T.push,x,y+110],[T.push+2.4,x,y+50],[T.ret,x,y+30],[T.ret+2.6,x,y-46],[T.fear+J,x,y-46],[T.fear+2.4+J,x,y-190],[E-2+J,x,y-520]],d:0,die:1e9,ph:R()*7,face:()=>[0,1]})}
 // посол и его убийцы
 const ek=[[-9,560,1700],[c,560,1700],[c+.02,560,1360],[c+3.4,545,945],[T.env,545,945]];T.ek={k:ek,d:0};U.push({s:'h',v:2,k:ek,d:0,die:T.env+.5,ph:1,face:()=>[0,-1]});
 for(let i=0;i<9;i++){const an=-2.6+i*.26,x=545+Math.cos(an)*(66+i%2*16),y=945+Math.sin(an)*(62+i%2*14);U.push({s:i%3?'p':'q',v:i%4,k:[[-9,x,-100],[c+.02,x+j(80),690+i%3*16],[c+3.2+i*.05,x,y],[T.env+.9,x,y],[T.cut2-.02,x,y-60],[T.cut2,x,-100]],d:0,die:1e9,ph:R()*7,face:(t,a,b)=>[545-a,945-b],fr:t=>t>T.env-.5&&t<T.env+.6})}
 // мусульмане: левое крыло, центр, правое крыло
 const W3=[[-1,212,17],[0,430,16],[1,645,17]];for(const[w,x0,n]of W3)for(let r=0;r<8;r++)for(let q=0;q<n;q++){const v=r/7,x=x0+q*11.6+j(5)-(w?0:-6),y=968+v*80+j(5)+7*Math.sin(x/60),J=R(),mess=R()<.42?1:0,sx=w?x-w*433:x,arc=w>0?74:-70,mx=x+j(90)*mess,my=y+j(20)+mess*(20+R()*60);
  const k=[[-9,x,y],[c,x,y],[c+.02,x,y+620],[T.mar+J*.4,x,y+430],[T.mar2+2.4+J*.6,x,y],[T.adv+.2,x,y],[T.hit+.2,x,y-52],[T.a-.3+J,x,y-52],[T.a+1+J*.5,mx,my-40],[T.take+J*.6,mx,my-40],[T.take+1.6+J*.4,x,y-40],[T.push,x,y-40],[T.push+2.2,x,y-76],[T.out-.3,x,y-34],[T.back,x,y-34],[T.ng+.8,x,y]];
  if(w)k.push([T.sw+J*.5,x,y],[(T.sw+T.sw2)/2,(x+sx)/2,y+arc],[T.sw2-.4+J*.4,sx,y]);
  const g0=T.go+(w?0:.9)+J*.6;k.push([g0,sx,y],[g0+6,540+(sx-540)*.62,y+185],[E,540+(sx-540)*.5,y+345]);
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.2,die:r<2&&R()<.09?T.hit+1+R()*(T.push-T.hit):1e9,ph:R()*7,face:()=>[0,-1],fr:t=>v<.2&&(t>T.hit&&t<T.a+.5||t>T.take+1&&t<T.out-1),fl:(r==2&&q%7==3)||(r==6&&q%8==6)?(w>0?'#1fb3b0':w<0?'#7fae2c':'#12a077'):0})}
 // Халид с конными
 for(let i=0;i<14;i++){const cc=i%7,r=i/7|0,x=472+cc*22+j(3),y=1082+r*26,f=i==3,J=R(),fx0=f?520:x,fy=f?905:y;const k=[[-9,x,y],[c,x,y],[c+.02,x,y+620],[T.mar+.3,x,y+430],[T.mar2+3,x,y],[T.hit,x,y],[T.hit+1,x,y-34],[L[3]+.3,x,y-34],[T.take,fx0,f?935:y-34],[T.push,fx0,f?930:y-34],[T.push+2.2,fx0,f?884:y-60],[T.out,fx0,f?925:y-34],[T.ng+.8,fx0,f?940:y],[T.go+1.8+J*.4,fx0,f?940:y],[T.go+7.5,520+(cc-3)*24,f?1100:1082+r*26],[E,520+(cc-3)*24,1255+r*26]];const un={s:'h',v:f?1:i%4,k,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>f&&t>T.take&&t<T.out-.8};if(f)T.kh=un;U.push(un)}
}
const night=t=>.62*ss(T.ng-.4,T.ng+.8,t)*(1-ss(T.dawn-.4,T.dawn+1.4,t));
function under(){}
const holder=t=>t<T.z+.5?[455,898]:t<T.j+.5?[520,892]:t<T.a+.6?[590,898]:null;
// знамя мусульман у того, кто его держит
function banner(x,y,t){g.save();g.translate(x,y);g.lineCap='round';g.strokeStyle='#2b1a0e';g.lineWidth=4;g.beginPath();g.moveTo(0,4);g.lineTo(0,-50);g.stroke();g.strokeStyle='#a87a35';g.lineWidth=1.6;g.stroke();const G=g.createLinearGradient(0,0,44,0);G.addColorStop(0,'#0b7a5e');G.addColorStop(.5,'#27c79f');G.addColorStop(1,'#0b7a5e');g.fillStyle=G;g.beginPath();for(let i=0;i<=8;i++)g.lineTo(i*5.2,-50+Math.sin(t*7-i*.8)*i*.5);for(let i=8;i>=0;i--)g.lineTo(i*5.2,-24+Math.sin(t*7-i*.8)*i*.5);g.fill();g.strokeStyle='rgba(255,236,190,.7)';g.lineWidth=1.4;g.stroke();g.restore()}
function fx(t){const L=T.L,n=night(t);
 dust(t,34,230,840,1130,150,.22*win(t,T.mar,T.mar2+2.6,.8));dust(t,40,100,940,560,260,.2*win(t,T.foe+.6,T.foe2+.6,.6));
 dust(t,34,210,850,890,60,.24*win(t,T.hit-.3,T.out-.6,.6));
 volley(t,T.adv,T.hit+3,12,i=>[mix(150,900,hs(i)),740],i=>[mix(230,830,hs(i)),950],'#e0523c');volley(t,T.adv,T.hit+3,9,i=>[mix(230,830,hs(i)),960],i=>[mix(150,900,hs(i)),740],'#3cc7a0');
 if(t>T.hit&&t<T.out-.8)sparks(t,30,i=>[mix(215,840,hs(i)),mix(892,868,ss(T.push,T.push+2,t))+(hs(i+3)-.5)*22]);
 // знамя
 if(t>T.mar2+2&&t<T.out-.1||t>T.back+.6){let p;if(t<T.take&&t>=T.hit-.2){const h=holder(t),q=holder(t-.5)||h;p=h?[mix(q[0],h[0],1),h[1]]:[560,912]}else if(t<T.hit){p=[455,mix(960,898,ss(T.adv,T.hit,t))]}else{const k=pos(T.kh,t);p=[k[0],k[1]-6];if(t<T.take+.8)p=[mix(560,k[0],ss(T.take,T.take+.8,t)),mix(912,k[1]-6,ss(T.take,T.take+.8,t))]}
  A(1);if(t>T.mar2+2.4||t>L[2])banner(p[0],p[1],t)}
 duels(t,T.D);
 const sy=win(t,T.sw,T.sw2,.5);dust(t,26,240,820,1075,60,.2*sy);dust(t,46,200,860,1130,90,.34*win(t,T.sw2-.6,T.go+.6,.8));dust(t,30,240,820,1180,120,.16*win(t,T.go+1,TL.end-1,.8));
 dust(t,34,120,930,520,220,.2*win(t,T.fear,T.fear+3.6,.6));
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.76})`;g.fillRect(0,-200,W,2200)}
 // переходы между сценами
 const f=Math.max(1-Math.abs(t-T.cut)/.3,1-Math.abs(t-T.cut2)/.25);if(f>0){A(cl(f*1.6));g.fillStyle='#050508';g.fillRect(0,250,W,1200);A(1)}}
function sword(x,y,b,al){A(al);g.save();g.translate(x,y);g.lineCap='butt';const s=(X,Y,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.lineTo(x2,y2);g.stroke()};s(0,22,0,34,5,'#7a5426');s(-10,21,10,21,4,'#d1a452');const m=b>0?-4:-34;s(0,20,0,m,6,'#cfd6d8');s(-1.2,20,-1.2,m,1.6,'#fff');
 if(b>0){g.save();g.translate(b*13,-6+b*9);g.rotate(b*1.1);A(al*(1-b*.45));s(0,0,0,-28,6,'#cfd6d8');g.restore();A(al)}g.restore();A(1)}
function over(t){const L=T.L,far=1-cl(CFG.cam(t)[0]*4);
 // 1. вопрос и посол
 {const a=win(t,.3,T.cut-.2);tag(520,600,'ЖАУ ӘСКЕРІ',null,a);tag(520,1120,'МҰСЫЛМАНДАР',null,a)}
 {const a=win(t,T.cut+.4,T.cut2-.2),p=at(...pos(T.ek,Math.min(t,T.env)));mark2(p[0],p[1],96,'ХАРИС ИБН ҰМАЙР (р.а.)',GRN,a,t>T.env+.5?'Шаһид болды':'Пайғамбарымыздың ﷺ елшісі');
  const e=at(525,866);mark2(e[0],e[1],-110,'ШУРАХБИЛ ИБН АМР',RED,win(t,T.cut+3,T.cut2-.2),'Ғассан әміршісі')}
 tag(112,1200,'МУТА',null,far*Math.max(win(t,T.cut+.5,L[3]),win(t,T.go,TL.end-.5)));
 // 2. стрелки и полководцы
 route([[540,1330],[540,1230],[530,1130]],ss(T.mar,T.mar2+1,t),win(t,T.mar,T.mar2+1.4),undefined,20);
 {const a=win(t,L[1]+2.9,T.adv+.1);mark2(585,1000,240,'АБДУЛЛА ИБН РАУАХА (р.а.)',GRN,Math.min(a,cl((t-L[1]-5.9)/.35)),'3-қолбасшы',20);mark2(520,1000,164,'ЖАҒФАР ИБН ӘБУ ТӘЛІП (р.а.)',GRN,Math.min(a,cl((t-L[1]-4.3)/.35)),'2-қолбасшы',20);mark2(455,1000,88,'ЗӘЙД ИБН ХАРИСА (р.а.)',GRN,a,'1-қолбасшы',20)}
 {const a=win(t,T.foe,T.adv+.2);for(const x of[230,520,810])fat(line(x,330,x,430,Math.max(.2,ss(T.foe,T.foe2,t))),a*(1-ss(T.foe2-.3,T.foe2+.2,t)),20,'#e8674f')}
 mark2(520,640,-110,'МӘЛИК ИБН ЗАФИЛА',RED,win(t,T.foe2+.2,T.hit+1.6),'Ғассан әскерінің қолбасшысы');
 // 3. знамя
 {const f=(x,y,s,a,b,d)=>mark2(x,y,120,s,t>d?'#cfd6d0':GRN,win(t,a,b),t>d?'Шаһид болды':'Туды ұстап тұр');f(455,905,'ЗӘЙД ИБН ХАРИСА (р.а.)',T.hit+.1,L[2]+3,T.z-.7);
  mark2(520,900,120,'ЖАҒФАР ИБН ӘБУ ТӘЛІП (р.а.)',t>L[2]+7.3?'#cfd6d0':GRN,win(t,L[2]+3.05,L[2]+8.9),t>L[2]+7.3?'Шаһид болды':t>L[2]+4.2?'Екі қолынан айырылды':'Туды алды');
  f(590,905,'АБДУЛЛА ИБН РАУАХА (р.а.)',L[2]+8.95,L[3]+.2,L[2]+10.4)}
 // 4. Халид
 mark2(565,918,96,'САБИТ ИБН АРҚАМ (р.а.)',GRN,win(t,L[3]+.3,T.take+.1),'Туды Халидке ұсынды');
 {const p=pos(T.kh,t),a=far*Math.max(win(t,T.take+.15,T.out),win(t,T.back+.5,T.go+2.4),win(t,L[6]+3.6,TL.end-.3));mark2(p[0],p[1],t>L[6]?-112:t>T.sw-.6&&t<T.sw2+.3?-130:t<T.out?104:112,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,a,t>L[6]?'Алланың қылыштарының бірі':t>L[5]?'Жаңа шеп құрды':'Жаңа қолбасшы',24);}
 {const a=win(t,T.push,T.push+2.6);for(const x of[300,520,740])fat(line(x,905,x,835,Math.max(.2,ss(T.push,T.push+2,t))),a*.9*(x==520?0:1),15)}
 {const a=win(t,L[3]+7.7,L[4]-.3);if(a>0){A(a);g.fillStyle='rgba(8,8,10,.93)';g.fillRect(300,1150,440,148);A(1);for(let i=0;i<9;i++)sword(340+i*45,1192,cl((t-L[3]-8.3-i*.2)/.25),a);A(a);txt('ТОҒЫЗ ҚЫЛЫШ СЫНДЫ',520,1262,23,'#fff','center');txt('Бұхари',520,1287,17,'#d8d8d8','center','normal');A(1)}}
 // 5. поединок
 duelNames(t,T.D);tag(540,390,'ҚОЛБАСШЫМЕН ЖЕКПЕ-ЖЕК',null,win(t,T.out+.3,T.back-.4));
 {const a=win(t,T.back+.5,L[5]+.3);for(const x of[260,520,780])fat(line(x,700,x,570,Math.max(.2,ss(T.back,T.back+1.3,t))),a*.95,20)}
 // 6. крылья меняются местами
 {const a=win(t,T.sw-.3,T.sw2+.2),q=ss(T.sw,T.sw2-.4,t);route([[735,1070],[520,1150],[305,1070]],q,a,'#7fd8d4',15);route([[305,950],[520,905],[735,950]],q,a,'#b9dc6a',15);
  tag(mix(735,305,q),1195,'ОҢ ҚАНАТ',null,a);tag(mix(305,735,q),905,'СОЛ ҚАНАТ',null,a)}
 mark2(520,500,-90,'«КӨМЕК КЕЛДІ!»',RED,win(t,L[5]+5.7,T.go+.4),'Жау осылай ойлады');
 route([[790,1090],[790,1180],[770,1270]],ss(T.go+.3,T.go+2.4,t),win(t,T.go+.2,L[6]+1.4),undefined,18);route([[250,1090],[250,1180],[280,1270]],ss(T.go+.3,T.go+2.4,t),win(t,T.go+.2,L[6]+1.4),undefined,18);
 // 7. шахиды
 tag(520,850,'ЗӘЙД · ЖАҒФАР · АБДУЛЛА (р.а.)','Мута шаһидтері',win(t,L[6]+.2,L[6]+8.2))}
