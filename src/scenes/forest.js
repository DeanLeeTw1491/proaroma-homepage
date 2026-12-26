/* 第 1、2 幕：層層鏤空的紙 → 飛進咖啡林 */
import * as THREE from 'three';
import S from '../shapes.json';
import {sheet,toShapes,leafGeo,leafTexture,instanced,extrude} from '../paper.js';
import {merge} from '../butterfly.js';
import {rng,seg,outBack,outCubic,clamp,smoother,lerp} from '../util.js';

const LAYERS=[ // z, 洞半徑, 顏色, 花瓣數
  [-2.2,2.62,'#b3151b',7],[-3.7,2.66,'#c8231e',9],[-5.3,2.62,'#dc3f22',8],[-7,2.52,'#ea6128',11],[-8.9,2.34,'#f38a34',9],[-11,2.06,'#f8ae3c',12],
  [-15,3.6,'#1c5a44',7],[-19,3.5,'#2a7850',8],[-23.5,3.5,'#5f9a4f',9],[-28,3.5,'#a9bf55',8],[-32.5,3.6,'#f4c83a',10]];
function hole(r,l,ph,amp=.055){const p=[];const n=l*18;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=r*(1+amp*Math.pow(Math.abs(Math.sin(a*l/2+ph)),.7)*1.6-amp+.03*Math.sin(a*3+ph*2));p.push(new THREE.Vector2(Math.cos(a)*k,Math.sin(a)*k))}return new THREE.Path(p)}

export function cherryGeo(){ // 三片圓紙疊成的咖啡果
  const mk=(r,x,y,z,d,c)=>{const s=new THREE.Shape();s.absarc(x,y,r,0,Math.PI*2);const g=extrude([s],d,.4,r>.9?10:r>.4?8:4);g.translate(0,0,z);const n=g.attributes.position.count,a=new Float32Array(n*3),k=new THREE.Color(c);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
  return merge([mk(1,0,0,0,.16,'#7d0f1c'),mk(.84,-.07,.08,.16,.12,'#c91c26'),mk(.5,-.2,.24,.28,.1,'#ec4a3a'),mk(.13,-.36,.44,.38,.05,'#fff1dc')]);
}
export class Forest{
  constructor(leafMat,cherryMat){
    this.group=new THREE.Group();this.layers=[];const r=rng(21);
    LAYERS.forEach(([z,rad,c,l],i)=>{
      const s=new THREE.Shape([[-26,-20],[26,-20],[26,20],[-26,20]].map(p=>new THREE.Vector2(...p)));s.holes.push(hole(rad,l,i*1.3,i<6?.055:.09));
      const m=sheet([s],c,.1,{uv:.28,edge:.42});if(i&&i<6)m.material.forEach(q=>{q.emissive=q.color.clone();q.emissiveIntensity=.1+i*.05});m.position.z=z;m.userData.spin=(i%2?1:-1)*(.12+i*.025);this.group.add(m);this.layers.push(m)});
    // 兩側的立體字
    this.char=['勁','香'].map((k,i)=>{const t=S.text[k],m=sheet(toShapes(t.p,1,-t.w/2,-.38),'#fff3dc',.09,{uv:.6,edge:.1});this.group.add(m);return m});
    // 枝葉與果實
    this.leaves=[];const n=150;
    for(let i=0;i<n;i++){const z=-10.5-r()*25,a=r()*Math.PI*2,rad=2.9+r()*2.6;this.leaves.push({z,a,rad,s:1.5+r()*1.9,in:a+Math.PI+(r()-.5)*1.5,tx:(r()-.5)*1.1,ty:(r()-.5)*.9,p:r()*6.28})}
    this.leaf=instanced(leafGeo(),leafMat,n);const G=['#0f4636','#1b5f43','#2c7a4c','#4d8f4b','#7ba351','#14503f'].map(c=>new THREE.Color(c));
    this.leaves.forEach((l,i)=>this.leaf.setColorAt(i,G[Math.floor(r()*G.length)]));this.group.add(this.leaf);
    this.ch=[];for(let k=0;k<26;k++){const z=-11-r()*23,a=r()*Math.PI*2,rad=2.75+r()*1.1,m=3+Math.floor(r()*4);for(let j=0;j<m;j++)this.ch.push({z:z+j*.12,x:Math.cos(a)*rad+(r()-.5)*.9,y:Math.sin(a)*rad+(r()-.5)*.9,s:.2+r()*.13,p:r()*6.28})}
    this.cherry=instanced(cherryGeo(),cherryMat,this.ch.length);this.group.add(this.cherry);
    this.o=new THREE.Object3D();
  }
  update(T,t,cam,portrait){
    this.group.visible=T<2.12;if(!this.group.visible)return;
    const fly=seg(T,.6,2);
    this.layers.forEach((m,i)=>{m.rotation.z=m.userData.spin*(fly*3.2+T*.5)+Math.sin(t*.12+i)*.025;m.visible=m.position.z<cam.position.z+.5});
    const push=smoother(seg(T,.16,.62)),out=smoother(seg(T,.6,.95));
    this.char.forEach((m,i)=>{const d=i?1:-1;m.visible=T<1;
      const s=portrait?1.55:2.95;m.scale.set(s,s,1);
      if(portrait)m.position.set(0,-d*(3+push*1.1+smoother(seg(T,.34,.64))*5.2),-1.95+push*.8);else m.position.set(d*(4.4+push*.95+out*5),.42,-1.95+push*.5);
      m.rotation.z=d*-.06*push;m.rotation.y=portrait?0:-d*.35*push});
    const on=T>.5,o=this.o;this.leaf.visible=this.cherry.visible=on;if(!on)return;
    this.leaves.forEach((l,i)=>{const g=outBack(seg(cam.position.z-l.z,17,10.5),1.1)*(cam.position.z-l.z<-1?0:1);
      o.position.set(Math.cos(l.a)*l.rad*1.18,Math.sin(l.a)*l.rad*1.1,l.z);o.rotation.set(l.tx+Math.sin(t*.9+l.p)*.06,l.ty,l.in-Math.PI/2+Math.sin(t*.7+l.p)*.05);o.scale.setScalar(Math.max(.0001,l.s*g));o.updateMatrix();this.leaf.setMatrixAt(i,o.matrix)});
    this.leaf.instanceMatrix.needsUpdate=true;
    this.ch.forEach((l,i)=>{const g=outBack(seg(cam.position.z-l.z,14,9),2);o.position.set(l.x,l.y+Math.sin(t+l.p)*.03,l.z);o.rotation.set(0,Math.sin(t*.8+l.p)*.2,0);o.scale.setScalar(Math.max(.0001,l.s*g));o.updateMatrix();this.cherry.setMatrixAt(i,o.matrix)});
    this.cherry.instanceMatrix.needsUpdate=true;
  }
}
