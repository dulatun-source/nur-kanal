// Фигуры воинов (косой вид сверху). Лица не прорисовываются.
// dir: 0 вверх (спиной), 1 вниз, 2 вправо (влево — зеркально); f: 0..3 шаг, 4..5 удар
const Q=4,SW=64,SH=64; // логические размеры, Q — запас чёткости
function cv(fn){const s=document.createElement('canvas');s.width=SW*Q/2;s.height=SH*Q/2;const x=s.getContext('2d');x.scale(Q/2,Q/2);x.translate(32,52);x.lineCap='round';x.lineJoin='round';fn(x);return s}
const lg=(x,x0,x1,...c)=>{const G=x.createLinearGradient(x0,0,x1,0);c.forEach((q,i)=>G.addColorStop(i/(c.length-1),q));return G};
const poly=(x,p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
const seg=(x,a,b,c,d,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
const el=(x,a,b,r,s,f,o=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,r,s,o,0,7);x.fill()};
const COL={p:[['#c81f2a','#8e0f1a','#40060b'],['#b01822','#790c15','#360508'],['#bd2a22','#861510','#3c0806'],['#98141f','#660a13','#2c0407']],
 m:[['#19a57c','#0a6d52','#04302a'],['#128a78','#075a50','#032a28'],['#2bb487','#0f7a58','#063b2b'],['#1f9a72','#0b5f49','#032a22']]};
function spear(x,sx,f,fight,dir){const s=f>=4,k=s?(f==4?-3:5):0;
 if(s&&dir==1){seg(x,sx,-18,sx-1,2+k,1.5,'#5b3a1e');poly(x,[[sx-2.4,1+k],[sx+.6,1+k],[sx-1,8+k]],'#e9eef0')}
 else if(s&&dir==0){seg(x,sx,-8,sx-1,-32-k,1.5,'#5b3a1e');poly(x,[[sx-2.6,-31-k],[sx+.6,-31-k],[sx-1,-38-k]],'#e9eef0')}
 else if(s){seg(x,-6+k,-14,20+k,-15,1.5,'#5b3a1e');poly(x,[[20+k,-17],[20+k,-13],[27+k,-15]],'#e9eef0')}
 else{seg(x,sx,1,sx+1.5,-34,1.5,'#5b3a1e');poly(x,[[sx-.4,-33],[sx+3.4,-33],[sx+1.6,-40.5]],'#e9eef0')}}
function torso(x,t,v,dir){const[a,b,c]=COL[t][v],w=dir==2?5.2:7;
 poly(x,[[-w+1,-21],[w-1,-21],[w+.6,-11],[w+1.8,-3],[-w-1.8,-3],[-w-.6,-11]],lg(x,-w-2,w+2,a,b,c));
 x.globalAlpha=.35;for(const q of[-3.5,0,3.5])if(Math.abs(q)<w-1)seg(x,q,-9,q*1.25,-3.5,.9,c);x.globalAlpha=1;
 if(t=='p'){poly(x,[[-w+2.6,-21],[w-2.6,-21],[w-2.4,-12.5],[-w+2.4,-12.5]],lg(x,-w,w,'#c9b27c','#8f7a4c','#4c3d22'));x.fillStyle='rgba(40,25,10,.45)';for(let r=0;r<4;r++)for(let q=-3;q<=3;q++)if(Math.abs(q*2+(r%2))<w-2.6)x.fillRect(q*2+(r%2)-.4,-20+r*2.3,.9,1.1)}
 seg(x,-w-.2,-11,w+.2,-11,1.6,t=='p'?'#3d2412':'#5d3c1d')}
function head(x,t,v){if(t=='p'){poly(x,[[-4.6,-27],[4.6,-27],[5.6,-20],[-5.6,-20]],lg(x,-5,5,'#a81c20','#761014','#36060a'));                     // бармица
  x.fillStyle=lg(x,-5,5,'#cfcabb','#7d776a','#322e28');x.beginPath();x.moveTo(-4.9,-26);x.quadraticCurveTo(-4.4,-32,0,-35.5);x.quadraticCurveTo(4.4,-32,4.9,-26);x.closePath();x.fill();seg(x,-4.8,-26,4.8,-26,1.3,'#b98a35');if(v==1)el(x,0,-36.5,1.6,2.6,'#c9382c')}
 else{poly(x,[[-4,-27],[4,-27],[5.2,-19.5],[-5.2,-19.5]],lg(x,-5,5,'#93845c','#5f5438','#2e2716'));                                              // платок
  el(x,0,-28,5.4,4.3,lg(x,-5,5,'#ddd0b0','#94855f','#443a24'));x.strokeStyle='rgba(110,95,65,.6)';x.lineWidth=.8;x.beginPath();x.arc(-1,-26,4.4,3.7,5.7);x.stroke();x.beginPath();x.arc(1,-25,5,3.9,5.5);x.stroke();if(v==1)el(x,0,-31.6,1.9,1.7,'#8f979b')}}
function shield(x,t,v,sx,sy,back){if(t=='p'){el(x,sx,sy,4.6,7.2,'#3a1d0d');el(x,sx-.3,sy-.3,4,6.5,lg(x,sx-4,sx+4,'#c92a24','#8a1214','#40070a'));x.strokeStyle='rgba(60,25,8,.55)';x.lineWidth=.7;for(const q of[-3.6,0,3.6])seg(x,sx-3.4,sy+q,sx+3.2,sy+q,.7,'rgba(60,25,8,.55)');el(x,sx,sy,1.5,1.7,'#eed58c')}
 else{el(x,sx,sy,5.3,5.6,'#2b1b0f');el(x,sx-.3,sy-.3,4.6,4.9,lg(x,sx-5,sx+5,v==2?'#e5dcc0':'#a9723c',v==2?'#b0a27b':'#744722','#3a2210'));x.strokeStyle='rgba(255,235,190,.35)';x.lineWidth=.7;x.beginPath();x.arc(sx,sy,3,0,7);x.stroke();el(x,sx-.2,sy-.2,1.4,1.5,'#dfe4e2')}}
const shadow=(x,l,w)=>{el(x,0,-2,w+8,10,'rgba(18,8,2,.34)');x.save();x.fillStyle='rgba(20,9,2,.62)';x.transform(1,0,.9,.38,0,0);x.beginPath();x.ellipse(4,-l/2+2,w,l/2,0,0,7);x.fill();x.restore()};
function foot(t,v,dir,f){return cv(x=>{shadow(x,30,7);const st=[2.2,0,-2.2,0][f]??1.5,c=t=='p'?'#3b2416':'#6b5234',lean=f==5?(dir==0?-2:dir==1?2:3):0;x.translate(dir==2?lean:0,dir==2?0:lean);
 if(dir==2){seg(x,-1,-4,-1+st*1.5,2,2.6,c);seg(x,1,-4,1-st*1.5,2,2.6,c)}else{seg(x,-2.8,-4,-2.8,1.5+st*.7,2.7,c);seg(x,2.8,-4,2.8,1.5-st*.7,2.7,c)}
 if(dir==0)shield(x,t,v,-6.5,-13);if(dir!=1)spear(x,dir==2?2:7.5,f,0,dir);torso(x,t,v,dir);
 const[a,b,cc]=COL[t][v];seg(x,dir==2?0:6,-19,dir==2?4:8,-12.5,3,b);if(dir!=2)seg(x,-6,-19,-8,-13,3,a);
 if(t=='m'&&dir==0&&v!=3)poly(x,[[-5.4,-21],[5.4,-21],[6.6,-5],[-6.6,-5]],lg(x,-6,6,COL.m[v][0],COL.m[v][1],COL.m[v][2]));
 head(x,t,v);if(dir==1)spear(x,-7.5,f,0,dir);if(dir!=0)shield(x,t,v,dir==2?4.5:6,-12.5)})}
function horse(v,dir,f,rt='m'){const[h0,h1,h2]=[['#8a5a34','#5f3a1e','#2f1b0d'],['#b98d5e','#8a6238','#4a3119'],['#5a4334','#34251b','#17100b'],['#e2dccf','#b7ad9b','#6d6456']][v],g=[4,1.5,-4,-1.5][f%4];
 return cv(x=>{shadow(x,30,dir==2?15:9);x.translate(0,[0,-1.6,0,-1][f%4]);const mane=v==3?'#8b8272':'#17100a';
 const rider=(dx,dy)=>{x.save();x.translate(dx,dy);x.scale(.86,.86);if(dir==0)shield(x,rt,0,-6,-13);if(dir!=1)spear(x,7,0,0,dir);torso(x,rt,v==3?0:v,dir);poly(x,[[-5,-21],[5,-21],[7+g*.3,-6],[-7+g*.3,-6]],dir==0?lg(x,-6,6,...COL[rt][v==3?1:v]):'rgba(0,0,0,0)');head(x,rt,v);if(dir==1)spear(x,-7,0,0,dir);if(dir!=0)shield(x,rt,v,dir==2?3:5.5,-13);x.restore()};
 if(dir==2){for(const[a,s]of[[-9,1],[-6,-1],[8,-1],[11,1]]){seg(x,a,-9,a+g*s*.9,-3,2.8,h2);seg(x,a+g*s*.9,-3,a+g*s*1.5,3,2.1,h2)}
  x.strokeStyle=mane;x.lineWidth=3;x.beginPath();x.moveTo(-13,-14);x.quadraticCurveTo(-20,-15,-21,-5+g*.4);x.stroke();
  el(x,0,-12.5,14,6.2,h1);el(x,-1,-14.5,12,3.6,h0);poly(x,[[8,-17],[13,-9],[20,-21],[16,-26]],h1);poly(x,[[15,-27],[20,-25],[27,-18],[24.5,-15.5],[17,-20]],h1);poly(x,[[15.5,-27],[17,-31],[18.6,-26]],h1);seg(x,9,-18,15.5,-27,2.6,mane);
  poly(x,[[-6,-18.5],[5,-18.5],[6,-10],[-7,-10]],'#7b1f1a');rider(-.5,-13)}
 else if(dir==0){for(const s of[-1,1]){seg(x,4.4*s,-6,4.4*s,3+g*s*.8,3,h2)}poly(x,[[-3,-22],[3,-22],[2.6,-31-g*.2],[-2.6,-31-g*.2]],mane);el(x,0,-10,7.2,8.6,lg(x,-7,7,h0,h1,h2));rider(0,-13);x.strokeStyle=mane;x.lineWidth=3.6;x.beginPath();x.moveTo(0,-11);x.quadraticCurveTo(g*.6,-4,g*.9,1);x.stroke()}
 else{for(const s of[-1,1])seg(x,4*s,-6,4*s,4+g*s*.8,3,h2);el(x,0,-9,7,8.6,lg(x,-7,7,h0,h1,h2));rider(0,-13);poly(x,[[-4,-15],[4,-15],[3,1],[-3,1]],lg(x,-4,4,h0,h1,h2));el(x,0,3,3.4,4,h0);el(x,0,5.4,2.4,1.8,h2);seg(x,-5.5,-9,5.5,-9,2,'#7b1f1a');seg(x,0,-15,0,-5,2,mane);poly(x,[[-3.6,-14],[-2,-18],[-1,-14]],h1);poly(x,[[3.6,-14],[2,-18],[1,-14]],h1)}})}
const SPR={p:[],m:[],h:[],q:[]};for(let v=0;v<4;v++)for(const k of'pmhq'){SPR[k][v]=[0,1,2].map(d=>[0,1,2,3,4,5].map(f=>k=='h'||k=='q'?horse(v,d,f%4,k=='q'?'p':'m'):foot(k,v,d,f)))}
