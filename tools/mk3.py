import json,sys,math
sys.path.insert(0,'/home/claude/build'); import places
D=json.load(open('/home/claude/u3/uzynagash.json')) if not __import__('os').path.exists('/home/claude/u3/orig.json') else json.load(open('/home/claude/u3/orig.json'))
json.dump(D,open('/home/claude/u3/orig.json','w'),ensure_ascii=False,separators=(',',':'))
fx=lambda lo:81180.05370554*lo-6195545.69233914; fz=lambda la:-111080.10210852*la+4801049.77971982
S=D['S'];N=D['N'];cell=2*S/N
def H(x,z):
    u=min(max((x+S)/cell,0),N-.001);v=min(max((z+S)/cell,0),N-.001);i=int(u);j=int(v);a=u-i;b=v-j;k=j*(N+1)+i;n=D['near']
    return ((n[k]*(1-a)+n[k+1]*a)*(1-b)+(n[k+N+1]*(1-a)+n[k+N+2]*a)*b)/10
B=[]
R=D['R']
for i in range(0,len(R),7):
    x,z,w,d,an,ht,kd=R[i]/10,R[i+1]/10,R[i+2]/20,R[i+3]/20,R[i+4]/1000,R[i+5]/10,R[i+6]
    c,s=math.cos(an),math.sin(an); B.append(([x+u*c-v*s if t==0 else z+u*s+v*c for u,v in((-w,-d),(w,-d),(w,d),(-w,d)) for t in(0,1)],ht,kd))
for q in D['Q']: B.append(([v/10 for v in q[2:]],q[0]/10,q[1]))
def area(p): n=len(p)//2; return abs(sum(p[2*i]*p[(2*i+3)%(2*n)]-p[(2*i+2)%(2*n)]*p[2*i+1] for i in range(n)))/2
def dist(p,x,z):
    n=len(p)//2;ins=False;m=1e9
    for i in range(n):
        ax,az,bx,bz=p[2*i],p[2*i+1],p[(2*i+2)%(2*n)],p[(2*i+3)%(2*n)]
        if (az>z)!=(bz>z) and x<(bx-ax)*(z-az)/(bz-az)+ax: ins=not ins
        L=(bx-ax)**2+(bz-az)**2 or 1;t=max(0,min(1,((x-ax)*(bx-ax)+(z-az)*(bz-az))/L));m=min(m,math.hypot(ax+t*(bx-ax)-x,az+t*(bz-az)-z))
    return 0 if ins else m
base=round(D['marks'][0]['el']-H(D['marks'][0]['p'][0],D['marks'][0]['p'][1])); print('base',base)
NEW={'aurhana':(62,18,14,0,14),'perzenthana':(40,16,10,0,-16),'litsei':(56,18,9,0,0),'zhaily':(74,34,12,0,0),'altynsaqa':(16,16,6,0,0),'besqonys':(40,26,7,0,0),'ortalyq_bazar':(46,30,6,0,0),'zhana_bazar':(60,36,7,0,0),'meru':(34,22,8,0,0),'diyas':(24,24,6,0,0),'umb_museum':(24,12,5,0,0)}
pl={o['id']:o for o in places.load()}
for i,(w,d,h,ox,oz) in NEW.items():
    x,z=fx(pl[i]['p'][1])+ox,fz(pl[i]['p'][0])+oz
    best=None
    for r in range(0,60,6):
        for a in range(0,360,45):
            X,Z=x+r*math.cos(math.radians(a)),z+r*math.sin(math.radians(a))
            P=[(X+u*w/2,Z+v*d/2) for u in(-1,-.5,0,.5,1) for v in(-1,0,1)]
            if all(dist(p,*q)>3 for p,_,_ in B if abs(p[0]-X)<200 and abs(p[1]-Z)<200 for q in P): best=(X,Z,r);break
        if best:break
    if not best: best=(x,z,-1)
    X,Z,r=best; print(i,'shift',r)
    q=[X-w/2,Z-d/2,X+w/2,Z-d/2,X+w/2,Z+d/2,X-w/2,Z+d/2]
    D['Q'].append([h*10,2]+[round(v*10) for v in q]); B.append((q,h,2)); NEW[i]=q
W=[-3028,-2163,-2953,-2148,-2927,-2126,-2920,-2094,-2953,-2040,-2939,-1993,-2929,-1926,-2955,-1902,-3032,-1913,-3079,-1940,-3069,-2030,-3053,-2091,-3039,-2126]
D['ponds']=[W]; D['count']+=len(NEW)
old={m['id']:m for m in D['marks']}; M=[]; miss=[]
for o in places.load():
    x,z=fx(o['p'][1]),fz(o['p'][0])
    if abs(x)>S-60 or abs(z)>S-60: continue
    m=dict(id=o['id'],n=o['n'],k=o["c"],ad=o['a'],ll=o['p'])
    for a,b in(('t','t'),('g','g'),('d','d'),('u','u')):
        if a in o:m[b]=o[a]
    if o['id'] in old and o['id']!='madeniet': q=old[o['id']];m['p']=q['p'];m['a']=q['a']; m['h']=0
    elif o['id'] in old: q=old[o['id']];m['p']=q['p'];m['a']=q['a']
    else:
        c=sorted((dist(p,x,z)-min(area(p),1500)/150,i) for i,(p,h,k) in enumerate(B) if abs(p[0]-x)<160 and abs(p[1]-z)<160 and dist(p,x,z)<32)
        if o['id'] in NEW: m['p']=[round(v,1) for v in NEW[o['id']]];m['a']=round(area(NEW[o['id']]));m['new']=1;m['h']=pl and D['Q'][[*NEW].index(o['id'])-len(NEW)][0]/10
        elif c and o['id'] not in('memorial_saurik','kolpakovsky','otan','qarasai_esk','baiterek','tospa'): p,h,k=B[c[0][1]];m['p']=[round(v,1) for v in p];m['a']=round(area(p));m['h']=h
        else: miss.append(o['id']);m['pt']=1;m['a']=0;r=9;m['p']=[round(v,1) for i in range(12) for v in(x+r*math.cos(i*math.pi/6),z+r*math.sin(i*math.pi/6))]
    m['el']=base+round(H(x,z)); M.append(m)
o5=json.load(open('/home/claude/o5.json'),strict=False)
pond=next(m for m in M if m['id']=='tospa');pond['p']=W;pond['a']=round(area(W));pond.pop('pt',0)
D['marks']=M; print(len(M),'marks; points only:',miss)
json.dump(D,open('/home/claude/u3/uzynagash.json','w'),ensure_ascii=False,separators=(',',':'))
