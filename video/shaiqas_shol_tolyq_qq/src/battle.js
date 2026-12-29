// «Опасный бросок»: переход Халида (р.а.) из Ирака в Шам через безводную пустыню, раби аль-ахир 13 г. х. (июнь 634), полная версия одним файлом (Акрам, гл. 27, карты 15 и 16; Табари, т. 11, с. 109–126).
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'ҚӘЎИПЛИ ЖОЛ',year:'634-ЖЫЛ',date:'ШАМ ЖҮРИСИ · ҲИЖРИЙ 13',north:'up',scale:.52,glow:1,
 img:{sham:'sham.jpg',camp:'../../shaiqas_ualazha_tolyq/src/camp.jpg',quq:'quq.jpg',kum:'kum.jpg',tobe:'tobe.jpg'},
 cam:t=>{const[a,b]=CFG.sides,k=scn(t),d=t>T.d&&t<T.w;a.name=d?'СУЎСЫЗ ШӨЛ':'РУМ ӘСКЕРИ';a.text=!d?(t<T.d?'≈100 000 ЖАЎЫНГЕР':t<T.z?'ҲЕШ НӘРСЕ БИЛМЕЙДИ':'АРТТА ҚАЛДЫ'):dayN(t)+'-КҮН';b.text=t<T.m?'ШАМҒА ЖӘРДЕМ КЕРЕК':'9 000 ЖАЎЫНГЕР';
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q=K[Math.min(i+1,K.length-1)],s=p===q||q[4]?0:ss(p[0],q[0],t),z=mix(p[1],q[1],s),h=540/z;return[1,z,cl(mix(p[2],q[2],s),h,1080-h),mix(p[3],q[3],s)]},
 sides:[{name:'РУМ ӘСКЕРИ',n:9000,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:4000,loss:()=>0}],
 card:{date:'634-ЖЫЛ  |  ҲИЖРИЙ 13-ЖЫЛ',sub:'ШАМ ЖҮРИСИ БАСЛАНДЫ',arSize:66,arGap:94,ar:['حَسْبُنَا ٱللَّهُ','وَنِعْمَ ٱلْوَكِيلُ'],
  tr:['«Бизге Аллаҳ жетерли,','Ол қандай жақсы Ўәкил!»'],ref:'«Әли Имран» сүреси, 173-аяттан',src:'Дәрек: Табарий; А. И. Акрам, «Аллаҳтың қылышы»'}};
const dayN=t=>t<T.d1?1:t<T.d2?2:t<T.x?3:t<T.v?4:5;
// карта: x=(долгота-34.3)*96+10, y=900-(широта-32.5)*114
const DAM=[202,786],BUS=[219,900],AJN=[72,991],AYL=[77,1242],HIR=[980,957],AYN=[893,894],SND=[874,797],QUR=[653,781],SRC=[506,683],SUW=[466,672],FIR=[644,683],RAQ=[461,507],DUM=[545,1208],HOM=[240,646],
 A1=[[330,1500],[228,1367],[150,1190],[160,1060],[152,1010]],A2=[[330,1500],[228,1367],[150,1190],[168,985],[205,915]],A3=[[330,1500],[228,1367],[165,1190],[190,985],[222,850]],A4=[[300,1500],[150,1400],[84,1260],[104,1120],[112,1080]],
 R1=[[300,470],[240,640],[165,760],[122,870],[92,930],[76,985]],SO=[[980,957],[860,1060],[700,1160],[545,1208],[380,1090],[230,910]],NO=[[980,957],[905,800],[780,700],[644,683],[590,600],[461,507],[320,560],[240,650],[206,775]],
 W1=[[980,957],[935,935],[893,894],[880,845],[868,800],[790,770],[655,781]],MB=[[655,785],[780,790],[868,815],[893,900],[975,955]],W2=[[653,781],[580,730],[506,683]],W3=[[506,683],[486,676],[466,672]],W4=[[466,672],[400,662],[300,720],[215,790],[219,895]],
 D1=[[1120,1420],[900,1330],[640,1200],[470,1050],[560,900],[760,790],[740,690],[520,620],[280,590],[-60,540]],D2=[[1140,1180],[900,1120],[700,980],[500,930],[330,800],[370,720],[560,650],[700,560],[640,400]],D3=[[860,1500],[840,1300],[660,1160],[420,1080],[330,930],[470,800],[690,740],[720,600],[560,520]],
 STP=[560,812];
// сцены: a — четыре отряда в Шаме, c — письмо и раздел войска, o — две дороги, g — совет, m — путь в Куракир, q — последняя вода, d — дни 1–3, x — день 4, y — ночь, v — день 5, w — два холма и источник, z — Сува и Шам
const scn=t=>{let r='a';for(const[a,k]of T.sc)if(t>=a)r=k;return r},_du=drawUnits,UL={};for(const k of'cgqyw')UL[k]=[];
drawUnits=t=>{const s=UL[scn(t)];if(!s)return;U.length=0;U.push(...s);_du(t)};
const FM=['#12a077','#1fb3b0','#7fae2c','#2f8f3f','#0e7f93','#5cc08a'];let PC,PK,PL1,PS,PT,PE;
// лошадь без всадника (ведут в поводу)
CML.h=[0,1,2].map(v=>[0,1,2,3].map(f=>cv(x=>{shadow(x,24,13);const g0=[4,1,-4,-1][f%4],a=['#7a4a26','#54341f','#96602f'][v],b=['#5a3419','#3a2314','#744820'][v],d=['#2c190c','#1c110a','#3a2210'][v];x.translate(0,[0,-1,0,-1][f%4]);
 for(const[p,s]of[[-9,1],[-6,-1],[7,-1],[9,1]]){seg(x,p,-8,p+g0*s*.7,-2,2.8,b);seg(x,p+g0*s*.7,-2,p+g0*s*1.3,4.5,2,d)}seg(x,-12,-14,-17,-4,3,d);el(x,0,-12,12.5,6,b);el(x,0,-13.5,11.4,4.8,a);x.strokeStyle=a;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(9,-14);x.lineTo(16,-23);x.stroke();x.strokeStyle=d;x.lineWidth=2.4;x.beginPath();x.moveTo(6,-17);x.lineTo(13,-26);x.stroke();el(x,19,-23.5,5,2.8,a,.55);seg(x,15,-26,15.5,-29,1.6,b);el(x,-1,-17,5,2.4,'#7b2a1c');x.lineCap='butt'})));
const fr=(a,b,t,x=0,y=1)=>mix(x,y,ss(a,b,t));
function setup(L,E){Object.assign(T,{E,c:L[1]-.25,sp:sn(1,1)-.3,o:L[2]-.25,g:L[3]-.25,m:L[5]-.25,q:L[6]-.25,d:L[7]-.25,d1:L[7]+3.1,d2:L[7]+6.2,x:L[8]-.25,y:sn(8,2)-.25,v:L[9]-.25,bl:sn(9,1)+1.1,w:L[10]-.25,hl:sn(10,1)-.2,bk:L[11]-.2,ag:sn(11,2)-.1,fd:L[12]+.9,dg:sn(12,1)+1.1,wt:sn(12,2)-.1,rs:L[13]+1.2,z:L[14]-.25});
 T.sc=['c','o','g','m','q','d','x','y','v','w','z'].map(k=>[T[k],k]);
 T.cam=[[0,1.75,310,1020],[sn(0,1)-.2,1.95,280,980],[sn(0,1)+1.2,1.9,280,880],[T.c-.02,2,280,900],
  [T.c,1.25,540,890,1],[T.sp,1.35,540,900],[T.sp+1.4,1.1,540,900],[T.o-.02,1.15,540,900],
  [T.o,1.02,540,840,1],[sn(2,1),1.05,540,900],[sn(2,1)+2.2,1.05,540,900],[sn(2,1)+3.4,1.15,560,780],[sn(2,2),1.2,560,780],[T.g-.02,1.25,560,790],
  [T.g,1.5,540,950,1],[sn(3,1),1.7,540,950],[L[4]-.2,1.75,540,950],[L[4]+1,1.6,540,955],[T.m-.02,1.8,540,955],
  [T.m,1.7,800,870,1],[sn(5,1),1.75,800,870],[sn(5,2)-.3,1.9,740,840],[T.q-.02,1.95,740,840],
  [T.q,1.1,540,790,1],[sn(6,1),1.25,540,820],[sn(6,1)+1.1,1.7,540,920],[T.d-.02,1.8,540,920],
  [T.d,1.15,560,960,1],[T.x-.02,1.15,480,760],[T.x,1.35,620,930,1],[T.y-.02,1.35,500,780],[T.y,1.15,540,860,1],[T.v-.02,1.3,540,850],
  [T.v,1.05,540,900,1],[sn(9,1)-.6,1.1,540,860],[T.bl+.6,1.9,690,650],[T.w-.02,2,690,640],
  [T.w,1.3,540,900,1],[T.hl,1.25,540,820],[T.hl+1.6,1.4,540,740],[sn(10,2)-.2,1.4,540,760],[sn(10,2)+1,1.4,540,830],[T.bk,1.35,540,850],[sn(11,1),1.55,540,930],[T.ag,1.55,540,930],[T.fd,1.35,540,860],[T.dg,1.7,550,850],[T.wt,1.8,550,840],[T.wt+2.4,1.35,540,860],[T.rs,1.2,540,880],[sn(13,1)-.4,1.2,540,900],[sn(13,1)+1,1.42,540,900],[T.z-.02,1.45,540,900],
  [T.z,2.3,480,700,1],[sn(14,0)+2.8,2.3,480,690],[sn(14,1),1.6,540,680],[sn(14,2)-.3,1.6,540,690],[sn(14,2)+1.4,1.7,330,760],[E,1.75,320,770],[E+7,1.75,320,770]];
 const j=(a=6)=>(R()-.5)*a,HD=-600,DN=()=>[0,1],one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 const col=(n,w,sp,k,cv=0,o=6)=>Array.from({length:n},(_,i)=>[i<cv?'h':k,i%3,(i/w|0)*sp,((i%w)-(w-1)/2)*o+j(1.5),R()*7]);
 PC=col(40,4,.034,'m',12,6);PK=Array.from({length:24},(_,i)=>['cm',i%3,(i/3|0)*.045,((i%3)-1)*11+j(1.5),R()*7]);
 // колонна в пустыне: верблюды с всадниками и лошади в поводу
 const des=(rows,sp,w=1)=>{const M=[];for(let r=0;r<rows;r++)for(let c=0;c<4;c++)M.push([c==0||c==3?'ch':r%6==5&&c==1?'cl':'cm',(r*2+c)%3,r*sp+(c%2)*sp*.3+R()*sp*.2,(c-1.5)*30*w+j(5),R()*7]);return M};
 PL1=des(15,.034);PS=des(13,.036);PT=[...des(7,.036),...Array.from({length:20},(_,i)=>[i%3==1?'ch':'cm',i%3,.29+i*.026+R()*.015,j(56),R()*7])];PE=Array.from({length:12},(_,i)=>['cl',i%3,(i/2|0)*.13,(i%2-.5)*34,R()*7]);
 // === стан: письмо, раздел войска
 T.kc=one('c',[[-9,540,905],[T.sp,540,905],[T.sp+1.8,350,905]],{s:'h',v:1,face:DN});T.mc=one('c',[[-9,640,930],[T.sp,640,930],[T.sp+1.8,745,905]],{s:'h',v:2,face:DN});
 T.ms=one('c',[[-9,1140,1010],[T.c+.2,1100,1010],[T.c+2.1,622,900],[T.c+3.6,622,900],[T.c+6,1140,1080]],{s:'h',v:0,face:t=>t<T.c+3.6?[-1,-.1]:[1,.2]});
 for(let i=0;i<140;i++){const c=i%14,r=i/14|0,x=540+(c-6.5)*36+j(5),y=985+r*25+j(5),J=R()*.6;one('c',[[-9,x,y],[T.sp+J,x,y],[T.sp+1.8+J,x+(c<7?-74:74),y]],{s:r==0||r==5?'h':'m',v:i%4,face:DN,fl:r==0&&(c==3||c==10)?FM[c%6]:0})}
 T.sh=[];for(let i=0;i<6;i++){const u=one('c',[[-9,452+i*35,948],[T.sp+2.6+i*.12,452+i*35,948],[T.sp+4.2+i*.12,(i%2?800:270)+(i>>1)*26,950]],{s:'m',v:i%4,face:DN});T.sh.push(u)}
 // === совет полководцев
 T.kg=one('g',[[-9,540,888]],{s:'m',v:1,face:DN});T.rg=one('g',[[-9,650,985],[sn(3,0)+.2,650,985],[sn(3,0)+1.3,596,950]],{s:'m',v:3,face:(t,x,y)=>[540-x,888-y]});T.dg0=one('g',[[-9,432,915]],{s:'m',v:2,face:()=>[1,0]});
 for(let i=0;i<13;i++){const a=.25+i*(2.65/12),x=540+Math.cos(a)*138,y=905+Math.sin(a)*88;if(Math.abs(x-625)<34&&y>950)continue;one('g',[[-9,x,y]],{s:'m',v:i%4,face:()=>[540-x,890-y]})}
 for(let i=0;i<34;i++){const x=120+R()*840,y=1085+R()*170;one('g',[[-9,x,y],[T.g+R()*3,x,y],[T.g+8+R()*8,x+j(120),y+j(40)]],{s:i%6==0?'h':'m',v:i%4,face:()=>[j(2),-1]})}
 // === Куракир: набирают воду
 for(let i=0;i<30;i++){const a=i/30*6.28,x=540+Math.cos(a)*136,y=655+Math.sin(a)*70;if(y<612)continue;one('q',[[-9,x+Math.cos(a)*90,y+90],[T.q+R()*1.5,x+Math.cos(a)*90,y+90],[T.q+2+R(),x,y],[T.d,x,y]],{s:'m',v:i%4,face:()=>[540-x,640-y]})}
 for(const wx of[330,760])for(let i=0;i<9;i++){const a=i/9*6.28+.2,x=wx+Math.cos(a)*50,y=850+Math.sin(a)*32;one('q',[[-9,x,y]],{s:'m',v:i%4,face:()=>[wx-x,850-y]})}
 T.kq=one('q',[[-9,585,950]],{s:'h',v:1,face:()=>[-1,0]});T.rq=one('q',[[-9,300,990],[sn(6,1)-.8,300,990],[sn(6,1)+.6,490,952]],{s:'m',v:3,face:()=>[1,0]});
 for(let i=0;i<66;i++){const c=i%11,r=i/11|0,x=540+(c-5)*62+j(8),y=1050+r*28+j(6);if(r<1&&c>3&&c<7)continue;one('q',[[-9,x,y]],{s:r%3==1?'h':'m',v:i%4,face:()=>[0,-1],fl:r==0&&c%4==1?FM[c%6]:0})}
 // === ночь 4-го дня: молитва рядами (лицом к югу)
 for(let r=0;r<7;r++)for(let c=0;c<15;c++)one('y',[[-9,540+(c-7)*40+j(3),820+r*42+j(2)]],{s:'m',v:(r+c*2)%4,face:DN});T.ky=one('y',[[-9,540,1120]],{s:'m',v:1,face:DN});
 // === холмы, дерево, источник
 T.rw=one('w',[[-9,480,1085],[T.w+1.6,486,985]],{s:'h',v:3,face:t=>t>sn(13,1)-.6?[1,0]:[0,-1]});T.kw=one('w',[[-9,600,1100],[T.w+1.9,596,985]],{s:'h',v:1,face:t=>t>sn(13,1)-.6?[-1,0]:[0,-1]});
 for(let i=0;i<10;i++){const s=i<5?-1:1,q=i%5,hx=s<0?392:690,x0=540+(i-4.5)*52,y0=1030,x1=hx+(q-2)*46,y1=722+Math.abs(q-2)*10,x2=200+(i*137%680),y2=770+(i*53%130),x3=180+(i*211%720),y3=760+(i*71%150),a=i/10*6.28;
  one('w',[[-9,x0,y0+90],[T.w+1.7,x0,y0],[T.w+2+q*.12,x0,y0],[T.hl+.6+q*.1,x1,y1],[sn(10,2)+.6,x1,y1],[sn(10,2)+2.2,x2,y2],[T.bk+.2,x3,y3],[T.bk+1.9,x0,y0-10],[T.ag,x0,y0-10],[T.ag+1.4,x3,y3],[T.fd-.1,x2,y2],[T.fd+1.4,STP[0]+Math.cos(a)*62,STP[1]+8+Math.sin(a)*38],[T.wt+.6,STP[0]+Math.cos(a)*62,STP[1]+8+Math.sin(a)*38],[T.wt+2,STP[0]+Math.cos(a)*118,STP[1]+8+Math.sin(a)*62]],{s:'m',v:i%4,face:(t,x,y)=>t>T.fd?[STP[0]-x,STP[1]-y]:t>T.bk+.2&&t<T.ag?[0,1]:[(x1-x)||0,-1]})}
 for(let i=0;i<84;i++){const c=i%14,r=i/14|0,x=540+(c-6.5)*56+j(10),y=1080+r*30+j(6),J=R()*1.2,go=r<3,a=(i*.618%1)*6.28,rr=1.25+(i%3)*.42;if(r==0&&c>4&&c<9)continue;
  one('w',[[-9,x,y+110],[T.w+2+J,x,y],[T.wt+1+J,x,y],...(go?[[T.wt+3.4+J,STP[0]+Math.cos(a)*118*rr,STP[1]+14+Math.sin(a)*62*rr+(Math.sin(a)>0?26:0)]]:[])],{s:i%5==0?'h':'m',v:i%4,face:(t,X,Y)=>go&&t>T.wt+2?[STP[0]-X,STP[1]-Y]:[0,-1],fl:r==1&&c%5==1?FM[c%6]:0})}
}
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
function dash(P,s,al,c='#ffb0a4',w=5){if(al<=0)return;const o=curve(P,Math.max(.03,s));A(al);g.lineCap='round';for(const[k,q]of[[w+4,'rgba(0,0,0,.5)'],[w,c]]){g.strokeStyle=q;g.lineWidth=k;g.setLineDash([13,13]);g.beginPath();o.forEach(p=>g.lineTo(p[0],p[1]));g.stroke()}g.setLineDash([]);g.lineCap='butt';A(1)}
function dark(a,c='#040a1e'){if(a<=0)return;A(a);ST(1,0,0,1,0,0);g.fillStyle=c;g.fillRect(-300,-300,W+800,2600);A(1)}
// колючее дерево, похожее на сидящего человека (ghost — как его описал Рафиг) и срубленный пень
function thorn(x,y,z,a){if(a<=0)return;A(a);ST(z,0,0,z,x,y);g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(9,2,36,9,0,0,7);g.fill();g.lineCap='round';for(const[w,c]of[[8,'#1d120a'],[5,'#6a4a2a']]){g.strokeStyle=c;g.lineWidth=w;for(const P of[[[0,1],[-2,-14],[2,-30],[0,-48]],[[-1,-12],[14,-18]],[[0,-10],[-13,-18]]]){g.beginPath();P.forEach(q=>g.lineTo(q[0],q[1]));g.stroke()}}
 // тело, колени и голова из колючих веток
 const B=[[0,-22,19,15],[13,-13,15,9],[-1,-37,13,10],[0,-55,9.5,9.5]];B.forEach(([X,Y,a1,b1],k)=>{for(const[d,c]of[[1.6,'#1c2410'],[0,'#4c5a28']]){g.fillStyle=c;g.beginPath();for(let i=0;i<=44;i++){const u=i/44*6.283,q=1+(i%2?.17:-.05)+.05*hs(i+k*50);g.lineTo(X+Math.cos(u)*(a1*q+d),Y+Math.sin(u)*(b1*q+d))}g.fill()}
  for(let i=0;i<34;i++){const u=hs(i*3+k*90)*6.283,q=Math.sqrt(hs(i*7+k*33))*.85,X1=X+Math.cos(u)*a1*q,Y1=Y+Math.sin(u)*b1*q,v=u+hs(i)*1.4;g.strokeStyle=Y1<Y?'#93a052':'#2d3818';g.lineWidth=1.1;g.beginPath();g.moveTo(X1,Y1);g.lineTo(X1+Math.cos(v)*4.6,Y1+Math.sin(v)*4.6);g.stroke()}});g.lineCap='butt';ST(1,0,0,1,0,0);A(1)}
function stump(x,y,a){if(a<=0)return;A(a);ST(1,0,0,1,x,y);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(7,3,20,7,0,0,7);g.fill();g.fillStyle='#4a2f18';g.fillRect(-9,-15,18,16);g.beginPath();g.ellipse(0,1,9,4,0,0,7);g.fill();g.fillStyle='#c79a5e';g.beginPath();g.ellipse(0,-15,9,4.4,0,0,7);g.fill();g.strokeStyle='#8a5f30';g.lineWidth=1;g.beginPath();g.ellipse(0,-15,5,2.3,0,0,7);g.stroke();for(const s of[-1,1]){g.strokeStyle='#4a2f18';g.lineWidth=4;g.beginPath();g.moveTo(s*7,-1);g.lineTo(s*19,6);g.stroke()}ST(1,0,0,1,0,0);A(1)}
function pool(t){const w=t-T.wt;if(t>T.dg-.2){const d=ss(T.dg,T.wt,t);A(d);ST(1,0,0,1,STP[0],STP[1]+8);g.fillStyle='#5b3d22';g.beginPath();g.ellipse(0,0,34*d,17*d,0,0,7);g.fill();g.fillStyle='#2c1b0e';g.beginPath();g.ellipse(0,2,26*d,12*d,0,0,7);g.fill()}
 if(w>0){const r=20+78*ss(0,3.4,w);for(const[k,c]of[[1.34,'rgba(70,96,44,.55)'],[1.12,'#5a4226'],[1,'#12506f'],[.72,'#0d3d5c']]){g.fillStyle=c;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=r*k*(1+.07*Math.sin(a*3+1)+.05*Math.sin(a*5));g.lineTo(Math.cos(a)*q,Math.sin(a)*q*.5)}g.fill()}g.strokeStyle='rgba(170,225,240,.5)';g.lineWidth=1.6;for(let i=0;i<3;i++){const q=((w*.35+i/3)%1);A((1-q)*.8);g.beginPath();g.ellipse(0,0,r*.85*q,r*.42*q,0,0,7);g.stroke()}
  A(1-ss(1.2,3,w));g.fillStyle='#9fd8ea';for(let i=0;i<26;i++){const q=(w*1.5+hs(i))%1,a=hs(i+9)*6.28;g.beginPath();g.arc(Math.cos(a)*q*30,Math.sin(a)*q*12-46*q*(1-q)*2.4,2.6,0,7);g.fill()}}ST(1,0,0,1,0,0);A(1)}
function under(t){const L=T.L,k=scn(t),GD='#c8ffe9';A(1);ST(1,0,0,1,0,0);g.drawImage(IMG[{a:'sham',o:'sham',m:'sham',z:'sham',c:'camp',g:'camp',q:'quq',d:'kum',x:'kum',y:'kum',v:'kum',w:'tobe'}[k]],0,0,1080,1920);
 if(k=='a'){const q=sn(0,1)-.2;[A1,A2,A3,A4].forEach((P,i)=>{dash(P,ss(.2+i*.2,1.6+i*.2,t),1,GD,2.4);party(t,P,fr(-.5+i*.3,5.6+i*.2,t,.35,i==0?.985:1),PC.slice(0,24),win(t,-1,T.c+1),.4,t<5.6,'g')});halo(...AJN,36,'255,96,70',.7*win(t,q,T.c+1));for(const P of[R1]){dash(P,ss(q,q+1.4,t),win(t,q,T.c+1),'#ff9a80',2.6);party(t,P,fr(q,sn(0,2)+1.6,t,.2,.97),PC.slice(0,28).map(m=>[m[0]=='h'?'q':'p',m[1]%3,m[2],m[3],m[4]]),win(t,q,T.c+1),.4,t<sn(0,2)+1.6,'r')}}
 if(k=='o'){const s=sn(2,1),n=s+2.3;halo(...HIR,40,'90,255,200',.6);halo(...BUS,36,'90,255,200',.6);dash(SO,ss(T.o+.6,s+.8,t),mix(1,.45,ss(n,n+.5,t)),'#ffe7ad',4);dash(NO,ss(T.o+1,s+1,t),1,'#ff9a80',4);for(const q of[FIR,RAQ,HOM,DAM])halo(...q,34,'255,96,70',.8*win(t,n,T.g+1));if(t>sn(2,2))dash([[960,940],[760,860],[560,800],[400,800],[240,880]],ss(sn(2,2)+.3,sn(2,2)+2.2,t),.9,GD,4)}
 if(k=='m'){dash(W1,ss(T.m,T.m+1.6,t),1,GD,3);halo(...QUR,30,'90,190,255',.7);const e=sn(5,2)-.5;party(t,W1,fr(T.m,e,t,.12,1),PK,1,.5,t<e,'g');if(t>e){dash(MB,ss(e,e+1,t),1,'#ffe7ad',2.4);party(t,MB,fr(e+.2,T.q+.6,t,.06,.75),PC.slice(0,12),1,.44,1,'g')}}
 if(k=='q'){for(const[x,s]of[[250,1],[830,-1]])party(t,[[x+s*150,1010],[x,1006]],1,PE.slice(0,5).map((m,i)=>[m[0],m[1],i*.24,0,m[4]]),1,1.35,0)}
 if(k=='d')party(t,D1,fr(T.d-2.5,T.x+2.5,t,.3,1.08)*1,PL1,1,1.25,1,'g');
 if(k=='x')party(t,D2,mix(.38,.8,cl((t-T.x)/(T.y-T.x))),PS,1,1.3,1,'g');
 if(k=='y'){party(t,[[180,1330],[900,1330]],1,Array.from({length:9},(_,i)=>[i%3==2?'ch':'cm'.slice(0,1),i%3,i*.115,(i%2)*10,i]),1,1.3,0);party(t,[[900,690],[180,690]],1,Array.from({length:9},(_,i)=>[i%3==1?'ch':'c',i%3,i*.115,(i%2)*10,i]),1,1.3,0)}
 if(k=='v')party(t,D3,fr(T.v-2,T.bl,t,.5,.86),PT,1,1.25,t<T.bl,'g');
 if(k=='w'){pool(t);if(t>T.fd-.5){halo(STP[0],STP[1]-4,70,'255,231,173',.7*win(t,T.fd-.4,T.wt));stump(...STP,ss(T.fd-.4,T.fd+.2,t)*(1-ss(T.wt+.2,T.wt+1,t)))}
  const a=win(t,sn(10,2)+.4,T.bk+.1);if(a>0){halo(540,800,96,'255,231,173',.5*a);thorn(540,838,2.1,a*.92)}
  if(t>T.dg&&t<T.wt+.6)for(let i=0;i<10;i++){const a=i/10*6.28,s=Math.sin(t*7+i*1.7)*7,x=STP[0]+Math.cos(a)*46,y=STP[1]+6+Math.sin(a)*27;seg(g,x,y-12-s*.5,STP[0]+Math.cos(a)*(24+s*.4),y*.4+(STP[1]+8)*.6+s*.5,3,'#8a6238')}
  if(t>T.rs){const u=[[600,900],[720,1040],[900,1220],[1040,1420]];party(t,u,fr(T.rs,T.rs+3,t,.25,1.4),PE.slice(0,4),1,1.2,1,'g');party(t,[[-160,1300],[20,1110],[140,980],[262,880]],fr(T.rs+.6,sn(13,1)+2,t,.1,1),PE.map((m,i)=>[i%3==1?'ch':'cm',m[1],m[2]*.8,m[3],m[4]]),1,1.2,1,'g')}}
 if(k=='z'){const s=sn(14,2);dash(W2,1,1,GD,2);party(t,W3,fr(T.z,sn(14,0)+1.8,t,.3,1),PK.slice(0,12).map(m=>[m[0],m[1],m[2]*1.6,m[3],m[4]]),win(t,-1,s+.4),.42,t<sn(14,0)+1.8,'g');halo(...SRC,26,'90,190,255',.8);halo(...SUW,26,'90,255,200',.6);for(const q of[FIR,RAQ,[595,598]])halo(...q,32,'255,96,70',.75*win(t,sn(14,0)+2.4,T.E+9));if(t>s){dash(W4,ss(s,s+1.6,t),1,GD,3);party(t,W4,fr(s+.2,T.E+5,t,.1,.7),PK,1,.46,1,'g');halo(...BUS,34,'90,255,200',.7)}}
}
function fx(t){const k=scn(t);
 if(k=='d'||k=='x'||k=='v'){dust(t,18,k=='v'?200:240,k=='v'?620:560,1000,340,.13);const a=k=='d'?.05+.07*ss(T.d,T.x,t):.13;dark(a,'#ff8a1e');A(1);ST(1,0,0,1,0,0);const G=g.createRadialGradient(980,240,20,980,240,620);G.addColorStop(0,'rgba(255,214,120,.42)');G.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=G;g.fillRect(-100,-100,1300,1400)}
 if(k=='y')dark(.44);
 if(k=='w'){dark(.07*(1-ss(T.wt,T.wt+2,t)),'#ff8a1e');dust(t,12,STP[0]-60,STP[0]+60,STP[1],40,.3*win(t,T.dg,T.wt,.4))}
 if(k=='c')dust(t,14,200,880,1080,140,.14*win(t,T.sp,T.sp+2.6,.4));
 fade(t)}
// запас воды: пять капель, на сколько дней осталось
function water(x,y,n,al){if(al<=0)return;A(al);g.fillStyle='rgba(5,8,12,.88)';g.fillRect(x-172,y-46,344,92);txt('СУЎ ЗАПАСЫ',x-154,y+8,24);for(let i=0;i<5;i++){const X=x+8+i*34,f=cl(n-i),p=new Path2D(`M${X} ${y-26} C${X+6} ${y-10} ${X+13} ${y-2} ${X+13} ${y+9} A13 13 0 0 1 ${X-13} ${y+9} C${X-13} ${y-2} ${X-6} ${y-10} ${X} ${y-26}Z`);g.fillStyle='#22303a';g.fill(p);if(f>0){g.save();g.beginPath();g.rect(X-16,y+23-50*f,32,60);g.clip();g.fillStyle='#35a7dd';g.fill(p);g.restore()}g.strokeStyle=n<=0?'#ff5a4d':'#a8dcf2';g.lineWidth=2.4;g.stroke(p)}A(1)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);ST(1,0,0,1,0,0);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}

function scroll(x,y,a,s){if(a<=0)return;A(a);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-208,y-52,426,112);g.fillStyle='#e6cf9c';g.fillRect(x-212,y-58,424,112);g.fillStyle='#b98f55';g.fillRect(x-220,y-64,12,124);g.fillRect(x+208,y-64,12,124);g.direction='rtl';txt(s,x,y+16,46,'#3a2413','center','normal','Hafs');g.direction='ltr';A(1)}
function over(t){const L=T.L,E=TL.end,m=win,k=scn(t),M=(u,dy,s,c,a,b,sz=24)=>{if(a<=0)return;const q=pos(u,t);if(q[1]<0)return;const e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},X=(x,y,dy,s,c,a,b)=>M({k:[[0,x,y]],d:0},dy,s,c,a,b),G=(p,dx,dy,a,b,al)=>{if(al<=0)return;const e=at(...p);tag(e[0]+dx,e[1]+dy,a,b,al,...e)},LD=(P,s,dy,a,al,b,c=GRN)=>{if(al<=0)return;const p=along(P,Math.max(.02,Math.min(s,1)-.012)),e=at(p[0],p[1]-3);mark2(e[0],e[1],dy,a,c,al,b,22)},PL=(P,s,dx,dy,a,al,b)=>{if(al<=0)return;const p=along(P,cl(s-.04,.02,.98)),e=at(p[0],p[1]);tag(e[0]+dx,e[1]+dy,a,b,al,...e)},top=(a,b,x,y)=>tag(540,372,a,b,m(t,x,y)),low=(a,b,x,y)=>tag(620,1275,a,b,m(t,x,y)),K='ХАЛИД ИБН ЎӘЛИД (р.а.)',Rf='РАФИЪ ИБН УМАЙРА',Mu='МУСАННА ИБН ҲАРИСА';
 if(k=='a'){const e=T.c-.3,q=sn(0,1);top('ӘБИЎ БӘКИРДИҢ (р.а.) ТӨРТ ӘСКЕРИ',null,.3,2.6);PL(A3,1,250,-10,'ӘБИЎ УБАЙДА (р.а.)',m(t,2.9,e));PL(A1,.985,250,60,'ЯЗИД ИБН ӘБИЎ СУФЬЯН (р.а.)',m(t,4,e));PL(A2,1,260,40,'ШУРАҲБИЛ ИБН ҲАСАНА (р.а.)',m(t,4.8,e));PL(A4,1,200,130,'АМР ИБН АС (р.а.)',m(t,5.9,e));G(AJN,-60,-215,'АЖНАДАЙН','Рум әскери жыйналды',m(t,q+.2,e));low('ЖӘРДЕМ КЕРЕК',null,sn(0,2)+.1,e)}
 else if(k=='c'){const e=T.o-.3,s=T.sp;M(T.kc,t<s?-120:-130,K,GRN,m(t,T.c+.4,e));scroll(540,1150,m(t,T.c+2.3,s-.1),'سِرْ إِلَى الشَّامِ');tag(540,1258,'ӘБИЎ БӘКИРДИҢ (р.а.) ХАТЫ','Шамдағы пүткил әскерге сәркарда болыў буйрығы',m(t,T.c+2.5,s-.1));M(T.mc,-90,Mu,GRN,m(t,s+.6,e),'Иракта қалады');tag(285,1262,'ШАМҒА','9 000',m(t,s+2,e));tag(800,1262,'ИРАКТА','9 000',m(t,s+2,e));top('САҲАБАЛАР ЕКИГЕ БӨЛИНДИ',null,sn(1,2)+.1,e)}
 else if(k=='o'){const e=T.g-.3,s=sn(2,1),n=s+2.3;G(HIR,-90,100,'ҲИРА','Халид усы жерде',m(t,T.o+.3,e));G(BUS,80,-90,'ШАМ','Мусылманлар усы жерде',m(t,T.o+.5,e));G([600,1190],0,-110,'ҚУБЛА ЖОЛ','Жүдә узақ',m(t,s+.1,e));G(FIR,150,-110,'АРҚА ЖОЛ','Рум қорғанлары',m(t,n-.2,e));G([520,803],0,120,'ҮШИНШИ ЖОЛ БАР МА?',null,m(t,sn(2,2)+.9,e))}
 else if(k=='g'){const e=T.m-.3,b=sn(3,1),h=L[4]-.2;M(T.kg,-105,K,GRN,m(t,T.g+.3,e));M(T.rg,150,Rf,GRN,m(t,T.g+1.2,h),'Шөл жолын билетуғын жалғыз адам');top('«ЖАЛҒЫЗ ЖОЛАЎШЫ ДА ҚОРҚАДЫ»',null,b+.1,sn(3,2)-.1);top('БЕС КҮН БОЙЫ СУЎ ЖОҚ',null,sn(3,2)+.1,h);top('«БИЗ УСЫ ЖОЛ МЕНЕН ЖҮРЕМИЗ»','Халидтиң қарары',h+.9,sn(4,1)-.1);low('«АЛЛАҲТЫҢ ЖӘРДЕМИ НИЙЕТКЕ ҚАРАЙ КЕЛЕДИ»',null,sn(4,1)+.1,e)}
 else if(k=='m'){const e=T.q-.3,b=sn(5,2)-.5;LD(W1,fr(T.m,b,t,.12,1),-100,K,m(t,T.m+.3,e),'9 000 жаўынгер, түйе менен');G(HIR,-60,110,'ҲИРА',null,m(t,T.m+.4,b));G(AYN,-110,110,'АЙН АТ-ТАМР',null,m(t,T.m+.8,e));G(QUR,-70,120,'ҚУРАҚИР','Суў көзи, шөлдиң шети',m(t,sn(5,1)+.6,e));if(t>b+.4)LD(MB,fr(b+.2,T.q+.6,t,.06,.75),185,Mu,m(t,b+.6,e),'Ҳираға қайтты')}
 else if(k=='q'){const e=T.d-.3,b=sn(6,1);top('ҚУРАҚИР','Шөл алдындағы соңғы суў',T.q+.3,b-.2);water(540,1262,5*ss(T.q+.6,b-.4,t),m(t,T.q+.4,b));M(T.kq,-110,K,GRN,m(t,b+.2,e));M(T.rq,120,Rf,GRN,m(t,b+.6,e));top('«ӘСКЕР ӨТЕ АЛМАЙДЫ»','Рафиътиң ескертиўи',b+.9,sn(6,2)-.1);top('«БАСҚА ИЛАЖ ЖОҚ»','Халидтиң жуўабы',sn(6,2)+.5,e)}
 else if(k=='d'){const e=T.x-.3,s=fr(T.d-2.5,T.x+2.5,t,.3,1.08);LD(D1,s,-110,K,m(t,T.d+.4,T.d2+1.4));top('ИЮНЬ ЫССЫСЫ','Атларды жетеклеп жүрди',sn(7,1)+.1,sn(7,2)-.1);top('СУЎ ҮШ КҮНДЕ ТАЎСЫЛДЫ',null,sn(7,2)+.6,e);water(620,1262,5*(1-ss(T.d+.4,sn(7,2)+2,t)),m(t,T.d+.3,e+.4))}
 else if(k=='x'){const e=T.y-.3,s=mix(.38,.8,cl((t-T.x)/(T.y-T.x)));LD(D2,s,-110,K,m(t,T.x+.3,e));water(620,1262,0,m(t,T.x+.1,e+.3));top('ҲЕШ КИМ СӨЙЛЕСПЕДИ',null,T.x+.4,sn(8,1)-.1);top('АДАСЫЎ — ӨЛИМ',null,sn(8,1)+.1,e)}
 else if(k=='y'){const e=T.v-.3;M(T.ky,120,K,GRN,m(t,T.y+.3,e));top('«БИЗГЕ АЛЛАҲ ЖЕТЕРЛИ»','Түнги дуўа',T.y+.4,e)}
 else if(k=='v'){const e=T.w-.3,s=fr(T.v-2,T.bl,t,.5,.86);G([660,1165],190,-130,'АРТТА ҚАЛҒАНЛАР',null,m(t,T.v+1.6,sn(9,1)-.3));water(620,1268,0,m(t,T.v+.2,sn(9,1)-.2));LD(D3,s,-110,Rf,m(t,sn(9,1)-.2,e),t>T.bl?'Көзи көрмей қалды':'Жол баслаўшы');low('КӨЗ АЎЫРЫЎЫ','Қуяш нуры дәртин асқындырды',sn(9,2)+.1,e)}
 else if(k=='w'){const e=T.z-.3,q=sn(10,2),r=sn(13,1);M(T.rw,120,Rf,GRN,m(t,T.w+.5,T.hl+.4)||m(t,T.bk+.4,T.fd)||m(t,r-.2,e));M(T.kw,-105,K,GRN,m(t,T.w+1.4,T.hl+.4)||m(t,T.bk+1.2,T.dg)||m(t,r-.2,e));
  top('«ЕКИ ТӨБЕНИ ИЗЛЕҢ»',null,T.w+.5,T.hl-.1);G([540,650],0,-150,'ЕКИ ТӨБЕ ТАБЫЛДЫ',null,m(t,T.hl+1,q-.1));top('ТИКЕНЛИ АҒАШ','Отырған адамға уқсайды',q+.3,T.bk);top('АҒАШ ТАБЫЛМАДЫ',null,T.bk+.4,sn(11,1)-.1);top('«БИЗ АЛЛАҲТИКИМИЗ ҲӘМ ОҒАН ҚАЙТАМЫЗ»','«Бақара» сүреси, 156-аяттан',sn(11,1)+.4,T.ag-.1);top('«ЖӘНЕ ИЗЛЕҢ!»',null,T.ag+.1,T.fd-.2);G([STP[0],STP[1]-10],0,-150,'КЕСИЛГЕН АҒАШТЫҢ ТҮБИ',null,m(t,T.fd,T.dg-.1));top('«УСЫ ЖЕРДИ ҚАЗЫҢ»',null,T.dg-.3,T.wt-.1);top('«АЛЛАҲУ ӘКБАР!»','Жерден суў шықты',T.wt+.8,T.rs-.1);top('АРТТА ҚАЛҒАНЛАРҒА СУЎ АПАРДЫ',null,T.rs+.2,r-.3);top('«БИР-АҚ РЕТ КЕЛГЕНМЕН»',null,r+.5,sn(13,2)-.1);top('ОТЫЗ ЖЫЛ БУРЫН','Бала ўақтында, әкеси менен бирге',sn(13,2)+.1,e)}
 else{const e=E-.1,s=sn(14,2);G(SRC,90,110,'БУЛАҚ',null,m(t,T.z+.3,sn(14,1)));G(SUW,-120,60,'СУЎА','Шамның шети',m(t,T.z+.4,s));LD(W3,1,-100,K,m(t,T.z+.6,s));G(FIR,100,-90,'РУМ ҚОРҒАНЛАРЫ','Артта қалды',m(t,sn(14,0)+2.6,s));top('ҲЕШ КИМ КҮТПЕГЕН ЖОЛ',null,sn(14,1)+.2,s-.1);if(t>s+.3)LD(W4,fr(s+.2,E+5,t,.1,.7),-100,K,m(t,s+.4,e));G(DAM,-60,-110,'ДАМАСК',null,m(t,s+.5,e));G(BUS,60,110,'БУСРА','Мусылман әскерлери',m(t,s+.7,e))}
}
