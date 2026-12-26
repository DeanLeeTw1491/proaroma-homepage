/* 第 4～7 幕：一路往下——篩豆、色票扇、現貨、機器、台中 */
import * as THREE from 'three';
import S from '../shapes.json';
import LOGO from '../logo.json';
import CUT from '../cutouts.json';
import {SERIES} from '../data.js';
import {sheet,toShapes,instanced,beanGeo,paperMat,edgeMat,extrude,roundRect,pair} from '../paper.js';
import {STEP,Z} from './origins.js';
import {rng,seg,outBack,outCubic,lerp,clamp,smoother,smooth} from '../util.js';

export const X=STEP*3,SY=[-17,-26,-35,-44],BAG=-54,FAN=-74,SHOP=-92,MACH=-108,TW=-125;

export function strata(group){ // 牆面：像地層一樣一張蓋一張
  const wall=(top,bot,c,z,a=.5,f=.55,ph=0)=>{const s=new THREE.Shape(),x0=X-22,x1=X+22;s.moveTo(x0,bot);for(let x=x0;x<=x1;x+=.35)s.lineTo(x,top+a*Math.sin(x*f+ph)+a*.4*Math.sin(x*f*2.7+ph));s.lineTo(x1,bot);const m=sheet([s],c,.09,{uv:.22,edge:.4});m.position.z=z;g.add(m);return m};let g;const lay=group.userData.lay=[];
  let z=Z-5.4;const st=(top,bot,cs,ph)=>{group.add(g=new THREE.Group());lay.push(g);cs.forEach((c,i)=>wall(top-i*.85,bot,c,z+=.1,.42,.5+i*.07,ph+i*1.7))};
  st(-6,-76,['#8b5a2c','#e58a2b','#f7cf33'],0);st(-61.5,-94,['#e2338a','#8e1c86','#36104b'],2);st(-81.5,-110,['#6f0a78','#e5533c','#d2a66b'],4);st(-98,-130,['#8d1a22','#4b1026','#1c1218'],1);st(-114.5,-140,['#f38a34','#dc3f22','#b3151b'],3);
}
// 直式畫面看得比較高：下一層紙先往下讓，轉場時才升上來
export function strataUpdate(group,T,portrait){[[8,3.95,4.1],[4.5,4.92,5.07],[6,5.9,6.07],[9,6.42,6.6]].forEach(([s,a,b],i)=>group.userData.lay[i+1].position.y=portrait?-s*(1-smooth(seg(T,a,b))):0)}
function logoCanvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function badge(g,cx,cy,r,bg='#c4161c',fg='#fff3dc',zh=true){
  if(bg){g.fillStyle=bg;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}
  const k=r*1.12/LOGO.w;g.save();g.translate(cx-LOGO.w*k/2,cy-LOGO.h*k*(zh?.72:.5));g.scale(k,k);g.fillStyle=fg;g.fill(new Path2D(LOGO.d),'evenodd');g.restore();
  if(zh){g.fillStyle=fg;g.font=`900 ${r*.3}px "PA Serif"`;g.textAlign='center';g.textBaseline='middle';g.fillText('勁香團',cx,cy+r*.52)}
}

/* ---------- 篩豆 ---------- */
export class Sieve{
  constructor(){
    const G=this.group=new THREE.Group();G.position.set(X,0,Z);const r=rng(77);
    const cols=['#6f0a78','#e2231a','#16806f','#d8571f'],hs=[.36,.29,.22,.165];this.sv=[];
    // 牆上的衣索比亞幾何紋
    const pat=new THREE.Group();for(let j=0;j<9;j++)for(let i=-6;i<=6;i++){if((i+j)%2)continue;const s=1.05,d=new THREE.Shape([[0,s],[s*.8,0],[0,-s],[-s*.8,0]].map(v=>new THREE.Vector2(...v)));d.holes.push(new THREE.Path([[0,s*.62],[s*.5,0],[0,-s*.62],[-s*.5,0]].map(v=>new THREE.Vector2(...v))));const e=new THREE.Shape([[0,s*.34],[s*.27,0],[0,-s*.34],[-s*.27,0]].map(v=>new THREE.Vector2(...v)));const m=sheet([d,e],(j%3===0)?'#f2a52c':'#f9dc58',.06);m.position.set(i*1.75,-13-j*5.4,-4.95);pat.add(m)}G.add(pat);
    SY.forEach((y,k)=>{
      const g=new THREE.Group();g.position.y=y;const ring=new THREE.Shape();ring.absarc(0,0,2.72,0,Math.PI*2);const h=new THREE.Path();h.absarc(0,0,2.52,0,Math.PI*2);ring.holes.push(h);
      const R=sheet([ring],cols[k],.62,{edge:.06,seg:72});R.rotation.x=-Math.PI/2;R.position.y=-.12;g.add(R);
      const lip=new THREE.Shape();lip.absarc(0,0,2.84,0,Math.PI*2);const h2=new THREE.Path();h2.absarc(0,0,2.5,0,Math.PI*2);lip.holes.push(h2);const Lp=sheet([lip],'#fff3dc',.05,{seg:72});Lp.rotation.x=-Math.PI/2;Lp.position.y=.5;g.add(Lp);
      const d=new THREE.Shape();d.absarc(0,0,2.53,0,Math.PI*2);const hr=hs[k],st=hr*2.75;for(let i=-12;i<=12;i++)for(let j=-14;j<=14;j++){const x=i*st+(j%2?st/2:0),z=j*st*.87;if(Math.hypot(x,z)<2.4-hr){const q=new THREE.Path();q.absarc(x,z,hr,0,Math.PI*2,true);d.holes.push(q)}}
      const D=sheet([d],'#fbe9c8',.05,{uv:.5});D.rotation.x=-Math.PI/2;g.add(D);G.add(g);this.sv.push(g)});
    // 生豆
    const n=this.n=320;this.b=[];for(let i=0;i<n;i++){const q=r(),fate=q<.1?0:q<.2?1:q<.3?2:q<.38?3:4,a=r()*6.28,pts=[];for(let k=0;k<6;k++){const R=Math.sqrt(r())*1.95,A=r()*6.28;pts.push([Math.cos(A)*R,Math.sin(A)*R])}this.b.push({fate,ph:i/n+r()*.004,a,pts,r1:r()*6,r2:r()*6,s:fate===1?.12:.225+r()*.03})}
    this.beans=instanced(beanGeo(12,8),new THREE.MeshLambertMaterial({color:'#fff'}),n);
    const good=['#8fa56c','#a7ba7d','#bccb91','#7c9560'],bad=['#4a2517','#6d8a3f','#e9dcb4','#c9703a'];this.b.forEach((b,i)=>this.beans.setColorAt(i,new THREE.Color(b.fate<4?bad[b.fate]:good[i%4])));G.add(this.beans);this.o=new THREE.Object3D();
    // 生豆袋
    const lab=logoCanvas(768,960,g=>{g.fillStyle='#d3a56a';g.fillRect(0,0,768,960);g.fillStyle='#6f0a78';for(let i=0;i<12;i++){g.beginPath();g.moveTo(i*64,960);g.lineTo(i*64+32,890);g.lineTo(i*64+64,960);g.fill();g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64+32,70);g.lineTo(i*64+64,0);g.fill()}badge(g,384,400,215);g.fillStyle='#4a0b52';g.textAlign='center';g.font='900 58px "PA Serif"';g.fillText('精品咖啡生豆',384,740);g.font='700 34px "PA Sans"';g.fillText('恆溫恆倉保存',384,806)});
    this.bags=[];const mkBag=(x,z,s)=>{const b=new THREE.Group(),W=3.2,H=4;const F=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshLambertMaterial({map:lab}));F.position.set(0,H/2,.78);F.castShadow=F.receiveShadow=true;
      const bk=sheet([roundRect(W,H+.5,.02,-W/2,0)],'#b98a50',.05);bk.position.z=-.78;const sd=x_=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.56,H),[paperMat('#a8783f',{side:THREE.DoubleSide})][0]);m.rotation.y=Math.PI/2;m.position.set(x_,H/2,0);m.castShadow=m.receiveShadow=true;return m};
      b.add(F,bk,sd(-W/2),sd(W/2));b.position.set(x,BAG-2.6,z);b.scale.setScalar(s);G.add(b);this.bags.push(b);return b};
    mkBag(0,0,1);[[-3.7,-1.7,.88],[-7,-2.4,.82],[3.5,-2.2,.7]].forEach(v=>mkBag(...v));
    const sh=sheet([roundRect(40,.5,.05,-20,-.5)],'#6f0a78',4.6,{edge:.12});sh.position.set(0,BAG-2.6,-3.4);G.add(sh);
  }
  update(T,t){
    this.group.visible=T>2.93&&T<4.14;if(!this.group.visible)return;const o=this.o;
    this.sv.forEach((g,k)=>{g.rotation.y=Math.sin(t*2.6+k)*.05;g.position.x=Math.sin(t*5.2+k*2)*.07;g.rotation.z=Math.sin(t*2.6+k)*.012});
    const FALL=.95,REST=.85,U=FALL+REST,TOT=U*4+FALL+.25,Y=[SY[0]+9,...SY,BAG+.4];
    this.b.forEach((b,i)=>{let q=((b.ph+t/TOT)%1)*TOT,k=Math.min(4,Math.floor(q/U)),l=q-k*U,s=b.s,x,y,z,sp;
      const p=b.pts[k],p1=b.pts[k+1]||p;
      if(k>b.fate){s=0;x=y=z=0;sp=0}
      else if(l<FALL||k===4){const v=clamp(l/FALL),e=v*v*.75+v*.25,m=k===4?.42:1;x=lerp(p[0]*(k?1:.35),p[0]*m,v);z=lerp(p[1]*(k?1:.35),p[1]*(k===4?.2:1),v);y=lerp(Y[k]-(k?.35:0),Y[k+1]+(k===4?-1.2:.2),e);sp=l*5;if(k===4&&v>=1)s=0}
      else{const v=(l-FALL)/REST;sp=FALL*5;
        if(k===b.fate){const e=smooth(v),a=Math.atan2(p[1],p[0]),R0=Math.hypot(p[0],p[1]),R=lerp(R0,4.6,e);x=Math.cos(a)*R;z=Math.sin(a)*R*.8+.3*e;y=SY[k]+.2+Math.sin(clamp(v*1.5)*Math.PI)*1.15-Math.max(0,v-.55)*Math.max(0,v-.55)*26;s*=1-seg(v,.85,1);sp+=v*6}
        else{x=lerp(p[0],p1[0],smooth(v));z=lerp(p[1],p1[1],smooth(v));y=SY[k]+.2+Math.abs(Math.sin(v*Math.PI*3))*.22*(1-v)-seg(v,.86,1)*.5}
        if(k!==b.fate)b.pts[k+1]=p1}
      o.position.set(x,y,z);o.rotation.set(b.r1+sp,b.a,b.r2+sp*.6);o.scale.setScalar(Math.max(s,.0001));o.updateMatrix();this.beans.setMatrixAt(i,o.matrix)});
    this.beans.instanceMatrix.needsUpdate=true;
    const a=seg(T,3.7,3.86);this.bags.forEach((b,i)=>{if(i)b.position.y=BAG-2.6-(1-outBack(seg(a,.1*i,.6+.1*i),1))*6});
  }
}
/* ---------- 色票扇 ---------- */
export class Fan{
  constructor(){
    this.group=new THREE.Group();this.group.position.set(X,FAN,Z);this.piv=new THREE.Group();this.group.add(this.piv);this.cards=[];
    SERIES.forEach((s,i)=>{const W=2.62,H=3.7,g=new THREE.Group();
      const tx=logoCanvas(524,740,c=>{c.fillStyle=s.c;c.fillRect(0,0,524,740);c.strokeStyle=s.t||'#fff';c.lineWidth=7;c.strokeRect(30,30,464,680);c.fillStyle=s.t||'#fff';c.textAlign='center';c.textBaseline='middle';
        const m=Math.max(...s.l.map(x=>[...x].reduce((a,q)=>a+(q.charCodeAt(0)<256?.56:1),0))),f=Math.min(84,400/m);c.font=`900 ${f}px "PA Serif"`;s.l.forEach((x,j)=>c.fillText(x,262,340+(j-(s.l.length-1)/2)*f*1.24));badge(c,262,622,50,null,s.t||'#fff',false)});
      const body=sheet([roundRect(W,H,.09)],s.c,.06,{edge:.5}),f=new THREE.Mesh(new THREE.PlaneGeometry(W-.06,H-.06),new THREE.MeshLambertMaterial({map:tx}));f.position.z=.064;f.receiveShadow=true;g.add(body,f);g.userData.i=i;f.userData.i=i;this.piv.add(g);this.cards.push(g)});
    const rv=new THREE.Shape();rv.absarc(0,0,.5,0,Math.PI*2);const R=sheet([rv],'#ffe01b',.2);R.position.set(0,-5.4,1.4);this.group.add(R);this.active=0;this.f=0;
  }
  update(T,t,portrait,hover){
    this.group.visible=T>3.86&&T<5.16;if(!this.group.visible)return;
    const op=smoother(seg(T,3.97,4.14)),cl=smoother(seg(T,4.95,5.08)),raw=seg(T,4.16,4.92)*(SERIES.length-1);
    const fr=raw-Math.floor(raw),snap=Math.floor(raw)+smoother(clamp((fr-.18)/.64));this.f=snap;this.active=Math.round(raw);
    const R=5.4,sp=.268*op*(1-cl);this.group.scale.setScalar(portrait?.7:1);this.group.position.y=FAN+(portrait?1.1:0);
    this.cards.forEach((g,i)=>{const d=i-snap,a=clamp(d*sp+Math.sign(d)*Math.min(1,Math.abs(d))*.12*op,-2.6,2.6),n=Math.max(0,1-Math.abs(d)),e=smooth(n)*op,rr=R+e*.42+(hover===i?.18:0);
      g.position.set(Math.sin(a)*rr,Math.cos(a)*rr-5.4,-Math.abs(d)*.085*1-(d>0?.02:0)+e*.75);g.rotation.set(0,Math.sin(t*.7)*.05*e+(hover===i?.06:0),-a);g.scale.setScalar(1+e*.13);g.visible=Math.abs(a)<2.2});
  }
}
/* ---------- 機器與台中 ---------- */
export class Finale{
  constructor(tex){
    const G=this.group=new THREE.Group();G.position.set(X,0,Z);
    const m=this.mach=new THREE.Group();m.position.y=MACH;['#3a1524','#6d1b2c','#b3151b','#e2571f','#f7b52f'].forEach((c,i)=>{const s=new THREE.Shape(),r=4.3-i*.62;for(let k=0;k<=140;k++){const a=k/140*Math.PI*2,q=r*(1+.035*Math.sin(a*14+i*2));k?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}const d=sheet([s],c,.07);d.position.z=-3+i*.3;m.add(d);d.userData.s=(i%2?1:-1)*.05});this.discs=[...m.children];
    const h=5.1,c=CUT.machine,ph=this.ph=new THREE.Mesh(new THREE.PlaneGeometry(h*c.w/c.h,h),new THREE.MeshLambertMaterial({map:tex.machine,transparent:true,alphaTest:.02}));ph.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex.machine,alphaTest:.5});ph.castShadow=true;ph.position.set(0,-.1,.2);m.add(ph);G.add(m);
    const w=this.tw=new THREE.Group();w.position.set(0,TW,-1.6);this.k=6.3;this.lay=S.geo.taiwan.map((l,i)=>{const q=sheet(toShapes(l,this.k),['#0f4334','#1c5e44','#2f7f52','#5f9a4f','#93b257','#cfd57f','#fff3dc'][i],.07);w.add(q);return q});
    // 海浪等高紙
    ['#c62a22','#de4a26','#f08a34'].forEach((c,i)=>{const q=sheet(toShapes(S.sea[i],this.k),c,.06);q.position.z=-.66+i*.2;w.add(q)});
    this.pin=new THREE.Vector3(S.taichung[0]*this.k,S.taichung[1]*this.k,1.3);
    this.rip=[0,1,2].map(i=>{const s=new THREE.Shape();s.absarc(0,0,1,0,Math.PI*2);const q=new THREE.Path();q.absarc(0,0,.86,0,Math.PI*2);s.holes.push(q);const e=sheet([s],i%2?'#ffe01b':'#fff3dc',.03,{cast:false});e.position.copy(this.pin);w.add(e);return e});
    G.add(w);
  }
  update(T,t,portrait){
    this.group.visible=T>5.75;if(!this.group.visible)return;
    const a=seg(T,5.95,6.12);this.discs.forEach((d,i)=>{d.rotation.z=t*d.userData.s;d.scale.setScalar(Math.max(.001,outBack(seg(a,i*.1,.55+i*.1),1)))});
    this.mach.scale.setScalar(portrait?.72:1);this.ph.rotation.y=Math.sin(t*.5)*.07;this.ph.position.y=-.1-(1-outCubic(seg(a,.3,1)))*2;
    const b=seg(T,6.42,6.66);this.lay.forEach((l,i)=>l.position.z=i*lerp(.02,.19,outCubic(b)));this.tw.rotation.set(-.12,lerp(.5,portrait?0:-.16,smoother(b)),0);this.tw.scale.setScalar(portrait?.72:1);
    const c=seg(T,6.86,6.93);this.rip.forEach((r,i)=>{const q=(t*.45+i/3)%1;r.visible=c>0;r.scale.set(.16+q*.62*c,.16+q*.62*c,Math.max(.001,1-q))});
  }
}
