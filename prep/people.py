"""老闆娘與老闆：照老虎的畫法（粗藍線、橘色塊、銀白底）手繪成向量紙片 → src/people.json"""
import cv2,json,sys,numpy as np
K=2;X0,Y0,W,H=-330,-70,660,860; U=420.                 # 單位跟老虎相同，兩邊才會等比例
rg=np.random.default_rng(4)
def crv(pts,closed,n=14):
    p=np.array(pts,float); N=len(p); q=[]
    if not closed: p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]])
    for i in range(N if closed else N-1):
        a,b,c,d=[p[(i+j-1)%N] for j in range(4)] if closed else p[i:i+4]
        for t in np.linspace(0,1,n,endpoint=False): q.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    if not closed: q.append(p[-2])
    return np.array(q)
px=lambda q: np.int32((np.asarray(q)-[X0,Y0])*K*16)
class Part:                                             # 0 空、1 藍、2 橘、3 白
    def __init__(s): s.m=np.zeros((H*K,W*K),'uint8')
    def fill(s,pts,c,smooth=True): cv2.fillPoly(s.m,[px(crv(pts,True) if smooth else pts)],c,shift=4); return s
    def line(s,pts,w,c=1,taper=.8):                     # 筆畫：頭粗尾細一點
        q=crv(pts,False); d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; u=np.linspace(0,d[-1],max(3,int(d[-1]/1.2))); q=np.c_[np.interp(u,d,q[:,0]),np.interp(u,d,q[:,1])]
        for i,(x,y) in enumerate(q):
            r=w/2*(1+(taper-1)*i/len(q)); cv2.circle(s.m,tuple(int(v) for v in px([x,y])),int(r*K*16),int(c),-1,shift=4)
        return s
    def dot(s,x,y,r,c,ry=None): cv2.ellipse(s.m,tuple(int(v) for v in px([x,y])),(int(r*K*16),int((ry or r)*K*16)),0,0,360,int(c),-1,shift=4); return s
    def done(s):                                        # 邊緣輕微抖動，像手刻
        n=lambda f,a: cv2.resize(rg.random((f,f)).astype('float32')-.5,(W*K,H*K),interpolation=cv2.INTER_CUBIC)*a*K
        y,x=np.mgrid[0:H*K,0:W*K].astype('float32'); s.m=cv2.remap(s.m,x+n(14,9)+n(70,3.4),y+n(14,9)+n(70,3.4),cv2.INTER_NEAREST); return s
def polys(mask,minA=40,eps=.5,sig=1.8):
    m=cv2.GaussianBlur(mask.astype('float32'),(0,0),sig)>.5; cs,h=cv2.findContours(m.astype('uint8'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); out=[]
    if h is None: return out
    f=lambda c:[[round(float(x)/K+X0,1),round(float(y)/K+Y0,1)] for x,y in cv2.approxPolyDP(c,eps*K,True)[:,0]]
    for i,c in enumerate(cs):
        if h[0][i][3]!=-1 or cv2.contourArea(c)<minA*K*K or len(f(c))<4: continue
        hs=[];j=h[0][i][2]
        while j!=-1:
            if cv2.contourArea(cs[j])>minA*K*K and len(f(cs[j]))>=4: hs.append(f(cs[j]))
            j=h[0][j][0]
        out.append((f(c),hs))
    return out
nz=lambda P:[{'o':[[round(x/U,4),round((360-y)/U,4)] for x,y in o],'h':[[[round(x/U,4),round((360-y)/U,4)] for x,y in q] for q in hs]} for o,hs in P]
pack=lambda p:{'base':nz(polys(p.m>0)),'orange':nz(polys(p.m==2)),'white':nz(polys(p.m==3,18))}
mir=lambda pts:[(-x,y) for x,y in pts]
el=lambda k: cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k*K*2|1,k*K*2|1))

# ---------- 老闆娘 ----------
b=Part()
b.fill([(-62,372),(-150,396),(-198,455),(-220,600),(-216,735),(0,748),(216,735),(218,600),(196,455),(150,396),(62,372),(0,362)],1)
b.fill([(-64,388),(-146,410),(-184,464),(-205,600),(-201,722),(0,732),(201,722),(204,600),(182,464),(146,410),(64,388)],2)
b.fill([(-40,372),(40,372),(52,470),(60,600),(66,740),(-44,740),(-46,600),(-50,470)],3)      # 白襯衫
b.fill([(-34,300),(34,300),(38,378),(0,404),(-38,378)],3)                                   # 脖子
b.line([(-36,378),(0,404),(36,378)],7)
for s in(-1,1): b.line([(s*44,384),(s*54,480),(s*(54 if s<0 else 62),600),(s*(50 if s<0 else 70),740)],10,1,1); b.line([(s*45,382),(s*76,384),(s*104,404)],9); b.line([(s*40,318),(s*39,350),(s*42,380)],8,1,1)
for y in(452,540,628): b.line([(60,y),(92,y-3)],9); b.dot(96,y-3,8,3)                          # 盤扣
for x,y,r in((-128,482,25),(-166,590,24),(-104,612,20),(-150,690,22),(140,470,24),(170,566,22),(128,640,25),(178,682,17)):   # 織錦團花
    b.dot(x,y,r,1).dot(x,y,r-6,2).dot(x,y,r-15,3 if r>21 else 1)
for x,y in((-92,540),(-186,524),(-120,548),(112,560),(150,524),(100,700),(-92,690)): b.dot(x,y,5.5,3)
b.done()
h=Part()
h.fill([(-28,2),(52,0),(126,36),(166,112),(176,205),(186,272),(206,322),(158,346),(104,334),(0,330),(-104,334),(-158,346),(-206,320),(-184,268),(-174,195),(-162,108),(-112,34)],1)
h.fill([(40,82),(14,120),(-42,152),(-110,176),(-117,226),(-100,282),(-56,324),(0,338),(56,324),(100,282),(117,226),(112,168),(78,130)],3)
for q in ([(-10,28),(-78,58),(-124,128)],[(6,48),(-44,92),(-98,128)],[(74,34),(122,78),(142,150)],[(-150,196),(-154,250),(-168,300)],[(152,206),(155,256),(170,304)]): h.line(q,7,2,.4)   # 髮絲
for s in(-1,1): h.dot(s*82,262,16,2,13); h.dot(s*133,284,8,3)
h.line([(-80,186),(-54,174),(-26,180)],8,1,.6).line([(80,184),(54,172),(26,178)],8,1,.6)
h.line([(0,226),(-7,250),(7,254)],6)
h.line([(-112,262),(-92,300),(-52,331),(0,344),(52,331),(92,300),(112,262)],8,1,1)
h.fill([(-36,280),(-14,273),(0,278),(14,273),(36,280),(20,300),(0,306),(-20,300)],2).line([(-38,280),(0,290),(38,280)],5.5,1,1)
h.done()
a=Part()                                                                                     # 比讚的手
ar=[(-168,452),(-226,560),(-196,640),(-104,602)]
a.line(ar,96,1,.86).line(ar,74,2,.84)
a.line([(-112,570),(-86,634)],40,1,1).line([(-110,574),(-88,630)],25,3,1)                     # 袖口
a.fill([(-92,536),(-56,520),(-14,526),(4,560),(0,604),(-34,628),(-76,620),(-96,584)],1).fill([(-82,546),(-54,532),(-20,537),(-8,562),(-11,596),(-38,615),(-70,609),(-85,582)],3)
a.line([(-62,546),(-58,500),(-50,462)],42,1,.86).line([(-62,550),(-58,502),(-50,463)],23,3,.86)
for y in(556,576,596): a.line([(-36,y),(-10,y+1)],5.5,1,1)
for x,y,r in((-206,556,19),(-176,622,15)): a.dot(x,y,r,1).dot(x,y,r-6,2).dot(x,y,r-13,1)
a.done()
lady=dict(body=pack(b),head=pack(h),arm=pack(a),eyes=[[x/U,(360-y)/U,14/U,18/U] for x,y in((-52,222),(52,222))])
backL=cv2.dilate(((b.m>0)|(h.m>0)|(a.m>0)).astype('uint8'),el(10)); lady['back']=nz(polys(backL))

# ---------- 老闆 ----------
b=Part()
b.fill([(-80,362),(-168,390),(-216,452),(-238,600),(-230,735),(0,748),(230,735),(238,600),(216,452),(168,390),(80,362),(0,352)],1)
b.fill([(-82,378),(-160,404),(-201,460),(-222,600),(-215,722),(0,732),(215,722),(222,600),(201,460),(160,404),(82,378)],2)
b.fill([(-40,320),(40,320),(44,366),(0,392),(-44,366)],3)
for s in(-1,1):
    b.fill([(s*30,402),(s*42,360),(s*74,336),(s*96,352),(s*92,396),(s*46,424),(s*6,436),(s*6,412)],1).fill([(s*38,404),(s*50,368),(s*75,349),(s*84,358),(s*80,388),(s*44,411),(s*16,420)],2)   # 立領
    b.line([(s*98,392),(s*164,418),(s*196,470)],8,3,1); b.line([(s*146,486),(s*160,600),(s*150,730)],9,1,.7)                  # 肩線滾邊、手臂
b.line([(0,408),(0,560),(0,738)],25,1,1).line([(0,410),(0,560),(0,738)],14,3,1).line([(0,414),(0,560),(0,738)],4,1,1)          # 拉鍊
b.fill([(52,500),(120,494),(122,538),(54,544)],1,False)                                                                        # 胸前格紋小標
for i in range(4):
    for j in range(2):
        if (i+j)%2==0: x=57+i*15.5;y=505+j*16-i*1.4; b.fill([(x,y),(x+14,y-1),(x+14.6,y+14),(x+.6,y+15)],3,False)
b.line([(-112,612),(-98,672)],7).line([(112,612),(98,672)],7)
b.done()
h=Part()
for s in(-1,1): h.fill([(s*112,176),(s*146,172),(s*156,206),(s*142,246),(s*108,248)],1).fill([(s*114,188),(s*138,186),(s*144,208),(s*133,234),(s*110,236)],3)
h.fill([(-132,150),(-134,215),(-120,290),(-70,344),(0,356),(70,344),(120,290),(134,215),(132,150),(138,84),(98,20),(10,-8),(-92,14),(-140,82)],1)
h.fill([(-119,150),(-121,215),(-108,284),(-64,331),(0,342),(64,331),(108,284),(121,215),(119,150),(108,106),(82,82),(30,76),(-20,92),(-44,70),(-78,84),(-110,112)],3)
h.line([(-92,40),(-10,18),(74,34)],7,2,.4).line([(-60,58),(0,42),(80,58)],6,2,.4)
for s in(-1,1):
    h.dot(s*92,268,15,2,12); h.line([(s*88,138),(s*58,128),(s*26,136)],10,1,.7)
    r=[(s*18,166),(s*96,162),(s*102,222),(s*88,234),(s*30,234),(s*20,222)]; h.fill(r,1,False).line(r+[r[0]],6,1,1)
    h.fill([(s*30,177),(s*88,174),(s*91,217),(s*83,223),(s*36,223),(s*31,216)],3,False); h.line([(s*96,184),(s*122,180)],9,1,1)
h.line([(-22,186),(0,180),(22,186)],9,1,1).line([(0,226),(-9,252),(9,256)],6.5)
h.done()
m=Part(); m.fill([(-50,272),(0,264),(50,272),(36,314),(0,328),(-36,314)],1).fill([(-34,277),(0,272),(34,277),(28,287),(0,290),(-28,287)],3).fill([(-22,309),(0,299),(22,309),(0,320)],2); m.done()
smile=Part()
for s in(-1,1): smile.line([(s*38,206),(s*60,190),(s*82,206)],8.5,1,1)
smile.done()
boss=dict(body=pack(b),head=pack(h),mouth=pack(m),smile=pack(smile))
boss['back']=nz(polys(cv2.dilate(((b.m>0)|(h.m>0)).astype('uint8'),el(10))))
json.dump(dict(lady=lady,boss=boss),open('src/people.json','w'),separators=(',',':'))
if len(sys.argv)>1:
    C={'base':(158,58,28),'orange':(29,148,247),'white':(248,246,244)}; cv=np.full((900,1400,3),(186,84,44),'uint8')
    def dr(P,c,ox): 
        for p in P: cv2.fillPoly(cv,[np.int32([[ox+x*430,430-y*430] for x,y in q]) for q in [p['o'],*p['h']]],c,cv2.LINE_AA)
    for ox,d,parts in((400,lady,('body','head','arm')),(1000,boss,('body','head','mouth','smile'))):
        dr(d['back'],(250,250,250),ox)
        for k in parts:
            for l in('base','orange','white'): dr(d[k][l],C[l],ox)
    for x,y,rx,ry in lady['eyes']: cv2.ellipse(cv,(int(400+x*430),int(430-y*430)),(int(rx*430),int(ry*430)),0,0,360,C['base'],-1,cv2.LINE_AA)
    cv2.imwrite(sys.argv[1],cv)
import os; print(os.path.getsize('src/people.json')//1024,'KB')
