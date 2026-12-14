import json,csv,collections,math,sys
G='/tmp/dl/gtfs/gtfs_json/'
def jl(a,f):return json.load(open(G+a+'/'+f+'.json'))
def cl(d,f):return list(csv.DictReader(open(d+'/'+f+'.txt',encoding='utf-8-sig')))
feeds=[('Subway',lambda f:jl('subway',f)),('LIRR',lambda f:jl('lirr',f)),('Metro-North',lambda f:jl('mnr',f)),
       ('PATH',lambda f:cl('/tmp/dl/path',f)),('NJ Transit',lambda f:cl('/tmp/dl/njt',f))]
def rdp(pts,eps):
    if len(pts)<3:return pts
    keep=[0]*len(pts);keep[0]=keep[-1]=1;st=[(0,len(pts)-1)]
    while st:
        a,b=st.pop();ax,ay=pts[a];bx,by=pts[b];dx,dy=bx-ax,by-ay;L=dx*dx+dy*dy;md=-1;mi=-1
        for i in range(a+1,b):
            px,py=pts[i]
            if L==0:d=(px-ax)**2+(py-ay)**2
            else:
                t=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/L));d=(px-ax-t*dx)**2+(py-ay-t*dy)**2
            if d>md:md,mi=d,i
        if md>eps*eps:keep[mi]=1;st+=[(a,mi),(mi,b)]
    return [p for p,k in zip(pts,keep) if k]
routesOut=[];lines=[];stations={}
for ai,(agency,load) in enumerate(feeds):
    routes=load('routes');trips=load('trips');stops=load('stops');shapes=load('shapes');st=load('stop_times')
    rix={}
    for r in routes:
        short=(r.get('route_short_name') or '').strip()
        if agency=='Subway' and r['route_id'] in('FX','6X','7X'):continue
        if agency=='LIRR' or agency=='Metro-North':short=''
        if agency=='PATH':short=''
        rix[r['route_id']]=len(routesOut)
        routesOut.append([ai,short,(r.get('route_long_name') or '').strip(),'#'+(r.get('route_color') or '888888').upper()])
    shp=collections.defaultdict(list)
    for p in shapes:shp[p['shape_id']].append((int(float(p['shape_pt_sequence'])),float(p['shape_pt_lon']),float(p['shape_pt_lat'])))
    cnt=collections.defaultdict(collections.Counter);rep={}
    for t in trips:
        if t['route_id'] not in rix or not t.get('shape_id'):continue
        cnt[t['route_id']][t['shape_id']]+=1;rep.setdefault(t['shape_id'],t['trip_id'])
    # draw a few shapes per route: most-used first, only if they reach new ends
    for rid,c in cnt.items():
        seen=set();n=0
        for sid,_ in c.most_common():
            if sid not in shp:continue
            pts=[(x,y) for _,x,y in sorted(shp[sid])]
            if len(pts)<2:continue
            e=lambda p:(round(p[0],2),round(p[1],2));k=(e(pts[0]),e(pts[-1]))
            if k in seen or (k[1],k[0]) in seen:continue
            seen.add(k);n+=1
            s=rdp(pts,0.00006)
            lines.append([rix[rid],[[round(x,5),round(y,5)] for x,y in s]])
            if n>=4:break
    # stations and which routes stop there
    sbyid={s['stop_id']:s for s in stops}
    def top(sid):
        s=sbyid.get(sid)
        while s and s.get('parent_station'):
            s=sbyid.get(s['parent_station'],None) or s;
            if not s.get('parent_station') or s['parent_station']==s['stop_id']:break
        return s
    trip2route={t['trip_id']:t['route_id'] for t in trips}
    reps=set(rep.values()) if agency=='Subway' else None
    for x in st:
        tid=x['trip_id']
        if reps is not None and tid not in reps:continue
        rid=trip2route.get(tid)
        if rid not in rix:continue
        s=top(x['stop_id'])
        if not s:continue
        key=(ai,s['stop_id'])
        if key not in stations:stations[key]=[s['stop_name'].strip(),round(float(s['stop_lon']),5),round(float(s['stop_lat']),5),ai,set()]
        stations[key][4].add(rix[rid])
    print(agency,len(rix),'routes',sum(1 for l in lines if routesOut[l[0]][0]==ai),'lines',sum(1 for k in stations if k[0]==ai),'stations',file=sys.stderr)
sto=[[s[0],s[1],s[2],s[3],sorted(s[4])] for s in stations.values()]
out={'agencies':[f[0] for f in feeds],'routes':routesOut,'lines':lines,'stations':sto,
 'source':'MTA GTFS (subway, LIRR, Metro-North), PATH GTFS, NJ Transit rail GTFS'}
json.dump(out,open('/home/user/grand-plans/transit.json','w'),separators=(',',':'),ensure_ascii=False)
