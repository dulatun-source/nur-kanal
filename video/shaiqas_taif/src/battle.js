// Таиф, 8 г. х. (Акрам, гл. 9 и карта 6; Ибн Хишам; Бухари). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'ТАИФ ҚОРШАУЫ',year:'630 ЖЫЛ',date:'ШӘУУӘЛ · ҺИЖРИ 8',north:'up',scale:.5,
 cam:t=>{const L=T.L,q=ss(L[4]-.5,L[4]+.7,t),b=ss(L[3]-.5,L[3]+.7,t);return[ss(L[2]-.3,L[2]+1,t)*(1-ss(L[5]+.1,L[5]+1.3,t)),mix(mix(1.6,1.45,b),1.75,q),mix(mix(490,540,b),470,q),mix(mix(890,850,b),905,q)]},
 sides:[{name:'САҚИФ',text:'САНЫ БЕЛГІСІЗ',n:0,loss:()=>0},{name:'МҰСЫЛМАНДАР',n:12000,loss:t=>4*ss(T.sh,T.L[1]+8,t)+3*ss(T.iron+1,T.L[5],t)+5*ss(T.L[5]+2.4,T.L[5]+4.6,t)}],
 card:{date:'630 ЖЫЛ  |  ҺИЖРИ 8 ЖЫЛ',sub:'КЕЙДЕ САБЫР ҚЫЛЫШТАН КҮШТІ',arSize:58,arGap:84,ar:['إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ','وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًا'],
  tr:['«Алланың жәрдемі мен жеңіс келгенде','және адамдардың топ-топ болып Алланың','дініне кіріп жатқанын көргеніңде…»'],ref:'«Насыр» сүресі, 1–2-аяттар',src:'Дереккөз: Бұхари, Ибн Һишам; А. И. Акрам, «Алланың қылышы»'}};
const CX=470,CY=640,RX=235,RY=165,VN=16,PV=Array.from({length:VN+1},(_,i)=>{const a=(i+.5)*2*Math.PI/VN;return[CX+Math.cos(a)*RX,CY+Math.sin(a)*RY]});
const wallAt=s=>{s=((s%VN)+VN)%VN;const i=Math.floor(s),f=s-i;return[mix(PV[i][0],PV[i+1][0],f),mix(PV[i][1],PV[i+1][1],f)-24]};   // точка на гребне стены; 3.5 — над воротами
const RG=(a,k=0)=>[CX+Math.cos(a)*(RX+112+k),CY+34+Math.sin(a)*(RY+128+k*.8)],GATE=[470,806],J0=i=>hs(i+5),OUT=[1190,1055];
const CAT=[735,985];
function setup(L,E){Object.assign(T,{in:L[0]+3,arr:L[0]+5.6,cmp:L[1]+1.6,ring:L[1]+2,sh:L[1]+5,mv:L[1]+6.4,mv2:L[2]+.6,ch:L[2]+.9,ch2:L[2]+2.6,chb:L[2]+8.4,cat:L[3]+.6,tst:L[4]+.2,tst2:L[4]+4.3,iron:L[4]+4.8,burn:L[4]+5.9,go:L[5]+.7,con:L[6]+.5,del:L[6]+.2});
 const j=(a=6)=>(R()-.5)*a,el=(x,y,a,b)=>{const q=R()*6.28,r=Math.sqrt(R());return[x+Math.cos(q)*r*a,y+Math.sin(q)*r*b]};
 // защитники: входят в ворота и встают на стену
 for(let i=0;i<168;i++){const s=(i/168*VN+3.5),[wx,wy]=wallAt(s+R()*.06),J=R(),first=i%3==0,road=[[-80,985],[120,968],[300,915],[440,868],[470,812]],st=L[0]-2.4+(i/168)*6+J*.6,k=first?[[-9,wx,wy]]:[...road.map(([x,y],n)=>[st+n*1.05,x+j(26)*(n<4?1:.3),y+j(24)*(n<4?1:.2),1]),[st+4.35,470,770],[Math.max(st+6.2,st+4.4+Math.hypot(wx-470,wy-770)/110),wx,wy]];
  const front=Math.sin((((s%VN)+.5)/VN)*2*Math.PI)>.2,u={s:'p',v:R()*4|0,k,d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[x-CX,(y-CY+24)*1.4],fr:t=>front&&(t>T.sh-.2&&t<T.mv2||t>T.iron-1.6&&t<T.go),fl:i%12==5?['#b5101a','#8a1f4a','#8f5a12'][i%3]:0};
  const c=T.con+.3+J*2.6;u.k.push([c,wx,wy],[c+.001,wx,1700]);U.push(u);U.push({s:'m',v:R()*3|0,k:[[-9,wx,1700],[c,wx,1700],[c+.001,wx,wy]],d:0,die:1e9,ph:u.ph,face:u.face,fl:i%12==5?'#12a077':0})}
 T.ml={k:[[-9,...wallAt(3.1)]],d:0};T.ab={k:[[-9,...wallAt(3.95)]],d:0};
 {const ps=[...[[-80,985],[120,968],[300,915],[440,868],[470,812]]].map(([x,y],n)=>[L[0]+.2+n*1.0,x,y,1]);U.push({s:'q',v:1,k:[...ps,[L[0]+4.3,470,770],[L[0]+4.32,470,1700]],d:0,die:1e9,ph:1,face:()=>[1,0]});T.mr={k:[...ps,[L[0]+4.3,470,790]],d:0}}
 // кольцо осады
 const N1=176;for(let i=0;i<N1;i++){const r=i%4,q=(i/4|0)/(N1/4),J=R(),a0=.35,sg=q<.5?1:-1;let a=sg>0?a0+q*2*Math.PI*1.0:a0-(q-.5)*2*Math.PI;if(Math.abs(Math.sin(a)-1)<.012)a+=.16*sg;const kk=r*13+j(5),n=Math.max(1,Math.ceil(Math.abs(a-a0)/.2)),t1=T.ring+Math.abs(a-a0)*.42,k=[[-9,OUT[0]+J*60,OUT[1]+j(80)],[T.arr+J*.8+q*.4,OUT[0],OUT[1]+j(70)]],p0=RG(a0,kk);k.push([T.arr+1.8+J*.8,...p0,1]);
  for(let z=1;z<=n;z++){const g=mix(a0,a,z/n);k.push([mix(T.arr+1.9+J*.8,t1+1.4+J*.4,z/n),...RG(g,kk),1])}const[rx,ry]=[k[k.length-1][1],k[k.length-1][2]];
  k.push([T.go+J*.5+Math.abs(a-a0)*.12,rx,ry]);for(let z=n-1;z>=0;z--){const g=mix(a0,a,z/n);k.push([T.go+.6+J*.6+Math.abs(a-a0)*.12+(n-z)*.16,...RG(g,kk+6),1])}k.push([T.go+2.6+J*.8+Math.abs(a-a0)*.7,OUT[0]+J*60,OUT[1]+j(70)]);
  U.push({s:'m',v:R()<.1?3:R()*3|0,k,d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[CX-x,CY-y],fr:t=>r<1&&t>T.sh&&t<T.mv2&&Math.sin(a)>.2,fl:r==2&&(i>>2)%7==3?['#12a077','#1fb3b0','#7fae2c','#2f9e5a'][(i>>2)%4]:0})}
 // лагерь: сначала у самой стены, потом дальше
 for(let i=0;i<150;i++){const cav=i<18,[x,y]=el(690,935,128,52),[x2,y2]=el(700,1195,185,58),J=R(),hit=!cav&&i%30==7,k=[[-9,OUT[0]+J*80,OUT[1]+j(80)],[T.arr-.4+J*1.2,OUT[0],OUT[1]+j(80)],[T.cmp+J*1.1,x,y],[T.mv+J*.7,x,y],[T.mv2+J*.8,x2,y2],[T.go+.6+J*1.4,x2,y2],[T.go+4.4+J*2,OUT[0]+J*60,OUT[1]+j(80)]];
  U.push({s:cav?'h':'m',v:R()*3|0,k,d:0,die:hit?T.sh+.5+R()*1.6:1e9,ph:R()*7,face:(t,a,b)=>[CX-a,CY-b],fl:i%24==20?['#12a077','#1fb3b0'][i%2]:0})}
 // Халид вызывает на поединок
 T.kh={s:'h',v:1,d:0,die:1e9,ph:2,face:()=>[-.1,-1],k:[[-9,1190,1050],[T.arr,1190,1050],[T.cmp+.4,600,985],[T.mv,600,985],[T.ch,560,1040],[T.ch2,470,915],[T.chb,470,915],[T.chb+1.8,325,1000],[T.go+1,325,1000],[T.go+5.4,960,1062],[E,985,1062]]};U.push(T.kh);
 // Салман у камнемёта и расчёт
 for(let i=0;i<9;i++){const x=CAT[0]+[-46,-34,38,50,62,30,-58,8,74][i],y=CAT[1]+[26,40,30,14,34,46,8,50,2][i];const u={s:'m',v:i%3,k:[[-9,x,1700],[T.cat-1.2,x,1700],[T.cat-1.18,x+10,y+170],[T.cat+.3+i*.06,x,y],[T.go+.4,x,y],[T.go+3+i*.1,OUT[0],OUT[1]]],d:0,die:1e9,ph:R()*7,face:()=>[-1,-.7]};if(!i)T.sl=u;U.push(u)}
 // люди под щитом
 for(let i=0;i<8;i++){const ox=(i%2?1:-1)*(13+j(3)),oy=(i>>1)*17-24,J=R(),bk=[470+(i%2?1:-1)*(50+J*70),1060+J*50];U.push({s:'m',v:i%3,k:[[-9,470+ox,1700],[T.tst-.8,470+ox,1700],[T.tst-.78,470+ox,1190+oy],[T.tst,470+ox,1075+oy],[T.tst2,470+ox,862+oy],[T.burn+J*.3,470+ox,862+oy],[T.burn+1.6+J*.8,...bk],[T.go+1,...bk],[T.go+4.4+J,OUT[0],OUT[1]]],d:0,die:i==5?T.burn+.9:1e9,ph:R()*7,face:()=>[0,-1]})}
 // посольство сакиф: выходит уже с миром
 for(let i=0;i<12;i++){const x=470+(i%3-1)*17,J=i/12|0,r=i/3|0;U.push({s:'m',v:i%3,k:[[-9,x,1700],[T.del+r*.25,x,1700],[T.del+r*.25+.02,470,800],[T.del+1+r*.25,x,850+j(4)],[T.del+4.6+r*.25,x+120,985],[E,x+190,1010-r*16]],d:0,die:1e9,ph:R()*7,face:()=>[1,.4],fl:i==4?'#12a077':0})}
}
// шатры лагеря
const TENT=Array.from({length:15},(_,i)=>[(i%5-2)*56+(hs(i)-.5)*22,((i/5|0)-1)*36+(hs(i+9)-.5)*12]);
function tents(x0,y0,al,kx){if(al<=0)return;for(const[a,b]of TENT){const x=x0+a*kx,y=y0+b,w=15;A(al*.5);g.fillStyle='#140a04';g.beginPath();g.moveTo(x-w,y+w*.8);g.lineTo(x+w*2.2,y+w*1.3);g.lineTo(x+w,y);g.fill();A(al);g.fillStyle='#8f8a5e';g.beginPath();g.moveTo(x-w,y+w*.8);g.lineTo(x,y-w);g.lineTo(x+w*.25,y+w*.8);g.fill();g.fillStyle='#4f4d34';g.beginPath();g.moveTo(x,y-w);g.lineTo(x+w,y+w*.8);g.lineTo(x+w*.25,y+w*.8);g.fill()}A(1)}
const SHOT=[0,1,2];
function under(t){tents(690,935,win(t,T.cmp+.3,T.mv+1.2,.6),.86);tents(700,1200,win(t,T.mv2,T.go+2.4,.7),1.3)}
const ln=(x,y,a,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
function catapult(t){const al=win(t,T.cat,T.go+1.6,.6);if(al<=0)return;const[x,y]=CAT;let q=0;for(const i of SHOT){const s=T.cat+2.3+i*2.1;if(t>s-.05&&t<s+1.7)q=t<s+.16?cl((t-s+.05)/.2):1-ss(s+.5,s+1.7,t)}
 A(al);g.lineCap='round';g.fillStyle='rgba(16,8,2,.45)';g.beginPath();g.ellipse(x+14,y+18,56,15,0,0,7);g.fill();for(const[o,c]of[[-1,'#4a2f18'],[1,'#6d4826']]){const Y=y+o*9;ln(x-40,Y+10,x+42,Y+10,7,c);ln(x-20,Y+10,x+2,Y-40,6,c);ln(x+26,Y+10,x+2,Y-40,6,c)}ln(x+2,y-50,x+2,y-30,6,'#8a5e34');for(const e of[-30,30]){g.fillStyle='#3a2412';g.beginPath();g.arc(x+e,y+22,9,0,7);g.fill();g.fillStyle='#8a5e34';g.beginPath();g.arc(x+e,y+22,4,0,7);g.fill()}
 const a=mix(.42,-2.35,q),X=x+2,Y=y-40,bx=X+Math.cos(a)*62,by=Y+Math.sin(a)*62;ln(X-Math.cos(a)*24,Y-Math.sin(a)*24,bx,by,6.5,'#a0713e');g.fillStyle='#5b5750';g.fillRect(X-Math.cos(a)*24-10,Y-Math.sin(a)*24-5,20,18);if(q<.3){g.fillStyle='#b9b2a4';g.beginPath();g.arc(bx,by-5,7,0,7);g.fill()}g.lineCap='butt';A(1);
 SHOT.forEach(i=>{const s=T.cat+2.4+i*2.1,p=(t-s)/1.1,[ex,ey]=[[600,752],[560,782],[640,735]][i];if(p>0&&p<1){const f=v=>[mix(x-40,ex,v),mix(y-86,ey,v)-Math.sin(v*3.14)*120];for(let z=5;z>=0;z--){const[u,v]=f(Math.max(0,p-z*.035));A((1-z/6)*(z?.35:1));g.fillStyle=z?'#e8dcc2':'#cfc7b6';g.beginPath();g.arc(u,v,8-z*.8,0,7);g.fill()}A(1)}
  if(p>=1&&p<2.4){const e=(p-1)/1.4;for(let z=0;z<26;z++){const b=hs(z+i*31)*6.28,r=(6+hs(z+3)*46)*Math.sqrt(e);A((1-e)*.9);g.fillStyle=z%3?'#d9b988':'#7a5a38';g.beginPath();g.arc(ex+Math.cos(b)*r,ey+Math.sin(b)*r*.6+e*e*20,1.5+hs(z+7)*3,0,7);g.fill()}A(1);dust(t,8,ex-26,ex+26,ey,20,.4*(1-e))}})}
function shield(t){const al=win(t,T.tst-.3,T.go+.4,.4);if(al<=0)return;const y=mix(1075,862,ss(T.tst,T.tst2,t)),x=470,b=ss(T.burn-.4,T.burn+1.6,t);A(al);g.fillStyle='rgba(16,8,2,.45)';g.fillRect(x-26,y-30,68,80);
 const G=g.createLinearGradient(x-32,0,x+32,0);G.addColorStop(0,b>.5?'#3a2413':'#8a5630');G.addColorStop(.5,b>.5?'#5a3518':'#b87c48');G.addColorStop(1,b>.5?'#241407':'#6a3d1f');g.fillStyle=G;g.beginPath();g.moveTo(x-30,y-40);g.quadraticCurveTo(x,y-50,x+30,y-40);g.lineTo(x+33,y+36);g.quadraticCurveTo(x,y+30,x-33,y+36);g.fill();g.strokeStyle='#2e1a0b';g.lineWidth=2.4;g.stroke();for(let i=1;i<4;i++)ln(x-30,y-40+i*19,x+30,y-40+i*19,1.4,'rgba(40,20,8,.6)');ln(x,y-45,x,y+32,2,'rgba(40,20,8,.6)');
 for(const[u,v]of[[-16,-20],[13,-6],[-9,14]]){g.fillStyle='rgba(240,225,195,.35)';g.beginPath();g.ellipse(x+u,y+v,8,5,.4,0,7);g.fill()}A(1);
 // раскалённое железо и огонь
 for(let i=0;i<9;i++){const s=T.iron-.1+i*.24,p=(t-s)/.55;if(p>0&&p<1){const u=mix(470+(i%5-2)*13,x+(hs(i)-.5)*44,p),v=mix(768,y-24+hs(i+3)*44,p)-Math.sin(p*3.14)*26;const Q=g.createRadialGradient(u,v,0,u,v,17);Q.addColorStop(0,'rgba(255,190,80,.95)');Q.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=Q;g.fillRect(u-17,v-17,34,34);g.fillStyle='#fff0b8';g.fillRect(u-5,v-3,10,6)}}
 const f=win(t,T.iron+.7,T.go+.3,.8);if(f>0)for(let i=0;i<34;i++){const z=(t*1.5+hs(i))%1,u=x+(hs(i+3)-.5)*56+Math.sin(t*6+i)*3,v=y+30-hs(i+8)*66-z*38,r=(1-z)*13+3;A(f*(1-z)*.85*al);const Q=g.createRadialGradient(u,v,0,u,v,r);Q.addColorStop(0,'rgba(255,236,150,.95)');Q.addColorStop(.45,'rgba(255,130,30,.7)');Q.addColorStop(1,'rgba(200,30,0,0)');g.fillStyle=Q;g.fillRect(u-r,v-r,2*r,2*r)}
 if(f>0)for(let i=0;i<10;i++){const z=(t*.5+hs(i+50))%1,r=14+z*30;A(f*(1-z)*.32);g.fillStyle='#1c1612';g.beginPath();g.arc(x+(hs(i)-.5)*34+z*22,y-30-z*110,r,0,7);g.fill()}A(1)}
function fx(t){const L=T.L;
 dust(t,20,-20,430,950,70,.2*win(t,L[0]+.1,T.arr,.8));dust(t,34,640,1080,1010,130,.22*win(t,T.arr+.2,T.ring+1.4,.8));
 const s=[1.6,2.2,2.7,3.2,3.8,4.4,5,5.5],top=i=>wallAt(mix(1.2,5.8,hs(i)));
 volley(t,T.sh-.3,T.mv2,20,i=>wallAt(mix(.4,3.2,hs(i))),i=>[mix(580,800,hs(i)),mix(895,980,hs(i+5))],'#ff6a50');
 catapult(t);shield(t);volley(t,T.tst+1.4,T.iron,8,top,i=>[mix(400,545,hs(i)),mix(900,1010,hs(i+5))],'#ff6a50');volley(t,T.burn+.4,T.go,14,top,i=>[mix(400,560,hs(i)),mix(930,1060,hs(i+5))],'#ff6a50');
 dust(t,30,560,1060,1090,170,.22*win(t,T.go+.8,L[6],.8));
 // мирный свет над городом
 const w=ss(T.con,T.con+3,t);if(w>0){A(w*.55);const G=g.createRadialGradient(CX,CY,20,CX,CY,300);G.addColorStop(0,'rgba(90,255,190,.42)');G.addColorStop(1,'rgba(90,255,190,0)');g.fillStyle=G;g.fillRect(150,320,640,640);A(1)}}
function over(t){const L=T.L,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},P=(x,y)=>at(x,y);
 tag(470,395,'ТАИФ ҚАМАЛЫ','Сақиф тайпасының қаласы',win(t,.3,L[1]+.2));tag(225,1290,'ЖҮЗІМДІКТЕР',null,win(t,L[0]+.6,L[0]+5.6));
 M(T.mr,112,'МӘЛИК ИБН АУФ',RED,win(t,L[0]+1.8,L[0]+6.4),'Қамалға бекінді');
 tag(860,900,'МҰСЫЛМАН ӘСКЕРІ','Шығыс жақтан келді',win(t,T.arr+.9,L[1]+1.7));
 {const a=win(t,L[1]+.5,T.sh-.5);tag(250,1010,'ӘБУ БӘКІР (р.а.)','Қоршауға жауапты',a)}
 tag(735,1040,'АЛҒАШҚЫ ЛАГЕРЬ','Қабырғаға тым жақын',win(t,L[1]+2.2,T.mv+.6));tag(700,1310,'ЖАҢА ЛАГЕРЬ','Жебе жетпейтін жерде',win(t,T.mv2-.5,L[2]+.6));
 // вызов
 M(T.kh,104,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[2]+.7,L[2]+8.6),'Жекпе-жекке шақырды',24);
 M(T.ab,-96,'АБД ЯЛИЛ',RED,win(t,L[2]+5.7,L[2]+9.1),'Сақиф көсемдерінің бірі');tag(540,370,'«АЗЫҒЫМЫЗ ЖЫЛДАРҒА ЖЕТЕДІ»','Риуаят',win(t,L[2]+6.2,L[2]+9.1));tag(540,370,'ҚАМАЛДАН ЕШКІМ ШЫҚПАДЫ',null,win(t,L[2]+3,L[2]+5.8));
 // камнемёт
 M(T.sl,84,'САЛМАН ФАРИСИ (р.а.)',GRN,win(t,L[3]+.5,L[4]-.2),'Парсы соғыс өнерін білген');{const p=P(CAT[0]+14,CAT[1]-46);tag(p[0]+90,p[1]-70,'МАНЖАНЫҚ','Тас ататын құрал',win(t,L[3]+2,L[4]-.2),p[0]-10,p[1])}
 // щит
 {const y=mix(1075,862,ss(T.tst,T.tst2,t)),p=P(505,y);tag(p[0]+215,p[1],'ТЕРІ ҚАЛҚАН','Сиыр терісінен жасалған',win(t,L[4]+.8,T.iron-.2),p[0],p[1])}
 {const p=P(490,775);tag(p[0]+230,p[1]-130,'ҚЫЗҒАН ТЕМІР','Қақпа үстінен лақтырылды',win(t,T.iron,L[5]-.2),p[0],p[1])}
 // снятие осады
 tag(470,930,'18 КҮН','Қоршау ұзақтығы',win(t,L[5]+.3,L[5]+2.9));tag(470,930,'12 ШАҺИД',null,win(t,L[5]+3,L[5]+5.1));tag(470,930,'АБДУЛЛА ИБН ӘБУ БӘКІР (р.а.)','Жебеден жараланып, кейін қайтыс болды',win(t,L[5]+5.2,L[6]-.1));
 M(T.kh,92,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,T.go+3.4,TL.end-.2));M(T.kh,110,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[3]+1,T.go+.8));
 tag(470,395,'САҚИФ МҰСЫЛМАН БОЛДЫ','Һижраның 9-жылы',win(t,L[6]+1.3,TL.end-.2));}
