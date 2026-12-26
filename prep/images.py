"""去背人物、機器、商品圖、Logo → assets/ 與 src/cutouts.json"""
import cv2, json, numpy as np, subprocess, sys, os
from PIL import Image
import os; S=os.environ.get('TOOLS','.tools').rstrip('/')+'/'; R='prep/raw/'
src=open('prep/shapes.py').read().split('# ---------- 蝴蝶')[0]; exec(src)
# 先裁切要去背的來源
A=cv2.imread(R+'pd_1476.jpg'); B=cv2.imread(R+'pd_1478.jpg')           # 同一張照片、不同壓字 → 對位後互補
ma=np.zeros(A.shape[:2],'uint8'); ma[720:2100,0:1050]=255; mb=np.zeros(B.shape[:2],'uint8'); mb[380:930,20:500]=255
sf=cv2.SIFT_create(8000,contrastThreshold=.01); gr=lambda i:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY)
ka,da=sf.detectAndCompute(gr(A),ma); kb,db=sf.detectAndCompute(gr(B),mb)
mt=[m for m,n in cv2.BFMatcher().knnMatch(db,da,k=2) if m.distance<.75*n.distance]
Hm,inl=cv2.estimateAffinePartial2D(np.float32([kb[m.queryIdx].pt for m in mt]),np.float32([ka[m.trainIdx].pt for m in mt]),ransacReprojThreshold=4,maxIters=5000)
Bw=cv2.warpAffine(B,Hm,(A.shape[1],A.shape[0]),flags=cv2.INTER_CUBIC)
Bw=cv2.GaussianBlur(Bw,(0,0),1.2)*-.6+Bw*1.6                                    # B 解析度較低，輕微銳化
use=np.zeros(A.shape[:2],'float32'); use[1232:1575]=1; use[1575:,790:]=1; use=cv2.GaussianBlur(use,(0,0),5)[...,None]
M=np.clip(A*(1-use)+Bw*use,0,255).astype('uint8'); cv2.imwrite(S+'src_costarica.png',M[740:1865,0:1130])
cv2.imwrite(S+'src_machine.png',cv2.resize(cv2.imread(R+'eq_837.jpg'),None,fx=1.6,fy=1.6,interpolation=cv2.INTER_CUBIC))
cv2.imwrite(S+'src_machine2.png',cv2.resize(cv2.imread(R+'eq_788.jpg'),None,fx=1.6,fy=1.6,interpolation=cv2.INTER_CUBIC))
subprocess.run([sys.executable,S+'cut.py',S+'src_costarica.png'])
for n in ('machine','machine2'):                                         # 白底機器：由邊界往內灌，內部亮面不會破洞
    q=cv2.imread(S+f'src_{n}.png'); hh,ww=q.shape[:2]; q=cv2.copyMakeBorder(q,2,2,2,2,cv2.BORDER_CONSTANT,value=(254,254,254)); fm=np.zeros((hh+6,ww+6),'uint8'); g=cv2.GaussianBlur(q,(0,0),1)
    cv2.floodFill(g,fm,(0,0),0,(5,)*3,(5,)*3,8|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8)); bg=fm[3:-3,3:-3]>0; cv2.imwrite(S+f'cut_src_{n}.png',np.dstack([q[2:-2,2:-2],np.where(bg,0,255).astype('uint8')]))
# (檔名, 裁切 x0,y0,x1,y1, 邊框px)
J={'ethiopia':('cut_banner04',0,90,1000,886,14),'sidama':('cut_ad01-1',0,0,430,427,8),'kenya':('cut_banner03',0,0,700,886,14),
   'colombia':('cut_banner02',1150,0,1800,726,14),'costarica':('cut_src_costarica',0,0,9999,9999,12),'machine':('cut_src_machine',0,0,9999,9999,0),'machine2':('cut_src_machine2',0,0,9999,9999,0)}
cut={}
for k,(f,x0,y0,x1,y1,b) in J.items():
    a=cv2.imread(S+f+'.png',cv2.IMREAD_UNCHANGED)
    if a is None: print('missing',k); continue
    a=a[y0:y1,x0:x1]; m=(a[...,3]>110).astype('uint8')
    n,c,st,_=cv2.connectedComponentsWithStats(m); 
    big=st[1:,4].max(); m=np.isin(c,[i for i in range(1,n) if st[i,4]>big*.02]).astype('uint8')
    ys,xs=np.where(m); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    a=a[y0:y1,x0:x1].copy(); m=m[y0:y1,x0:x1]
    # 去邊緣雜色：alpha 內縮 1.5px，邊緣顏色由內部往外推
    er=cv2.erode(m,np.ones((3,3)),iterations=4 if k.startswith('machine') else 2); al=cv2.GaussianBlur(er.astype('float32'),(0,0),.9)
    core=cv2.erode(m,np.ones((3,3)),iterations=4); rgb=a[...,:3]
    rgb=cv2.inpaint(rgb,((core==0)&(cv2.dilate(m,np.ones((5,5)))>0)).astype('uint8'),3,cv2.INPAINT_TELEA)
    keepc=(core>0)[...,None]; rgb=np.where(keepc,a[...,:3],(rgb*.6+a[...,:3]*.4).astype('uint8') if b else a[...,:3])
    o=np.dstack([rgb,(al*255).astype('uint8')]); H,W=m.shape
    Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)).save(f'assets/{k}.webp',quality=88,method=6)
    e={'w':W,'h':H}
    if b:
        P=60; mm=cv2.copyMakeBorder(m,P,P,P,P,cv2.BORDER_CONSTANT); mm=cv2.dilate(mm,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*b+1,)*2)); mm=cv2.morphologyEx(mm,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41)))
        mm[P+H:]=0
        e['shape']=[{'o':[[round(float((x-P-W/2)/H),4),round(float((H-(y-P))/H),4)] for x,y in q],'h':[[[round(float((x-P-W/2)/H),4),round(float((H-(y-P))/H),4)] for x,y in h] for h in hs]} for q,hs in polys(mm,2000,3,1.0)]
    cut[k]=e; print(k,W,H,os.path.getsize(f'assets/{k}.webp')//1024,'KB')
json.dump(cut,open('src/cutouts.json','w'),separators=(',',':'))
# 商品海報
for i in (1746,1750,1762,1764,1740,1285,818,827):
    p=Image.open(R+f'pd_{i}.jpg').convert('RGB'); p.thumbnail((560,800),Image.LANCZOS); p.save(f'assets/pd_{i}.webp',quality=80,method=6)
# Logo
a=cv2.imread(R+'pd_818.jpg')[35:205,30:240]; K=8; a=cv2.resize(a,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4); a=cv2.GaussianBlur(a,(0,0),K*.33)
m=(a[...,0]>150).astype('uint8'); ys,xs=np.where(m); m=m[ys.min()-4:ys.max()+5,xs.min()-4:xs.max()+5]; H,W=m.shape
P=polys(m,90,2.4,1.1); d=''
for o,hs in P:
    for r in [o]+hs: d+='M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in r)+'Z'
json.dump({'w':W,'h':H,'d':d},open('src/logo.json','w')); print('logo',W,H,len(d))
