// Бузаха, 11 г. х., полная версия одним файлом (Акрам, гл. 12–13; Табари, т. 10; Бухари 1399–1400, 6541). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'БУЗАХА УРЫСЫ',year:'632-ЖЫЛ',date:'РИДДА УРЫСЛАРЫ · ҲИЖРИЙ 11',north:'up',scale:.52,glow:1,img:{arab:'arab.jpg',najd:'najd.jpg',qas:'qassa.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg'},
 cam:t=>{const L=T.L,[a,m]=CFG.sides;a.name=t<L[2]-.2?'ДИННЕН ҚАЙТҚАНЛАР':t<T.c6?'ҲИБАЛ ТОПАРЫ':t<T.c7?'ДИННЕН ҚАЙТҚАНЛАР':'ТУЛАЙҲА ӘСКЕРИ';m.text=t<T.c6?'АЗ ҒАНА ТОПАР':t<T.c7?'11 ТОПАР':0;m.n=t<sn(7,1)+3?4000:t<sn(8,0)+3?4500:t<L[11]-.2?5500:6000;
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t);return[1,mix(p[1],q[1],s),mix(p[2],q[2],s),mix(p[3],q[3],s)]},
 sides:[{name:'ДИННЕН ҚАЙТҚАНЛАР',text:'САНЫ БЕЛГИСИЗ',n:0,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:4000,loss:()=>0}],
 card:{date:'632-ЖЫЛ  |  ҲИЖРИЙ 11-ЖЫЛ',sub:'ТӘЎБЕ ЕСИГИ АШЫҚ',arSize:58,arGap:86,ar:['لَا تَقْنَطُواْ مِن رَّحْمَةِ ٱللَّهِ','إِنَّ ٱللَّهَ يَغْفِرُ ٱلذُّنُوبَ جَمِيعًا'],
  tr:['«…Аллаҳтың рахметинен үмит үзбең.','Ҳақыйқатында, Аллаҳ барлық гүналарды кеширеди…»'],ref:'«Зумар» сүреси, 53-аяттан',src:'Дәрек: Бухарий, Муслим, Табарий; А. И. Акрам, «Аллаҳтың қылышы»'}};
const PT=(a,b)=>[540+(a-39.5)*51,340+(34.9-b)*57],NT=(a,b)=>[540+(a-40.9)*195,400+(28-b)*225];
const MD=PT(39.6,24.5),MK=PT(39.8,21.4),TF=PT(40.4,21.25),BZ=PT(41.3,27.2),YM=PT(46.5,24.1),NJ=PT(44.2,17.55),BH=PT(48.8,25.6),SHM=PT(36.0,31.4),QD=PT(44.3,31.8),NH=PT(48.4,34.0),DQ=PT(40.2,24.7);
const nM=NT(39.6,24.47),nQ=NT(40.05,24.62),nB=NT(41.35,27.25),nT=NT(40.75,28.2),nJ=NT(40.5,27.62),nG=NT(42.3,26.62);
const WAIT=NT(40.62,26.35),nK=[nM,nQ,NT(40.3,25.5),WAIT],nK2=[WAIT,NT(40.8,26.8),NT(41.15,27.0)],nA=[nT,NT(40.45,28.0),NT(40.1,27.2),NT(40.35,26.6),WAIT],nD=[nJ,NT(40.35,27.2),NT(40.5,26.75),WAIT],nU=[nB,NT(41.65,27.05),NT(42.0,26.85),nG],nR=[nG,NT(41.6,25.7),NT(40.6,24.9),nM];
const US_P=[SHM,PT(36.4,29.6),PT(37.4,27.4),MD];
const ELEV=[[DQ,PT(40.4,26),BZ],[DQ,PT(43.4,24.9),PT(46.2,24.4)],[DQ,PT(43.6,25.7),PT(46.4,25.3)],[DQ,PT(38,26.5),PT(36.6,28.2),PT(36.1,30.2)],[DQ,PT(39,28.2),PT(38.2,30.5)],[DQ,PT(41,23.6),PT(41.3,22.3)],[DQ,PT(44.5,26.8),PT(48.4,25.9)],[DQ,PT(45,22.8),PT(49.3,22.6)],[DQ,PT(43.6,21.2),PT(48.2,18.9)],[DQ,PT(42.2,21.4),PT(44.0,18.1)],[DQ,PT(40.6,22.6),PT(41.6,19.0)]];
// сцены: a — Аравия, m — Медина, q — Зу-Хусса днём, n — ночь, g — лагерь Тулайхи, j — Неджд, s — разведчики и поединок, f — битва
const scn=t=>{let r='a';for(const[a,k]of T.sc)if(t>=a)r=k;return r},_du=drawUnits,UL={m:[],q:[],n:[],g:[],s:[],f:[]};
drawUnits=t=>{const s=UL[scn(t)];if(!s)return;U.length=0;U.push(...s);_du(t)};
let KA,OS,AD,JD,UF,UM,EL2,CML_=[],SK=[];
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
const FM=['#12a077','#1fb3b0','#7fae2c'],FE=['#b5101a','#8f1c0c','#c23a12'];
function setup(L,E){Object.assign(T,{c1:L[1]-.25,c2:sn(1,1)-.2,c3:L[2]-.25,c4:L[3]-.25,c5:L[4]-.25,c6:L[5]-.25,c7:L[6]-.25,c8:L[7]-.25,c9:L[9]-.25,ca:L[11]-.25,cb:sn(13,2)-.25,cc:sn(14,1)-.2});
 T.sc=[[T.c1,'m'],[T.c2,'a'],[T.c3,'m'],[T.c4,'q'],[T.c5,'n'],[T.c6,'a'],[T.c7,'g'],[T.c8,'j'],[T.c9,'s'],[T.ca,'f'],[T.cb,'j'],[T.cc,'a']];
 Object.assign(T,{roll:L[3]+1.7,scare:L[3]+3.3,ngo:L[4]+.2,nhit:sn(4,1)+.5,nrun:sn(4,1)+1.8,hib:sn(9,1)+.7,
  d0:L[10]+.1,d1:L[10]+1.5,f1:sn(10,1)+1.5,f2:sn(10,1)+3.2,chg:sn(11,1)+.2,hit:sn(11,1)+2.2,q1:L[12]-.1,q2:L[12]+1.3,q3:L[12]+2.7,lie:sn(12,1)+.6,lv:sn(12,1)+1.7,brk:L[13]+.1,esc:sn(13,1)+.1});
 const s1=[T.c9,1.7,520,960,1];
 T.cam=[[0,1.02,540,835],[T.c1-.02,1.08,560,840],[T.c1,1.45,555,1060,1],[T.c2-.02,1.55,555,1060],[T.c2,1.7,450,760,1],[T.c3-.02,1.75,450,750],[T.c3,1.12,540,905,1],[T.c4-.02,1.18,540,900],
  [T.c4,1.5,540,830,1],[T.roll,1.5,540,830],[T.scare+.3,1.4,540,880],[T.scare+2.6,1.35,540,1060],[T.c5-.02,1.35,540,1130],[T.c5,1.3,540,900,1],[T.nhit-.4,1.45,540,800],[T.c6-.02,1.75,540,700],
  [T.c6,1.02,560,840,1],[sn(5,1)-.2,1.05,565,840],[sn(5,1)+1.6,1.8,600,800],[T.c7-.02,1.85,600,800],[T.c7,2.1,550,620,1],[sn(6,2)-.4,2,550,630],[sn(6,2)+1.2,1.5,580,690],[T.c8-.02,1.5,580,690],
  [T.c8,1.2,500,785,1],[L[7]+.7,1.2,500,775],[L[7]+2,1.28,480,650],[T.c9-.02,1.36,490,645],s1,[L[10]-.4,1.75,530,930],[T.d1,2.05,540,900],[sn(10,2)-.1,2.05,540,900],[sn(10,2)+1,2.2,600,900],[T.ca-.02,2.25,600,895],
  [T.ca,1.12,540,900,1],[T.chg,1.12,540,900],[T.hit,1.3,540,800],[sn(11,2)-.2,1.35,540,780],[sn(11,2)+1.1,2.2,560,560],[L[12]-.3,2.2,560,560],[L[12]+.6,1.65,590,650],[T.lie,1.65,590,650],[T.lv+1.4,1.35,600,760],[L[13]-.2,1.3,590,770],[T.esc+.8,1.45,540,700],[T.cb-.02,1.5,500,690],
  [T.cb,1.8,690,670,1],[L[14]-.5,1.9,730,690],[L[14]+.9,1.25,500,880],[T.cc-.02,1.25,500,885],[T.cc,1.0,540,828,1],[sn(14,1)+1,1.3,640,690],[sn(14,2)-.3,1.35,665,650],[E,1.3,660,655],[E+7,1.3,660,655]];
 const j=(a=6)=>(R()-.5)*a;
 const col=(n,w,sp,k,cv=0,o=6)=>Array.from({length:n},(_,i)=>[i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 KA=col(64,4,.032,'m',12);OS=col(56,4,.028,'m',12);AD=col(24,3,.035,'h',24);JD=col(36,4,.035,'h',36);UF=col(12,3,.07,'q',12);UM=col(18,3,.06,'h',18);EL2=col(12,2,.07,'h',2);
 const one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:2,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 // === Медина
 T.ab=one('m',[[-9,556,1040],[E,556,1040]],{v:2,face:t=>t<T.c2?[.2,-1]:[0,-1]});
 for(let i=0;i<9;i++)one('m',[[-9,520+(i%3)*45,900],[T.c1-.2,515+(i%3)*42+j(4),820-(i/3|0)*22],[T.c1+2.2,515+(i%3)*42+j(4),985-(i/3|0)*22],[T.c3-.1,515+(i%3)*42,985-(i/3|0)*22],[T.c3,540,-300]],{s:'p',v:i%4,ph:R()*7,face:()=>[0,1]});
 [['al',300,760],['zu',545,735],['ta',790,760]].forEach(([n,x,y],q)=>{const s0=sn(2,1)+.7+q*.75;for(let i=0;i<19;i++){const ld=i==0,cx=x+(ld?0:((i-1)%6-2.5)*24+j(4)),cy=y+(ld?-16:12+((i-1)/6|0)*23+j(4));const u=one('m',[[-9,540+j(160),1700],[T.c3-.1,540+j(160),1700],[T.c3,540+j(180)+(q-1)*90,1010+j(50)],[s0-.5+R()*.3,540+j(180)+(q-1)*90,1010+j(50)],[s0+1.1+R()*.5,cx,cy]],{v:i%4,ph:R()*7,fl:i==3?FM[q]:0});if(ld){u.s='h';T[n]=u}}});
 for(let i=0;i<70;i++){const x=240+(i%14)*44+j(12),y=610-(i/14|0)*24+j(7),J=R();one('m',[[-9,x,-300],[T.c3-.3,x,y-190],[T.c3+2.2+J,x,y],[E,x,y]],{s:i%5==0?'q':'p',v:i%4,ph:R()*7,face:()=>[0,1],fl:i%19==6?FE[i%3]:0})}
 // === Зу-Хусса днём: враг на склоне, верблюды мусульман внизу
 for(let i=0;i<72;i++){const x=300+(i%18)*28+j(8),y=660-(i/18|0)*24+j(6);one('q',[[-9,x,y]],{s:'p',v:i%4,ph:R()*7,face:()=>[0,1],fl:i%17==5?FE[i%3]:0})}
 T.hq=one('q',[[-9,540,700]],{s:'q',v:1,face:()=>[0,1]});
 for(let i=0;i<44;i++){const x=300+(i%11)*48+j(12),y=905+(i/11|0)*42+j(8),J=R();CML_.push({d:0,v:i%3,ph:R()*7,k:[[-9,x,y+230],[T.c4-.4,x,y+170],[L[3]+2.4,x,y],[T.scare+J*.5,x,y],[T.scare+2.4+J*.6,x+(x-540)*.25+j(60),y+270],[T.scare+5.6+J*.7,540+(x-540)*.8,1560]]})}
 for(let i=0;i<22;i++)SK.push({x:310+i*22+j(14),t:T.roll+R()*1.3,x1:(R()-.5)*90,r:9+R()*5,y1:905+R()*170});
 // === ночь: лагерь спит, три крыла подходят с юга
 for(let i=0;i<92;i++){const x=275+R()*540,y=500+R()*120,J=R(),dx=x<540?-1:1;one('n',[[-9,x,y],[T.nhit+J*.6,x,y],[T.nhit+.8+J*.5,x+j(50),y+j(30)],[T.nrun+J*1,x+j(50),y-10],[T.nrun+2.4+J,x+dx*(330+J*260),y-150-J*120]],{s:'p',v:i%4,ph:R()*7,die:i%4==1?T.nhit+.4+R()*2:1e9,face:()=>[j(2),1],fr:t=>t>T.nhit+.3&&t<T.nrun+.6})}
 T.hn=one('n',[[-9,560,560],[T.nhit+.7,560,560],[T.nrun+.4,600,520],[T.nrun+2.6,1000,360]],{s:'q',v:1});
 [[330,'ma'],[540,'mc'],[750,'mb']].forEach(([x0,n],q)=>{for(let i=0;i<34;i++){const ld=i==0,x=x0+(ld?0:((i-1)%8-3.5)*21+j(5)),y=1010+(ld?-26:((i-1)/8|0)*24+j(5)),J=R(),hx=q==0?300+R()*150:q==2?640+R()*170:420+R()*240,hy=ld?655:525+R()*140;const u=one('n',[[-9,x,y+270],[T.c5-.3,x,y+230],[T.nhit-1.2+J*.2,x+(540-x0)*-.1,y-235],[T.nhit-.1+J*.5,hx,hy+30],[T.nrun+1.5+J,hx+j(40),hy-30]],{v:i%4,ph:R()*7,fr:t=>t>T.nhit&&t<T.nrun+1.4,fl:i==4?FM[q]:0});if(ld)T[n]=u}});
 // === лагерь Тулайхи
 const camp=(s,n)=>{for(let i=0;i<n;i++){const x=300+(i%16)*34+j(9),y=640-(i/16|0)*27+j(7);if(Math.abs(x-560)<60&&y<560)continue;one(s,[[-9,x,y]],{s:'p',v:i%4,ph:R()*7,face:()=>[j(1),1],fl:i%21==8?FE[i%3]:0})}};camp('g',64);
 T.tg=one('g',[[-9,560,478]],{v:1,s:'p',face:()=>[0,1]});
 for(let i=0;i<54;i++){const ld=i==0,x=ld?700:650+(i%9)*30+j(6),y=ld?700:735+(i/9|0)*27+j(5),J=R(),s0=sn(6,2);T['fz'+i]=one('g',[[-9,x+560,y+40],[s0-.3+J*.3,x+470,y+30],[s0+2.6+J*.5,x,y]],{s:i%3==0||ld?'q':'p',v:ld?1:i%4,ph:R()*7,face:()=>[-.3,-1],fl:i%17==9?'#c98a12':0})}
 T.ug=T.fz0;
 // === разведчики
 const u1=t=>t>T.hib-1.3&&t<T.hib;
 T.sb=one('s',[[-9,430,1250],[T.c9-.5,430,1240],[sn(9,1)-.2,455,960],[T.hib-1,487,900],[L[10]-.3,430,925],[T.d0,430,925],[T.d0+.02,430,1900]],{s:'h',v:0,fr:u1,face:()=>[.6,-1]});
 T.uk=one('s',[[-9,560,1270],[T.c9-.5,560,1260],[sn(9,1)-.2,590,985],[T.hib-1,553,905],[L[10]-.3,650,925],[T.d0,650,925],[T.d0+.02,650,1900]],{s:'h',v:2,fr:u1,face:()=>[-.6,-1]});
 T.hs=one('s',[[-9,520,650],[sn(9,1)-1.6,520,650],[T.hib-1.1,520,872],[E,520,872]],{s:'q',v:1,die:T.hib,fr:u1,face:()=>[0,1]});
 // === битва
 for(let i=0;i<190;i++){const c=i%24,r=i/24|0,x=215+c*19+j(6),y=700-r*22+j(5),J=R(),ax=x+j(20),ay=800-r*16+j(10),dx=x<430?-1:.4;one('f',[[-9,x,y],[T.chg+.6+J*.4,x,y],[T.hit+J*.3,ax,ay],[L[12]+J,ax,ay-20],[T.brk+J*.8,ax,ay-52],[T.brk+1.6+J,ax+dx*90,ay-230],[T.brk+4+J*1.2,ax+dx*330-60,ay-420]],{s:r==0&&c%4==0?'q':'p',v:R()*4|0,ph:R()*7,die:i%6==1?T.hit+.5+R()*(T.brk+1.5-T.hit):1e9,face:()=>[0,1],fr:t=>r<5&&t>T.hit&&t<T.brk+.5,fl:i%27==5?FE[i%3]:0})}
 for(let i=0;i<70;i++){const c=i%10,r=i/10|0,x=690+c*20+j(6),y=702-r*22+j(5),J=R(),ay=802-r*16+j(8);one('f',[[-9,x,y],[T.chg+.6+J*.4,x,y],[T.hit+J*.3,x,ay],[T.lie,x,ay-20],[T.lv+J*.7,x,ay-26],[T.lv+2+J*.8,x+230,ay-60],[T.lv+4+J,x+560,ay-10]],{s:i%3==0?'q':'p',v:R()*4|0,ph:R()*7,die:i%14==3?T.hit+.6+R()*5:1e9,face:()=>[0,1],fr:t=>r<4&&t>T.hit&&t<T.lie,fl:i%18==5?'#c98a12':0})}
 const f0=[715,640],f1=[600,470];T.uy=one('f',[[-9,...f0],[T.q1-1,...f0],[T.q1,...f1],[T.q1+.35,...f1],[T.q1+.9,...f0],[T.q2-.55,...f0],[T.q2,...f1],[T.q2+.35,...f1],[T.q2+.9,...f0],[T.q3-.55,...f0],[T.q3,...f1],[T.lie-.4,...f1],[T.lie+.5,...f0],[T.lv+.5,...f0],[T.lv+2.6,1010,650],[T.lv+4.2,1300,690]],{s:'q',v:1,face:t=>t>T.q1-.1&&t<T.lie?[-1,-.6]:[0,1]});
 for(let i=0;i<250;i++){const cav=i<44,sd=i<22?0:1,c=(i-44)%24,r=(i-44)/24|0,x=cav?(sd?800+((i-22)%4)*24:190+(i%4)*24)+j(6):315+c*19+j(6),y=cav?1050+((i%22)/4|0)*26+j(5):1050+r*22+j(5),J=R(),ax=x+j(18),ay=cav?842+((i%22)/4|0)*24:842+r*18+j(8);
  one('f',[[-9,x,y+120],[T.ca-.3,x,y+90],[L[11]+2+J*.4,x,y],[T.chg+J*.3,x,y],[T.hit+J*.3,ax,ay],[L[12]+J,ax,ay-22],[T.brk+J*.6,ax,ay-55],[T.brk+2+J,ax+j(30),ay-230],[T.brk+4+J,ax+j(40),ay-330]],{s:cav?'h':'m',v:R()*4|0,ph:R()*7,die:i%31==17?T.hit+1+R()*6:1e9,fr:t=>(cav||r<4)&&t>T.hit&&t<T.brk+1,fl:i%29==12?FM[i%3]:0})}
 T.kh=one('f',[[-9,540,1140],[T.ca-.3,540,1110],[L[11]+2,540,1005],[T.chg,540,1005],[T.hit,540,828],[L[12],540,808],[T.brk,540,770],[T.brk+2,540,610],[T.brk+4,560,520]],{s:'h',fr:t=>t>T.hit&&t<T.brk+1});
 T.te=[0,1].map(i=>one('f',[[-9,520,-400],[T.esc-.02,520-i*34,-400],[T.esc,520-i*34,455+i*6],[T.esc+.5,520-i*34,455+i*6],[T.esc+3.2,190-i*34,560],[T.esc+4.2,40-i*34,540]],{s:'q',v:i?2:1,face:()=>[-1,0]}));
}
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
const ARW=[[1,BZ,'ТУЛАЙҲА'],[2,YM,'МУСАЙЛИМА']];
function under(t){const L=T.L,k=scn(t);A(1);ST(1,0,0,1,0,0);
 if(k=='m')g.drawImage(IMG.mad,0,0);else if(k=='q'||k=='n')g.drawImage(IMG.qas,0,0,1080,1920);
 else if(k=='a'){g.drawImage(IMG.arab,0,0,1080,1920);
  if(t<T.c1){const pts=[[BZ,85],[YM,95],[PT(44.8,26.8),85],[BH,80],[PT(42.6,24.2),75],[PT(43.6,21.4),85],[NJ,75],[PT(47.8,20.5),95],[PT(39.6,28.6),70],[PT(38.4,26.6),50]];pts.forEach(([p,r],i)=>halo(...p,r*1.25,'214,28,26',.85*cl((t-1.4-i*.28)/.7)*(.88+.12*Math.sin(t*3+i))));for(const p of[MD,MK,TF])halo(...p,48,'40,235,175',.7)}
  else if(t<T.c3)party(t,US_P,fr(T.c2-1,T.c3+3,t,.24,.5),OS,1,.44,1,'g');
  else if(t<T.c7){const f=ss(sn(5,1)-.2,sn(5,1)+.5,t);if(t<sn(5,0)+1.9)party(t,US_P,fr(T.c6-2,L[5]+1.5,t,.5,1.1),OS,cl((L[5]+1.9-t)/.4),.42,1,'g');
   ELEV.forEach((P,i)=>{if(i)route(P,ss(L[5]+1.7+i*.12,L[5]+2.8+i*.12,t),cl((t-L[5]-1.7-i*.12)/.3)*(1-f*.72),'#28d8a4',9)});route(ELEV[0],ss(L[5]+1.7,L[5]+2.8,t),cl((t-L[5]-1.7)/.3),f>.5?'#fff0b0':'#28d8a4',9+f*3);halo(...BZ,60,'214,28,26',.8*f)}
  else{const P=[MD,PT(42.2,28.6),QD],Q=[QD,PT(46.2,33.4),NH];party(t,P,fr(sn(14,1)+.8,sn(14,1)+3.2,t,.1,.97),EL2,win(t,T.cc,sn(14,1)+4),.6,1,'g');party(t,Q,fr(sn(14,1)+3.4,sn(14,1)+5.4,t,.1,.97),EL2,cl((t-sn(14,1)-3.4)/.4),.6,t<sn(14,1)+5.4,'g');for(const[p,a]of[[QD,2.6],[NH,4.8]])halo(...p,46,'61,255,192',.6*cl((t-sn(14,1)-a)/.5));halo(...BZ,46,'61,255,192',.5*cl((t-sn(14,1)-.6)/.6))}}
 else if(k=='j'){g.drawImage(IMG.najd,0,0,1080,1920);
  if(t<T.c9){halo(...nB,80,'214,28,26',.7);const tb=sn(7,1),v=cl((t-tb-.6)/1);halo(...nT,60,v>.5?'61,255,192':'214,150,40',.6);halo(...nJ,50,t>L[8]+.8?'61,255,192':'214,150,40',.6);
   party(t,nK,fr(T.c8-1.5,L[7]+2.6,t,.25,.97),KA,1,.5,t<L[7]+2.6,'g');party(t,nA,fr(tb+.9,tb+3.7,t,.05,.9),AD,win(t,tb+.6,L[8]+.6,.4),.5,1,'g');party(t,nD,fr(L[8]+.7,L[8]+3.5,t,.05,.92),JD,win(t,L[8]+.6,T.c9+1,.4),.5,1,'g')}
  else{const c=L[14]-.35;if(t<c+.3){party(t,nU,fr(T.cb-.6,T.cb+2.1,t,.3,.96),UF,1,.55,t<T.cb+2.1,'r');party(t,nU,fr(T.cb-.6,T.cb+2.7,t,.05,.9),UM,1,.55,t<T.cb+2.7,'g')}else party(t,nR,fr(c+.1,T.cc+.2,t,.08,1),EL2,1,.55,1,'g')}}
}
// бурдюк, надутый воздухом, с верёвкой
function skin(q,t){const s=(t-q.t)/1.9;if(s<0||s>1.25)return;const e=Math.min(1,s),x=q.x+q.x1*e,y=mix(675,q.y1,e*e*.6+e*.4)-Math.abs(Math.sin(e*13+q.r))*9*(1-e*.5),a=e*24*(q.x1<0?-1:1);A(cl((1.25-s)/.2));g.save();ST(1,0,0,1,x,y);g.fillStyle='rgba(12,6,2,.5)';g.beginPath();g.ellipse(4,q.r*.9,q.r*1.2,q.r*.45,0,0,7);g.fill();g.rotate(a);const G=g.createRadialGradient(-3,-4,1,0,0,q.r*1.3);G.addColorStop(0,'#f0bd7c');G.addColorStop(.6,'#a8642c');G.addColorStop(1,'#4a2410');g.fillStyle=G;g.beginPath();g.ellipse(0,0,q.r*1.3,q.r,0,0,7);g.fill();g.fillStyle='#4a2410';for(const[u,v]of[[-1,-.8],[-1,.8],[1,-.8],[1,.8]]){g.beginPath();g.ellipse(u*q.r*1.05,v*q.r*.75,4,2.6,u*v*.8,0,7);g.fill()}g.strokeStyle='#ead9a8';g.lineWidth=1.6;g.beginPath();g.moveTo(0,-q.r);g.lineTo(0,q.r);g.moveTo(q.r*1.3,0);g.quadraticCurveTo(q.r*2,5,q.r*2.6,-2);g.stroke();g.restore();ST(1,0,0,1,0,0);A(1)}
// Тулайха, закутанный в плащ, сидит у шатра
function seat(x,y,t){ST(1,0,0,1,x,y);g.fillStyle='rgba(12,6,2,.5)';g.beginPath();g.ellipse(4,3,19,6,0,0,7);g.fill();g.fillStyle='#7a2a1c';g.fillRect(-20,-2,40,7);g.fillStyle='#d8a552';g.fillRect(-20,3,40,1.6);const b=Math.sin(t*1.6)*.7;const G=g.createLinearGradient(-14,-26,14,2);G.addColorStop(0,'#6b5a4c');G.addColorStop(.5,'#3c2f28');G.addColorStop(1,'#1d1511');g.fillStyle=G;g.beginPath();g.moveTo(-15,2);g.quadraticCurveTo(-15,-14,-7,-20+b);g.quadraticCurveTo(0,-32+b,7,-20+b);g.quadraticCurveTo(15,-14,15,2);g.closePath();g.fill();g.strokeStyle='#ff6a5a';g.lineWidth=1.3;g.stroke();g.fillStyle='#120b08';g.beginPath();g.ellipse(0,-19+b,4.6,5.6,0,0,7);g.fill();ST(1,0,0,1,0,0)}
// поединок разведчиков: здесь падают мусульмане, поэтому своя сцена на щитах движка
function fall(x,y,q,c){if(q<=0||q>=1)return;for(let i=0;i<34;i++){const b=hs(i+x)*6.28,r=(10+hs(i+40)*58)*Math.sqrt(q);A((1-q)*.9);g.fillStyle=i%3?c:'#e8c28a';g.beginPath();g.arc(x+Math.cos(b)*r,y+Math.sin(b)*r*.7-q*8,1+hs(i+9)*2.2,0,7);g.fill()}A(1)}
const X1=430,X2=665,DY=905;
function duel(t){if(t<T.d0||t>T.ca)return;const s=ss(T.d0,T.d1,t),h=(a,b,x)=>t>a&&t<b?Math.pow(Math.abs(Math.sin((t-a)*4.1+x)),6):0,h1=h(T.d1,T.f1,X1),h2=h(T.d1,T.f2,X2),q=ss(T.f1+.5,T.f1+1.1,t),out=ss(sn(10,2)-.1,sn(10,2)+1.1,t),al=cl((t-T.d0)/.3);
 const O=[];const a1=t>T.f1?1-cl((t-T.f1)/.55):1,a2=t>T.f2?1-cl((t-T.f2)/.55):1;
 O.push([X1-34+h1*7,mix(DY+20,DY,s),1,-.62+h1*.55,al*a1,t>T.f1?a1:0]);O.push([X2-34+h2*7,mix(DY+20,DY,s),1,-.62+h2*.55,al*a2,t>T.f2?a2:0]);
 const eo=1-out;O.push([mix(X1+34-h1*7,X2-20,q),mix(DY-230,DY,s)-q*52-out*190,0,Math.PI+.62-h1*.55+(q>=1&&t<T.f2?.5*Math.abs(Math.sin(t*4)):0),al*eo]);O.push([X2+34-h2*7,mix(DY-230,DY,s)-out*200,0,Math.PI+.62-h2*.55,al*eo]);
 O.sort((a,b)=>a[1]-b[1]);for(const[x,y,m,a,al,f]of O)token(x,y,m,a,al,f||0,t);fall(X1-34,DY,(t-T.f1)/1.3,'#2fd0a0');fall(X2-34,DY,(t-T.f2)/1.3,'#2fd0a0');
 for(const[x,v]of[[X1,h1],[X2,h2]])if(v>0){halo(x,DY-20,20,'255,246,205',.95*v);A(v);g.strokeStyle='#fff6d2';g.lineWidth=1.6;for(let k=0;k<8;k++){const b=hs(k+Math.floor(t*4.1/3.14)*7+x)*6.28,r=6+hs(k+3)*17;g.beginPath();g.moveTo(x+Math.cos(b)*4,DY-20+Math.sin(b)*4);g.lineTo(x+Math.cos(b)*r,DY-20+Math.sin(b)*r);g.stroke()}A(1)}
 // свет над местом гибели Уккаши
 const l=cl((t-sn(10,2))/1);if(l>0){halo(X2-34,DY-6,120,'255,232,160',.5*l);for(let i=0;i<20;i++){const z=(t*.35+hs(i))%1;A(l*Math.sin(z*3.14)*.9);g.fillStyle='#fff3c8';g.beginPath();g.arc(X2-34+(hs(i+2)-.5)*90,DY+10-z*110,1.4+hs(i+5),0,7);g.fill()}A(1)}}
function fx(t){const L=T.L,k=scn(t);
 if(k=='m'&&t>T.c3)dust(t,24,260,820,480,110,.26);
 if(k=='q'){const mv=[];for(const c of CML_){const p=pos(c,t);mv.push([c,p])}mv.sort((a,b)=>a[1][1]-b[1][1]);dust(t,40,280,800,t>T.scare?1080:980,260,.24);for(const[c,p]of mv){const run=t>T.scare,m=Math.hypot(p[2],p[3])>6,f=m?Math.floor(t*(run?13:6)+c.ph)&3:1,d=run?(c.v%2?-1:1):(p[0]<540?1:-1),hop=run&&m?Math.abs(Math.sin(t*11+c.ph))*6:0;ST(.92*d,0,0,.92,p[0],p[1]-hop);g.drawImage(outl(CML.m[c.v][f],'#22d6a2'),-32,-52,64,64)}ST(1,0,0,1,0,0);[...SK].sort((a,b)=>a.y1-b.y1).forEach(q=>skin(q,t))}
 if(k=='n'){const a=.4*(1-.5*ss(T.nrun,T.c6,t));if(t>T.nhit)sparks(t,20,i=>[300+hs(i)*500,540+hs(i+3)*130]);dust(t,26,280,800,600,150,.2*cl((t-T.nhit)/.6));A(1);g.fillStyle=`rgba(8,14,46,${a})`;g.fillRect(-200,-200,1500,2300);g.globalCompositeOperation='lighter';for(const[x,y]of[[330,560],[430,600],[520,540],[640,590],[735,545],[800,585]]){const q=34*(1+.14*Math.sin(t*9+x)),G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,'rgba(255,176,70,.95)');G.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}
  const d=ss(T.nrun,T.c6,t);if(d>0){const G=g.createLinearGradient(1080,0,300,0);G.addColorStop(0,`rgba(255,140,60,${.3*d})`);G.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=G;g.fillRect(-200,-200,1500,2300)}g.globalCompositeOperation='source-over'}
 if(k=='g')dust(t,26,650,1060,800,150,.26*win(t,sn(6,2),T.c8,.5));
 if(k=='s'){if(t<T.hib+.3&&t>T.hib-1.3)sparks(t,8,i=>[520+(hs(i)-.5)*56,893+(hs(i+3)-.5)*26]);dust(t,10,430,590,1000,150,.2*win(t,T.c9,sn(9,1),.5));duel(t)}
 if(k=='f'){if(t<T.esc+.3)seat(560,470,t);dust(t,46,200,890,t<T.hit?950:810,170,.3*win(t,T.chg,T.cb,.6));if(t>T.hit&&t<T.brk+.6){const r=t>T.lv?690:880;sparks(t,26,i=>[215+hs(i)*(r-215),(808+(hs(i+3)-.5)*46)-ss(L[12],T.brk,t)*30])}dust(t,20,760,1050,770,120,.32*win(t,T.lv,T.brk+1,.5))}
 fade(t)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}
function moon(t){const a=win(t,T.c5,T.nrun+1,.4);if(a<=0)return;const x=955,y=400;A(a);let G=g.createRadialGradient(x,y,20,x,y,120);G.addColorStop(0,'rgba(214,226,255,.5)');G.addColorStop(1,'rgba(214,226,255,0)');g.fillStyle=G;g.fillRect(x-120,y-120,240,240);G=g.createRadialGradient(x-12,y-12,4,x,y,38);G.addColorStop(0,'#fffef2');G.addColorStop(1,'#c9d2e4');g.fillStyle=G;g.beginPath();g.arc(x,y,36,0,7);g.fill();g.fillStyle='rgba(140,152,180,.42)';for(const[u,v,r]of[[-10,-6,8],[9,5,6],[-3,14,5],[14,-12,4]]){g.beginPath();g.arc(x+u,y+v,r,0,7);g.fill()}A(1)}
function over(t){const L=T.L,E=TL.end,m=win,k=scn(t),M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},MP=(p,dy,s,c,a,b,sz)=>{if(a<=0)return;const e=at(...p);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al,ln=1)=>{const e=at(...p);ln?tag(e[0]+dx,e[1]+dy,a,b,al,...e):tag(e[0]+dx,e[1]+dy,a,b,al)},LD=(P,s,dy,a,al,b,c=GRN,o=.015)=>{if(al<=0)return;const p=along(P,Math.min(s,1)-o),e=at(p[0],p[1]-5);mark2(e[0],e[1],dy,a,c,al,b,22)},K='ХАЛИД ИБН ЎӘЛИД (р.а.)',AB='ӘБИЎ БӘКИР (р.а.)';moon(t);
 if(t<T.c1){const e=T.c1-.3;G(MD,-190,-10,'МӘДИЙНА',null,m(t,.3,e));G(MK,-190,20,'МЕККЕ',null,m(t,.3,e));G(TF,60,95,'ТАИФ',null,m(t,.5,e));G(BZ,-40,-120,'ТУЛАЙҲА','Жалған пайғамбар',m(t,2.4,e));G(YM,10,-110,'МУСАЙЛИМА','Жалған пайғамбар',m(t,3.2,e));tag(760,1290,'«НАМАЗ ОҚЫЙМЫЗ, ЗАКАТ БЕРМЕЙМИЗ»','Диннен қайтқан қәўимлер',m(t,sn(0,1)+.2,e))}
 else if(k=='m'&&t<T.c2){const e=T.c2-.3;M(T.ab,125,AB,GRN,m(t,T.c1+.2,e),'Пайғамбарымыздың ﷺ халифасы',24);{const p=at(556,945);tag(p[0],p[1]-150,'ҚӘЎИМЛЕРДИҢ ЕЛШИЛЕРИ','Закаттан бас тартты',m(t,T.c1+1.2,e),p[0],p[1]-22)}tag(540,372,'ЗАКАТ — МАЛДЫҢ ҲАҚЫСЫ','Бухарий, Муслим',m(t,L[1]+3,e))}
 else if(t<T.c3){const e=T.c3-.3;LD(US_P,fr(T.c2-1,T.c3+3,t,.24,.5),-90,'УСАМА ИБН ЗАЙД (р.а.)',m(t,T.c2+.2,e),'Тийкарғы әскер Шам тәрепте');G(MD,190,-10,'МӘДИЙНА','Қорғаўшысы аз',m(t,sn(1,1)+1.7,e))}
 else if(k=='m'){const e=T.c4-.3;tag(540,372,'ДИННЕН ҚАЙТҚАНЛАР','Мәдийнаға жақынлады',m(t,T.c3+.3,e));M(T.al,110,'ӘЛИЙ (р.а.)',GRN,m(t,sn(2,1)+1.5,e),'Ибн Әбиў Талиб',24);M(T.zu,190,'ЗУБАЙР (р.а.)',GRN,m(t,sn(2,1)+2.2,e),'Ибн Аўўам',24);M(T.ta,110,'ТАЛҲА (р.а.)',GRN,m(t,sn(2,1)+2.9,e),'Ибн Убайдуллаҳ',24);M(T.ab,95,AB,GRN,m(t,T.c3+.3,e),null,24)}
 else if(k=='q'){const e=T.c5-.3;M(T.hq,-150,'ҲИБАЛ',RED,m(t,T.c4+.2,T.scare+.5),'Тулайҳаның туўысқаны',24);{const p=at(540,760);tag(p[0]+230,p[1]-10,'ҮРЛЕНГЕН МЕСЛЕР','Арқан менен домалатты',m(t,T.roll+.3,T.scare+1.4),p[0]+60,p[1]+20)}tag(540,1300,'ТҮЙЕЛЕР ҮРКИП ҚАШТЫ','Бирақ ҳеш ким өлмеди · Табарий',m(t,T.scare+.5,e))}
 else if(k=='n'){const e=T.c6-.3;M(T.mc,t<T.nhit-.9?-95:135,AB,GRN,m(t,T.c5+.2,e),'Әскерди өзи баслады',24);M(T.ma,215,'АБДУЛЛАҲ ИБН МУҚАРРИН',GRN,m(t,T.c5+.7,T.nhit-1),'Шеп қанат',21);M(T.mb,215,'НУЪМАН ИБН МУҚАРРИН (р.а.)',GRN,m(t,T.c5+.7,T.nhit-1),'Оң қанат',21);tag(250,372,'ЗУЛ-ҚАССА','Душпан лагери уйқыда',m(t,T.c5+.4,T.nhit));tag(330,372,'ДУШПАН ҚАШТЫ',null,m(t,T.nrun-.2,e))}
 else if(t<T.c7){const e=T.c7-.3,f=sn(5,1);G(MD,-190,30,'МӘДИЙНА',null,m(t,T.c6+.2,e));LD(US_P,fr(T.c6-2,L[5]+1.5,t,.5,1.1),-90,'УСАМА ИБН ЗАЙД (р.а.)',m(t,T.c6+.2,L[5]+1.4),'Аман-есен қайтып келди');tag(760,1290,'11 ТОПАР','Ярым атаўдың ҳәр тәрепине атланды',m(t,L[5]+2.1,f-.1));
  {const p=along(ELEV[0],.55);G([p[0],p[1]],270,60,K,'Ең дәслеп — Тулайҳаға',m(t,f+.4,e))}G(BZ,40,-110,'ТУЛАЙҲА','Бузаха',m(t,f+1.4,e))}
 else if(k=='g'){const e=T.c8-.3;M(T.tg,t<sn(6,2)-.2?120:-105,'ТУЛАЙҲА ИБН ҲУЎАЙЛИД',RED,m(t,T.c7+.3,e),t<sn(6,1)?'Бану Асад басшысы':'Өзин пайғамбар деп жәриялады',24);tag(540,1240,'НАМАЗДАН СӘЖДЕНИ АЛЫП ТАСЛАДЫ',null,m(t,sn(6,1)+1.9,sn(6,2)-.1));M(T.ug,275,'УЯЙНА ИБН ҲИСН',RED,m(t,sn(6,2)+.3,e),'Фазара басшысы · 700 адам',24)}
 else if(k=='j'&&t<T.c9){const e=T.c9-.3,tb=sn(7,1);G(nB,190,-20,'БУЗАХА','Тулайҳа лагери',m(t,T.c8+.3,e));G(nM,-150,-90,'МӘДИЙНА',null,m(t,T.c8+.3,L[7]+1));LD(nK,fr(T.c8-1.5,L[7]+2.6,t,.25,.97),100,K,m(t,T.c8+.4,e),t<tb?'4000 жаўынгер менен':t<L[8]+3?'Күтип тур':'Әскери көбейди');
  G(nT,150,-105,'АДИЙ ИБН ҲАТИМ (р.а.)','Тай қәўими',m(t,L[7]+1.4,L[8]));tag(250,372,'«ҮШ КҮН КҮТИП ТУР»',null,m(t,L[7]+3,tb-.1));tag(230,372,'+ 500 ЖАЎЫНГЕР','Тай Исламға қайтты',m(t,tb+2.2,L[8]-.1));G(nJ,-180,40,'ЖАДИЛА ҚӘЎИМИ',null,m(t,L[8]+.2,e));tag(230,372,'+ 1000 АТЛЫ',null,m(t,L[8]+2.3,sn(8,1)-.05));tag(230,372,'ҚАН ТӨГИЛМЕДИ','Адий ибн Ҳатимниң мийнети',m(t,sn(8,1)+.05,e))}
 else if(k=='s'){const e=T.ca-.3;if(t<T.d0+.2){const x=T.d0-.1;M(T.uk,115,'УККАША ИБН МИХСАН (р.а.)',GRN,m(t,L[9]+.3,x),null,22);M(T.sb,215,'СӘБИТ ИБН АҚРАМ (р.а.)',GRN,m(t,L[9]+1.6,x),null,22);M(T.hs,-110,'ҲИБАЛ',RED,m(t,sn(9,1)-.9,T.hib+.5),'Тулайҳаның туўысқаны',22)}
  const s=ss(T.d0,T.d1,t),x=T.d1-.7;MP([X1-34,mix(DY+20,DY,s)],110,'СӘБИТ (р.а.)',GRN,m(t,x,T.f1+.7),t>T.f1?'Шейит болды':null,22);MP([X2-34,mix(DY+20,DY,s)],110,'УККАША (р.а.)',GRN,m(t,x,sn(10,2)-.1),t>T.f2?'Шейит болды':null,22);
  const q=ss(T.f1+.5,T.f1+1.1,t);MP([mix(X1+34,X2-20,q),mix(DY-230,DY,s)-q*52],-140-75*q,'САЛАМА',RED,m(t,x,sn(10,2)),'Тулайҳаның туўысқаны',22);MP([X2+34,mix(DY-230,DY,s)],-255,'ТУЛАЙҲА',RED,m(t,x,sn(10,2)),null,22);
  tag(540,1200,'ЖӘННЕТ ПЕНЕН ҚУЎАНДЫРЫЛҒАН САҲАБА','Есапсыз киретуғын жетпис мыңның бири · Бухарий',m(t,sn(10,2)+.6,e));MP([X2-34,DY],-150,'УККАША ИБН МИХСАН (р.а.)',GRN,m(t,sn(10,2)+.9,e),null,24)}
 else if(k=='f'){const e=T.cb-.3;M(T.kh,t<T.hit?105:t<L[12]-.1?150:75,K,GRN,m(t,T.ca+.2,sn(11,2)+.2)+m(t,L[12]+.3,T.lie-.4)+m(t,T.lv+.5,e),t<T.chg?'6000 жаўынгердиң сәркардасы':null,24);G([310,650],-60,-150,'БАНУ АСАД',null,m(t,T.ca+.5,T.hit));G([790,650],60,-150,'ФАЗАРА','Басшысы — Уяйна',m(t,T.ca+.8,T.hit));
  MP([560,465],150,'ТУЛАЙҲА',RED,m(t,sn(11,2)+.5,L[12]-.3),'Ўаҳий күткендей отырды',24);MP([560,455],-120,'ТУЛАЙҲА',RED,m(t,L[12]+.1,T.lie-.2),null,22);M(T.uy,-85,'УЯЙНА',RED,m(t,T.lie+.5,T.lv+2.3),'Фазараны алып кетти',24);
  const Q=[[T.q1,T.q2-.35,'1-РЕТ: «ЖАБРАИЛ КЕЛДИ МЕ?»','Тулайҳа: «Яқ»'],[T.q2-.3,T.q3-.35,'2-РЕТ: «ЖАБРАИЛ КЕЛДИ МЕ?»','Тулайҳа: «Яқ»'],[T.q3-.3,T.lie-.1,'3-РЕТ: «ЖАБРАИЛ КЕЛДИ МЕ?»','Тулайҳа: «Аўа»'],[T.lie,L[13]-.2,'«МЫНАЎ ӨТИРИКШИ ЕКЕН!»','Уяйна']];for(const[a,b,s,u]of Q)tag(560,1300,s,u,m(t,a,b,.2));
  tag(540,1240,'ДУШПАН САБЫ БУЗЫЛДЫ',null,m(t,L[13]+.1,T.esc-.1));M(T.te[0],-110,'ТУЛАЙҲА',RED,m(t,T.esc+.3,e),'Ҳаялы менен бирге қашты',24)}
 else if(k=='j'){const e=T.cc-.3,c=L[14]-.35;G(nB,-150,-70,'БУЗАХА',null,m(t,T.cb+.2,c));G(nG,60,-130,'ҒАМРА',null,m(t,T.cb+.2,c));LD(nU,fr(T.cb-.6,T.cb+2.1,t,.3,.96),t<T.cb+2.1?-70:-60,'УЯЙНА',m(t,T.cb+.3,T.cb+1.7),null,RED);LD(nU,fr(T.cb-.6,T.cb+2.7,t,.05,.9),110,K,m(t,T.cb+.3,c),t>T.cb+2.3?'Уяйнаны тутқынға алды':null);
  LD(nR,fr(c+.1,T.cc+.2,t,.08,1),-90,'УЯЙНА',m(t,c+.4,e),'Мәдийнаға жеткизилди',RED);G(nM,190,60,AB,'Уяйнаны кеширди',m(t,L[14]+.5,e))}
 else{const s=sn(14,1);G(MD,-170,20,'МӘДИЙНА',null,m(t,T.cc+.2,E-.2));G(BZ,-190,-50,'ТУЛАЙҲА','Тәўбе етип, мусылман болды',m(t,s+.4,E-.2));G(QD,-190,-20,'ҚАДИСИЯ','636-жыл шамасы',m(t,s+2.4,E-.2));G(NH,-60,-85,'НАҲАЎАНД','Шейит болған жери',m(t,s+4.6,E-.2));tag(620,1240,'ТӘЎБЕ ЕСИГИ АШЫҚ',null,m(t,sn(14,2),E-.1))}
}
