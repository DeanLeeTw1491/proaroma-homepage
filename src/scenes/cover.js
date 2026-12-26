/* 虎袋版第 1 幕：把袋子正面攤開成舞台——銀箔、藍地、橘色字母、單向閥 */
import * as THREE from 'three';
import {sheet} from '../paper.js';
import {bit,INK} from '../tiger.js';
import {rng,seg,smoother,outBack} from '../util.js';

// 印花位置：[圖案, 橫式 x,y, 直式 x,y, z, 大小, 角度]
const SPOTS=[
  ['C',-4.95,1.95,-2.15,4.2,-1.5,1.3,-1.35],['O',-3.2,2.4,-.55,4.75,-1.7,1.05,.1],['F',-5.2,.4,-2.35,2.35,-1.1,1.1,.12],
  ['bean3',-3,1.3,-.75,3.1,-1.2,1,.2],['bean4',-4.35,.95,-2.55,1.1,-1.7,1,0],['bean1',2.7,2.35,2.6,-.75,-1.6,.95,.1],
  ['F2',5.35,1.45,2.3,3.25,-1.3,1.25,-.08],['E',2.95,.55,.85,3.05,-.8,1.05,.05],['bean2',4.35,.25,2.5,-2.3,-1,.95,.15],
  ['E2',5.4,-.85,2.35,-3.35,-1.5,1.15,0],['bean3',3.4,-1,-2.6,-.55,-1.2,1,-.3],['sq',3.98,1.83,2.2,1.75,-1.95,.95,.1]];
export class Cover{
  constructor(){
    const g=this.group=new THREE.Group();this.bits=SPOTS.map(([k,x,y,px,py,z,s,r],i)=>{const m=bit(k,'orange',.09);m.scale.set(s,s,1);m.userData={x,y,px,py,z,r,p:i*1.7};g.add(m);return m});
    // 藍色桌面，上緣像乾刷過
    const r=rng(17),s=new THREE.Shape();s.moveTo(-16,-9);let y=0;for(let x=-16;x<=16;x+=.09){y+=(r()-.5)*.07-y*.12;s.lineTo(x,y+.03*Math.sin(x*.9)+(r()<.05?-.09:0))}s.lineTo(16,-9);
    this.floor=sheet([s],INK.blue,.12,{uv:.3,edge:.25});g.add(this.floor);
    // 單向排氣閥：一圈壓印＋六個小孔
    const v=this.valve=new THREE.Group(),ring=(a,b,z,d)=>{const q=new THREE.Shape();q.absarc(0,0,a,0,Math.PI*2);if(b){const h=new THREE.Path();h.absarc(0,0,b,0,Math.PI*2);q.holes.push(h)}const m=sheet([q],'foil',d,{uv:.5,seg:40});m.position.z=z;v.add(m)};
    ring(.72,.66,.02,.03);ring(.58,.53,.02,.05);for(let i=0;i<6;i++){const a=i/6*6.283+.3,q=new THREE.Shape();q.absarc(Math.cos(a)*.36,Math.sin(a)*.36,.035,0,Math.PI*2);v.add(sheet([q],'#27304d',.025,{cast:false,edge:0}))}g.add(v);
  }
  update(T,t,portrait){
    this.group.visible=T<1;if(!this.group.visible)return;const p=smoother(seg(T,.14,.78));
    this.bits.forEach((m,i)=>{const u=m.userData,x=portrait?u.px:u.x,y=portrait?u.py:u.y,l=Math.hypot(x,y),f=p*(2.2+(i%4)*1.1);
      m.position.set(x+x/l*f,y+y/l*f+Math.sin(t*.8+u.p)*.05,u.z+p*(1+(i%3)*.9));m.rotation.set(0,Math.sin(t*.5+u.p)*.14+p*(i%2?.9:-.9),u.r+Math.sin(t*.6+u.p)*.04+p*(i%2?1.2:-1.2))});
    this.floor.position.set(0,(portrait?-3.62:-1.86)-smoother(seg(T,.2,.62))*4.5,-.75);
    this.valve.position.set(portrait?2.2:4,portrait?1.75:1.83,-2.09);
  }
}
