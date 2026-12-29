// Взятие Хиры, раби аль-авваль 12 г. х. (май 633), полная версия одним файлом (Акрам, гл. 23, карта 10; Табари, т. 11; Бухари, 3595). Север вверху.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ҲИРАНЫҢ АЛЫНЫЎЫ',year:'633-ЖЫЛ',date:'ИРАК ЖҮРИСИ · ҲИЖРИЙ 12',north:'up',scale:.52,glow:1,
 img:{iraq:'../../shaiqas_ozen_tolyq/src/iraq.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg',kamal:'../../shaiqas_ozen_tolyq/src/kamal.jpg',arab:'../../shaiqas_ozen_tolyq/src/arab.jpg',bogen:'../../shaiqas_ullais_tolyq/src/bogen.jpg',bogen2:'../../shaiqas_ullais_tolyq/src/bogen2.jpg',amgi:'amgi.jpg',hira:'hira.jpg',qala:'qala.jpg',aqs:'aqs.jpg'},
 cam:t=>{const L=T.L,[a]=CFG.sides;a.text=t<sn(6,2)?'ПАРСЫ ТОПАРЫ':t<L[8]?'ПАРСЫЛАР КЕТТИ':t<L[13]?'ТӨРТ ҚОРҒАН':'КЕЛИСИМ ДҮЗДИ';
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t),z=mix(p[1],q[1],s),h=540/z;return[1,z,cl(mix(p[2],q[2],s),h,1080-h),mix(p[3],q[3],s)]},
 sides:[{name:'ҚОРҒАЎШЫЛАР',n:12000,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:18000,loss:()=>0}],
 card:{date:'633-ЖЫЛ  |  ҲИЖРИЙ 12, РАБИЪУЛ-АЎЎАЛ АЙЫ',sub:'ҲИРА МЕНЕН КЕЛИСИМ ДҮЗИЛДИ',arSize:62,arGap:92,ar:['تُؤْتِى ٱلْمُلْكَ مَن تَشَآءُ','وَتَنزِعُ ٱلْمُلْكَ مِمَّن تَشَآءُ'],
  tr:['«Ҳүкимдарлықты қәлегениңе бересең','ҳәм ҳүкимдарлықты қәлегениңнен аласаң».'],ref:'«Әли Имран» сүреси, 26-аяттан',src:'Дәрек: Табарий; Бухарий, 3595; А. И. Акрам, «Аллаҳтың қылышы»'}};
const ULL=[324,1012],AMG=[318,975],HIR=[302,917],UA=[[336,1040],[324,1012],[318,978]];
const HE=[[882,1205],[888,1260],[905,1400],[902,1700]],HA=[[880,1180],[790,1225],[690,1235],[600,1290],[520,1400],[470,1560]],FQ=[[285,570],[795,570],[285,1050],[795,1050]],
 XP=[[690,1500],[560,1150],[330,980],[215,780],[250,560],[395,500],[480,560],[532,640],[538,760]],DR=[[690,1480],[610,1180],[560,1000],[540,880]],BK=[[1070,962],[900,988],[740,1014],[566,1052]],
 HM=[[795,519],[775,700],[700,890],[625,1030],[560,1106]],ERD=[[1075,540],[980,640],[860,780],[730,890]],MSG=[[830,1330],[800,1120],[740,1010],[700,960]];
const BO=[[508,905,0],[548,1010,.3],[512,1090,.6],[562,1180,.2],[515,1262,.8]];
// сцены: v — путь в Амгишию, g — пустой город, z — Медина, o — Азадбех, q — лодки и плотина, c — уход Азадбеха, x — обход с запада, n — четыре крепости, w — Белый дворец, m — старый мудрец, h — договор, s — намаз, y — хадис Ади
const scn=t=>{let r='v';for(const[a,k]of T.sc)if(t>=a)r=k;return r},_du=drawUnits,UL={};for(const k of'gzoqcnwmhs')UL[k]=[];
drawUnits=t=>{const s=UL[scn(t)];if(!s)return;U.length=0;U.push(...s);_du(t)};
const FM=['#12a077','#1fb3b0','#7fae2c','#2f8f3f','#0e7f93','#5cc08a'],FE=['#b5101a','#8f1c0c','#c23a12'];let PS,GC,GX;
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
const boatY=t=>mix(230,0,ss(T.q-.4,sn(4,1)+1,t))-mix(0,170,ss(sn(5,2)+1,T.c+1,t)),bob=(t,p)=>(t<sn(4,1)+1||t>sn(5,2)+.9?1:0)*Math.sin(t*2.6+p*7)*2.5;
function setup(L,E){Object.assign(T,{g:sn(0,1)-.25,z:L[2]-.25,o:L[3]-.25,q:L[4]-.25,c:L[6]-.25,x:L[7]-.25,n:L[8]-.25,w:L[10]-.25,m:L[11]-.25,h:L[13]-.25,s:sn(13,2)-.25,y:L[14]-.25,hit:sn(5,1)-.1,dam:sn(5,2)-.1,vol:sn(10,2)-.1});
 T.sc=['g','z','o','q','c','x','n','w','m','h','s','y'].map(k=>[T[k],k]);
 T.cam=[[0,2.4,330,985],[T.g-.02,2.7,325,975],[T.g,1.1,540,860,1],[L[1],1.25,540,840],[L[1]+2.6,1.55,540,850],[sn(1,1)+.4,1.3,540,900],[T.z-.02,1.15,540,860],[T.z,1.4,640,960,1],[sn(2,1),1.7,600,1000],[T.o-.02,1.75,590,1010],
  [T.o,1.7,560,760,1],[sn(3,1),1.5,590,830],[sn(3,2)-.2,1.35,640,900],[sn(3,2)+1.6,1.45,760,1070],[T.q-.02,1.45,760,1070],[T.q,1.3,560,1060,1],[sn(4,1)+1.4,1.45,560,1050],[L[5],1.3,580,1010],[L[5]+1.7,1.35,640,760],[T.hit+1.8,1.4,660,740],[T.dam,1.35,600,780],[T.dam+2,1.15,560,900],[T.c-.02,1.1,545,900],
  [T.c,1.45,660,900,1],[sn(6,1),1.4,680,850],[sn(6,2),1.2,620,840],[T.x-.02,1.15,600,830],[T.x,1.1,540,860,1],[sn(7,1),1.1,540,850],[sn(7,2),1.35,440,720],[T.n-.02,1.6,500,690],[T.n,1.08,540,820,1],[sn(8,1),1.12,540,815],[T.w-.02,1.1,540,815],
  [T.w,1.05,540,840,1],[sn(10,1)-.2,1.25,540,800],[T.vol+.4,1.3,540,800],[T.m-.02,1.2,540,820],[T.m,1.2,540,850,1],[sn(11,1),1.5,540,900],[sn(11,2)-.2,2,540,955],[L[12],1.95,540,955],[sn(12,0)+1.5,2.1,545,955],[T.h-.02,2,540,955],[T.h,1.08,540,820,1],[T.s-.02,1.14,540,820],[T.s,1.25,540,970,1],[T.y-.02,1.4,540,1010],
  [T.y,1.12,560,800,1],[sn(14,1)-.2,1.2,600,810],[E,1.25,610,810],[E+7,1.25,610,810]];
 const j=(a=6)=>(R()-.5)*a,one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 const col=(n,w,sp,k,cv=0,o=6)=>Array.from({length:n},(_,i)=>[i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 PS=col(40,4,.04,'m',8,6.4);GX=col(64,4,.022,'m',12,9);GC=col(20,2,.045,'m',6,12);
 // === Амгишия
 T.kg=one('g',[[-9,540,1420],[T.g,540,1330],[L[1]+.4,540,900]],{s:'h',v:1,face:t=>t>L[1]+.5?[0,-1]:[0,-1]});
 for(let i=0;i<72;i++){const c=i%4,r=i/4|0,x=540+(c-1.5)*21+j(5),y=60+r*25,J=R(),a=R()<.5?-1:1,X=540+a*(120+R()*350),Y=846+j(26);one('g',[[-9,x,1370+y],[T.g,x,1330+y],[L[1]+.4,x,900+y],[L[1]+.6+J,x,900+y],...(r<9?[[L[1]+2+J*1.6,540+j(40),850+j(20)],[L[1]+3.4+J*1.6,X,Y]]:[])],{s:r<2?'h':'m',v:i%4,fl:i==9?FM[2]:0})}
 // === Медина
 T.az=one('z',[[-9,520,1060]],{v:2,face:()=>[1,-.4]});for(let i=0;i<44;i++){const s=i%2?1:-1,q=(i>>1)/22,x=mix(1010,560,q)+j(10),y=mix(975,1050,q)+j(8);one('z',[[-9,x,y+s*44],[sn(2,1)-.4,x,y+s*44],[sn(2,1)+1.2,mix(x,560,.35),mix(y,1052,.35)+s*(44+R()*34)]],{v:i%4,face:()=>[-1,-s*.3]})}
 // === Азадбех у Хиры
 const camp=(s)=>{for(let i=0;i<78;i++){const c=i%13,r=i/13|0,x=590+c*16+j(4),y=905+r*17+j(3),X=470+R()*150,Y=720+R()*70,q=r==5&&c%3==0,o={s:q?'q':'p',v:i%3,face:()=>[0,1],fl:i==19||i==32?FE[0]:0};
  if(s=='o')one(s,[[-9,X,Y],[sn(3,1)-.3+R()*.7,X,Y],[sn(3,1)+1.4+R()*.6,x,y]],o);else{const J=(12-c)*.09+R()*.4;one(s,[[-9,x,y],[sn(6,2)-.2+J,x,y],[sn(6,2)+1.3+J,840,870+j(50)],[sn(6,2)+3.2+J,1130,800+j(70)]],{...o,face:t=>t<sn(6,2)?[0,1]:[1,-.2]})}}};camp('o');camp('c');
 T.ao=one('o',[[-9,540,745],[sn(3,1)-.4,540,745],[sn(3,1)+1.5,690,880]],{s:'q',v:0,face:()=>[0,1]});T.ac=one('c',[[-9,690,880],[sn(6,2),690,880],[sn(6,2)+1.5,840,850],[sn(6,2)+3.4,1130,790]],{s:'q',v:0});
 T.so=one('o',[[-9,650,1030],[sn(3,2)-.1,650,1030],[sn(3,2)+1.7,800,1130]],{s:'q',v:2,face:()=>[1,.5]});for(let i=0;i<16;i++){const x=(i%8)*17+j(4),y=(i/8|0)*22+j(4),J=R()*.3;one('o',[[-9,X0(x),1045+y],[sn(3,1)+1.2,X0(x),1045+y],[sn(3,2)-.1+J,X0(x),1045+y],[sn(3,2)+1.7+J,720+x*.9,1130+y]],{s:'q',v:i%3,face:()=>[1,.5]})}
 T.ms=one('c',[[-9,830,1330],[L[6]-.2,800,1190],[L[6]+1.5,715,905]],{s:'q',v:2,face:()=>[-.5,-1]});T.mk=one('c',[[-9,1090,560],[sn(6,1)-.3,1090,560],[sn(6,1)+1.6,735,860]],{s:'q',v:1,face:()=>[-1,.8]});
 // === лодки, плотина
 for(const[x,y,p]of BO)for(let i=0;i<4;i++){const u=one('q',[[-9,x,y]],{v:i%4,d:0});const X=x-24+i*16;u.k=[[-9,X,y-9+230]];for(let q=0;q<=70;q++){const tt=mix(T.q-.4,T.c+1,q/70);u.k.push([tt,X,y-9+boatY(tt)])}}
 for(let i=0;i<48;i++){const sd=i%2,x=sd?235+(i%6)*24+j(6):770+(i%6)*24+j(6),y=880+(i/6|0)*48+j(8),J=R()*.3;one('q',[[-9,x,y+270],[T.q,x,y+240],[sn(4,1)+1+J,x,y],[sn(5,2)+1.2+J,x,y],[T.c+1,x,y-190]],{s:i%5==0?'h':'m',v:i%4,fl:i==13||i==14?FM[i%2?0:3]:0})}
 T.kq=one('q',[[-9,735,1090],[T.q,735,1060],[sn(4,1)+1,735,915],[L[5]-.1,735,900],[T.hit,775,690],[T.hit+1.6,790,620],[sn(5,2)+1.2,740,700]],{s:'h',v:1});
 for(let i=0;i<26;i++){const x=730+(i%7)*26+j(6),y=(i/7|0)*30+j(6),J=R()*.25;one('q',[[-9,x,1500+y],[sn(4,2)-.5,x,1420+y],[L[5]-.2+J,x,880+y],[T.hit+J,x,690+y*.7],[T.hit+1.8+J,x+j(20),610+y*.8]],{s:'h',v:i%4,fr:t=>t>T.hit&&t<T.hit+2.6})}
 for(let i=0;i<34;i++){const x=715+(i%8)*28+j(12),y=555+(i/8|0)*26+j(10),r=i/8|0,q=i%3==0;one('q',[[-9,x,y],[T.hit,x,y],[T.hit+.9,x+j(14),y+6]],{s:q?'q':'p',v:i%3,face:t=>t<T.hit-.6?[Math.sin(i),Math.cos(i*2)]:[0,1],fr:t=>t>T.hit&&t<T.hit+2.5,die:T.hit+.3+(4-r)*.35+R()*.7,fl:i==11?FE[0]:0})}
 T.sq=one('q',[[-9,815,600],[T.hit,815,600],[T.hit+1,810,612]],{s:'q',v:0,face:()=>[0,1],die:sn(5,1)+3.1,fr:t=>t>T.hit});
 // === город и четыре крепости
 for(const s of['n','h'])FQ.forEach(([fx,fy],f)=>{for(let i=0;i<9;i++)one(s,[[-9,fx-68+i*17,fy+24]],{s:'p',v:3,face:()=>[0,1]});
  for(let i=0;i<30;i++){const c=i%10,r=i/10|0,x=fx+(c-4.5)*17+j(4),y=fy+112+r*22+j(3),sx=540+(c%5-2)*17+j(4),sy=(f*6+(c/5|0)*3+r)*21,J=R()*.4,o={v:i%4,fl:i==4?FM[f]:0,face:()=>[0,-1]};
   if(s=='h')one(s,[[-9,x,y]],o);else one(s,[[-9,sx,sy-420],[T.n,sx,sy-330],[sn(8,1)+1,sx,sy+520],[sn(8,2)-.3+J,sx,sy+520],[sn(8,2)+1.1+J,mix(sx,x,.7),f<2?790:810],[sn(8,2)+2.2+J,x,y]],{...o,face:t=>t<sn(8,2)?[0,1]:[0,-1]})}});
 T.cm=FQ.map(([x,y],f)=>one('n',[[-9,540+(f%2?50:-50),760+(f>1?60:0)-900],[T.n,540+(f%2?50:-50),760+(f>1?60:0)-800],[sn(8,1)+1,540+(f%2?50:-50),760+(f>1?60:0)],[sn(8,2)-.2,540+(f%2?50:-50),760+(f>1?60:0)],[sn(8,2)+2,x,y+92]],{s:'h',v:f}));
 T.kn=one('n',[[-9,540,0],[T.n,540,60],[sn(8,1)+1,540,900]],{s:'h',v:1,face:t=>t<sn(8,2)?[0,1]:[0,-1]});T.kh=one('h',[[-9,540,900]],{s:'h',v:1});
 // === Белый дворец
 for(let i=0;i<30;i++){const x=290+i*17.2+j(4);if(Math.abs(x-540)<26)continue;one('w',[[-9,x,704]],{s:'p',v:3,face:()=>[0,1],die:R()<.62?T.vol+.6+R()*1.9:1e9})}
 for(let i=0;i<120;i++){const c=i%20,r=i/20|0,x=540+(c-9.5)*31+j(8),y=960+r*31+j(6),A1=r<2;one('w',[[-9,x,y+260],[T.w,x,y+230],[sn(10,1)-.5+R()*.3,x,y],[T.vol-1+R()*.3,x,y],[T.vol+.1,x,A1?y-48:y]],{v:i%4,die:r==0&&c%8==3?sn(10,1)+1.4+R()*1.4:1e9,fl:r==2&&c%7==3?FM[c%6]:0})}
 T.dw=one('w',[[-9,540,1170],[T.w,540,1140],[sn(10,1)-.4,540,912],[T.vol,540,870]],{s:'m',v:2});
 // === переговоры
 for(let i=0;i<13;i++)if(i!=6)one('m',[[-9,400+i*23,742]],{s:'p',v:3,face:()=>[0,1]});
 T.km=one('m',[[-9,540,1010]],{s:'m',v:1});T.am=one('m',[[-9,540,796],[sn(11,1)-.4,540,796],[sn(11,2)+.2,540,945]],{s:'m',v:3,face:()=>[0,1]});
 T.sv=one('m',[[-9,540,780],[sn(11,1)+.2,540,780],[sn(11,2)+.5,592,922]],{s:'m',v:3,face:()=>[0,1]});
 for(let i=0;i<14;i++){const s=i%2?1:-1,q=(i>>1);one('m',[[-9,540+s*(48+q*20),1022+q*5+j(4)]],{v:i%4,face:()=>[-s*.4,-1]})}for(let i=0;i<72;i++)one('m',[[-9,540+(i%18-8.5)*29+j(6),1120+(i/18|0)*30+j(5)]],{s:i>53&&i%3==0?'h':'m',v:i%4,fl:i%18==5&&i<18||i%18==12&&i<18?FM[i%6]:0});
 // === победный намаз: ряды к югу, к Каабе
 T.ks=one('s',[[-9,540,1190]],{s:'m',v:1,face:()=>[0,1]});for(let i=0;i<96;i++)one('s',[[-9,540+(i%16-7.5)*30+j(2),950+(i/16|0)*33]],{v:(i*7)%4,face:()=>[0,1]});
}
const X0=x=>600+x*1.05;
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
function cross(x,y,r,al){if(al<=0)return;A(al);g.lineCap='round';for(const[w,c]of[[13,'rgba(0,0,0,.6)'],[8,'#ff5a4d']]){seg(g,x-r,y-r,x+r,y+r,w,c);seg(g,x+r,y-r,x-r,y+r,w,c)}g.lineCap='butt';A(1)}
function river(P,w){ST(1,0,0,1,0,0);A(1);const o=curve(P,1);g.lineCap=g.lineJoin='round';for(const[k,c]of[[w+5,'rgba(62,82,40,.8)'],[w,'#1f5a72'],[w*.45,'#174660']]){g.strokeStyle=c;g.lineWidth=k;g.beginPath();o.forEach(p=>g.lineTo(p[0],p[1]));g.stroke()}g.lineCap='butt'}
function dash(P,s,al,c='#ffb0a4',w=5){if(al<=0)return;const o=curve(P,Math.max(.03,s));A(al);g.lineCap='round';for(const[k,q]of[[w+4,'rgba(0,0,0,.5)'],[w,c]]){g.strokeStyle=q;g.lineWidth=k;g.setLineDash([13,13]);g.beginPath();o.forEach(p=>g.lineTo(p[0],p[1]));g.stroke()}g.setLineDash([]);g.lineCap='butt';A(1)}
function boat(t,x,y,p){y+=boatY(t)+bob(t,p);const w=bob(t,p)!=0;A(.4);g.fillStyle=w?'#0a2230':'#2a1a0e';g.beginPath();g.ellipse(x+4,y+9,46,11,0,0,7);g.fill();A(1);g.fillStyle='#5c3a20';g.beginPath();g.moveTo(x-46,y-11);g.lineTo(x+46,y-11);g.lineTo(x+32,y+11);g.lineTo(x-32,y+11);g.fill();g.fillStyle='#2c1a10';g.beginPath();g.moveTo(x-40,y-8);g.lineTo(x+40,y-8);g.lineTo(x+30,y+1);g.lineTo(x-30,y+1);g.fill();g.strokeStyle='#b98a52';g.lineWidth=2.5;g.beginPath();g.moveTo(x-46,y-11);g.lineTo(x+46,y-11);g.stroke();for(const[a,c]of[[-34,'#b0894e'],[31,'#8d6a3a']]){g.fillStyle=c;g.beginPath();g.ellipse(x+a,y-8,7,6,0,0,7);g.fill()}}
function under(t){const L=T.L,k=scn(t);A(1);ST(1,0,0,1,0,0);const I={v:'iraq',g:'amgi',o:'hira',q:'bogen',c:'hira',x:'hira',n:'qala',h:'qala',w:'aqs',m:'kamal',s:'kamal',y:'arab'}[k];g.drawImage(IMG[I||'mad'],0,0,...(I?[1080,1920]:[IMG.mad.width,IMG.mad.height].map(v=>v*1080/IMG.mad.width)));
 if(k=='v'){halo(AMG[0],AMG[1],44,'255,190,90',.5);party(t,UA,fr(.2,T.g+.3,t,.25,.97),PS,1,.3,1,'g')}
 if(k=='g'){const a=win(t,L[1]+.2,sn(1,1),.6);for(const x of[150,320,760,930])halo(x,848,110+8*Math.sin(t*4+x),'255,205,90',.5*a);if(t>sn(1,1)-.3)party(t,[[540,900],[540,1080],[470,1230],[300,1350],[80,1420]],fr(sn(1,1)-.3,T.z+.2,t,.1,.95),GC,cl((t-sn(1,1)+.3)/.4),1.05,1,'n');if(t>sn(1,2)){A(.34*ss(sn(1,2)+.2,T.z,t));g.fillStyle='#1c120a';g.fillRect(0,0,1080,1920);A(1)}}
 if(k=='z')party(t,BK,fr(T.z-.3,sn(2,1)+1.5,t,.3,.98),GC,1,.92,t<sn(2,1)+1.5,'n');
 if(k=='o'||k=='c'||k=='x'){const s=k=='o'?ss(sn(3,2)+1.6,T.q,t):0;if(s>0){A(s*.9);g.lineCap='round';g.strokeStyle='#8a6b45';g.lineWidth=62;g.beginPath();curve(HE,1).forEach(p=>g.lineTo(p[0],p[1]));g.stroke();g.strokeStyle='#1d5a78';g.lineWidth=30;g.beginPath();curve(HA,s).forEach(p=>g.lineTo(p[0],p[1]));g.stroke();A(cl(s*3));g.lineCap='butt';g.strokeStyle='#5a3a20';g.lineWidth=15;g.beginPath();g.moveTo(836,1196);g.lineTo(934,1186);g.stroke();g.strokeStyle='#c08a52';g.lineWidth=7;g.beginPath();g.moveTo(836,1192);g.lineTo(934,1182);g.stroke();A(1)}
  if(k=='c'){dash(MSG,ss(T.c,L[6]+1.5,t),win(t,T.c,sn(6,1)));dash(ERD,ss(sn(6,1)-.2,sn(6,1)+1.6,t),win(t,sn(6,1)-.2,sn(6,2)+.3))}
  if(k=='x')party(t,XP,fr(T.x-.2,T.n+.3,t,.02,.985),GX,1,.74,1,'g')}
 if(k=='q'){const w=1-ss(sn(4,1)-.1,sn(4,1)+1.5,t);if(w>0){A(w);g.save();g.beginPath();g.rect(0,706,1080,1214);g.clip();g.drawImage(IMG.bogen2,0,0,1080,1920);g.restore();A(1)}
  if(t>T.dam){const y1=mix(690,1700,ss(T.dam,T.dam+2.6,t));g.save();g.beginPath();g.rect(0,0,1080,y1);g.clip();g.drawImage(IMG.bogen2,0,0,1080,1920);g.restore()}
  if(w>.6||t>T.dam)for(let i=0;i<24;i++){const q=(t*.35+hs(i))%1,y=700+q*800;if(t>T.dam&&y>mix(690,1700,ss(T.dam,T.dam+2.6,t))-10)continue;const x=530+Math.sin(y*.012)*26+(hs(i+9)-.5)*130;A(.35*Math.sin(q*3.14));seg(g,x,y,x+3,y+22,3,'#d5eef5')}A(1);for(const b of BO)boat(t,...b)}
 if(k=='h')for(const[x,y]of FQ)halo(x,y+20,150+6*Math.sin(t*3),'70,255,190',.4*ss(T.h+.3,T.h+1.4,t));
 if(k=='s')halo(540,1060,330,'255,226,160',.3);
 if(k=='m'&&t>sn(11,2))halo(540,975,110,'255,226,160',.3);
 if(k=='y'){halo(560,1106,60+5*Math.sin(t*3),'255,215,120',.65);halo(795,519,48,'70,255,190',.5);const s=ss(sn(14,0)+4.2,sn(14,1)-.4,t);dash(HM,s,cl((t-sn(14,0)-4)/.4),'#ffe7ad',5);if(s>.02&&s<1){const p=along(HM,s);halo(p[0],p[1],20,'255,255,220',.9)}}
}
function fx(t){const L=T.L,k=scn(t);
 if(k=='g'&&t>sn(1,2))dust(t,40,80,1000,820,640,.42*ss(sn(1,2)+.1,sn(1,2)+1,t));
 if(k=='q'){dust(t,20,700,900,mix(1100,680,ss(L[5]-.2,T.hit,t)),100,.28*win(t,L[5]-.4,T.dam+.4,.5));if(t>T.hit&&t<T.hit+2.8)sparks(t,18,i=>[720+hs(i)*190,570+hs(i+3)*110])}
 if(k=='c')dust(t,20,650,1000,890,110,.22*win(t,sn(6,2),T.x+1,.5));
 if(k=='x'){const b=win(t,T.x+.3,sn(7,1)+.3);dash(DR,ss(T.x+.2,T.x+1.2,t),b,'#ffb0a0',5);cross(560,1000,26,cl((t-T.x-1)/.25)*b);halo(400,455,70,'255,215,120',.45*win(t,sn(7,1)+.3,T.n,.4))}
 if(k=='w'){const a=sn(10,1)-.1,b=T.vol+1;for(let i=0;i<16;i++){const D=1.05,z=t/D+hs(i),q=z%1,id=Math.floor(z)*31+i,t0=t-q*D;if(t0<a||t0>b)continue;const x0=300+hs(id)*480,x1=x0+(hs(id+2)-.5)*110,y1=880+hs(id+4)*80,x=mix(x0,x1,q),y=mix(690,y1,q*q*.6+q*.4)-Math.sin(q*3.14)*60;g.save();g.translate(x,y);g.rotate(q*9+id);A(Math.min(1,(1-q)*7));g.fillStyle='#5d2d16';g.fillRect(-11,-5,24,13);g.fillStyle='#c4733d';g.fillRect(-12,-7,24,13);g.fillStyle='#e6a067';g.fillRect(-12,-6,24,4);g.restore();if(q>.9)dust(t,1,x-5,x+5,y,6,.4)}A(1);
  volley(t,T.vol,T.m-.5,46,i=>[260+hs(i)*560,900+hs(i+7)*40],i=>[290+hs(i)*500,690+hs(i+5)*20],'#eafff6')}
 if(k=='m'){const a=win(t,L[12]+1.1,sn(12,2)+.4);if(a>0){const s=ss(L[12]+1.5,L[12]+2.6,t),x=mix(596,562,s),y=mix(900,988,s);halo(x,y,24,'190,255,120',.7*a);A(a);g.fillStyle='#4a2c14';g.beginPath();g.ellipse(x,y+3,7.5,8.5,0,0,7);g.fill();g.fillStyle='#a8763c';g.beginPath();g.ellipse(x-1,y+2,6,7,0,0,7);g.fill();g.strokeStyle='#f0d59a';g.lineWidth=2;g.beginPath();g.moveTo(x-5,y-5);g.lineTo(x+4,y-5);g.stroke();A(1)}}
 if(k=='n'){const a=Math.max(win(t,L[9]+.3,sn(9,1),.8),0);A(.4*a);ST(1,0,0,1,0,0);g.fillStyle='#0a1230';g.fillRect(-300,-300,W+800,2600);A(1)}
 fade(t)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);ST(1,0,0,1,0,0);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}

function over(t){const L=T.L,E=TL.end,m=win,k=scn(t),GD='#e0b050',M=(u,dy,s,c,a,b,sz=24)=>{if(a<=0)return;const q=pos(u,t);if(q[1]<0)return;const e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al,ln=1)=>{const e=at(...p);ln?tag(e[0]+dx,e[1]+dy,a,b,al,...e):tag(e[0]+dx,e[1]+dy,a,b,al)},LD=(P,s,dy,a,al,b,c=GRN,o=.015)=>{if(al<=0)return;const p=along(P,Math.max(.02,Math.min(s,1)-o)),e=at(p[0],p[1]-5);mark2(e[0],e[1],dy,a,c,al,b,22)},top=(a,b,x,y)=>tag(540,372,a,b,m(t,x,y)),low=(a,b,x,y)=>tag(600,1275,a,b,m(t,x,y)),K='ХАЛИД ИБН ЎӘЛИД (р.а.)',AZ='АЗАДБЕҲ',AM='АМР ИБН АБДУЛМАСИҲ';
 if(k=='v'){const e=T.g-.2;G(ULL,190,60,'УЛЛАЙС','Алдыңғы урыс',m(t,.4,e));G(AMG,-170,-70,'АМҒИШИЯ',null,m(t,.8,e));G(HIR,170,-70,'ҲИРА',null,m(t,1.2,e))}
 else if(k=='g'){const e=T.z-.3;top('АМҒИШИЯ','Ҳираға тең бай қала',T.g+.3,sn(0,2)-.1);top('ҚАЛА БОС','Турғынлары қашып кеткен',sn(0,2)+.1,L[1]);M(T.kg,-120,K,GRN,m(t,sn(0,2)+.4,sn(1,1)-.2));top('БУРЫН БОЛМАҒАН ОЛЖА',null,L[1]+.7,sn(1,1)-.1);low('БЕСТЕН БИРИ — МӘДИЙНАҒА',null,sn(1,1)+.3,sn(1,2)-.1);top('ҚАЛА ҚЫЙРАТЫЛДЫ',null,sn(1,2)+.5,e)}
 else if(k=='z'){const e=T.o-.3;M(T.az,95,'ӘБИЎ БӘКИР (р.а.)',GRN,m(t,T.z+.3,e),'Мәдийна');top('ЖЕҢИС ХАБАРЫ',null,T.z+.4,sn(2,1)-.1);top('«АРЫСЛАНЫҢЫЗ ДУШПАН АРЫСЛАНЫН ЖЕҢДИ»',null,sn(2,1)+1,sn(2,2)-.1);top('«ҲАЯЛЛАР ХАЛИДТЕЙ УЛ ТУЎА АЛМАЙДЫ»',null,sn(2,2)+.1,e)}
 else if(k=='o'){const e=T.q-.3;M(T.ao,t<sn(3,1)+.6?-130:-110,AZ,RED,m(t,T.o+.3,e),'Ҳираның парсы әмири');G([470,740],-140,110,'ҲИРА',null,m(t,T.o+.5,sn(3,2)));top('ӘСКЕР ҚАЛА СЫРТЫНДА',null,sn(3,1)+.5,sn(3,2)-.1);M(T.so,-100,'АЗАДБЕҲТИҢ УЛЫ',RED,m(t,sn(3,2)+.2,e));low('ЕВФРАТ БӨГЕЛДИ',null,sn(3,2)+2.1,e)}
 else if(k=='q'){const e=T.c-.3;M(T.kq,t>T.hit-1?120:-100,K,GRN,m(t,T.q+.3,e));top('ӘСКЕР ҲӘМ ЖҮК ҚАЙЫҚТА',null,T.q+.4,sn(4,1)-.1);top('СУЎ ТАРТЫЛДЫ','Қайықлар қумға отырып қалды',sn(4,1)+.8,sn(4,2)-.1);top('«ПАРСЫЛАР СУЎДЫ БУРЫП ЖИБЕРДИ»','Қайықшылардың сөзи',sn(4,2)+.1,L[5]-.1);top('ТОСАТТАН ҲҮЖИМ',null,L[5]+1,sn(5,1)+.2);M(T.sq,-120,'АЗАДБЕҲТИҢ УЛЫ',RED,m(t,L[5]+1.5,sn(5,1)+3.1),t>sn(5,1)+2.2?'Набыт болды':null);low('СУЎ АРНАСЫНА ҚАЙТТЫ',null,sn(5,2)+.4,e)}
 else if(k=='c'){const e=T.x-.3;M(T.ac,-130,AZ,RED,m(t,T.c+.3,sn(6,2)+2),t<sn(6,1)?'Улынан айырылды':null);top('ПАТША АРДАШЕР ӨЛДИ','Пайтахттан жеткен хабар',sn(6,1)+.3,sn(6,2)-.1);top('УРЫСПАЙ КЕТТИ','Евфраттан өтип, пайтахтқа шегинди',sn(6,2)+.4,e);G([530,740],-140,110,'ҲИРА',null,m(t,T.c+.4,e))}
 else if(k=='x'){const e=T.n-.3;LD(XP,fr(T.x-.2,T.n+.3,t,.02,.985),t<sn(7,1)+.4?-110:120,K,m(t,T.x+.5,e));G([540,730],190,-40,'ҲИРА',null,m(t,T.x+.4,e));G([400,440],150,-60,'ХАЎАРНАҚ','Ҳира жанындағы сарай',m(t,sn(7,1)+.3,e));low('БАТЫСТАН АЙЛАНЫП ӨТТИ',null,sn(7,1)+.2,e)}
 else if(k=='n'){const e=T.w-.3,f=sn(8,2),N=[['АҚ САРАЙ','Ияс ибн Қабиса'],['АДАСИЙ САРАЙЫ','Адий ибн Адий'],['МАЗИН САРАЙЫ','Ибн Аккал'],['БУҚАЙЛА САРАЙЫ','Амр ибн Абдулмасиҳ']],C=[['ДИРАР ИБН АЗЎАР (р.а.)'],['ДИРАР ИБН ХАТТАБ (р.а.)'],['ДИРАР ИБН МУҚАРРИН'],['МУСАННА ИБН ҲАРИСА']];
  FQ.forEach((p,i)=>G([p[0],p[1]-88],0,-56,N[i][0],N[i][1],m(t,sn(8,0)+1.6+i*.35,sn(9,1)-.2),0));T.cm.forEach((u,i)=>M(u,i<2?92:92,C[i][0],GRN,m(t,f+1.6+i*.25,L[9]+2.2),null,20));M(T.kn,-90,K,GRN,m(t,sn(8,1)+.6,f+.5));
  const s=sn(9,1);tag(540,800,'БИР КҮН МҮДДЕТ',null,m(t,L[9]+.5,s-.2));['ИСЛАМ','ЖИЗЯ','УРЫС'].forEach((x,i)=>tag(270+i*270,800,x,null,m(t,s+[1.35,2.25,3.4][i],sn(9,2)-.05)));top('ҚОРҒАНДАҒЫЛАР УРЫСТЫ ТАҢЛАДЫ',null,sn(9,2)+.1,e)}
 else if(k=='w'){const e=T.m-.3;M(T.dw,t<T.vol?180:150,'ДИРАР ИБН АЗЎАР (р.а.)',GRN,m(t,T.w+.3,e));top('АҚ САРАЙ','Қорғаўшысы — Ияс ибн Қабиса',T.w+.4,sn(10,1)-.1);top('ЫЛАЙ ДОМАЛАҚЛАР ЫЛАҚТЫРДЫ',null,sn(10,1)+.2,T.vol-.1);top('САДАҚШЫЛАР ДИЙЎАЛДЫ БОСАТТЫ',null,T.vol+.6,e)}
 else if(k=='m'){const e=T.h-.3,q=sn(11,2),a=t<L[12]-.1;M(T.km,105,K,GRN,m(t,T.m+.4,e),a?(t>q+.4?'«Қайда баратырсаң?»':null):t>sn(12,2)?'«Ҳеш ким әжелинен бурын өлмейди»':null);top('ҚОРҒАНЛАР КЕЛИСИМ СОРАДЫ',null,T.m+.4,sn(11,1)-.1);M(T.am,-150,AM,GD,m(t,sn(11,1)+.4,e),a?(t>q+2.9?'«Ақыретке»':'Ҳираның ғарры данасы'):t>sn(12,1)+1?'«Халқыма жаманлық апарғанша, өлгеним артық»':null);G([592,920],210,30,'УЎ САЛЫНҒАН ДОРБА',null,m(t,L[12]+1.3,sn(12,1)))}
 else if(k=='h'){const e=T.s-.3;tag(540,790,'190 000 ДИРҲАМ','Жыллық жизя',m(t,T.h+1.4,sn(13,1)-.1));tag(540,790,'МУСЫЛМАНЛАР ҲИРАНЫ ҚОРҒАЙДЫ','Келисимниң шәрти',m(t,sn(13,1)+.2,e));top('ҚОРҒАНЛАРДЫҢ ДӘРЎАЗАСЫ АШЫЛДЫ',null,T.h+.3,e);M(T.kh,150,K,GRN,m(t,T.h+.4,e))}
 else if(k=='s'){const e=T.y-.3;M(T.ks,75,K,GRN,m(t,T.s+.3,e));top('ЖЕҢИС НАМАЗЫ','Сегиз ракат',T.s+.4,e)}
 else{const e=E-.1,s=sn(14,1);G([795,519],110,-90,'ҲИРА',null,m(t,T.y+.4,e));G([560,1106],-190,0,'МЕККЕ','Кәъба',m(t,T.y+.8,e));top('ПАЙҒАМБАРЫМЫЗДЫҢ ﷺ СӨЗИ','Бухарий, 3595-ҳәдис',T.y+.5,s-.1);tag(720,1312,'«АЛЛАҲТАН БАСҚА ҲЕШ КИМНЕН ҚОРЫҚПАЙ»','Ҳирадан Кәъбаға шекем',m(t,sn(14,0)+5.6,s-.1));top('АДИЙ ИБН ҲАТИМ (р.а.)','Буны өз көзи менен көрди',s+.1,e)}
}
