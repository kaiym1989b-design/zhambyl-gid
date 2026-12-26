import json,sys,os
sys.path.insert(0,'/home/claude/build'); import places,info
from PIL import Image,ImageOps
L=places.load(); ids={o['id'] for o in L}
for p in info.PEOPLE:
    for k in('g','m'): assert p.get(k,'zh') in ids,p
for _,r in info.MON:
    for a in r: assert not a[2] or a[2] in ids,a
# boundary
e=json.load(open('/home/claude/o3.json'),strict=False)['elements'][0]
seg=[[(round(g['lat'],4),round(g['lon'],4)) for g in m['geometry']] for m in e['members'] if m['role']=='outer' and m.get('geometry')]
rings=[]
while seg:
    r=seg.pop(0)
    while r[0]!=r[-1]:
        for i,s in enumerate(seg):
            if s[0]==r[-1]: r+=s[1:];break
            if s[-1]==r[-1]: r+=s[::-1][1:];break
            if s[-1]==r[0]: r=s[:-1]+r;break
            if s[0]==r[0]: r=s[::-1][:-1]+r;break
        else: print('open ring',len(r),len(seg));break
        seg.pop(i)
    rings.append(r)
print('rings',[len(r) for r in rings])
V=[]
for b in json.load(open('/home/claude/v.json'))['results']['bindings']:
    lo,la=b['c']['value'][6:-1].split(); n=b['pLabel']['value']
    if n not in [v[0] for v in V]: V.append([n,round(float(la),5),round(float(lo),5)])
vn={v[0] for v in V}
for o in info.OKR: assert not o[2] or o[2] in vn,o
print(len(V),'villages')
D=dict(places=L,people=info.PEOPLE,okr=[list(o) for o in info.OKR],mon=info.MON,taxi=info.TAXI,news=info.NEWS,cred=info.CRED,vil=V,border=rings)
json.dump(D,open('/home/claude/zhambyl-gid/data.json','w'),ensure_ascii=False,separators=(',',':'))
print(os.path.getsize('/home/claude/zhambyl-gid/data.json'))
o='/home/claude/zhambyl-gid/images/'; I='/home/claude/img/'
def sv(im,n,w): im=ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((w,w)); im.save(o+n,quality=84)
sv(Image.open(I+'c1.jpg'),'tanbaly.jpg',900); sv(Image.open(I+'c8.jpg').crop((0,250,960,970)),'uzynagash.jpg',900)
n=Image.open(I+'nurgisa.jpg'); sv(n.crop((170,190,820,840)),'p-nurgisa.jpg',500)
z=Image.open(I+'zhkal.jpg'); sv(z.crop((0,85,170,255)),'p-zhambyl.jpg',400)
