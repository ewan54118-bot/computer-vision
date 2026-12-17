(() => {
'use strict';
const L=window.StudioL, T=(cn,en)=>L([cn,en]);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dlg=document.createElement('dialog');
dlg.id='pr-dialog';
dlg.setAttribute('aria-labelledby','pr-name');
document.body.append(dlg);
const get=q=>dlg.querySelector(q);
const formulas={
 efficient0:'p(c) = softmax(W · GAP(F) + b)ᶜ',efficient2:'p(c) = softmax(W · GAP(F) + b)ᶜ',
 'pose-lite':'θ = acos((u·v) / (‖u‖ ‖v‖))','pose-full':'θ = acos((u·v) / (‖u‖ ‖v‖))',
 'face-ssd':'d = √Σᵢ(aᵢ − bᵢ)²','face-tiny':'d = √Σᵢ(aᵢ − bᵢ)²',
 global:'A = softmax(QKᵀ / (√d × T))',window:'A = softmax(QKᵀ / (√d × T) + mask)',
 selfie:'label(x,y) = argmaxᶜ p(c | x,y)',dce:'x′ = x + αx(1 − x)',hog:'H[k] = Σᵢ |∇Iᵢ| · vote(θᵢ,k)'
};
function show(btn){
 const {lab,principle:id}=btn.dataset, key=lab+'/'+id;
 const a=STUDIO_CATALOG[lab].find(m=>m.id===id),profile=STUDIO_TEACHING.profiles[key];
 const [simple,tech]=PrincipleCopy[key],stage=profile.stages[1];
 const model=/^(efficient|face-|pose-|selfie|deeplab)/.test(id);
 const formula=formulas[id]||a.formula;
 const follow={
  imaging:['图像更清晰，信噪比一定更高吗？','增强会主动改变亮度，而信噪比衡量与参考图的差异。还要检查边缘、噪点和亮部细节。','Does a clearer image guarantee higher PSNR?','Enhancement can change brightness. Inspect edges, noise and highlight detail alongside PSNR.'],
  features:['匹配点多就一定更准吗？','重复窗格可能整排错配。用已知位移测误差，才能区分匹配数量与定位精度。','Do more matches imply better alignment?','Repeated windows can shift an entire row of matches. Check displacement against ground truth.'],
  classification:['怎样证明分类更准确？','特征图只展示响应。用相同的标注测试集比较预测类别和真值，单张图片的分数不足以评价准确率。','How do we compare accuracy?','Evaluate predicted classes on the same labeled test set. One confidence score is insufficient.'],
  segmentation:['区域越少，分割越好吗？','颜色簇、超像素和语义类别含义不同。先看任务，再检查边界或与标注的重合度。','Are fewer regions better?','Color clusters, superpixels and semantic classes differ. Evaluate boundaries or overlap according to the task.'],
  detection:['为什么少一个框未必更好？','两个重叠框可能属于同一辆车，也可能属于相邻车辆。需要真值框来检查重复检测与漏检。','Does one fewer box mean better detection?','Overlapping boxes can be duplicates or adjacent cars. Check against annotated objects.'],
  recognition:['相似度高就能认定同一人吗？','需要用同人和异人样本校准阈值，核对误接受与误拒绝。图像特征相近不能单独证明身份。','Does similarity establish identity?','Calibrate the threshold on genuine and impostor pairs. Check false accepts and false rejects.'],
  tracking:id.startsWith('pose')?['点越多，角度就越准吗？','可见度不等于定位精度。检查髋、膝、踝是否可靠，并考虑相机视角。','Do more visible points ensure accuracy?','Check hip, knee and ankle locations as well as camera perspective.']:['轨迹越平滑就越准吗？','转弯时过度平滑容易滞后。应比较真实位置误差，同时考虑能否使用未来帧。','Is smoother always more accurate?','Smoothing can lag turns. Compare position error and availability of future frames.']
 }[lab];
 dlg.innerHTML=`<header><div><small>${T('算法原理','Principles')}　/　${esc(L(a.source))}</small>
 <h2 id="pr-name">${esc(L(a.name))}</h2></div><button class="pr-close" aria-label="${T('关闭','Close')}" autofocus>×</button></header>
 <div class="pr-content"><div class="pr-layout"><section><b>${T('直观理解','Intuition')}</b><p>${esc(T(simple,L(a.meaning)))}</p>
 <b>${T('原理与公式','Mechanism and formula')}</b><code>${esc(formula)}</code><p>${esc(T(tech,L(stage.body)))}</p>
 <b>${T(follow[0],follow[2])}</b><p>${T(follow[1],follow[3])}</p></section>
 <section class="pr-demo"><div class="pr-row"><strong>${model?T('机制示意 · 非模型预测','Concept · no inference'):T('交互演示 · 独立样例','Interactive example')}</strong><button class="pr-reset">${T('重置','Reset')}</button></div>
 <canvas width="672" height="344" role="img"></canvas><div class="pr-row"><label for="pr-range"></label><output for="pr-range"></output></div>
 <input id="pr-range" type="range" min="0" max="100" value="50"><div class="pr-result"></div></section></div>
 <section><b>${T('回到实验，如何判断效果？','What to check in the full experiment')}</b><p>${esc(L(a.observe))} ${esc(L(a.limit))}</p></section>
 <details><summary>${T('展开计算步骤与实现细节','Calculation steps and implementation')}</summary>${profile.stages.map(st=>`<p><b>${esc(L(st.title))}</b></p><ol>${st.steps.map(v=>`<li>${esc(L(v))}</li>`).join('')}</ol>`).join('')}<code>${esc(profile.code)}</code></details></div>`;
 get('.pr-close').onclick=()=>dlg.close();
 const slider=get('input'), canvas=get('canvas');
 const update=()=>{
  const [label,value,result]=draw(canvas,lab,id,+slider.value/100);
  get('label').textContent=label;get('output').textContent=value;get('.pr-result').textContent=result;
  canvas.setAttribute('aria-label',result);
 };
 slider.oninput=update;
 get('.pr-reset').onclick=()=>{slider.value=50;update()};
 update();dlg.showModal();dlg.scrollTop=0;
}
document.addEventListener('click',e=>{const btn=e.target.closest('.principle-open');if(btn)show(btn)});
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
window.addEventListener('hashchange',()=>dlg.close());
const green='#b9f578',blue='#71cafa',gold='#ffc676',white='#edf6ff';
function draw(canvas,route,id,u){
 const c=canvas.getContext('2d'),A=StudioAlgorithms;
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,336,172);
 function text(x,y,v,col=white){c.fillStyle=col;c.font='bold 13px system-ui';c.fillText(v,x,y)}
 function path(points,col,width=2){c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 function dot(x,y,col=green){c.beginPath();c.arc(x,y,5,0,2*Math.PI);c.fillStyle=col;c.fill()}
 function box(x,y,w,h,col){c.lineWidth=2;c.strokeStyle=col;c.strokeRect(x,y,w,h)}
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),f=n=>n.toFixed(2);
 const p={strength:u,noise:12,q:1,r:144,query:27,shift:false,confidence:.4,threshold:.45};
 if(route==='detection'){
  // Preserve the road example's A/B geometry at the default position.
  const soft=id.startsWith('soft');
  const offset=soft?15:u<=.5?30*u:15+260*(u-.5);
  const a={id:'A',x:24,y:0,w:118,h:170,label:'car',score:.94},b={...a,id:'B',x:24+offset,y:15,w:125,score:.79};
  if(soft)p.confidence=(Math.round(u*60)+10)/100;
  p.strength=.5;
  const r=A.boxPost(id,[a,b],p),iou=CV.iou(a,b);
  const outline=(b,color,pad=0)=>box(b.x+pad,33+b.y*.54+pad,b.w-2*pad,b.h*.54-2*pad,color);
  outline(a,blue);outline(b,gold);
  text(24,24,'A   0.94',blue);text(220,24,'B   0.79',gold);
  r.boxes.forEach(b=>outline(b,green,3));
  text(18,153,'IoU  '+iou.toFixed(3));text(176,153,T('绿色为输出框','Green = output'),green);
  const m=r.trace[0];
  return [soft?T('最低置信度','Minimum score'):T('水平偏移','Horizontal offset'),soft?f(p.confidence):f(offset)+' px',
   (id==='fusion'?T('首个输出框左边界 ','First left edge ')+f(r.boxes[0].x)+' px':soft?'B = '+m.after.toFixed(4):(id==='diou'?'DIoU':'IoU')+' = '+m.criterion.toFixed(3)+' / τ = 0.45')+' · '+T('保留 ','Kept ')+r.boxes.length+'/2'];
 }
 if(id.startsWith('pose')){
  const deg=30+150*u,t=deg*Math.PI/180;
  const end=[152+62*Math.sin(t),85-62*Math.cos(t)];
  path([[152,23],[152,85],end],blue,5);dot(152,23);dot(152,85);dot(...end);
  c.beginPath();c.arc(152,85,23,-Math.PI/2,t-Math.PI/2);c.strokeStyle=gold;c.lineWidth=2;c.stroke();
  text(70,26,T('髋','Hip'));text(70,90,T('膝','Knee'));text(end[0]+12,end[1]+6,T('踝','Ankle'));text(246,89,f(deg)+'°',gold);
  return [T('膝关节角度','Knee angle'),f(deg)+'°',T('以膝为顶点，腿越直，夹角越接近 180°。两版使用相同几何计算。','Both models use the same geometry. A straight knee approaches 180°.')];
 }
 if(route==='tracking'){
  const rows=seq(56,i=>({truth:[80+35*Math.sin(i/7),0],obs:[80+35*Math.sin(i/7)+22*Math.sin(i*4.2),0]}));
  const adaptive=id==='kalman'||id==='rts';if(adaptive)p.r=1+350*u;
  const r=A.smoothTrack(id,rows,p);
  for(const [key,col] of [['obs','#8395ac'],['truth',blue],['est',green]])path(r.frames.map((v,i)=>[12+i*5.65,v[key][0]+10]),col,key==='est'?3:1.3);
  text(12,18,T('观测','Observed'),'#b0bece');text(118,18,T('真实位置','True'),blue);text(237,18,T('估计','Estimate'),green);
  return [adaptive?T('观测方差 R','Variance R'):T('跟随强度','Response'),adaptive?String(Math.round(p.r)):f(u),'RMSE = '+r.metrics.position_RMSE+' px · '+T('绿色越接近蓝线，定位越准。','Closer to blue means less position error.')];
 }
 if(id.startsWith('face-')){
  const rad=u*Math.PI,cs=Math.cos(rad),dist=Math.sqrt(2-2*cs);
  path([[100,126],[236,126]],blue,2);path([[168,126],[168,26]],'#344658');
  const q=[168+96*cs,126-96*Math.sin(rad)];
  path([[264,126],q],gold);path([[168,126],[264,126]],blue,4);path([[168,126],q],green,4);
  dot(...q);text(278,132,'A',blue);text(q[0]-6,q[1]-10,'B',green);
  return [T('特征方向夹角','Embedding angle'),Math.round(u*180)+'°',(id==='face-cos'?'cos θ = '+f(cs):'d = '+f(dist))+' · '+T('用二维单位向量说明 128 维特征比较。','Unit vectors illustrate 128-D matching.')];
 }
 if(id.startsWith('efficient')){
  const scores=[3*u,1.5,.5],sum=scores.reduce((s,v)=>s+Math.exp(v),0);
  scores.forEach((v,i)=>{const prob=Math.exp(v)/sum,y=24+46*i;c.fillStyle=i===0?green:blue;c.fillRect(42,y,210*prob,21);text(15,y+16,'ABC'[i]);text(258,y+16,f(100*prob)+'%')});
  return [T('类别 A 的原始分数','Class A logit'),f(scores[0]),T('仅演示两版共有的分类决策。分数经 Softmax 转为占比，总和为 1。','Both models rank classes. Softmax converts example logits to probabilities summing to 1.')];
 }
 if(id==='deeplab'||id==='selfie'){
  const deep=id==='deeplab',rate=1+Math.round(3*u);
  for(let j=0;j<9;j++)for(let i=0;i<17;i++){
   const person=(i-8)**2+(j-2)**2<=4||j>=5&&Math.abs(i-8)<=(j-3);
   const prob=person?.9-.04*Math.abs(i-8):.03+.018*i;
   const picked=deep?Math.abs(i-8)<=rate&&Math.abs(j-4)<=rate&&(i-8)%rate===0&&(j-4)%rate===0:prob>=u;
   c.fillStyle=picked?green:person?'#458ab2':'#263d52';c.fillRect(16+i*18,6+j*18,16,16);
  }
  return [deep?T('空洞率','Dilation'):T('前景分数门槛','Foreground cutoff'),deep?String(rate):f(u),deep?T('绿色 9 个采样点。感受野边长 ','Nine taps. Receptive field width: ')+(2*rate+1):T('简化为前景与背景。门槛越高，留下的绿色像素越少。','Binary illustration. A higher cutoff retains fewer foreground pixels.')];
 }
 // Shared deterministic image pair for the browser algorithms.
 const w=128,h=104;
 function sample(angle){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  const g=el.getContext('2d');
  g.fillStyle='#245673';g.fillRect(0,0,w,h);g.translate(64,52);g.rotate(angle);g.translate(-64,-52);
  for(let i=0;i<24;i++){
   g.fillStyle=['#ffd987','#e6e8ef','#16304a','#509e85'][i%4];
   g.fillRect(13+(i*47)%95,10+(i*31)%75,6+i%12,6+(i*7)%16);
  }
  g.fillStyle='#efffb0';g.fillRect(26,38,66,25);g.fillStyle='#173148';g.fillRect(45,38,9,25);
  return g.getImageData(0,0,w,h).data;
 }
 function imageAt(pix,x){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  el.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pix),w,h),0,0);
  c.drawImage(el,x,32,148,120);
 }
 const data=sample(0),angle=(u-.5)*Math.PI,dataB=sample(angle);
 const rot=[T('图 B 旋转角度','Rotation of B'),Math.round(angle*180/Math.PI)+'°'];
 text(12,21,T('输入','Input'),blue);text(178,21,route==='features'||route==='recognition'?T('旋转后','Rotated'):T('输出','Output'),green);
 if(route==='imaging'){
  const r=A.enhancement(id,data,w,h,p);
  imageAt(CV.noise(data,12,'gaussian'),11);imageAt(r.pixels,177);
  const param={gaussian:'σ = '+f(.6+2*u),bilateral:'σs = '+f(1.2+2*u)+' / σr = '+f(8+u*60),guided:'ε = '+f((3+28*u)**2),nlmeans:'h = '+f(5+28*u),clahe:'clip × '+f(1+5*u),dce:'α = '+f(.1+.7*u)};
  return [T('处理强度','Strength'),f(u),param[id]+' · PSNR '+r.metrics.PSNR_dB+' dB'];
 }
 imageAt(data,11);
 if(route==='features'){
  p.strength=.5;
  const r=A.matchFeatures(id,data,w,h,dataB,p);imageAt(dataB,177);
  r.matches.slice(0,22).forEach(m=>path([[11+m.ax*148/w,32+m.ay*120/h],[177+m.bx*148/w,32+m.by*120/h]],green,1));
  return [...rot,T('双向匹配 ','Mutual matches ')+r.matches.length+T(' 对 · 绿线最多显示 22 对',' · up to 22 shown')];
 }
 if(route==='recognition'){
  imageAt(dataB,177);
  const m=A.run({route,id,data,w,h,dataB,p}).metrics;
  return [...rot,T('余弦相似度 ','Cosine similarity ')+m.cosine_similarity+' · '+m.feature_dimensions+' D'];
 }
 if(route==='segmentation'){
  const r=A.segment(id,data,w,h,p);imageAt(r.pixels,177);
  const val={meanshift:18+u*60,slic:30+Math.round(100*u),kmeans:3+Math.round(9*u),graph:40+240*u};
  return [{meanshift:T('颜色带宽','Color bandwidth'),slic:T('目标超像素数','Target regions'),kmeans:T('颜色数 K','Colors K'),graph:T('合并尺度','Scale')}[id],f(val[id]),T('边界像素占比 ','Boundary pixels ')+r.metrics.boundary_percent+'%'];
 }
 const att=id==='global'||id==='window';
 if(!att)imageAt(dataB,11);
 const r=A.representation(id,att?data:dataB,w,h,p);imageAt(r.pixels,177);
 if(att)return [T('温度 T','Temperature T'),f(.3+1.8*u),T('候选图块 ','Patches ')+r.metrics.attended_tokens+T(' · 注意力熵 ',' · Entropy ')+r.metrics.attention_entropy_bits+' bit'];
 return [T('输入旋转角度','Rotate input'),rot[1],id==='hog'?T('右图为梯度幅值，特征向量 144 维。','Gradient magnitude · 144-D descriptor'):T('逐通道提取轮廓，再按 5:3:2 混合。','Channel edges mixed in a 5:3:2 ratio.')];
}
})();
