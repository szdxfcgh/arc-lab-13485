"""Independent flight-time oracle, no imports from the reference solution."""
import json, math
from pathlib import Path

def reference(x,y,v,h):
    # Horizontal and vertical velocities recovered from squared time.
    g=10.0
    dy=y-h
    b=v*v-g*dy
    det=b*b-g*g*(x*x+dy*dy)
    if det < -1e-8 or b<=0: return []
    times=[2*b/g**2] if abs(det)<=1e-8 else [
        2*(x*x+dy*dy)/(b+math.sqrt(det)), 2*(b+math.sqrt(det))/g**2]
    rows=[]
    for u in times:
        t=math.sqrt(u)
        vx=x/t
        vy=dy/t+g*t/2
        end=vy-g*t
        assert abs(math.hypot(vx,vy)-v)<1e-8
        rows.append([math.degrees(math.atan2(vy,vx)),t,max(vy,0)**2/(2*g),end])
    return rows

if __name__=='__main__':
    cases=json.loads((Path(__file__).resolve().parents[1]/'02'/'cases.json').read_text('utf8'))['cases']
    cases.append(dict(name='Q10 顶点相切',x=3,y=2.5,v=10,h=2))
    for p in cases:
        print(p['name'], 'angle_deg / t_s / rise_m / final_vy_m_s')
        rows=reference(*(p[k] for k in ('x','y','v','h')))
        if not rows: print('  unreachable')
        for row in rows: print(' ',*(f'{v:.6f}' for v in row))
