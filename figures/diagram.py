from math import cos, sin, pi
from itertools import product
title='A connected region in a base graph'
subtitle='Q4146'
formula='Active fibers cross a boundary'
alt='This local picture shows a connected base region and a boundary fiber. Each base edge represents a complete bipartite join in the blown-up graph. A boundary test requires at least one active fiber outside the region. The drawing omits other incident edges.'
notes=['This local picture shows a connected base', 'region and a boundary fiber. Each base edge', 'represents a complete bipartite join in the', 'blown-up graph. A boundary test requires at', 'least one active fiber outside the region. The', 'drawing omits other incident edges.']
lines=[]
dots=[]
labels=[]
base = [(-1.0,-.12),(-.32,.08),(.34,-.12),(1.0,.06)]
for index, (x,y) in enumerate(base):
    points=[(x,y,z) for z in [-.55,0,.55]]
    lines.append(("tangent" if index==3 else "curve", points))
    dots.extend(("focus" if z==.55 and index in [0,3] else "open", (x,y,z))
                for z in [-.55,0,.55])
    labels.append((["A₁","A₂","A₃","∂A"][index], points[-1], 6, -16))
for a,b in zip(base,base[1:]):
    lines.append(("axis",[(a[0],a[1],0),(b[0],b[1],0)]))
