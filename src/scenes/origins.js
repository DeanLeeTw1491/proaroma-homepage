/* 第 3 幕：四座產地，像立體書一樣翻起來 */
import * as THREE from 'three';
import S from '../shapes.json';
import CUT from '../cutouts.json';
import {sheet,toShapes,instanced,leafGeo,extrude,paperMat,edgeMat} from '../paper.js';
import {merge} from '../butterfly.js';
import {cherryGeo} from './forest.js';
import {rng,seg,outBack,outCubic,lerp,smoother} from '../util.js';

const HAIR=[138,513];
export const STEP=17,Z=-56;
const BLUE=['#12297a','#1c3a9e','#2f56c4','#5b81dc','#93aee9','#c8d6f4','#f6f7f9'],WARM=['#d56d0c','#e88216','#f7941d','#f9a945','#fbc078','#fddab0','#fff6ea'];
const P=TIGER?[
  {k:'ethiopia',name:'ETHIOPIA',panels:['foil','#f7941d','#1c3a9e'],ramp:BLUE,letter:'#ffffff',who:[['ethiopia',4.5,.35,-3.55,.4],['sidama',3.5,3.55,-3.2,-1.1]]},
  {k:'kenya',name:'KENYA',panels:['#f7941d','#1c3a9e','foil'],ramp:WARM,letter:'#ffffff',who:[['kenya',5,.9,-3.6,.4]]},
  {k:'colombia',name:'COLOMBIA',panels:['#1c3a9e','foil','#f7941d'],ramp:BLUE,letter:'#f7941d',who:[['colombia',4.35,1.1,-3.5,.4]]},
  {k:'costarica',name:'COSTA RICA',panels:['foil','#1c3a9e','#f7941d'],ramp:WARM,letter:'#ffffff',who:[['costarica',5,.75,-3.6,.4]]}]:[
  {k:'ethiopia',name:'ETHIOPIA',panels:['#2f9d92','#f2b92c','#e0697a'],ramp:['#7a2a26','#b8403a','#dd6a6c','#f0957a','#f8bd8c','#fbdca8','#fff3d6'],letter:'#b3201f',who:[['ethiopia',4.5,.35,-3.55,.4],['sidama',3.5,3.55,-3.2,-1.1]]},
  {k:'kenya',name:'KENYA',panels:['#b3201f','#ee5d38','#1a1512'],ramp:['#5d0f1b','#8d1a22','#c9341f','#ee6a2c','#f79b3a','#fbc65a','#ffe9a6'],letter:'#fff3dc',who:[['kenya',5,.9,-3.6,.4]]},
  {k:'colombia',name:'COLOMBIA',panels:['#f39a2b','#fff0d6','#e5463a'],ramp:['#17357e','#2450a8','#3b77c9','#f1c22e','#f6d65a','#fbe79a','#fff6d6'],letter:'#1d3f94',who:[['colombia',4.35,1.1,-3.5,.4]]},
  {k:'costarica',name:'COSTA RICA',panels:['#f2a02f','#1f8a60','#1c4fa3'],ramp:['#0e4636','#1d6a4b','#358a58','#6aab5c','#a7c86a','#e4e6a0'],letter:'#fff3dc',who:[['costarica',5,.75,-3.6,.4]]}];

export class Origins{
  constructor(tex,leafMat,cherryMat){
    this.group=new THREE.Group();this.sets=[];const r=rng(5);
    P.forEach((p,i)=>{
      const g=new THREE.Group();g.position.set(i*STEP,0,Z);this.group.add(g);const set={g,p,layers:[],who:[]};
      // 斜切色塊牆（取自官網 Sidama 橫幅）
      [[-9.4,60],[-3.4,60],[5,60]].forEach(([x,w],j)=>{const s=new THREE.Shape([[x-5,-11],[x+w,-11],[x+w,11],[x+5,11]].map(q=>new THREE.Vector2(...q)));
        const m=sheet([s],p.panels[j],.08,{uv:.25,edge:.4});m.position.set(i*STEP,0,Z-5.2+(i*3+j)*.06);this.group.add(m)});
      // 等高線地形
      const map=new THREE.Group();map.position.set(1.7,.55,-4.25);S.geo[p.k].forEach((l,k)=>{const m=sheet(toShapes(l,p.k==='costarica'?7.4:7),p.ramp[k],.07,{uv:.35});map.add(m);set.layers.push(m)});g.add(map);set.map=map;
      // 國名
      const t=S.text[p.name],w=p.name.length>8?7.9:p.name.length<6?6.2:7.7,sc=w/t.w,L=sheet(toShapes(t.p,sc,-w/2,0),p.letter,.12,{uv:.4,edge:.12});L.position.set(1,1.5,-2.6);if(p.k==='costarica')L.position.y=1.7;g.add(L);set.letter=L;L.userData.y=L.position.y;
      // 人物紙立牌
      p.who.forEach(([n,h,x,y,z])=>{const c=CUT[n],hinge=new THREE.Group();hinge.position.set(x,y,z);
        const back=sheet(toShapes(c.shape,h),'#fffaf0',.07,{edge:.1});hinge.add(back);
        const ph=new THREE.Mesh(new THREE.PlaneGeometry(h*c.w/c.h,h),new THREE.MeshLambertMaterial({map:tex[n],alphaTest:.45}));ph.position.set(0,h/2,.078);ph.receiveShadow=true;hinge.add(ph);
        if(n==='colombia'){const[x0,x1]=HAIR,k=h/c.h,mx=((x0+x1)/2-c.w/2)*k,rx=(x1-x0)/2*k,e=new THREE.Shape();e.absellipse(mx,h-.03,rx,rx*.42,0,Math.PI);const hair=sheet([e],'#17161c',.075,{edge:.05});hair.position.z=.012;const e2=new THREE.Shape();e2.absellipse(mx,h-.05,rx+14*k,rx*.42+14*k,0,Math.PI);hinge.add(hair,sheet([e2],'#fffaf0',.07,{edge:.1}))}
        g.add(hinge);set.who.push(hinge)});
      if(p.k==='colombia'){ // 橫幅上的三色三角旗
        const cs=TIGER?['#f7941d','#1c3a9e','#ffffff']:['#d8232a','#1d3f94','#f7c81e'],f=new THREE.Group();for(let q=0;q<17;q++){const x=-6.6+q*.86,s=new THREE.Shape([[-.42,0],[.42,0],[0,-.92]].map(v=>new THREE.Vector2(...v)));const m=sheet([s],cs[q%3],.035);m.position.set(x,3.62-Math.sin((q%8.5)/8.5*Math.PI)*.75,1.55+.02*(q%2));m.rotation.z=Math.cos((q%8.5)/8.5*Math.PI)*-.26;f.add(m)}g.add(f);set.flags=f}
      this.sets.push(set)});
    // 連綿的前景山坡
    const hill=(y,a,f,ph,z,c,bottom)=>{const s=new THREE.Shape(),x0=-16,x1=STEP*3+16;s.moveTo(x0,bottom);for(let x=x0;x<=x1;x+=.4)s.lineTo(x,y+a*Math.sin(x*f+ph)+a*.45*Math.sin(x*f*2.3+ph*2));s.lineTo(x1,bottom);for(let x=x1,k=0;x>x0;x-=.8,k++)s.lineTo(x,bottom+(k%2?-.7:0));const m=sheet([s],c,.08,{uv:.25});m.position.z=z;this.group.add(m);return m};
    hill(-2.7,.42,.42,1,Z-1.7,TIGER?'#3a62d0':'#2f7f52',-9);hill(-2.95,.34,.5,3,Z+1.1,TIGER?'#1c3a9e':'#1c5e44',-9.6);hill(-3,.28,.62,.4,Z+2.2,TIGER?'#12297a':'#0f4334',-10.4);
    const n=130;this.lv=[];for(let i=0;i<n;i++){const f=r()<.5;this.lv.push({x:-8+r()*(STEP*3+16),y:f?-3.15:-3.05,z:Z+(f?2.35:1.3)+r()*.2,rz:(r()-.5)*2.1,rx:-.25+r()*.3,s:.9+r()*1.05,p:r()*6.28})}
    [[STEP*3-1.75,2.7,.25],[STEP*3-1.2,2.1,-.35],[STEP*3-2.3,2.2,.6],[STEP*3+3.6,2.3,-.3]].forEach(([x,s,rz],i)=>Object.assign(this.lv[i],{x,y:-3.05,z:Z+1.45+i*.05,s,rz,rx:-.12}));
    this.leaf=instanced(leafGeo(),leafMat,n);const G=(TIGER?['#1c3a9e','#2f56c4','#f7941d','#dfe5ee','#12297a']:['#1f6a4a','#2f8553','#5b9b50','#89ad55','#155240']).map(c=>new THREE.Color(c));this.lv.forEach((l,i)=>this.leaf.setColorAt(i,G[i%5]));this.group.add(this.leaf);
    this.ch=[];for(let i=0;i<150;i++){const c=Math.floor(i/5);const q=rng(c+90);const bx=-7+q()*(STEP*3+14);this.ch.push({x:bx+(r()-.5)*1.1,y:-2.72-r()*.75,z:Z+2.42+r()*.2,s:.13+r()*.09,p:r()*6})}
    this.cherry=instanced(cherryGeo(),cherryMat,150);this.group.add(this.cherry);this.o=new THREE.Object3D();
  }
  update(T,t,portrait){
    this.group.visible=T>.86&&T<3.2;if(!this.group.visible)return;const o=this.o;
    this.sets.forEach((s,i)=>{
      const a=i===0?seg(T,1.72,2.04):seg(T,2+i*.25-.115,2+i*.25+.035),b=1;s.g.visible=Math.abs(T-(2.06+i*.25))<.42||(i===0&&T<2.4);
      s.layers.forEach((m,k)=>{m.position.z=k*lerp(.02,.2,outCubic(a))+Math.sin(t*.8+k*.6)*.012*k});
      s.map.rotation.set(.04,lerp(-.5,-.1,smoother(a)),lerp(.12,0,a));s.map.scale.setScalar((portrait?.8:1)*lerp(.7,1,outCubic(a)));
      s.letter.position.y=s.letter.userData.y+(portrait?.5:0)-(1-outBack(seg(a,.25,1),1))*2.6;s.letter.scale.setScalar(portrait?.74:1);s.letter.rotation.x=(1-seg(a,.25,.9))*-.9;s.letter.position.x=portrait?.2:.95;
      s.who.forEach((h,k)=>{const q=seg(a,.3+k*.12,.95+k*.05);h.rotation.x=(1-outBack(q,1.25))*-1.45;h.rotation.y=Math.sin(t*.5+i+k)*.03;h.scale.setScalar(portrait?.8:1);h.position.x=s.p.who[k][2]*(portrait?.55:1)});
      if(s.flags)s.flags.children.forEach((f,k)=>f.rotation.x=Math.sin(t*1.4+k*.5)*.16);
    });
    this.lv.forEach((l,i)=>{o.position.set(l.x,l.y,l.z);o.rotation.set(l.rx,0,l.rz+Math.sin(t*.8+l.p)*.05);o.scale.setScalar(l.s);o.updateMatrix();this.leaf.setMatrixAt(i,o.matrix)});this.leaf.instanceMatrix.needsUpdate=true;
    if(!this.done){this.ch.forEach((l,i)=>{o.position.set(l.x,l.y,l.z);o.rotation.set(0,0,l.p);o.scale.setScalar(l.s);o.updateMatrix();this.cherry.setMatrixAt(i,o.matrix)});this.cherry.instanceMatrix.needsUpdate=true;this.done=1}
  }
}
