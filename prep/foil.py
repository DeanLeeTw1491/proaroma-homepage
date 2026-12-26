"""銀箔皺褶的法線貼圖（可無縫重複）→ assets-tiger/foil.webp"""
import cv2,numpy as np
n=1024; rg=np.random.default_rng(12)
def noise(f):                                   # 週期性平滑雜訊
    g=rg.random((f,f)).astype('float32'); g=np.pad(g,((2,2),(2,2)),'wrap'); s=n//f
    return cv2.resize(g,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)[2*s:2*s+n,2*s:2*s+n]
wx,wy=(noise(4)-.5)*150,(noise(4)-.5)*150; y,x=np.mgrid[0:n,0:n].astype('float32')
warp=lambda a: cv2.remap(a,((x+wx)%n).astype('float32'),((y+wy)%n).astype('float32'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
ridge=lambda f,p: warp((1-np.abs(2*noise(f)-1))**p)
mask=lambda f,a: np.clip((warp(noise(f))-a)/.3,0,1)          # 摺痕只出現在幾處，大部分是平滑的箔面
h=noise(4)*52+warp(noise(8))*13+ridge(4,16)*mask(4,.45)*13+ridge(8,18)*mask(8,.55)*6+noise(256)*.05
k=lambda a: np.stack([np.roll(a,1,1)-np.roll(a,-1,1),np.roll(a,-1,0)-np.roll(a,1,0)],-1)
h=cv2.GaussianBlur(np.pad(h,16,'wrap'),(0,0),1.6)[16:-16,16:-16]; d=k(h)*1.05
N=np.dstack([d,np.ones((n,n))]); N/=np.linalg.norm(N,axis=2,keepdims=True)
N=cv2.resize(N.astype('float32'),(640,640),interpolation=cv2.INTER_AREA); N/=np.linalg.norm(N,axis=2,keepdims=True)
im=np.clip((N*.5+.5)*255+(rg.random(N.shape)-.5)*.6,0,255).round().astype('uint8')[:,:,::-1]
cv2.imwrite('assets-tiger/foil.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101])   # 無損：有損壓縮會讓反光出現方塊; import os; print('foil',os.path.getsize('assets-tiger/foil.webp')//1024,'KB')
