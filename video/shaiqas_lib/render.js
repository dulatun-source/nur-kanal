// node render.js <папка битвы> stills 5,20 | node render.js <папка битвы> video out.mp4 (PARTS=0,1 — только эти куски)
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const root=path.resolve(__dirname,'../..'),FPS=30;
(async()=>{const s=http.createServer((q,r)=>{try{r.end(fs.readFileSync(path.join(root,decodeURIComponent(q.url.split('?')[0]))))}catch{r.statusCode=404;r.end()}}).listen(0);const url=`http://127.0.0.1:${s.address().port}/video/${process.argv[2]}/src/map.html`;
const b=await chromium.launch();const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(url);const T=await p.evaluate(()=>ready);return[p,T]};
const shot=(p,t)=>p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.93).slice(23)},t).then(x=>Buffer.from(x,'base64'));
const[m,a]=process.argv.slice(3),TMP=process.env.TMPD||'/tmp';
if(m=='stills'){const[p]=await open();for(const t of a.split(','))fs.writeFileSync(`${TMP}/s_${t}.jpg`,await shot(p,+t))}
else{const N=4,seg=[];await Promise.all([...Array(N).keys()].map(async i=>{const[p,T]=await open(),n=Math.round(T*FPS),f0=Math.floor(n*i/N),f1=Math.floor(n*(i+1)/N),o=`${TMP}/seg${i}.mp4`;seg[i]=o;if(process.env.PARTS&&!process.env.PARTS.split(',').includes(''+i))return; // PARTS=0,1 — только эти четверти
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-preset','fast','-crf','20','-threads','1','-pix_fmt','yuv420p',o]);const done=new Promise(r=>ff.on('close',r));for(let f=f0;f<f1;f++)if(!ff.stdin.write(await shot(p,f/FPS)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await done}));
fs.writeFileSync(`${TMP}/l.txt`,seg.map(x=>`file '${x}'`).join('\n'));execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',`${TMP}/l.txt`,'-c','copy',a])}
await b.close();s.close()})();
