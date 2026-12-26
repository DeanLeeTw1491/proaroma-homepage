/* 老闆實際使用的 ecotact 透明生豆袋：透明膜＋綠色印花，裡面是壓實的生豆，上方留一段袋口 */
import * as THREE from 'three';
import {rng,lerp,clamp,smooth} from './util.js';

const W=3.2,HB=3.15,H=4.5,D=1.5,E=7;           // 寬、豆磚高、全高、厚、圓角次方
const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};

/* 滿滿的生豆 */
function beansTex(){return cv(1024,1024,g=>{
  const r=rng(31),C=['#a6c07c','#b8cd8f','#93ae6b','#c6d8a0','#87a261','#b0c487'];g.fillStyle='#4d5b36';g.fillRect(0,0,1024,1024);
  for(let i=0;i<1150;i++){const x=r()*1024,y=r()*1024,a=r()*6.28,L=37+r()*9,w=L*(.64+r()*.1),c=C[Math.floor(r()*C.length)],s=r();
    for(const ox of[0,-1024,1024])for(const oy of[0,-1024,1024]){const X=x+ox,Y=y+oy;if(X<-60||X>1084||Y<-60||Y>1084)continue;
      g.save();g.translate(X,Y);g.fillStyle='rgba(34,44,18,.42)';g.beginPath();g.ellipse(4,7,L+3,w+3,a,0,7);g.fill();g.rotate(a);
      g.fillStyle=c;g.beginPath();g.ellipse(0,0,L,w,0,0,7);g.fill();g.save();g.clip();g.rotate(-a);
      const q=g.createRadialGradient(-L*.32,-L*.4,2,0,0,L*1.05);q.addColorStop(0,'rgba(255,255,235,.5)');q.addColorStop(.45,'rgba(255,255,235,0)');q.addColorStop(1,'rgba(40,56,20,.5)');g.fillStyle=q;g.fillRect(-L,-L,L*2,L*2);g.restore();
      if(s<.62){g.lineCap='round';g.strokeStyle='rgba(52,62,28,.8)';g.lineWidth=4.5;g.beginPath();g.moveTo(-L*.9,w*.05);g.bezierCurveTo(-L*.3,-w*.42,L*.3,w*.42,L*.9,-w*.05);g.stroke();g.strokeStyle='rgba(236,226,178,.55)';g.lineWidth=1.8;g.translate(1.5,3);g.stroke()}
      g.restore()}}
})}
/* 印花 */
const GREEN='#2c8a45',LEAF='#5da23c';
function leaf(g,x,y,s,a,c){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(-s*.2,-s*.95,s,0);g.quadraticCurveTo(-s*.2,s*.95,-s,0);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=Math.max(1,s*.07);g.beginPath();g.moveTo(-s*.8,0);g.lineTo(s*.7,0);g.stroke();g.restore()}
function word(g,x,y,w){ // ecotact 字樣：照袋上的圓角方形字母描
  const P={e:[1.13,q=>{q.moveTo(.13,.52);q.lineTo(.93,.52);q.lineTo(.93,.46);q.arcTo(.93,.13,.55,.13,.33);q.arcTo(.13,.13,.13,.5,.35);q.arcTo(.13,.88,.5,.88,.35);q.lineTo(.94,.88)}],
    c:[1.06,q=>{q.moveTo(.94,.13);q.lineTo(.5,.13);q.arcTo(.13,.13,.13,.5,.35);q.arcTo(.13,.88,.5,.88,.35);q.lineTo(.94,.88)}],
    o:[1.14,q=>q.roundRect(.13,.13,.82,.75,.35)],
    t:[.86,q=>{q.moveTo(.3,-.34);q.lineTo(.3,.55);q.arcTo(.3,.88,.6,.88,.3);q.lineTo(.8,.88);q.moveTo(.06,.13);q.lineTo(.78,.13)}],
    a:[1.13,q=>{q.moveTo(.18,.13);q.lineTo(.58,.13);q.arcTo(.93,.13,.93,.5,.34);q.lineTo(.93,1);q.moveTo(.93,.5);q.lineTo(.36,.5);q.arcTo(.13,.5,.13,.69,.19);q.arcTo(.13,.88,.36,.88,.19);q.lineTo(.93,.88)}]};
  const S='ecotact',tot=[...S].reduce((a,k)=>a+P[k][0],0),k=w/tot;g.save();g.translate(x,y);g.scale(k,k*.95);g.lineWidth=.262;g.lineCap='butt';g.lineJoin='round';
  for(const c of S){g.beginPath();P[c][1](g);g.stroke();g.translate(P[c][0],0)}g.restore();return k}
function print(g,w,top,green,lf,seed,h){ // 一組印花：葉子＋網址＋字樣＋雙葉
  const r=rng(seed);
  for(let i=0;i<13;i++)leaf(g,w*(.05+.92*((i*.381+r()*.05)%1)),top+h*(.02+r()*.2),w*(.018+r()*.016),r()*6.28,r()<.5?lf:green);
  for(let i=0;i<8;i++)leaf(g,w*(i%2?.945+r()*.03:.035+r()*.05),top+h*(.3+i*.085),w*(.019+r()*.014),r()*6.28,r()<.5?lf:green);
  g.fillStyle=g.strokeStyle=green;g.textBaseline='alphabetic';g.textAlign='left';g.font=`700 ${w*.026}px "PA Sans"`;g.fillText('www.ecotactbags.com',w*.18,top+h*.325);
  word(g,w*.18,top+h*.385,w*.65);
  g.save();g.translate(w*.88,top+h*.6);g.rotate(-Math.PI/2);g.font=`700 ${w*.04}px "PA Sans"`;g.fillText('BAGS',0,0);g.restore();
  g.fillRect(w*.2,top+h*.665,w*.6,2.5);
  leaf(g,w*.462,top+h*.79,w*.04,.62,green);leaf(g,w*.545,top+h*.765,w*.058,-.7,green);
}
function filmTex(){return cv(1024,1440,g=>{
  const w=1024,h=1440,yb=h*(1-HB/H);let q=g.createLinearGradient(0,0,0,h);
  q.addColorStop(0,'rgba(255,253,248,.72)');q.addColorStop(.24,'rgba(250,248,242,.5)');q.addColorStop(.33,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,.1)');g.fillStyle=q;g.fillRect(0,0,w,h);
  q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(.05,'rgba(255,255,255,0)');q.addColorStop(.95,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(255,255,255,.35)');g.fillStyle=q;g.fillRect(0,0,w,h);
  // 塑膠膜的皺褶反光
  const r=rng(12);g.lineCap='round';const line=(x,y,a,l,lw,al)=>{g.save();g.translate(x,y);g.rotate(a);const s=g.createLinearGradient(-l,0,l,0);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,`rgba(255,255,255,${al})`);s.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=s;g.lineWidth=lw;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,l*.12,l,0);g.stroke();g.restore()};
  for(let i=0;i<16;i++)line(r()*w,yb*(.1+r()*.95),1.1+r()*1,50+r()*110,2+r()*9,.35+r()*.4);
  for(let i=0;i<7;i++){line(w*(.04+r()*.16),yb+r()*h*.2,.7+r()*.5,60+r()*90,3+r()*8,.5);line(w*(.8+r()*.16),yb+r()*h*.2,2+r()*.5,60+r()*90,3+r()*8,.5)}
  line(w*.075,yb+h*.33,1.57,330,16,.42);line(w*.125,yb+h*.3,1.57,200,5,.4);line(w*.93,yb+h*.36,1.57,300,9,.3);
  print(g,w,h*.015,GREEN,LEAF,5,h*.36);                                     // 袋口那組
  print(g,w,yb+h*.1,'#17512c','#2a6a2e',9,h*.36);                           // 豆磚上那組，底下是豆子所以顏色深
  g.fillStyle='#123a22';g.textAlign='center';g.font=`700 ${w*.066}px "PA Sans"`;g.fillText('STERILE 20',w*.5,yb+h*.475);
  g.strokeStyle='#123a22';g.lineWidth=3;g.strokeRect(w*.2,yb+h*.5,w*.6,h*.115);
})}
const sup=(x,y)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(x),E)-Math.pow(Math.abs(y),E)),1/E),puff=(x,y)=>1+.16*(1-x*x)*(1-y*y);
function brickGeo(){
  const g=new THREE.BoxGeometry(2,2,2,20,20,8),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1/Math.pow(Math.abs(x)**E+Math.abs(y)**E+Math.abs(z)**E,1/E);x*=k;y*=k;z*=k;
    v.set(Math.sign(x)*Math.abs(x)**(E-1)/W+x*.05,Math.sign(y)*Math.abs(y)**(E-1)/HB+y*.05,Math.sign(z)*Math.abs(z)**(E-1)/D).normalize();n.setXYZ(i,v.x,v.y,v.z);
    const X=x*W/2,Y=(y+1)*HB/2,Z=z*D/2*puff(x,y);p.setXYZ(i,X,Y,Z);const dz=D/2*puff(x,y)*1.0-Z;u.setXY(i,(X+Math.sign(x)*Math.abs(x)**E*dz)/W+.5,(Y+Math.sign(y)*Math.abs(y)**E*dz)/W)}
  return g;
}
function filmGeo(back){
  const N=28,M=36,pos=[],uv=[],idx=[];
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const x=i/N*2-1,y=j/M*H,ny=clamp(y/HB*2-1,-1,.9),t=clamp((y-HB*.95)/(H-HB*.95)),e=smooth(clamp(t*1.5)),edge=1-Math.abs(x)**8,wx=Math.pow(1-Math.pow(clamp(-ny,0,.995),E),1/E);
    const body=(sup(x,ny)*puff(x,ny)*D/2+.05)*edge,open=(.13+.05*Math.sin(x*6.5+t*2)*t+.03*Math.sin(x*15+t*5)*t)*edge;
    pos.push(x*wx*(W/2+.03)*(1+.11*smooth(t))+.03*Math.sin(y*5)*t*x,y+t*t*(.09*Math.sin(x*2.6+1)-.05*x),lerp(body,open,e)*(back?-1:1));uv.push(i/N,j/M)}
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;back?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
}
let kit;
export class EcoBag{
  constructor(){
    kit||=(()=>{const t=beansTex();t.wrapS=t.wrapT=THREE.RepeatWrapping;const f=filmTex(),mk=o=>new THREE.MeshPhongMaterial({map:f,transparent:true,depthWrite:false,side:THREE.DoubleSide,specular:'#2e2e2c',shininess:60,...o});return{t,brick:brickGeo(),front:filmGeo(false),back:filmGeo(true),fm:mk({}),bm:mk({opacity:.45})}})();
    const g=this.group=new THREE.Group(),t=this.tex=kit.t.clone();
    this.fill=new THREE.Mesh(kit.brick,new THREE.MeshPhongMaterial({map:t,specular:'#3c4030',shininess:30}));this.fill.castShadow=this.fill.receiveShadow=true;
    const b=new THREE.Mesh(kit.back,kit.bm),f=new THREE.Mesh(kit.front,kit.fm);b.renderOrder=1;f.renderOrder=2;f.receiveShadow=true;g.add(b,this.fill,f);
  }
  level(k){this.fill.scale.y=k;this.tex.repeat.y=k;return HB*k} // 裝到幾成滿
}
