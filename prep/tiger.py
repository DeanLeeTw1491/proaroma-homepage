"""把銀色豆袋上的老虎與字母描成紙雕用的向量多邊形 → src/tiger.json"""
import cv2,json,sys,numpy as np
W,H,K=1060,1400,2
im=cv2.imread('prep/raw/tiger-bag.jpg')
M=cv2.getPerspectiveTransform(np.float32([[232,480],[1262,440],[1306,1800],[262,1858]]),np.float32([[0,0],[W*K,0],[W*K,H*K],[0,H*K]]))
r=cv2.warpPerspective(im,M,(W*K,H*K),flags=cv2.INTER_CUBIC); r=cv2.bilateralFilter(r,7,30,5)
h,s,v=cv2.split(cv2.cvtColor(r,cv2.COLOR_BGR2HSV)); b,g,R=[c.astype(int) for c in cv2.split(r)]
yy,xx=np.mgrid[0:H*K,0:W*K]/K
med=lambda m,k=9: cv2.medianBlur(m.astype('uint8')*255,k)>0
org=med((R-b>70)&(h>7)&(h<27)&(s>120)&(v>70))
blue=((b-R>22)&(b-g>16)&(s>95))|((yy>985)&~org&(((b-R)/(b+1.)>.24)|(v<52))&(s>60))
blue=med(blue&~org)
def poly(pts):
    m=np.zeros((H*K,W*K),'uint8'); cv2.fillPoly(m,[np.int32(np.array(pts)*K)],255); return m>0
def spline(pts,n=16):
    p=np.array(pts,float); q=[]; N=len(p)
    for i in range(N):
        a,b_,c,d=p[i-1],p[i],p[(i+1)%N],p[(i+2)%N]
        for t in np.linspace(0,1,n,endpoint=False): q.append(.5*((2*b_)+(-a+c)*t+(2*a-5*b_+4*c-d)*t*t+(-a+3*b_-3*c+d)*t**3))
    return poly(q)
el=lambda k: cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(k*K)|1,int(k*K)|1))
dil=lambda m,k: cv2.dilate(m.astype('uint8'),el(k*2))>0
ero=lambda m,k: cv2.erode(m.astype('uint8'),el(k*2))>0
opn=lambda m,k: dil(ero(m,k),k); cls=lambda m,k: ero(dil(m,k),k)
# 三色標籤：白邊歸給最近的顏色
sil=ero(~(blue|org),4.5)
dist=[cv2.distanceTransform((~m).astype('uint8'),cv2.DIST_L2,5) for m in (blue,org,sil)]
lab=np.argmin(np.stack(dist),0)            # 0 藍 1 橘 2 銀
for x,y,p,q in ((272,806,46,50),(470,778,28,42)): lab[(((xx-x)/p)**2+((yy-y)/q)**2<1)&(lab==1)]=2   # 眼白上的反光
# 範圍
head=spline([(136,600),(134,540),(165,506),(205,502),(245,540),(272,612),(330,600),(398,598),(420,545),(462,510),(502,512),(528,550),(532,620),(524,690),(552,760),(572,850),(572,930),(548,985),(500,1018),(430,1018),(375,1042),(300,1050),(215,1024),(150,992),(112,920),(108,860),(120,790),(150,700),(152,672)])
body=spline([(150,700),(330,760),(520,900),(560,1020),(575,1110),(588,1200),(585,1300),(540,1368),(430,1392),(300,1392),(170,1372),(70,1310),(14,1215),(6,1110),(26,985),(66,880)])
arm=spline([(322,1140),(420,1110),(552,1090),(590,1122),(584,1200),(520,1236),(420,1274),(330,1292),(292,1256),(290,1180)])
cup=spline([(549,1012),(580,992),(640,986),(696,990),(716,1012),(710,1066),(690,1116),(660,1140),(610,1142),(578,1118),(556,1070)])
def polys(mask,minA=60,eps=.55,sig=2.2):
    m=cv2.GaussianBlur(mask.astype('float32'),(0,0),sig)>.5
    cs,hh=cv2.findContours(m.astype('uint8'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); out=[]
    if hh is None: return out
    f=lambda c: (cv2.approxPolyDP(c,eps*K,True)[:,0]/K)
    for i,c in enumerate(cs):
        if hh[0][i][3]!=-1 or cv2.contourArea(c)<minA*K*K: continue
        o=f(c)
        if len(o)<4: continue
        hs=[];j=hh[0][i][2]
        while j!=-1:
            if cv2.contourArea(cs[j])>minA*K*K and len(f(cs[j]))>=4: hs.append(f(cs[j]))
            j=hh[0][j][0]
        out.append((o,hs))
    return out
U=420.; CX,CY=338.,930.                    # 正規化：老虎高約 2.1
nz=lambda P,cx=CX,cy=CY,u=U:[{'o':[[round((x-cx)/u,4),round((cy-y)/u,4)] for x,y in o],'h':[[[round((x-cx)/u,4),round((cy-y)/u,4)] for x,y in q] for q in hs]} for o,hs in P]
pup=[(286,806,21),(464,778,20)]
P=np.zeros_like(head)
for x,y,q in pup: P|=(xx-x)**2+(yy-y)**2<(q+3)**2
org_h=opn((lab==1)&ero(head,9),1.2); 
sil_h=opn(((lab==2)|(P&(lab!=1)))&ero(head,9),2.5)
hair=(lab==0)
bodyIn=ero(body,10)&~ero(arm,4)
org_b=opn((lab==1)&bodyIn,1.2); sil_b=opn(((lab==2)&bodyIn&(xx>385)&(yy>1030)),4)
arm_o=opn((lab==1)&ero(arm,8),1.6)
arm_s=arm
wh=opn(blue&poly([(520,740),(660,740),(660,960),(560,960),(566,850)]),2)&~ero(head,14)
st=[opn(blue&poly(p),2) for p in ([(640,775),(716,775),(716,960),(640,960)],[(700,750),(790,750),(790,955),(716,955),(700,930)])]
out={'head':{'base':nz(polys(head)),'orange':nz(polys(org_h,170)),'silver':nz(polys(sil_h,120))},
 'body':{'base':nz(polys(body)),'orange':nz(polys(org_b)),'silver':nz(polys(sil_b,200))},
 'arm':{'base':nz(polys(arm_s)),'orange':nz(polys(arm_o,150))},
 'cup':{'base':nz(polys(dil(cup,5))),'silver':nz(polys(ero(cup,7)&(yy>1026))),'coffee':nz(polys(ero(cup,7)&(yy<1014)))},
 'whisker':nz(polys(wh)),'steam':[nz(polys(m)) for m in st],'pupil':[[round((x-CX)/U,4),round((CY-y)/U,4),round(q/U,4)] for x,y,q in pup]}
# 袋面的橘色字母與豆子
box={'O':(108,190,272,336),'F':(290,374,468,586),'bean1':(494,388,618,514),'E':(582,482,756,618),'F2':(764,464,940,682),'bean2':(590,632,738,742),'E2':(864,650,966,804),'sq':(778,792,912,926),'bean3':(138,382,240,454),'bean4':(236,300,334,376),'C':(788,846,984,1040)}
out['back']=nz(polys(dil(head|body|arm|cup,12)|dil(wh,6))); out['steamBack']=[nz(polys(dil(m,6))) for m in st]
out['bits']={}
def pick(x0,y0,x1,y1,minA=150):   # 只留完整落在框裡的碎片
    n,L,st_,ct=cv2.connectedComponentsWithStats(org.astype('uint8')); m=np.zeros_like(org)
    for i in range(1,n):
        x,y,w,h_,a=st_[i]/np.array([K,K,K,K,K*K])
        if a>minA and x>=x0 and y>=y0 and x+w<=x1 and y+h_<=y1: m|=L==i
    return m
for k,(x0,y0,x1,y1) in box.items(): out['bits'][k]=nz(polys(pick(x0-6,y0-6,x1+6,y1+6),30),(x0+x1)/2,(y0+y1)/2,150.)
tz=dil(head|body|arm|cup,4)
out['print']=nz(polys(org&~tz&(xx>60)&(xx<1010)&(yy>60),40),0,0,1000.)   # 整面袋子的印花，做銀袋用
# 袋上沒有的 P、R、A、M：照同樣的粗筆刷筆觸畫（O 直接用袋上的）
def glyph(strokes,seed,w=.106,S=220):
    rg=np.random.default_rng(seed); n=int(S*1.7)*K; Y,X=np.mgrid[0:n,0:n]/(S*K)-.35; d=np.full((n,n),9.)
    for pts in strokes:                                     # 每筆：控制點 → 平滑曲線，粗細略有變化
        p=np.array(pts,float); p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); q=[]
        for i in range(1,len(p)-2):
            a,b_,c,e=p[i-1:i+3]
            for s_ in np.linspace(0,1,14,endpoint=i==len(p)-3): q.append(.5*((2*b_)+(-a+c)*s_+(2*a-5*b_+4*c-e)*s_*s_+(-a+3*b_-3*c+e)*s_**3))
        q=np.array(q); r0,r1=rg.uniform(.92,1.1,2)
        for i in range(len(q)-1):
            u=q[i+1]-q[i]; L=(u**2).sum()+1e-9; h_=np.clip(((X-q[i][0])*u[0]+(Y-q[i][1])*u[1])/L,0,1); s_=(i+h_)/(len(q)-1)
            d=np.minimum(d,np.hypot(X-q[i][0]-h_*u[0],Y-q[i][1]-h_*u[1])-w*(r0+(r1-r0)*s_))
    ns=lambda f: cv2.resize(rg.random((f,f)).astype('float32'),(n,n),interpolation=cv2.INTER_CUBIC)-.5
    d=d+ns(9)*.03+ns(34)*.016+ns(90)*.007                    # 手刻邊緣
    dry=(ns(60)+ns(120)*.8>.56)&(Y>.8)                       # 筆尾乾刷的小缺口
    return nz(polys((d<0)&~dry,30,.5,2.),.5*S+.35*S,.5*S+.35*S,S)
out['bits']['P']=glyph([[(.16,.1),(.14,.5),(.17,.93)],[(.17,.12),(.52,.08),(.7,.3),(.5,.54),(.2,.56)]],3)
out['bits']['R']=glyph([[(.15,.1),(.17,.5),(.13,.93)],[(.16,.12),(.5,.08),(.66,.29),(.48,.5),(.2,.52)],[(.36,.54),(.52,.72),(.72,.92)]],5)
out['bits']['A']=glyph([[(.42,.08),(.27,.48),(.08,.93)],[(.42,.08),(.6,.5),(.76,.92)],[(.24,.66),(.45,.63),(.62,.66)]],8,.1)
out['bits']['M']=glyph([[(.16,.1),(.12,.5),(.08,.93)],[(.17,.1),(.32,.4),(.49,.64)],[(.49,.64),(.66,.38),(.8,.09)],[(.8,.1),(.85,.5),(.9,.93)]],11,.098)
json.dump({k:v for k,v in out.items() if k not in('back','steamBack')},open('src/tiger.json','w'),separators=(',',':'))
# 對照圖
S=900; cv=np.full((S,S*2,3),(214,210,205),'uint8'); C={'b':(158,58,28),'o':(29,148,247),'s':(238,234,230)}
def draw(P,c,ox=330,oy=430,u=330):
    for p in P:
        cv2.fillPoly(cv,[np.int32([[x*u+ox,oy-y*u] for x,y in q]) for q in [p['o'],*p['h']]],c,cv2.LINE_AA)
for k in('body','head'):
    draw(out[k]['base'],C['b']);draw(out[k]['orange'],C['o']);draw(out[k]['silver'],C['s'])
draw(out['cup']['base'],C['b']);draw(out['cup']['silver'],C['s']);draw(out['arm']['base'],C['b']);draw(out['arm']['orange'],C['o']);draw(out['whisker'],C['b']);[draw(q,C['b']) for q in out['steam']]
for x,y,q in out['pupil']: cv2.circle(cv,(int(x*330+330),int(430-y*330)),int(q*330),C['b'],-1,cv2.LINE_AA)
for i,(k,p) in enumerate(out['bits'].items()): draw(p,C['o'],S+120+(i%4)*215,110+(i//4)*220,150 if k in 'PRAM' else 120)
if len(sys.argv)>1: cv2.imwrite(sys.argv[1],cv)
import os; print(os.path.getsize('src/tiger.json')//1024,'KB',{k:(sum(len(p['o'])+sum(map(len,p['h'])) for q in (v.values() if isinstance(v,dict) and k!='bits' else []) for p in q)) for k,v in out.items()})
