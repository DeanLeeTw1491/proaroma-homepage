/* 銀箔：皺褶法線＋一張手繪的攝影棚環境，跟袋子一樣會反光 */
import * as THREE from 'three';
import {rng} from './util.js';
let env;export const foilNormal={value:null};
function studio(){
  const w=1024,h=512,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),r=rng(8);
  let q=g.createLinearGradient(0,0,0,h);[[0,'#ffffff'],[.3,'#f0f2f3'],[.47,'#c5cacf'],[.56,'#adb3b9'],[.7,'#dbdee1'],[1,'#bcc2c7']].forEach(([a,k])=>q.addColorStop(a,k));g.fillStyle=q;g.fillRect(0,0,w,h);
  g.filter='blur(9px)';
  const box=(x,y,W,H,k)=>{g.fillStyle=k;for(const o of[-w,0,w])g.fillRect(x+o,y,W,H)};
  for(let i=0;i<15;i++){const x=i*w/15+r()*26;box(x,60+r()*70,16+r()*30,300+r()*60,i%3?'rgba(255,255,255,.95)':'rgba(116,126,138,.7)')}
  for(let i=0;i<6;i++)box(r()*w,170+r()*120,40+r()*50,34+r()*40,i%2?'rgba(255,205,140,.6)':'rgba(150,176,206,.4)');
  for(let i=0;i<5;i++)box(r()*w,r()*90,120+r()*120,26,'#fff');
  g.filter='none';const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.mapping=THREE.EquirectangularReflectionMapping;return t;
}
export function foilMat(o={}){
  env||=studio();const s=o.wrinkle??.36;
  return new THREE.MeshLambertMaterial({color:o.color||'#f3f4f6',envMap:env,reflectivity:o.shine??.9,normalMap:foilNormal.value,normalScale:new THREE.Vector2(s,s),...(o.map?{map:o.map}:{}),...(o.side?{side:o.side}:{})});
}
