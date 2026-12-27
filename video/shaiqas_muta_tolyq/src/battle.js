// Мута, 8 г. х., полная версия одним файлом (Акрам, гл. 5–6; Бухари 4260–4265; Ибн Хишам; аль-Вакиди). Север сверху. Пророк ﷺ на карте не изображается и не отмечается.
const CFG={title:'МУТА ШАЙҚАСЫ',year:'629 ЖЫЛ',date:'ЖҰМАДА ӘЛ-УЛА · ҺИЖРИ 8',north:'up',scale:.5,glow:1,img:{hij:'../../shaiqas_handaq_tolyq/src/region.jpg',reg:'region.jpg',mad:'../../shaiqas_uhud_tolyq/src/madina.jpg'},
 cam:t=>{const K=T.cam;let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const a=K[i],b=K[Math.min(i+1,K.length-1)],s=a===b||b[4]?0:ss(a[0],b[0],t);return[1,mix(a[1],b[1],s),mix(a[2],b[2],s),mix(a[3],b[3],s)]},
 gap:t=>[[745,ss(T.out-.6,T.out+.2,t)*(1-ss(T.back-.3,T.back+.4,t))]],
 sides:[{name:()=>'ҒАССАН МЕН ВИЗАНТИЯ',n:100000,loss:()=>0},{name:()=>'МҰСЫЛМАНДАР',n:3000,loss:t=>ss(T.z,T.z+.4,t)+ss(T.j,T.j+.4,t)+ss(T.a,T.a+.4,t)+9*ss(L14()+.2,L14()+1.6,t)}],
 card:{date:'629 ЖЫЛ  |  ҺИЖРИ 8 ЖЫЛ',sub:'ТУДЫ ЖЕРГЕ ТҮСІРМЕГЕН ЕРЛЕР',arSize:54,arGap:80,ar:['وَلَا تَحْسَبَنَّ ٱلَّذِينَ قُتِلُوا فِى سَبِيلِ ٱللَّهِ','أَمْوَٰتًا ۚ بَلْ أَحْيَآءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ'],
  tr:['«Алла жолында өлтірілгендерді өлі деп','ойлама. Керісінше, олар тірі, Раббыларының','қасында ризықтандырылады»'],ref:'«Әли Имран» сүресі, 169-аят',src:'Дереккөз: Бұхари, Ибн Һишам, Уақиди; А. И. Акрам, «Алланың қылышы»'}};
const L14=()=>T.L[14];
const HJ={kh:[[655,1240],[600,1080],[540,900],[520,760],[560,620],[600,540]]};
const RN={env:[[745,1262],[700,1120],[620,1000],[540,905],[500,850],[462,770],[428,690],[438,625],[428,596]],mus:[[790,1330],[745,1262],[700,1120],[620,1000],[540,905],[500,850],[462,770],[430,705],[412,682]],m2:[[425,800],[412,682],[430,640],[444,590],[446,520]],
 f1:[[380,210],[420,320],[462,410],[455,470],[446,520]],f2:[[860,330],[740,370],[620,410],[520,450],[450,500]],f3:[[640,200],[570,300],[500,390],[470,460],[450,515]]};
const MD={go:[[600,1140],[560,1010],[520,900],[470,790],[400,690],[300,610],[205,540],[150,440]],ret:[[150,440],[205,540],[300,610],[400,690],[470,790],[520,900],[555,1000],[580,1110]]};
let ARM,ENV,FOE,MUS;
// юниты стоят только на карте боя
const field=t=>t>=T.c5&&t<T.c9||t>=T.c10&&t<T.c14,_du=drawUnits;drawUnits=t=>{if(field(t))_du(t)};
function setup(L,E){Object.assign(T,{c1:L[1]-.25,c2:L[2]-.25,c3:L[3]-.25,c5:L[5]-.25,c9:L[9]-.25,c10:L[10]-.25,c14:L[14]+2.0,
 kill1:L[1]+7.6,mar:L[5]-.2,mar2:L[5]+1.4,foe:L[5]-.2,foe2:L[5]+2,adv:L[6]-.1,hit:L[6]+1.3,z:L[6]+5,j:L[7]+7.7,a:L[8]+3.7,take:L[10]+6.6,push:L[11]+.9,out:L[12]-.4,meet:L[12]+1.2,kill:L[12]+4.9,back:L[12]+6,ret:L[12]+5.7,ng:L[13]+.1,sw:L[13]+.7,sw2:L[13]+4,dawn:L[13]+3.9,fear:L[13]+5.2,go:L[13]+7});
 T.cam=[[0,1,540,828],[T.c1-.3,1.25,590,640],[T.c1,1,540,828,1],[L[1]+4.6,1,540,828],[L[1]+6.6,2,460,640],[T.c2-.02,2,460,640],[T.c2,1,540,900,1],[L[2]+1.4,1,540,900],[L[2]+3,1.35,480,860],[T.c3-.02,1.35,480,860],[T.c3,1,540,828,1],[L[3]+2.8,1,540,828],[L[3]+4.6,1.35,520,620],[L[4]-.2,1.35,520,620],[L[4]+1.4,1.9,470,650],[L[4]+9.3,1.9,470,650],[L[4]+10.6,1.7,480,570],[T.c5-.02,1.7,480,570],[T.c5,1,540,828,1],
  [T.adv,1,540,828],[T.hit,1.5,510,890],[L[7]-.1,1.5,510,890],[L[7]+1,1.95,530,895],[T.j+3.6,1.95,530,895],[L[8]+.6,1.8,570,895],[T.c9-.02,1.8,570,895],[T.c9,1,540,900,1],[T.c10-.05,1.15,550,960],[T.c10,1.8,555,905,1],[T.take,1.8,555,905],[T.push+.3,1.2,520,880],[L[12]-.5,1.2,520,880],[L[12]+.9,1.8,745,850],[T.back-.3,1.8,745,850],[T.back+.9,1,540,828],[T.c14-.02,1,540,850],[T.c14,1.15,480,860,1],[E,1.3,500,900]];
 T.D=[{x:745,y:850,my:965,py:735,t0:T.out,tm:T.meet,t1:T.meet+.3,t2:T.kill,t3:T.back,nm:'ҚҰТБА ИБН ҚАТАДА (р.а.)',sm:'Оң қанат басшысы',np:'МӘЛИК ИБН ЗАФИЛА',sp:'Ғассан қолбасшысы'}];

 const col=(n,w,k,cv)=>{const o=[];for(let i=0;i<n;i++)o.push([i%w==0&&(i/w|0)%2==0?k[1]:k[0],i%3,(i/w|0)*.0165+R()*.003,((i%w)-(w-1)/2)*8.5+(R()-.5)*3,R()*7]);for(let i=0;i<cv;i++)o.push(['cl',i%3,(n/w)*.0165+.008+(i/2|0)*.017,(i%2?1:-1)*10,R()*7]);return o};
 MUS=col(55,5,['m','h'],8);FOE=[col(72,6,['p','q'],0),col(72,6,['p','q'],0),col(72,6,['p','q'],0)];
 ARM=[];for(let i=0;i<150;i++)ARM.push([i%6==0&&(i/6|0)%3==0?'h':'m',i%3,(i/6|0)*.021+R()*.003,((i%6)-2.5)*15+(R()-.5)*4,R()*7]);for(let i=0;i<8;i++)ARM.push(['cl',i%3,.54+(i/2|0)*.03,(i%2?1:-1)*20,R()*7]);
 const j=(a=6)=>(R()-.5)*a,wav=u=>9*Math.sin(u*6+1)+5*Math.sin(u*17),X=(k,n)=>k; const c=T.c5;
 // противник: гассаниты и союзники
 const C=78,Q=22;for(let r=0;r<Q;r++)for(let q=0;q<C;q++){const u=q/(C-1)*2-1,v=r/(Q-1),x=520+u*408+j(),y=430+v*318+j()+wav(u),J=R(),nx=520+u*430+j(40);
  U.push({s:'p',v:R()*4|0,k:[[-9,x,y],[c,x,y],[c+.02,x,y-600],[T.foe+J*.6,x,y-600],[T.foe2+J*.8,x,y],[T.adv+.2,x,y],[T.hit+.2,x,y+118*(.55+.45*v)],[T.push+J*.5,x,y+118*(.55+.45*v)],[T.push+2.4,x,y+62],[T.out-.3,x,y+38],[T.ret+J*.6,x,y+30],[T.ret+2.6+J*.4,x,y-46],[T.fear+J*1.2,x,y-46],[T.fear+2.6+J*1.4,nx,y-140-70*(1-v)+j(30)],[L[14]+2+J,nx,y-150-70*(1-v)],[L[14]+6,nx,y-420]],d:R()*.25,die:v>.93&&R()<.22?T.hit+1+R()*(T.back-T.hit):1e9,ph:R()*7,face:()=>[0,1],
   fr:t=>v>.88&&(t>T.hit&&t<T.out-1),fl:(r==2||r==11||r==19)&&q%10==(r==11?2:7)?(q>52?'#8a1f4a':q<26?'#8f5a12':'#b5101a'):0})}
 for(let i=0;i<48;i++){const s=i%2,m=i>>1,x=(s?955:62)+(m%3-1)*20+j(4),y=470+(m/3|0)*27+j(4),J=R();U.push({s:'q',v:i%4,k:[[-9,x,y],[c,x,y],[c+.02,x,y-600],[T.foe+J*.5,x,y-600],[T.foe2,x,y],[T.adv,x,y],[T.hit+.2,x,y+110],[T.push,x,y+110],[T.push+2.4,x,y+50],[T.ret,x,y+30],[T.ret+2.6,x,y-46],[T.fear+J,x,y-46],[T.fear+2.4+J,x,y-190],[L[14]+6,x,y-520]],d:0,die:1e9,ph:R()*7,face:()=>[0,1]})}
 // мусульмане: левое крыло, центр, правое крыло
 let dd=0;const W3=[[-1,212,17],[0,430,16],[1,645,17]];for(const[w,x0,n]of W3)for(let r=0;r<8;r++)for(let q=0;q<n;q++){const v=r/7,x=x0+q*11.6+j(5)-(w?0:-6),y=968+v*80+j(5)+7*Math.sin(x/60),J=R(),mess=R()<.42?1:0,sx=w?x-w*433:x,arc=w>0?74:-70,mx=x+j(90)*mess,my=y+j(20)+mess*(20+R()*60);
  const k=[[-9,x,y],[c,x,y],[c+.02,x,y+620],[T.mar+J*.4,x,y+430],[T.mar2+2.4+J*.6,x,y],[T.adv+.2,x,y],[T.hit+.2,x,y-52],[T.a-.3+J,x,y-52],[T.a+1+J*.5,mx,my-40],[T.take+J*.6,mx,my-40],[T.take+1.6+J*.4,x,y-40],[T.push,x,y-40],[T.push+2.2,x,y-76],[T.out-.3,x,y-34],[T.back,x,y-34],[T.ng+.8,x,y]];
  if(w)k.push([T.sw+J*.5,x,y],[(T.sw+T.sw2)/2,(x+sx)/2,y+arc],[T.sw2-.4+J*.4,sx,y]);
  const g0=T.go+(w?0:.9)+J*.6;k.push([g0,sx,y],[g0+5.5,540+(sx-540)*.62,y+215],[E,540+(sx-540)*.5,y+420]);
  U.push({s:'m',v:R()<.12?3:R()*3|0,k,d:R()*.2,die:r<2&&R()<.07&&++dd<=9?T.hit+1+R()*(T.push-T.hit):1e9,ph:R()*7,face:()=>[0,-1],fr:t=>v<.2&&(t>T.hit&&t<T.a+.5||t>T.take+1&&t<T.out-1),fl:(r==2&&q%7==3)||(r==6&&q%8==6)?(w>0?'#1fb3b0':w<0?'#7fae2c':'#12a077'):0})}
 // Халид с конными
 for(let i=0;i<14;i++){const cc=i%7,r=i/7|0,x=472+cc*22+j(3),y=1082+r*26,f=i==3,J=R(),fx0=f?520:x,fy=f?905:y;const k=[[-9,x,y],[c,x,y],[c+.02,x,y+620],[T.mar+.3,x,y+430],[T.mar2+3,x,y],[T.hit,x,y],[T.hit+1,x,y-34],[L[10]+.3,x,y-34],[T.take-.8,x,y-34],[T.take,fx0,f?935:y-34],[T.push,fx0,f?930:y-34],[T.push+2.2,fx0,f?884:y-60],[T.out,fx0,f?925:y-34],[T.ng+.8,fx0,f?940:y],[T.go+1.8+J*.4,fx0,f?940:y],[T.go+7,520+(cc-3)*24,f?1130:1112+r*26],[E,520+(cc-3)*24,1290+r*26]];const un={s:'h',v:f?1:i%4,k,d:0,die:1e9,ph:R()*7,face:()=>[0,-1],fr:t=>f&&t>T.take&&t<T.out-.8};if(f)T.kh=un;U.push(un)}
}
const night=t=>.62*ss(T.ng-.4,T.ng+.8,t)*(1-ss(T.dawn-.4,T.dawn+1.4,t));
const mPos=t=>.3+ss(L3(0),L3(6.3),t)*.68,L3=q=>T.L[3]+q,m2Pos=t=>.44+ss(T.L[4]+9.4,T.L[5]-.3,t)*.36,fPos=t=>.2+ss(L3(3.4),L3(7.4),t)*.42+ss(T.L[4]+9.4,T.L[5]-.3,t)*.24,aPos=t=>.6+ss(T.L[2]+8.6,T.L[2]+12,t)*.07;
function under(t){const L=T.L,bg=i=>{A(1);ST(1,0,0,1,0,0);g.drawImage(i,0,0)};
 if(t<T.c1){bg(IMG.hij);return}
 if(t<T.c2){bg(IMG.reg);return}
 if(t<T.c3){bg(IMG.mad);party(t,MD.go,aPos(t),ARM,cl((t-T.c2)/.5),.6,t>L[2]+8.6,'g');return}
 if(t<T.c5){bg(IMG.reg);
  const f=fPos(t),a=cl((t-L[3]-3.2)/.6);[RN.f1,RN.f2,RN.f3].forEach((p,i)=>party(t,p,f-(i==1?.02:0),FOE[i],a,.44,t<L[4]||t>L[4]+9.3,'r'));
  if(t<L[4]-.05)party(t,RN.mus,mPos(t),MUS,cl((t-T.c3)/.4),.48,1,'g');else party(t,RN.m2,m2Pos(t),MUS,1,.4,t>L[4]+9.3,'g');return}
 if(t>=T.c9&&t<T.c10){bg(IMG.mad);return}
 if(t>=T.c14){bg(IMG.mad);party(t,MD.ret,.35+ss(T.c14,T.c14+7,t)*.55,ARM,cl((t-T.c14)/.4),.6,t<T.c14+6.8,'g')}}
const spr=(im,x,y,z,rot=0,al=1)=>{if(al<=0)return;A(al);const c=Math.cos(rot)*Math.abs(z),s=Math.sin(rot)*Math.abs(z),f=z<0?-1:1;ST(c*f,s*f,-s,c,x,y);g.drawImage(im,-32,-52,64,64);ST(1,0,0,1,0,0);A(1)};
// один человек в пути (с контуром)
function lone(t,P,s,k,z,al,col,moving=1){const p=along(P,s),d=Math.abs(p[2])>Math.abs(p[3])*.9?2:p[3]<0?0:1,f=moving?Math.floor(t*8)&3:1;spr(outl(SPR[k][0][d][f],col),p[0],p[1],d==2&&p[2]<0?-z:z,0,al);return p}
function halo(x,y,r,c,a){if(a<=0)return;A(1);const G=g.createRadialGradient(x,y,4,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)}
// знамя мусульман у того, кто его держит
function banner(x,y,t){g.save();g.translate(x,y);g.lineCap='round';g.strokeStyle='#2b1a0e';g.lineWidth=4;g.beginPath();g.moveTo(0,4);g.lineTo(0,-50);g.stroke();g.strokeStyle='#a87a35';g.lineWidth=1.6;g.stroke();const G=g.createLinearGradient(0,0,44,0);G.addColorStop(0,'#0b7a5e');G.addColorStop(.5,'#27c79f');G.addColorStop(1,'#0b7a5e');g.fillStyle=G;g.beginPath();for(let i=0;i<=8;i++)g.lineTo(i*5.2,-50+Math.sin(t*7-i*.8)*i*.5);for(let i=8;i>=0;i--)g.lineTo(i*5.2,-24+Math.sin(t*7-i*.8)*i*.5);g.fill();g.strokeStyle='rgba(255,236,190,.7)';g.lineWidth=1.4;g.stroke();g.restore()}
const holder=t=>t<T.z+.5?[455,898]:t<T.j+.8?[520,892]:t<T.a+.5?[590,898]:null;
function fx(t){const L=T.L,n=night(t);
 if(t<T.c1){const s=ss(L[0]+.3,L[0]+4.6,t),a=1;for(const[d,o]of[[0,0],[.045,-15],[.045,15]]){const q=s-d-(d?1-ss(L[0]+2,L[0]+4.4,t):0)*.0;if(q>.01){const P=HJ.kh.map(p=>[p[0]+o,p[1]]);lone(t,P,q,'h',.95,d?cl((t-L[0]-2.2)/.5):a,'#7dffdc',s<1)}}}
 else if(t<T.c2){
  if(t<T.kill1+.6){const s=ss(L[1]+.4,L[1]+7,t),q=cl((t-T.kill1)/.5),p=along(RN.env,s);if(q<=0)lone(t,RN.env,s,'h',s<.7?.95:mix(.95,.6,ss(.7,1,s)),cl((t-T.c1)/.4),'#7dffdc',s<1);else{spr(outl(SPR.h[1][0][1],'#7dffdc'),p[0],p[1],.6,q*1.45,1-q*.5);halo(p[0],p[1]-6,34,'255,70,50',.8*win(t,T.kill1,T.kill1+.6,.2))}}
  for(let i=0;i<7;i++){const an=-2.9+i*.45,q=ss(L[1]+5.4,L[1]+7.2,t),x=428+Math.cos(an)*mix(80,25,q),y=590+Math.sin(an)*mix(70,24,q);spr(outl(SPR[i%3==1?'q':'p'][i%4][Math.abs(Math.cos(an))>.7?2:0][q<1&&q>0?Math.floor(t*7+i)&3:t>T.kill1-.5&&t<T.kill1+.4?4+(i&1):1],'#ff6a58'),x,y,Math.abs(Math.cos(an))>.7&&Math.cos(an)>0?-.5:.5,0,cl((t-L[1]-5.2)/.5))}}
 else if(t<T.c3)dust(t,24,180,560,640,180,.12*win(t,L[2]+8.8,T.c3));
 else if(t<T.c5){halo(500,400,150,'235,50,36',(.24+.08*Math.sin(t*3))*cl((t-L[3]-3.4)/.8))}
 else if(t>=T.c9&&t<T.c10){A(1);g.fillStyle='rgba(8,14,42,.2)';g.fillRect(-40,-200,W+80,2400);
  [[300,0],[540,.45],[790,.9]].forEach(([x,d])=>{const a=cl((t-L[9]-3.6-d)/.5);if(a>0){A(a);bannerAt(x-24,860,t,1.3,a)}})}
 else if(t>=T.c14)dust(t,24,180,560,820,300,.12*win(t,T.c14,T.c14+7));
 if(!field(t)){fade(t);return}
 dust(t,34,230,840,1130,150,.2*win(t,T.mar,T.mar2+2.6,.8));dust(t,40,100,940,560,260,.18*win(t,T.foe+.6,T.foe2+.6,.6));
 dust(t,34,210,850,890,60,.2*win(t,T.hit-.3,T.out-.6,.6));
 volley(t,T.adv,T.hit+3,12,i=>[mix(150,900,hs(i)),740],i=>[mix(230,830,hs(i)),950],'#ff6a50');volley(t,T.adv,T.hit+3,9,i=>[mix(230,830,hs(i)),960],i=>[mix(150,900,hs(i)),740],'#5affd0');
 if(t>T.hit&&t<T.out-.8)sparks(t,30,i=>[mix(215,840,hs(i)),mix(892,868,ss(T.push,T.push+2,t))+(hs(i+3)-.5)*22]);
 // знамя
 if(t<T.out-.1||t>T.back+.6){let p;if(t<T.hit)p=[455,mix(960,898,ss(T.adv,T.hit,t))];else if(t<T.take){const h=holder(t),q=holder(t-.5)||h;if(h){const e=h===q||h[0]==q[0]?1:0,r=cl((t-(h[0]==520?T.z:h[0]==590?T.j+.3:0)-.5)/.5);p=h[0]==455?h:[mix(h[0]==520?455:520,h[0],r),h[1]]}else p=[mix(590,562,cl((t-T.c10)/.6)),908]}
  else{const k=pos(T.kh,t),r=ss(T.take,T.take+.8,t);p=[mix(562,k[0],r),mix(908,k[1]-6,r)]}
  A(1);if(t>T.mar2+1)banner(p[0],p[1],t)}
 {const h=t<T.z+.3?[455,898]:t<T.j+.4?[520,892]:t<T.a+.4?[590,898]:0;if(h&&t>T.hit)halo(h[0],h[1],44,'120,255,214',.4+.1*Math.sin(t*5));
  for(const[x,y,q]of[[455,898,T.z],[520,892,T.j],[590,898,T.a]])halo(x,y,60,'255,236,190',.85*win(t,q,q+1.2,.3))}
 duels(t,T.D);
 const sy=win(t,T.sw,T.sw2,.5);dust(t,26,240,820,1075,60,.18*sy);dust(t,46,200,860,1130,90,.3*win(t,T.sw2-.6,T.go+.6,.8));dust(t,30,240,820,1180,120,.14*win(t,T.go+1,T.c14,.8));
 dust(t,34,120,930,520,220,.18*win(t,T.fear,T.fear+3.6,.6));
 if(n>0){A(1);g.fillStyle=`rgba(8,14,42,${n*.72})`;g.fillRect(-40,-200,W+80,2400)}
 fade(t)}
function bannerAt(x,y,t,k,a){const o=[...CM];CM=[CM[0]*k,CM[0]*x+CM[1],CM[0]*y+CM[2]];ST(1,0,0,1,0,0);A(a);banner(0,0,t);CM=o;ST(1,0,0,1,0,0);A(1)}
function fade(t){for(const s of[T.c1,T.c2,T.c3,T.c5,T.c9,T.c10,T.c14]){const k=1-Math.abs(t-s)/.3;if(k>0){A(k*1.2);g.fillStyle='#050508';g.fillRect(-40,-200,W+80,2400);A(1)}}}
function sword(x,y,b,al){A(al);g.save();g.translate(x,y);g.lineCap='butt';const s=(X,Y,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.lineTo(x2,y2);g.stroke()};s(0,22,0,34,5,'#7a5426');s(-10,21,10,21,4,'#d1a452');const m=b>0?-4:-34;s(0,20,0,m,6,'#cfd6d8');s(-1.2,20,-1.2,m,1.6,'#fff');
 if(b>0){g.save();g.translate(b*13,-6+b*9);g.rotate(b*1.1);A(al*(1-b*.45));s(0,0,0,-28,6,'#cfd6d8');g.restore();A(al)}g.restore();A(1)}
function over(t){const L=T.L,E=TL.end,M=(x,y,...r)=>{const[a,b]=at(x,y);mark2(a,b,...r)},G=(x,y,...r)=>{const[a,b]=at(x,y);tag(a,b,...r)},P=a=>a.map(p=>at(...p));
 if(t<T.c1){const e=T.c1-.35,s=ss(L[0]+.3,L[0]+4.6,t),p=along(HJ.kh,s);G(800,1290,'МЕККЕ',null,win(t,.2,L[0]+5));G(790,560,'МӘДИНА',null,win(t,.2,e));G(170,900,'ҚЫЗЫЛ ТЕҢІЗ',null,win(t,.3,L[0]+4));
  route(P(HJ.kh),s,win(t,L[0]+.3,L[0]+5.2)*.5,'#3dffc0',8);
  M(p[0],p[1]-12,s<1?-100:120,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[0]+.5,L[0]+5.5),s<1?'Меккеден Мәдинаға жол тартты':'Исламды қабылдады',24);
  const a=win(t,L[0]+5.9,e);tag(330,1010,'АМР ИБН АС (р.а.)','Кейін — Мысырды ашқан қолбасшы',win(t,L[0]+6.2,e));tag(330,1110,'ОСМАН ИБН ТАЛХА (р.а.)','Қағбаның кілтін сақтаушы',win(t,L[0]+7.4,e));tag(330,910,'ХАЛИД ИБН УӘЛИД (р.а.)','Үшеуі жолда кездесті',a)}
 else if(t<T.c2){const e=T.c2-.35,s=ss(L[1]+.4,L[1]+7,t),p=along(RN.env,s);G(880,1290,'МӘДИНА',null,win(t,T.c1+.3,L[1]+5));G(620,425,'БУСРА',t<L[1]+6?'Ғассан әміршісінің қаласы':null,win(t,L[1]+1.6,L[1]+6.2));G(330,1000,'ҚЫЗЫЛ ТЕҢІЗ',null,win(t,T.c1+.4,L[1]+2.2));
  route(P(RN.env),s,win(t,L[1]+.4,L[1]+6.8)*.5,'#3dffc0',8);
  G(345,545,'МУТА',null,win(t,L[1]+5.8,e));
  M(p[0],p[1]-6,t<T.kill1+.2?100:100,'ХАРИС ИБН ҰМАЙР (р.а.)',t>T.kill1+.4?'#cfd6d0':GRN,win(t,L[1]+.7,e),t>T.kill1+.4?'Шаһид болды':'Пайғамбарымыздың ﷺ елшісі',24);
  M(428,566,-100,'ШУРАХБИЛ ИБН АМР',RED,win(t,L[1]+6.8,e),'Ғассан әміршісі');tag(540,1200,'ЕЛШІГЕ ҚОЛ КӨТЕРІЛМЕЙТІН','Арабтардың ежелгі дәстүрі',win(t,L[1]+10.2,e))}
 else if(t<T.c3){const e=T.c3-.3;G(560,1330,'МӘДИНА',null,win(t,T.c2+.3,L[2]+2.6));tag(300,420,'ҮШ МЫҢ ЖАУЫНГЕР',null,win(t,L[2]+.2,L[2]+2.4));
  const q=aPos(t),f=(d,dy,s,b,a)=>{const p=along(MD.go,q-d);M(p[0],p[1]-6,dy,s,GRN,win(t,a,e),b,22)};
  f(.01,-120,'ЗӘЙД ИБН ХАРИСА (р.а.)','1-қолбасшы',L[2]+5);f(.16,-120,'ЖАҒФАР ИБН ӘБУ ТӘЛІП (р.а.)','2-қолбасшы',L[2]+6.6);f(.34,110,'АБДУЛЛА ИБН РАУАХА (р.а.)','3-қолбасшы',L[2]+8.9);
  tag(540,1240,'ҮШЕУІ ДЕ ШАҺИД БОЛСА…','Қолбасшыны әскер өзі сайлайды',win(t,L[2]+9.7,e))}
 else if(t<T.c5){const e=T.c5-.3,A4=t>L[4]-.05,p=A4?along(RN.m2,m2Pos(t)-.02):along(RN.mus,mPos(t)-.12);
  G(985,1235,'МӘДИНА',null,win(t,T.c3+.3,L[3]+3.4));G(640,870,'ТӘБУК',null,win(t,L[3]+.4,L[3]+3.8));
  M(p[0],p[1]-6,t<L[4]?110:120,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,Math.max(win(t,L[3]+.3,L[4]-.2),win(t,L[4]+.3,L[4]+2.5)),'Қатардағы жауынгер',24);
  G(t<L[4]?290:322,676,'МААН',null,win(t,L[3]+2.8,L[4]+9.6));G(322,580,'МУТА',null,win(t,L[4]+9.4,e));
  tag(560,410,'ЖҮЗ МЫҢНАН АСТАМ ЖАУ','Ғассан мен Византия әскері',win(t,L[3]+4.7,L[4]+2.2));
  tag(540,1190,'ЕКІ КҮН КЕҢЕС','Кейбірі көмек сұрап хат жазуды ұсынды',win(t,L[4]+.2,L[4]+2.3));
  M(p[0],p[1]-6,120,'АБДУЛЛА ИБН РАУАХА (р.а.)',GRN,win(t,L[4]+2.7,L[4]+9.4),'Ансарлардың ақыны, 3-қолбасшы',24);
  tag(540,1190,'«САНМЕН ЕМЕС, ИМАНМЕН»',null,win(t,L[4]+4.2,L[4]+7.3));tag(540,1190,'ЖЕҢІС НЕМЕСЕ ШАҺИДТІК',null,win(t,L[4]+7.6,L[4]+11.6))}
 else if(t<T.c9){
  tag(112,1200,'МУТА',null,win(t,T.c5+.3,T.adv));tag(520,1240,'ЖОТАҒА АРҚА СҮЙЕП, ШЕП ҚҰРДЫ',null,win(t,L[5]+3.8,L[6]-.2));
  M(520,640,-110,'МӘЛИК ИБН ЗАФИЛА',RED,win(t,T.foe2+.2,T.hit-.2),'Ғассан қолбасшысы');
  M(745,1000,105,'ҚҰТБА ИБН ҚАТАДА (р.а.)',GRN,win(t,L[5]+3.2,L[6]-.1),'Оң қанат');M(290,1000,105,'АБАЯ ИБН МӘЛИК (р.а.)',GRN,win(t,L[5]+5.6,L[6]-.1),'Сол қанат');
  M(455,898,120,'ЗӘЙД ИБН ХАРИСА (р.а.)',t>T.z?'#cfd6d0':GRN,win(t,L[6]+1.7,L[7]-.05),t>T.z?'Шаһид болды':'Туды ұстап, алда соғысты',24);
  M(520,900,125,'ЖАҒФАР ИБН ӘБУ ТӘЛІП (р.а.)',t>T.j+.1?'#cfd6d0':GRN,win(t,L[7]+.05,L[8]-.1),t>T.j+.1?'Шаһид болды':t>L[7]+6.2?'Туды кеудесіне қысты':t>L[7]+4.8?'Екі қолынан айырылды':t>L[7]+1.8?'Туды сол қолымен ұстады':'Туды алды',24);
  {const p=pos(T.kh,t);M(p[0],p[1],90,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,L[6]+1.9,T.c9-.2),'Қатардағы жауынгер',22)}
  tag(540,430,'ТОҚСАННАН АСТАМ ЖАРАҚАТ','Ибн Омардың (р.а.) риуаяты · Бұхари',win(t,L[7]+9.2,L[8]-.1));
  M(590,905,120,'АБДУЛЛА ИБН РАУАХА (р.а.)',t>T.a?'#cfd6d0':GRN,win(t,L[8]+.1,T.c9-.2),t>T.a?'Шаһид болды':'Туды алды',24)}
 else if(t<T.c10){const e=T.c10-.3;G(560,1340,'МӘДИНА',null,win(t,T.c9+.3,L[9]+4));tag(540,430,'ПАЙҒАМБАРЫМЫЗ ﷺ ХАБАР БЕРДІ','Хабаршы келмей тұрып · Бұхари',win(t,L[9]+1.6,L[9]+7.4));tag(540,430,'«КӨЗДЕРІНЕН ЖАС АҒЫП ТҰРДЫ»','Әнәстің (р.а.) риуаяты · Бұхари',win(t,L[9]+7.6,e));
  [[300,'ЗӘЙД (р.а.)',0],[540,'ЖАҒФАР (р.а.)',.45],[790,'АБДУЛЛА (р.а.)',.9]].forEach(([x,s,d])=>G(x,913,s,'шаһид',win(t,L[9]+3.7+d,e)))}
 else if(t<T.c14){
  M(560,918,100,'САБИТ ИБН АРҚАМ (р.а.)',GRN,win(t,L[10]+.2,L[10]+6),t<L[10]+2?'Бәдірге қатысқан сахаба':'Туды Халидке ұсынды',24);
  {const p=pos(T.kh,t),A1=win(t,L[10]+2.2,T.take-.7);M(p[0],p[1],90,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,A1,null,22);M(p[0],p[1],t<T.take?90:t<T.sw-.3?115:-130,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,Math.max(t>L[10]+6.4?win(t,L[10]+6.5,T.out-.2):0,win(t,T.back+.7,T.c14-.2)),t<T.push?'Жаңа қолбасшы':t<T.out?'Шабуылды өзі бастады':t>T.go+.4?'Әскерді аман алып шықты':t>T.sw-.3?'Жаңа шеп құрды':'Шайқасты тоқтатты',24);
   tag(540,1290,'«СЕН ЛАЙЫҚТЫРАҚСЫҢ»','Халидтің жауабы',win(t,L[10]+4,L[10]+6.6))}
  {const a=win(t,T.push,T.push+2.6);for(const x of[300,740])fat(P(line(x,915,x,835,Math.max(.2,ss(T.push,T.push+2,t)))),a*.9,18)}
  {const a=win(t,L[11]+3,L[12]-.2);if(a>0){A(a);g.fillStyle='rgba(8,8,10,.93)';g.fillRect(300,1190,480,148);A(1);for(let i=0;i<9;i++)sword(360+i*45,1232,cl((t-L[11]-3.5-i*.2)/.25),a);A(a);txt('ТОҒЫЗ ҚЫЛЫШ СЫНДЫ',540,1302,23,'#fff','center');txt('Бұхари',540,1327,17,'#d8d8d8','center','normal');A(1)}}
  {const p=pos(T.kh,t);M(p[0],p[1],-140,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,T.meet,T.back-.4),null,22)}
  duelNames(t,T.D);tag(540,390,'ҚОЛБАСШЫМЕН ЖЕКПЕ-ЖЕК',null,win(t,T.out+.3,T.back-.4));
  {const a=win(t,T.back+.5,L[13]-.1);for(const x of[260,520,780])fat(P(line(x,720,x,590,Math.max(.2,ss(T.back,T.back+1.1,t)))),a*.95,20)}
  {const a=win(t,T.sw-.2,T.sw2+.2),q=ss(T.sw,T.sw2-.4,t);route(P([[735,1070],[520,1150],[305,1070]]),q,a,'#7fd8d4',15);route(P([[305,950],[520,905],[735,950]]),q,a,'#b9dc6a',15);G(mix(735,305,q),1195,'ОҢ ҚАНАТ',null,a);G(mix(305,735,q),890,'СОЛ ҚАНАТ',null,a)}
  M(520,500,-90,'«КӨМЕК КЕЛДІ!»',RED,win(t,L[13]+4.6,T.go+.6),'Жау осылай ойлады');
  {const a=win(t,T.go+.2,T.c14-.2);for(const x of[250,790])route(P([[x,1090],[x,1180],[mix(x,540,.1),1270]]),ss(T.go+.3,T.go+2.4,t),a,undefined,18)}
  tag(540,640,'ОН ЕКІ ШАҺИД','Мута шайқасындағы мұсылмандардың шығыны',win(t,L[14]+.1,T.c14-.2))}
 else{const q=.35+ss(T.c14,T.c14+7,t)*.55,p=along(MD.ret,q-.02);G(560,1290,'МӘДИНА',null,win(t,T.c14+.3,L[14]+5));
  M(p[0],p[1]-6,110,'ХАЛИД ИБН УӘЛИД (р.а.)',GRN,win(t,T.c14+.3,E-.2),'Алланың қылыштарының бірі',24);
  tag(690,420,'«ОЛАР ҚАШҚАНДАР ЕМЕС»','«ИншаАлла, қайта шабуылдайтындар» · Ибн Һишам',win(t,L[14]+4.6,L[14]+8.5));
  tag(690,420,'ТУДЫ ЖЕРГЕ ТҮСІРМЕ, АЛЛАҒА СҮЙЕН',null,win(t,L[14]+8.8,E-.1))}}
