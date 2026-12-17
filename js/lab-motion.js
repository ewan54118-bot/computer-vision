// Independent visual examples. The experimental inputs, canvas and playback are untouched.
(() => {
'use strict';
const W=532,H=140, mint='#bafb89',ice='#68e3ed',amber='#ffc56f',lilac='#c2aeff',white='#effaff';
const words={
 imaging:['Sobel · 边缘提取','Sobel · Edge response'],
 features:['Harris · 同名角点','Harris · Correspondences'],
 classification:['卷积与最大池化','Convolution & max pooling'],
 segmentation:['SLIC · 超像素边界','SLIC · Superpixels'],
 detection:['NMS · 候选框筛选','NMS · Box suppression'],
 recognition:['余弦相似度 · 二维示意','Cosine · 2D example'],
 tracking:['Kalman · 轨迹估计','Kalman · Trajectory']
};
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const tr=(cn,en)=>document.documentElement.lang==='en'?en:cn;
const tau=2*Math.PI;
function layer(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 return c.getContext('2d',{willReadFrequently:true});
}
function scene(id,g,images){
 function line(pts,col,w=1){
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.stroke();
 }
 function circle(x,y,r,col,stroke=false){
  g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=g.strokeStyle=col;g.lineWidth=1.4;stroke?g.stroke():g.fill();
 }
 function glow(x,y,r,col){
  g.save();g.shadowColor=col;g.shadowBlur=16;circle(x,y,r,col);circle(x,y,r+4,col,true);g.restore()
 }
 function tag(x,y,s,col=mint,right=false){
  g.font='600 13px system-ui, sans-serif';
  const w=g.measureText(s).width+16;if(right)x-=w;
  g.fillStyle='#081720e8';g.beginPath();g.roundRect(x,y,w,23,5);g.fill();
  g.fillStyle=col;g.fillText(s,x+8,y+16)
 }
 function sweep(x){
  const fade=g.createLinearGradient(x-38,0,x,0);
  fade.addColorStop(0,'#aefbf000');fade.addColorStop(1,'#afffeb54');
  g.fillStyle=fade;g.fillRect(x-38,0,38,H);line([[x,0],[x,H]],white,1.6);
 }
 const grid=()=>{
  for(let x=0;x<W;x+=20)line([[x,0],[x,H]],'#89deff14');
  for(let y=0;y<H;y+=20)line([[0,y],[W,y]],'#89deff14');
 };
 if(id==='imaging'||id==='segmentation'){
  const edge=id==='imaging',w=380,h=100,src=layer(w,h),dst=layer(w,h);
  src.drawImage(images.road,0,-72,w,w*images.road.height/images.road.width);
  const data=src.getImageData(0,0,w,h).data;
  const r=edge?CV.process(data,w,h,{op:'sobel',noise:0}):CV.slic(data,w,h,105,14,4);
  const pixels=new Uint8ClampedArray(r.data);
  for(let i=0;i<w*h;i++){
   const j=4*i;
   if(edge){
    const v=pixels[j]/255;
    pixels[j]=7+v*151;pixels[j+1]=21+v*233;pixels[j+2]=32+v*183;
   }else if((i%w&&r.labels[i]!==r.labels[i-1])||(i>=w&&r.labels[i]!==r.labels[i-w])){
    pixels.set([194,250,128],j)
   }else{
    pixels[j]*=.7;pixels[j+1]*=.86;pixels[j+2]*=.95
   }
  }
  dst.putImageData(new ImageData(pixels,w,h),0,0);
  return t=>{
   const x=W*(.5-.44*Math.cos(t*tau));
   g.drawImage(src.canvas,0,0,W,H);g.save();g.beginPath();g.rect(0,0,x,H);g.clip();g.drawImage(dst.canvas,0,0,W,H);g.restore();
   sweep(x);tag(10,10,edge?'SOBEL  /  ∇I':'SLIC  /  '+r.count,edge?ice:mint);tag(W-10,10,tr('原图','Input'),white,true);
  }
 }
 if(id==='features'){
  const c=layer(244,H),im=images.tower;
  c.drawImage(im,0,0,244,H);
  const pts=CV.harris(c.getImageData(0,0,244,H).data,244,H,75).filter(v=>v.x>24&&v.x<215&&v.y>18&&v.y<125);
  const selected=[];for(const v of pts)if(selected.length<9&&selected.every(q=>Math.hypot(v.x-q.x,v.y-q.y)>22))selected.push(v);
  return t=>{
   const dx=14,dy=6;
   g.save();g.globalAlpha=.66;g.drawImage(c.canvas,0,0);g.drawImage(c.canvas,288+dx,dy);g.restore();
   for(const [i,{x,y}] of selected.entries()){
    const col=[ice,mint,amber,lilac][i%4],xx=x+288+dx,yy=y+dy,u=(t*2+i/selected.length)%1;
    line([[x,y],[xx,yy]],col+'aa',1.15);
    for(const [a,b] of [[x,y],[xx,yy]]){circle(a,b,4,'#10232b');circle(a,b,4,col,true)}
    glow(x+(xx-x)*u,y+dy*u,2,col)
   }
   tag(10,9,tr('参考图','Reference'),ice);tag(W-10,9,tr('构造平移','Shift')+'  +14, +6 px',mint,true)
  }
 }
 if(id==='detection'){
  const boxes=[[.635,.55,.118,.17,.94],[.65,.565,.125,.17,.79],[.813,.53,.157,.215,.89],[.825,.545,.158,.22,.62]].map(([x,y,w,h,score],i)=>({x,y,w,h,score,id:i,label:'car'}));
  const result=CV.nms(boxes,.4,.45),im=images.road;
  return t=>{
   const step=Math.min(2,Math.floor(t*3)),scale=720,ht=scale*im.height/im.width;
   g.drawImage(im,-188,73-.625*ht,scale,ht);
   g.fillStyle='#05132b30';g.fillRect(0,0,W,H);
   if(step===0)grid();
   for(const b of boxes){
    const keep=result.keep.includes(b);if(!keep&&step===2)continue;
    const x=scale*b.x-188,y=73+(b.y-.625)*ht;
    const col=keep?mint:step? '#ff8873':amber;
    g.save();g.lineWidth=2;g.strokeStyle=col;
    if(!keep)g.setLineDash([5,3]);g.strokeRect(x,y,b.w*scale,b.h*ht);g.restore();
    tag(x,keep?y-24:Math.min(H-26,y+b.h*ht+1),b.score.toFixed(2),col)
   }
   if(!step)sweep(t*3*W);
   tag(10,10,[tr('候选框','Candidates')+'  04','IoU  '+CV.iou(boxes[0],boxes[1]).toFixed(2)+' > 0.45',tr('保留','Kept')+'  02 / 04'][step],step===1?amber:mint)
  }
 }
 if(id==='classification'){
  const d=layer(24,24);d.strokeStyle='white';d.lineWidth=3;d.lineJoin='round';d.lineCap='round';
  d.beginPath();d.moveTo(5,5);d.lineTo(19,5);d.lineTo(8,20);d.stroke();
  const src=CV.gray(d.getImageData(0,0,24,24).data),res=CV.convolve(src,24,24,[-1,0,1,-2,0,2,-1,0,1]).map(Math.abs);
  const pooled=series(144,i=>{const j=48*Math.floor(i/12)+2*(i%12);return Math.max(res[j],res[j+1],res[j+24],res[j+25])});
  function map(arr,x,n,col,max){
   const k=108/n;
   for(let i=0;i<arr.length;i++){
    g.globalAlpha=.09+.91*Math.min(1,arr[i]/max);g.fillStyle=col;g.fillRect(x+i%n*k,7+Math.floor(i/n)*k,k-.55,k-.55)
   }g.globalAlpha=1;
  }
  return t=>{
   grid();map(src,30,24,white,255);map(res,212,24,ice,1020);map(pooled,394,12,mint,1020);
   const row=Math.min(11,Math.floor(t*12)),x=row%2?11-(t*12%1)*11:t*12%1*11,y=7+row*9;
   for(const a of [30,212,394]){
    g.strokeStyle=amber;g.lineWidth=1.8;g.strokeRect(a+Math.floor(x)*9,y,9,9)
   }
   for(const a of [138,320]){
    line([[a,y+5],[a+74,y+5]],amber,1.3);glow(a+74*(t*12%1),y+5,2,amber)
   }
   tag(37,115,tr('输入','Input')+'  24×24',white);tag(210,115,'|Sobel X|  3×3',ice);tag(386,115,tr('最大池化','Max pool')+'  2×2',mint)
  }
 }
 if(id==='recognition'){
  return t=>{
   grid();const a=.85+.8*Math.cos(t*tau),sim=Math.cos(a),col=sim>=.82?mint:amber;
   const coord=(angle,r=54)=>[115+r*Math.cos(angle),70-r*Math.sin(angle)];
   for(const r of [25,54])circle(115,70,r,'#385361',true);
   line([[36,70],[196,70]],'#486878');line([[115,7],[115,133]],'#486878');
   for(const [angle,color] of [[0,ice],[a,col]]){line([[115,70],coord(angle)],color,2);glow(...coord(angle),3,color)}
   line(series(31,i=>coord(a*i/30,25)),col,2);
   tag(10,9,'θ  '+Math.round(a*180/Math.PI)+'°',col);
   textMetric('cos θ',sim.toFixed(3),col);
   g.fillStyle='#334952';g.fillRect(245,91,246,7);g.fillStyle=col;g.fillRect(245,91,246*(1+sim)/2,7);
   line([[469,84],[469,105]],white,1.5);
   tag(238,109,sim>=.82?tr('通过','Accept'):tr('拒绝','Reject'),col);tag(502,109,'τ  0.82',white,true)
  }
 }
 const {frames}=CV.kalman({noise:12,q:1,r:144,occlusion:false});
 const xy=([x,y])=>[12+x*.68,70+(y-155)*.52];
 return t=>{
  grid();
  const i=Math.min(179,Math.floor(t*180));
  const past=frames.slice(0,i+1);
  line(frames.map(v=>xy(v.truth)),'#81bbc088',1.5);
  past.forEach(v=>circle(...xy(v.obs),1.8,'#ffb878b0'));
  line(past.map(v=>xy(v.est)),mint,2.6);const a=xy(frames[i].est),b=xy(frames[i].obs);
  line([a,b],white);glow(...a,3.5,mint);circle(...b,3,amber);
  tag(10,8,tr('观测','Observed'),amber);tag(99,8,tr('卡尔曼估计','Kalman'),mint);
  tag(520,8,String(i+1).padStart(3,'0')+' / 180',white,true)
 };
 function textMetric(label,value,col){
  g.fillStyle=white;g.font='600 19px monospace';g.fillText(label,245,61);
  g.fillStyle=col;g.font='bold 40px monospace';g.fillText(value,339,65)
 }
}
let cleanup=()=>{};
function mount(id,images){
 cleanup();
 const intro=document.querySelector('#main .page-intro');
 if(!intro||!words[id])return;
 const block=document.createElement('div');
 block.className='motion';block.dataset.originalContent='';
 block.innerHTML='<canvas width="1064" height="280" role="img"></canvas><div class="motion-bar"><button type="button"></button><span></span><input type="range" min="0" max="1000" step="1"></div>';
 const canvas=block.querySelector('canvas'),ctx=canvas.getContext('2d'),play=block.querySelector('button'),slider=block.querySelector('input');
 ctx.scale(2,2);
 let draw;
 try{draw=scene(id,ctx,images)}catch(error){console.warn('Lab preview unavailable',error);return}
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,t=.25,last=0,frame;
 const duration=id==='classification'?14000:10000;
 function paint(){
  ctx.fillStyle='#0b1b25';ctx.fillRect(0,0,W,H);draw(t);
  slider.value=Math.round(t*1000);slider.style.setProperty('--pos',100*t+'%');
 }
 function tick(now){
  if(!last)last=now;
  if(now-last>=33){
   t=(t+Math.min(now-last,100)/duration)%1;last=now;
   if(!document.querySelector('dialog[open]'))paint()
  }
  frame=requestAnimationFrame(tick)
 }
 function update(){
  cancelAnimationFrame(frame);last=0;
  const name=tr(...words[id]),label=paused?tr('播放','Play'):tr('暂停','Pause');
  block.querySelector('span').textContent=name;canvas.setAttribute('aria-label',name);
  slider.setAttribute('aria-label',name+tr(' 动画进度',' progress'));
  play.title=label;play.setAttribute('aria-label',label+' · '+name);
  play.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="'+(paused?'M5 2L18 10L5 18Z':'M4 3h4v14H4zM12 3h4v14h-4z')+'"/></svg>';
  paint();
  if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 play.onclick=()=>{paused=!paused;update()};
 slider.oninput=()=>{paused=true;t=slider.value/1000;update()};
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()});
 intro.classList.add('lab-intro');intro.append(block);observer.observe(block);
 document.addEventListener('visibilitychange',update);window.addEventListener('vision-preferences-change',update);update();
 cleanup=()=>{
  visible=false;observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',update);
  window.removeEventListener('vision-preferences-change',update);block.remove();intro.classList.remove('lab-intro');cleanup=()=>{}
 }
}
window.LabMotion={mount,stop:()=>cleanup()};
})();
