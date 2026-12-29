/* Arc Lab • units m, s. Vertical velocity is positive upwards. */
(function (scope) {
  'use strict';
  const g = 10;
  const degree = 180 / Math.PI;
  const height = (h, vy, t) => h + t * (vy - g * t / 2);
  function shot(p, angle, aimed) {
    const {x,y,v,h} = p;
    const vx = v * Math.cos(angle), vy = v * Math.sin(angle);
    const land = (vy + Math.sqrt(vy*vy + 2*g*h)) / g;
    const crossing = x / vx;
    const apexTime = Math.max(0, vy / g);
    const t = aimed ? crossing : land;
    const delta = height(h,vy,crossing) - y;
    const vertical = vy - g*crossing;
    const touches = crossing <= land && Math.abs(delta) < 1e-7;
    let label = '未穿心';
    if (crossing > land) label = '提前落地';
    else if (touches) label = vertical < -1e-7 ? '入筐' : vertical > 1e-7 ? '上穿' : '相切';
    return {vx,vy,angle:angle*degree,t,land,crossing,vertical,delta,label,apexTime,
      peak:height(0,vy,apexTime),endX:aimed ? x : vx*land};
  }
  function solve(p) {
    const {x,y,v,h} = p;
    if (![x,y,v,h].every(Number.isFinite) || x < 0.5 || h<=0 || y<=0 || v<=0) return [];
    if (p.mode === 'free') return [shot(p,p.angle/degree,false)];
    // A tan²θ - x tanθ + C = 0. Use the product of roots near cancellation.
    const A=g*x*x/(2*v*v), C=A+y-h;
    const D=x*x-4*A*C, eps=1e-12*Math.max(1,x*x,Math.abs(4*A*C));
    if (D < -eps) return [];
    const q=(x+Math.sqrt(Math.max(0,D)))/2;
    const roots=Math.abs(D)<=eps ? [x/(2*A)] : [C/q,q/A];
    return roots.map(tan=>shot(p,Math.atan(tan),true));
  }
  function at(p,s,time) {
    const t=Math.max(0,Math.min(s.t,time));
    return {x:s.vx*t,y:Math.max(0,height(p.h,s.vy,t)),vy:s.vy-g*t};
  }
  const model={solve,at,g};
  if(typeof module!=='undefined') module.exports=model;
  else scope.Arc=model;
})(globalThis);
