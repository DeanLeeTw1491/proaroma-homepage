/* 第 1、2 幕：層層鏤空的紙 → 飛進咖啡林 */
import * as THREE from 'three';
import S from '../shapes.json';
import {sheet,toShapes,leafGeo,leafTexture,instanced,extrude} from '../paper.js';
import {merge} from '../butterfly.js';
import {rng,seg,outBack,outCubic,clamp,smoother,lerp} from '../util.js';

const LAYERS=TIGER?[ // 袋子上的藍色大圓變成隧道入口
  [-2.2,2.45,'foil',7],[-3.7,2.5,'#1c3a9e',9],[-5.3,2.5,'#2749b8',8],[-7,2.4,'#183389',11],[-8.9,2.24,'#3a62d0',9],[-11,2,'#1c3a9e',12],
  [-15,3.6,'#f7941d',7],[-19,3.5,'foil',8],[-23.5,3.5,'#1c3a9e',9],[-28,3.5,'#f7941d',8],[-32.5,3.6,'#eef1f5',10]]:[ // z, 洞半徑, 顏色, 花瓣數
  [-2.2,2.62,'#fff0d2',7],[-3.7,2.66,'#ffdf97',9],[-5.3,2.62,'#fbc54a',8],[-7,2.52,'#f59a2b',11],[-8.9,2.34,'#e8642a',9],[-11,2.06,'#c4321d',12],
  [-15,3.6,'#1c5a44',7],[-19,3.5,'#2a7850',8],[-23.5,3.5,'#5f9a4f',9],[-28,3.5,'#a9bf55',8],[-32.5,3.6,'#f4c83a',10]];
function hole(r,l,ph,amp=.055,wob=.03){const p=[];const n=l*18;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=r*(1+amp*Math.pow(Math.abs(Math.sin(a*l/2+ph)),.7)*1.6-amp+wob*Math.sin(a*3+ph*2));p.push(new THREE.Vector2(Math.cos(a)*k,Math.sin(a)*k))}return new THREE.Path(p)}

export function cherryGeo(){ // 三片圓紙疊成的咖啡果
  const mk=(r,x,y,z,d,c)=>{const s=new THREE.Shape();s.absarc(x,y,r,0,Math.PI*2);const g=extrude([s],d,.4,r>.9?10:r>.4?8:4);g.translate(0,0,z);const n=g.attributes.position.count,a=new Float32Array(n*3),k=new THREE.Color(c);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
  const c=TIGER?['#c8650c','#f7941d','#fbb75c','#ffffff']:['#7d0f1c','#c91c26','#ec4a3a','#fff1dc'];return merge([mk(1,0,0,0,.16,c[0]),mk(.84,-.07,.08,.16,.12,c[1]),mk(.5,-.2,.24,.28,.1,c[2]),mk(.13,-.36,.44,.38,.05,c[3])]);
}
export class Forest{
  constructor(leafMat,cherryMat){
    this.group=new THREE.Group();this.layers=[];const r=rng(21);
    LAYERS.forEach(([z,rad,c,l],i)=>{
      const s=new THREE.Shape([[-26,-20],[26,-20],[26,20],[-26,20]].map(p=>new THREE.Vector2(...p)));s.holes.push(hole(rad,l,i*1.3,TIGER&&i<6?i?.012:0:i<6?.055:.09,TIGER&&i<6?i?.016:0:.03));
      const m=sheet([s],c,.1,{uv:.28,fuv:.12,wrinkle:.62,edge:.42});if(i&&i<6)m.material.forEach(q=>{q.emissive=q.color.clone();q.emissiveIntensity=.1+i*.05});m.position.z=z;m.userData.spin=(i%2?1:-1)*(.12+i*.025);this.group.add(m);this.layers.push(m)});
    // 兩側的立體字
    this.char=['勁','香'].map((k,i)=>{const t=S.text[k],m=sheet(toShapes(t.p,1,-t.w/2,-.38),TIGER?'#f7941d':'#c8171d',.09,{uv:.6,edge:.1});this.group.add(m);return m});
    // 枝葉與果實
    this.leaves=[];const n=150;
    for(let i=0;i<n;i++){const z=-10.5-r()*25,a=r()*Math.PI*2,rad=2.9+r()*2.6;this.leaves.push({z,a,rad,s:1.5+r()*1.9,in:a+Math.PI+(r()-.5)*1.5,tx:(r()-.5)*1.1,ty:(r()-.5)*.9,p:r()*6.28})}
    this.leaf=instanced(leafGeo(),leafMat,n);const G=(TIGER?['#12297a','#1c3a9e','#2749b8','#3a62d0','#f7941d','#dfe5ee']:['#0f4636','#1b5f43','#2c7a4c','#4d8f4b','#7ba351','#14503f']).map(c=>new THREE.Color(c));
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
    this.char.forEach((m,i)=>{const d=i?1:-1;m.visible=T<1&&!TIGER;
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
