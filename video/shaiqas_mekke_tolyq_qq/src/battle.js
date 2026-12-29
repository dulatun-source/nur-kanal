// Взятие Мекки, 8 г. х., полная версия одним файлом (Акрам, гл. 7 и карта 5; Бухари 4274, 4280, 4287; Муслим 1780; Ибн Хишам). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={ui:['АРҚА','УРЫС КАРТАСЫ','САНЛАР ШАМА МЕНЕН АЛЫНҒАН · ШӘРТЛИ КӨРСЕТИЛГЕН','БАСҚЫШ'],title:'МЕККЕ ФАТҲЫ',year:'630-ЖЫЛ',date:'ҲИЖРИЙ 8-ЖЫЛ',north:'up',scale:.5,glow:1,img:{hij:'../../shaiqas_handaq_tolyq/src/region.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg',nah:'nahla.jpg'},
 cam:t=>{const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],s=a===b||b[4]?0:ss(a[0],b[0],t);return[1,mix(a[1],b[1],s),mix(a[2],b[2],s),mix(a[3],b[3],s)]},
 sides:[{name:t=>t<T.c1?'ҚУРАЙШ ҲӘМ БАНУ БӘКИР':t>T.L[10]+2&&t<T.L[12]-.2?'ИКРИМА ҲӘМ САФЎАН ТОПАРЫ':'ҚУРАЙШ',text:'САНЫ БЕЛГИСИЗ',n:0,loss:()=>0},{name:'МУСЫЛМАНЛАР',n:10000,loss:t=>2*ss(T.hit+2,T.hit+4,t)}],
 card:{date:'630-ЖЫЛ  |  ҲИЖРИЙ 8-ЖЫЛ',sub:'ЖЕҢИС ҲӘМ КЕШИРИМ КҮНИ',arSize:58,arGap:84,ar:['إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ','وَرَأَيْتَ ٱلنَّاسَ يَدْخُلُونَ فِى دِينِ ٱللَّهِ أَفْوَاجًا'],
  tr:['«Аллаҳтың жәрдеми ҳәм жеңис келип,','адамлардың Аллаҳтың динине топ-топ болып','кирип атырғанын көргениңде…»'],ref:'«Наср» сүреси, 1–2-аятлар',src:'Дәрек: Бухарий, Муслим, Ибн Ҳишам; А. И. Акрам, «Аллаҳтың қылышы»'}};
const P={a:[[225,385],[300,455],[390,620],[455,745]],h:[[1500,330],[1080,520],[900,610],[760,700],[655,775]],z:[[190,1900],[250,1440],[290,1270],[380,1080],[445,955]],l:[[720,1900],[690,1440],[660,1270],[600,1090],[560,950]]};
const HJ={up:[[655,1240],[600,1080],[540,900],[520,760],[560,620],[600,540]],dn:[[602,520],[560,620],[520,760],[525,930],[570,1080],[622,1185]],ab:[[655,1240],[610,1110],[552,1000],[530,940]],j1:[[900,560],[760,650],[620,720],[528,770]],j2:[[930,900],[800,870],[650,850],[530,860]]};
const NH=[[40,1265],[230,1235],[430,1180],[575,1070],[592,900],[572,700],[600,530],[690,430],[800,398]],UZ=[888,392];
const MDP=[[0,520,1600],[2.3,470,1262],[3.1,470,1262],[4.2,556,1290],[7.1,556,1290],[7.8,690,1292],[8.35,690,1292],[8.9,738,1196],[9.3,738,1196],[9.8,628,1150],[11,628,1150],[13.6,520,1610]];
let ARM,JN,RID;
function at0(p,d){let i=0,s=0;for(;;){const[a,b]=p[i],[c,e]=p[i+1],l=Math.hypot(c-a,e-b);if(d<=s+l||i==p.length-2){const q=(d-s)/l;return[mix(a,c,q),mix(b,e,q),(c-a)/l,(e-b)/l]}s+=l;i++}}
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
// движение колонны по дороге: st=[[t, где голова]..], back — отставание, o — вбок
function road(p,st,back,o){const k=[];st.forEach(([t,d],i)=>{const n=i?Math.max(1,Math.ceil((d-st[i-1][1])/38)):1;for(let j=1;j<=n;j++){const q=j/n,D=(i?mix(st[i-1][1],d,q):d)-back,[x,y,u,v]=at0(p,D);k.push([i?mix(st[i-1][0],t,q):t,x-v*o,y+u*o,1])}});return k}
const C0=[520,850],ring=(a,r)=>[C0[0]+Math.cos(a)*r*1.28,C0[1]+6+Math.sin(a)*r];
const HOME=[[330,700],[372,730],[300,770],[350,790],[290,840],[345,860],[300,910],[340,935],[560,690],[600,715],[640,735],[680,790],[720,830],[700,880],[745,870],[660,920],[640,960],[590,980],[480,985],[440,960]];
const field=t=>t<T.c1||t>=T.c5&&t<T.c14||t>=T.c15,_du=drawUnits;drawUnits=t=>{if(field(t))_du(t)};
function setup(L,E){Object.assign(T,{c1:L[1]-.25,c2:L[2]-.25,c3:L[3]-.25,c5:L[5]-.25,c14:L[14]-.25,c15:L[14]+6.15,
 raid:L[0]+6.3,rh:L[0]+8.3,mar:L[5]-1.6,fire:L[5]+1.6,su:L[5]+3.7,meet:L[6]+2.2,su1:L[6]+3,su2:L[6]+5.3,dawn:L[6]+5.7,su3:L[7]+8.4,su4:L[7]+11.8,out:L[8]-.1,go:L[8]+1.3,A8:L[8]+9.6,ent:L[10]+.1,shot:L[10]+8.9,ch:L[11]+.1,hit:L[11]+1.3,run:L[11]+8.1,entH:L[11]+10.4,idol:L[12]+5,idol2:L[12]+8.2,uz:L[14]+4.9});
 T.cam=[[0,1,540,828],[L[0]+5.6,1,540,828],[L[0]+7.4,1.6,420,1080],[T.c1-.02,1.6,420,1080],[T.c1,1.15,560,860,1],[T.c2-.02,1.2,570,850],[T.c2,1.5,560,1180,1],[T.c3-.02,1.5,560,1180],[T.c3,1.9,590,650,1],[L[4]-.4,1.9,590,650],[L[4]+1.1,1.15,560,860],[T.c5-.02,1.15,560,860],
  [T.c5,1.7,335,520,1],[L[7]+.6,1.7,335,520],[L[7]+2.2,1.7,430,790],[L[7]+14,1.7,430,790],[L[8]+1,1,540,828],[L[10]+1.8,1,540,828],[L[10]+3.2,1.75,768,672],[L[11]+13.2,1.75,768,672],[L[12]+.9,1.75,520,850],[T.c14-.02,1.75,520,850],
  [T.c14,1,540,828,1],[L[14]+1.6,1,540,828],[L[14]+3.8,1.65,752,480],[T.c15-.02,1.65,752,480],[T.c15,1.35,520,850,1],[E,1.7,520,850]];
 const j=(a=6)=>(R()-.5)*a,col=(n,w,cv)=>{const o=[];for(let i=0;i<n;i++)o.push([i%w==0&&(i/w|0)%2==0?'h':'m',i%3,(i/w|0)*.0165+R()*.003,((i%w)-(w-1)/2)*8.5+(R()-.5)*3,R()*7]);for(let i=0;i<cv;i++)o.push(['cl',i%3,(n/w)*.0165+.008+(i/2|0)*.017,(i%2?1:-1)*12,R()*7]);return o};
 ARM=col(102,6,8);JN=[0,1].map(()=>col(24,3,0).map(m=>[m[0],m[1],m[2]*1.6,m[3],m[4]]));RID=[];for(let i=0;i<30;i++)RID.push(['h',i==1?1:i%4,(i/3|0)*.02+R()*.003,((i%3)-1)*15+j(4),R()*7]);
 const spec={a:{n:104,w:8,h:0,st:[[T.go+.4,40],[T.A8-1,215],[T.ent,215],[T.ent+2.4,330]],arc:[-2.55,-1.35]},h:{n:74,w:6,h:26,st:[[T.go+.4,400],[T.A8,640],[T.ch,640],[T.hit,734],[T.run,752],[T.entH,752],[T.entH+2,820],[L[12]+.6,930]],arc:[-1.15,.1]},
  z:{n:92,w:7,h:0,st:[[T.go+.2,410],[T.A8-.6,820],[T.ent,820],[T.ent+2.4,1010]],arc:[1.95,3.1]},l:{n:92,w:7,h:0,st:[[T.go+.2,410],[T.A8-.3,800],[T.ent,800],[T.ent+2.4,980]],arc:[.75,1.9]}};
 const camp=()=>{for(;;){const x=60+R()*335,y=300+R()*165;if(((x-225)/172)**2+((y-385)/84)**2<1&&y>296)return[x,y]}};
 for(const c in spec){const s=spec[c],W0=s.w;for(let i=0;i<s.n+s.h;i++){const cav=i<s.h,w=cav?5:W0,r=cav?i/5|0:((i-s.h)/w|0),q=(cav?i:i-s.h)%w,back=(cav?r*19:(s.h?112:0)+r*12.5)+j(4),o=(q-(w-1)/2)*(cav?17:11.5)+j(4),kh=c=='h'&&i==2,[X,Y]=kh?[150,425]:camp(),J=R();
   const k=[[-9,X-60+j(30),Y-330],[T.mar+J*.9,X-60,Y-330],[T.mar+3+J*.9,X,Y]];
   if(c=='a')k.push([T.out+.6+J*.5,X,Y],...road(P.a,s.st,back*.72-20,o));
   else k.push([T.out+J*.4,X,Y],[T.out+1.2+J*.3,X-30,Y-330],[T.go-.02,X,150],...road(P[c],s.st.map(([t,d],n)=>[t+(n&&n<3?J*.25:0),d]),back,o));
   const e=k[k.length-1];if(e[0]<L[12]+.7)k.push([L[12]+.7,e[1],e[2]]);
   if(cav?i<10:(i-s.h)<44){const m=cav?i:(i-s.h),a=mix(s.arc[0],s.arc[1],(m%15)/14)+j(.05),rr=92+(m/15|0)*9+j(3),[rx,ry]=ring(a,rr);k.push([L[12]+2.2+J*.8,rx,ry])}
   k.push([E+7,...k[k.length-1].slice(1)]);
   const u={s:cav?'h':'m',v:kh?1:R()<.1?3:R()*3|0,k,d:0,die:1e9,ph:R()*7,face:(t,a,b)=>t>L[12]?[C0[0]-a,C0[1]-b]:t<T.go?[R0(i),1]:c=='h'?[-1,.6]:c=='a'?[.6,1]:[.2,-1],fr:t=>c=='h'&&back<60&&t>T.hit&&t<T.run+.4,fl:(cav?i==7:(i-s.h)%17==4)?{a:'#12a077',h:'#1fb3b0',z:'#7fae2c',l:'#2f9e5a'}[c]:0};
   if(c=='h'&&!cav&&(i==s.h+1||i==s.h+4))u.die=T.hit+2+J*2;if(kh)T.kh=u;if(i==(s.h?2:3))T[c]=u;U.push(u)}}
 // обход Каабы по дуге
 const arc=(p,q,t0,t1)=>{let d=(q-p)%6.283;if(d>3.1416)d-=6.283;if(d<-3.1416)d+=6.283;return[0,1,2,3,4,5].map(i=>[mix(t0,t1,i/5),...ring(p+d*i/5,mix(84,68,i/5))])};
 // жители города
 for(let i=0;i<46;i++){const h=HOME[i%20],ah=Math.atan2(h[1]+12-C0[1]-6,(h[0]-C0[0])/1.28),a=ah+(R()-.5)*1.3,[x,y]=ring(a,58+R()*50),J=R(),hx=h[0]+j(16),hy=h[1]+12,a2=mix(.5,2.65,R()),[x2,y2]=ring(a2,40+R()*27),b=L[12]+8.4,m=L[13]+7;
  U.push({s:'p',v:R()*4|0,k:[[-9,x,y],[T.su4+.1+J*.6,x,y],[T.su4+1.6+J*1,hx,hy],[T.su4+1.62+J*1,hx,1700],[b+J*.9,hx,1700],[b+.02+J*.9,hx,hy],[b+1+J*.6,hx,hy],...arc(ah,a2,b+1.5+J*.6,b+2.5+J*.9),[b+2.8+J*.9,x2,y2],[m+J*2,x2,y2],[m+.02+J*2,x2,1700]],d:0,die:1e9,ph:R()*7,face:(t,x,y)=>t>L[12]?[C0[0]-x,C0[1]-y]:[R0(i+90),1]});
  U.push({s:'m',v:R()*3|0,k:[[-9,x2,1700],[m+J*2,x2,1700],[m+.02+J*2,x2,y2]],d:0,die:1e9,ph:R()*7,face:(t,x,y)=>[C0[0]-x,C0[1]-y]})}
 // ночной набег бану бакр на хузаа (юго-запад)
 const zr=[...P.z].reverse();for(let i=0;i<26;i++){const J=R(),o=(i%4-1.5)*15+j(5),k=road(zr,[[T.raid,96],[T.rh-.1,240]],(i/4|0)*13,o),e=k[k.length-1];U.push({s:'p',v:i%4,k:[[-9,k[0][1],k[0][2]],...k,[T.rh+1.5,e[1]-6,e[2]+26],[T.c1,e[1]-6,e[2]+26],[T.c1+.02,300,1700]],d:J*.15,die:1e9,ph:R()*7,face:()=>[-.2,1],fr:t=>i<9&&t>T.rh-.1&&t<T.rh+3.2,fl:i==5?'#8f5a12':0})}
 for(let i=0;i<18;i++){const x=308+(i%6-2.5)*16+j(6),y=1226+(i/6|0)*19+j(6);U.push({s:'m',v:i%3,k:[[-9,x,y],[T.rh+2.6,x,y],[T.rh+4.6,x-10,y+80],[T.c1,x-14,y+90],[T.c1+.02,x,1700]],d:0,die:i<10?T.rh+.2+R()*2.2:1e9,ph:R()*7,face:()=>[.2,-1],fr:t=>i<10&&t>T.rh-.1})}
 // отряд у Хандамы
 for(let i=0;i<54;i++){const cav=i<2,r=cav?5.6:(i-2)/9|0,q=cav?i*4+2:(i-2)%9,D=758+r*14+j(5),o=(q-4)*11.5+j(5),[x0,y0,u,v]=at0(P.h,D),x=x0-v*o,y=y0+u*o,J=R(),h=HOME[8+i%8];
  const un={s:cav?'q':'p',v:cav?i*2:R()*4|0,k:[[-9,x,1700],[L[10]+1.9,h[0],1700],[L[10]+1.92,h[0],h[1]],[L[10]+3.4+J*.8,x,y],[T.hit-.1,x,y],[T.run+J*.5+(r<1?.4:0),x-10,y+8],[T.run+2.4+J*1.2,h[0]+j(20),h[1]+10],[T.run+2.42+J*1.2,h[0],1700]],d:0,die:!cav&&(i-2)%4==1&&i<50?T.hit+.4+R()*5.6:1e9,ph:R()*7,face:()=>[1,-.6],fr:t=>r<2&&t>T.hit-.1&&t<T.run,fl:i==15?'#b5101a':i==33?'#8a1f4a':0};if(cav)T[i?'sf':'ik']=un;U.push(un)}
 // Абу Суфьян и Аббас: встреча на полпути, стан, возвращение
 const rA=[...P.a].reverse(),lA=len(P.a),mid=210,q=lA-70,off=(o)=>[...road(rA,[[T.su1,mid],[T.su2,q]],0,o)];
 T.ab={d:0,k:[[-9,470,1700],[T.c5,470,1700],[T.c5+.02,470,775],[T.su,470,775],...road(rA,[[T.su+.1,20],[T.meet,mid-13]],0,13),...off(13),[T.su3,...at0(rA,q).slice(0,2)],...road(P.a,[[T.su3+.1,70],[T.su4-.4,lA]],0,0),[T.su4,400,742],[T.su4+1.4,400,742],[T.su4+1.42,400,1700]]};
 T.abb={s:'h',v:0,d:0,k:[[-9,240,1700],[L[6]-.32,240,1700],[L[6]-.3,240,398],...road(P.a,[[L[6]-.2,40],[T.meet,lA-mid-13]],0,13),...off(-13),[E,...at0(rA,q).slice(0,2)]],die:1e9,ph:2,face:()=>[1,1]};
 T.abb.k=T.abb.k.map(k=>k[0]==E?[T.go-.2,k[1]-18,k[2]]:k);T.abb.k.push([T.go,205,1700]);U.push(T.abb);
 U.push({s:'q',v:1,d:0,k:[...T.ab.k.filter(k=>k[0]<T.su3-.01&&k[0]<T.dawn),[T.dawn+.2,...at0(rA,q).slice(0,2)],[T.dawn+.22,300,1700]],die:1e9,ph:1,face:()=>[-1,-1]});
 U.push({s:'h',v:2,d:0,k:[[-9,300,1700],[T.dawn+.2,300,1700],[T.dawn+.22,...at0(rA,q).slice(0,2)],...T.ab.k.filter(k=>k[0]>=T.su3)],die:1e9,ph:1,face:()=>[1,1]});
}
const R0=i=>hs(i)-.5;
const night=t=>t<T.c1?.6*ss(T.L[0]+5.3,T.L[0]+6.8,t):t<T.c5?0:.66*(1-ss(T.dawn-.3,T.dawn+1.3,t));
const IDOL=Array.from({length:40},(_,i)=>{const a=i/40*6.283+hs(i)*.12,r=44+(i%3)*13+hs(i+7)*4;return[...ring(a,r),i]}).sort((a,b)=>a[1]-b[1]);
function kaaba(){const x=520,y=850,w=27,h=46;g.fillStyle='rgba(10,6,2,.5)';g.beginPath();g.moveTo(x+w,y+16);g.lineTo(x+w+34,y+30);g.lineTo(x+w+20,y+34);g.lineTo(x-w+16,y+34);g.lineTo(x-w,y+17);g.fill();
 g.fillStyle='#b89a6c';g.fillRect(x-w-3,y+13,2*w+6,6);let G=g.createLinearGradient(x-w,0,x+w,0);G.addColorStop(0,'#3a3431');G.addColorStop(1,'#151211');g.fillStyle=G;g.fillRect(x-w,y+15-h,2*w,h);g.fillStyle='#57504a';g.beginPath();g.moveTo(x-w,y+15-h);g.lineTo(x-w+7,y+4-h);g.lineTo(x+w-7,y+4-h);g.lineTo(x+w,y+15-h);g.fill();
 g.fillStyle='#7a6040';g.fillRect(x+6,y-10,10,17);g.fillStyle='#4a3923';g.fillRect(x+8,y-8,6,15);g.strokeStyle='rgba(255,235,200,.16)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-w+i*9,y+15-h);g.lineTo(x-w+i*9,y+15);g.stroke()}}
function idol(x,y,i,q,al,k=1){if(al<=0)return;A(al);g.save();g.translate(x,y+6);g.scale(k,k);g.fillStyle='rgba(12,7,2,.4)';g.beginPath();g.ellipse(4,1,7,3,0,0,7);g.fill();g.rotate((i%2?1:-1)*q*q*1.5);const G=g.createLinearGradient(-5,0,5,0);G.addColorStop(0,'#e0d4bc');G.addColorStop(1,'#857a67');g.fillStyle=G;g.fillRect(-4,-15-i%3*2,8,15+i%3*2);g.fillRect(-5.5,-3,11,4);g.beginPath();g.arc(0,-17-i%3*2,3.6,0,7);g.fill();g.restore();A(1)}
const armS=t=>mix(.13,.62,ss(T.L[4]-.1,T.L[4]+5.6,t))+.36*ss(T.L[4]+6,T.L[5]-.2,t);
const womS=t=>.02+.25*ss(T.L[3]+.1,T.L[3]+5.4,t)-.2*ss(T.L[3]+6.1,T.L[3]+8.4,t),chS=t=>t<T.L[3]+5.5?.255*ss(T.L[3]+2.3,T.L[3]+5.4,t):womS(t)-.015;
function under(t){const L=T.L,bg=i=>{A(1);ST(1,0,0,1,0,0);g.drawImage(i,0,0)};
 if(field(t)){for(const[x,y,i]of IDOL){const t0=mix(T.idol,T.idol2,hs(i+3));idol(x,y,i,cl((t-t0)/.45),1-cl((t-t0-2.2)/1.4))}kaaba();return}
 if(t<T.c2){bg(IMG.hij);return}
 if(t<T.c3){bg(IMG.mad);return}
 if(t<T.c5){bg(IMG.hij);if(t>L[4]-.3){const m=(p,a,i)=>party(t,p,mix(.12,1.25,ss(a,a+2.6,t)),JN[i],win(t,a,a+2.6,.4),.44,1,'g');m(HJ.j1,L[4]+2.3,0);m(HJ.j2,L[4]+3.6,1);party(t,HJ.dn,armS(t),ARM,cl((t-L[4]+.3)/.4),.5,1,'g')}return}
 bg(IMG.nah);{const[x,y]=UZ;g.fillStyle='rgba(12,7,2,.45)';g.beginPath();g.ellipse(x+10,y+14,58,20,0,0,7);g.fill();g.fillStyle='#6a5338';g.beginPath();g.ellipse(x,y+8,50,18,0,0,7);g.fill();g.fillStyle='#97794f';g.beginPath();g.ellipse(x,y+3,48,16,0,0,7);g.fill();
  for(const o of[-38,38]){g.fillStyle='#c6a877';g.fillRect(x+o-5,y-34,10,40);g.fillStyle='#8a6d47';g.fillRect(x+o+1,y-34,4,40);g.fillStyle='#dcc294';g.fillRect(x+o-7,y-38,14,6)}
  const q=cl((t-T.uz)/.5);idol(x,y,1,q,1-.35*cl((t-T.uz-1)/.6),2.2)}
 party(t,NH,rS(t),RID,cl((t-T.c14)/.4),.62,t<T.L[14]+4.3,'g')}
const rS=t=>mix(.2,.985,ss(T.L[14]-.6,T.L[14]+4.4,t));
const spr=(im,x,y,z,rot=0,al=1)=>{if(al<=0)return;A(al);const c=Math.cos(rot)*Math.abs(z),s=Math.sin(rot)*Math.abs(z),f=z<0?-1:1;ST(c*f,s*f,-s,c,x,y);g.drawImage(im,-32,-52,64,64);ST(1,0,0,1,0,0);A(1)};
// один человек в пути (с контуром)
function lone(t,P,s,k,z,al,col,moving=1,bk=0){const p=along(P,s),X=bk?-p[2]:p[2],Y=bk?-p[3]:p[3],cam=k[0]=='c',d=cam||Math.abs(X)>Math.abs(Y)*.9?2:Y<0?0:1,f=moving?Math.floor(t*(cam?5:8))&3:1,im=cam?CML[k.slice(1)][0][f]:SPR[k][0][d][f];spr(outl(im,col),p[0],p[1],d==2&&X<0?-z:z,0,al);return p}
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
function scroll(x,y,al){if(al<=0)return;A(al);g.save();g.translate(x,y);g.rotate(-.12);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(-17,-9,40,26);g.fillStyle='#f0dfb8';g.fillRect(-20,-12,40,26);g.fillStyle='#c9ab74';g.fillRect(-23,-14,6,30);g.fillRect(17,-14,6,30);g.strokeStyle='#6b5333';g.lineWidth=1.6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-12,-6+i*5);g.lineTo(i==3?4:12,-6+i*5);g.stroke()}g.restore();A(1)}
const mdPos=t=>{const q=t-T.L[2];let i=0;while(i<MDP.length-1&&MDP[i+1][0]<q)i++;const a=MDP[i],b=MDP[Math.min(i+1,MDP.length-1)],s=a===b?0:ss(a[0],b[0],q);return[mix(a[1],b[1],s),mix(a[2],b[2],s),b[1]-a[1],b[2]-a[2]]};
const FIRES=Array.from({length:34},(_,i)=>{const a=i*2.4,r=Math.sqrt((i+.6)/34);return[225+Math.cos(a)*r*172,382+Math.sin(a)*r*80]});
function fx(t){const L=T.L,n=night(t);
 if(!field(t)){
  if(t<T.c2){const s=ss(L[1]+.1,L[1]+4.6,t);for(const[d,o]of[[0,0],[.04,-13],[.045,13]]){if(s-d>.005)lone(t,HJ.up.map(p=>[p[0]+o,p[1]]),s-d,o<0?'h':'cm',.9,1,'#7dffdc',s<1)}}
  else if(t<T.c3){const p=mdPos(t),mv=Math.hypot(p[2],p[3])>1,d=!mv?0:Math.abs(p[2])>Math.abs(p[3])?2:p[3]<0?0:1;halo(p[0],p[1]-6,40,'255,90,70',.35);spr(outl(SPR.q[1][d][mv?Math.floor(t*8)&3:1],'#ff8a78'),p[0],p[1],d==2&&p[2]<0?-.85:.85,0,cl((t-T.c2)/.4))}
  else if(t<T.c5){if(t<L[4]-.1){const al=cl((t-T.c3)/.4)*cl((L[4]-.1-t)/.3),bk=t>L[3]+6,p=lone(t,HJ.dn,womS(t),'cl',.62,al,'#ffd9a0',t<L[3]+5.4||bk,bk);if(t>L[3]+2.3)for(const o of[-11,11])lone(t,HJ.dn.map(q=>[q[0]+o,q[1]]),chS(t),'h',.6,al,'#7dffdc',t<L[3]+5.4||bk,bk);scroll(p[0]+34,p[1]-48,al*win(t,L[3]+1.6,L[4]))}
   else{const s=ss(L[4]+2.6,L[4]+5.6,t);lone(t,HJ.ab,s,'h',.72,win(t,L[4]+2.4,L[4]+6.8),'#7dffdc',s<1)}}
  else{const[x,y]=UZ;dust(t,18,x-50,x+50,y,50,.4*win(t,T.uz+.1,T.uz+1.6,.3));if(t<T.uz)halo(x,y-16,60,'255,80,60',.28)}
  fade(t);return}
 dust(t,16,270,360,1235,40,.3*win(t,T.rh-.3,T.rh+3.2,.4));if(t>T.rh&&t<T.rh+3)sparks(t,8,i=>[mix(265,355,hs(i)),1206+hs(i+2)*14]);
 dust(t,26,70,390,400,120,.2*win(t,T.c5,T.mar+3.6,.8));
 for(const[x0,x1,y]of[[270,420,560],[860,1060,560],[250,370,1200],[610,700,1200]])dust(t,14,x0,x1,y,90,.2*win(t,T.go,T.A8,.8));
 // Хандама
 volley(t,T.shot-.3,T.hit+.2,16,i=>[mix(745,810,hs(i)),mix(640,725,hs(i+4))],i=>[mix(880,960,hs(i)),mix(565,640,hs(i+6))],'#ff6a50');volley(t,T.ch-.9,T.hit,8,i=>[mix(890,960,hs(i)),mix(570,630,hs(i+4))],i=>[mix(740,810,hs(i)),mix(650,720,hs(i+6))],'#3cc7a0');
 dust(t,26,790,960,625,80,.3*win(t,T.ch,T.run+.6,.5));if(t>T.hit&&t<T.run)sparks(t,20,i=>{const o=mix(-48,48,hs(i));return[841+o*.54,648+o*.84]});dust(t,22,620,800,740,70,.25*win(t,T.run,T.run+3,.5));
 dust(t,20,440,610,868,70,.26*win(t,T.idol,T.idol2+1,.6));
 {const a=win(t,L[12]+.8,L[12]+4.8,.6);if(a>0){A(a*.8);g.strokeStyle='#ffe2a0';g.lineWidth=3;g.setLineDash([12,9]);g.lineDashOffset=t*26;g.beginPath();g.ellipse(520,857,98,77,0,0,7);g.stroke();g.setLineDash([]);A(1);halo(520,842,120,'255,226,160',.3*a)}}
 if(t>T.c15)halo(520,842,130,'255,226,160',.3);
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.92})`;g.fillRect(-40,-200,W+80,2400)}
 const f=win(t,T.fire,T.dawn+.9,.9);if(f>0)FIRES.forEach(([x,y],i)=>{const a=cl(f*3-hs(i+20)*2),k=.8+.2*Math.sin(t*9+i*2)+.12*Math.sin(t*23+i);if(a<=0)return;A(a);let G=g.createRadialGradient(x,y,0,x,y,44*k);G.addColorStop(0,'rgba(255,170,70,.62)');G.addColorStop(.4,'rgba(255,120,40,.22)');G.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=G;g.fillRect(x-50,y-50,100,100);g.fillStyle='#ff9a35';g.beginPath();g.moveTo(x-4,y+3);g.quadraticCurveTo(x-6,y-5,x+Math.sin(t*8+i)*2,y-13*k);g.quadraticCurveTo(x+6,y-5,x+4,y+3);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.arc(x,y,2.3,0,7);g.fill();A(1)});
 // три безопасных места: дом Абу Суфьяна, свой дом, мечеть
 const lit=(a)=>win(t,a,L[8]+.2,.5);halo(400,745,62,'120,255,190',.6*lit(L[7]+3.1));for(const[i,[x,y]]of HOME.entries())halo(x,y,30,'255,220,140',.5*lit(L[7]+6.4+hs(i)*.5));halo(520,850,125,'150,235,255',.42*lit(L[7]+8.8));
 fade(t)}
function fade(t){for(const s of[T.c1,T.c2,T.c3,T.c5,T.c14,T.c15]){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-40,-200,W+80,2400);A(1)}}}
function over(t){const L=T.L,E=TL.end,M=(x,y,...r)=>{const[a,b]=at(x,y);mark2(a,b,...r)},MU=(u,...r)=>{const q=pos(u,t);M(q[0],q[1],...r)},G=(x,y,a,b,al,px,py)=>{const p=at(x,y),q=px!=null?at(px,py):[];tag(p[0],p[1],a,b,al,...q)},PP=a=>a.map(p=>at(...p)),kh='ХАЛИД ИБН ЎӘЛИД (р.а.)';
 if(t<T.c1){const e=T.c1-.35;tag(540,560,'МЕККЕ','Қурайштың қаласы',win(t,.2,L[0]+5.4));tag(520,935,'КӘЪБА',null,win(t,.5,L[0]+5.4));
  tag(690,1130,'БАНУ БӘКИР','Қурайштың аўқамласы',win(t,L[0]+1.4,L[0]+5.4),428,1040);G(570,1262,'ХУЗАЪА','Мусылманлардың аўқамласы',win(t,L[0]+3.4,e),350,1240);
  route(PP([[400,1090],[365,1140],[330,1190]]),ss(T.raid,T.raid+1.4,t),win(t,T.raid+.1,T.rh-.1),'#e8674f',16);G(575,1120,'БАНУ БӘКИР','Түнги ҳүжим',win(t,T.raid+.3,L[0]+11.5));
  tag(560,640,'ЖИГИРМА АДАМ ӨЛТИРИЛДИ',null,win(t,T.rh+.9,L[0]+11.5));tag(560,640,'ҚУРАЙШ ЖӘРДЕМ БЕРДИ','Қурал берип, адам қосты',win(t,L[0]+11.65,e))}
 else if(t<T.c2){const e=T.c2-.35,s=ss(L[1]+.1,L[1]+4.6,t),p=along(HJ.up,s);G(785,1285,'МЕККЕ',null,win(t,T.c1+.3,e));G(790,540,'МӘДИЙНА',null,win(t,T.c1+.3,e));G(210,900,'ҚЫЗЫЛ ТЕҢИЗ',null,win(t,T.c1+.3,e));route(PP(HJ.up),s,win(t,L[1]+.3,e)*.5,'#3dffc0',8);
  M(p[0],p[1]-10,s<.9?-100:115,'ХУЗАЪА ЕЛШИЛЕРИ',GRN,win(t,L[1]+.3,e),'Мәдийнаға жәрдем сорап келди',24)}
 else if(t<T.c3){const e=T.c3-.35,q=mdPos(t);
  M(q[0],q[1],105,'ӘБИЎ СУФЯН',RED,win(t,L[2]+.6,e),t>L[2]+11.5?'Қуры қол қайтты':'Қурайш басшысы',24);
  tag(330,600,'УММУ ҲАБИБА (р.а.)','Қызы, Пайғамбарымыздың ﷺ ҳаялы',win(t,L[2]+1.9,L[2]+3.6),...at(470,1225));
  tag(540,440,'ПАЙҒАМБАРЫМЫЗ ﷺ ЖУЎАП БЕРМЕДИ',null,win(t,L[2]+4,L[2]+7.4));
  const v=(x,y,n,b,a,px,py)=>tag(x,y,n,b,win(t,a,e),...at(px,py));v(930,1270,'ӘБИЎ БӘКИР (р.а.)','Бас тартты',L[2]+7.55,790,1290);v(880,560,'УМАР (р.а.)','Қатаң жуўап берди',L[2]+8.75,738,1172);v(250,560,'ӘЛИЙ (р.а.)','Тек мәсләҳәт берди',L[2]+9.6,628,1125)}
 else if(t<T.c5){
  if(t<L[4]-.1){const e=L[4]-.25,p=along(HJ.dn,womS(t)),q=along(HJ.dn,chS(t));tag(870,560,'МӘДИЙНА',null,win(t,T.c3+.3,e));tag(560,400,'ЖҮРИС ЖАСЫРЫН САҚЛАНДЫ','Қурайш билмеўи керек еди',win(t,L[3]+.1,L[3]+2.4));
   M(p[0],p[1],120,'МЕККЕГЕ ХАТ АЛЫП БАРАТЫР','#ffd27a',win(t,L[3]+1.8,L[3]+5.5),'Жүрис ҳаққында хабар берген хат',22);
   M(q[0],q[1]-6,-95,'ӘЛИЙ (р.а.) ҲӘМ ЗУБАЙР (р.а.)',GRN,win(t,L[3]+3,e),t>L[3]+6?'Хатты қайтарды · Бухарий':'Ҳаялды қуўып жетти',22)}
  else{const e=T.c5-.3,s=armS(t),p=along(HJ.dn,s-.07),a=ss(L[4]+2.6,L[4]+5.6,t),b=along(HJ.ab,a);G(785,1285,'МЕККЕ',null,win(t,L[4]+.7,e));G(790,500,'МӘДИЙНА',null,win(t,L[4]+.7,e));
   {const q=at(p[0],p[1]);tag(215,q[1]-20,'ХАЛИД ИБН ЎӘЛИД (р.а.)','Әскер қатарында',win(t,L[4]+.9,e),q[0],q[1])}
   tag(830,1010,'ҚӘЎИМЛЕР ҚОСЫЛДЫ','Сулайм, Музайна, Ғифар, Аслам',win(t,L[4]+2.7,L[4]+5.6));tag(830,800,'МУСЫЛМАН ӘСКЕРИ','≈10 000',win(t,L[4]+5.7,e));
   M(b[0],b[1],110,'АББАС (р.а.)',GRN,win(t,L[4]+4.1,e-.6),'Пайғамбарымыздың ﷺ әкесиниң туўысқаны',22)}}
 else if(t<T.c14){const m=win;
  tag(930,1000,'МЕККЕ',null,m(t,T.c5+.4,L[7]+.5));tag(700,420,'МУСЫЛМАНЛАР ЛАГЕРИ','Марр аз-Заҳран · ≈10 000',m(t,T.c5+.5,L[6]+.2));
  MU(T.kh,110,kh,GRN,m(t,L[5]+1.6,L[6]-.1),'Сәркардалардың бири');
  {const q=t<T.meet?pos(T.ab,t):0;MU(T.ab,95,'ӘБИЎ СУФЯН',RED,m(t,T.su-.4,T.dawn-.1),t<T.meet?'Хабар билиўге шықты':'Аббастың қорғаўында');MU(T.abb,-95,'АББАС (р.а.)',GRN,m(t,L[6]+.2,L[7]+.6),'Пайғамбарымыздың ﷺ әкесиниң туўысқаны');
   MU(T.ab,95,'ӘБИЎ СУФЯН (р.а.)',GRN,m(t,T.dawn+.1,L[7]+.8),'Исламды қабыл етти')}
  tag(205,630,'ӘБИЎ СУФЯННЫҢ ҮЙИ','Кирген адам аман',m(t,L[7]+3.2,L[7]+11.6),...at(400,748));tag(250,1150,'ӨЗ ҮЙИ','Есигин жапқан адам аман',m(t,L[7]+6.4,L[7]+11.6),...at(300,850));tag(840,620,'МЕШИТ','Кирген адам аман',m(t,L[7]+8.9,L[7]+11.6),...at(545,815));
  if(t>T.su3)MU(T.ab,-90,'ӘБИЎ СУФЯН (р.а.)',GRN,m(t,T.su3+1.3,L[8]+.1),'Ўәдени меккелилерге жеткизди');
  // четыре колонны
  {const a=(d,e=L[10]+1.7)=>m(t,L[8]+d,e);MU(T.a,-74,'ӘБИЎ УБАЙДА ИБН АЛ-ЖАРРАҲ (р.а.)',GRN,a(2.4),'Арқа-батыстан',20);MU(T.z,-150,'ЗУБАЙР ИБН АЛ-АЎЎАМ (р.а.)',GRN,a(4.7),'Қубла-батыстан',20);MU(T.l,-74,'ӘЛИЙ ИБН ӘБИЎ ТАЛИБ (р.а.)',GRN,a(6.5),'Қубладан',20);MU(T.kh,-84,kh,GRN,a(8.05),'Арқа-шығыстан, Хандама арқалы',20);
   const o=(s,b,p,e)=>tag(540,775,s,b,m(t,L[9]+p,L[9]+e));o('ҚАРСЫЛЫҚ БОЛМАСА, УРЫСПАЎ','Пайғамбарымыздың ﷺ буйрығы',.1,3.85);o('ЖАРАДАРДЫ ӨЛТИРМЕЎ',null,3.95,5.3);o('ҚАШҚАНДЫ ҚУЎМАЎ',null,5.4,6.75);o('ТУТҚЫНҒА ТИЙМЕЎ',null,6.85,8.4);
   tag(540,775,'ҮШ ТӘРЕПТЕ ҚАРСЫЛЫҚ БОЛМАДЫ',null,m(t,L[10]+.2,L[10]+2))}
  // Хандама
  MU(T.kh,-96,kh,GRN,m(t,L[10]+3.4,L[12]-.2),t<T.ch?'Оқ жаўынына тап болды':t<L[11]+10?'Ҳүжимге шықты':'«Урысты биринши болып басламадым»');
  {const q=pos(T.ik,t);tag(215,650,'ИКРИМА ИБН ӘБИЎ ЖӘҲИЛ','Халидтиң ески досы',m(t,L[10]+4,T.run+.3),...at(q[0],q[1]-14))}MU(T.sf,64,'САФЎАН ИБН УМАЙЯ',RED,m(t,L[10]+4.5,T.run+.3),'Халидтиң ески досы',20);
  tag(760,1290,'ХАНДАМА',null,m(t,L[10]+3.2,L[11]+3));tag(760,1290,'ҚАРСЫЛАСЛАРДАН ОН ЕКИ АДАМ ӨЛДИ',null,m(t,L[11]+3.5,L[11]+5.6));tag(700,1290,'ЕКИ МУСЫЛМАН ШЕЙИТ БОЛДЫ','Ҳубайш (р.а.) ҳәм Курз (р.а.) · Бухарий',m(t,L[11]+5.7,L[11]+8.4));tag(330,1190,'ИКРИМА ҲӘМ САФЎАН ҚАШТЫ',null,m(t,T.run+.4,L[11]+11));
  // Кааба
  tag(580,1345,'КӘЪБАНЫ ЖЕТИ МӘРТЕ ТАЎАП ЕТТИ',null,m(t,L[12]+1.4,L[12]+4.7));tag(580,1345,'КӘЪБА ӘТИРАПЫНДА 360 БУТ БОЛҒАН','Бухарий',m(t,L[12]+4.9,L[12]+8));tag(580,1345,'«ҲАҚ КЕЛДИ, БАТЫЛ ЖОҚ БОЛДЫ»','«Исра» сүреси, 81-аят',m(t,L[12]+8.1,L[13]-.1));
  tag(580,1345,'ҚУРАЙШ ҲҮКИМДИ КҮТТИ',null,m(t,L[13],L[13]+2.6));tag(580,1345,'«БАРЫҢЛАР, СИЗЛЕР АЗАТСЫЗЛАР»','Рәўият · Ибн Ҳишам',m(t,L[13]+2.7,L[13]+6.2));tag(580,1345,'ИКРИМА (р.а.) · САФЎАН (р.а.)','Кеширилип, кейин мусылман болды',m(t,L[13]+6.3,T.c14-.3));
  MU(T.kh,-84,kh,GRN,m(t,L[13]+.4,T.c14-.3))}
 else if(t<T.c15){const e=T.c15-.3,p=along(NH,rS(t)-.03);M(p[0],p[1]-8,115,kh,GRN,win(t,L[14]+.2,e),'Отыз атлы жаўынгер менен',24);tag(250,1010,'НАХЛА',null,win(t,L[14]+.2,L[14]+3));M(UZ[0],UZ[1]-14,-110,'УЗЗА БУТЫ',RED,win(t,L[14]+3.4,e),t>T.uz+.4?'Қыйратылды':'Қурайш сыйынған бут',24)}
 else{MU(T.kh,-84,kh,GRN,win(t,T.c15+.3,E-.2));tag(580,1345,'КҮШ ҚОЛЫҢДА ТУРҒАНДА КЕШИРЕ БИЛ','Мекке сабағы',win(t,T.c15+.4,E-.1))}}
