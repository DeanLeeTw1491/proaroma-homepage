/* 虎袋版第 1 幕：把袋子正面攤開成舞台——銀箔、藍地、橘色字母、單向閥 */
import * as THREE from 'three';
import {sheet} from '../paper.js';
import {bit,INK} from '../tiger.js';
import {rng,seg,smoother,clamp} from '../util.js';

// 印花位置：[圖案, 橫式 x,y, 直式 x,y, z, 大小, 角度]
// PRO 在豆子左側往上、AROMA 在右側往下，合起來是圍著藍圓的一道拱（手機也一樣左右分開）
const SPOTS=[
  ['P',-5.05,.98,-2.42,1.62,-1.1,1.2,.2],['R',-4.1,1.62,-1.95,2.45,-1,1.2,.12],['O',-3,2.1,-1.12,2.98,-1.2,1.28,0],
  ['A',2.42,2.12,.5,3.02,-1.1,1,.06],['R',3.27,1.72,1.32,2.74,-1,1,-.08],['O',4.08,1.14,2,2.14,-1.2,1.08,0],['M',4.72,.3,2.4,1.3,-1,1,-.2],['A',5.12,-.72,2.46,.36,-1.1,1,-.24],
  ['bean4',-2.92,.85,-2.6,.6,-1.5,.9,0],['bean3',-5.55,2.12,-1.15,-2.95,-1.6,.8,.2],['bean2',3.45,.05,2.55,-2.2,-1.3,.85,.15],
  ['bean1',4.05,-1.02,2.6,-1,-1.2,.85,.1],['bean3',2.75,-.98,-2.62,-.72,-1.4,.9,-.3],['sq',5.16,1.88,-2.15,-2.15,-1.95,.95,.1]];
export class Cover{
  constructor(){
    const g=this.group=new THREE.Group();this.bits=SPOTS.map(([k,x,y,px,py,z,s,r],i)=>{const m=bit(k,'orange',.09);m.userData={s,x,y,px,py,z,r,p:i*1.7};g.add(m);return m});
    // 藍色桌面，上緣像乾刷過
    const r=rng(17),s=new THREE.Shape();s.moveTo(-16,-9);let y=0;for(let x=-16;x<=16;x+=.09){y+=(r()-.5)*.07-y*.12;s.lineTo(x,y+.03*Math.sin(x*.9)+(r()<.05?-.09:0))}s.lineTo(16,-9);
    this.floor=sheet([s],INK.blue,.12,{uv:.3,edge:.25});g.add(this.floor);
    // 單向排氣閥：一圈壓印＋六個小孔
    const v=this.valve=new THREE.Group(),ring=(a,b,z,d)=>{const q=new THREE.Shape();q.absarc(0,0,a,0,Math.PI*2);if(b){const h=new THREE.Path();h.absarc(0,0,b,0,Math.PI*2);q.holes.push(h)}const m=sheet([q],'foil',d,{uv:.5,seg:40});m.position.z=z;v.add(m)};
    ring(.72,.66,.02,.03);ring(.58,.53,.02,.05);for(let i=0;i<6;i++){const a=i/6*6.283+.3,q=new THREE.Shape();q.absarc(Math.cos(a)*.36,Math.sin(a)*.36,.035,0,Math.PI*2);v.add(sheet([q],'#27304d',.025,{cast:false,edge:0}))}g.add(v);
  }
  update(T,t,portrait,aspect){
    this.group.visible=T<1;if(!this.group.visible)return;const p=smoother(seg(T,.14,.78)),k=portrait?1:clamp((3.437*aspect-2.2)/3.8,.45,1); // 畫面較窄時字往內收、縮小
    this.bits.forEach((m,i)=>{const u=m.userData,x=portrait?u.px:Math.sign(u.x)*(2.2+(Math.abs(u.x)-2.2)*k),y=portrait?u.py:u.y,l=Math.hypot(x,y),f=p*(2.2+(i%4)*1.1);
      m.position.set(x+x/l*f,y+y/l*f+Math.sin(t*.8+u.p)*.05,u.z+p*(1+(i%3)*.9));const q=u.s*(portrait&&i<8?.86:k);m.scale.set(q,q,1);m.rotation.set(0,Math.sin(t*.5+u.p)*.1+p*(i%2?.9:-.9),u.r+Math.sin(t*.6+u.p)*.03+p*(i%2?1.2:-1.2))});
    this.floor.position.set(0,(portrait?-3.62:-1.86)-smoother(seg(T,.2,.62))*4.5,-.75);
    this.valve.position.set(portrait?-2.15:2.2+3*k,portrait?-2.15:1.88,-2.09);
  }
}
