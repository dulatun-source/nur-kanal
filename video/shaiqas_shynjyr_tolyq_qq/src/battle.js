// Битва цепей (Зат ас-Салясиль, Казима), мухаррам 12 г. х., полная версия одним файлом (Акрам, гл. 18–19, карты 11–12; Табари, т. 11). На поле у Казимы вверху северо-восток.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ШЫНЖЫРЛАР УРЫСЫ',year:'633-ЖЫЛ',date:'ИРАК ЖҮРИСИ · ҲИЖРИЙ 12',north:'up',northA:t=>'sribde'.includes(scn(t))?-Math.PI*.75:null,scale:.52,glow:1,
 img:{arab:'arab.jpg',kaz:'kaz.jpg',field:'field.jpg',port:'port.jpg',fort:'../../shaiqas_iamama_tolyq/src/fort.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg'},
 cam:t=>{const L=T.L,[a,m]=CFG.sides;a.text=t<L[8]-.2?'ПАТША ӘСКЕРИ':t<T.brk?'САНЫ КӨБИРЕК':'ЖЕҢИЛДИ';m.n=t<T.lv+1.6?13000:t<sn(2,0)+2.2?2000:t<sn(2,2)-.1?10000:18000;
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t);const z=mix(p[1],q[1],s),h=540/z;return[1,z,cl(mix(p[2],q[2],s),h,1080-h),mix(p[3],q[3],s)]},
 sides:[{name:'ПАРСЫЛАР',n:24000,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:13000,loss:()=>0}],
 card:{date:'633-ЖЫЛ  |  ҲИЖРИЙ 12-ЖЫЛ',sub:'ИРАКТАҒЫ БИРИНШИ ЖЕҢИС',arSize:62,arGap:88,ar:['وَلَا يَحِيقُ ٱلْمَكْرُ ٱلسَّيِّئُ','إِلَّا بِأَهْلِهِۦ'],
  tr:['«Жаман ҳийле-нәйрең','тек өз ийесиниң басына жетеди».'],ref:'«Фатир» сүреси, 43-аяттан',src:'Дәрек: Табарий; А. И. Акрам, «Аллаҳтың қылышы»'}};
const PT=(a,b)=>[540+(a-39.5)*51,340+(34.9-b)*57];
const MD=PT(39.6,24.5),YM=PT(46.5,24.1),UB=PT(47.8,30.4),CT=PT(44.6,33.1),NJ=PT(44.3,26.9);
const YN=[YM,PT(46.0,25.2),PT(45.1,26.2),NJ],MU=[PT(44.5,31.4),PT(44.2,30.0),PT(44.3,28.3),PT(44.35,27.3)],TB=[[PT(47.2,28.6),PT(46.2,28.1),PT(45.2,27.4)],[PT(47.9,27.2),PT(46.7,27.1),PT(45.4,26.95)],[PT(42.3,28.9),PT(43.2,28.2),PT(43.8,27.3)]];
// край (карты 11–12): дороги
const uB=[730,480],hF=[590,604],kZ=[706,985],KY=[[650,1520],[660,1250],[728,1075],kZ,[712,850],[693,700],[692,560],uB],PK=[uB,[692,560],[693,700],[712,850],[704,960]],KH=[[704,960],[712,850],[693,700],[662,610],[596,612]],HK=[[596,612],[622,720],[668,830],[704,962]],
 NB=[[20,1520],[96,1420],[285,1170],[385,970],[430,860],[448,815]],SK=[[448,815],[405,910],[432,1030],[530,1075],[620,1030]],KN=[kZ,[712,850],[693,700],[700,560],[640,440],[596,300]];
// сцены: a — Аравия, v — лагерь в Йамаме, u — Медина, l — письмо, o — Убулла, k — марши, s — цепи, r — вода и дождь, b — два войска, d — поединок, e — битва, z — Медина и слон, y — путь в Ирак
const scn=t=>{let r='a';for(const[a,k]of T.sc)if(t>=a)r=k;return r},_du=drawUnits,UL={v:[],u:[],o:[],s:[],r:[],b:[],d:[],e:[],z:[]},CH={};
drawUnits=t=>{const s=UL[scn(t)];if(!s)return;U.length=0;U.push(...s);_du(t)};
let K10,K3,P1,M1;
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
const FM=['#12a077','#1fb3b0','#7fae2c','#2f8f3f','#0e7f93','#5cc08a'],FE=['#b5101a','#8f1c0c','#c23a12'],EC=[300,540,780];
const DX=540,DY=850,RA=74;
function setup(L,E){Object.assign(T,{v:L[1]-.25,lv:L[1]+1.6,u:sn(1,2)-.3,a2:L[2]-.25,l:L[3]-.25,let:L[3]+3.3,o:L[4]-.25,k:L[5]-.25,s:L[8]-.25,r:L[9]-.25,rain:sn(9,2)+.3,b:L[10]-.25,d:L[11]-.25,e:L[13]-.25,z:L[14]-.25,y:sn(14,1)-.3,
  hz:sn(10,1)-.4,wr:sn(11,1)+.75,am:sn(11,2)+1.1,qg:L[12]+.2,qh:L[12]+2.1,kill:sn(12,1)+1.3,hit:L[13]+1.5,brk:sn(13,0)+2.6,nt:sn(13,2)});
 T.sc=[[T.v,'v'],[T.u,'u'],[T.a2,'a'],[T.l,'l'],[T.o,'o'],[T.k,'k'],[T.s,'s'],[T.r,'r'],[T.b,'b'],[T.d,'d'],[T.e,'e'],[T.z,'z'],[T.y,'y']];
 T.cam=[[0,1.05,560,835],[sn(0,1),1.3,690,760],[T.v-.02,1.42,740,720],[T.v,1.25,540,800,1],[T.u-.02,1.45,540,740],[T.u,1.35,560,960,1],[T.u+3.4,1.5,620,930],[T.a2-.02,1.5,650,900],
  [T.a2,1.6,790,860,1],[sn(2,1)-.2,1.7,820,850],[T.l-.02,1.95,790,790],[T.l,1.15,570,850,1],[T.let,1.3,640,800],[T.o-.02,1.3,640,800],[T.o,1.2,500,840,1],[sn(4,1),1.6,400,790],[T.o+5,1.6,400,790],[T.k-.02,1.25,470,850],
  [T.k,1.08,520,870,1],[sn(5,1)-.2,1.1,530,870],[sn(5,1)+1.6,1.4,650,860],[sn(5,2)-.1,1.4,650,860],[sn(5,2)+1.2,1.45,480,800],[L[6]+.3,1.4,570,790],[sn(6,2)-.3,1.5,560,790],[L[7],1.5,540,820],[sn(7,1),1.45,560,850],[T.s-.02,1.6,610,880],
  [T.s,1.75,540,690,1],[T.s+3,2.35,560,690],[T.r-.02,2.2,500,680],[T.r,1.25,540,790,1],[sn(9,1)-.2,1.3,540,820],[sn(9,1)+1,1.7,540,960],[T.rain-.3,1.7,540,960],[T.rain+1,1.25,540,850],[T.b-.02,1.2,540,850],
  [T.b,1.12,540,840,1],[T.hz-.2,1.18,540,840],[T.hz+1.6,1.7,540,820],[T.d-.02,1.8,540,830],[T.d,1.9,DX,DY-5,1],[T.wr,2.15,DX,DY-10],[T.am-.2,2.1,DX,DY-10],[T.qg,1.6,DX,DY+20],[T.qh,1.9,DX,DY],[T.kill,2.2,DX,DY-10],[T.e-.02,2.05,DX,DY-10],
  [T.e,1.15,540,830,1],[T.hit+.5,1.4,540,760],[T.brk+.8,1.35,540,740],[sn(13,1)+3,1.3,540,700],[T.nt,1.2,540,740],[T.z-.02,1.15,540,740],
  [T.z,1.45,600,960,1],[T.y-.02,1.55,590,980],[T.y,1.75,700,560,1],[sn(14,2)-.2,1.75,700,560],[sn(14,2)+1.4,1.2,560,760],[E,1.2,560,760],[E+7,1.2,560,760]];
 const j=(a=6)=>(R()-.5)*a,one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 const col=(n,w,sp,k,cv=0,o=6)=>Array.from({length:n},(_,i)=>[i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 K10=col(64,4,.034,'m',16);K3=col(30,3,.02,'m',9);P1=col(76,4,.02,'p',16,6.4);M1=col(21,3,.05,'m',6);
 // === лагерь в Йамаме: большинство уходит домой, остаются добровольцы
 for(let i=0;i<130;i++){const c=i%13,r=i/13|0,x=246+c*49+j(14),y=440+r*36+j(12),J=R(),st=Math.hypot(x-540,(y-690)*1.3)<118,h=R()<.3,s=i%3,ex=s==0?-60:s==1?1140:x+j(300),ey=s==2?120:y-150-R()*200;one('v',[[-9,x,y],[T.lv+J*1.6,x,y],[T.lv+4.6+J*2,ex,ey]].slice(0,st?1:3),{s:h?'h':'m',v:i%4,face:()=>[540-x,700-y],fl:i%23==7?FM[i%6]:0})}
 T.kv=one('v',[[-9,540,690]],{s:'h',face:()=>[0,1]});
 // === Медина: Абу Бакр посылает одного Каъкаъ
 T.ab=one('u',[[-9,555,1050]],{v:2,face:()=>[.6,-1]});for(let i=0;i<16;i++){const b=.2+i*.18;one('u',[[-9,555+Math.cos(b)*110+j(10),1072+Math.sin(b)*48]],{v:i%4,face:()=>[0,-1]})}
 T.qu=one('u',[[-9,612,1040],[T.u+1.7,612,1040],[T.u+4.2,730,880],[T.u+6.6,980,700]],{s:'h',v:3,face:()=>[1,-.3]});
 // === Убулла: Хормуз с охраной
 T.ho=one('o',[[-9,370,690],[T.o+.2,370,700],[T.o+2,370,790]],{s:'q',v:0,face:()=>[0,1]});
 for(let i=0;i<44;i++){const s=i%2?1:-1,r=i>>1,a=r%2;one('o',[[-9,370+s*(62+a*22),745+r*11+j(3)]],{s:r%6==0?'q':'p',v:i%4,face:()=>[-s,0],fl:r%7==3?FE[r%3]:0})}
 for(let i=0;i<26;i++){const y=[640,870,1110][i%3]+j(8),x=650+R()*130,q=T.o-6+i*.7;one('o',[[-9,x,y],[q,x,y],[q+5,x-190+j(40),y+30+j(40)],[q+12,x,y]],{s:'p',v:3,face:()=>[-1,0]})}
 T.ab2=[];for(let i=0;i<14;i++)T.ab2.push(one('o',[[-9,250+i*19+j(6),1000+(i%3)*22],[sn(4,2)+.2+R()*.4,250+i*19,1000+(i%3)*22],[sn(4,2)+3,190+i*26+j(10),1060+(i%3)*24]],{v:i%4,face:()=>[0,-1]}));
 // === поле: персы — ряды 0–3 скованы по 3, 5, 7 и 10, за ними без цепей; сбоку приданные арабы
 const F0=720,GRP=[[3,7],[5,5],[10],[7,3]];
 const pers=(s,mk)=>{CH[s]=CH[s]||[];for(let w=0;w<3;w++)for(let r=0;r<8;r++){let b=0,gi=0,cnt=0,prev=null;for(let c=0;c<10;c++){const x=EC[w]+(c-4.5)*19.5+j(3),y=F0-r*20+j(3),u=mk(s,w,c,r,x,y);if(r<4){if(cnt==GRP[r][gi]){gi++;cnt=0;prev=null}cnt++;if(prev&&u)CH[s].push([prev,u]);prev=u}}}};
 const aux=(s,mk)=>{for(let i=0;i<24;i++)mk(s,118+(i%4)*19+j(4),610+(i/4|0)*20+j(4),i)};
 const mus=(s,mk)=>{for(let w=0;w<3;w++)for(let i=0;i<40;i++){const c=i%10,r=i/10|0;mk(s,w,c,r,EC[w]+(c-4.5)*19.5+j(5),930+r*24+j(4),i)}};
 const E1=(s,o={})=>(q,w,c,r,x,y)=>one(q,[[-9,x,y]],{s:r==5&&c%3==1?'q':'p',v:(w*3+c+r)%4,face:()=>[0,1],fl:r==4&&c%6==2?FE[w]:0,...o});
 for(const s of['s','r','b','d']){pers(s,E1(s));aux(s,(q,x,y,i)=>one(q,[[-9,x,y]],{s:'p',v:3,face:()=>s=='s'?[1,.1]:[0,1]}))}
 // вода: мусульмане подходят из пустыни и снимают поклажу
 mus('r',(s,w,c,r,x,y,i)=>one(s,[[-9,x+j(50),y+190],[T.r-.2+R()*.5,x+j(40),y+150],[sn(9,1)+R()*.8,x,y]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,fl:r==0&&c==4?FM[w*2]:0}));T.kr=one('r',[[-9,540,1060],[T.r,540,1040],[sn(9,1)+.4,540,893]],{s:'h',face:t=>t<T.rain?[0,1]:[0,-1]});
 T.cm=Array.from({length:18},(_,i)=>[150+i*46+j(18),1068+(i%2)*26+j(8),i%3,R()*7,i%2]);T.pud=Array.from({length:15},()=>[200+R()*680,1035+R()*95,16+R()*26,R()*1.6]);
 // два войска
 mus('b',(s,w,c,r,x,y,i)=>one(s,[[-9,x,y+30],[T.b,x,y+30],[L[10]+1.4,x,y]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,fl:r==0&&c==4?FM[w*2]:0}));
 T.ad=one('b',[[-9,300,893]],{s:'h',v:2});T.as=one('b',[[-9,780,893]],{s:'h',v:0});T.kb=one('b',[[-9,540,893],[T.hz+1.7,540,893],[T.d-.1,540,868]],{s:'h',v:1});
 T.hb=one('b',[[-9,540,740],[T.hz,540,740],[T.hz+1.3,540,800]],{s:'q',v:0,face:()=>[0,1]});T.qb=one('b',[[-9,540,745],[T.b,300,742]],{s:'q',v:1,face:()=>[0,1]});T.an=one('b',[[-9,780,742]],{s:'q',v:2,face:()=>[0,1]});
 T.hd=Array.from({length:7},(_,i)=>one('b',[[-9,486+i*18,756+(i%2)*6]],{s:'p',v:i%4,face:()=>[0,1]}));
 // поединок: засада из первого ряда и один всадник Каъкаъ
 mus('d',(s,w,c,r,x,y,i)=>one(s,[[-9,x,y+62]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,fl:r==0&&c==4?FM[w*2]:0}));
 T.amb=Array.from({length:7},(_,i)=>{const b=-1.57+(i-3)*.72,x=DX+Math.cos(b)*RA,y=DY+Math.sin(b)*RA*.72;return one('d',[[-9,486+i*18,752+(i%2)*6],[T.am+i*.05,486+i*18,752],[T.am+1.1+i*.06,x,y]],{s:'p',v:i%4,die:T.qh+.05+i*.17,face:()=>[DX-x,DY-y],fr:t=>t>T.am+1.2})});
 const ar=[];for(let i=0;i<=7;i++){const b=-1.57+(i-3.3)*.72;ar.push([T.qh+i*.17,DX+Math.cos(b)*(RA+20),DY+Math.sin(b)*(RA+20)*.72,1])}T.qd=one('d',[[-9,300,968],[T.qg,300,968],[T.qh-.02,ar[0][1]-6,ar[0][2]+14,1],...ar,[T.qh+2,680,870]],{s:'h',v:3,face:()=>[-1,-.2]});
 // === битва: прорыв, бегство, погоня до ночи
 pers('e',(s,w,c,r,x,y)=>{const J=R(),un=r>=4,fx=x-210-R()*160,k=un?[[T.brk+.4+(7-r)*.12+J*.5,x,y],[T.brk+4+J,mix(x,fx,.5),y-160],[T.brk+8+J*2,fx-120,150]]:[[T.hit+.6,x,y],[T.brk+.5,x+j(6),y-10],[T.nt+2,x+j(8),y-34]];
  return one(s,[[-9,x,y],...k],{s:r==5&&c%3==1?'q':'p',v:(w*3+c+r)%4,die:un?(c%5==2?T.brk+1.5+J*4:1e9):T.hit+.5+(r*.9)+J*6.5,face:()=>[0,1],fr:t=>r<2&&t>T.hit&&t<T.brk+2,fl:r==4&&c%6==2?FE[w]:0})});
 aux('e',(s,x,y,i)=>{const J=R();one(s,[[-9,x,y],[T.brk-.6+J*.6,x,y],[T.brk+4+J,x-90,y-260],[T.brk+6+J,x-200,150]],{s:'p',v:3,face:()=>[0,1]})});
 mus('e',(s,w,c,r,x,y,i)=>{const J=R(),cv=r==3,ty=752+r*17;one(s,[[-9,x,y],[L[13]+J*.2,x,y],[T.hit+J*.2,x+j(6),ty],[T.brk+.6,x+j(6),ty-8],...(cv||i%4==0?[[T.brk+1.6+J,x,ty-12],[sn(13,1)+3.2+J,x-70+j(40),540+j(60)],[T.nt+2.4+J,x-190+j(60),300+j(70)]]:[[sn(13,1)+2,x+j(10),ty-52],[T.z,x+j(16),ty-92]])],{s:cv?'h':'m',v:R()*4|0,die:!cv&&i%31==9?T.hit+1+R()*4:1e9,fr:t=>r<2&&t>T.hit&&t<T.nt,fl:r==0&&c==4?FM[w*2]:cv&&c==5?FM[w*2+1]:0})});
 T.ke=one('e',[[-9,540,880],[L[13]+.1,540,880],[T.hit+.1,540,795],[T.brk+.8,540,785],[sn(13,1)+3,510,640],[T.nt+2.4,400,430]],{s:'h',v:1});
 T.q2=one('e',[[-9,300,565],[T.brk,300,565],[T.brk+3,250,450],[T.brk+5.6,120,200]],{s:'q',v:1,face:()=>[0,1]});T.a2_=one('e',[[-9,780,565],[T.brk+.2,780,565],[T.brk+3.2,600,440],[T.brk+6.4,330,190]],{s:'q',v:2,face:()=>[0,1]});
 // === Медина: слон
 T.az=one('z',[[-9,520,1060]],{v:2,face:()=>[1,-.4]});for(let i=0;i<46;i++){const s=i%2?1:-1,q=(i>>1)/23,x=mix(940,470,q),y=mix(985,1062,q);if(q>.8)continue;one('z',[[-9,x+s*34+j(12),y+s*52+j(12)]],{v:i%4,face:()=>[-s*.4,-s]})}
 T.rn=Array.from({length:230},()=>[R(),R(),R()]);
}
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
// цепь между двумя соседями: провисающие звенья
function chains(t,s,k=1){g.lineCap='butt';const C=CH[s]||[];C.forEach(([a,b],i)=>{if(hs(i*3)>k)return;const p=pos(a,Math.min(t,a.die)),q=pos(b,Math.min(t,b.die)),da=t>a.die,db=t>b.die,al=Math.min(da?cl((a.die+7-t)/4):1,db?cl((b.die+7-t)/4):1),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(al<=0||d>58)return;A(al);
  const y1=p[1]+(da?6:1),y2=q[1]+(db?6:1),f=()=>{g.beginPath();g.moveTo(p[0]+2,y1);g.quadraticCurveTo((p[0]+q[0])/2,(y1+y2)/2+7,q[0]-2,y2);g.stroke()};g.setLineDash([]);g.strokeStyle='rgba(10,8,8,.85)';g.lineWidth=3;f();g.setLineDash([2.2,1.1]);g.strokeStyle='#eef3f6';g.lineWidth=1.7;f()});g.setLineDash([]);A(1)}
// слон, смотрит влево
function eleph(x,y,z,t){g.save();ST(1,0,0,1,0,0);g.translate(x,y);g.scale(z,z);const w=Math.sin(t*4),E1=(a,b,r,s,c,o=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(a,b,r,s,o,0,7);g.fill()};E1(6,3,46,10,'rgba(16,8,2,.45)');g.lineCap='round';
 for(const[a,s,c]of[[-17,1,'#55524f'],[19,-1,'#55524f'],[-9,-1,'#77736e'],[27,1,'#77736e']])seg(g,a,-22,a+w*s*4,1,11,c);
 E1(6,-34,33,22,'#77736e');E1(4,-39,28,15,'#8d8983');E1(-27,-43,15,16,'#827e78');E1(-30,-47,10,10,'#96928b');g.strokeStyle='#7d7973';g.lineWidth=8;g.beginPath();g.moveTo(-38,-40);g.quadraticCurveTo(-52,-30,-47+w*3,-8);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(-47+w*3,-8);g.lineTo(-52+w*4,-2);g.stroke();
 g.strokeStyle='#f3ead2';g.lineWidth=3.6;g.beginPath();g.moveTo(-34,-32);g.quadraticCurveTo(-46,-25,-50,-32);g.stroke();E1(-18,-42,11,14+w,'#6a6661',.2);E1(-17,-43,8,11,'#7f7a74',.2);E1(-33,-47,1.7,1.7,'#14110f');seg(g,38,-38,44,-18+w*2,2.6,'#5e5a56');
 poly(g,[[-10,-55],[24,-55],[30,-26],[-14,-26]],'#8c1720');poly(g,[[-10,-55],[24,-55],[25,-50],[-11,-50]],'#e0b65c');seg(g,-14,-26,30,-26,3,'#e0b65c');for(let i=0;i<6;i++)E1(-9+i*7,-23,1.7,2.6,'#e0b65c');g.restore();ST(1,0,0,1,0,0);A(1)}
// убор Хормуза в сто тысяч дирхамов
function crown(t,X,Y,al){if(al<=0)return;A(al);let G=g.createRadialGradient(X,Y,10,X,Y,190);G.addColorStop(0,'rgba(255,214,110,.6)');G.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=G;g.fillRect(X-190,Y-190,380,380);G=g.createLinearGradient(X-80,0,X+80,0);['#7a4a12','#f3cf6b','#fff2b8','#d59a34','#6e3f10'].forEach((c,i)=>G.addColorStop(i/4,c));
 g.fillStyle='#7d1220';g.beginPath();g.moveTo(X-66,Y+30);g.quadraticCurveTo(X-62,Y-86,X,Y-104);g.quadraticCurveTo(X+62,Y-86,X+66,Y+30);g.fill();g.fillStyle='rgba(255,170,150,.2)';g.beginPath();g.ellipse(X-22,Y-32,14,46,.2,0,7);g.fill();
 g.fillStyle=G;g.beginPath();g.moveTo(X-82,Y+52);g.lineTo(X-82,Y-2);for(let i=0;i<5;i++){const x=X-82+i*41;g.lineTo(x+10,Y-10);if(i<4)g.lineTo(x+20.5,Y-46);if(i<4)g.lineTo(x+31,Y-10)}g.lineTo(X+82,Y-2);g.lineTo(X+82,Y+52);g.quadraticCurveTo(X,Y+72,X-82,Y+52);g.fill();g.lineWidth=2;g.strokeStyle='#5a340c';g.stroke();
 const gem=(x,y,r,c)=>{g.fillStyle='#5a340c';g.beginPath();g.arc(x,y,r+2.4,0,7);g.fill();const q=g.createRadialGradient(x-r*.4,y-r*.4,0,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.35,c);q.addColorStop(1,'#140408');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 for(let i=0;i<5;i++)gem(X-62+i*31,Y+28+(2-Math.abs(i-2))*4,8,['#e01b38','#1fa86a','#2a62e0','#1fa86a','#e01b38'][i]);for(let i=0;i<4;i++)gem(X-61.5+i*41,Y-46,5,'#f4f2ea');gem(X,Y-106,10,'#e01b38');for(let i=0;i<13;i++)gem(X-74+i*12.3,Y+8+(6-Math.abs(i-6))*.8,2.6,'#f7f4ea');
 for(let i=0;i<7;i++){const q=(t*.8+hs(i))%1,x=X+(hs(i+4)-.5)*150,y=Y+(hs(i+9)-.6)*130,r=13*Math.sin(q*3.14);A(al*Math.sin(q*3.14));g.strokeStyle='#fffbe6';g.lineWidth=2.4;g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke()}A(1)}
// письмо Халида
function letter(t,al){if(al<=0)return;A(al*.62);g.fillStyle='#050508';g.fillRect(0,256,W,1180);A(al);const o=ss(T.let,T.let+.7,t),h=310*o,x=540,y=812;let G=g.createLinearGradient(140,0,940,0);['#b88d4c','#ecd8a4','#f6e8c0','#e6cf98','#ac8142'].forEach((c,i)=>G.addColorStop(i/4,c));g.fillStyle='rgba(0,0,0,.5)';g.fillRect(162,y-h+16,776,2*h);g.fillStyle=G;g.fillRect(150,y-h,780,2*h);
 for(let i=0;i<46;i++){g.fillStyle=`rgba(110,70,24,${.05+.08*hs(i)})`;g.beginPath();g.ellipse(160+hs(i+3)*760,y-h+hs(i+7)*2*h,10+hs(i+1)*50,6+hs(i+2)*22,0,0,7);g.fill()}
 for(const s of[-1,1]){const Y=y+s*h;G=g.createLinearGradient(0,Y-20,0,Y+20);['#5b3714','#e2bd78','#7a4d1f'].forEach((c,i)=>G.addColorStop(i/2,c));g.fillStyle=G;g.fillRect(124,Y-19,832,38);g.fillStyle='#3a210c';g.fillRect(104,Y-13,24,26);g.fillRect(952,Y-13,24,26)}
 const Q=[[L3()+3.6,'«Исламды қабыл ет,'],[L3()+4.5,'аман боласаң.'],[sn(3,1),'Ямаса жизя төле.'],[sn(3,2),'Болмаса өзиңнен көр:'],[sn(3,2)+1.6,'сизлер өмирди'],[sn(3,2)+2.6,'қандай сүйсеңиз,'],[sn(3,2)+3.9,'өлимди сондай сүйетуғын'],[sn(3,2)+5.1,'қәўим менен келдим».']];
 A(al*cl((o-.8)*5));txt('Халид ибн Ўәлидтен Ҳурмузға',540,y-234,30,'#7a1a12','center');g.fillStyle='#7a1a12';g.fillRect(330,y-214,420,2.5);Q.forEach(([a,s],i)=>{A(al*cl((t-a+.15)/.4)*cl((o-.8)*5));txt(s,540,y-150+i*51,40,'#2c1a0a','center')});A(al*cl((o-.8)*5));txt('Табарий рәўияты',540,y+272,22,'#6b4a22','center','normal');A(1)}
const L3=()=>T.L[3];
function under(t){const L=T.L,k=scn(t);A(1);ST(1,0,0,1,0,0);const I={v:'fort',o:'port',k:'kaz',l:'kaz',y:'kaz',a:'arab',s:'field',r:'field',b:'field',d:'field',e:'field'}[k];g.drawImage(IMG[I||'mad'],0,0,...(I?[1080,1920]:[IMG.mad.width,IMG.mad.height].map(v=>v*1080/IMG.mad.width)));
 if(k=='a'){halo(...MD,46,'40,235,175',.65);halo(...YM,60,'40,235,175',.6);
  if(t<T.v){const s=.9+.1*Math.sin(t*3);halo(...CT,250,'214,28,26',.62*s);halo(CT[0]+130,CT[1]-40,250,'214,28,26',.5*s);route([MD,PT(43,25.6),YM],ss(1.4,3,t),win(t,1.4,sn(0,1)+.6),'#f4e3b0',10);route([YM,PT(46.6,27),UB],ss(sn(0,0)+3,sn(0,0)+4.6,t),win(t,sn(0,0)+3,T.v+.3),'#3dd6a8',12)}
  else{party(t,YN,fr(sn(2,0)+1.6,T.l+.2,t,.1,.93),K10,1,.6,1,'g');const q=fr(sn(2,1)-.2,sn(2,2),t,.05,.98);if(t>sn(2,1)-.2){party(t,MU,q,K3,cl((t-sn(2,1)+.2)/.3),.56,1,'g');for(const P of TB)party(t,P,q,K3,cl((t-sn(2,1)-.4)/.3),.56,1,'g')}}}
 if(k=='l')party(t,KY,fr(T.l,T.let+.3,t,.12,.96),[['h',1,0,0,1]],1-ss(T.let+.2,T.let+.6,t),1.05,1,'g');
 if(k=='k'){
  // персы: Убулла → Казима → Хуфайр → Казима
  if(t<L[6]+.3)party(t,PK,fr(T.k-.4,sn(5,1)+1.2,t,.25,.99),P1,1,.56,t<sn(5,1)+1.2,'r');else if(t<L[7]+2.6)party(t,KH,fr(L[6]+.3,sn(6,2)-.1,t,.2,.99),P1,1,.56,t<sn(6,2)-.1,'r');else party(t,HK,fr(L[7]+2.6,T.s-.2,t,.24,.97),P1,1,.56,1,'r');
  // мусульмане: три колонны, остановка перед Хуфайром, поворот через пустыню
  const tn=sn(6,1)+.9;if(t<tn){const q=fr(T.k-.3,sn(5,2)+1.4,t,.42,1);for(let i=0;i<3;i++)party(t,NB,Math.min(.985,q+(i?0:.0))-i*.2,K3,1,.56,t<sn(5,2)+1.4,'g')}else{const q=fr(tn,T.s-.3,t,.0,.98);for(let i=0;i<3;i++){const s=q+.34-i*.17;party(t,SK,Math.min(.985-i*.17,s),K3,cl((t-tn)/.3)*(s>.03?1:0),.56,1,'g')}}}
 if(k=='y'){const m=win(t,T.y,sn(14,2)+.8);for(const[x,y,r]of[[610,300,70],[800,540,74],[640,420,70],[880,620,60]]){halo(x,y,r+16*Math.sin(t*2+x),'70,255,190',.5*m);A(m*.8);g.strokeStyle='#7dffd4';g.lineWidth=2;g.setLineDash([9,7]);g.beginPath();g.arc(x,y,r*.7,t*.3,t*.3+6.3);g.stroke();g.setLineDash([]);A(1)}
  halo(...uB,60,'214,28,26',.55);party(t,KN,fr(sn(14,2)-.2,TL.end+.4,t,.2,.62),K10,1,.56,1,'g');route([[700,560],[650,430],[600,300]],ss(sn(14,2)+.4,TL.end,t),win(t,sn(14,2)+.4,TL.end+9),'#3dd6a8',12)}
 if(k=='r'){const q=cl((t-T.rain)/2.2);for(const[x,y,r,d]of T.pud){const a=cl((t-T.rain-.5-d)/1);if(a<=0)continue;A(a*.9);g.fillStyle='#2f6f86';g.beginPath();g.ellipse(x,y,r*a,r*.38*a,0,0,7);g.fill();A(a*.55);g.fillStyle='#8fc6d4';g.beginPath();g.ellipse(x-r*.2,y-r*.07,r*.5*a,r*.12*a,0,0,7);g.fill()}A(1);
  for(const[x,y,v,ph,l]of T.cm){const a=ss(sn(9,1)-.4,sn(9,1)+.6,t);A(a);ST(.62,0,0,.62,x,y);g.drawImage(outl(CML[''][v][1],'#d2fff0'),-32,-52,64,64);ST(1,0,0,1,0,0);if(l){g.fillStyle='#7b2a1c';g.fillRect(x+16,y-1,9,8);g.fillStyle='#c4a15c';g.fillRect(x+25,y+1,7,6)}}A(1)}
}
// поединок полководцев
function fall(x,y,q,c){if(q<=0||q>=1)return;for(let i=0;i<40;i++){const b=hs(i+x)*6.28,r=(10+hs(i+40)*62)*Math.sqrt(q);A((1-q)*.9);g.fillStyle=i%3?c:'#e8c28a';g.beginPath();g.arc(x+Math.cos(b)*r,y+Math.sin(b)*r*.7-q*8,1+hs(i+9)*2.2,0,7);g.fill()}A(1)}
function sword(x,y,a,al){if(al<=0)return;A(al);g.save();g.translate(x,y);g.rotate(a);g.scale(1,.75);seg(g,-14,0,24,0,5,'#1b1712');seg(g,-14,0,23,0,3,'#dfe4e6');seg(g,-6,-6,-6,6,3.2,'#c79a4b');g.restore();A(1)}
function kpos(t){const s=ss(T.d,T.d+1.3,t);if(t<T.wr){const h=t>T.d+1.3&&t<T.wr-.5?Math.pow(Math.abs(Math.sin((t-T.d)*4.4)),5):0;return{h,k:[DX-34+h*8,mix(DY+70,DY,s)],e:[DX+34-h*8,mix(DY-70,DY,s)]}}
 const w=ss(T.wr,T.wr+.5,t),sp=t<T.am+.6?(t-T.wr)*.55:(T.am+.6-T.wr)*.55+(Math.min(t,T.kill-.2)-T.am-.6)*2.6,b=Math.PI+sp,r=mix(34,17,w);return{h:0,k:[DX+Math.cos(b)*r,DY+Math.sin(b)*r*.6],e:[DX-Math.cos(b)*r,DY-Math.sin(b)*r*.6]}}
function duelH(t){const{h,k,e}=kpos(t),dp=ss(T.wr-.45,T.wr,t);sword(DX-66,DY+26,.5,dp);sword(DX+70,DY-18,2.7,dp);const O=[];const q=cl((t-T.kill)/.5);O.push([k[0],k[1],1,dp>.5?null:-.62+h*.6,1,0]);if(q<1)O.push([e[0],e[1],0,dp>.5?null:Math.PI+.62-h*.6,1-q,t>T.kill?1-q:0]);O.sort((a,b)=>a[1]-b[1]);for(const[x,y,m,a,al,f]of O)token(x,y,m,a,al,f,t);fall(e[0],e[1],(t-T.kill)/1.2,'#c9302c');
 if(h>0){halo(DX,DY-20,22,'255,246,205',.95*h);A(h);g.strokeStyle='#fff6d2';g.lineWidth=1.6;for(let i=0;i<8;i++){const b=hs(i+Math.floor(t*2)*7)*6.28,r=6+hs(i+3)*17;g.beginPath();g.moveTo(DX+Math.cos(b)*4,DY-20+Math.sin(b)*4);g.lineTo(DX+Math.cos(b)*r,DY-20+Math.sin(b)*r);g.stroke()}A(1)}
 if(t>T.wr)dust(t,12,DX-60,DX+60,DY+10,40,.3);if(t>T.kill-.15&&t<T.kill+.35)halo(e[0],e[1],44,'255,246,205',.9*win(t,T.kill-.15,T.kill+.35,.15))}
function rainfx(t,al){if(al<=0)return;g.setTransform(1,0,0,1,0,0);A(1);g.fillStyle=`rgba(18,30,52,${.24*al})`;g.fillRect(0,256,W,1180);let G=g.createLinearGradient(0,256,0,640);G.addColorStop(0,`rgba(28,36,54,${.6*al})`);G.addColorStop(1,'rgba(28,36,54,0)');g.fillStyle=G;g.fillRect(0,256,W,384);
 g.strokeStyle='#cfe6f5';for(const[a,b,c]of T.rn){const q=(t*(1.5+c*.7)+b)%1,x=a*1180-40-q*70,y=250+q*1190;A(al*(.3+.4*c));g.lineWidth=1.3+c*1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x-3.5,y+26+c*22);g.stroke()}A(1);ST(1,0,0,1,0,0)}
function fx(t){const L=T.L,k=scn(t);
 if(k=='v')dust(t,26,200,880,600,300,.2*win(t,T.lv,T.u+1,.8));
 if(k=='s'){chains(t,'s',cl((t-T.s-.5)/2.6));dust(t,14,300,800,730,60,.14)}
 if(k=='r'){chains(t,'r');dust(t,30,180,900,1000,170,.26*win(t,T.r,T.rain,.8));rainfx(t,win(t,T.rain,T.b+2,1.1))}
 if(k=='b')chains(t,'b');
 if(k=='d'){chains(t,'d');if(t>T.qg&&t<T.qh){const p=pos(T.qd,t);dust(t,14,p[0]-60,p[0]+5,p[1]+8,30,.4)}duelH(t);if(t>T.qh&&t<T.qh+1.3)sparks(t,7,i=>{const p=pos(T.qd,t);return[mix(p[0],DX,.2)+(hs(i)-.5)*24,mix(p[1],DY,.2)-10+(hs(i+3)-.5)*20]})}
 if(k=='e'){chains(t,'e');dust(t,46,180,900,t<T.brk?760:660,220,.3);if(t>T.hit&&t<T.nt+.5)sparks(t,24,i=>{const w=i%3;return[EC[w]+(hs(i)-.5)*180,738+(hs(i+3)-.5)*40-30*ss(T.brk,T.nt,t)]});const n=ss(sn(13,1)+2.4,T.nt+1.6,t);if(n>0){A(1);g.fillStyle=`rgba(10,14,48,${.42*n})`;g.fillRect(-200,-200,1500,2300)}}
 if(k=='z'){const q=fr(T.z-.3,T.y+.6,t,0,.86);dust(t,8,mix(940,560,q)-40,mix(940,560,q)+40,mix(985,1046,q)+4,16,.3);eleph(mix(940,560,q),mix(985,1046,q),1.12,t)}
 fade(t)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);ST(1,0,0,1,0,0);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}
function over(t){const L=T.L,E=TL.end,m=win,k=scn(t),M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},MP=(p,dy,s,c,a,b,sz)=>{if(a<=0)return;const e=at(...p);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al,ln=1)=>{const e=at(...p);ln?tag(e[0]+dx,e[1]+dy,a,b,al,...e):tag(e[0]+dx,e[1]+dy,a,b,al)},LD=(P,s,dy,a,al,b,c=GRN,o=.015)=>{if(al<=0)return;const p=along(P,Math.max(.02,Math.min(s,1)-o)),e=at(p[0],p[1]-5);mark2(e[0],e[1],dy,a,c,al,b,22)},K='ХАЛИД ИБН ЎӘЛИД (р.а.)',QQ='ҚАЪҚАЪ ИБН АМР';
 if(k=='a'&&t<T.v){const e=T.v-.3;G(MD,-40,-90,'ӘБИЎ БӘКИР (р.а.)','Мәдийна',m(t,.4,e));MP(YM,90,K,GRN,m(t,1,e),'Ямама',24);G([CT[0]+60,CT[1]],-60,-70,'ПАРСЫ ПАТШАЛЫҒЫ','Сасанийлер әўлады',m(t,sn(0,0)+3.4,e),0);G(UB,-150,40,'УБУЛЛА',null,m(t,sn(0,0)+4.4,e))}
 else if(k=='v'){const e=T.u-.3;M(T.kv,100,K,GRN,m(t,T.v+.2,e),'Ямама',24);tag(540,372,'КӨБИ ЕЛИНЕ ҚАЙТТЫ','Риддаға қатнаспаған ықтыярлылар ғана қалды',m(t,T.lv+.5,sn(1,1)-.1));tag(540,372,'ЖӘРДЕМ СОРАП ХАТ ЖАЗДЫ',null,m(t,sn(1,1),e))}
 else if(k=='u'){const e=T.a2-.3;M(T.ab,95,'ӘБИЎ БӘКИР (р.а.)',GRN,m(t,T.u+.2,e),'Халифа',24);M(T.qu,-95,QQ,GRN,m(t,T.u+1.3,e),'Жалғыз өзи — пүткил жәрдем',24);tag(540,372,'«БУНДАЙ ЕРИ БАР ӘСКЕР ЖЕҢИЛМЕЙДИ»','Әбиў Бәкир (р.а.) · Табарий',m(t,sn(1,2)+3.4,e))}
 else if(k=='a'){const e=T.l-.3;LD(YN,fr(sn(2,0)+1.6,T.l+.2,t,.1,.93),110,K,m(t,L[2]+.3,e),t<sn(2,2)-.1?'10 000 жаўынгер':'18 000 жаўынгер');LD(MU,fr(sn(2,1)-.2,sn(2,2),t,.05,.98),-90,'МУСАННА ИБН ҲАРИСА',m(t,sn(2,1),e),'2000 жаўынгер');tag(540,1285,'МАЗЪУР, ҲАРМАЛА, СУЛМА','Ҳәр қайсысы 2000 жаўынгер менен',m(t,sn(2,1)+1.2,e))}
 else if(k=='l'){const e=T.o-.3;LD(KY,fr(T.l,T.let+.3,t,.12,.96),100,'ХАЛИДТИҢ ХАБАРШЫСЫ',m(t,T.l+.3,T.let),null,GRN,0);G(uB,-190,60,'УБУЛЛА','Ҳурмуздың ордасы',m(t,T.l+.4,T.let));letter(t,m(t,T.let,e+.15,.3))}
 else if(k=='o'){const e=T.k-.3;M(T.ho,115,'ҲУРМУЗ',RED,m(t,T.o+.3,e),'Парсының шегара ҳүкимдары',24);G([800,870],60,330,'УБУЛЛА ПОРТЫ','Парсының бас порты',m(t,T.o+.4,sn(4,1)-.1));const a=m(t,sn(4,1)-.1,sn(4,2)+.3);crown(t,770,740,a);tag(770,890,'100 000 ДИРҲАМ','Ең жоқары дәрежениң белгиси',a);tag(540,372,'«ҲУРМУЗДАН ДА ЗАЛЫМ»','Араблардың нақылы · Табарий',m(t,sn(4,2)+.3,e))}
 else if(k=='k'){const e=T.s-.3,H='ҲУРМУЗ',c=(p,dx,dy,s,a)=>G(p,dx,dy,s,null,a);c(uB,130,-50,'УБУЛЛА',m(t,T.k+.3,e));c(hF,-140,-70,'ҲУФАЙР',m(t,T.k+.5,e));c(kZ,150,70,'КАЗИМА',m(t,T.k+.7,e));
  if(t<L[6]+.3)LD(PK,fr(T.k-.4,sn(5,1)+1.2,t,.25,.99),t<sn(5,1)?80:-90,H,m(t,T.k+.3,sn(6,0)+.3),t>sn(5,1)+.9&&t<sn(5,2)?'Күтти, бирақ ҳеш ким жоқ':null,RED);else if(t<L[7]+2.6)LD(KH,fr(L[6]+.3,sn(6,2)-.1,t,.2,.99),-95,H,m(t,L[6]+.4,L[7]+2.6,.2),t<sn(6,2)?'80 шақырым, еки күн':'Халид жоқ!',RED);else LD(HK,fr(L[7]+2.6,T.s-.2,t,.24,.97),-100,H,m(t,L[7]+2.6,e,.2),t>sn(7,1)+1?'Әскери әбден шаршады':'Және 80 шақырым',RED);
  const tn=sn(6,1)+.9;if(t<tn){const q=fr(T.k-.3,sn(5,2)+1.4,t,.42,1);LD(NB,Math.min(.985,q),100,K,m(t,T.k+.3,tn),t<sn(5,1)?'Үш топар, арасы бир күнлик жол':t>sn(5,2)?'Ҳуфайрға жақын тоқтады':null)}else{const q=fr(tn,T.s-.3,t,0,.98);LD(SK,Math.min(.985,q+.34),90,K,m(t,tn,e,.2),'Шөл арқалы бурылды')}}
 else if(k=='s'){const e=T.r-.3;tag(540,372,'3, 5, 7 ҲӘМ 10 АДАМНАН','«Өлсек те шегинбеймиз» дегени',m(t,T.s+1.6,sn(8,1)-.1));tag(540,372,'«ДУШПАН УШЫН ӨЗИҢИЗДИ БАЙЛАДЫҢЫЗ!»','Ҳурмуз әскериндеги араблар · Табарий',m(t,sn(8,1)+.3,e));tag(540,1270,'ШЫНЖЫР МЕНЕН БАЙЛАНҒАН ҚАТАРЛАР',null,m(t,T.s+.4,e))}
 else if(k=='r'){const e=T.b-.3;G([470,508],-60,-90,'ҚУДЫҚЛАР','Суў парсылардың қолында',m(t,T.r+.4,sn(9,1)));tag(540,1270,'МУСЫЛМАНЛАРДА СУЎ ЖОҚ',null,m(t,sn(9,0)+1.9,sn(9,1)));M(T.kr,-110,K,GRN,m(t,sn(9,1)+.1,T.rain),'«Суў сабырлы әскердики»',24);tag(540,372,'АЛЛАҲ ЖАМҒЫР ЖАЎДЫРДЫ','Мусылманлар сабының артына суў жыйналды · Табарий',m(t,T.rain+.3,e));M(T.kr,-110,K,GRN,m(t,T.rain+.2,e),null,24)}
 else if(k=='b'){const e=T.d-.3,h=T.hz;M(T.ad,120,'АДИЙ ИБН ҲАТИМ (р.а.)',GRN,m(t,L[10]+1,h+.9),'Қанат сәркардасы',22);M(T.as,120,'АСИМ ИБН АМР',GRN,m(t,L[10]+2.6,h+.9),'Қаъқаъның туўысқаны',22);M(T.kb,215,K,GRN,m(t,L[10]+.3,e),'Орта',22);M(T.qb,-215,'ҚУБАЗ',RED,m(t,L[10]+.6,h+.9),null,22);M(T.an,-215,'АНУШЖАН',RED,m(t,L[10]+.9,h+.9),null,22);M(T.hb,t<h?-260:-150,'ҲУРМУЗ',RED,m(t,L[10]+.4,e),t>h+1?'«Халид қайда?»':null,24);tag(540,1310,'КАЗИМА ТЕГИСЛИГИ',null,m(t,L[10]+.2,h))}
 else if(k=='d'){const e=T.e-.3,q=kpos(t);MP(q.k,t<T.wr?115:125,K,GRN,m(t,T.d+.4,e),null,24);MP(q.e,-120,'ҲУРМУЗ',RED,m(t,T.d+.4,T.kill+.2),null,24);tag(540,372,'ЕКЕЎИ ДЕ АТТАН ТҮСТИ',null,m(t,T.d+.4,T.wr-.3));tag(540,372,'ҚЫЛЫШСЫЗ ГҮРЕС','Буны Ҳурмуз усынды · Акрам',m(t,T.wr,T.am));tag(540,372,'ОПАСЫЗЛЫҚ!','Жасырын топар Халидти қоршады',m(t,T.am+.2,T.qg+.1));M(T.qd,-95,QQ,GRN,m(t,T.qg+.1,T.qh+.1),'Жалғыз өзи шапты',24);tag(540,372,'ҚАЪҚАЪ ХАЛИДТИ ҚУТҚАРДЫ',null,m(t,T.qh+.2,T.kill));M(T.qd,-95,QQ,GRN,m(t,T.qh+1.9,e),null,24);tag(540,372,'ҲУРМУЗ ӨЛТИРИЛДИ',null,m(t,T.kill+.1,e))}
 else if(k=='e'){const e=T.z-.3;M(T.ke,135,K,GRN,m(t,T.e+.3,e),null,24);tag(540,372,'ЖАППАЙ ҲҮЖИМ',null,m(t,T.e+.3,T.brk-.1));tag(540,372,'ПАРСЫ САБЫ БУЗЫЛДЫ',null,m(t,T.brk,sn(13,1)-.1));M(T.q2,-60,'ҚУБАЗ',RED,m(t,sn(13,1)-.1,T.brk+4),'Қашты',22);M(T.a2_,-60,'АНУШЖАН',RED,m(t,sn(13,1)+.2,T.brk+4.2),'Қашты',22);tag(540,1290,'ШЫНЖЫРЛАНҒАНЛАР ҚАША АЛМАДЫ',null,m(t,sn(13,1)+2,T.nt));tag(540,372,'ҚУЎҒЫН ТҮНГЕ ШЕКЕМ',null,m(t,T.nt,e))}
 else if(k=='z'){const e=T.y-.3;M(T.az,95,'ӘБИЎ БӘКИР (р.а.)',GRN,m(t,T.z+.3,e),'Мәдийна',24);tag(540,372,'ОЛЖАНЫҢ БЕСТЕН БИРИ — МӘДИЙНАҒА','Қала халқы бурын пил көрмеген еди',m(t,T.z+.4,e))}
 else{const e=E-.1,f=sn(14,2);tag(540,372,'ДИЙҚАНЛАРҒА ТИЙИСПЕДИ','Жизя төлеп, мусылманлар қорғаўына өтти',m(t,T.y+.4,f+.3));G(uB,130,60,'УБУЛЛА',null,m(t,T.y+.3,e));tag(540,372,'ИРАК ЖОЛЫ АШЫЛДЫ',null,m(t,f+.4,e));LD(KN,fr(f-.2,E+.4,t,.2,.62),110,K,m(t,f+.2,e))}
}
