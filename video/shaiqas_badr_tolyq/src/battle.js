// Бадр, полная версия одним файлом (2 г. х.; Бухари, Муслим, Ибн Хишам). Пророк ﷺ на карте не изображается и не отмечается. Халида при Бадре не было.
const CFG={title:'БӘДІР ШАЙҚАСЫ',year:'624 ЖЫЛ',date:'17 РАМАЗАН · ҺИЖРИ 2',north:'up',scale:.6,img:{reg:'region.jpg',wadi:'wadi.jpg'},
 cam:t=>{const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],s=a===b||b[4]?0:ss(a[0],b[0],t);return[1,mix(a[1],b[1],s),mix(a[2],b[2],s),mix(a[3],b[3],s)]},
 gap:t=>{const k=ss(T.chal-.6,T.chal+.4,t)*(1-ss(T.back-.3,T.back+.5,t)),q=ss(T.asw-.5,T.asw+.3,t)*(1-ss(T.aEnd-.2,T.aEnd+.5,t));return[[330,k],[540,Math.max(k,q)],[750,k]]},
 sides:[{name:t=>t>T.out-.4&&t<T.back?'ШӘЙБА · УӘЛИД · УТБА':'ҚҰРАЙЫШ',n:1000,loss:t=>ss(T.a2,T.a2+.4,t)+3*ss(T.k1,T.k3+.3,t)+66*ss(T.hit,T.rout+1,t)+70*ss(T.L[13]+1.8,T.L[13]+3.8,t)},{name:t=>t>T.out-.4&&t<T.back?'ХАМЗА · ӘЛИ · УБАЙДА (р.а.)':'МҰСЫЛМАНДАР',n:313,loss:t=>14*ss(T.hit,T.rout,t)}],
 card:{date:'624 ЖЫЛ  |  ҺИЖРИ 2 ЖЫЛ',sub:'ИМАН МЕН САБЫР ЖЕҢІСІ',arSize:58,ar:['وَلَقَدْ نَصَرَكُمُ ٱللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ','فَٱتَّقُوا ٱللَّهَ لَعَلَّكُمْ تَشْكُرُونَ'],tr:['«Расында, сендер әлсіз кезде','Алла сендерге Бәдірде жеңіс берді.','Алладан қорқыңдар, мүмкін шүкір етерсіңдер»'],ref:'«Әли Имран» сүресі, 123-аят',src:'Дереккөз: Бұхари, Мүслим, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const DY=930,HX=540,HY=838;   // линия поединков; хауыз (водоём) перед строем
// верблюд сбоку, смотрит вправо; r: 'l' тюки | 'm' всадник | ''
const camel=(f,r,v)=>cv(x=>{shadow(x,26,15);const g0=[4,1,-4,-1][f%4],a=['#b98a52','#a3763f','#caa069'][v],b=['#7d5628','#6b4820','#93693a'][v],d=['#4a3114','#3c2710','#5c3f1e'][v];x.translate(0,[0,-1,0,-1][f%4]);
 for(const[p,s]of[[-9,1],[-6,-1],[7,-1],[10,1]]){seg(x,p,-9,p+g0*s*.7,-2,2.4,d);seg(x,p+g0*s*.7,-2,p+g0*s*1.3,5,1.9,d)}
 seg(x,-13,-14,-16,-6,1.6,d);el(x,0,-13,13.5,6,b);el(x,0,-15,12,4.4,a);el(x,-1,-19.5,6.4,5.4,a);x.strokeStyle=b;x.lineWidth=4.4;x.lineCap='round';x.beginPath();x.moveTo(11,-13);x.quadraticCurveTo(19,-10,19.5,-24);x.stroke();el(x,22,-25.5,4.6,2.5,a,.15);seg(x,18.5,-27,18,-30,1.4,b);x.lineCap='butt';
 if(r=='l'){el(x,-3,-14,7,6.5,'#7b2a1c');el(x,-3,-15,6,5,'#a8432c');el(x,5,-14,5.4,6,'#c4a15c');el(x,0,-22,7,4,'#8d6b34');seg(x,-9,-15,3,-15,1,'#e0c48a');seg(x,-3,-20,-3,-9,1,'#e0c48a')}
 if(r=='m'){poly(x,[[-8,-22],[6,-22],[8,-12],[-10,-12]],'#6d2a20');x.save();x.translate(-1,-15);x.scale(.86,.86);torso(x,'m',v,2);head(x,'m',v);x.restore()}});
const CML={};for(const r of['l','m',''])CML[r]=[0,1,2].map(v=>[0,1,2,3].map(f=>camel(f,r,v)));
// точка на сглаженном пути, доля s
function along(P,s){const c=P.c||(P.c=curve(P,1,240));const q=cl(s)*(c.length-1),i=Math.min(c.length-2,q|0),f=q-i,a=c[i],b=c[i+1];return[mix(a[0],b[0],f),mix(a[1],b[1],f),b[0]-a[0],b[1]-a[1]]}
// отряд в пути: members [вид,вариант,отставание,вбок,фаза]
function party(t,P,s,mem,al,z,moving){if(al<=0)return;const O=[];for(const m of mem){const q=s-m[2];if(q<0||q>1)continue;const p=along(P,q),n=Math.hypot(p[2],p[3])||1;O.push([p[0]-p[3]/n*m[3],p[1]+p[2]/n*m[3],p[2],p[3],m,Math.min(1,q*30)])}
 O.sort((a,b)=>a[1]-b[1]);for(const[x,y,dx,dy,m,e]of O){A(al*e);const cam=m[0][0]=='c',d=cam?2:Math.abs(dx)>Math.abs(dy)*.9?2:dy<0?0:1,fl=d==2&&dx<0?-1:1,f=moving?Math.floor(t*(cam?5:7)+m[4])&3:1;ST(z*fl,0,0,z,x,y);g.drawImage(cam?CML[m[0].slice(1)][m[1]%3][f]:SPR[m[0]][m[1]][d][f],-32,-52,64,64)}ST(1,0,0,1,0,0);A(1)}
const RC={cara:[[318,262],[332,340],[352,430],[372,520]],flee:[[372,520],[318,610],[372,712],[424,810],[468,915],[508,1050],[556,1180],[640,1240]],mus:[[606,508],[560,556],[508,606],[455,652]],qur:[[655,1240],[612,1130],[566,985],[520,860],[470,745],[448,706]],old:[[372,520],[410,600],[430,665],[480,800],[545,960],[600,1120],[655,1235]]};
let CAR,MUS,QUR,CNC;
function setup(L,E){Object.assign(T,{c1:L[3]-.25,sw:L[4]-.25,wells:L[4]+4.2,q1:L[4]+6.4,line:L[6]+1.8,down:L[6]+4.4,asw:L[7]+.2,a1:L[7]+5.4,a2:L[7]+8.6,aEnd:L[7]+9.9,chal:L[8]+.5,ans:L[8]+4.4,ansB:L[8]+8.9,out:L[9]+.4,meet:L[9]+2.6,k1:L[9]+5.0,k2:L[9]+6.0,k3:L[9]+9.3,back:L[10]+.6,adv:L[10]+1.0,hit:L[10]+6.5,um0:L[11]+5.2,um1:L[11]+8.9,jahl:L[12]+2.9,uma:L[12]+6.2,rout:L[12]+7.2});
 T.cam=[[0,1.35,410,560],[L[1]-.6,1.45,430,570],[L[1]+1.4,2.1,520,590],[L[2]-.5,2.1,505,600],[L[2]+1.6,1,540,828],[T.c1-.01,1,540,828],[T.c1,1.72,700,420,1],[T.sw-.01,1.78,700,420],[T.sw,1,540,828,1],[L[7]-.3,1,540,828],[L[7]+1.2,1.75,540,925],[L[8]-.2,1.75,540,925],[L[8]+1,1.5,540,925],[L[9]+.2,1.5,540,925],[L[9]+1.4,1.62,540,935],[T.back-.6,1.62,540,935],[T.back+1,1,540,828],[T.hit-.4,1,540,828],[T.hit+1,1.22,540,850],[L[11]+3,1.22,540,850],[L[11]+4.2,1.7,540,860],[L[12]-.4,1.7,540,860],[L[12]+1,1.5,540,900],[T.rout-.3,1.5,540,900],[T.rout+1.4,1,540,828]];
 T.A=[{x:HX,y:DY,my:745,py:1110,t0:T.a1-2,t1:T.a1,t2:T.a2,t3:T.aEnd+1.2,nm:'ХАМЗА (р.а.)',sm:'Абдулмутталиб ұлы',np:'ӘСУӘД',sp:'Абдуласад ұлы'}];
 const nm=['ХАМЗА (р.а.)','ӘЛИ (р.а.)','УБАЙДА (р.а.)'],sm=['Абдулмутталиб ұлы','Әбу Тәліп ұлы','Харис ұлы'],np=['ШӘЙБА','УӘЛИД','УТБА'],sp=['Рәбиға ұлы','Утба ұлы','Рәбиға ұлы'];
 T.D=[330,540,750].map((x,i)=>({x,y:DY,my:745,py:DY,t0:T.out+i*.15,t1:T.meet+i*.1,t2:[T.k1,T.k2,T.k3][i],t3:T.back,nm:nm[i],sm:sm[i],np:np[i],sp:sp[i],go:[[T.k1+1.4,640,DY+58,T.k3],[T.k2+1,606,DY-26,T.k3]][i]}));
 const j=(a=6)=>(R()-.5)*a,wav=u=>7*Math.sin(u*7+1)+5*Math.sin(u*17);
 CAR=[];for(let i=0;i<34;i++)CAR.push(['cl',i%3,i*.012+R()*.004,(i%2?1:-1)*(6+R()*6),R()*7]);for(let i=0;i<10;i++)CAR.push(['p',R()*4|0,i*.041+.01,(i%2?1:-1)*24,R()*7]);
 MUS=[];for(let i=0;i<14;i++){const b=i*.034+.012;MUS.push(['cm',i%3,b,(i%2?1:-1)*11,R()*7],['m',i%3,b+.012,(i%2?1:-1)*22,R()*7],['m',(i+1)%3,b-.008,(i%2?1:-1)*25,R()*7])}MUS.push(['h',1,.03,31,1],['h',2,.03,-33,4]);
 QUR=[];for(let i=0;i<72;i++)QUR.push([i%8==0?'q':'p',R()*4|0,(i/6|0)*.0165+R()*.004,((i%6)-2.5)*9+j(3),R()*7]);
 CNC=[];for(const s of[-1,1])for(let r=0;r<4;r++)for(let q=0;q<6;q++)CNC.push([700+s*(72+r*21)+j(5),366+q*25+j(7),-s,(r+q)%3,R()*7]);
 // курайшиты: 950 пехоты
 const PC=50,PR=17;for(let r=0;r<PR;r++)for(let q=0;q<PC;q++){const u=q/(PC-1)*2-1,v=r/(PR-1),x=520+u*318+j(),y=1080+v*170+j()+wav(u),jj=R(),cp=R()<.045,fy=840+v*175+j(),
  k=[[-9,x,y+600],[T.q1,x,y+520],[T.q1+4,x,y+165],[T.down,x,y+165],[T.down+4+jj*.5,x,y],[T.adv,x,y],[T.adv+1.6,x,y-55],[T.hit-1.7,x,y-70],[T.hit,x,fy+wav(u)],[T.rout+v*-.4+jj*.5,x+j(16),fy+14]];
  if(cp)k.push([T.rout+2.6,540+(R()-.5)*190,1035+(R()-.5)*50]);else k.push([T.rout+4.2+jj*1.8+(1-v)*1.2,x+(560-x)*.15+j(90),1330+v*60],[T.rout+7+jj*2,560+u*250+j(90),1560+v*120]);
  U.push({s:'p',v:R()*4|0,k,d:R()*.25,die:!cp&&R()<.085?(R()<.25?T.adv+2.5+R()*3:T.hit+.6+R()*(T.rout-T.hit+1.5)):1e9,ph:R()*7,face:t=>cp&&t>T.rout+2?[0,1]:[0,-1],fr:t=>v<.2&&t>T.hit&&t<T.rout,fl:!cp&&(r==1||r==8||r==15)&&q%9==(r==8?1:5)?'#b5101a':0})}
 for(let s=0;s<2;s++)for(let i=0;i<20;i++){const c=i%4,r=i/4|0,x=(s?908:128)+(c-1.5)*20+j(4),y=1095+r*25+j(4),k=[[-9,x+(s?-60:60),y+600],[T.q1,x,y+500],[T.q1+4,x,y+165],[T.down,x,y+165],[T.down+3.6,x,y],[T.hit-1.7,x,y],[T.hit+.4,x+(s?-22:42),y-150],[T.rout+R()*.4,x+(s?-22:42),y-150],[T.rout+3+R(),560+(s?200:-200)+j(60),1330],[T.rout+5.4+R(),560+j(260),1600]];
  U.push({s:'q',v:i%4,k,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>t>T.hit&&t<T.rout})}
 // мусульмане: 311 пеших + 2 всадника
 const MC=39,MR=8;for(let r=0;r<MR;r++)for(let q=0;q<MC;q++){const u=q/(MC-1)*2-1,v=r/(MR-1),x=540+u*245+j(),y=722+v*76+j()+wav(u),jj=R(),cx=580+u*175+j(),cy=434+v*88+j(),
  k=[[-9,620,1700],[T.sw-.02,620,1700],[T.sw-.01,620+u*50,150+v*60],[T.sw+3+jj*.6,cx,cy],[T.wells,cx,cy],[T.wells+2+jj,cx,cy+(v>.5?44:0)],[T.line-1.6,cx,cy+(v>.5?44:0)],[T.line+2+jj*.5,x,y],[T.rout,x,y+4],[T.rout+2.8+jj,540+u*285+j(40),905+v*85+j(30)],[L[13]+3+jj,540+u*285+j(24),v<.5?870+v*60+j(14):1105+v*40+j(20)]];
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.25,die:R()<.045?T.hit+.8+R()*(T.rout-T.hit-.6):1e9,ph:R()*7,face:(t,x,y)=>t>L[13]+2&&y>1060?[0,-1]:[0,1],fr:t=>t>T.hit&&t<T.rout&&v>.6,fl:r==1&&q==15?'#12a077':(r==1&&q%9==4&&q!=13)||(r==5&&q%9==0)?'#0f8a67':0})}
 for(let i=0;i<2;i++){const x=i?836:246;U.push({s:'h',v:i+1,k:[[-9,620,1700],[T.sw-.02,620,1700],[T.sw-.01,620,150],[T.sw+3.4,i?800:360,470],[T.line-1.6,i?800:360,470],[T.line+2,x,760],[T.rout,x,760],[T.rout+3,x,960]],d:0,die:1e9,ph:i*3,face:()=>[0,1],fr:t=>t>T.hit&&t<T.rout})}
}
const bg=(im)=>{ST(1,0,0,1,0,0);A(1);g.drawImage(im,0,0)};
function dash(P,s,al){if(al<=0)return;A(al);g.strokeStyle='#ffe9b8';g.lineWidth=3;g.setLineDash([9,8]);g.beginPath();curve(P,s).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([]);A(1)}
function fire(x,y,t,al){if(al<=0)return;A(al);const r=34+4*Math.sin(t*9+x),G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,190,90,.75)');G.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);for(const[o,c,h]of[[-3,'#ff8a2a',9],[3,'#ff8a2a',8],[0,'#ffe08a',12]]){g.fillStyle=c;g.beginPath();g.moveTo(x+o-3,y+3);g.quadraticCurveTo(x+o-3,y-3,x+o+Math.sin(t*11+o)*2,y-h);g.quadraticCurveTo(x+o+4,y-2,x+o+3,y+3);g.fill()}A(1)}
function under(t){const L=T.L;CFG.date=(t<L[6]-.28?'':'17 ')+'РАМАЗАН · ҺИЖРИ 2';
 if(t<T.c1){bg(IMG.reg);
  dash(RC.old,1,win(t,L[0]+7.2,L[1]-.2)*.8);
  const a0=ss(0,6.6,t)*.55+ss(L[0]+6.6,L[1]-.4,t)*.45;if(t<L[2]-.2)party(t,RC.cara,.42+a0*.58,CAR,1,.42,t<L[1]-.4);
  const m=ss(L[1]+.3,L[2]-.6,t);party(t,RC.mus,.12+m*.62,MUS,win(t,L[1]+.1,T.c1+1),.42,t<L[2]-.6);
  if(t>=L[2]-.2)party(t,RC.flee,.16+ss(L[2]-.4,L[2]+7.4,t)*.8,CAR.map(q=>[q[0],q[1],q[2]*.36,q[3],q[4]]),1,.42,1);
  const q=ss(L[2]+3.6,L[2]+5,t)*.32+ss(L[2]+6.7,T.c1+.4,t)*.62;party(t,RC.qur,.2+q,QUR,win(t,L[2]+3.2,T.c1+1),.42,1);return}
 if(t<T.sw){bg(IMG.wadi);const O=CNC.slice().sort((a,b)=>a[1]-b[1]);for(const[x,y,f,v,ph]of O){ST(.62*f,0,0,.62,x,y+Math.sin(t*1.3+ph)*.7);g.drawImage(SPR.m[v][2][1],-32,-52,64,64)}
  for(const[x,y,v]of[[560,330,0],[592,322,1],[846,332,2],[812,322,0]]){ST(.62*(x>700?-1:1),0,0,.62,x,y);g.drawImage(CML[''][v][1],-32,-52,64,64)}ST(1,0,0,1,0,0);return}
 // водоём из камней (хауыз) и засыпанные дальние колодцы
 const h=ss(T.wells+.3,T.wells+2.2,t);if(h>0){A(h);el(g,HX+3,HY+4,33,15,'rgba(20,10,2,.45)');el(g,HX,HY,31,14,'#a8916c');el(g,HX,HY,25,10,'#123f52');el(g,HX-4,HY-1,17*h,5,'#2f7f97');for(let i=0;i<18;i++){const b=i*.349;el(g,HX+Math.cos(b)*28,HY+Math.sin(b)*12,4,2.8,i%2?'#cbb48b':'#8f7a58')}A(1)}
 const a=win(t,L[11]-.4,T.rout,1);if(a>0){const G=g.createRadialGradient(540,740,20,540,740,430);G.addColorStop(0,`rgba(255,240,190,${.42*a*(.9+.1*Math.sin(t*2))})`);G.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=G;g.fillRect(0,300,W,900)}}
function fx(t){const L=T.L;if(t<T.sw)return;
 // костры ночью
 const n=ss(L[5]-.2,L[5]+1.1,t)*(1-ss(L[6]-.3,L[6]+1.2,t));if(n>0){A(1);g.fillStyle=`rgba(8,16,44,${.5*n})`;g.fillRect(0,0,W,1500);for(const[x,y]of[[440,1300],[560,1330],[690,1295],[320,1320],[800,1325]])fire(x,y,t,n);
  const w=win(t,L[5]+.7,L[5]+5.2,.7);if(w>0){g.strokeStyle='rgba(190,215,245,.5)';g.lineWidth=2;for(let i=0;i<260;i++){const q=(t*1.9+hs(i))%1,x=hs(i+Math.floor(t*1.9+hs(i))*7)*1180-20,y=270+q*1190;A(w*(.35+.65*hs(i+9)));g.beginPath();g.moveTo(x,y);g.lineTo(x-7,y+34);g.stroke()}A(1)}
  // звёздный отблеск после дождя
 }
 // Асуад: рывок к воде, Хамза перехватывает
 if(t>T.asw&&t<T.a1-1.7){const s=ss(T.asw+.3,T.a1-1.8,t);token(HX+34,mix(1110,1030,s),0,Math.PI+.62,cl((t-T.asw)/.3),0,t)}
 if(t<T.aEnd+1.3)duels(t,T.A.map(d=>({...d,py:1030})));
 // трое курайшитов вызывают; трое ансаров выходят и возвращаются
 [330,540,750].forEach((x,i)=>{if(t>T.chal&&t<T.out+i*.15+.3)token(x+34,mix(1110,DY,ss(T.chal+i*.15,T.chal+2+i*.15,t)),0,Math.PI+.62+.25*Math.sin(t*3+i),cl((t-T.chal)/.3),0,t);
  if(t>T.ans-.3&&t<L[9]+.3)token(x-34,mix(745,DY-6,ss(T.ans+i*.12,T.ans+1.7+i*.12,t)*(1-ss(T.ansB,T.ansB+1.5,t))),1,-.62,Math.min(cl((t-T.ans+.3)/.3),cl((T.ansB+1.5-t)/.3)),0,t)});
 duels(t,T.D);
 dust(t,34,220,820,1010,170,.22*win(t,T.adv,T.hit+.8,.6));dust(t,34,260,800,850,60,.18*win(t,T.hit,T.rout+1,.8));dust(t,46,220,860,1200,240,.26*win(t,T.rout+.4,T.rout+6,.9));
 if(t>T.hit&&t<T.rout)sparks(t,24,i=>[mix(300,780,hs(i)),826+(hs(i+3)-.5)*22]);
 volley(t,T.adv+1.7,T.hit-.2,26,i=>[mix(310,770,hs(i)),770],i=>[mix(250,800,hs(i)),1000+hs(i+2)*110],'#3cc7a0');volley(t,T.hit,T.rout,10,i=>[mix(310,770,hs(i)),750],i=>[mix(250,800,hs(i)),930+hs(i+2)*60],'#3cc7a0');volley(t,T.hit-2,T.rout,10,i=>[mix(260,800,hs(i)),960],i=>[mix(320,760,hs(i)),745],'#e0523c')}
function over(t){const L=T.L,M=(x,y,...r)=>{const[a,b]=at(x,y);mark2(a,b,...r)},G=(x,y,...r)=>{const[a,b]=at(x,y);tag(a,b,...r)},P=a=>a.map(p=>at(...p)),e=T.c1-.35;
 if(t<T.c1){
  G(690,470,'МӘДИНА',null,win(t,.4,e));G(500,690,'БӘДІР',null,Math.max(win(t,1.2,L[1]-.4),win(t,L[2]+1.4,e)));
  G(330,300,'ШАМ ЖАҒЫ',null,win(t,.6,L[0]+4.4));G(200,1010,'ҚЫЗЫЛ ТЕҢІЗ',null,Math.max(win(t,.4,L[1]-.4),win(t,L[2]+1.4,e)));G(790,1240,'МЕККЕ',null,win(t,L[2]+1.2,e));
  {const p=along(RC.cara,.42+(ss(0,6.6,t)*.55+ss(L[0]+6.6,L[1]-.4,t)*.45)*.58);M(p[0],p[1],96,'ҚҰРАЙЫШ КЕРУЕНІ',RED,win(t,L[0]+4.6,L[1]-.3),'Шамнан Меккеге қайтып барады')}
  {const p=along(RC.mus,.12+ss(L[1]+.3,L[2]-.6,t)*.5);M(p[0],p[1],150,'МҰСЫЛМАНДАР',GRN,win(t,L[1]+1.2,L[2]-.5),'≈313 адам · 2 ат · 70 түйе')}
  tag(540,1300,'БІР ТҮЙЕГЕ — ҮШ АДАМ','кезектесіп мінді',win(t,L[1]+8.9,L[2]-.3));
  {const p=along(RC.flee,.16+ss(L[2]-.4,L[2]+7.4,t)*.8);const q=at(p[0]-8,p[1]-4);tag(Math.max(120,q[0]-190),q[1]+40,'ӘБУ СУФИЯН','Керуенбасы',win(t,L[2]+.7,L[2]+4.7),...q)}
  route(P(RC.flee),ss(L[2]+.3,L[2]+4.4,t),win(t,L[2]+.3,L[2]+5),'#f0b46a',9);
  {const q=ss(L[2]+3.6,L[2]+5,t)*.32+ss(L[2]+6.7,T.c1+.4,t)*.62,p=along(RC.qur,.2+q);M(p[0]+4,p[1],-84,'ӘБУ ЖӘҺІЛ',RED,win(t,L[2]+4.9,e),t<L[2]+6.9?'Кері қайтпады':'≈1000 жауынгер')}
 }else if(t<T.sw){
  tag(540,392,'САХАБАЛАР КЕҢЕСІ','Мұһажірлер мен ансарлар',win(t,L[3]+.3,T.sw-.4));
  M(608,392,-96,'МИҚДАД ИБН АМР (р.а.)',GRN,win(t,L[3]+4,L[3]+11),'Мұһажірлерден');
  M(792,416,-96,'САҒД ИБН МҰҒАЗ (р.а.)',GRN,win(t,L[3]+11,T.sw-.35),'Ансарлардың көсемі');
  tag(540,1190,'«ОҢЫҢДА ДА, СОЛЫҢДА ДА,','АЛДЫҢДА ДА, АРТЫҢДА ДА СОҒЫСАМЫЗ»',win(t,L[3]+5.2,L[3]+10.8));
  tag(540,1190,'«ТЕҢІЗГЕ ТҮССЕҢ ДЕ, БІРГЕ ТҮСЕМІЗ»',null,win(t,L[3]+12,T.sw-.35));
 }else{
 {const a=win(t,T.sw+.4,T.sw+3.6);route([[620,330],[610,390],[590,440]],ss(T.sw+.4,T.sw+2,t),a,undefined,18)}
 G(830,352,'МӘДИНА ЖАҒЫ',null,win(t,T.sw+.4,L[4]+1.8));
 G(560,1345,'МЕККЕ ЖАҒЫ',null,Math.max(win(t,T.sw+.5,T.q1-.3),win(t,T.rout+.9,L[13]+1)));
 G(560,700,'БӘДІР ҚҰДЫҚТАРЫ',null,win(t,L[4]+4.6,L[5]-.3));
 M(700,470,-74,'ХУБАБ ИБН МҮНЗИР (р.а.)',GRN,win(t,L[4]+1.9,L[4]+5.8),'Құдықтарды иеленуге кеңес берді');
 M(HX,HY,70,'СУ ҚОЙМАСЫ (ХАУЫЗ)','#7fd6f0',win(t,T.wells+2.2,L[5]-.2));
 G(560,1215,'ҚҰРАЙЫШ ЛАГЕРІ',null,win(t,L[5]+.9,L[6]-.4));
 G(540,900,'АЛЛА ЖАҢБЫР ЖАУДЫРДЫ','«Әнфал» сүресі, 11-аят',win(t,L[5]+1,L[5]+4.6));
 // построение
 {const x=540+(15/38*2-1)*245;M(x,742,-104,'МҰСҒАБ ИБН УМАЙР (р.а.)',GRN,win(t,L[6]+2.4,L[6]+7.3),'Туды ұстаушы')}
 M(836,760,-96,'МИҚДАД (р.а.)',GRN,win(t,L[6]+4,L[7]-.3),'Салт атты');
 {const a=win(t,T.down+.3,T.down+3.9);for(const x of[330,540,750])fat(line(x,1240,x,1110,Math.max(.2,ss(T.down+.3,T.down+3.4,t))),a*.95,20,'#e8674f')}
 G(500,1365,'АҚАНҚАЛ ТӨБЕСІ',null,win(t,L[6]+5,L[7]-.3));
 M(560,mix(1290,1130,ss(T.down,T.down+4,t)),96,'ӘБУ ЖӘҺІЛ',RED,win(t,T.down+1.2,L[7]-.3),'Құрайыш қолбасшысы');
 tag(540,560,'ХАЛИД ИБН УӘЛИД','бұл шайқаста болған жоқ',win(t,L[6]+7.5,L[7]-.3));
 // Асуад
 M(HX+34,mix(1110,1030,ss(T.asw+.3,T.a1-1.8,t)),62,'ӘСУӘД',RED,win(t,T.asw+.4,T.a1-1.6),'Судан ішуге ант етті');
 M(HX,HY-4,-150,'МҰСЫЛМАНДАРДЫҢ СУЫ','#7fd6f0',win(t,L[7]+1.4,T.a1-1.9));
 duelNames(t,T.A);
 // вызов
 {const s=win(t,T.chal+1.6,T.out+.1),N=['ШӘЙБА','УӘЛИД','УТБА'];[330,540,750].forEach((x,i)=>M(x+34,DY,66,N[i],RED,s))}
 {const s=win(t,T.ans+1.5,T.ansB+.2),N=['АУУФ (р.а.)','МҰҒАУУИЗ (р.а.)','АБДУЛЛА (р.а.)'],Q=['Харис ұлы','Харис ұлы','Рауаха ұлы'];[330,540,750].forEach((x,i)=>M(x-34,DY-6,-78,N[i],GRN,s,Q[i],19))}
 tag(540,400,t<T.ans?'ҚҰРАЙЫШ ЖЕКПЕ-ЖЕККЕ ШАҚЫРДЫ':t<T.out-.3?'АНСАРЛАРДЫҢ ҮШ ЖІГІТІ ШЫҚТЫ':'ШАЙҚАС АЛДЫНДАҒЫ ЖЕКПЕ-ЖЕК',null,win(t,T.chal,T.back-.7));
 tag(540,1290,'«БІЗГЕ ӨЗ ТУЫСТАРЫМЫЗ ШЫҚСЫН»',null,win(t,L[8]+7,T.out));
 duelNames(t,T.D);
 {const[x,y]=at(716,DY);tag(x,y-150,'УБАЙДА АУЫР ЖАРАЛАНДЫ','Кейін шаһид болды (р.а.)',win(t,L[9]+7.2,T.back-.7))}
 // бой
 {const a=win(t,T.adv+.4,T.adv+2);for(const x of[330,540,750])fat(P(line(x,1070,x,960,Math.max(.2,ss(T.adv+.4,T.adv+1.6,t)))),a*.95,20,'#e8674f')}
 {const a=win(t,T.hit-1.7,T.hit+.5);for(const x of[330,540,750])fat(P(line(x,1010,x,890,Math.max(.2,ss(T.hit-1.7,T.hit,t)))),a*.95,20,'#e8674f')}
 tag(540,600,'АЛДЫМЕН — ЖЕБЕ','Сап бұзылған жоқ',win(t,L[10]+3,T.hit-.4));
 M(380,775,-104,'ХАМЗА (р.а.)',GRN,win(t,T.hit+.2,L[11]-.1));M(690,775,-104,'ӘЛИ (р.а.)',GRN,win(t,T.hit+.2,L[11]-.1));
 G(540,560,'АЛЛАНЫҢ КӨМЕГІ','«Әнфал» сүресі, 9-аят',win(t,L[11]+.3,L[11]+3.6));
 {const s=ss(T.um0,T.um1-.6,t),y=mix(800,872,s);M(500,y,-120,'УМАЙР ИБН ХУМАМ (р.а.)',GRN,win(t,L[11]+4,L[12]-.2),t>T.um1+.2?'Шаһид болды':'Құрмасын тастап, алға ұмтылды')}
 {const a=win(t,L[12]+.2,T.jahl+1.6);M(560,925,96,'ӘБУ ЖӘҺІЛ',RED,a,t>T.jahl?'Құлады':'Құрайыш қолбасшысы')}
 M(545,850,-130,'ЕКІ ЖАС АНСАР',GRN,win(t,L[12]+.1,T.jahl+1.6),'Мұғаз ибн Амр, Мұғаз ибн Афра (р.а.)');
 M(690,930,86,'УМӘЙЯ ИБН ХАЛАФ',RED,win(t,L[12]+4.6,T.rout+.4),t>T.uma?'Қаза тапты':'Билалды (р.а.) азаптаған');
 M(640,850,-110,'БИЛАЛ (р.а.)',GRN,win(t,L[12]+4.6,T.rout+.4));
 {const a=win(t,T.rout+.5,T.rout+3.4);for(const x of[360,540,720])fat(P(line(x,1040,x,1220,Math.max(.2,ss(T.rout+.5,T.rout+2.6,t)))),a*.95,20)}
 tag(540,955,'ТҰТҚЫНДАР','≈70 адам',win(t,L[13]+1.8,L[13]+3.8));tag(540,800,'БӘДІР ШАҺИДТЕРІ (р.а.)','14 сахаба',win(t,L[13]+3.9,L[13]+6));
 tag(540,955,'ЖАЗУ ҮЙРЕТКЕН ТҰТҚЫН — АЗАТ','Мүснәд Ахмад',win(t,L[13]+6.2,L[14]-.2));tag(540,620,'ЖЕҢІС — ТЕК АЛЛАДАН','«Әнфал» сүресі, 10-аят',win(t,L[14]+.3,TL.end-.1))}
 // мягкая смена карты
 for(const s of[T.c1,T.sw]){const k=1-Math.abs(t-s)/.32;if(k>0){A(k*1.15);g.fillStyle='#050508';g.fillRect(0,256,W,1180);A(1)}}}
