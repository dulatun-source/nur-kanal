// Таиф, 8 г. х., полная версия одним файлом (Акрам, гл. 9 и карта 6; Бухари 4325, 4326; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ТАИФ ҚАМАЛЫ',year:'630-ЖЫЛ',date:'ШАЎЎАЛ · ҲИЖРИЙ 8',north:'up',scale:.5,glow:1,img:{reg:'region.jpg'},
 cam:t=>{const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],s=a===b||b[4]?0:ss(a[0],b[0],t);return[1,mix(a[1],b[1],s),mix(a[2],b[2],s),mix(a[3],b[3],s)]},
 sides:[{name:'САҚИФ',text:'САНЫ БЕЛГИСИЗ',n:0,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:12000,loss:t=>4*ss(T.sh,T.L[4],t)+2*ss(T.ex,T.L[7],t)+ss(T.fle+.6,T.fle+1.6,t)+5*ss(T.at+.6,T.at+3,t)}],
 card:{date:'630-ЖЫЛ  |  ҲИЖРИЙ 8-ЖЫЛ',sub:'ГЕЙДЕ САБЫР ҚЫЛЫШТАН КҮШЛИ',arSize:58,arGap:84,ar:['إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ','وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًا'],
  tr:['«Аллаҳтың жәрдеми ҳәм жеңис келгенде','ҳәм адамлардың топ-топ болып Аллаҳтың','динине кирип атырғанын көргениңде…»'],ref:'«Наср» сүреси, 1–2-аятлар',src:'Дәрек: Бухарий, Ибн Ҳишам; А. И. Акрам, «Аллаҳтың қылышы»'}};
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CX=470,CY=640,RX=235,RY=165,VN=16,PV=Array.from({length:VN+1},(_,i)=>{const a=(i+.5)*2*Math.PI/VN;return[CX+Math.cos(a)*RX,CY+Math.sin(a)*RY]});
const wallAt=s=>{s=((s%VN)+VN)%VN;const i=Math.floor(s),f=s-i;return[mix(PV[i][0],PV[i+1][0],f),mix(PV[i][1],PV[i+1][1],f)-24]};   // точка на гребне стены; 3.5 — над воротами
const RG=(a,k=0)=>[CX+Math.cos(a)*(RX+112+k),CY+34+Math.sin(a)*(RY+128+k*.8)],GATE=[470,806],J0=i=>hs(i+5),OUTP=[1190,1055];
const CAT=[735,985];
// обзорная карта
const RF=[[700,410],[760,520],[850,650],[892,820],[900,980],[905,1110]],RA=[[1190,335],[1040,370],[880,430],[790,540],[850,650],[892,820],[900,980],[905,1110]],RJ=[[800,440],[740,520],[650,690],[590,850],[480,990],[420,1030]],
 RT=[[560,850],[640,690],[740,510],[850,640],[892,800],[985,880],[1025,1000],[985,1090],[925,1115]],RB=[[905,1110],[900,980],[892,820],[850,650],[745,520],[650,690],[590,850],[480,990],[420,1030]],RD=[[1190,335],[1040,370],[880,430],[745,520],[650,690],[590,850],[500,965]];
const field=t=>t>=T.c1&&t<T.c2||t>=T.c3,_du=drawUnits;drawUnits=t=>{if(field(t))_du(t)};
let RC,CR,MU,DEL,FOOD;
const spr=(im,x,y,z,rot=0,al=1)=>{if(al<=0)return;A(al);const c=Math.cos(rot)*Math.abs(z),s=Math.sin(rot)*Math.abs(z),f=z<0?-1:1;ST(c*f,s*f,-s,c,x,y);g.drawImage(im,-32,-52,64,64);ST(1,0,0,1,0,0);A(1)};
function setup(L,E){Object.assign(T,{c1:L[3]-.25,c2:sn(13,2)-.25,c3:L[14]-.25,
 arr:L[3]-.6,cmp:L[3]+.3,sh:sn(3,1)-.1,mv:L[4]-.1,mv2:L[4]+1.1,ring:sn(4,1)-.6,ch:L[5]+.4,ch2:L[5]+2,chb:L[5]+8.4,ex:L[6]+.2,ex2:L[6]+6.9,wn:sn(6,1)+1.3,
 cat:L[7]+.2,tst:sn(8,1)+.2,tst2:L[9]-.3,iron:L[9]+.2,burn:L[9]+1.6,fle:sn(9,1)-.3,shx:L[10]+1.4,ds:L[10]+.2,cu:L[11]+.6,cu2:sn(11,1)+.3,n1:sn(12,1)+.5,n2:sn(12,2)+.5,at:sn(12,2)+.5,go:L[13]+.1,del:L[14]+.1,con:L[14]+1.5});
 T.cam=[[0,1,540,828],[L[1],1.03,548,828],[L[2]+1,1.12,590,840],[T.c1-.02,1.14,600,850],[T.c1,1.3,600,800,1],[T.mv+.2,1.3,600,808],[T.ring+.8,1.1,540,830],[L[5]-.4,1.1,530,830],[L[5]+1,1.6,490,890],[L[6]-.3,1.6,490,890],[L[6]+1,1.45,470,850],[L[7]-.2,1.45,480,850],[L[7]+.9,1.45,560,850],[L[8]+.6,1.45,560,850],[L[8]+2.6,1.75,470,905],[L[9]+7.2,1.75,470,905],[L[10]+1,1.45,660,860],[sn(10,1)+1.6,1.45,665,880],[L[11]+.9,1.5,390,950],[L[12]-.1,1.5,400,950],[L[12]+1.2,1.35,545,900],[sn(12,3)+1,1.35,545,900],[L[13]+1.2,1.1,560,830],[T.c2-.02,1.08,560,830],[T.c2,1,540,828,1],[T.c3-.02,1.05,545,828],[T.c3,1.15,530,790,1],[E,1.3,500,740]];
 const j=(a=6)=>(R()-.5)*a,el=(x,y,a,b)=>{const q=R()*6.28,r=Math.sqrt(R());return[x+Math.cos(q)*r*a,y+Math.sin(q)*r*b]};
 const col=(n,w,cv,sp,k='m')=>{const o=[];for(let i=0;i<n;i++)o.push([i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp+R()*.003,((i%w)-(w-1)/2)*9+(R()-.5)*3,R()*7]);return o};
 RC=col(100,5,10,.019,'p');MU=col(120,6,24,.0165);DEL=col(14,2,0,.014);FOOD=Array.from({length:20},(_,i)=>['cl',i%3,(i>>1)*.026,(i%2-.5)*17,i]);
 CR=Array.from({length:60},(_,i)=>[i%5==2?'cl':i%5==0?'m':'p',i%3,(i/4|0)*.03+R()*.004,((i%4)-1.5)*11,R()*7]);
 // защитники на стене
 for(let i=0;i<168;i++){const s=(i/168*VN+3.5),[wx,wy]=wallAt(s+R()*.06),J=R(),front=Math.sin((((s%VN)+.5)/VN)*2*Math.PI)>.2;
  const u={s:'p',v:R()*4|0,k:[[-9,wx,wy]],d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[x-CX,(y-CY+24)*1.4],fr:t=>front&&(t>T.sh-.2&&t<T.mv2||t>T.ex&&t<T.ex2||t>T.iron-1.6&&t<T.fle+2.4||t>T.at-.4&&t<T.at+3),fl:i%12==5?['#b5101a','#8a1f4a','#8f5a12'][i%3]:0};
  const c=T.con+.3+J*2.6;u.k.push([c,wx,wy],[c+.001,wx,1700]);U.push(u);U.push({s:'m',v:R()*3|0,k:[[-9,wx,1700],[c,wx,1700],[c+.001,wx,wy]],d:0,die:1e9,ph:u.ph,face:u.face,fl:i%12==5?'#12a077':0})}
 T.ml={k:[[-9,...wallAt(3.1)]],d:0};T.ab={k:[[-9,...wallAt(3.95)]],d:0};
 // кольцо осады
 const N1=176,ra=T.ring-1.9;for(let i=0;i<N1;i++){const r=i%4,q=(i/4|0)/(N1/4),J=R(),a0=.35,sg=q<.5?1:-1;let a=sg>0?a0+q*2*Math.PI:a0-(q-.5)*2*Math.PI;if(Math.abs(Math.sin(a)-1)<.012)a+=.16*sg;const kk=r*13+j(5),n=Math.max(1,Math.ceil(Math.abs(a-a0)/.2)),t1=T.ring+Math.abs(a-a0)*.42,k=[[-9,OUTP[0]+J*60,OUTP[1]+j(80)],[ra+J*.8+q*.4,OUTP[0],OUTP[1]+j(70)]],p0=RG(a0,kk);k.push([ra+1.8+J*.8,...p0,1]);
  for(let z=1;z<=n;z++){const g=mix(a0,a,z/n);k.push([mix(ra+1.9+J*.8,t1+1.4+J*.4,z/n),...RG(g,kk),1])}const[rx,ry]=[k[k.length-1][1],k[k.length-1][2]];
  k.push([T.go+J*.5+Math.abs(a-a0)*.12,rx,ry]);for(let z=n-1;z>=0;z--){const g=mix(a0,a,z/n);k.push([T.go+.6+J*.6+Math.abs(a-a0)*.12+(n-z)*.16,...RG(g,kk+6),1])}k.push([T.go+2.4+J*.8+Math.abs(a-a0)*.6,OUTP[0]+J*60,OUTP[1]+j(70)]);
  U.push({s:'m',v:R()<.1?3:R()*3|0,k,d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[CX-x,CY-y],fr:t=>r<2&&t>T.ex&&t<T.ex2&&Math.sin(a)>-.3,fl:r==2&&(i>>2)%7==3?['#12a077','#1fb3b0','#7fae2c','#2f9e5a'][(i>>2)%4]:0})}
 // лагерь: сначала у самой стены, потом дальше; часть воинов идёт на последний приступ
 for(let i=0;i<150;i++){const cav=i<18,[x,y]=el(690,935,128,52),[x2,y2]=el(700,1195,185,58),J=R(),hit=!cav&&i%30==7,ak=!cav&&i%5==3,ax=mix(385,575,hs(i)),ay=878+j(22),k=[[-9,OUTP[0]+J*80,OUTP[1]+j(80)],[T.arr-.4+J*.5,OUTP[0]-60,OUTP[1]+j(80)],[T.cmp+.5+J*1.1,x,y],[T.mv+J*.7,x,y],[T.mv2+J*.8,x2,y2]];
  if(ak)k.push([T.at-2+J*.3,x2,y2],[T.at-.5,ax+j(20),1010+j(30)],[T.at+.7,ax,ay],[T.at+2.2+J*.5,ax,ay],[T.at+4.2+J*.8,x2,y2]);
  k.push([T.go+.2+J*1.2,x2,y2],[T.go+3.4+J*1.6,OUTP[0]+J*60,OUTP[1]+j(80)]);
  const u={s:cav?'h':'m',v:R()*3|0,k,d:0,die:hit?T.sh+.5+R()*1.6:ak&&(i==13||i==43||i==73)?T.at+1+J:1e9,ph:R()*7,face:(t,a,b)=>[CX-a,CY-b],fr:t=>ak&&t>T.at+.6&&t<T.at+2.4,fl:i%24==20?['#12a077','#1fb3b0'][i%2]:0};if(i==93)T.asf=u;U.push(u)}
 // Халид
 T.kh={s:'h',v:1,d:0,die:1e9,ph:2,face:()=>[-.1,-1],k:[[-9,1130,1050],[T.arr,1130,1050],[T.cmp+.8,600,985],[T.mv,600,985],[T.mv2+.4,560,1130],[T.ch-.2,560,1130],[T.ch2,470,915],[T.chb,470,915],[T.chb+1.8,300,985],[L[10]-.6,300,985],[L[10]+1.4,560,1110],[T.go+1,560,1110],[T.go+4,960,1062],[E+7,1190,1062]]};U.push(T.kh);
 // Абдулла ибн Абу Бакр и Абу Бакр
 T.abd={s:'m',v:2,d:0,die:T.wn,ph:3,face:()=>[.3,-1],fr:t=>t>T.ex,k:[[-9,372,1700],[L[6]-1.6,372,1700],[L[6]-1.58,340,985],[L[6]+.3,360,905],[E,360,905]]};U.push(T.abd);
 T.abk={s:'m',v:1,d:0,die:1e9,ph:3,face:()=>[-.4,-1],k:[[-9,700,1700],[T.mv2,700,1700],[T.mv2+.02,700,1150],[T.ring+2,655,1080],[T.go+1,655,1080],[T.go+4,OUTP[0],1070]]};U.push(T.abk);
 // Салман у камнемёта и расчёт
 for(let i=0;i<9;i++){const x=CAT[0]+[-46,-34,38,50,62,30,-58,8,74][i],y=CAT[1]+[26,40,30,14,34,46,8,50,2][i];const u={s:'m',v:i%3,k:[[-9,x,1700],[T.cat-1.2,x,1700],[T.cat-1.18,x+10,y+170],[T.cat+.3+i*.06,x,y],[T.go+.4,x,y],[T.go+3+i*.1,OUTP[0],OUTP[1]]],d:0,die:1e9,ph:R()*7,face:()=>[-1,-.7]};if(!i)T.sl=u;U.push(u)}
 // люди под щитом
 for(let i=0;i<8;i++){const ox=(i%2?1:-1)*(13+j(3)),oy=(i>>1)*17-24,J=R(),bk=[470+(i%2?1:-1)*(50+J*70),1070+J*50];U.push({s:'m',v:i%3,k:[[-9,470+ox,1700],[T.tst-.8,470+ox,1700],[T.tst-.78,470+ox,1190+oy],[T.tst,470+ox,1075+oy],[T.tst2,470+ox,862+oy],[T.fle+J*.3,470+ox,862+oy],[T.fle+1.8+J*.8,...bk],[T.go+1,...bk],[T.go+4.4+J,OUTP[0],OUTP[1]]],d:0,die:i==5?T.fle+.8:1e9,ph:R()*7,face:()=>[0,-1]})}
 // двадцать три человека спускаются с восточной стены
 for(let i=0;i<23;i++){const[x,y]=wallAt(16.25+(i%3)*.2),s=T.ds+i*.15,gx=x+38+j(16),gy=y+92+j(10),[ex,ey]=[735+(i%6)*18+j(6),1080+(i/6|0)*17+j(5)],u={s:'m',v:i%4,d:0,die:1e9,ph:R()*7,face:()=>[-.3,1],lft:1,k:[[-9,x,1700],[s,x,1700],[s+.01,x+6,y],[s+1,x+14,y+62,1],[s+1.5,gx+30,gy],[s+3.2,ex,ey],[T.go+.6,ex,ey],[T.go+3.6,OUTP[0],OUTP[1]+j(40)]]};if(i==7)T.bk=u;U.push(u)}
 // у виноградников
 for(let i=0;i<16;i++){const x=258+(i%4)*32+j(8),y=1036+(i>>2)*34+j(8),J=R();U.push({s:'m',v:i%3,d:0,die:1e9,ph:R()*7,face:()=>[i%2?1:-1,.1],fr:t=>t>T.cu-.2&&t<T.cu2+1.4,k:[[-9,x,1700],[T.cu-2,x,1700],[T.cu-1.98,480+j(40),1190+j(40)],[T.cu-.2+J*.3,x,y],[T.cu2+1.8+J*.4,x,y],[T.cu2+3.6+J*.5,500+j(60),1190+j(50)],[T.go+1,500+j(60),1190+j(40)],[T.go+4.2,OUTP[0],OUTP[1]]]})}
 // посольство сакиф: выходит уже с миром
 for(let i=0;i<12;i++){const x=470+(i%3-1)*17,r=i/3|0;U.push({s:'m',v:i%3,k:[[-9,x,1700],[T.del+r*.25,x,1700],[T.del+r*.25+.02,470,800],[T.del+1+r*.25,x,850+j(4)],[T.del+4.6+r*.25,x+120,985],[E+7,x+190,1010-r*16]],d:0,die:1e9,ph:R()*7,face:()=>[1,.4],fl:i==4?'#12a077':0})}
}
// шатры лагеря
const TENT=Array.from({length:15},(_,i)=>[(i%5-2)*56+(hs(i)-.5)*22,((i/5|0)-1)*36+(hs(i+9)-.5)*12]);
function tents(x0,y0,al,kx){if(al<=0)return;for(const[a,b]of TENT){const x=x0+a*kx,y=y0+b,w=15;A(al*.5);g.fillStyle='#140a04';g.beginPath();g.moveTo(x-w,y+w*.8);g.lineTo(x+w*2.2,y+w*1.3);g.lineTo(x+w,y);g.fill();A(al);g.fillStyle='#8f8a5e';g.beginPath();g.moveTo(x-w,y+w*.8);g.lineTo(x,y-w);g.lineTo(x+w*.25,y+w*.8);g.fill();g.fillStyle='#4f4d34';g.beginPath();g.moveTo(x,y-w);g.lineTo(x+w,y+w*.8);g.lineTo(x+w*.25,y+w*.8);g.fill()}A(1)}
const SHOT=[0,1,2];
const VINE=[];for(let y=0;y<13;y++)for(let x=11;x<19;x++)VINE.push([112+x*12+y*3,1030+y*13,hs(x*7+y*31)]);
function under(t){const L=T.L;
 if(!field(t)){A(1);ST(1,0,0,1,0,0);g.drawImage(IMG.reg,0,0);
  if(t<T.c1){party(t,RF,mix(.32,1.45,ss(L[0]-1.6,L[0]+7.4,t)),RC,1,.56,1,'r');party(t,RA,mix(.12,1.3,cl((t-sn(0,1)+1.4)/7)),FOOD,win(t,sn(0,1)-1.2,L[1]+4.4,.4),.5,1,'r');
   party(t,RJ,mix(.3,1.06,ss(L[1]-.4,L[1]+6,t)),CR,win(t,L[1]-.5,T.c1+1,.5),.5,t<L[1]+6,'n');party(t,RT,t<L[2]?mix(.3,.52,ss(L[1]+1,L[2],t)):mix(.52,1,ss(L[2]-.6,T.c1+.3,t)),MU,cl((t-L[1]+.4)/.5),.56,t>L[1]+1,'g');
   const a=win(t,L[2]+.2,sn(2,1)+.7,.4);if(a>0){A(a*(.65+.35*Math.sin(t*5)));g.strokeStyle='#ff5a48';g.lineWidth=6;g.setLineDash([16,12]);g.beginPath();g.moveTo(894,830);g.lineTo(902,1050);g.stroke();g.setLineDash([]);g.lineWidth=9;for(const s of[-1,1]){g.beginPath();g.moveTo(899-18,940-18*s);g.lineTo(899+18,940+18*s);g.stroke()}A(1)}}
  else{party(t,RB,mix(.36,1.02,ss(T.c2-1.4,T.c2+4.2,t)),MU,1,.56,t<T.c2+4.2,'g');party(t,RD,mix(.1,.56,ss(T.c2-.8,T.c2+3,t)),DEL,1,.6,t<T.c2+3,t<T.c2+2.4?'n':'g');
   const s=ss(sn(13,3)-.9,T.c3+1.2,t);if(s>0){const p=along(RB,mix(.02,.4,s));halo(p[0],p[1]-8,40,'61,255,192',.5);party(t,RB,mix(.02,.4,s),[['h',1,0,0,1]],1,.8,1,'g')}}
  return}
 if(t<T.c2){const q=VINE.length;for(const[x,y,h]of VINE)if(t>mix(T.cu,T.cu2+1.4,h)){A(1);g.fillStyle='#5f4a35';g.beginPath();g.ellipse(x+1,y+1,9.5,8,0,0,7);g.fill();g.fillStyle='#2e2015';g.fillRect(x-1.5,y-3,3,5);g.fillStyle='#7d6246';g.fillRect(x-4+h*6,y+2,6,1.6)}}
 tents(690,935,win(t,T.cmp+.6,T.mv+1.2,.6),.86);tents(700,1200,win(t,T.mv2,T.go+2.4,.7),1.3)}
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
const ln=(x,y,a,b,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()};
function catapult(t){const al=win(t,T.cat,T.go+1.6,.6);if(al<=0)return;const[x,y]=CAT;let q=0;for(const i of SHOT){const s=T.cat+2.3+i*2.1;if(t>s-.05&&t<s+1.7)q=t<s+.16?cl((t-s+.05)/.2):1-ss(s+.5,s+1.7,t)}
 A(al);g.lineCap='round';g.fillStyle='rgba(16,8,2,.45)';g.beginPath();g.ellipse(x+14,y+18,56,15,0,0,7);g.fill();for(const[o,c]of[[-1,'#4a2f18'],[1,'#6d4826']]){const Y=y+o*9;ln(x-40,Y+10,x+42,Y+10,7,c);ln(x-20,Y+10,x+2,Y-40,6,c);ln(x+26,Y+10,x+2,Y-40,6,c)}ln(x+2,y-50,x+2,y-30,6,'#8a5e34');for(const e of[-30,30]){g.fillStyle='#3a2412';g.beginPath();g.arc(x+e,y+22,9,0,7);g.fill();g.fillStyle='#8a5e34';g.beginPath();g.arc(x+e,y+22,4,0,7);g.fill()}
 const a=mix(.42,-2.35,q),X=x+2,Y=y-40,bx=X+Math.cos(a)*62,by=Y+Math.sin(a)*62;ln(X-Math.cos(a)*24,Y-Math.sin(a)*24,bx,by,6.5,'#a0713e');g.fillStyle='#5b5750';g.fillRect(X-Math.cos(a)*24-10,Y-Math.sin(a)*24-5,20,18);if(q<.3){g.fillStyle='#b9b2a4';g.beginPath();g.arc(bx,by-5,7,0,7);g.fill()}g.lineCap='butt';A(1);
 SHOT.forEach(i=>{const s=T.cat+2.4+i*2.1,p=(t-s)/1.1,[ex,ey]=[[600,752],[560,782],[640,735]][i];if(p>0&&p<1){const f=v=>[mix(x-40,ex,v),mix(y-86,ey,v)-Math.sin(v*3.14)*120];for(let z=5;z>=0;z--){const[u,v]=f(Math.max(0,p-z*.035));A((1-z/6)*(z?.35:1));g.fillStyle=z?'#e8dcc2':'#cfc7b6';g.beginPath();g.arc(u,v,8-z*.8,0,7);g.fill()}A(1)}
  if(p>=1&&p<2.4){const e=(p-1)/1.4;for(let z=0;z<26;z++){const b=hs(z+i*31)*6.28,r=(6+hs(z+3)*46)*Math.sqrt(e);A((1-e)*.9);g.fillStyle=z%3?'#d9b988':'#7a5a38';g.beginPath();g.arc(ex+Math.cos(b)*r,ey+Math.sin(b)*r*.6+e*e*20,1.5+hs(z+7)*3,0,7);g.fill()}A(1);dust(t,8,ex-26,ex+26,ey,20,.4*(1-e))}})}
function shield(t){const al=win(t,T.tst-.3,T.shx,.5);if(al<=0)return;const y=mix(1075,862,ss(T.tst,T.tst2,t)),x=470,b=ss(T.burn-.4,T.burn+1.6,t);A(al);g.fillStyle='rgba(16,8,2,.45)';g.fillRect(x-26,y-30,68,80);
 const G=g.createLinearGradient(x-32,0,x+32,0);G.addColorStop(0,b>.5?'#3a2413':'#8a5630');G.addColorStop(.5,b>.5?'#5a3518':'#b87c48');G.addColorStop(1,b>.5?'#241407':'#6a3d1f');g.fillStyle=G;g.beginPath();g.moveTo(x-30,y-40);g.quadraticCurveTo(x,y-50,x+30,y-40);g.lineTo(x+33,y+36);g.quadraticCurveTo(x,y+30,x-33,y+36);g.fill();g.strokeStyle='#2e1a0b';g.lineWidth=2.4;g.stroke();for(let i=1;i<4;i++)ln(x-30,y-40+i*19,x+30,y-40+i*19,1.4,'rgba(40,20,8,.6)');ln(x,y-45,x,y+32,2,'rgba(40,20,8,.6)');
 for(const[u,v]of[[-16,-20],[13,-6],[-9,14]]){g.fillStyle='rgba(240,225,195,.35)';g.beginPath();g.ellipse(x+u,y+v,8,5,.4,0,7);g.fill()}A(1);
 // раскалённое железо и огонь
 for(let i=0;i<9;i++){const s=T.iron-.1+i*.24,p=(t-s)/.55;if(p>0&&p<1){const u=mix(470+(i%5-2)*13,x+(hs(i)-.5)*44,p),v=mix(768,y-24+hs(i+3)*44,p)-Math.sin(p*3.14)*26;const Q=g.createRadialGradient(u,v,0,u,v,17);Q.addColorStop(0,'rgba(255,190,80,.95)');Q.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=Q;g.fillRect(u-17,v-17,34,34);g.fillStyle='#fff0b8';g.fillRect(u-5,v-3,10,6)}}
 const f=win(t,T.iron+.7,T.shx-.2,.8);if(f>0)for(let i=0;i<34;i++){const z=(t*1.5+hs(i))%1,u=x+(hs(i+3)-.5)*56+Math.sin(t*6+i)*3,v=y+30-hs(i+8)*66-z*38,r=(1-z)*13+3;A(f*(1-z)*.85*al);const Q=g.createRadialGradient(u,v,0,u,v,r);Q.addColorStop(0,'rgba(255,236,150,.95)');Q.addColorStop(.45,'rgba(255,130,30,.7)');Q.addColorStop(1,'rgba(200,30,0,0)');g.fillStyle=Q;g.fillRect(u-r,v-r,2*r,2*r)}
 if(f>0)for(let i=0;i<10;i++){const z=(t*.5+hs(i+50))%1,r=14+z*30;A(f*(1-z)*.32);g.fillStyle='#1c1612';g.beginPath();g.arc(x+(hs(i)-.5)*34+z*22,y-30-z*110,r,0,7);g.fill()}A(1)}
function fx(t){const L=T.L;if(!field(t)){fade(t);return}
 dust(t,34,640,1080,1010,130,.22*win(t,T.c1,T.cmp+2,.6));dust(t,30,620,1080,1010,150,.2*win(t,T.ring-1.4,T.ring+2,.6));
 const top=i=>wallAt(mix(1.2,5.8,hs(i))),R1='#ff6a50',G1='#7dffd6';
 volley(t,T.sh-.3,T.mv2,20,i=>wallAt(mix(.4,3.2,hs(i))),i=>[mix(580,800,hs(i)),mix(895,980,hs(i+5))],R1);
 {const w=i=>wallAt(mix(.2,7.2,hs(i))),r=i=>RG(mix(.15,3,hs(i+5)),10*hs(i));volley(t,T.ex,T.ex2,22,w,r,R1);volley(t,T.ex+.3,T.ex2,20,r,i=>{const p=w(i);return[p[0],p[1]-6]},G1)}
 if(t<T.go+2)catapult(t);shield(t);volley(t,T.tst+1.4,T.iron,8,top,i=>[mix(400,545,hs(i)),mix(900,1010,hs(i+5))],R1);volley(t,T.fle-.1,T.fle+2.6,14,top,i=>[mix(400,560,hs(i)),mix(930,1060,hs(i+5))],R1);
 // верёвки на восточной стене
 {const a=win(t,T.ds-.1,T.ds+5,.4);if(a>0)for(let i=0;i<3;i++){const[x,y]=wallAt(16.25+i*.2);A(a);ln(x+5,y-8,x+14,y+60,2.4,'#e8d3a0');A(1)}}
 volley(t,T.at-.2,T.at+3,24,top,i=>[mix(385,580,hs(i)),mix(880,1010,hs(i+5))],R1);dust(t,26,390,580,930,120,.24*win(t,T.at-.6,T.at+3.4,.6));
 dust(t,30,560,1060,1090,170,.22*win(t,T.go+.6,T.c2,.8));
 const w=ss(T.con,T.con+3,t);if(w>0){A(w*.5);const G=g.createRadialGradient(CX,CY,20,CX,CY,300);G.addColorStop(0,'rgba(90,255,190,.42)');G.addColorStop(1,'rgba(90,255,190,0)');g.fillStyle=G;g.fillRect(150,320,640,640);A(1)}
 const n=.5*win(t,T.n1,T.n2,.7);if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n})`;g.fillRect(-40,-200,W+80,2400)}
 fade(t)}
function fade(t){for(const s of[T.c1,T.c2,T.c3]){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-40,-200,W+80,2400);A(1)}}}
function over(t){const L=T.L,E=TL.end,m=win,M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},P=(x,y)=>at(x,y),G=(x,y,a,b,al,px,py)=>{const p=at(x,y),q=px!=null?at(px,py):[];tag(p[0],p[1],a,b,al,...q)},KH='ХАЛИД ИБН ЎӘЛИД (р.а.)';
 if(t<T.c1){const e=T.c1-.35;G(170,1070,'МЕККЕ',null,m(t,.2,e));G(905,1255,'ТАИФ',t<L[1]?'Сақиф қәўиминиң қаласы':null,m(t,.2,e));G(500,480,'АЎТАС',null,m(t,.3,L[1]+1),680,490);G(270,800,'ҲУНАЙН АЛАБЫ',null,m(t,.3,L[1]-.2),585,850);
  {const s=mix(.32,1.45,ss(L[0]-1.6,L[0]+7.4,t)),p=along(RF,Math.min(s,1)-.02);const q=at(p[0],p[1]-8);tag(560,q[1]+30,'МАЛИК ИБН АЎФ','Таифқа шегинди',m(t,L[0]+.5,L[0]+4.4),...q)}
  G(480,640,'АЗЫҚ КӘРЎАНЫ','Узақ қамалға таярлық',m(t,sn(0,1)+.1,L[1]-.2),...along(RA,mix(.12,1.3,cl((t-sn(0,1)+1.4)/7))-.08).slice(0,2));
  G(300,870,'ЖИЪРАНА','Тутқынлар ҳәм олжа',m(t,L[1]+1.4,e),425,1010);
  {const s=t<L[2]?mix(.3,.52,ss(L[1]+1,L[2],t)):mix(.52,1,ss(L[2]-.6,T.c1+.3,t)),p=along(RT,s-.02),q=at(p[0],p[1]-8);mark2(q[0],q[1],-100,KH,GRN,m(t,sn(1,1)-.2,e),'Алдында Бану Сулаймды баслап баратыр',22)}
  G(640,1000,'ТУЎРЫ ЖОЛ','Қақпан қәўпи бар',m(t,L[2]+.3,sn(2,1)+.5),884,940);tag(500,1290,'АЙЛАНБА ЖОЛ','Қалаға шығыс тәрептен',m(t,sn(2,1)+.2,e))}
 else if(t<T.c2){
  G(470,630,'ТАИФ ҚОРҒАНЫ',null,m(t,T.c1+.2,L[4]+.4));G(700,1070,'БИРИНШИ ЛАГЕРЬ','Дийўалға жүдә жақын',m(t,L[3]+1,T.mv+.2));M(T.kh,104,KH,GRN,m(t,L[3]+20,L[3]+21));
  G(700,1288,'ЖАҢА ЛАГЕРЬ','Оқ жетпейтуғын жерде',m(t,T.ring+.2,sn(4,2)+.1));M(T.abk,-96,'ӘБИЎ БӘКИР (р.а.)',GRN,m(t,sn(4,2)-.1,L[5]-.1),'Қамалға жуўапкер',22);tag(270,1010,'ҚАЛА ҚАМАЛ ҚЫЛЫНДЫ',null,m(t,sn(4,1)+.6,L[5]-.2));
  M(T.kh,104,KH,GRN,m(t,L[5]+.2,L[5]+8.7),'Жекпе-жекке шақырды',24);tag(540,370,'ҚОРҒАННАН ҲЕШ КИМ ШЫҚПАДЫ',null,m(t,sn(5,1)-.1,sn(5,2)-.1));tag(540,370,'«АЗЫҒЫМЫЗ ЖЫЛЛАРҒА ЖЕТЕДИ»','Рәўият',m(t,sn(5,2)+.1,L[6]-.1));M(T.ab,-96,'АБД ЯЛИЛ',RED,m(t,sn(5,2),L[6]-.1),'Сақиф басшыларының бири');
  tag(540,370,'ЕКИ ТӘРЕПТЕН ОҚ АТЫСЫЎ',null,m(t,L[6]+.2,sn(6,1)+.2));M(T.abd,110,'АБДУЛЛАҲ ИБН ӘБИЎ БӘКИР (р.а.)',GRN,m(t,sn(6,1)-.1,L[7]-.1),t<T.wn?'Әбиў Бәкирдиң улы':'Аўыр жараланды',22);
  M(T.sl,84,'САЛМАН ФАРСИЙ (р.а.)',GRN,m(t,L[7]+.4,L[8]+2),'Парсы әскерий өнерин билген');{const p=P(CAT[0]+14,CAT[1]-46);tag(p[0]+90,p[1]-70,'МАНЖАНЫҚ','Тас ататуғын қурал',m(t,L[7]+1.6,L[8]-.2),p[0]-10,p[1])}
  {const y=mix(1075,862,ss(T.tst,T.tst2,t)),p=P(505,y);tag(p[0]+215,p[1],'ТЕРИ ҚАЛҚАН','Сыйыр терисинен исленген',m(t,T.tst+3,T.iron-.2),p[0],p[1])}
  {const p=P(490,775);tag(p[0]+230,p[1]-130,'ҚЫЗҒАН ТЕМИР','Дәрўаза үстинен ылақтырылды',m(t,T.iron,T.fle),p[0],p[1])}{const p=at(470,1140);tag(p[0],p[1],'ЖАЎЫНГЕРЛЕР ШЕГИНДИ',null,m(t,T.fle+.3,L[10]-.2))}
  G(860,560,'ҚОРҒАННАН ТҮСКЕНЛЕР','23 адам · Бухарий',m(t,L[10]+.6,L[10]+5.6),715,700);M(T.bk,100,'ӘБИЎ БӘКРА (р.а.)',GRN,m(t,sn(10,1)-.2,L[11]+.1),'Шығыр менен түскен · «Бәкра» – шығыр',22);
  G(330,1290,'ЖҮЗИМЗАРЛАР','Бир бөлеги кесилди',m(t,L[11]+.5,L[12]-.2));M(T.ml,-110,'МАЛИК ИБН АЎФ',RED,m(t,sn(11,1)-.1,L[12]-.1),'Қорғаннан шықпады',22);
  tag(540,370,'ӘСКЕРИЙ МӘСЛӘҲӘТ','Қайтыў ҳаққында усыныс',m(t,L[12]+.5,sn(12,1)-.1));tag(540,370,'БАЗЫЛАР ҚАРСЫ БОЛДЫ',null,m(t,sn(12,1)+.1,sn(12,2)-.1));tag(540,370,'ЕРТЕҢИНЕ ҚАЙТА ҲҮЖИМ','Бухарий',m(t,sn(12,2)+.1,sn(12,3)-.1));M(T.asf,112,'ӘБИЎ СУФЬЯН (р.а.)',GRN,m(t,T.at+.6,sn(12,3)+.1),'Рәўият бойынша, көзинен жараланды',20);tag(540,370,'ҚАЙТЫЎҒА КЕЛИСТИ',null,m(t,sn(12,3)+.1,L[13]-.2));
  G(300,1010,'18 КҮН','Қамал даўамы',m(t,L[13]+.3,sn(13,1)-.1));G(300,1010,'12 ШЕЙИТ',null,m(t,sn(13,1)+.1,T.c2-.3));M(T.kh,108,KH,GRN,m(t,L[13]+.8,T.c2-.3));
  M(T.kh,100,KH,GRN,Math.max(m(t,L[7]+1,L[8]+1.4),m(t,L[8]+3.4,L[10]-.7),m(t,L[10]+2,sn(10,1)-.4),m(t,sn(12,0)+.6,sn(12,2)-.6)),null,20)}
 else if(t<T.c3){const e=T.c3-.35;G(170,1070,'МЕККЕ',null,m(t,T.c2+.2,e));G(905,1255,'ТАИФ',null,m(t,T.c2+.2,e));G(300,870,'ЖИЪРАНА','Мусылман әскери қайтты',m(t,T.c2+.3,e),425,1010);
  {const p=along(RB,mix(.36,1.02,ss(T.c2-1.4,T.c2+4.2,t))-.03),q=at(p[0],p[1]-8);mark2(q[0],q[1],96,KH,GRN,m(t,T.c2+.3,e),null,22)}
  G(400,470,'ҲАЎАЗИН ҚӘЎИМИ',t<T.c2+2.4?'Елшилери келди':'Шаңарақлары қайтарылды',m(t,T.c2+.5,sn(13,3)+.2),...along(RD,mix(.1,.56,ss(T.c2-.8,T.c2+3,t))-.03).slice(0,2));
  {const p=along(RB,mix(.02,.4,ss(sn(13,3)-.9,T.c3+1.2,t))),q=at(p[0],p[1]-8);tag(640,q[1]+10,'МАЛИК ИБН АЎФ','Мусылман болды',m(t,sn(13,3)-.4,e),...q)}}
 else{G(470,395,'САҚИФ МУСЫЛМАН БОЛДЫ','Ҳижрийдиң 9-жылы',m(t,L[14]+1.6,E-.2));G(560,1110,'САҚИФ ЕЛШИЛЕРИ','Мәдийнаға атланды',m(t,L[14]+.8,sn(14,1)+.3))}}
