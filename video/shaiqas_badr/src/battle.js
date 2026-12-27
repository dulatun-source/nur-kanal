// Бадр, 2 г. х. (Акрам, гл. 3; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается. Халида при Бадре не было.
const CFG={title:'БӘДІР ШАЙҚАСЫ',year:'624 ЖЫЛ',date:'17 РАМАЗАН · ҺИЖРИ 2',north:'up',scale:.6,
 cam:t=>[ss(T.L[3]+.1,T.out+.3,t)*(1-ss(T.back-.5,T.back+.6,t)),1.62,540,935],
 gap:t=>{const k=ss(T.out-1,T.out,t)*(1-ss(T.back-.3,T.back+.5,t));return[[330,k],[540,k],[750,k]]},
 sides:[{name:t=>t>T.out-.6&&t<T.back?'ШӘЙБА · УӘЛИД · УТБА':'ҚҰРАЙЫШ',n:1000,loss:t=>3*ss(T.k1,T.k3,t)+67*ss(T.hit,T.rout+1,t)+70*ss(T.L[6]+1.6,T.L[6]+3.6,t)},{name:t=>t>T.out-.6&&t<T.back?'ХАМЗА · ӘЛИ · УБАЙДА (р.а.)':'МҰСЫЛМАНДАР',n:313,loss:t=>14*ss(T.hit,T.rout,t)}],
 card:{date:'624 ЖЫЛ  |  ҺИЖРИ 2 ЖЫЛ',sub:'ИМАН МЕН САБЫР ЖЕҢІСІ',arSize:58,ar:['وَلَقَدْ نَصَرَكُمُ ٱللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ','فَٱتَّقُوا ٱللَّهَ لَعَلَّكُمْ تَشْكُرُونَ'],tr:['«Расында, сендер әлсіз кезде','Алла сендерге Бәдірде жеңіс берді.','Алладан қорқыңдар, мүмкін шүкір етерсіңдер»'],ref:'«Әли Имран» сүресі, 123-аят',src:'Дереккөз: Бұхари, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const DY=930;
function setup(L,E){Object.assign(T,{wells:L[2]+.2,line:L[2]+3,out:L[3]+2,meet:L[3]+3.9,k1:L[3]+8.9,k2:L[3]+9.7,k3:L[3]+11.4,back:L[3]+12.9,adv:L[4]+.1,hit:L[4]+2,jahl:L[5]+2.2,rout:L[5]+3,cap:L[6]+1.4});
 const nm=['ХАМЗА (р.а.)','ӘЛИ (р.а.)','УБАЙДА (р.а.)'],sm=['Абдулмутталиб ұлы','Әбу Тәліп ұлы','Харис ұлы'],np=['ШӘЙБА','УӘЛИД','УТБА'],sp=['Рәбиға ұлы','Утба ұлы','Рәбиға ұлы'];
 T.D=[330,540,750].map((x,i)=>({x,y:DY,my:745,py:1110,t0:T.out+i*.15,t1:T.meet+i*.1,t2:[T.k1,T.k2,T.k3][i],t3:T.back,nm:nm[i],sm:sm[i],np:np[i],sp:sp[i],go:[[T.k1+.7,640,DY+58,T.k3],[T.k2+.5,606,DY-26,T.k3]][i]}));
 const j=(a=6)=>(R()-.5)*a,wav=u=>7*Math.sin(u*7+1)+5*Math.sin(u*17);
 // курайшиты: 950 пехоты
 const PC=50,PR=17;for(let r=0;r<PR;r++)for(let q=0;q<PC;q++){const u=q/(PC-1)*2-1,v=r/(PR-1),x=520+u*318+j(),y=1080+v*170+j()+wav(u),jj=R(),cp=R()<.045,fy=840+v*175+j(),
  k=[[-9,x,y+400],[L[0]+6,x,y+150],[L[1]+3.6,x,y+150],[L[1]+7.4+jj*.5,x,y],[T.adv,x,y],[T.hit,x,fy+wav(u)],[T.rout+v*-.4+jj*.5,x+j(16),fy+14]];
  if(cp)k.push([T.rout+2.6,540+(R()-.5)*190,1035+(R()-.5)*50]);else k.push([T.rout+4.2+jj*1.8+(1-v)*1.2,x+(560-x)*.15+j(90),1330+v*60],[T.rout+7+jj*2,560+u*250+j(90),1560+v*120]);
  U.push({s:'p',v:R()*4|0,k,d:R()*.25,die:!cp&&R()<.075?T.hit+.6+R()*(T.rout-T.hit+1.5):1e9,ph:R()*7,face:t=>cp&&t>T.rout+2?[0,1]:[0,-1],fr:t=>v<.2&&t>T.hit&&t<T.rout,fl:!cp&&(r==1||r==8||r==15)&&q%9==(r==8?1:5)?'#b5101a':0})}
 // конница курайшитов
 for(let s=0;s<2;s++)for(let i=0;i<20;i++){const c=i%4,r=i/4|0,x=(s?908:128)+(c-1.5)*20+j(4),y=1095+r*25+j(4),k=[[-9,x+(s?-60:60),y+400],[L[0]+6,x,y+150],[L[1]+3.6,x,y+150],[L[1]+7.4,x,y],[T.adv,x,y],[T.hit+.4,x+(s?-22:42),y-150],[T.rout+R()*.4,x+(s?-22:42),y-150],[T.rout+3+R(),560+(s?200:-200)+j(60),1330],[T.rout+5.4+R(),560+j(260),1600]];
  U.push({s:'q',v:i%4,k,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>t>T.hit&&t<T.rout})}
 // мусульмане: 311 пеших + 2 всадника
 const MC=39,MR=8;for(let r=0;r<MR;r++)for(let q=0;q<MC;q++){const u=q/(MC-1)*2-1,v=r/(MR-1),x=540+u*245+j(),y=722+v*76+j()+wav(u),jj=R(),
  k=[[-9,620+u*50,150+v*60],[L[0]+4.5+jj*.6,580+u*165+j(),440+v*82+j()],[T.wells,580+u*165,440+v*82],[T.line+jj*.5,x,y],[T.rout,x,y+4],[T.rout+2.8+jj,540+u*285+j(40),905+v*85+j(30)],[L[6]+3.4+jj,540+u*285+j(24),v<.5?870+v*60+j(14):1105+v*40+j(20)]];
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.25,die:R()<.045?T.hit+.8+R()*(T.rout-T.hit-.6):1e9,ph:R()*7,face:(t,x,y)=>t>L[6]+2&&y>1060?[0,-1]:[0,1],fr:t=>t>T.hit&&t<T.rout&&v>.6,fl:(r==1&&q%9==4)||(r==5&&q%9==0)?'#12a077':0})}
 for(let i=0;i<2;i++){const x=i?836:246;U.push({s:'h',v:i+1,k:[[-9,620,150],[L[0]+4.6,i?780:380,480],[T.wells,i?780:380,480],[T.line,x,760],[T.rout,x,760],[T.rout+3,x,960]],d:0,die:1e9,ph:i*3,face:()=>[0,1],fr:t=>t>T.hit&&t<T.rout})}
}
function under(t){const L=T.L,a=win(t,T.hit-.6,T.rout,1);if(a>0){const G=g.createRadialGradient(540,740,20,540,740,430);G.addColorStop(0,`rgba(255,240,190,${.34*a*(.9+.1*Math.sin(t*2))})`);G.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=G;g.fillRect(0,300,W,900)}}
function fx(t){const L=T.L;
 duels(t,T.D);
 dust(t,34,220,820,1010,170,.22*win(t,T.adv,T.hit+.8,.6));dust(t,34,260,800,850,60,.18*win(t,T.hit,T.rout+1,.8));dust(t,46,220,860,1200,240,.26*win(t,T.rout+.4,T.rout+6,.9));
 if(t>T.hit&&t<T.rout)sparks(t,24,i=>[mix(300,780,hs(i)),826+(hs(i+3)-.5)*22]);
 volley(t,T.adv+.3,T.rout,12,i=>[mix(310,770,hs(i)),770],i=>[mix(250,800,hs(i)),930+hs(i+2)*60],'#3cc7a0');volley(t,T.adv+.3,T.rout,12,i=>[mix(260,800,hs(i)),960],i=>[mix(320,760,hs(i)),745],'#e0523c');
 // ночь и дождь, затем рассвет
 const n=ss(L[2]+1.2,L[2]+2.6,t)*(1-ss(L[2]+9.6,L[3]+1.2,t));if(n>0){A(1);g.fillStyle=`rgba(8,16,44,${.5*n})`;g.fillRect(0,256,W,1176);
  const w=win(t,L[2]+2.2,L[2]+7.4,.7);if(w>0){g.strokeStyle='rgba(190,215,245,.5)';g.lineWidth=2;for(let i=0;i<260;i++){const q=(t*1.9+hs(i))%1,x=hs(i+Math.floor(t*1.9+hs(i))*7)*1180-20,y=270+q*1190,l=34;if(y+l>1428)continue;A(w*(.35+.65*hs(i+9)));g.beginPath();g.moveTo(x,y);g.lineTo(x-7,y+l);g.stroke()}A(1)}}}
function over(t){const L=T.L;
 {const a=win(t,.6,L[0]+4.4);route([[620,330],[610,390],[590,440]],ss(.6,L[0]+2,t),a,undefined,18)}
 {const a=win(t,L[1]+4.4,L[1]+7.8);for(const x of[330,540,750])fat(line(x,1240,x,1110,Math.max(.2,ss(L[1]+4.4,L[1]+7,t))),a*.95,20,'#e8674f')}
 {const a=win(t,T.wells,T.line+.6);for(const x of[440,560,680])fat(line(x,560,x,690,Math.max(.2,ss(T.wells,T.line,t))),a*.95,18)}
 {const a=win(t,T.adv,T.hit+.7);for(const x of[330,540,750])fat(line(x,1070,x,900,Math.max(.2,ss(T.adv,T.hit,t))),a*.95,20,'#e8674f')}
 {const a=win(t,T.rout+.5,T.rout+4.4);for(const x of[360,540,720])fat(line(x,1040,x,1220,Math.max(.2,ss(T.rout+.5,T.rout+3,t))),a*.95,20)}
 tag(830,352,'МӘДИНА ЖАҒЫ',null,win(t,1.2,L[1]-.1));tag(560,1345,'МЕККЕ ЖАҒЫ',null,Math.max(win(t,1.2,L[1]-.1),win(t,T.rout+.4,L[6]+1)));
 tag(560,695,'БӘДІР ҚҰДЫҚТАРЫ',null,Math.max(win(t,L[0]+7.4,L[1]+.6)));tag(480,1365,'АҚАНҚАЛ ТӨБЕСІ',null,win(t,L[1]+7.6,L[2]+1.6));
 mark2(500,478,-70,'МҰСҒАБ ИБН УМАЙР (р.а.)',GRN,win(t,L[1]+.3,L[1]+4.4),'Мұсылмандардың ту ұстаушысы');
 mark2(780,480,108,'МИҚДАД ИБН АМР (р.а.)',GRN,win(t,L[1]+2.4,L[1]+6.6),'Екі салт аттының бірі');
 mark2(560,618,-92,'ХУБАБ ИБН МҮНЗИР (р.а.)',GRN,win(t,L[2]+.4,L[2]+4.6),'Құдықтарды иеленуге кеңес берді');
 {const y=mix(1310,1160,ss(L[1]+3.6,L[1]+7.4,t));mark2(540,y,-150+(1310-y)*.1,'ӘБУ ЖӘҺІЛ',RED,win(t,L[1]+6.9,L[3]+.1),'Құрайыш қолбасшысы')}
 mark2(860,1150,84,'УМӘЙЯ ИБН ХАЛАФ',RED,win(t,L[1]+7.8,L[2]+1.4),'Билалды (р.а.) азаптаған');
 // поединки
 duelNames(t,T.D);
 tag(540,390,'ШАЙҚАС АЛДЫНДАҒЫ ЖЕКПЕ-ЖЕК',null,win(t,T.out,T.back-.6));
 // бой
 mark2(380,775,-96,'ХАМЗА (р.а.)',GRN,win(t,T.hit+.2,L[5]-.1));mark2(690,775,-96,'ӘЛИ (р.а.)',GRN,win(t,T.hit+.2,L[5]-.1));
 {const a=win(t,L[4]+.3,T.jahl+1.2),y=mix(1160,925,ss(T.adv,T.hit,t));mark2(560,y,112,'ӘБУ ЖӘҺІЛ',RED,a,t>T.jahl?'Құлады':'Құрайыш қолбасшысы')}
 mark2(545,850,-120,'ЕКІ ЖАС АНСАР',GRN,win(t,L[5]+.1,T.jahl+1.4),'Мұғаз ибн Амр, Мұғаз ибн Афра (р.а.)');
 tag(540,955,'ТҰТҚЫНДАР','≈70 адам',Math.max(win(t,L[6]+1.8,L[6]+3.8),win(t,L[6]+6.2,L[6]+11.4)));
 tag(540,800,'БӘДІР ШАҺИДТЕРІ (р.а.)','14 сахаба',win(t,L[6]+3.9,L[6]+6.2))}
