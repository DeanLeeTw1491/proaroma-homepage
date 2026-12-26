"""把蝴蝶徽章、國家地形轉成紙雕用的向量多邊形 → src/shapes.json"""
import cv2, json, numpy as np, sys
import os; S=os.environ.get('TOOLS','.tools').rstrip('/')+'/'
RAW='prep/raw/'
rng=np.random.default_rng(7)

def smooth(c,sig=2.0):
    c=c.astype(float); n=len(c)
    if n<8: return c
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[c,c[:1]],axis=0).T))]
    m=max(12,int(d[-1]/2)); t=np.linspace(0,d[-1],m,endpoint=False); cc=np.r_[c,c[:1]]
    p=np.c_[np.interp(t,d,cc[:,0]),np.interp(t,d,cc[:,1])]
    r=int(3*sig)+1; r=min(r,m//2-1); k=np.exp(-np.arange(-r,r+1)**2/(2*sig**2)); k/=k.sum()
    q=np.r_[p[-r:],p,p[:r]]
    return np.c_[np.convolve(q[:,0],k,'valid'),np.convolve(q[:,1],k,'valid')]

def polys(mask,minA=40,sig=2.0,eps=.6,holes=True):
    cs,h=cv2.findContours(mask.astype('uint8'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    out=[]
    if h is None: return out
    for i,c in enumerate(cs):
        if h[0][i][3]!=-1 or cv2.contourArea(c)<minA: continue
        f=lambda c: cv2.approxPolyDP(smooth(c[:,0],sig).astype('float32')[:,None],eps,True)[:,0]
        o=f(c)
        if len(o)<4: continue
        hs=[]; j=h[0][i][2]
        while holes and j!=-1:
            if cv2.contourArea(cs[j])>=minA:
                q=f(cs[j]); 
                if len(q)>=4: hs.append(q)
            j=h[0][j][0]
        out.append((o,hs))
    return out

# ---------- 蝴蝶 ----------
im=cv2.imread(RAW+'banner01-2.jpg')[190:690,1490:1930]
K=6; W=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4); W=cv2.GaussianBlur(W,(0,0),K*.45)
pal=np.array([[99,160,197],[125,8,114],[18,0,230],[0,241,255]],float) # BGR kraft,purple,red,yellow
lab=((W[:,:,None,:].astype(float)-pal)**2).sum(-1).argmin(-1).astype('uint8')
H_,W_=lab.shape; s=K/2.2                       # 968px 看圖座標 → 工作座標
yy,xx=np.mgrid[:H_,:W_]
def poly(pts):
    m=np.zeros_like(lab); cv2.fillPoly(m,[np.int32(np.array(pts)*s)],1); return m>0
CX=480.5*s; CY=505*s; U=1/(300*s)              # 300 看圖像素 = 1 單位
right=poly([(499,492),(510,461),(529,406),(556,368),(594,316),(640,255),(665,200),(690,120),(925,120),(925,1040),(560,1040),(533,800),(529,720),(514,610),(500,540),(497,505)])
center=poly([(272,115),(688,115),(663,200),(638,255),(593,315),(555,367),(528,406),(509,461),(498,492),(496,505),(500,540),(512,610),(526,720),(532,800),(520,820),(440,820),(428,800),(434,720),(448,610),(460,540),(464,505),(462,492),(451,461),(432,406),(405,367),(367,315),(322,255),(297,200)])&~(((xx/s-482.5)**2+(yy/s-129.5)**2)<111**2)
def norm(p): return [[round(float((x-CX)*U),4),round(float((CY-y)*U),4)] for x,y in p]
def pack(ps): return [{'o':norm(o),'h':[norm(h) for h in hs]} for o,hs in ps]
out={}
fg=(lab>0)&right
n,cc,st,_=cv2.connectedComponentsWithStats(fg.astype('uint8'),connectivity=8)
wing=cc==(1+st[1:,4].argmax())
wing=cv2.morphologyEx(wing.astype('uint8'),cv2.MORPH_CLOSE,np.ones((9,9)))
cs,_=cv2.findContours(wing,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); wing[:]=0; cv2.drawContours(wing,[max(cs,key=cv2.contourArea)],-1,1,-1)
out['wingRed']=pack(polys((lab==2)&(wing>0),60*s*s/4,3,.9))
out['wingYellow']=pack(polys((lab==3)&(wing>0),30*s*s/4,3,.9))
# 可變形輪廓：root→外緣→後翅末端→內緣→root，固定點數
def ring(mask,grow):
    m=cv2.copyMakeBorder(mask,200,200,200,200,cv2.BORDER_CONSTANT)
    if grow: m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,)*2))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=smooth(max(cs,key=cv2.contourArea)[:,0]-200,4+grow*.25)
    p=np.c_[(c[:,0]-CX)*U,(CY-c[:,1])*U]
    a=np.roll(p,1,0); area=np.sum(a[:,0]*p[:,1]-p[:,0]*a[:,1])
    if area>0: p=p[::-1]                       # 順時針：上→外→下
    i0=np.argmin(np.hypot(p[:,0]-.05,p[:,1]-.08)); p=np.roll(p,-i0,0)
    i1=len(p)//2+np.argmin(np.hypot(p[len(p)//2:,0]-.42,p[len(p)//2:,1]+1.48))
    def rs(q,n):
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; t=np.linspace(0,d[-1],n)
        return np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
    A=rs(p[:i1+1],221); B=rs(np.r_[p[i1:],p[:1]],41)
    return np.r_[A[:-1],B[:-1]]
out['wingRings']=[[round(float(v),4) for v in ring(wing,g).ravel()] for g in (0,16,34,54,76)]
c=center
def keep(m,a): return polys(m,a*s*s/4,2.2,.7)
out['bodyPurple']=pack(keep((lab==1)&c,30)); out['bodyRed']=pack(keep((lab==2)&c,120)); out['bodyYellow']=pack(keep((lab==3)&c,30))
# ---------- 國家地形 ----------
topo=json.load(open(S+'tgz/world-atlas/package/countries-10m.json')); sc,tr=topo['transform']['scale'],topo['transform']['translate']
arcs=[np.cumsum(np.array(a),0)*sc+tr for a in topo['arcs']]
def geo(i): 
    g=[g for g in topo['objects']['countries']['geometries'] if g.get('id')==i][0]
    P=g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]
    R=[]
    for p in P:
        q=[]
        for a in p[0]:
            r=arcs[a] if a>=0 else arcs[~a][::-1]; q+=list(r if not q else r[1:])
        R.append(np.array(q))
    return max(R,key=lambda r:abs(np.sum(r[:-1,0]*r[1:,1]-r[1:,0]*r[:-1,1])))
def fbm(n,seed):
    r=np.random.default_rng(seed); z=np.zeros((n,n),'float32')
    for o,a in ((4,1),(8,.5),(16,.22)): z+=a*cv2.resize(r.standard_normal((o,o)).astype('float32'),(n,n),interpolation=cv2.INTER_CUBIC)
    return z/np.abs(z).max()
def terrain(i,L,seed,rough):
    g=geo(i); lat=np.deg2rad(g[:,1].mean()); g=np.c_[g[:,0]*np.cos(lat),g[:,1]]
    g-= (g.max(0)+g.min(0))/2; sz=np.ptp(g,axis=0).max(); g/=sz
    N=900; p=np.c_[(g[:,0]*.86+.5)*N,(.5-g[:,1]*.86)*N]
    m=np.zeros((N,N),'uint8'); cv2.fillPoly(m,[np.int32(p)],1); m=(cv2.GaussianBlur(m.astype('float32'),(0,0),4)>.5).astype('uint8')
    d=cv2.distanceTransform(m,cv2.DIST_L2,5); d/=d.max(); h=d*(1-rough)+rough*(fbm(N,seed)*.5+.5)*np.sqrt(d)
    h/=h.max(); r=[]
    for k in range(L):
        mm=(m>0) if k==0 else (h>.12+.74*(k/L)**.9)
        q=polys(mm,500 if k else 900,4 if k else 2,1.0)
        f=lambda p:[[round(float((x/N-.5)/.86),4),round(float((.5-y/N)/.86),4)] for x,y in p]
        r.append([{'o':f(o),'h':[f(x) for x in hs]} for o,hs in q])
    return r
out['geo']={'ethiopia':terrain('231',7,3,.45),'kenya':terrain('404',7,11,.45),'colombia':terrain('170',7,5,.45),'costarica':terrain('188',6,8,.3),'taiwan':terrain('158',7,21,.25)}
_g=geo('158'); _l=np.deg2rad(_g[:,1].mean()); _g=np.c_[_g[:,0]*np.cos(_l),_g[:,1]]; _g-=(_g.max(0)+_g.min(0))/2; _g/=np.ptp(_g,axis=0).max()
N_=1400; _m=np.zeros((N_,N_),'uint8'); cv2.fillPoly(_m,[np.int32(np.c_[(_g[:,0]*.6+.5)*N_,(.5-_g[:,1]*.6)*N_])],1); _d=cv2.distanceTransform(1-_m,cv2.DIST_L2,5)
out['sea']=[[{'o':[[round(float((x/N_-.5)/.6),4),round(float((.5-y/N_)/.6),4)] for x,y in o],'h':[]} for o,_ in polys(cv2.GaussianBlur((_d<k).astype('float32'),(0,0),9)>.5,3000,6,1.2)] for k in (125,80,38)]
g=geo('158'); lat=np.deg2rad(g[:,1].mean()); g2=np.c_[g[:,0]*np.cos(lat),g[:,1]]; c0=(g2.max(0)+g2.min(0))/2; z0=np.ptp(g2-c0,axis=0).max()
out['taichung']=[round(float((120.64*np.cos(lat)-c0[0])/z0),4),round(float((24.23-c0[1])/z0),4)]
out['bodySkin']=[{'o':[[round((X-480.5)/300,4),round((505-Y)/300,4)] for X,Y in ((430,384),(530,384),(514,474),(460,474))],'h':[]}]
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.varLib.instancer import instantiateVariableFont
def glyphs(font,text):
    gs=font.getGlyphSet(); cm=font.getBestCmap(); em=font['head'].unitsPerEm; x=0; R=[]
    for ch in text:
        n=cm[ord(ch)]; pen=DecomposingRecordingPen(gs); gs[n].draw(pen); cs=[]; cur=None
        for op,a in pen.value:
            if op=='moveTo': c=[a[0]]; cur=a[0]
            elif op=='lineTo': c.append(a[0]); cur=a[0]
            elif op=='qCurveTo':
                pts=list(a); off=pts[:-1]; end=pts[-1]
                for i,q in enumerate(off):
                    e=end if i==len(off)-1 else ((q[0]+off[i+1][0])/2,(q[1]+off[i+1][1])/2)
                    for t_ in np.linspace(0,1,7)[1:]: c.append(((1-t_)**2*cur[0]+2*t_*(1-t_)*q[0]+t_*t_*e[0],(1-t_)**2*cur[1]+2*t_*(1-t_)*q[1]+t_*t_*e[1]))
                    cur=e
            elif op=='curveTo':
                p1,p2,p3=a
                for t_ in np.linspace(0,1,9)[1:]: c.append(tuple((1-t_)**3*cur[i]+3*t_*(1-t_)**2*p1[i]+3*t_*t_*(1-t_)*p2[i]+t_**3*p3[i] for i in (0,1)))
                cur=p3
            elif op=='closePath': cs.append(np.array(c))
        if not cs: x+=font['hmtx'][n][0]; continue
        ar=lambda q:np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1])/2
        from shapely.geometry import Polygon
        from shapely.ops import unary_union
        big=max(cs,key=lambda q:abs(ar(q))); sg=np.sign(ar(big))
        u=unary_union([Polygon(q).buffer(0) for q in cs if np.sign(ar(q))==sg]); hol=[Polygon(q).buffer(0) for q in cs if np.sign(ar(q))!=sg]
        if hol: u=u.difference(unary_union(hol))
        for pg in (u.geoms if hasattr(u,'geoms') else [u]):
            f=lambda q:[[round((px+x)/em,4),round(py/em,4)] for px,py in list(q.coords)[:-1]]
            R.append({'o':f(pg.exterior),'h':[f(i) for i in pg.interiors]})
        x+=font['hmtx'][n][0]
    return {'w':round(x/em,4),'p':R}
import os
if not os.path.exists(S+'tgz/NotoSerifTC-900.ttf'): F=TTFont(S+'tgz/NotoSerifTC.ttf'); instantiateVariableFont(F,{'wght':900}).save(S+'tgz/NotoSerifTC-900.ttf')
F=TTFont(S+'tgz/NotoSerifTC-900.ttf')
Lo=TTFont(S+'tgz/LondrinaSolid-Black.ttf')
out['text']={**{k:glyphs(F,k) for k in ('勁','香')},**{k:glyphs(Lo,k) for k in ('ETHIOPIA','KENYA','COLOMBIA','COSTA RICA','XLVI')}}
json.dump(out,open('src/shapes.json','w'),separators=(',',':'))
print({k:(len(v)) for k,v in out.items()})
# 檢查圖
V=np.full((1400,2600,3),(99,160,197),'uint8'); f=lambda p,ox,oy,z:np.int32([[ox+x*z,oy-y*z] for x,y in p])
def dr(P,col,ox,oy,z,mir=False):
    for q in P:
        for a in ([1,-1] if mir else [1]): cv2.fillPoly(V,[f([(a*x,y) for x,y in r],ox,oy,z) for r in [q['o']]+q['h']],col,cv2.LINE_AA)
for r,col in zip(out['wingRings'][::-1],[(40,40,200),(0,150,255),(0,220,255),(200,120,230),(125,8,114)]):
    p=np.array(r).reshape(-1,2)
    for a in (1,-1): cv2.fillPoly(V,[f(p*[a,1],650,560,420)],col,cv2.LINE_AA)
dr(out['wingRed'],(18,0,230),650,560,420,True); dr(out['wingYellow'],(0,241,255),650,560,420,True)
dr(out['bodyRed'],(18,0,230),650,560,420); dr(out['bodyPurple'],(125,8,114),650,560,420); dr(out['bodyYellow'],(0,241,255),650,560,420)
p=np.array(out['wingRings'][0]).reshape(-1,2)
for j,q in enumerate(p[::20]): cv2.putText(V,str(j*20),tuple(int(v) for v in f([q],650,560,420)[0]),0,.6,(255,255,255),2)
for j,(k,t) in enumerate(out['geo'].items()):
    for i,l in enumerate(t): dr(l,(60+25*i,90+22*i,40+30*i),1550+(j%3)*450,350+(j//3)*560,430)
cv2.imwrite(S+'chk.jpg',V)
