// Ухуд, 3 г. х. (Акрам, гл. 3). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'УХУД ШАЙҚАСЫ',year:'625 ЖЫЛ',date:'ШӘУУӘЛ · ҺИЖРИ 3',north:'up',scale:.56,
 cam:t=>[ss(T.L[2],T.out+.7,t)*(1-ss(T.back0-.6,T.back0+.4,t)),1.85,480,930],
 gap:t=>[[480,ss(T.out-.6,T.out+.3,t)*(1-ss(T.back0-.4,T.back0+.3,t))]],
 sides:[{name:t=>t>T.out&&t<T.back0-.2?'ТАЛХА ИБН ӘБУ ТАЛХА':'ҚҰРАЙЫШ',n:3000,loss:t=>22*ss(T.hit,T.L[5],t)},{name:t=>t>T.out&&t<T.back0-.2?'ӘЛИ (р.а.)':'МҰСЫЛМАНДАР',n:700,loss:t=>70*(.12*ss(T.hit,T.L[3],t)+.88*ss(T.rear,T.L[6],t))}],
 card:{date:'625 ЖЫЛ  |  ҺИЖРИ 3 ЖЫЛ',sub:'БҰЙРЫҚҚА БЕРІКТІК САБАҒЫ',arSize:60,ar:['وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ','ٱلْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ'],tr:['«Босаңсымаңдар, қайғырмаңдар.','Егер мүмін болсаңдар, сендер үстемсіңдер»'],ref:'«Әли Имран» сүресі, 139-аят',src:'Дереккөз: Ибн Һишам, ат-Табари; А. И. Акрам, «Алланың қылышы»'}};
const HX=850,HY=790;
function setup(L,E){Object.assign(T,{climb0:L[1]+.4,climb1:L[1]+4,out:L[2]+.4,meet:L[2]+2.1,kill:L[2]+5.3,back0:L[2]+7,adv:L[2]+6.7,hit:L[2]+8.4,rout:L[2]+13,camp:L[3]+1.4,leave:L[3]+2.1,ride:L[4]+3.7,rear:L[4]+7.6,back:L[4]+8.2,press:L[5]+1.2,fall:L[5]+3.2,safe:L[6]+.6,go:L[6]+5});
 T.D=[{x:480,y:930,my:770,py:1090,t0:T.out,t1:T.meet,t2:T.kill,t3:T.back0,nm:'ӘЛИ (р.а.)',sm:'Әбу Тәліп ұлы',np:'ТАЛХА ИБН ӘБУ ТАЛХА',sp:'Құрайыштың ту ұстаушысы'}];
 const j=(a=6)=>(R()-.5)*a,wav=u=>8*Math.sin(u*7+1)+6*Math.sin(u*17);
 // курайшиты: пехота
 const PC=54,PR=16;for(let r=0;r<PR;r++)for(let q=0;q<PC;q++){const u=q/(PC-1)*2-1,v=r/(PR-1),x=497+u*258+j(),y=1050+v*150+j()+wav(u),jj=R(),rx=475+u*330+j(70),ry=1235+v*110+j(40);
  const k=[[-9,x,y+330],[L[0]+6.5+jj*.5,x,y],[T.adv,x,y],[T.hit,x,y-158],[T.rout,x,y-140+v*10],[T.camp+jj*.8,rx,ry+70],[T.back+jj*.8,rx,ry+70],[T.press+1+jj*.6,475+u*300+j(),1185+v*105+j()],[T.fall+.6,475+u*300,1185+v*105],[T.safe-.4,455+u*(250-v*0)+j(),835+Math.abs(u)*-40+v*170+j()],[T.go+jj*1.5,455+u*250,835-Math.abs(u)*40+v*170],[E-1.5+jj,520+u*260+j(60),1500+v*150]];
  U.push({s:'p',v:R()*4|0,k,d:R()*.3,die:R()<.02?T.hit+R()*5:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>v<.22&&(t>T.hit&&t<T.rout||t>T.press+1&&t<T.go-1),fl:(r==1||r==8||r==14)&&q%9==(r==8?1:5)?'#b5101a':0})}
 // мусульмане: основной строй
 const MC=50,MR=6;for(let r=0;r<MR;r++)for(let q=0;q<MC;q++){const u=q/(MC-1)*2-1,v=r/(MR-1),x=460+u*265+j(),y=745+v*66+j()+wav(u),jj=R(),cx=497+u*225+j(50),cy=1085+v*80+j(34),a=R()*6.283,rr=Math.sqrt(R()),
   gx=432+Math.cos(a)*rr*62,gy=560+Math.sin(a)*rr*120+30,near=R()<.16;
  const k=[[-9,x-40,y+240],[L[0]+4+jj*.4,x,y],[T.adv,x,y],[T.hit,x,y+62],[T.rout,x,y+80],[T.camp+.6+jj,cx,cy]];
  if(near){k.length=5;k.push([T.rout+2,460+Math.cos(a)*rr*110,850+Math.sin(a)*rr*42])}   // остались на прежней линии
  else k.push([T.back+1,cx,cy],[T.press+.8,470+u*215+j(),1050+v*78+j()]);
  k.push([T.fall+jj*1.2,near?k[k.length-1][1]:470+u*215,near?k[k.length-1][2]:1050+v*78],[T.fall+3.2+jj*1.4,450+Math.cos(a)*rr*150,790+Math.sin(a)*rr*60],[T.safe+1.6+jj*.8,gx,gy]);
  const dead=R()<.115;U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.3,die:dead?(R()<.15?T.hit+R()*4:T.rear+.6+R()*(L[6]-T.rear-1)):1e9,ph:R()*7,
   face:(t,x,y)=>t<T.rear||near&&t<T.back?[0,1]:t>T.safe?[0,1]:v<.5?[0,-1]:[0,1],fr:t=>t>T.hit&&t<T.rout&&v>.55||t>T.rear&&t<T.safe-1&&ph0(x),fl:(r==1&&q%9==4)||(r==4&&q%9==0)?'#12a077':0})}
 // лучники на холме
 for(let i=0;i<30;i++){const c=i%10,r=i/10|0,x=HX-68+c*15+j(5),y=HY-22+r*19+j(5),stay=i%5==2,jj=R(),k=[[-9,640+c*8,1000+r*10],[L[0]+4,650+c*9,752+r*18],[T.climb0+jj*.6,650+c*9,752+r*18],[T.climb1+jj*.6,x,y]];
  if(!stay)k.push([T.leave+jj*1.1,x,y],[T.leave+1.6+jj,HX-60+j(60),HY+130,1],[T.leave+4.6+jj*1.4,560+j(260),1120+j(70)],[T.press+.8,560+j(200),1085+j(50)],[T.fall+jj,540+j(200),1070+j(40)],[T.fall+3.4+jj,470+j(150),790+j(80)],[T.safe+2,432+j(80),590+j(120)]);
  U.push({s:'m',v:R()*3|0,k,d:R()*.2,die:stay?T.rear+.2+jj*1.6:1e9,ph:R()*7,face:()=>[0,1],fr:t=>t>T.hit&&t<T.rout||stay&&t>T.ride+2.4})}
 // конница: Халид справа, Икрима слева
 for(let s=0;s<2;s++)for(let i=0;i<34;i++){const c=i%7,r=i/7|0,gx=s?165:868,x=gx+(c-3)*19+j(4),y=1055+r*24+j(4),o=i/34*1.3,B=s?[[T.ride+.5,x,y],[T.ride+1.6,240+j(30),905+j(24),1],[T.ride+3,560+j(30),885+j(24),1],[T.ride+4.2,HX-30+(c-3)*17,HY+66+r*12,1],[T.rear+2,HX-30+(c-3)*17,HY+40+r*12],[T.press+1.4,250+(c-3)*20,935+r*22]]
   :[[T.ride,x,y],[T.ride+1.1,975+j(26),960+j(20),1],[T.ride+2.1,990+j(24),780+j(20),1],[T.ride+3,880+j(30),668+j(20),1],[T.rear-.6,650+(c-3)*19,740+r*20,1],[T.rear+.5,480+(c-3)*46+j(),905+r*22],[T.press,480+(c-3)*46,935+r*20],[T.press+1.4,700+(c-3)*20,935+r*22]];
  const k=[[-9,x,y+330],[L[0]+6.8,x,y],...B.map((p,n)=>n&&n<4?[p[0]+o*.8,p[1],p[2],p[3]]:n==0?[p[0]+o*.8,p[1],p[2]]:[p[0]+o*.5,p[1],p[2]]),[T.safe,(s?215:775)+(c-3)*20,900+r*24],[s?T.go+R():L[6]+12.7+R()*.4,(s?215:775)+(c-3)*20,900+r*24],[E-1.5+R(),(s?300:760)+j(80),1530+r*30]];
  if(!s&&i==10)T.kh={k,d:0};
  U.push({s:'q',v:i%4,k,d:0,die:1e9,ph:R()*7,face:t=>t<T.ride?[0,-1]:s?(t<T.rear+2.2?[0,-1]:[1,0]):(t<T.press+.6?[0,1]:[-1,0]),fr:t=>t>T.rear&&t<T.safe})}
}
const ph0=x=>hs(x)<.55;
function under(t){A(1);
 // лагерь курайшитов: шатры
 for(let i=0;i<13;i++){const x=235+i%7*82+(i>6?40:0),y=1262+(i/7|0)*46+hs(i)*12;A(cl((t-T.L[0]-1.5-i*.1)/.4)*.95);g.fillStyle='rgba(20,10,2,.4)';g.beginPath();g.ellipse(x+9,y+6,24,8,0,0,7);g.fill();const c=['#6e2a20','#7d5a35','#54382a'][i%3];g.fillStyle=c;g.beginPath();g.moveTo(x-22,y+4);g.lineTo(x,y-22);g.lineTo(x+22,y+4);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.moveTo(x,y-22);g.lineTo(x+22,y+4);g.lineTo(x+5,y+4);g.fill()}A(1)}
function fx(t){const L=T.L,X=(a,b)=>i=>mix(a,b,hs(i));
 duels(t,T.D);
 dust(t,34,200,740,888,50,.2*win(t,T.hit-.6,T.rout+1,.8));dust(t,26,200,740,1130,120,.22*win(t,T.rout+.5,T.camp+2,.8));
 {const s=(t-T.ride)/3.6;if(s>0&&t<T.press)for(const P of[[[868,1080],[975,960],[990,780],[880,668],[650,760],[480,930]],[[165,1080],[240,905],[560,885],[820,850],[820,850]]]){const p=curve(P,1)[Math.round(cl(s*.9)*60)];dust(t,18,p[0]-60,p[0]+60,p[1]+20,60,.34)}}
 dust(t,40,220,740,1040,240,.2*win(t,T.rear,T.safe,.8));dust(t,30,250,700,820,120,.14*win(t,T.fall+2,T.go,.8));
 if(t>T.hit&&t<T.rout)sparks(t,20,i=>[mix(210,730,hs(i)),886+(hs(i+3)-.5)*22]);
 if(t>T.rear&&t<T.fall+2)sparks(t,24,i=>hs(i+7)<.5?[mix(260,690,hs(i)),985+(hs(i+3)-.5)*24]:[mix(240,710,hs(i)),1160+(hs(i+3)-.5)*24]);
 if(t>T.fall+2&&t<T.safe)sparks(t,16,i=>[mix(300,620,hs(i)),835+(hs(i+3)-.5)*24]);
 if(t>T.rear-.4&&t<T.rear+2.4)sparks(t,8,i=>[HX-60+hs(i)*110,HY+22]);
 volley(t,T.adv+.4,T.rout,12,i=>[HX-60+hs(i)*100,HY],i=>[mix(560,840,hs(i)),1010+hs(i+2)*70],'#3cc7a0');
 volley(t,T.adv+.4,T.rout,10,i=>[mix(230,720,hs(i)),985],i=>[mix(230,720,hs(i)),815],'#e0523c');
 volley(t,T.ride+1.6,T.rear+.6,8,i=>[HX-30+hs(i)*70,HY],i=>[HX-60+hs(i)*160,HY+120],'#3cc7a0');
 volley(t,T.fall+1,T.safe+.6,12,i=>[mix(230,700,hs(i)),960],i=>[mix(380,540,hs(i)),790],'#e0523c')}
function over(t){const L=T.L,E=TL.end,far=1-cl(CFG.cam(t)[0]*4),later='Кейін мұсылман болды (р.а.)';
 // стрелки
 fat(line(660,800,770,800,Math.max(.2,ss(T.climb0,T.climb1,t))),win(t,T.climb0,T.climb1+1)*.95,16);
 {const a=win(t,T.adv,T.hit+.8);for(const x of[300,475,650])fat(line(x,1010,x,930,Math.max(.2,ss(T.adv,T.hit,t))),a*.95,18,'#e8674f')}
 {const a=win(t,T.rout,T.camp+1.4);for(const x of[330,475,620])fat(line(x,930,x,1070,Math.max(.2,ss(T.rout,T.camp,t))),a*.95,20)}
 route([[800,850],[740,960],[640,1070]],ss(T.leave,T.leave+3,t),win(t,T.leave,L[4]-.2),undefined,14);
 route([[885,1030],[985,930],[1000,770],[900,655],[700,690],[560,860]],ss(T.ride,T.rear,t),win(t,T.ride,T.back+1.2),'#e8674f',18);
 route([[200,1020],[270,900],[520,868],[745,840]],ss(T.ride+.4,T.rear,t),win(t,T.ride+.4,T.back+.2),'#e8674f',14);
 {const a=win(t,T.press,T.press+2.6);for(const x of[330,475,620])fat(line(x,1290,x,1205,1),a*.95,20,'#e8674f')}
 route([[450,960],[450,840],[435,690]],ss(T.fall+.6,T.safe,t),win(t,T.fall+.6,T.safe+1.2),undefined,20);
 duelNames(t,T.D);tag(540,390,'ШАЙҚАС АЛДЫНДАҒЫ ЖЕКПЕ-ЖЕК',null,win(t,T.out+.2,T.back0-.5));
 // местность
 tag(700,420,'УХУД ТАУЫ',null,win(t,.8,L[2]-.2));tag(870,1335,'МӘДИНА ЖАҒЫ',null,win(t,1.2,L[1]-.1));tag(475,1330,'ҚҰРАЙЫШ ҚОСЫНЫ',null,Math.max(win(t,L[0]+6.5,L[1]+3),win(t,L[3]+.3,L[4]+1)));
 // мусульмане
 mark2(HX+6,HY-14,-62,'АБДУЛЛА ИБН ЖҮБӘЙР (р.а.)',GRN,Math.max(win(t,L[1]+4.6,L[2]+.1),win(t,L[3]+4.6,T.ride+1),win(t,T.rear+.8,T.rear+3.6)),t<L[2]+1?'Елу садақшының басшысы':t>T.rear?'Шаһид болды':'Орнында қалды');
 tag(850,905,'САДАҚШЫЛАР ТӨБЕСІ',null,Math.max(win(t,L[1]+.6,L[2]),win(t,L[3]+.2,L[4]-.2)));
 mark2(330,775,-60,'МҰСҒАБ ИБН УМАЙР (р.а.)',GRN,win(t,L[1]+1,L[2]-.1),'Мұсылмандардың ту ұстаушысы');
 {const a=win(t,T.adv+.6,T.rout+.2),y=mix(790,868,ss(T.adv,T.rout,t));mark2(250,y,-78,'ХАМЗА (р.а.)',GRN,a);mark2(460,y,-128,'ӘЛИ (р.а.)',GRN,a);mark2(665,y,-78,'ӘБУ ДУЖАНА (р.а.)',GRN,a)}
 {const a=win(t,T.fall+.4,T.safe+.6),s=ss(T.fall+1.6,T.safe+1.4,t);mark2(mix(540,470,s),mix(850,640,s),mix(-150,-72,s),'ТАЛХА ИБН УБАЙДУЛЛА (р.а.)',GRN,a,'Пайғамбарымызды ﷺ қорғады')}
 tag(455,755,'ХАМЗА · МҰСҒАБ (р.а.)','Ухуд шаһидтері',win(t,L[6]+1.9,L[6]+7));
 // курайшиты
 {const a=win(t,L[0]+6.6,L[2]+.1);mark2(497,1125,-122,'ӘБУ СУФИЯН',RED,a,t<L[1]+.4?'Құрайыш қолбасшысы':later);
  mark2(165,1080,78,'ИКРИМА',RED,a,later)}
 {const early=far*win(t,L[0]+6.6,T.ride+.6),two=win(t,T.press+1,T.go+.3);
  mark2(868,1080,90,'ХАЛИД ИБН УӘЛИД',RED,early,t<L[4]?later:'Әлі мұсылман болмаған еді',24);
  mark2(mix(700,775,ss(T.press+1.4,T.safe,t)),mix(960,948,ss(T.press+1.4,T.safe,t)),92,'ХАЛИД ИБН УӘЛИД',RED,two*(t<L[6]+1?1:cl((L[6]+1.6-t)/.4)),null,24)}
 {const a=win(t,T.ride+.5,T.rear+.25);if(a>0){const p=pos(T.kh,t);mark2(p[0],p[1],-96,'ХАЛИД ИБН УӘЛИД',RED,a,null,24)}}
 mark2(480,945,-96,'ХАЛИД ИБН УӘЛИД',RED,win(t,T.rear+.3,T.press),'Ту сыртынан соққы',24);
 mark2(800,850,74,'ИКРИМА',RED,win(t,T.rear-.6,T.press+.4));
 mark2(775,948,92,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[6]+7.7,L[6]+12.6),'Кейін — «Алланың қылышы»',24)}
