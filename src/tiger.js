/* 袋子上的那隻老虎，拆成身體、頭、拿杯子的手，做成會動的紙雕；另有印著牠的銀袋 */
import * as THREE from 'three';
import D from './tiger.json';
import {paperMat,edgeMat,toShapes,extrude} from './paper.js';
import {foilMat} from './foil.js';
import {merge} from './butterfly.js';
import {Bean} from './bean.js';
import {smooth,clamp} from './util.js';

export const INK={blue:'#1c3a9e',orange:'#f7941d',white:'#f6f7f9'};
let M;const mats=()=>M||={blue:[paperMat(INK.blue),edgeMat(INK.blue,.2)],orange:[paperMat(INK.orange),edgeMat(INK.orange,.4)],white:[paperMat(INK.white),edgeMat('#fff',0)],foil:[foilMat({wrinkle:.5}),edgeMat('#fff',0)]};
const cut=(list,k,z,d=.05)=>{const m=new THREE.Mesh(merge(toShapes(list).map(s=>extrude([s],d,.9))),mats()[k]);m.position.z=z;m.castShadow=m.receiveShadow=true;return m};
/* 橘色字母、豆子（袋面的印花） */
export const bit=(k,c='orange',d=.12)=>cut(D.bits[k],c,0,d);

export class Tiger{
  constructor(){
    const g=this.group=new THREE.Group();
    g.add(cut(D.back,'white',-.055,.05),cut(D.body.base,'blue',0),cut(D.body.orange,'orange',.05),cut(D.body.silver,'white',.05));
    const h=this.head=new THREE.Group(),px=0,py=-.12;h.position.set(px,py,.17);
    const hi=new THREE.Group();hi.position.set(-px,-py,0);h.add(hi);hi.add(cut(D.head.base,'blue',0),cut(D.head.orange,'orange',.05),cut(D.whisker,'blue',.03,.03));
    // 眼睛獨立，才能轉眼珠、眨眼；其餘銀色部位是耳朵與嘴邊
    const eye=(q)=>D.pupil.findIndex(([x,y])=>{const xs=q.o.map(p=>p[0]),ys=q.o.map(p=>p[1]);return x>Math.min(...xs)&&x<Math.max(...xs)&&y>Math.min(...ys)&&y<Math.max(...ys)&&Math.max(...xs)-Math.min(...xs)<.32});
    hi.add(cut(D.head.silver.filter(q=>eye(q)<0),'white',.05));
    this.eyes=D.head.silver.filter(q=>eye(q)>=0).map(q=>{const[x,y,r]=D.pupil[eye(q)],e=new THREE.Group();e.position.set(x,y,0);const w=cut([q],'white',.05);w.position.x=-x;w.position.y=-y;
      const s=new THREE.Shape();s.absarc(0,0,r,0,Math.PI*2);const p=new THREE.Mesh(extrude([s],.03,1,10),mats().blue);p.position.z=.1;p.castShadow=true;e.add(w,p);hi.add(e);return{e,p}});
    g.add(h);
    const a=this.arm=new THREE.Group(),ax=.02,ay=-.68;a.position.set(ax,ay,.33);const ai=new THREE.Group();ai.position.set(-ax,-ay,0);a.add(ai);
    ai.add(cut(D.cup.base,'blue',-.09),cut(D.cup.silver,'white',-.04),cut(D.arm.base,'blue',0),cut(D.arm.orange,'orange',.05));
    this.steam=D.steam.map((q,i)=>{const m=new THREE.Group();m.add(cut(q,'blue',-.05,.04),cut(D.steamBack[i],'white',-.09,.03));ai.add(m);return m});g.add(a);
  }
  update(t,lx=0,ly=0){
    this.head.rotation.set(-ly*.1,lx*.22+Math.sin(t*.7)*.05,Math.sin(t*.9)*.045-lx*.03);
    this.arm.rotation.z=.035+Math.sin(t*1.15)*.045;this.group.children[0].rotation.z=0;
    const b=(t*.31)%1,k=b>.955?Math.abs(Math.cos((b-.955)/.045*Math.PI)):1;
    this.eyes.forEach(({e,p})=>{e.scale.y=Math.max(.08,k);p.position.x=clamp(lx,-1,1)*.022;p.position.y=clamp(ly,-1,1)*.02});
    this.steam.forEach((m,i)=>{const q=(t*.42+i*.5)%1,s=Math.sin(q*Math.PI);m.scale.set(.6+.4*s,Math.max(.05,.35+.65*s),1);m.position.y=(1-m.scale.y)*.1+q*.1;m.position.x=(1-m.scale.x)*.85+Math.sin(t*2+i*2)*.012;m.visible=s>.06});
  }
}
/* 去旅行的那顆生豆：不變形，躺平後讓老虎坐著飛（介面與 Butterfly 相同） */
export class Ride{
  constructor(){
    this.group=new THREE.Group();this.inner=new THREE.Group();this.inner.rotation.order='ZYX';this.group.add(this.inner);this.u=0;
    const b=new Bean({uCurl:{value:0}},'#ffffff');b.half.forEach((m,i)=>{const h=new THREE.Group();h.scale.x=i?-1:1;h.add(m);this.inner.add(h)});
  }
  set(){} pose(){}
}
/* ---------- 銀袋 ---------- */
let kit;
function art(){
  const w=1000,h=1500,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);
  const top=330,k=w/1060,U=420*k,fill=(list,col,X,Y,u)=>{g.fillStyle=col;for(const q of list){g.beginPath();for(const r of[q.o,...q.h]){r.forEach(([x,y],i)=>i?g.lineTo(X+x*u,Y-y*u):g.moveTo(X+x*u,Y-y*u));g.closePath()}g.fill('evenodd')}};
  g.save();g.translate(0,top);g.scale(1,(h-top)/(1400*k));
  g.fillStyle=INK.blue;g.beginPath();g.arc(768*k,330*k,161*k,0,7);g.fill();g.beginPath();g.moveTo(430*k,1056*k);g.lineTo(w,1040*k);g.lineTo(w,1420*k);g.lineTo(430*k,1420*k);g.fill();
  fill(D.print,INK.orange,0,0,1000*k);
  const X=338*k,Y=930*k;
  g.fillStyle=INK.blue;g.fillRect(0,1150*k,120*k,270*k);
  fill(D.body.base,INK.blue,X,Y,U);fill(D.body.orange,INK.orange,X,Y,U);fill(D.body.silver,'#dfe3ea',X,Y,U);fill(D.cup.base,INK.blue,X,Y,U);fill(D.cup.silver,'#e9ecf1',X,Y,U);
  fill(D.head.base,INK.blue,X,Y,U);fill(D.head.orange,INK.orange,X,Y,U);fill(D.head.silver,'#fff',X,Y,U);fill(D.whisker,INK.blue,X,Y,U);fill(D.arm.base,INK.blue,X,Y,U);fill(D.arm.orange,INK.orange,X,Y,U);D.steam.forEach(s=>fill(s,INK.blue,X,Y,U));
  D.pupil.forEach(([x,y,r])=>{g.fillStyle=INK.blue;g.beginPath();g.arc(X+x*U,Y-y*U,r*U,0,7);g.fill()});g.restore();
  // 封口壓紋、撕線、夾鏈
  for(let y=6;y<92;y+=9)for(let x=(y%2)*5;x<w;x+=10){g.fillStyle=(x/10+y/9|0)%2?'rgba(70,80,100,.2)':'rgba(255,255,255,.6)';g.fillRect(x,y,6,5)}
  for(let y=100;y<h;y+=9)for(const x0 of[0,w-34])for(let x=x0;x<x0+34;x+=10){g.fillStyle='rgba(70,80,100,.1)';g.fillRect(x+(y%2)*5,y,5,4)}
  g.setLineDash([9,6]);g.strokeStyle='rgba(60,70,92,.5)';g.lineWidth=3;g.beginPath();g.moveTo(90,196);g.lineTo(w,190);g.stroke();g.setLineDash([]);
  [[244,7,.42],[262,5,.2],[284,8,.46],[300,4,.2]].forEach(([y,l,a])=>{g.strokeStyle=`rgba(52,62,84,${a})`;g.lineWidth=l;g.beginPath();g.moveTo(36,y);g.lineTo(w-36,y);g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.beginPath();g.moveTo(36,y+7);g.lineTo(w-36,y+7);g.stroke()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
export function tigerBag(H=3.3){
  const W=H*2/3,Dp=W*.36;
  if(!kit){const geo=back=>{const N=24,M=34,pos=[],uv=[],idx=[];
      for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const x=i/N*2-1,v=j/M,s=smooth(clamp((v-.42)/.46)),e=Math.pow(Math.max(0,1-Math.abs(x)**5),.55),z=(1-s)*(.72+.28*(1-x*x))*(.86+.14*Math.sin(v*5))*e+.03*s*Math.sin(x*7+v*4)*(1-x*x);pos.push(x*(1-.035*Math.sin(v*Math.PI)*(1-s)),v,z*(back?-1:1));uv.push(back?1-i/N:i/N,v)}
      for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;back?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.scale(W/2,H,Dp/2);g.computeVertexNormals();return g};
    kit={f:geo(false),b:geo(true),mf:foilMat({map:art(),wrinkle:.55,shine:.72}),mb:foilMat({wrinkle:.6,side:THREE.DoubleSide})}}
  const g=new THREE.Group();for(const[a,m]of[[kit.f,kit.mf],[kit.b,kit.mb]]){const q=new THREE.Mesh(a,m);q.castShadow=q.receiveShadow=true;g.add(q)}return g;
}
