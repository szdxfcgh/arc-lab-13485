'use strict';
// The drawing uses a single metres-to-viewBox transform.
const $ = id => document.getElementById(id);
const rep = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const OX=108, GY=418;
let unit=60;
const X=x=>OX+x*unit, Y=y=>GY-y*unit;
const fmt=(n,d=2)=>(Math.abs(n)<0.5*10**-d ? 0 : n).toFixed(d);
const warm='#ff9651', cold='#61e1d6';
$('gym').innerHTML=`
<ellipse cx="470" cy="0" rx="530" ry="430" fill="url(#glow)"/>
<g opacity=".38">
${rep(12,i=>'<path d="M'+(i*85)+' 0v346" stroke="#0e1a28" stroke-width="5"/>')}
<path d="M0 302H920V418H0Z" fill="#0e1824"/>
<path d="M0 309H920V397H0Z" fill="url(#seats)"/>
${rep(5,i=>'<path d="M'+(i*242-30)+' 309l-20 88h48l-5-88Z" fill="#172332"/>')}
<path d="M0 298H920M0 355H920" stroke="#536b79" stroke-width="3"/>
<path d="M0 390H920V418H0Z" fill="#0e1b29"/>
</g>
<g opacity=".42">${rep(5,i=>'<path stroke="#ace3ff" stroke-width="3" d="M'+(i*183+40)+' 1h106"/><ellipse fill="url(#glow)" cx="'+(i*183+93)+'" cy="0" rx="95" ry="190"/>')}</g>
<path d="M0 418H920V478H0Z" fill="url(#floor)"/>
<path d="M0 418H920V478H0Z" fill="url(#wood)"/>
<path d="M0 418H920M0 468H920 M44 418L0 465M856 418L918 479 M460 418V478 M360 418a100 40 0 0 0 200 0" fill="none" stroke="#f8ddbc" stroke-width="2.3" opacity=".65"/>
<path d="M0 443H182L144 477H0M920 443H738L776 477H920" fill="#ba5827" fill-opacity=".42" stroke="#fbe3c4" stroke-width="2" opacity=".53"/>`;
function drawGrid() {
  const nx=Math.floor((887-OX)/unit),ny=Math.floor(392/unit);
  const stride=unit<46?2:1;
  let grid='<g stroke="#bad6f4" stroke-opacity=".15" stroke-dasharray="3 5">'+
    rep(nx+1,i=>`<path d="M${X(i)} 22V418"/>`)+
    rep(ny,i=>`<path d="M32 ${Y(i+1)}H889"/>`)+'</g>';
  grid+='<path d="M108 20V418H893" fill="none" stroke="#b8d3e0" opacity=".65"/>';
  grid+='<g fill="#c9d9e3" text-anchor="middle" font-family="monospace" font-size="15">'+
    rep(nx+1,i=>i%stride?'':`<text class="${i%2?'odd':'even'}" x="${X(i)}" y="437">${i}</text>`)+
    rep(ny,i=>(i+1)%stride?'':`<text class="${(i+1)%2?'odd':'even'}" x="23" y="${Y(i+1)+5}">${i+1}</text>`)+
    '<text x="55" y="25">y / m</text><text x="678" y="466">x / m</text></g>';
  $('grid').innerHTML=grid;
  // A stylised shooter. Distances are measured from the ball centre.
  $('player').innerHTML=`<g transform="translate(108 418) scale(${unit/60})">
    <ellipse cx="-38" cy="0" rx="36" ry="4" fill="#111a25" opacity=".58"/>
    <g transform="scale(1 ${p.h/2})" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-51-53l-8 24-5 25M-39-53l11 24-6 25" stroke="#ba7756" stroke-width="10" fill="none"/>
    <path d="M-59-25l-5 21M-29-21l-5 17" stroke="#e9f1ed" stroke-width="10"/>
    <path d="M-69-8h11l11 6v2h-23ZM-39-8h10l12 6v2h-23Z" fill="#ff8440"/>
    <path d="M-58-62h25l7 21-14 3-5-10-5 9-15-4Z" fill="#202838" stroke="#e6e9df" stroke-width="1.8"/>
    <path d="M-50-85l12-18 25-12" stroke="#a46043" stroke-width="8" fill="none"/>
    <path d="M-49-91l2-9 12 2-4 12" fill="#b97853"/>
    <path d="M-57-88l9-5q4 9 11 1l6 6-2 26h-26Z" fill="#e8ece8" stroke="#fff" stroke-width="1.5"/>
    <path d="M-57-84l5 5-1 19h-6Z" fill="#ff8740"/>
    <text x="-49" y="-67" font-family="Arial" font-size="13" font-weight="900" fill="#152131">07</text>
    <path d="M-48-107q8-10 15-2l2 8-2 7-9-2Z" fill="#d89164"/>
    <path d="M-49-99q-8-15 6-16 9-2 12 8l-12 1-2 8Z" fill="#0b1421"/>
    <path d="M-35-86l17-9 6-17 9-2" stroke="#de996f" stroke-width="8" fill="none"/>
    <path d="M-15-102l2-7" stroke="#e6eaee" stroke-width="9"/>
    </g></g>`;
}
function hoop(){
  const x=X(p.x), y=Y(p.y);
  $('target').innerHTML=`<g transform="translate(${x} ${y})">
    <path d="M31 -7h10V${GY-y}H26" stroke="#71859b" stroke-width="6" fill="none"/>
    <path d="M31 -46v52" stroke="#ecf3ff" stroke-width="6"/>
    <path d="M31 -46v52" stroke="#a9bcd0" stroke-width="2"/>
    <path d="M-15 1l6 24H9L15 1M-15 1L7 25M-6 1L11 18M5 1l8 10M15 1L-7 25M6 1L-11 18M-5 1l-8 10" fill="none" stroke="#e9f6ff" stroke-width="1.5"/>
    <path d="M-17 0H31" stroke="#ff703d" stroke-width="5" stroke-linecap="round"/>
    <circle r="28" fill="#ff9751" fill-opacity=".06" stroke="#ffd49c" stroke-width="1.6" stroke-dasharray="4 4"/>
    <circle r="4" fill="white" stroke="#c96524" stroke-width="2"/>
    <circle r="38" fill="transparent"/>
    </g>`;
}
function plot() {
  // Cover every legal target for this throw. Dragging never changes the scale.
  const top=Math.max(6,p.h+(p.mode==='free'?shots[0].peak:p.v*p.v/(2*Arc.g)));
  const right=Math.max(13,...shots.map(s=>s.endX));
  unit=Math.min(363/top,743/right);
  drawGrid();
  hoop();
  $('paths').innerHTML=shots.map((s,i)=>{
    // For constant gravity a quadratic Bézier represents the whole flight exactly.
    const c=i?cold:warm, a=Arc.at(p,s,s.t), dash=i?'stroke-dasharray="11 7"':'';
    const path=`M108 ${Y(p.h)} Q${X(a.x/2)} ${Y(p.h+s.vy*s.t/2)} ${X(a.x)} ${Y(a.y)}`;
    const peak=Arc.at(p,s,s.apexTime);
    const marker=s.apexTime>0 && s.apexTime<s.t
      ?`<path d="M${X(peak.x)} ${Y(peak.y)-6}l6 6-6 6-6-6Z" fill="#142130" stroke="${c}" stroke-width="2"/>`:'';
    return `<path d="${path}" stroke="${c}" stroke-width="3.6" fill="none" ${dash}/>`+marker;
  }).join('');
}
function drawBalls(){
  $('balls').innerHTML=shots.map((s,i)=>{
    if(i && time===0)return '';
    const a=Arc.at(p,s,time);
    return `<g transform="translate(${X(a.x)} ${Y(a.y)}) rotate(${-time*275})">
      <circle r="10" fill="${i?cold:'url(#leather)'}" stroke="#172034" stroke-width="1.2"/>
      <path d="M-10 0H10M0-10V10M-7-7Q4 0-7 7M7-7Q-4 0 7 7" stroke="#442b22" stroke-width="1.2" fill="none"/>
    </g>`;
  }).join('');
}
const bounds={
  v:['出手初速','m/s',6,13,.1],angle:['发射角度','°',-60,85,.01],
  h:['出手高度','m',1.5,2.5,.05],x:['水平距离','m',.5,13,.05],y:['筐心高度','m',1,5,.05]
};
let p, shots=[], time=0, duration=0, running=false, frame=0, last=0, drag=null;
function paintSlider(el) {
  const z=(el.valueAsNumber-Number(el.min))/(Number(el.max)-Number(el.min));
  el.style.setProperty('--fill',100*z+'%');
}
function pause() {
  running=false;
  cancelAnimationFrame(frame);
}
function showTime(){
  $('play').textContent=running?'Ⅱ　暂停':duration && time>=duration?'↻　重投':'▶　试投';
  $('play').setAttribute('aria-label',running?'暂停':duration && time>=duration?'重投':'试投');
  $('clock').textContent=fmt(time)+' / '+fmt(duration)+' s';
  const sliderEnd=Number(duration.toPrecision(14)) || 1;
  $('time').max=sliderEnd;
  $('time').value=duration && time>=duration ? sliderEnd : time;
  paintSlider($('time'));
  $('step').disabled=time>=duration;
  $('reset').disabled=!duration;
  $('time').disabled=$('play').disabled=!duration;
  drawBalls();
}
function tick(now){
  if (!running)return;
  time=Math.min(duration,time+Math.max(0,now-last)/1000*Number($('rate').value));
  last=now;
  if(time>=duration)pause();
  showTime();
  if (running) frame=requestAnimationFrame(tick);
}
function seek(t) {
  pause();
  time=Math.max(0,Math.min(t,duration));
  showTime();
}
$('play').onclick=()=>{
  if (running) pause();
  else if (duration){
    if(time>=duration) time=0;
    running=true;
    last=performance.now();
    frame=requestAnimationFrame(tick);
  }
  showTime();
};
$('step').onclick=()=>seek(time+presets.step);
$('reset').onclick=()=>seek(0);
$('time').oninput=()=>{
  const el=$('time');
  seek(el.valueAsNumber>=Number(el.max) ? duration : el.valueAsNumber);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)seek(time)});
$('help').onclick=()=>{seek(time);$('guide').showModal()};
function compare(){
  const free=p.mode==='free';
  const hits=shots.filter(s=>s.label==='入筐').length;
  $('status').classList.toggle('warn',!hits);
  $('status').textContent=free ? '自由试投 · '+shots[0].label :
    shots.length ? shots.length+' 条轨迹　/　'+hits+' 条有效入筐' : '不可达 · 0 条轨迹';
  $('resTitle').textContent=free?'试投数据':'轨迹对照';
  $('note').textContent=free?'飞行至落地 · 峰高相对出手点':'各球到筐心停下 · 峰高相对出手点';
  $('rows').innerHTML=shots.map((s,i)=>{
    const name=free?'试投':shots.length===1?'单弧':i?'高弧':'低弧';
    const items=[['角度 °',s.angle],[free?'落地 s':'到筐 s',s.t],['峰高 m',s.peak],
      [free?'射程 m':'过筐 vᵧ m/s',free?s.endX:s.vertical]];
    return `<div class="result"><div class="legend ${i?'high':''}"><i></i>${name}</div>
      <div class="cells">${items.map(([k,v])=>`<div><small>${k}</small><b>${fmt(v)}</b></div>`).join('')}</div>
      <span class="tag ${s.label==='入筐'?'':'no'}">${s.label}</span></div>`;
  }).join('') || '<p class="empty">当前初速无法到达筐心。拉近篮筐、降低筐心或提高初速再试。</p>';
  let hint='拖动场上的篮筐，或用数值框精调。把距离改成 10 m，观察两条弧线何时合并。';
  if(free){
    const s=shots[0];
    hint=s.crossing>s.land?'还没到篮筐下方，球就已经落地。':
      '经过篮筐竖线时，球心相对筐心 '+(s.delta>0?'+':'')+fmt(s.delta,3)+' m，竖直速度 '+fmt(s.vertical)+' m/s。判定使用未取整的数值。';
  }else if(!shots.length)hint='目标已在可达范围外。把篮筐向左拖，直到弧线重新出现。';
  else if(shots.some(s=>s.label==='上穿'))hint='注意低弧过筐时的竖直速度。球还在上升，尽管穿过筐心，也不计入筐。';
  else if(shots.length===1)hint='两条解合并了。保持速度和高度不变，把篮筐再向右移一点试试。';
  else if(p.x!==9.6||p.y!==2||p.v!==10||p.h!==2)hint='拖动篮筐比较两个角度。菱形表示顶点，向下穿过筐心才算入筐。';
  $('tip').textContent=hint;
}
function refresh(){
  pause();
  time=0;
  shots=Arc.solve(p);
  duration=Math.max(0,...shots.map(s=>s.t));
  for (const key of Object.keys(bounds)){
    $(key).value=fmt(p[key],key==='v'?1:2);
    $('r'+key).value=p[key];
    paintSlider($('r'+key));
  }
  for(const id of ['inverse','free'])$(id).setAttribute('aria-pressed',id===p.mode);
  $('angleBox').hidden=p.mode!=='free';
  presets.cases.forEach((q,i)=>$('case'+i).setAttribute('aria-pressed',p.mode==='inverse'&&['v','x','y','h'].every(k=>q[k]===p[k])));
  plot();compare();showTime();
}
function clamp(k,x){
  const [,,min,max,step]=bounds[k];
  const n=min+Math.round((x-min)/step)*step;
  return Number(fmt(Math.max(min,Math.min(max,n)),2));
}
function preset(i){
  p={...presets.cases[i],angle:45,mode:'inverse'};
  refresh();
}
$('cases').innerHTML=presets.cases.map((q,i)=>`<button id="case${i}">${q.name}</button>`).join('');
presets.cases.forEach((_,i)=>$('case'+i).onclick=()=>preset(i));
$('clear').onclick=()=>{$('rate').value='.5';preset(0)};
for(const id of ['inverse','free'])$(id).onclick=()=>{p.mode=id;refresh()};
for(const [k,[name,u,min,max,step]] of Object.entries(bounds)){
  const box=document.createElement('div');
  box.className='param'; box.id=k+'Box';
  const attr=`min="${min}" max="${max}" step="${step}"`;
  box.innerHTML=`<label>${name}<input id="${k}" class="num" type="number" ${attr} aria-label="${name}"><small>${u}</small></label>
    <input type="range" id="r${k}" ${attr} aria-label="${name}滑杆"><div class="ends"><span>${min}</span><span>${max}</span></div>`;
  $('params').append(box);
  const apply=e=>{
    const x=e.target.valueAsNumber;
    if(Number.isFinite(x))p[k]=clamp(k,x);
    refresh();
  };
  $(k).onchange=apply;
  $(k).onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}};
  $(k).onblur=()=>{if(!Number.isFinite($(k).valueAsNumber))$(k).value=p[k]};
  $('r'+k).oninput=apply;
}
const target=$('target');
function local(e){
  return new DOMPoint(e.clientX,e.clientY).matrixTransform($('court').getScreenCTM().inverse());
}
target.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  e.preventDefault();
  const pt=local(e);
  drag={id:e.pointerId,dx:pt.x-X(p.x),dy:pt.y-Y(p.y)};
  target.setPointerCapture(e.pointerId);
  seek(time);
};
target.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const pt=local(e);
  p.x=clamp('x',Math.min(758,pt.x-drag.dx-OX)/unit);
  p.y=clamp('y',(GY-pt.y+drag.dy)/unit);
  refresh();
};
target.onlostpointercapture=e=>{
  if(drag && drag.id===e.pointerId){drag=null;}
};
preset(0);
