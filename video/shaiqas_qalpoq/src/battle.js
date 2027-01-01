// «Қызыл бөрік» — рассказ о шапке Халида ибн аль-Валида (р.а.), Ярмук, 636. Хаким, Табарани (аль-Кабир 3804), Абу Яʼля (7183); цвет — А. И. Акрам по аль-Вакиди.
// Пророк ﷺ не изображается и не отмечается: в сцене умры только Мекка и Кааба, без людей.
const sn=(i,j)=>TL.lines[i].t+TL.lines[i].c[j][0];
const CFG={title:'ҚЫЗЫЛ БӨРІК',year:'636 ЖЫЛ',date:'',north:'up',northA:()=>null,scale:.52,glow:1,img:{yar:'terrain.jpg',pole:'pole.jpg',kamp:'kamp.jpg',mekke:'mekke.jpg',keng:'keng.jpg'},
 cam:t=>{const k=scn(t);CFG.date=k=='e'?'УМРА · МЕККЕ':k=='g'?'ҺИЖРИ 11–15':'ТАМЫЗ, ҺИЖРИ 15';
  const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const p=K[i],q2=K[Math.min(i+1,K.length-1)],s=p===q2||q2[4]?0:ss(p[0],q2[0],t),z=mix(p[1],q2[1],s),h=540/z;return[1,z,cl(mix(p[2],q2[2],s),h,1080-h),mix(p[3],q2[3],s)]},
 sides:[{name:'АЛЛАНЫҢ ҚЫЛЫШЫ',text:'ХАЛИД (р.а.)',col:'#22b08a',n:1,loss:()=>0},{name:'ОҚИҒА ОРНЫ',text:'ЯРМУК',col:'#e5b25d',n:1,loss:()=>0}],
 card:{date:'ЯРМУК, 636 ЖЫЛ  |  ҺИЖРИ 15 ЖЫЛ',sub:'РИУАЯТ БОЙЫНША БАЯНДАЛДЫ',arSize:62,arGap:96,ar:['وَمَا ٱلنَّصْرُ إِلَّا مِنْ عِندِ ٱللَّهِ'],
  tr:['«Жеңіс тек Алланың тарапынан ғана».'],ref:'«Әнфал» сүресі, 10-аяттан',src:'Дереккөз: Хаким, Табарани, Әбу Яғла; А. И. Акрам, «Алланың қылышы»'}};
const scn=t=>{let r='a';for(const[a,k]of T.sc||[])if(t>=a)r=k;return r},_du=drawUnits,UL={},MAP={a:'yar',b:'kamp',c:'pole',d:'kamp',e:'mekke',f:'kamp',g:'keng',h:'pole'};for(const k in MAP)UL[k]=[];
drawUnits=t=>{U.length=0;U.push(...UL[scn(t)]);_du(t)};
const FM=['#12a077','#1fb3b0','#7fae2c','#2f8f3f','#0e7f93','#5cc08a'],FE=['#b5101a','#8f1c0c','#c23a12'],J0=i=>hs(i)*.35,CAP=[560,905],EK=(lo,la)=>[(lo-29.5)*60,330+(38.6-la)*72],
 BT=[['БҰЗАХА',42.0,27.3,90,50],['ЙАМАМА',46.3,24.4,-70,-70],['УӘЛӘЖА',44.9,31.5,70,70],['АНБАР',43.7,33.4,60,-60],['ФИРАЗ',40.9,34.4,40,-70],['ДАМАСК',36.3,33.5,130,-30],['ӘЖНАДАЙН',34.95,31.65,-70,90],['ЯРМУК',35.95,32.7,-150,-40]].map(([n,a,b,x,y])=>[n,...EK(a,b),x,y]);
function setup(L,E){Object.assign(T,{E,b:L[1]-.3,c:L[2]-.3,c2:sn(2,1),d:L[3]-.3,e:L[4]-.3,f:L[5]-.3,g:L[6]-.3,h:L[7]-.3});T.sc=[...'bcdefgh'].map(k=>[T[k],k]);
 T.cam=[[0,1.1,560,850],[1.9,1.2,600,830],[T.b-.05,2.3,850,800],[T.b,1.5,620,870,1],[sn(1,1),1.6,640,880],[T.c-.05,1.3,600,880],[T.c,1.25,540,870,1],[T.c2-.2,1.5,550,880],[T.c2+1,2.7,560,890],[T.d-.05,2.9,560,890],
  [T.d,1.9,590,870,1],[T.e-.05,2.15,590,870],[T.e,1.05,540,840,1],[sn(4,0)+3,1.9,520,840],[sn(4,1),2.1,520,840],[T.f-.05,2.5,520,840],[T.f,2.2,590,880,1],[T.f+2.2,3.2,590,905],[T.g-.05,3.4,590,905],[T.g,1.1,570,870,1],[T.h-.05,1.04,560,880],[T.h,1.3,540,870,1],[E,1.1,540,880],[E+7,1.08,540,880]];
 const j=(a=6)=>(R()-.5)*a,st=(x,y)=>[[-9,x,y]],one=(s,k,o)=>{const u={s:'m',v:1,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],k,...o};UL[s].push(u);return u};
 // a: два строя на равнине, Халид (р.а.) при коннице
 for(const[s,X,dx,f]of[['p',430,-22,[1,0]],['m',660,24,[-1,0]]])for(let i=0;i<(s=='p'?168:112);i++){const c=i/28|0,r=i%28;one('a',st(X+c*dx+j(4),350+r*33+j(4)),{s:s=='p'&&c>4?'q':s,v:i%(s=='p'?3:4),face:()=>f,fl:c==1&&r%5==2?(s=='p'?FE[r%3]:FM[r%6]):0})}
 for(let i=0;i<24;i++)one('a',st(890+(i%4)*26+j(4),730+(i/4|0)*30+j(4)),{s:'h',v:i%4,face:()=>[-1,0],fl:i==9||i==18?FM[i%6]:0});
 T.ak=one('a',[[-9,845,800],[2.4,845,800],[3.3,826,800],[4.3,826,800],[5.2,846,806],[6.2,846,806],[7,830,796]],{v:1,face:t=>[t%3<1.5?-1:1,0]});
 // b: приказ искать — воины расходятся
 const b1=sn(1,1)+.9;T.bk=one('b',st(600,880),{v:1,face:t=>t<b1?[-1,0]:[-1,.1]});for(let i=0;i<44;i++){const a=hs(i)*6.28,x0=540-(i%4)*30+j(8),y0=790+(i/4|0)*20+j(6);one('b',[[-9,x0,y0],[b1+J0(i),x0,y0],[b1+3.2+J0(i),x0-60-hs(i+7)*260+Math.cos(a)*50,y0+(y0-880)*1.6+Math.sin(a)*50]],{v:i%4,face:()=>[1,0]})}
 // c: поиск по полю, находка
 for(let i=0;i<46;i++){let x=150+hs(i+20)*780,y=430+hs(i+70)*880;if(Math.hypot(x-560,y-905)<200)x+=260;const a=hs(i)*6.28,b=hs(i+5)*6.28,q=T.c2+.5+J0(i)*2,d=Math.hypot(x-560,y-905),r=100+(i%4)*24,A1=i/46*6.28,near=d<330;
  one('c',[[-9,x-Math.cos(a)*60,y-Math.sin(a)*60],[T.c+J0(i),x-Math.cos(a)*40,y-Math.sin(a)*40],[T.c+1.4+J0(i),x,y],[q,x+Math.cos(b)*45,y+Math.sin(b)*45],...(near?[[q+1.7,560+Math.cos(A1)*r,905+Math.sin(A1)*r*.8]]:[])],{v:i%4,face:(t,X,Y)=>[560-X,905-Y]})}
 // d, f: Халид (р.а.) среди воинов
 for(const s of'df'){T[s+'k']=one(s,st(590,880),{v:1,face:()=>[0,1]});for(let i=0;i<40;i++){const a=i/40*6.28*2+.1,r=(i<20?112:152)+j(8);if(Math.abs(Math.cos(a))<.28&&Math.sin(a)>0)continue;one(s,st(590+Math.cos(a)*r,885+Math.sin(a)*r*.78),{v:i%4,face:()=>[-Math.cos(a),-Math.sin(a)]})}}
 // h: строй и Халид (р.а.) впереди
 for(let i=0;i<150;i++){const r=i/15|0,c=i%15;one('h',[[-9,540+(c-7)*38+j(5),960+r*38+j(5)],[T.h,540+(c-7)*38+j(5),960+r*38],[E,540+(c-7)*38+j(5),925+r*38]],{s:r<4?'h':'m',v:i%4,fl:r%3==1&&c%4==1?FM[(r+c)%6]:0})}
 T.hk=one('h',[[-9,540,860],[T.h,540,860],[E,540,825]],{v:1});
}
// шапка: старая, красная, с заплатой
function cap(x,y,z,al=1){if(al<=0)return;A(al);ST(z,0,0,z,x,y);el(g,2,5,13,4,'rgba(8,5,2,.5)');g.fillStyle=lg(g,-11,11,'#e0392f','#b01c1c','#5e0c10');g.beginPath();g.moveTo(-10.5,1);g.bezierCurveTo(-11,-10,-5,-16,1,-16.5);g.bezierCurveTo(7,-16,11,-9,10.5,1);g.closePath();g.fill();
 g.strokeStyle='rgba(60,6,8,.6)';g.lineWidth=.7;for(const q of[-5,0,5]){g.beginPath();g.moveTo(q*1.3,0);g.quadraticCurveTo(q*1.2,-10,.6,-16);g.stroke()}
 poly(g,[[3,-9],[7.6,-8.4],[7.4,-4],[2.8,-4.6]],'#8d2a1e');g.strokeStyle='#e9c48a';g.lineWidth=.45;g.setLineDash([1,.8]);g.strokeRect(3,-8.8,4.4,4.4);g.setLineDash([]);
 g.fillStyle=lg(g,-12,12,'#a8642f','#7c431d','#3c1d0c');g.beginPath();g.moveTo(-11.6,-1.5);g.quadraticCurveTo(0,2.2,11.6,-1.5);g.lineTo(11.4,3.6);g.quadraticCurveTo(0,7.4,-11.4,3.6);g.closePath();g.fill();for(let i=-5;i<=5;i++)seg(g,i*2,1.2-Math.abs(i)*.3,i*2+.5,3.6-Math.abs(i)*.3,.5,'rgba(255,220,170,.35)');ST(1,0,0,1,0,0);A(1)}
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
function dark(a,c='#040a1e'){if(a<=0)return;A(a);ST(1,0,0,1,0,0);g.fillStyle=c;g.fillRect(-300,-300,W+800,2600);A(1)}
function fade(t){for(const[s]of T.sc){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);ST(1,0,0,1,0,0);g.fillStyle='#050508';g.fillRect(-300,-300,W+800,2600);A(1)}}}
function sword(x,y,z,a,al=1){if(al<=0)return;A(al);ST(z*Math.cos(a),z*Math.sin(a),-z*Math.sin(a),z*Math.cos(a),x,y);seg(g,-14,1.5,36,1.5,5,'rgba(10,6,3,.45)');poly(g,[[0,-2.4],[30,-2],[38,0],[30,2],[0,2.4]],'#e6ecee');seg(g,1,0,32,0,.9,'#8f9a9e');seg(g,0,-6,0,6,2.6,'#d2a03c');seg(g,-11,0,-1,0,3.4,'#5b2a16');el(g,-12,0,2.4,2.4,'#d2a03c');ST(1,0,0,1,0,0);A(1)}
function kaaba(){const x=520,y=850,w=27,h=46;g.fillStyle='rgba(10,6,2,.5)';g.beginPath();g.moveTo(x+w,y+16);g.lineTo(x+w+34,y+30);g.lineTo(x+w+20,y+34);g.lineTo(x-w+16,y+34);g.lineTo(x-w,y+17);g.fill();
 g.fillStyle='#b89a6c';g.fillRect(x-w-3,y+13,2*w+6,6);let G=g.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,'#3a3431');G.addColorStop(1,'#151211');g.fillStyle=G;g.fillRect(x-w,y+15-h,2*w,h);g.fillStyle='#57504a';g.beginPath();g.moveTo(x-w,y+15-h);g.lineTo(x-w+7,y+4-h);g.lineTo(x+w-7,y+4-h);g.lineTo(x+w,y+15-h);g.fill();
 g.fillStyle='#7a6040';g.fillRect(x+6,y-10,10,17);g.fillStyle='#4a3923';g.fillRect(x+8,y-8,6,15);g.strokeStyle='rgba(255,235,200,.16)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-w+i*9,y+15-h);g.lineTo(x-w+i*9,y+15);g.stroke()}}
function under(t){const k=scn(t);A(1);ST(1,0,0,1,0,0);g.drawImage(IMG[MAP[k]],0,0,1080,1920);
 if(k=='c'){halo(...CAP,95,'255,214,120',.75*ss(T.c2,T.c2+.8,t));}
 if(k=='e'){const q=ss(T.e+.4,T.e+2.6,t);halo(520,850,260,'255,226,150',.5*q);kaaba()}
 if(k=='d'||k=='f')halo(590,890,90,'255,226,150',.3);
 if(k=='g')for(const[i,[n,x,y]]of BT.entries()){const q=ss(T.g+.3+i*.18,T.g+.7+i*.18,t);halo(x,y,48,'70,255,190',.9*q);if(q>0){sword(x-9,y+9,.55,-.8,q);sword(x+9,y+9,.55,-2.34,q)}}
 if(k=='h')halo(540,840,330,'255,226,150',.3*ss(T.h,T.h+1.2,t))}
function fx(t){const k=scn(t);ST(1,0,0,1,0,0);
 if(k=='a')dust(t,20,250,850,870,800,.1);if(k=='b')dust(t,22,200,560,900,520,.2*win(t,sn(1,1)+.9,T.c+1));
 if(k=='c'){const q=ss(T.c2-.1,T.c2+.4,t);cap(CAP[0],CAP[1],1.35,q);if(q>0)sparks(t,3,i=>[CAP[0]-22+hs(i)*44,CAP[1]-26+hs(i+3)*30])}
 if(k=='d')cap(590,920,1.2);
 if(k=='f'){const q=ss(T.f+1.2,T.f+3.4,t);halo(590,918,46+26*q,'255,232,170',.35+.5*q);cap(590,925,1.5);for(let i=0;i<14;i++){const p=(t*.45+hs(i))%1;A(Math.sin(p*3.14)*.85*ss(T.f+.5,T.f+1.5,t));g.fillStyle='#fff3c4';const a=hs(i+9)*6.28,r=(1-p)*58;el(g,590+Math.cos(a)*r,914+Math.sin(a)*r*.7,1.3,1.3,'#fff3c4')}A(1)}
 if(k=='h'){const p=pos(T.hk,t);cap(p[0],p[1]-9,.44);dust(t,24,260,820,1120,420,.13)}
 fade(t)}
function over(t){const k=scn(t),E=TL.end,m=win,K='ХАЛИД ИБН УӘЛИД (р.а.)',M=(u,dy,s,c,a,b,sz=24)=>{if(a<=0)return;const q=pos(u,t),e=at(q[0],q[1]);mark2(e[0],e[1],dy,s,c,a,b,sz)},G=(p,dx,dy,a,b,al)=>{if(al<=0)return;const e=at(...p);tag(e[0]+dx,e[1]+dy,a,b,al,...e)},top=(a,b,x,y)=>tag(540,372,a,b,m(t,x,y));
 if(k=='a'){const e=T.b-.2;top('ЯРМУК ШАЙҚАСЫ','Мұсылмандар мен Рум әскері',.3,e);M(T.ak,140,K,GRN,m(t,1.2,e))}
 else if(k=='b'){const b=sn(1,1),e=T.c-.2;M(T.bk,-120,K,GRN,m(t,T.b+.2,e));top('БӨРКІ ЖОҒАЛДЫ',null,T.b+.3,b-.1);top('«ОНЫ ІЗДЕҢДЕР!»','Халидтің бұйрығы',b+.1,e)}
 else if(k=='c'){const e=T.d-.2;top('ІЗДЕУ',null,T.c+.2,T.c2-.3);top('БӨРІК ТАБЫЛДЫ',null,T.c2-.05,e);G([CAP[0]+12,CAP[1]-10],180,-150,'ЕСКІ БӨРІК',null,m(t,T.c2+.9,e))}
 else if(k=='d'){const e=T.e-.2;top('«ОНЫҢ НЕСІ ҚЫМБАТ?»',null,T.d+.3,e);M(T.dk,-170,K,GRN,m(t,T.d+.2,e))}
 else if(k=='e'){const e=T.f-.2;G([520,815],0,-190,'ҚАҒБА',null,m(t,T.e+1,e));top('МЕККЕ','Умра кезі',T.e+.3,e)}
 else if(k=='f'){const e=T.g-.2;top('БӨРІККЕ САЛЫП ҚОЙДЫ',null,T.f+1.4,e);M(T.fk,-175,K,GRN,m(t,T.f+.2,e))}
 else if(k=='g'){const e=T.h-.2;top('ХАЛИДТІҢ ШАЙҚАСТАРЫ','Ярмукқа дейінгі жолы',T.g+.2,e);for(const[i,[n,x,y,a,b]]of BT.entries())G([x,y],a,b,n,null,m(t,T.g+.4+i*.18,e))}
 else{const b=sn(7,1);M(T.hk,-95,K,GRN,m(t,T.h+.3,E-.2));top('АЛЛАНЫҢ КӨМЕГІ',null,T.h+.3,b-.1);top('ЖЕҢІС — ТЕК АЛЛАДАН',null,b+.1,E-.1)}
}
