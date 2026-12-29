c=TL['lines'] if 'TL' in globals() else __import__('json').load(open('timeline.json'))['lines'];sn=lambda i,j:c[i]['t']+c[i]['c'][j][0]
march(L[0]-.3,L[0]+7.6,.055,9);march(L[1],L[1]+6,.045,7);horn(L[1]+.6);march(L[1]+1,L[3]+1.6,.06,11);gallop(sn(1,1),L[3]+.8,.03,5)
arrows(sn(3,1)-.2,L[4]+1.1,.13);march(L[4],L[4]+1.8,.05,9);march(sn(4,1)-1.4,L[4]+6.2,.06,12);horn(sn(4,1)-.2)
gallop(L[5]+.3,L[5]+2.1,.035,1);gallop(L[5]+8.4,L[6]+.9,.03,1);arrows(L[6]+.2,L[6]+6.9,.1)
for i in range(3):
    a=L[7]+2.5+i*2.1;add(a,thud(70,.4,.16));add(a+.02,band(int(.5*S),200,900)*np.hanning(int(.5*S))*.02);add(a+1.15,thud(48,.6,.2));add(a+1.15,band(int(.5*S),300,2500)*np.exp(-np.arange(int(.5*S))/S*9)*.03)
march(sn(8,1),L[9]-.2,.04,5);arrows(sn(8,1)+1.4,L[9],.24);f=sn(9,1)-.3;arrows(f,f+2.6,.13);march(f,f+2,.045,6)
fx+=band(N,500,5000)*env([(0,0),(L[9]+.8,0),(L[9]+1.8,.02),(L[10]+.4,.012),(L[10]+1.6,0),(E,0)])
for i in range(7): add(L[9]+.3+i*.24,clang(.018))
march(L[10]+1,L[10]+6.4,.025,4)
for i in range(16): add(L[11]+.6+i*.33,thud(150,.12,.07));add(L[11]+.6+i*.33,band(int(.12*S),900,4000)*np.exp(-np.arange(int(.12*S))/S*40)*.03)
at=sn(12,2)+.5;march(at-2,at+.8,.055,9);arrows(at-.1,at+3,.09);march(at+2.4,at+4.6,.045,7)
march(L[13]+.1,sn(13,2),.06,12);march(sn(13,2),sn(13,2)+4,.05,9);gallop(sn(13,3)-.4,L[14]-.2,.035,1);march(L[14]+.3,L[14]+5,.03,6)
roar([(0,0),(sn(3,1)-.2,0),(sn(3,1)+.6,.018),(L[4]+1,.01),(L[4]+2,0),(L[6],0),(L[6]+1,.014),(L[7]-.4,.008),(L[7]+.4,0),(L[9],.003),(L[9]+1.5,.024),(L[10]-.4,.01),(L[10]+.6,0),(at-1,0),(at+.6,.026),(at+3,.012),(at+4.4,0),(E,0)])
