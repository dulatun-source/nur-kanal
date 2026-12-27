// Ров (Хандак), 5 г. х. (Акрам, гл. 4; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'ХАНДАҚ ШАЙҚАСЫ',year:'627 ЖЫЛ',date:'ШӘУУӘЛ · ҺИЖРИ 5',north:'up',scale:.52,img:{ditch:'terrain2.jpg'},
 cam:t=>[ss(T.L[3]+.1,T.L[3]+1.5,t)*(1-ss(T.back-.5,T.back+.5,t)),1.8,490,890],
 gap:t=>[[490,ss(T.out-.8,T.out,t)*(1-ss(T.back-.3,T.back+.4,t))]],
 sides:[{name:t=>t>T.out-.4&&t<T.back?'АМР ИБН АБДУ УӘДД':'ОДАҚТАСТАР',n:10000,loss:t=>3*ss(T.kill,T.L[5],t)},{name:t=>t>T.out-.4&&t<T.back?'ӘЛИ (р.а.)':'МҰСЫЛМАНДАР',n:3000,loss:t=>6*ss(T.L[2]+3,T.L[5],t)}],
 card:{date:'627 ЖЫЛ  |  ҺИЖРИ 5 ЖЫЛ',sub:'КЕҢЕС, ЕҢБЕК ЖӘНЕ САБЫР',arSize:47,arGap:74,ar:['يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا ٱذْكُرُوا نِعْمَةَ ٱللَّهِ عَلَيْكُمْ','إِذْ جَآءَتْكُمْ جُنُودٌ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَّمْ تَرَوْهَا'],
  tr:['«Әй, иман келтіргендер! Алланың сендерге берген','нығметін еске алыңдар: сендерге әскерлер келгенде,','Біз оларға дауыл және сендер көрмеген','әскерлер жібердік»'],ref:'«Ахзаб» сүресі, 9-аят',src:'Дереккөз: Бұхари, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const TY=x=>800+16*Math.sin(x/90);let TENT=[];
function setup(L,E){Object.assign(T,{dig0:L[1]+3.6,dig1:L[1]+10.9,adv:L[2]+.1,siege:L[2]+3.2,jump:L[3]+1.9,over:L[3]+4,out:L[3]+6.1,meet:L[3]+7.8,kill:L[3]+12,back:L[3]+13.7,ch:L[4]+.5,cross:L[4]+2.3,rep:L[4]+4.3,storm:L[5]+.5,fly:L[5]+2.5,go:L[5]+4.7});
 T.D=[{x:490,y:918,my:985,py:856,t0:T.out,t1:T.meet,t2:T.kill,t3:T.back,nm:'ӘЛИ (р.а.)',sm:'Әбу Тәліп ұлы',np:'АМР ИБН АБДУ УӘДД',sp:'Құрайыштың атақты батыры'}];
 const j=(a=6)=>(R()-.5)*a,wav=u=>7*Math.sin(u*7+1)+5*Math.sin(u*17);
 // союзники: курайшиты слева, гатафан и другие справа
 for(let b=0;b<2;b++){const C=b?25:27,x0=b?808:260,wx=b?145:150;for(let r=0;r<18;r++)for(let q=0;q<C;q++){const u=q/(C-1)*2-1,v=r/17,x=x0+u*wx+j(),jj=R(),y=556+v*176+j()+wav(u),
  k=[[-9,b?1230+u*150:325+u*70,b?430+v*150:v*170+20],[L[0]+7.4+jj,x,(b?450:405)+v*150+j()],[T.adv+jj*.4,x,(b?450:405)+v*150],[T.siege+jj*.5,x,y],[T.go+jj*1.6+(1-v)*.6,x,y],[T.go+4+jj*2,b?x+60+j(60):330+u*90+j(30),b?455+v*110:320+v*70],[T.go+7+jj*2,b?1240+j(80):325+u*60,b?430+v*110:80+v*60]];
  U.push({s:'p',v:R()*4|0,k,d:R()*.3,die:1e9,ph:R()*7,face:()=>[0,1],fl:(r==1||r==8||r==15)&&q%8==(r==8?1:5)?(b?'#8a1f4a':'#b5101a'):0})}}
 // конница: Икрима (470) и Халид (602)
 for(let s=0;s<2;s++)for(let i=0;i<32;i++){const c=i%4,r=i/4|0,gx=s?602:470,x=gx+(c-1.5)*20+j(4),y=722-r*24+j(4),six=!s&&i<6,o=R()*.4,
  k=[[-9,325+(c-1.5)*20,140-r*20],[L[0]+7.6+o,x-10,545-r*20],[T.adv,x-10,545-r*20],[T.siege,x,y]];
  let lift;
  if(six){const tx=490+[-62,-22,18,58,-44,36][i],ty=i==5||i==4?838:846,t0=T.jump+i*.16;k.push([t0,x,y],[t0+.9,tx,752,1],[t0+1.5,tx,ty,1],[T.kill+.7+i*.08,tx,ty],[T.kill+1.3+i*.08,tx,752,1],[T.back+.8,x,y]);lift=t=>{const p=pos(U6[i],t)[1];return p>760&&p<836?22*Math.sin((p-760)/76*3.14):0}}
  if(s){const t0=T.ch+r*.07+o*.4;if(i<12){const tx=560+(i%6)*17,ty=i<6?874:850;k.push([t0,x,y],[t0+.9,tx+4,752,1],[t0+1.6,tx,ty,1],[T.rep+o,tx,ty],[T.rep+.9+o,tx,752,1],[T.rep+2.2,x,y]);lift=t=>{const p=pos(U6['k'+i],t)[1];return p>760&&p<836?22*Math.sin((p-760)/76*3.14):0}}else k.push([t0,x,y],[t0+1,x,y+44],[T.rep+.6,x,y+44],[T.rep+2.2,x,y])}
  const w=s?[L[6]+7.4+o,600+(c-1.5)*20,470-r*16]:[T.go+3+o,470+(c-1.5)*20,470-r*16];k.push([T.go+1+o,x,y],[T.go+3,s?600+(c-1.5)*20:x,s?560-r*20:y-120],...(s?[[L[6]+6.6+o,600+(c-1.5)*20,560-r*20],[L[6]+9.6+o,340+(c-1.5)*18,400-r*14],[L[6]+12+o,325+(c-1.5)*18,140]]:[[T.go+6+o,325+(c-1.5)*18,120]]));
  const un={s:'q',v:i%4,k,d:0,die:1e9,ph:R()*7,lift,face:t=>s&&t>L[6]?[0,-1]:[0,1],fr:t=>s&&i<12&&t>T.cross-.4&&t<T.rep+.4};if(lift)U6[s?'k'+i:i]=un;if(s&&i==2)T.kh=un;U.push(un)}
 // мусульмане: сначала копают ров, потом строй перед горой Салъ
 const MC=50,MR=7;for(let r=0;r<MR;r++)for(let q=0;q<MC;q++){const u=q/(MC-1)*2-1,v=r/(MR-1),x=570+u*278+j(),y=966+v*72+j()+wav(u)*.7,jj=R(),wing=q<7,
   dx=wing?170+j(70)+(R()<.5?-34:34)*.6:mix(258,975,(q-7+R())/43),dy=wing?mix(850,1165,R()):TY(dx)+(R()<.62?1:-1)*(16+R()*24)+4;
  const k=[[-9,x,y],[L[1]+.9+jj*.8,x,y],[L[1]+3.4+jj*.6,dx,dy],[T.dig1+jj*.5,dx,dy],[L[2]+2.4+jj,x,y]];
  if(r<2&&x>520&&x<720)k.push([T.cross-.9+jj*.4,x,y],[T.cross+.2+jj*.3,mix(x,605,.35),912+r*13],[T.rep+1.5,mix(x,605,.35),912+r*13],[T.rep+3.2,x,y]);
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.25,die:1e9,ph:R()*7,face:(t,x,y)=>t>T.dig0-2&&t<T.dig1+1?[0,y>TY(x)?-1:1]:[0,-1],fr:t=>t>T.dig0-.4&&t<T.dig1||r<2&&x>520&&x<720&&t>T.cross&&t<T.rep+.6,fl:(r==1&&q%9==4)||(r==5&&q%9==0)?'#12a077':0})}
 for(let i=0;i<34;i++){const x=290+i*20+j(8);if(Math.abs(x-490)<92||Math.abs(x-603)<44)continue;const y=TY(x)+45+j(5);U.push({s:'m',v:i%3,k:[[-9,mix(300,840,i/33),990],[L[1]+.9,mix(300,840,i/33),990],[L[1]+3.4,x,y],[E,x,y]],d:R()*.3,die:i==9?T.L[2]+6.4:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>t>T.siege&&t<L[2]+7.4||t>T.ch&&t<T.rep+1})}
 TENT=[];for(let i=0;i<26;i++){const b=i>12,n=i%13;TENT.push([(b?690:140)+n%7*40+(n>6?20:0)+j(8),452+(n/7|0)*42+j(8),i])}
}
const U6={},night=t=>{const L=T.L;return Math.max(.5*win(t,L[2]+7.2,L[3]+.5,1),.62*ss(L[5]+.1,L[5]+1.4,t)*(1-ss(L[6]+.2,L[6]+2.4,t)))};
function under(t){const L=T.L,p=ss(T.dig0,T.dig1,t);
 if(p>0){g.save();g.beginPath();if(p>=1)g.rect(0,700,W,560);else{for(let i=0;i<10;i++){const x0=230+i*78;const q=cl(p*1.1+hs(i)*.12*p);g.moveTo(x0+39+64*q,806);g.ellipse(x0+39,806,64*q,52*Math.min(1,q*1.5),0,0,7)}for(let i=0;i<5;i++){const y0=850+i*68;g.moveTo(170+60*p,y0+35);g.ellipse(170,y0+35,60*Math.min(1,p*1.3),58*p,0,0,7)}}g.clip();g.drawImage(IMG.ditch,0,0);g.restore();ST(1,0,0,1,0,0)}
 if(t>L[2]+1.6&&t<L[6]+1)for(const[x,y,i]of TENT){const q=cl((t-T.fly-hs(i)*1.7)/1.3);if(q>=1)continue;A(cl((t-L[2]-1.8-hs(i))/.5)*(1-q*q)*.97);g.save();g.translate(x+q*q*460,y-Math.sin(q*3.1)*70+q*40);g.rotate(q*4*(hs(i+3)<.5?1:.6));g.scale(1-q*.3,1-q*.3);
  if(!q){g.fillStyle='rgba(20,10,2,.4)';g.beginPath();g.ellipse(7,5,20,7,0,0,7);g.fill()}g.fillStyle=['#6e2a20','#7d5a35','#54382a'][i%3];g.beginPath();g.moveTo(-18,4);g.lineTo(0,-19);g.lineTo(18,4);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.moveTo(0,-19);g.lineTo(18,4);g.lineTo(4,4);g.fill();g.restore()}A(1)}
function fx(t){const L=T.L,n=night(t);
 if(t>T.dig0&&t<T.dig1){dust(t,30,250,980,806,40,.2);for(let i=0;i<26;i++){const id=Math.floor(t*1.6+hs(i))*17+i,q=(t*1.6+hs(i))%1,x=mix(250,975,hs(id)),y=TY(x);A((1-q)*.9);g.fillStyle='#8a6236';for(let k=0;k<4;k++)g.fillRect(x+(hs(id+k)-.5)*26*q*2,y-Math.sin(q*3)*(16+hs(id+k)*14)+q*18,3,3)}A(1)}
 dust(t,30,120,940,700,120,.18*win(t,T.adv,T.siege+.6,.6));dust(t,18,430,550,820,50,.3*win(t,T.jump+.6,T.over+.4,.4));dust(t,24,540,670,840,80,.3*win(t,T.ch+.4,T.rep+2,.5));
 const bow=(a,b,n)=>{volley(t,a,b,n,i=>[mix(300,950,hs(i)),845],i=>[mix(150,940,hs(i)),700+hs(i+2)*50],'#3cc7a0');volley(t,a,b,n,i=>[mix(150,940,hs(i)),725],i=>[mix(300,950,hs(i)),850+hs(i+2)*30],'#e0523c')};
 bow(T.siege+.2,L[2]+7.4,15);bow(T.ch,T.rep+1.4,12);
 duels(t,T.D);
 if(t>T.cross-.1&&t<T.rep+.5)sparks(t,20,i=>[mix(550,660,hs(i)),892+(hs(i+3)-.5)*20]);
 if(n>0){A(1);g.fillStyle=`rgba(8,14,40,${n*.86})`;g.fillRect(0,-200,W,2200);
  const f=win(t,L[2]+7.4,L[3]+.6,.8)+(t>L[5]?cl((t-L[5])/.8)*(1-ss(T.fly+.4,T.fly+2,t)):0);if(f>0)for(const[x,y,i]of TENT)if(i%2==0){const r=(34+8*Math.sin(t*9+i))*1.1,G=g.createRadialGradient(x+18,y+12,0,x+18,y+12,r);G.addColorStop(0,`rgba(255,190,90,${.85*cl(f)})`);G.addColorStop(.3,`rgba(255,130,40,${.4*cl(f)})`);G.addColorStop(1,'rgba(255,110,20,0)');g.fillStyle=G;g.fillRect(x+18-r,y+12-r,2*r,2*r)}}
 const w=win(t,T.storm,L[6]+1,1);if(w>0){for(let i=0;i<170;i++){const q=(t*(1.5+hs(i))+hs(i+50))%1,y=270+hs(i+Math.floor(t*(1.5+hs(i))+hs(i+50))*7)*1130,x=-140+q*1360,l=50+hs(i+2)*110;A(w*(.12+.38*hs(i+9))*(y<830?1:.4));g.strokeStyle='#e6cfa0';g.lineWidth=1.4+hs(i+4)*1.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-7*Math.sin(t*3+i),x+l,y+9);g.stroke()}A(1);
  for(let i=0;i<20;i++){const q=(t*.55+hs(i))%1,x=-200+q*1500,y=380+hs(i+Math.floor(t*.55+hs(i))*3)*430,r=110+hs(i+7)*90,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(196,160,106,${.34*w})`);G.addColorStop(1,'rgba(196,160,106,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}}}
function over(t){const L=T.L,far=1-cl(CFG.cam(t)[0]*4),later='Кейін мұсылман болды (р.а.)';
 {const a=win(t,L[0]+4.6,L[1]-.2);route([[325,300],[320,370],[300,440]],ss(L[0]+4.6,L[0]+7,t),a*(t<L[0]+7?1:.6),'#e8674f',18);route([[1010,500],[930,510],[860,520]],ss(L[0]+4.6,L[0]+7,t),a*(t<L[0]+7?1:.6),'#e8674f',18)}
 {const a=win(t,T.adv+.2,T.siege+.8);for(const x of[260,536,808])fat(line(x,600,x,735,Math.max(.2,ss(T.adv+.2,T.siege,t))),a*.95,20,'#e8674f')}
 {const a=win(t,T.go,L[6]+.2);fat(line(270,640,310,500,Math.max(.2,ss(T.go,T.go+2,t))),a*.95,20);fat(line(800,640,930,520,Math.max(.2,ss(T.go,T.go+2,t))),a*.95,20)}
 route([[602,700],[606,770],[606,868]],ss(T.ch,T.cross,t),win(t,T.ch-.3,T.cross-.7),'#e8674f',15);
 tag(720,338,'УХУД ТАУЫ',null,win(t,.8,L[1]-.2));tag(560,1130,'САЛҒ ТАУЫ',null,far*win(t,1.4,L[3]));tag(560,1322,'МӘДИНА',null,Math.max(win(t,.6,L[1]+1),win(t,L[6]+.1,L[6]+5)));
 tag(700,745,'ОР (ХАНДАҚ)',null,win(t,T.dig0+.8,L[2]+.4));tag(960,1080,'ЛАВА ТАСТАРЫ','Табиғи қорғаныс',win(t,L[1]+7,L[2]-.1));
 mark2(570,mix(970,838,ss(L[1]+1.4,L[1]+3.6,t)),70,'САЛМАН ФАРИСИ (р.а.)',GRN,win(t,L[1]+1.9,L[1]+6.2),'Ор қазуды ұсынды');
 {const a=win(t,L[0]+8.2,L[1]+2.6);mark2(260,480,96,'ӘБУ СУФИЯН',RED,a,'Одақтастар қолбасшысы');mark2(808,520,104,'УЙАЙНА ИБН ХЫСН',RED,a,'Ғатафан тайпасының басшысы')}
 {const a=far*win(t,T.siege+.3,L[3]+.3);mark2(230,650,-120,'ӘБУ СУФИЯН',RED,a,later);mark2(470,640,-196,'ИКРИМА',RED,a,later);mark2(602,640,-120,'ХАЛИД ИБН УӘЛИД',RED,a,later,24)}
 mark2(760,856,86,'САҒД ИБН МҰҒАЗ (р.а.)',GRN,win(t,L[2]+4.2,L[2]+8),'Жебеден жараланды');
 // поединок
 {const[x,y]=at(490+[-62,-22,18,58][1],846);mark2(x,y,-150,'АМР ИБН АБДУ УӘДД',RED,win(t,T.over-.1,T.out+.5),'Ордан секіріп өтті')}
 duelNames(t,T.D);tag(540,390,'ШАЙҚАС АЛДЫНДАҒЫ ЖЕКПЕ-ЖЕК'.replace('ШАЙҚАС АЛДЫНДАҒЫ','ОР ЖАҒАСЫНДАҒЫ'),null,win(t,T.out+.2,T.back-.5));
 // Халид
 {const a=far*Math.max(win(t,L[4]+.2,L[5]+.9),win(t,L[6]+2.6,L[6]+8.4)),p=pos(T.kh,t);if(a>0)mark2(p[0],p[1],-92,t>L[6]+5.3?'ХАЛИД ИБН УӘЛИД (р.а.)':'ХАЛИД ИБН УӘЛИД',t>L[6]+5.3?GRN:RED,a,t>L[6]+5.3?'Кейін — «Алланың қылышы»':t>L[6]?'Шегінген әскерді артынан қорғады':'Әлі мұсылман болмаған еді',24)}
 mark2(800,620,-90,'НУҒАЙМ ИБН МАСҒУД (р.а.)',GRN,win(t,L[5]+1.2,L[5]+4.8),'Одақтастардың бірлігін ыдыратты')}
