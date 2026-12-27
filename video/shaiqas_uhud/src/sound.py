adv,hit,rout=L[2]+.2,L[2]+2.4,L[2]+7.2
ride,rear,press,fall,safe=L[4]+3.7,L[4]+7.6,L[5]+1.2,L[5]+3.2,L[6]+.6
march(L[0]+3,L[0]+7.5);march(L[1]+.6,L[1]+4,.03,3);march(adv,hit,.06,6);march(press-.8,press+1,.06,6)
roar([(0,0),(hit-1,0),(hit+.5,.032),(rout,.03),(rout+2,.008),(ride,.006),(rear,.03),(press+1,.042),(safe,.03),(safe+3,.004),(E,0)])
gallop(ride,rear+.8,.05,14)
swords(hit,rout,7,.014);swords(rear,safe,8,.015)
arrows(adv+.3,rout);arrows(ride+1.6,rear+.6);arrows(fall+1,safe+.4)
horn(ride-.4)
