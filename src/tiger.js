/* 坐在生豆上的老闆娘與老闆、袋面的橘色印花，以及印著老虎的銀袋 */
import * as THREE from 'three';
import D from './tiger.json';
import PEOPLE from './people.json';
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

/* 老闆娘（比讚）與老闆（笑開懷）：照袋上老虎的畫法做的紙片 */
export class Person{
  constructor(k){
    const d=PEOPLE[k],g=this.group=new THREE.Group(),flat=m=>{m.castShadow=false;return m},set=(to,p,z=0)=>{for(const[l,c,dz]of[['base','blue',0],['orange','orange',.045],['white','white',.045]])if(p[l].length)to.add(flat(cut(p[l],c,z+dz,.045)))};
    g.add(cut(d.back,'white',-.055,.05));set(g,d.body);const h=this.head=new THREE.Group();h.position.set(0,.02,.13);const hi=new THREE.Group();hi.position.y=-.02;h.add(hi);g.add(h);set(hi,d.head);
    if(d.eyes)this.eyes=d.eyes.map(([x,y,a,b])=>{const s=new THREE.Shape();s.absellipse(0,0,a,b,0,Math.PI*2);const e=flat(new THREE.Mesh(extrude([s],.03,1,10),mats().blue));e.position.set(x,y,.09);e.userData={x,y};hi.add(e);return e});
    if(d.mouth){const m=this.mouth=new THREE.Group(),y=.17;m.position.set(0,y,.075);const i=new THREE.Group();i.position.y=-y;m.add(i);set(i,d.mouth);hi.add(m);const e=this.smile=new THREE.Group(),ey=.39;e.position.set(0,ey,.075);const j=new THREE.Group();j.position.y=-ey;e.add(j);set(j,d.smile);hi.add(e)}
    if(d.arm){const a=this.arm=new THREE.Group(),x=-.4,y=-.24;a.position.set(x,y,.2);const i=new THREE.Group();i.position.set(-x,-y,0);a.add(i);set(i,d.arm);g.add(a)}
  }
  update(t,lx,ly){
    this.head.rotation.set(-ly*.08,lx*.16+Math.sin(t*.8)*.05,Math.sin(t*1.05)*.05-lx*.03);
    if(this.eyes){const b=(t*.27+.4)%1,k=b>.955?Math.max(.1,Math.abs(Math.cos((b-.955)/.045*Math.PI))):1;this.eyes.forEach(e=>{e.scale.y=k;e.position.x=e.userData.x+clamp(lx,-1,1)*.018;e.position.y=e.userData.y+clamp(ly,-1,1)*.014})}
    if(this.mouth){const w=smooth(clamp(Math.sin(t*.9)*2));this.mouth.scale.y=.86+.2*Math.sin(t*7.5)*w;this.smile.position.y=.39+Math.sin(t*1.8)*.006}
    if(this.arm){const w=smooth(clamp(Math.sin(t*.75+1)*2.2));this.arm.rotation.z=Math.sin(t*1.2)*.03+Math.abs(Math.sin(t*4.5))*.085*w;this.arm.position.y=-.24+Math.abs(Math.sin(t*4.5))*.03*w}
  }
}
/* 去旅行的那顆生豆：不變形，躺平讓他們坐著飛（介面與 Butterfly 相同） */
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
