// Numerical regression for the supplied reference only. Node.js, no packages.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {solve,at}=require('../03/physics.js');
const cases=require('../02/cases.json');
const embedded=fs.readFileSync(path.join(__dirname,'../03/presets.js'),'utf8');
assert.deepEqual(JSON.parse(embedded.split(' = ')[1].trim().slice(0,-1)),cases);
const near=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e, a+' != '+b);
const labels=[['入筐','入筐'],['入筐'],[],['入筐','入筐'],['上穿','入筐'],['入筐','入筐']];
cases.cases.forEach((p,i)=>assert.deepEqual(solve(p).map(s=>s.label),labels[i]));
const tangent=solve({v:10,h:2,x:3,y:2.5});
assert.deepEqual(tangent.map(s=>s.label),['相切','入筐']);
near(tangent[0].vertical,0);
near(tangent[0].peak,.5);
near(tangent[0].t,Math.sqrt(.1));
assert.equal(solve({v:10,h:2,x:3,y:2.45})[0].label,'入筐');
assert.equal(solve({v:10,h:2,x:3,y:2.55})[0].label,'上穿');
const [low,high]=solve(cases.cases[0]);
[low.t,low.peak,low.vertical,high.t,high.peak,high.vertical].forEach((z,i)=>near(z,[1.2,1.8,-6,1.6,3.2,-8][i]));
assert.deepEqual(solve({...cases.cases[0],x:0}),[]);
let tests=0;
// Independent elimination of the launch direction, using squared travel time.
// Includes lower baskets, negative launch angles and paths rising at the target.
for(const v of [6,7.5,9,10,12,13])
 for(const h of [1.5,2,2.5])
  for(const y of [1,1.5,2,2.5,3.05,4,5])
   for(let i=10;i<=260;i++){
     const x=i/20, p={x,y,v,h}, shots=solve(p);
     const b=v*v-10*(y-h), disc=b*b-100*(x*x+(y-h)**2);
     const count=b<=0||disc< -1e-8?0:Math.abs(disc)<1e-8?1:2;
     assert.equal(shots.length,count,JSON.stringify(p));
     shots.forEach((s,j)=>{
       const t=Math.sqrt((b+(j?1:-1)*Math.sqrt(Math.max(0,disc)))/50);
       const u=x/t,w=(y-h)/t+5*t;
       near(s.t,t);near(s.vx,u);near(s.vy,w);near(s.vertical,w-10*t);
       near(s.peak,Math.max(0,w)**2/20);
       const end=at(p,s,Infinity);
       near(end.x,x);near(end.y,y);near(Math.hypot(s.vx,s.vy),v);
       assert.equal(s.label,Math.abs(w-10*t)<1e-7?'相切':w-10*t<0?'入筐':'上穿');
     });
     tests++;
   }
let free=0;
for(let angle=-60;angle<=85;angle+=.5)for(const h of [1.5,2.5])for(const v of [6,13]){
  const p={mode:'free',angle,h,v,x:6.75,y:3.05};
  const [s]=solve(p);
  assert.ok(s.t>0);near(h+s.vy*s.t-5*s.t*s.t,0);
  near(at(p,s,-1).y,h);
  near(at(p,s,s.t).y,0);
  // Reconstruct the launch from inputs, independent of the returned velocity.
  const theta=angle*Math.PI/180;
  const u=v*Math.cos(theta), w=v*Math.sin(theta);
  const ground=(w+Math.sqrt(w*w+20*h))/10;
  const crossing=p.x/u;
  const gap=h+w*crossing-5*crossing*crossing-p.y;
  const vy=w-10*crossing;
  near(s.peak,Math.max(0,w)**2/20);
  near(s.endX,u*ground); near(s.t,ground);
  near(s.crossing,crossing); near(s.delta,gap,1e-7); near(s.vertical,vy);
  const expect=crossing>ground?'提前落地':Math.abs(gap)>=1e-7?'未穿心':
    Math.abs(vy)<=1e-7?'相切':vy<0?'入筐':'上穿';
  assert.equal(s.label,expect);
  free++;
}
// At 45 degrees the trajectory is y = 2 + x - x²/10, with apex at x=5.
const probes=[
  [45,10,2,2.50,'入筐'], [45,8,3.60,2.50,'入筐'],
  [45,5,4.50,2.50,'相切'], [45,2,3.60,2.50,'上穿'],
  [45,5,4.45,2.50,'未穿心'], [0,9.6,2,0,'提前落地'],
  [-30,9.6,2,0,'提前落地']
];
for (const [angle,x,y,peak,label] of probes){
  const p={mode:'free',angle,x,y,h:2,v:10};
  const [s]=solve(p);
  near(s.peak,peak);assert.equal(s.label,label);
  near(at(p,s,s.apexTime).y,p.h+peak);
  if(angle===45){near(s.endX,5+3*Math.sqrt(5));near(s.delta,2+x-x*x/10-y)}
}
console.log(probes.length,'free direction and height probes OK');
console.log(tests,'inverse inputs,',free,'free throws and',cases.cases.length,'presets OK');
