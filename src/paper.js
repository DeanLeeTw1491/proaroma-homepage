/* 紙雕材質與幾何：所有東西都是「有厚度的紙」，紙邊比紙面淺一階 */
import * as THREE from 'three';
import {rng} from './util.js';
import {foilMat} from './foil.js';

let grain,bump;
export const lite=TIGER&&matchMedia('(pointer:coarse)').matches; // 虎袋版在手機、平板上用較省的材質
function makeTextures(){
  const n=512,r=rng(4),mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
  const a=mk(),g=a.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,n,n);
  const im=g.getImageData(0,0,n,n);for(let i=0;i<im.data.length;i+=4){const v=128+(r()-.5)*46;im.data[i]=im.data[i+1]=im.data[i+2]=v}g.putImageData(im,0,0);
  for(let i=0;i<900;i++){ // 紙纖維
    const x=r()*n,y=r()*n,l=8+r()*26,t=r()*6.28;g.strokeStyle=r()<.5?'rgba(255,255,255,.16)':'rgba(0,0,0,.14)';g.lineWidth=.6+r()*.9;
    for(const ox of[0,-n,n])for(const oy of[0,-n,n]){g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+Math.cos(t)*l*.5+(r()-.5)*8,y+oy+Math.sin(t)*l*.5,x+ox+Math.cos(t)*l,y+oy+Math.sin(t)*l);g.stroke()}
  }
  bump=new THREE.CanvasTexture(a);
  const b=mk(),h=b.getContext('2d');h.fillStyle='#fff';h.fillRect(0,0,n,n);h.globalAlpha=.07;h.drawImage(a,0,0);
  grain=new THREE.CanvasTexture(b);grain.colorSpace=THREE.SRGBColorSpace;
  for(const t of[grain,bump]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=lite?1:4}
}
export function paperMat(color,o={}){
  if(!grain)makeTextures();
  return new THREE.MeshLambertMaterial({color,map:grain,...(lite?{}:{bumpMap:bump,bumpScale:o.bump??.9}),...(o.side?{side:o.side}:{})});
}
export function edgeMat(color,k=.32){return new THREE.MeshLambertMaterial({color:new THREE.Color(color).lerp(new THREE.Color('#fff'),k)})}
export const pair=(c,k)=>[paperMat(c),edgeMat(c,k)];

export function toShapes(list,s=1,ox=0,oy=0){
  return list.map(({o,h})=>{
    const sh=new THREE.Shape(o.map(p=>new THREE.Vector2(p[0]*s+ox,p[1]*s+oy)));
    for(const q of h||[])sh.holes.push(new THREE.Path(q.map(p=>new THREE.Vector2(p[0]*s+ox,p[1]*s+oy))));
    return sh;
  });
}
export function scaleUV(g,k){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*k,u.getY(i)*k);return g}
export function extrude(shapes,depth=.05,uv=.4,seg=14){return scaleUV(new THREE.ExtrudeGeometry(shapes,{depth,bevelEnabled:false,curveSegments:seg}),uv)}
export function sheet(shapes,color,depth=.05,o={}){
  const m=new THREE.Mesh(extrude(shapes,depth,TIGER&&color==='foil'?o.fuv??.085:o.uv??.4,o.seg),TIGER&&color==='foil'?[foilMat({wrinkle:o.wrinkle}),edgeMat('#fff',0)]:pair(color,o.edge));
  m.castShadow=o.cast!==false;m.receiveShadow=true;return m;
}
export function roundRect(w,h,r,x=-w/2,y=-h/2){
  const s=new THREE.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,1.5*Math.PI);return s;
}
/* 對摺的咖啡葉：中肋一道摺痕，左右兩半受光不同 */
export function leafGeo(fold=.34,curl=.5){
  const N=20,M=2,pos=[],uv=[],idx=[];
  const w=s=>{const b=Math.pow(Math.sin(Math.PI*Math.pow(s,.82)),.9)*.27;return Math.max(.004,b*(1-.55*Math.pow(s,6))+.012*Math.sin(s*34)*Math.sin(Math.PI*s))};
  for(const side of[-1,1]){
    const base=pos.length/3;
    for(let i=0;i<=N;i++){const s=i/N;for(let j=0;j<=M;j++){const t=j/M,x=w(s)*t;pos.push(side*x,s,x*fold*1.2+-curl*.35*s*s+.012*Math.sin(s*30)*t);uv.push(.5+side*t*.5,s)}}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=base+i*(M+1)+j,b=a+1,c=a+M+1,d=c+1;side>0?idx.push(a,b,d,a,d,c):idx.push(a,d,b,a,c,d)}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
}
export function leafTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=512;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,512);
  const r=rng(9);for(let i=0;i<5000;i++){g.fillStyle=`rgba(0,0,0,${r()*.05})`;g.fillRect(r()*256,r()*512,2,2)}
  g.strokeStyle='rgba(0,0,0,.30)';g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(128,512);g.lineTo(128,0);g.stroke();
  for(let i=0;i<11;i++){const y=480-i*42;g.lineWidth=3.4-i*.12;for(const s of[-1,1]){g.beginPath();g.moveTo(128,y);g.quadraticCurveTo(128+s*66,y-16,128+s*122,y-66);g.stroke()}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
/* 生豆：扁橢球＋S 形中線 */
export function beanGeo(ws=16,hs=12){
  const g=new THREE.SphereGeometry(1,ws,hs);g.rotateX(Math.PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const c=x-.16*Math.sin(y*2.2);if(z>0)z=z*.92-.42*Math.exp(-(c*c)/.022)*Math.sqrt(Math.max(0,1-y*y));else z*=.62;
    p.setXYZ(i,x*.68,y,z*.6)}
  g.computeVertexNormals();return g;
}
export function instanced(geo,mat,n,cast=true){const m=new THREE.InstancedMesh(geo,mat,n);m.castShadow=cast;m.receiveShadow=true;m.frustumCulled=false;return m}
