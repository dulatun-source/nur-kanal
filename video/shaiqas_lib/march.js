// Поход: верблюды, колонны на дорогах
// верблюд сбоку, смотрит вправо; r: 'l' тюки | 'm' всадник | ''
const camel=(f,r,v)=>cv(x=>{shadow(x,26,15);const g0=[4,1,-4,-1][f%4],a=['#b98a52','#a3763f','#caa069'][v],b=['#7d5628','#6b4820','#93693a'][v],d=['#4a3114','#3c2710','#5c3f1e'][v];x.translate(0,[0,-1,0,-1][f%4]);
 for(const[p,s]of[[-9,1],[-6,-1],[7,-1],[10,1]]){seg(x,p,-9,p+g0*s*.7,-2,2.4,d);seg(x,p+g0*s*.7,-2,p+g0*s*1.3,5,1.9,d)}
 seg(x,-13,-14,-16,-6,1.6,d);el(x,0,-13,13.5,6,b);el(x,0,-15,12,4.4,a);el(x,-1,-19.5,6.4,5.4,a);x.strokeStyle=b;x.lineWidth=4.4;x.lineCap='round';x.beginPath();x.moveTo(11,-13);x.quadraticCurveTo(19,-10,19.5,-24);x.stroke();el(x,22,-25.5,4.6,2.5,a,.15);seg(x,18.5,-27,18,-30,1.4,b);x.lineCap='butt';
 if(r=='l'){el(x,-3,-14,7,6.5,'#7b2a1c');el(x,-3,-15,6,5,'#a8432c');el(x,5,-14,5.4,6,'#c4a15c');el(x,0,-22,7,4,'#8d6b34');seg(x,-9,-15,3,-15,1,'#e0c48a');seg(x,-3,-20,-3,-9,1,'#e0c48a')}
 if(r=='m'){poly(x,[[-8,-22],[6,-22],[8,-12],[-10,-12]],'#6d2a20');x.save();x.translate(-1,-15);x.scale(.86,.86);torso(x,'m',v,2);head(x,'m',v);x.restore()}});
const CML={};for(const r of['l','m',''])CML[r]=[0,1,2].map(v=>[0,1,2,3].map(f=>camel(f,r,v)));
// точка на сглаженном пути, доля s
function along(P,s){const c=P.c||(P.c=curve(P,1,240));const q=cl(s)*(c.length-1),i=Math.min(c.length-2,q|0),f=q-i,a=c[i],b=c[i+1];return[mix(a[0],b[0],f),mix(a[1],b[1],f),b[0]-a[0],b[1]-a[1]]}
// отряд в пути: members [вид,вариант,отставание,вбок,фаза]; col 'r'|'g' — цветная полоса под колонной и светлый контур фигур, чтобы войско не сливалось с рельефом
const TC={r:['150,18,22','255,122,104','#ffd9cf'],g:['4,112,86','92,255,206','#d2fff0'],n:['96,88,70','214,196,150','#fff0cf']},OUT=new Map();
function outl(im,col){let m=OUT.get(im);if(!m)OUT.set(im,m={});if(m[col])return m[col];const w=im.width,h=im.height,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;const x=a.getContext('2d'),y=b.getContext('2d'),r=w/64*1.15;
 x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,w,h);const D=x.getImageData(0,0,w,h);for(let i=3;i<D.data.length;i+=4)if(D.data[i]<150)D.data[i]=0;x.putImageData(D,0,0);for(let i=0;i<10;i++)y.drawImage(a,Math.cos(i*.628)*r,Math.sin(i*.628)*r);y.drawImage(im,0,0);return m[col]=b}
function party(t,P,s,mem,al,z,moving,col){if(al<=0)return;const O=[];let lo=1,hi=0,wd=0;for(const m of mem){const q=s-m[2];wd=Math.max(wd,Math.abs(m[3]));if(q<0||q>1)continue;lo=Math.min(lo,q);hi=Math.max(hi,q);const p=along(P,q),n=Math.hypot(p[2],p[3])||1;O.push([p[0]-p[3]/n*m[3],p[1]+p[2]/n*m[3],p[2],p[3],m,Math.min(1,q*30)])}
 if(col&&hi>lo){const d=Math.min((hi-lo)*.3,.012);lo+=d;hi-=d;ST(1,0,0,1,0,0);g.lineCap='round';for(const[w,c]of[[wd*2+25,`rgba(${TC[col][1]},.34)`],[wd*2+21,`rgba(${TC[col][0]},.6)`]]){A(al);g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<=40;i++){const p=along(P,mix(lo,hi,i/40));g.lineTo(p[0],p[1]-7)}g.stroke()}g.lineCap='butt';A(1)}
 O.sort((a,b)=>a[1]-b[1]);for(const[x,y,dx,dy,m,e]of O){A(al*e);const cam=m[0][0]=='c',d=cam?2:Math.abs(dx)>Math.abs(dy)*.9?2:dy<0?0:1,fl=d==2&&dx<0?-1:1,f=moving?Math.floor(t*(cam?5:7)+m[4])&3:1,im=cam?CML[m[0].slice(1)][m[1]%3][f]:SPR[m[0]][m[1]][d][f];ST(z*fl,0,0,z,x,y);g.drawImage(col?outl(im,TC[col][2]):im,-32,-52,64,64)}ST(1,0,0,1,0,0);A(1)}
