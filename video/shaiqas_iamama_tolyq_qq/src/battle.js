// Йамама, 11 г. х., полная версия одним файлом (Акрам, гл. 14 и 16, карта 9; Табари, т. 10; Бухари 4072, 4986). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ЯМАМА УРЫСЫ',year:'632-ЖЫЛ',date:'РИДДА УРЫСЛАРЫ · ҲИЖРИЙ 11',north:'up',scale:.52,glow:1,img:{arab:'arab.jpg',field:'field.jpg',gard:'garden.jpg',fort:'fort.jpg',pas:'pass.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg'},
 cam:t=>{const L=T.L,[a,m]=CFG.sides;a.name=t<T.w?'МУСАЙЛИМА ӘСКЕРИ':'БАНУ ҲАНИФА';a.text=t<sn(1,2)?'ЖЫЙНАЛМАҚТА':t<T.w?0:'КЕЛИСИМГЕ КЕЛДИ';a.n=40000;
  m.text=t<L[2]-.2?'МӘДИЙНАДА':t<L[3]-.2?'ЖЕКЕ ТОПАРЛАР':0;m.n=13000;
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t);return[1,mix(p[1],q[1],s),mix(p[2],q[2],s),mix(p[3],q[3],s)]},
 sides:[{name:'МУСАЙЛИМА ӘСКЕРИ',n:40000,loss:t=>T.w?Math.round(70*ss(T.L[5]+2,T.g,t)+70*ss(T.open,T.w-.5,t))*100:0},{name:'МУСЫЛМАНЛАР',n:13000,loss:t=>T.w?Math.round(12*ss(T.L[5]+2,T.w-.5,t))*100:0}],
 card:{date:'632-ЖЫЛ  |  ҲИЖРИЙ 11-ЖЫЛ',sub:'ҚУРАН ЖЫЙНАЛДЫ',arSize:60,arGap:88,ar:['إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ','وَإِنَّا لَهُۥ لَحَٰفِظُونَ'],
  tr:['«Ҳақыйқатында, Қуранды Биз түсирдик','ҳәм оны әлбетте Биз қорғаймыз».'],ref:'«Ҳижр» сүреси, 9-аят',src:'Дәрек: Бухарий, Табарий; А. И. Акрам, «Аллаҳтың қылышы»'}};
const PT=(a,b)=>[540+(a-39.5)*51,340+(34.9-b)*57];
const MD=PT(39.6,24.5),MK=PT(39.8,21.4),YM=PT(46.5,24.1),BT=PT(43.4,25.9),NR=PT(45.7,24.35);
const RJ=[MD,PT(41.8,24.9),PT(44.2,24.7),YM],IK=[MD,PT(41.6,23.9),PT(44,23.7),PT(45.9,24.0)],IB=[PT(45.9,24.0),PT(44.9,22.9),PT(46.6,21.9),PT(49.2,22.3)],SR=[MD,PT(41.6,25.1),PT(44.1,24.9),PT(45.9,24.4)],SB_=[PT(45.9,24.4),PT(45.0,24.9),PT(44.3,25.3)],KR=[BT,PT(44.4,25.5),PT(45.2,24.9),PT(45.95,24.4)];
// сцены: a — Аравия, c — сбор у крепости, p — перевал, f — битва (этапы 5–7), d — Зайд и Раджжаль, h — шахиды, k — поединки Халида, e — перелом, g — сад, w — крепость, z — итог, q — собирание Корана
const scn=t=>{let r='a';for(const[a,k]of T.sc)if(t>=a)r=k;return r},_du=drawUnits,UL={c:[],p:[],f:[],d:[],h:[],k:[],e:[],g:[],w:[],z:[],q:[]};
drawUnits=t=>{const s=UL[scn(t)];if(!s)return;U.length=0;U.push(...s);_du(t)};
let KA,IA,SA,RA;
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
const FM=['#12a077','#1fb3b0','#7fae2c','#2f8f3f','#0e7f93','#5cc08a'],FE=['#b5101a','#8f1c0c','#c23a12'];
const GT=[785,512];
function setup(L,E){Object.assign(T,{c:sn(1,1)-.15,r:L[2]-.25,p:sn(3,1)-.2,f:L[4]-.25,d:L[7]-.25,h:sn(7,2)-.2,k:L[8]-.25,e:L[9]-.25,g:L[11]-.25,w:L[13]-.25,z:L[14]-.25,q:sn(14,1)-.25});
 T.sc=[[T.c,'c'],[T.r,'a'],[T.p,'p'],[T.f,'f'],[T.d,'d'],[T.h,'h'],[T.k,'k'],[T.e,'e'],[T.g,'g'],[T.w,'w'],[T.z,'z'],[T.q,'q']];
 Object.assign(T,{wake:sn(3,1)+1.5,chg:L[5]+.1,hit:L[5]+1.7,ctr:sn(5,1)+.3,ret:sn(5,2)-.2,camp:sn(5,2)+2.6,reg:L[6]+.4,adv:sn(6,2)+4.4,d1:sn(7,1)+.2,d2:sn(7,1)+1.75,
  k0:L[8]+2.5,lu:sn(9,1)+2.2,flee:sn(9,1)+2.45,brk:sn(9,2)+.9,sh:sn(10,1)+2.3,mu:sn(10,1)+2.65,shut:sn(10,2)+2.2,jmp:sn(11,1)+.7,lnd:sn(11,1)+1.5,open:sn(11,1)+3.2,sp:sn(12,1)+1.6,st:sn(12,1)+4.1,md:sn(12,1)+4.35,see:sn(13,2)});
 T.cam=[[0,1.05,560,835],[sn(0,1),1.3,650,880],[L[1]-.3,1.5,700,930],[L[1]+1.5,1.55,710,930],[T.c-.02,1.75,765,940],[T.c,1.5,540,800,1],[T.r-.02,1.3,540,770],
  [T.r,1.55,725,935,1],[L[3]-.3,1.6,735,940],[L[3]+.8,1.9,780,900],[T.p-.02,2,800,905],[T.p,1.35,540,820,1],[T.wake+1.5,1.65,540,800],[T.f-.02,1.75,540,800],
  [T.f,1.12,550,845,1],[L[4]+2,1.15,560,840],[T.chg,1.15,560,840],[T.hit,1.32,555,795],[T.ctr,1.35,555,800],[T.ret,1.3,555,850],[T.camp,1.3,545,1130],[L[6]-.2,1.32,545,1180],[T.reg+1.5,1.3,545,1330],[sn(6,1),1.5,600,1370],[sn(6,2)-.1,1.5,600,1370],[sn(6,2)+.7,1.5,480,1370],[T.adv-.4,1.45,500,1360],[T.d-.02,1.3,545,1260],
  [T.d,1.8,770,870,1],[T.d1,2.05,770,865],[T.h-.02,2.15,765,860],[T.h,1.3,560,840,1],[T.k-.02,1.4,560,830],[T.k,1.8,540,865,1],[T.k0,2.05,540,860],[T.e-.02,2.1,540,850],
  [T.e,1.7,540,745,1],[T.lu,2.05,540,700],[T.flee+.5,2,560,680],[T.brk+1.3,1.35,590,650],[L[10],1.35,600,650],[L[10]+1.2,1.75,660,660],[T.mu+.5,1.8,665,660],[sn(10,2)+.3,1.85,770,590],[T.g-.02,2,775,560],
  [T.g,1.22,540,830,1],[L[11]+1,1.3,520,850],[T.jmp-.3,1.75,480,900],[T.open,1.75,500,900],[T.open+1.6,1.3,540,820],[L[12]-.1,1.25,540,770],[L[12]+1.5,1.6,520,700],[T.sp-.2,1.85,520,680],[T.md,1.9,560,670],[sn(12,2)+.2,1.85,560,670],[T.w-.02,1.3,540,770],
  [T.w,1.25,540,810,1],[L[13]+2.4,1.5,540,810],[sn(13,1)+.3,1.45,540,790],[T.see-.2,1.5,540,790],[T.see+1.2,1.35,540,840],[T.z-.02,1.3,540,845],[T.z,1.12,555,850,1],[T.q-.02,1.2,560,840],[T.q,1.4,555,1000,1],[E,1.5,555,1000],[E+7,1.5,555,1000]];
 const j=(a=6)=>(R()-.5)*a,one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 const col=(n,w,sp,k,cv=0,o=6)=>Array.from({length:n},(_,i)=>[i<cv?(k=='p'?'q':'h'):k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 KA=col(76,4,.03,'m',16);IA=col(32,3,.032,'m',6);SA=col(32,3,.032,'m',6);RA=col(4,1,.05,'m',4);
 // === сбор у крепости Хиджр
 T.mc=one('c',[[-9,520,800]],{s:'p',v:0,face:()=>[0,-1]});T.rc=one('c',[[-9,640,560],[T.c+.1,640,570],[T.c+1.6,590,790]],{s:'p',v:3,face:()=>[-1,0]});
 for(let i=0;i<150;i++){const c=i%15,r=i/15|0,x=225+c*45+j(16),y=700-r*21+j(8),J=R(),q=i%3,s0=T.c-1.2+r*.42+J*.6;one('c',[[-9,x+(q==0?-520:q==1?520:j(200)),y-(q==2?420:60)],[s0,x+(q==0?-520:q==1?520:j(200)),y-(q==2?420:60)],[s0+2.6,x,y]],{s:i%6==0?'q':'p',v:i%4,face:()=>[0,1],fl:i%19==7?FE[i%3]:0})}
 // === перевал: сонный отряд и конница Халида с двух сторон
 T.sl=[];for(let i=0;i<27;i++){const f=[[470,760],[610,790],[540,850]][i%3],b=(i/3|0)*.698+j(.3),x=f[0]+Math.cos(b)*42,y=f[1]+Math.sin(b)*27;T.sl.push([x,y,i]);one('p',[[-9,x,y]],{s:'p',v:i%4,face:()=>[x-f[0],y-f[1]],from:T.wake+R()*.5})}
 T.mj=one('p',[[-9,540,800]],{s:'p',v:1,face:t=>[Math.sin(t*2),1],from:T.wake});T.sl.push([540,800,2]);
 for(let i=0;i<44;i++){const up=i%2,k=i>>1,b=(k/22)*3.14+(up?3.14:0),x=540+Math.cos(b)*158+j(9),y=808+Math.sin(b)*(128+(k%2)*24)+j(8),J=R()*.4;one('p',[[-9,540+j(150),up?250:1400],[T.p-.2+J,540+j(150),up?330:1290],[T.wake+.5+J,x,y]],{s:'h',v:i%4,face:()=>[540-x,808-y],fl:i%15==4?FM[i%3]:0})}
 T.kp=one('p',[[-9,540,1400],[T.wake,540,1330],[T.wake+2,540,1000]],{s:'h'});
 // === поле: три крыла; этапы 5–7
 const EC=[345,555,768],F0=742;
 const enemy=(s,mk)=>{for(let w=0;w<3;w++)for(let i=0;i<99;i++){const c=i%11,r=i/11|0,x=EC[w]+(c-5)*17.5+j(6),y=F0-r*19+j(5);if(w==1&&Math.abs(x-555)<26&&r>1&&r<5)continue;mk(s,w,c,r,x,y,i)}};
 const mus=(s,mk)=>{for(let w=0;w<3;w++)for(let i=0;i<40;i++){const c=i%10,r=i/10|0,x=EC[w]-6+(c-4.5)*19+j(6),y=905+r*23+j(5)+(w==0?14:w==2?14:0);mk(s,w,c,r,x,y,i)}};
 enemy('f',(s,w,c,r,x,y,i)=>{const J=R(),die=i%9==2?T.hit+.4+R()*3.4:1e9,lx=300+R()*520,ly=1150+R()*165;one(s,[[-9,x,y],[T.hit-.1,x,y],[T.hit+.4,x+j(12),y+8],[T.ctr,x+j(12),y+6],[T.ctr+1.3,x,y+75],[T.ret+.5+J*.5,x,y+110],[T.camp+J*.9,lx,ly],[T.camp+1.5+J,lx+j(60),ly+j(40)],[T.adv-3.6+J*1.3,lx+j(80),ly+j(40)],[T.adv+.4+J,x,y+190]],{s:r==0&&c%4==1?'q':'p',v:i%4,die,face:()=>[j(1),1],fr:t=>r<3&&t>T.hit&&t<T.ret||t>T.camp+1.4&&t<T.adv-3,fl:i%33==16?FE[w]:0})});
 T.ra=one('f',[[-9,EC[2],F0+22],[T.ctr,EC[2],F0+22],[T.ctr+1.3,EC[2],F0+95],[T.camp,760,1140]],{s:'q',v:1,face:()=>[0,1]});T.mh=one('f',[[-9,EC[0],F0+22],[T.ctr,EC[0],F0+22],[T.ctr+1.3,EC[0],F0+95],[T.camp,340,1140]],{s:'q',v:0,face:()=>[0,1]});
 T.mf=one('f',[[-9,555,688],[T.ctr,555,688],[T.ctr+1.4,555,745],[T.ret+1,555,790]],{s:'q',v:2,face:()=>[0,1]});
 const BX=[250,370,490,610,730,850];let bi=0;
 mus('f',(s,w,c,r,x,y,i)=>{const n=bi++,b=(n*5)%6,k=n/6|0,J=R(),tx=BX[b]+(k%5-2)*18+j(4),ty=1385+(k/5|0)*21+j(4),ax=x+j(14),ay=770+r*17+j(6),mx=300+R()*500,my=1355+R()*110;
  one(s,[[-9,x,y+170],[T.f-.2,x,y+130],[L[4]+1.6+J*.4,x,y],[T.chg+J*.2,x,y],[T.hit+J*.2,ax,ay],[T.ctr,ax,ay-4],[T.ctr+1.3,ax,ay+72],[T.ret+J*.3,ax,ay+84],[T.camp-.4+J*.8,mx,my],[T.reg+J*.4,mx,my],[T.reg+2.2+J*.5,tx,ty],[T.adv+J*.2,tx,ty],[T.adv+2.4,tx,ty-190]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,die:i%23==9?T.hit+1+R()*3.5:1e9,fr:t=>r<2&&t>T.hit&&t<T.ret,fl:[66,47,28,9,104,85][b]==n?FM[b]:0})});
 const cmd=(x,y0,mx,bx,by)=>[[-9,x,y0+150],[T.f-.2,x,y0+120],[L[4]+1.6,x,y0],[T.chg,x,y0],[T.hit,x,800],[T.ctr,x,798],[T.ctr+1.3,x,866],[T.ret,x,880],[T.camp,mx,1345],[T.reg,mx,1345],[T.reg+1.6,bx,by],[T.adv,bx,by],[T.adv+2.4,bx,by-190]];
 T.zf=one('f',cmd(EC[2],892,720,730,1350),{s:'h',v:0});T.hf=one('f',cmd(EC[0],892,370,370,1350),{s:'h',v:2});T.kf=one('f',cmd(555,880,545,545,1340),{s:'h',v:1});
 // === фон для поединков, шахидов и итога
 const back=(s,ey,my,n)=>{enemy(s,(q,w,c,r,x,y,i)=>r<5&&i%7!=3&&one(q,[[-9,x,y+ey]],{s:r==0&&c%4==1?'q':'p',v:i%4,face:()=>[0,1],fl:i%33==16?FE[w]:0}));mus(s,(q,w,c,r,x,y,i)=>one(q,[[-9,x,y+my]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,fl:r==0&&c==4?FM[w*2]:0}))};
 back('d',-10,92);back('k',-10,92);
 enemy('h',(s,w,c,r,x,y,i)=>one(s,[[-9,x,y],[T.k,x,y+26]],{s:r==0&&c%4==1?'q':'p',v:i%4,die:i%8==5?T.h+R()*6:1e9,face:()=>[0,1],fr:()=>r<3,fl:i%33==16?FE[w]:0}));
 mus('h',(s,w,c,r,x,y,i)=>one(s,[[-9,x,762+r*22+j(6)],[T.k,x+j(8),782+r*22]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,die:i%13==5?T.h+R()*6:1e9,fr:()=>r<2,fl:i==24?FM[w*2]:0}));
 const h0=sn(7,2);T.sd=[['ЗАЙД ИБН ХАТТАБ (р.а.)','Оң қанат сәркардасы',820,880,h0+.5],['ӘБИЎ ҲУЗАЙФА (р.а.)','Шеп қанат сәркардасы',285,880,h0+1.7],['САЛИМ (р.а.)','Муҳажирлердиң байрақшысы',690,955,h0+2.9],['СӘБИТ ИБН ҚАЙС (р.а.)','Ансарлардың байрақшысы',400,955,h0+3.9]];
 for(const d of T.sd)one('h',[[-9,d[2],d[3]]],{v:2,die:d[4],fr:()=>1});
 // === перелом: Халид и Мусайлима, бегство в сад
 enemy('e',(s,w,c,r,x,y,i)=>{if(w==1&&Math.abs(x-540)<62)return;const J=R(),gd=(w==2&&i%5<3)||(w==1&&i%5<2),hold=x>600&&x<740&&r<1&&w==2,dx=x<520?-1:1,q=T.brk+J*.9+(8-r)*.05;
  const k=gd?[[q,x,y],[q+2.2+J,mix(x,GT[0],.55)+j(30),GT[1]+70+j(24)],[q+3.6+J*3.4,GT[0]+j(12),GT[1]+4],[q+4.1+J*3.4,GT[0]+j(150),445+j(70)]]:[[q,x,y],[q+2.4+J,x+dx*(60+R()*90),y-170-R()*60],[q+5.4+J,x+dx*(230+R()*190),y-300-R()*130]];
  one(s,[[-9,x,y],...k],{s:r==0&&c%4==1?'q':'p',v:i%4,die:!gd&&i%4==1?T.brk+.3+R()*4.5:i%17==3?T.e+R()*8:1e9,face:()=>[0,1],fr:t=>r<3&&t<T.brk,fl:i%33==16?FE[w]:0})});
 mus('e',(s,w,c,r,x,y,i)=>{if(w==1&&Math.abs(x-540)<40)x+=x<540?-34:34;const J=R(),tx=w==2||w==1?mix(x,GT[0]-40,.5)+j(60):x+j(40),ty=(w==0?610:640)+r*22+j(20);one(s,[[-9,x,778+r*20],[T.brk+.2+J*.6,x,774+r*20],[T.brk+3+J,mix(x,tx,.6),700+r*20+j(10)],[sn(10,2)+1+J*1.4,tx,ty]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,die:i%27==9?T.e+2+R()*8:1e9,fr:t=>r<2&&t<T.brk,fl:i==24?FM[w*2]:0})});
 T.ke=one('e',[[-9,540,850],[T.e,540,845],[L[9]+1.4,540,742],[T.lu,540,742],[T.lu+.35,540,695],[T.flee+1,560,655],[T.brk+2.5,600,640],[sn(10,2)+1.8,735,585]],{s:'h',v:1});
 T.me=one('e',[[-9,540,650],[L[9]+1,540,650],[L[9]+1.7,540,680],[T.flee-.1,540,680],[T.flee+.9,590,600],[T.flee+3.2,GT[0]-6,GT[1]+8],[T.flee+3.7,GT[0]+10,450]],{s:'q',v:2,face:t=>t>sn(9,1)-.05&&t<T.flee?[-1,0]:[0,1]});
 for(let i=0;i<14;i++){const b=i/14*6.28,x=540+Math.cos(b)*56,y=640+Math.sin(b)*30+(Math.sin(b)>.5?-26:0),J=R();one('e',[[-9,x,y],[T.flee+J*.3,x,y],[T.flee+3+J,GT[0]+j(24),GT[1]+20],[T.flee+4+J,GT[0]+j(100),450]],{s:'p',v:i%4,face:()=>[0,1]})}
 T.mk=one('e',[[-9,430,690],[T.brk+.3,430,690],[L[10]+.6,668,640]],{s:'q',v:0,die:T.mu,face:t=>t<sn(10,1)?[1,-.6]:[0,1]});
 for(let i=0;i<12;i++){const x=600+(i%6)*27,y=662+(i/6|0)*17+j(6);one('e',[[-9,x-150,690],[T.brk+.4,x-150,690],[L[10]+.7+R()*.4,x,y]],{s:'p',v:i%4,die:T.mu+.2+R()*1.6,face:()=>[0,1],fr:t=>t>L[10]+1.5})}
 T.ar=one('e',[[-9,600,870],[T.brk+1,600,860],[sn(10,1)+.4,622,752]],{v:3,face:()=>[.4,-1]});
 // === сад
 for(let i=0;i<128;i++){const c=i%16,r=i/16|0,x=300+c*31+j(12),y=905-r*47+j(16);if(Math.abs(x-590)<44&&y<640&&y>520)continue;if(x>395&&x<510&&y>835)continue;const J=R(),fy=y>700?y-120-J*60:y-10;one('g',[[-9,x,y],[T.open+.3+J*.5,x,y],[T.open+2.4+J,x+j(20),y>780?y-70:y],[L[12]+2,x+j(30),fy],[T.md,x+j(20),fy-24]],{s:'p',v:i%4,die:i%3==0?T.open+.8+R()*(T.md-T.open):T.md+.2+R()*3.4,face:t=>[(540-x)*.01,1],fr:t=>t>T.open+1&&fy>560,fl:i%25==8?FE[i%3]:0})}
 for(let i=0;i<108;i++){const c=i%18,r=i/18|0,x=300+c*28+j(10),y=1015+r*24+j(7);if(Math.abs(x-440)<34&&r<2)continue;const J=R(),q=T.open+.25+Math.abs(x-540)*.004+r*.2+J*.3,tx=320+R()*430,ty=720+R()*130;one('g',[[-9,x,y+70],[T.g-.2,x,y+50],[L[11]+1,x,y],[q,x,y],[q+.9,540+j(40),962],[q+1.4,540+j(60),900],[q+3,tx,ty],[T.md,tx+j(20),ty-60],[T.w,tx+j(30),ty-130]],{v:i%4,s:'m',die:i%16==7?q+2+R()*6:1e9,fr:t=>t>q+2.9&&t<T.md+2,fl:i%27==13?FM[i%6]:0})}
 T.hold=[[418,1000],[462,1000],[425,1022],[456,1022]].map(([x,y])=>one('g',[[-9,x,y],[T.open+1,x,y],[T.open+2.2,540,962],[T.open+4,470,860]],{v:R()*4|0}));
 T.ba=one('g',[[-9,440,1010],[T.jmp,440,1010,1],[T.lnd,440,898,1],[T.lnd+.3,440,898],[T.open-.5,535,902],[T.open+1.5,535,902],[T.open+3,500,800]],{v:0,lift:t=>t<sn(11,1)-.6?0:t<T.jmp?26*ss(sn(11,1)-.6,sn(11,1)+.2,t):t<T.lnd?mix(26,0,(t-T.jmp)/(T.lnd-T.jmp))+Math.sin((t-T.jmp)/(T.lnd-T.jmp)*3.14)*46:0,face:()=>[.6,t=>-1],fr:t=>t>T.lnd&&t<T.open-.4});T.ba.face=t=>t>T.lnd?[1,.1]:[0,-1];
 [[468,890,.7],[500,905,1.15],[430,870,.45]].forEach(([x,y,d])=>one('g',[[-9,x,y]],{s:'p',v:1,die:T.lnd+d,face:()=>[-1,0],fr:t=>t>T.lnd}));
 T.mg=one('g',[[-9,590,545],[L[12]+.5,590,560],[T.sp,592,590]],{s:'p',v:2,die:T.md,face:()=>[-.3,1],fr:t=>t>L[12]+2});
 for(let i=0;i<9;i++){const b=i*.7;one('g',[[-9,590+Math.cos(b)*42,575+Math.sin(b)*26]],{s:'p',v:i%4,die:i<4?T.sp-1+i*.35:T.md+.2+R()*1.5,face:()=>[0,1],fr:t=>t>L[12]+1})}
 T.wa=one('g',[[-9,540,1300],[T.open+1,540,1060],[T.open+2.2,540,950],[L[12]+.4,450,840],[T.sp-.5,440,765]],{v:3,face:()=>[.7,-1]});
 T.an=one('g',[[-9,560,1300],[T.open+1.4,560,1060],[T.open+2.5,548,950],[L[12]+1,640,820],[T.sp+.4,650,745],[T.st,618,612]],{v:1,face:()=>[-1,-.4],fr:t=>t>T.st-.2&&t<T.md+.3});
 T.um=one('g',[[-9,520,1300],[T.open+1.5,520,1060],[T.open+2.6,535,950],[L[12]+1.2,345,790],[T.sp+1.2,345,790],[T.sp+3.4,400,900]],{v:2,fr:t=>t>L[12]+1&&t<T.sp+1});
 // === крепость: на стене женщины в доспехах
 for(let i=0;i<58;i++){const x=196+i*12.1,q=Math.abs(x-540)<20;if([170,350,730,910].some(a=>Math.abs(x-a)<20))continue;const s0=L[13]+.5+R()*2;one('w',[[-9,x+j(40),1010+j(40)],[s0,x+j(40),1010+j(40)],[s0+.8,x,858]],{s:'p',v:i%4,face:()=>[0,-1],fl:0})}
 for(let i=0;i<30;i++){const x=330+(i%15)*29+j(7),y=560-(i/15|0)*30+j(6);one('w',[[-9,x,y-330],[L[13]+.8,x,y-300],[sn(13,1)+R()*.6,x,y]],{s:'h',v:i%4,face:()=>[0,1],fl:i%13==4?FM[i%6]:0})}
 T.kw=one('w',[[-9,540,330],[L[13]+.8,540,340],[sn(13,1)-.1,540,625],[T.see-.2,540,625],[T.see+1.4,540,735]],{s:'h',v:1,face:()=>[0,1]});
 T.mw=one('w',[[-9,540,960],[L[13]+1.6,555,960],[L[13]+3.6,560,760],[sn(13,1)+.8,575,680],[T.see+.2,575,680],[T.see+1.4,600,745]],{s:'p',v:1,face:()=>[-.2,-1]});
 T.wo=[];for(let i=0;i<16;i++)one('w',[[-9,540+j(30),960],[T.see+.2+i*.05,540+j(30),935],[T.see+1.7+i*.05,340+i*27,840+j(14)]],{s:'p',v:i%4,face:()=>[0,-1],from:T.see+.2});
 // === итог: поле после битвы, шахиды
 mus('z',(s,w,c,r,x,y,i)=>one(s,[[-9,x,y+70]],{s:r==3&&c%3==0?'h':'m',v:R()*4|0,fl:i==24?FM[w*2]:0}));T.kz=one('z',[[-9,555,955]],{s:'h',v:1});
 T.li=Array.from({length:60},()=>[260+R()*590,690+R()*215,T.z+.4+R()*3.4]);
 // === Медина: Абу Бакр, Умар, Зайд ибн Сабит
 T.qa=one('q',[[-9,555,1062]],{v:2});T.qo=one('q',[[-9,435,1075]],{v:0,face:()=>[1,-.4]});T.qz=one('q',[[-9,682,1075]],{v:3,face:()=>[-1,-.4]});
 for(let i=0;i<14;i++){const b=.5+i*.17;one('q',[[-9,555+Math.cos(b)*165+j(10),1110+Math.sin(b)*62]],{v:i%4})}
 T.pg=Array.from({length:34},(_,i)=>({t:sn(14,1)+.2+i*.09,a:R()*6.28,k:i%3,r:R()*6}));
}
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
// лежащий спящий
function sleeper(x,y,i){const f=1.45*(i%2?1:-1);A(1);ST(Math.cos(f)*.5,Math.sin(f)*.36,-Math.sin(f)*.5,Math.cos(f)*.5*(1-.35*Math.abs(f)),x,y+7);g.drawImage(outl(SPR.p[i%4][1][0],'#e3302a'),-32,-52,64,64);ST(1,0,0,1,0,0)}
function under(t){const L=T.L,k=scn(t);A(1);ST(1,0,0,1,0,0);
 const I={c:'fort',w:'fort',p:'pas',g:'gard',f:'field',d:'field',h:'field',k:'field',e:'field',z:'field',a:'arab'}[k];if(I)g.drawImage(IMG[I],0,0,1080,1920);
 if(k=='q')g.drawImage(IMG.mad,0,0);
 for(const u of UL[k]||[])if(u.from)u.d=t<u.from?1e6:0;
 if(k=='a'){halo(...MD,46,'40,235,175',.65);halo(...YM,95,'214,28,26',.85*(.9+.1*Math.sin(t*3)));
  if(t<T.c){route([MD,PT(43,25.6),YM],ss(sn(0,1),sn(0,1)+1.6,t),win(t,sn(0,1),L[1]+.1),'#f4e3b0',10);party(t,RJ,fr(L[1]+.1,sn(1,1)+.2,t,.05,.93),RA,win(t,L[1],T.c+1,.3),.62,1,'n')}
  else if(t<L[3]-.1){const b=sn(2,1)+.9,c=sn(2,2)+.9;halo(...PT(46,24.05),70,'255,214,120',.8*win(t,b-.6,b+.6,.3)+.8*win(t,c-.5,c+.6,.3));
   if(t<b)party(t,IK,fr(T.r-.6,b,t,.12,.97),IA,1,.56,1,'g');else party(t,IB,fr(b,b+2.4,t,.05,.98),IA,1,.56,1,'g');
   if(t<c)party(t,SR,fr(sn(2,1),c,t,.1,.97),SA,cl((t-sn(2,1))/.3),.56,1,'g');else party(t,SB_,fr(c,L[3],t,.08,.98),SA,1,.56,1,'g')}
  else{party(t,SB_,.98,SA,1,.5,0,'g');party(t,KR,fr(L[3]-.4,T.p+.3,t,.12,.9),KA,1,.5,1,'g')}}
 if(k=='p')for(const[x,y,i]of T.sl)if(t<T.wake+.25*(i%3))sleeper(x,y,i);
 if(k=='g'){const o=ss(T.open-.35,T.open+.35,t);A(1);for(const s of[-1,1]){g.fillStyle='#4a2c16';const w=35*(1-o*.82);g.fillRect(s<0?505:575-w,920,w,42);g.fillStyle='#8a5a2e';for(let q=6;q<w;q+=9)g.fillRect((s<0?505:575-w)+q,920,1.5,42)}if(o<.5){g.fillStyle='#c79a4b';g.fillRect(508,938,64,5)}}
 if(k=='w'){const o=ss(T.see-.1,T.see+.5,t);g.fillStyle='#8a5a2e';g.fillRect(505,876,35*(1-o),30);g.fillRect(575-35*(1-o),876,35*(1-o),30)}
}
// поединки Халида: трое по очереди
const DX=540,DY=860;
function fall(x,y,q,c){if(q<=0||q>=1)return;for(let i=0;i<34;i++){const b=hs(i+x)*6.28,r=(10+hs(i+40)*58)*Math.sqrt(q);A((1-q)*.9);g.fillStyle=i%3?c:'#e8c28a';g.beginPath();g.arc(x+Math.cos(b)*r,y+Math.sin(b)*r*.7-q*8,1+hs(i+9)*2.2,0,7);g.fill()}A(1)}
function duelK(t){const O=[];let h=0;for(let i=0;i<3;i++){const a=T.k0+i*1.72,c=a+.55,d=a+1.4,v=t>c&&t<d?Math.pow(Math.abs(Math.sin((t-c)*7+i)),4):0;h=Math.max(h,v);const al=cl((t-a)/.25)*(t>d?1-cl((t-d)/.45):1);if(al>0)O.push([DX+34-v*8,mix(DY-190,DY,ss(a,c,t)),0,Math.PI+.62-v*.6,al,t>d?al:0]);fall(DX+34,DY,(t-d)/1.1,'#c9302c')}
 const s=ss(T.k,T.k+1.2,t);O.push([DX-34+h*8,mix(DY+110,DY,s),1,-.62+h*.6-(h==0?.25:0),1,0]);O.sort((a,b)=>a[1]-b[1]);for(const[x,y,m,a,al,f]of O)token(x,y,m,a,al,f,t);
 if(h>0){halo(DX,DY-20,22,'255,246,205',.95*h);A(h);g.strokeStyle='#fff6d2';g.lineWidth=1.6;for(let k=0;k<8;k++){const b=hs(k+Math.floor(t*2)*7)*6.28,r=6+hs(k+3)*17;g.beginPath();g.moveTo(DX+Math.cos(b)*4,DY-20+Math.sin(b)*4);g.lineTo(DX+Math.cos(b)*r,DY-20+Math.sin(b)*r);g.stroke()}A(1)}}
const ZD=()=>[{x:770,y:865,my:985,py:745,t0:T.d,tm:T.L[7]+1.2,t1:T.d1,t2:T.d2,t3:T.h+1.6,nm:'ЗАЙД ИБН ХАТТАБ (р.а.)',np:'РАЖЖАЛ ИБН УНФУА'}];
// летящее копьё / стрела
function dart(t,a,b,p,q,len,w,h){if(t<a||t>b)return;const s=(t-a)/(b-a),f=e=>[mix(p[0],q[0],e),mix(p[1],q[1],e)-14-Math.sin(e*3.14)*h],[x,y]=f(s),[u,v]=f(Math.min(1.02,s+.02)),n=Math.atan2(v-y,u-x);g.save();ST(1,0,0,1,x,y);g.rotate(n);g.lineCap='round';seg(g,-len,0,0,0,w+2,'#fff3c4');seg(g,-len,0,0,0,w,'#5a3516');g.fillStyle='#eef2f4';g.beginPath();g.moveTo(w*3.4,0);g.lineTo(-w,-w*1.5);g.lineTo(-w,w*1.5);g.fill();g.restore();ST(1,0,0,1,0,0)}
function motes(x,y,l,t,n=16){if(l<=0)return;halo(x,y-6,66,'255,232,160',.5*l);for(let i=0;i<n;i++){const z=(t*.35+hs(i+x))%1;A(l*Math.sin(z*3.14)*.9);g.fillStyle='#fff3c8';g.beginPath();g.arc(x+(hs(i+2+x)-.5)*60,y+8-z*90,1.3+hs(i+5),0,7);g.fill()}A(1)}
function fx(t){const L=T.L,k=scn(t);
 if(k=='c')dust(t,34,200,880,600,240,.24);
 if(k=='p'){const n=1-ss(T.p,T.f,t);A(1);g.fillStyle=`rgba(14,18,54,${.12+.26*n})`;g.fillRect(-200,-200,1500,2300);g.globalCompositeOperation='lighter';for(const[x,y]of[[470,760],[610,790],[540,850]]){const q=30*(1+.14*Math.sin(t*9+x)),G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,'rgba(255,176,70,.95)');G.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}const G=g.createLinearGradient(1080,0,300,0);G.addColorStop(0,`rgba(255,150,70,${.3*(1-n)})`);G.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=G;g.fillRect(-200,-200,1500,2300);g.globalCompositeOperation='source-over';dust(t,26,340,740,810,260,.25*win(t,T.p+.4,T.f+1,.6))}
 if(k=='f'){dust(t,44,240,860,t<T.ret?800:t<T.camp?1050:1230,190,.3*win(t,T.chg,T.d,.5));if(t>T.hit&&t<T.ret+.4)sparks(t,26,i=>[250+hs(i)*610,760+(hs(i+3)-.5)*40+75*ss(T.ctr,T.ctr+1.3,t)]);
  if(t>T.camp&&t<T.adv-1){const a=win(t,T.camp+.4,T.adv-1,.8);g.globalCompositeOperation='lighter';for(const[x,y]of[[310,1190],[430,1270],[700,1200],[780,1265]]){const q=30*(1+.2*Math.sin(t*10+x));const G=g.createRadialGradient(x,y-8,0,x,y-8,q);G.addColorStop(0,`rgba(255,170,60,${.9*a})`);G.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=G;g.fillRect(x-q,y-8-q,2*q,2*q)}g.globalCompositeOperation='source-over'}}
 if(k=='d')duels(t,ZD());
 if(k=='h'){dust(t,40,240,870,770,150,.28);sparks(t,26,i=>[250+hs(i)*610,756+(hs(i+3)-.5)*40]);for(const d of T.sd)motes(d[2],d[3],cl((t-d[4])/.5),t)}
 if(k=='k'){dust(t,16,440,640,880,60,.16);duelK(t)}
 if(k=='e'){dust(t,44,240,880,t<T.brk?760:640,220,.28);if(t<T.brk+.4)sparks(t,24,i=>{const x=250+hs(i)*610;return[Math.abs(x-540)<50?x+90:x,757+(hs(i+3)-.5)*36]});if(t>T.lu&&t<T.flee+.4)halo(540,690,40,'255,246,205',.7*win(t,T.lu+.1,T.flee+.4,.15));
  const p=pos(T.ar,T.sh);dart(t,T.sh,T.mu,[p[0],p[1]],[668,640],17,1.8,10);if(t>T.shut){g.fillStyle='#8a5a2e';g.fillRect(772,492,26*cl((t-T.shut)/.4),13)}}
 if(k=='g'){if(t>T.lnd&&t<T.open-.3)sparks(t,5,i=>[pos(T.ba,t)[0]+18+(hs(i)-.5)*24,888+(hs(i+3)-.5)*24]);if(t>T.jmp-.1&&t<T.lnd+.5)halo(440,pos(T.ba,t)[1]-10,50,'120,255,215',.55);dust(t,30,280,800,t<T.open?1040:800,220,.24);if(t>T.open+2&&t<T.md+1.6)sparks(t,22,i=>[310+hs(i)*450,700+(hs(i+3)-.5)*90]);
  const a=pos(T.wa,T.sp),b=pos(T.mg,T.sp+.5);dart(t,T.sp,T.sp+.5,[a[0],a[1]],[b[0],b[1]],40,3,34);if(t>T.sp+.5&&t<T.md)halo(b[0],b[1]-10,30,'255,90,60',.8*win(t,T.sp+.5,T.sp+1.2,.2));if(t>T.st-.1&&t<T.md+.4)halo(b[0]+8,b[1]-12,36,'255,246,205',.9*win(t,T.st,T.md+.3,.15))}
 if(k=='z')for(const[x,y,a]of T.li)motes(x,y,.75*cl((t-a)/.6),t,5);
 fade(t)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}
// листы, пальмовые черешки и плоские камни собираются в одну книгу (Бухари 4986)
function book(t){const a=cl((t-T.q-.3)/.5);if(a<=0)return;const x=540,y=640,n=cl((t-sn(14,1)-.6)/3.2);A(a);let G=g.createRadialGradient(x,y,10,x,y,330);G.addColorStop(0,`rgba(255,226,150,${.25+.35*n})`);G.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=G;g.fillRect(x-330,y-330,660,660);
 for(const p of T.pg){const s=ss(p.t,p.t+1.1,t);if(t<p.t-.5||s>=1)continue;const r=430*(1-s),X=x+Math.cos(p.a)*r,Y=y+Math.sin(p.a)*r*.62-Math.sin(s*3.14)*40;A(a*cl((t-p.t+.5)/.4));g.save();g.translate(X,Y);g.rotate(p.r+s*2);g.scale(1-.45*s,1-.45*s);
  if(p.k==0){g.fillStyle='#ecd9a6';g.fillRect(-24,-30,48,60);g.strokeStyle='#6b4a22';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-17,-21+i*8.4);g.lineTo(17,-21+i*8.4);g.stroke()}}
  else if(p.k==1){g.fillStyle='#a88a48';g.beginPath();g.ellipse(0,0,8,42,0,0,7);g.fill();g.strokeStyle='#5e4a20';g.lineWidth=2;g.beginPath();g.moveTo(0,-36);g.lineTo(0,36);g.stroke()}
  else{g.fillStyle='#cfc6b4';g.beginPath();g.moveTo(-26,-10);g.lineTo(-8,-22);g.lineTo(22,-16);g.lineTo(27,8);g.lineTo(6,21);g.lineTo(-22,15);g.fill();g.strokeStyle='#6d6456';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-14,-8+i*8);g.lineTo(15,-8+i*8);g.stroke()}}g.restore()}
 A(a);const h=8+22*n;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y+92,170,22,0,0,7);g.fill();g.fillStyle='#0b4a38';g.beginPath();g.moveTo(x-152,y-66);g.lineTo(x,y-50);g.lineTo(x+152,y-66);g.lineTo(x+152,y+88);g.lineTo(x,y+100);g.lineTo(x-152,y+88);g.fill();g.strokeStyle='#d8b06a';g.lineWidth=3;g.stroke();
 for(const s of[-1,1]){for(let i=4;i>=0;i--){const e=h*i/5;g.fillStyle=i?'#d9c48e':'#f8edcb';g.beginPath();g.moveTo(x,y-52-h*.4+e);g.quadraticCurveTo(x+s*72,y-88-h*.4+e,x+s*142,y-70-h*.4+e);g.lineTo(x+s*142,y+74-h*.4+e);g.quadraticCurveTo(x+s*72,y+58-h*.4+e,x,y+90-h*.4+e);g.fill()}
  g.strokeStyle='#c79a4b';g.lineWidth=2;g.strokeRect(s<0?x-130:x+14,y-58-h*.4,116,112);g.strokeStyle='rgba(74,46,20,.75)';g.lineWidth=2.4;for(let i=0;i<8;i++){const q=cl(n*9-i);if(q>0){g.beginPath();g.moveTo(x+s*(s<0?22:122),y-45-h*.4+i*13);g.lineTo(x+s*(s<0?22:122)-100*q,y-45-h*.4+i*13);g.stroke()}}}A(1)}
function over(t){const L=T.L,E=TL.end,m=win,k=scn(t),M=(u,dy,s,c,a,b,sz)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]-(u.lift?u.lift(t):0));mark2(e[0],e[1],dy,s,c,a,b,sz)},MP=(p,dy,s,c,a,b,sz)=>{if(a<=0)return;const e=at(...p);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al,ln=1)=>{const e=at(...p);ln?tag(e[0]+dx,e[1]+dy,a,b,al,...e):tag(e[0]+dx,e[1]+dy,a,b,al)},LD=(P,s,dy,a,al,b,c=GRN,o=.015)=>{if(al<=0)return;const p=along(P,Math.min(s,1)-o),e=at(p[0],p[1]-5);mark2(e[0],e[1],dy,a,c,al,b,22)},K='ХАЛИД ИБН ЎӘЛИД (р.а.)';
 if(t<T.c){const e=T.c-.3;G(MD,-120,-80,'МӘДИЙНА',null,m(t,.3,e));G(YM,20,-120,'ЯМАМА','Бану Ҳанифа қәўими',m(t,.8,L[0]+4.6));G(YM,20,-120,'МУСАЙЛИМА','Өзин пайғамбар деп жәриялады',m(t,L[0]+4.9,e));tag(620,1280,'«ЖЕР — АЛЛАҲТИКИ, ОНЫ ҚӘЛЕГЕН БӘНДЕСИНЕ БЕРЕДИ»','Пайғамбарымыздың ﷺ хатынан · Табарий',m(t,sn(0,1)+.5,L[1]-.1));
  LD(RJ,fr(L[1]+.1,sn(1,1)+.2,t,.05,.93),95,'РАЖЖАЛ ИБН УНФУА',m(t,L[1]+.3,e),'Елине Қуран үйретиўи керек еди','#f0c45a',.03)}
 else if(k=='c'){const e=T.r-.3;M(T.mc,95,'МУСАЙЛИМА',RED,m(t,T.c+.2,e),'«Өтирикши»',24);M(T.rc,-95,'РАЖЖАЛ',RED,m(t,T.c+1.2,e),'«Мусайлима да пайғамбар» деп өтирик айтты',22);tag(540,1290,'40 000 ЖАЎЫНГЕР','Акрам, Табарий',m(t,sn(1,2)+.5,e))}
 else if(k=='a'){const e=T.p-.3,b=sn(2,1)+.9,c=sn(2,2)+.9;G(MD,40,-120,'ӘБИЎ БӘКИР (р.а.)','«Урысқа кириспе»',m(t,L[2]+.6,L[3]-.1));G(YM,60,-150,'МУСАЙЛИМА',null,m(t,T.r+.2,e));if(t<b)LD(IK,fr(T.r-.6,b,t,.12,.97),110,'ИКРИМА (р.а.)',m(t,T.r+.3,b),'Ибн Әбиў Жаҳл');else LD(IB,fr(b,b+2.4,t,.05,.98),110,'ИКРИМА (р.а.)',m(t,b,L[3]-.1,.2),'Жеңилип, Оман тәрепке кетти');
  if(t<c)LD(SR,fr(sn(2,1),c,t,.1,.97),-95,'ШУРАҲБИЛ (р.а.)',m(t,sn(2,1)+.7,c),'Ибн Ҳасана');else LD(SB_,fr(c,L[3],t,.08,.98),-95,'ШУРАҲБИЛ (р.а.)',m(t,c,L[3]+.1,.2),'Ол да шегинди');
  LD(KR,fr(L[3]-.4,T.p+.3,t,.12,.9),110,K,m(t,L[3],e),'13 000 жаўынгердиң сәркардасы')}
 else if(k=='p'){const e=T.f-.3;tag(540,372,'САНИЯТ АЛ-ЯМАМА АСЫЎЫ','Таң алдында · 40 атлы',m(t,T.p+.3,T.wake+.8));M(T.mj,-130,'МУЖЖА ИБН МУРАРА',RED,m(t,T.wake+.3,e),'Тутқынға алынды',24);M(T.kp,90,K,GRN,m(t,T.wake+1,e),null,24)}
 else if(k=='f'){const e=T.d-.3;
  M(T.zf,95,'ЗАЙД (р.а.)',GRN,m(t,sn(4,1)+.2,T.ret),'Умардың (р.а.) ағасы',22);M(T.hf,95,'ӘБИЎ ҲУЗАЙФА (р.а.)',GRN,m(t,sn(4,1)+2.7,T.ret),'Шеп қанат',22);M(T.kf,175,K,GRN,m(t,L[4]+.6,T.ret+.2),'Орта',22);
  M(T.ra,-190,'РАЖЖАЛ',RED,m(t,L[4]+1,T.ctr),null,22);M(T.mh,-190,'МУҲАККАМ',RED,m(t,L[4]+1.3,T.ctr),null,22);M(T.mf,-200,'МУСАЙЛИМА',RED,m(t,L[4]+.7,T.ctr+1.4),null,22);
  tag(540,1290,'АҚРАБА ТЕГИСЛИГИ · ҲАНИФА АЛАБЫ',null,m(t,L[4]+.2,T.chg));tag(540,372,'ДУШПАН САБЫ ҚОЗҒАЛМАДЫ',null,m(t,sn(5,0)+2.5,T.ctr));tag(540,372,'ҚАРСЫ ҲҮЖИМ',null,m(t,T.ctr+.1,T.ret));tag(540,372,'МУСЫЛМАНЛАР ЛАГЕРИНЕН ДЕ ӘРИ ШЕГИНДИ',null,m(t,T.ret+.3,L[6]-.1));G([540,1210],0,-190,'ХАЛИДТИҢ ШАТЫРЫ','Душпан лагерди талай баслады',m(t,T.camp-.2,T.reg+.6));
  M(T.kf,-190,K,GRN,m(t,L[6]+.5,sn(6,1)-.05),'Ҳәр қәўим өз байрағының астына',24);M(T.zf,-150,'ЗАЙД ИБН ХАТТАБ (р.а.)',GRN,m(t,sn(6,1)+.05,sn(6,2)-.05),'«Жеңбегенше сөйлемеймен»',24);M(T.hf,-150,'ӘБИЎ ҲУЗАЙФА (р.а.)',GRN,m(t,sn(6,2)+.2,T.adv),'«Қуранды әмел менен безең!»',24);tag(540,372,'ҚАЙТА ҲҮЖИМ',null,m(t,T.adv+.2,e+.1))}
 else if(k=='d'){duelNames(t,ZD());tag(540,372,'«ӘЙ, РАЖЖАЛ, АЛЛАҲТАН ҚОРҚ! ДИНГЕ ҚАЙТ»','Зайд ибн Хаттаб · Табарий',m(t,L[7]+.6,T.d1));tag(540,372,'РАЖЖАЛ ӨЛТИРИЛДИ',null,m(t,T.d2+.1,T.h-.2))}
 else if(k=='h'){const e=T.k-.3;tag(540,372,'ШЕЙИТЛЕР',null,m(t,T.h+.3,e));T.sd.forEach((d,i)=>MP([d[2],d[3]],i<2?95:120,d[0],GRN,m(t,d[4],e),d[1],21))}
 else if(k=='k'){const e=T.e-.3,s=ss(T.k,T.k+1.2,t);MP([DX-34,mix(DY+110,DY,s)],110,K,GRN,m(t,T.k+.7,e),null,24);tag(540,372,'«МЕН ЎӘЛИДТИҢ УЛЫМАН!»','Жекпе-жекке шақырыў',m(t,L[8]+1.1,T.k0+.4));for(let i=0;i<3;i++){const a=T.k0+i*1.72;MP([DX+34,DY],-150,`${i+1}-ҚАРСЫЛАС`,RED,m(t,a+.35,a+1.45,.15),null,22)}tag(540,372,'БИРЕЎИ ДЕ ТӨТЕП БЕРЕ АЛМАДЫ',null,m(t,sn(8,1)+.6,e))}
 else if(k=='e'){const e=T.g-.3;M(T.ke,115,K,GRN,m(t,L[9]+.2,e),t<T.lu?'Мусайлима менен сөйлесип тур':null,24);M(T.me,-110,'МУСАЙЛИМА',RED,m(t,L[9]+.4,T.brk),t>T.flee+.3?'Қашып баратыр':null,24);tag(540,372,'ӨТИРИКШИ ҚАШТЫ — САП БУЗЫЛДЫ',null,m(t,sn(9,2)+.4,L[10]-.1));
  M(T.mk,-120,'МУҲАККАМ ИБН ТУФАЙЛ',RED,m(t,L[10]+.5,T.mu+.5),'«Баққа кириң!»',22);M(T.ar,205,'АБДУРРАҲМАН ИБН ӘБИЎ БӘКИР (р.а.)',GRN,m(t,sn(10,1)+.3,sn(10,2)),null,22);G([785,440],-150,-110,'ӨЛИМ БАҒЫ','7000 адам тығылды',m(t,sn(10,2)+.5,e))}
 else if(k=='g'){const e=T.w-.3;M(T.ba,t<T.lnd?115:120,'БАРА ИБН МАЛИК (р.а.)',GRN,m(t,T.g+.3,T.open+1.2),t<T.jmp?'Анас ибн Маликтиң туўысқаны':t<T.open?'Жалғыз өзи урысты':'Дәрўазаны ашты',24);tag(540,372,'ӨЛИМ БАҒЫ','Бийик дийўал, дәрўаза жабық',m(t,T.g+.3,sn(11,1)));tag(540,372,'ДӘРЎАЗА АШЫЛДЫ',null,m(t,T.open,L[12]-.1));
  M(T.mg,-105,'МУСАЙЛИМА',RED,m(t,L[12]+.3,sn(12,2)),null,24);M(T.wa,105,'ЎАҲШИЙ (р.а.)',GRN,m(t,L[12]+.5,sn(12,2)+.4),t<T.sp?'Қолында сол найзасы':'Найзасын ылақтырды',22);M(T.an,200,'АНСАРИЙ САҲАБА',GRN,m(t,T.sp+.5,sn(12,2)+.4),'Әбиў Дужана (р.а.) деген рәўият бар',20);
  tag(540,372,'«ӨТИРИКШИ ӨЛТИРИЛДИ!»',null,m(t,sn(12,2)+.1,e))}
 else if(k=='w'){const e=T.z-.3;tag(300,372,'ЯМАМА ҚОРҒАНЫ',null,m(t,T.w+.3,L[13]+3));M(T.kw,-115,K,GRN,m(t,L[13]+2.2,e),null,24);M(T.mw,120,'МУЖЖА',RED,m(t,L[13]+2.8,T.see),null,22);tag(540,1230,'ДИЙЎАЛ ТОЛЫ «ЖАЎЫНГЕР»','Ҳақыйқатында — саўыт кийген ҳаяллар',m(t,L[13]+1.8,sn(13,1)+.1));tag(540,1230,'КЕЛИСИМ ДҮЗИЛДИ',null,m(t,sn(13,1)+2,T.see-.1));tag(540,1230,'ҚОРҒАНДА ТЕК ҲАЯЛЛАР, ҒАРРЫЛАР ҲӘМ БАЛАЛАР','Халид (р.а.) келисимди бузбады',m(t,T.see+.4,e))}
 else if(k=='z'){const e=T.q-.3;tag(540,372,'1200 ШЕЙИТ','Акрам: олардың 300 и Қуранды толық ядтан билген',m(t,L[14]+.4,e));M(T.kz,100,K,GRN,m(t,T.z+.3,e),null,24)}
 else{const e=E-.1;book(t);M(T.qa,150,'ӘБИЎ БӘКИР (р.а.)',GRN,m(t,T.q+.3,e),'Халифа',22);M(T.qo,75,'УМАР (р.а.)',GRN,m(t,T.q+.8,e),'Мәсләҳәт берди',22);M(T.qz,75,'ЗАЙД ИБН СӘБИТ (р.а.)',GRN,m(t,T.q+1.3,e),'Қуранды жыйнаған',22);tag(540,372,'ҚУРАН БИР ЖЕРГЕ ЖЫЙНАЛДЫ','Қурма шақаларынан, таслардан, қарылардың ядынан · Бухарий',m(t,T.q+.9,e))}
}
