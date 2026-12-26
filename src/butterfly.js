/* 一顆生豆 ⇄ 勁香團蝴蝶
   五層紙：在生豆狀態是等高線般的豆身，在蝴蝶狀態是翅膀與四道外框 */
import * as THREE from 'three';
import S from './shapes.json';
import {paperMat,edgeMat,toShapes,extrude} from './paper.js';
import {clamp,lerp,smoother,outBack,seg} from './util.js';

const BEAN=['#4d6b48','#6b8759','#8aa36b','#a9bd80','#c9d69a'];
const WING=['#fff3dc','#e2231a','#f6891f','#ffe01b','#6f0a78'];
const N=S.wingRings[0].length/2;

/* 半顆豆子的輪廓，點序與翅膀一致：頂端→外緣→底端→沿中線回頂端 */
function halfBean(k){
  const out=new Float32Array(N*2),a=1.02*(1-.165*k),b=1.42*(1-.15*k),gap=.018+.032*k,no=220;
  for(let i=0;i<N;i++){let x,y;
    if(i<=no){const t=i/no*Math.PI;x=Math.max(gap,Math.sin(t)*a);y=Math.cos(t)*b}
    else{const t=(i-no)/(N-no);x=gap+.03*Math.sin(t*Math.PI);y=lerp(-b,b,t)}
    out[i*2]=x;out[i*2+1]=y}
  return out;
}
class MorphSheet{
  constructor(k,uni,side){
    this.k=k;this.side=side;this.A=halfBean(k);this.B=Float32Array.from(S.wingRings[4-k]);this.P=new Float32Array(N*2);
    const g=this.geo=new THREE.BufferGeometry(),nv=N*2+N*4;
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(nv*2),2).setUsage(THREE.DynamicDrawUsage));
    this.idx=new Uint16Array((N-2)*6+N*6);g.setIndex(new THREE.BufferAttribute(this.idx,1).setUsage(THREE.DynamicDrawUsage));
    this.cA=new THREE.Color(BEAN[k]);this.cB=new THREE.Color(WING[k]);
    this.mat=[deform(paperMat(BEAN[k]),uni),deform(edgeMat(BEAN[k]),uni)];
    this.mesh=new THREE.Mesh(g,this.mat);this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;
    this.mesh.customDepthMaterial=deform(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),uni);
    this.tmp=[];for(let i=0;i<N;i++)this.tmp.push(new THREE.Vector2());
  }
  update(u){ // u: 0 生豆 → 1 蝴蝶
    const k=this.k,v=smoother(clamp(u*1.35-(4-k)*.0875)),P=this.P,A=this.A,B=this.B,th=lerp(.13,.028,v);
    const z=lerp(k*.13,-(4-k)*.034,v),bulge=Math.sin(v*Math.PI);
    for(let i=0;i<N;i++){
      let x=lerp(A[i*2],B[i*2],v),y=lerp(A[i*2+1],B[i*2+1],v);
      x+=this.side*.17*Math.sin(y*1.9)*(1-v);          // 豆子中線的 S 形
      x+=bulge*.12*Math.sin(i/N*Math.PI*6);
      P[i*2]=x;P[i*2+1]=y;this.tmp[i].set(x,y)}
    const p=this.geo.attributes.position.array,n=this.geo.attributes.normal.array,uv=this.geo.attributes.uv.array;
    for(let i=0;i<N;i++){const x=P[i*2],y=P[i*2+1],o=i*3,q=(N+i)*3;
      p[o]=x;p[o+1]=y;p[o+2]=z+th;n[o]=0;n[o+1]=0;n[o+2]=1;uv[i*2]=x*.4;uv[i*2+1]=y*.4;
      p[q]=x;p[q+1]=y;p[q+2]=z;n[q]=0;n[q+1]=0;n[q+2]=-1;uv[(N+i)*2]=x*.4;uv[(N+i)*2+1]=y*.4;
      const j=(i+1)%N,X=P[j*2],Y=P[j*2+1];let nx=-(Y-y),ny=X-x;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
      const s=N*2+i*4;[[x,y,z+th],[X,Y,z+th],[X,Y,z],[x,y,z]].forEach((c,m)=>{const e=(s+m)*3;p[e]=c[0];p[e+1]=c[1];p[e+2]=c[2];n[e]=nx;n[e+1]=ny;n[e+2]=0})}
    const T=THREE.ShapeUtils.triangulateShape(this.tmp,[]),I=this.idx;let c=0;
    const ar=THREE.ShapeUtils.area(this.tmp)>0;
    for(const[a,b,d]of T){if(c>=(N-2)*6)break;ar?(I[c++]=a,I[c++]=b,I[c++]=d,I[c++]=N+a,I[c++]=N+d,I[c++]=N+b):(I[c++]=a,I[c++]=b,I[c++]=d,I[c++]=N+a,I[c++]=N+d,I[c++]=N+b)}
    const f=c;for(let i=0;i<N;i++){const s=N*2+i*4;I[c++]=s;I[c++]=s+1;I[c++]=s+2;I[c++]=s;I[c++]=s+2;I[c++]=s+3}
    this.geo.clearGroups();this.geo.addGroup(0,f,0);this.geo.addGroup(f,c-f,1);
    for(const a of['position','normal','uv'])this.geo.attributes[a].needsUpdate=true;this.geo.index.needsUpdate=true;
    const col=this.mat[0].color.copy(this.cA).lerp(this.cB,smoother(seg(v,.15,.8)));this.mat[1].color.copy(col).lerp(WHITE,.34);
  }
}
const WHITE=new THREE.Color('#fff');
/* 翅膀拱起＋斑紋逐片長出 */
function deform(mat,uni,cells=false){
  mat.side=THREE.DoubleSide;
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,uni);
    s.vertexShader='uniform float uCurl;uniform float uReveal;\n'+(cells?'attribute vec4 aCell;\n':'')+s.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        ${cells?`float r_=clamp(uReveal*1.7-aCell.w*1.0,0.,1.);r_=1.-pow(1.-r_,3.);float o_=r_*(1.+.35*(1.-r_)*sin(r_*6.));
        transformed.xy=mix(aCell.xy,transformed.xy,o_);transformed.z=mix(-.07,transformed.z,smoothstep(0.,.25,r_))+.25*sin(r_*3.1416)*(1.-r_);`:''}
        transformed.z+=uCurl*(transformed.x*transformed.x*.32-abs(transformed.x)*.06)+uCurl*.05*sin(transformed.y*2.2)*abs(transformed.x);`)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        objectNormal=normalize(objectNormal+vec3(-uCurl*position.x*.64*objectNormal.z,0.,0.));`);
  };
  mat.customProgramCacheKey=()=>'wing'+cells;return mat;
}
function cells(list,z,depth,color,uni){
  const geos=toShapes(list).map((sh,i)=>{const g=extrude([sh],depth),o=list[i].o;let x=0,y=0;for(const p of o){x+=p[0];y+=p[1]}x/=o.length;y/=o.length;
    const n=g.attributes.position.count,a=new Float32Array(n*4),d=clamp(Math.hypot(x,y)/1.75);for(let j=0;j<n;j++){a[j*4]=x;a[j*4+1]=y;a[j*4+3]=d*.7}
    g.setAttribute('aCell',new THREE.BufferAttribute(a,4));g.translate(0,0,z);return g});
  const g=merge(geos),m=new THREE.Mesh(g,[deform(paperMat(color),uni,true),deform(edgeMat(color),uni,true)]);
  m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.customDepthMaterial=deform(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),uni,true);return m;
}
/* 合併多個 Extrude（保留正面／側邊兩組材質） */
export function merge(geos){
  const names=Object.keys(geos[0].attributes),parts=[[],[]];
  for(const g of geos)for(const r of g.groups)parts[r.materialIndex].push([g,r.start,r.count]);
  const out=new THREE.BufferGeometry(),cnt=parts.map(p=>p.reduce((a,b)=>a+b[2],0)),tot=cnt[0]+cnt[1];
  for(const n of names){const sz=geos[0].attributes[n].itemSize,arr=new Float32Array(tot*sz);let o=0;
    for(const p of parts)for(const[g,s,c]of p){arr.set(g.attributes[n].array.subarray(s*sz,(s+c)*sz),o);o+=c*sz}
    out.setAttribute(n,new THREE.BufferAttribute(arr,sz))}
  out.addGroup(0,cnt[0],0);out.addGroup(cnt[0],cnt[1],1);return out;
}
export class Butterfly{
  constructor(){
    this.group=new THREE.Group();this.inner=new THREE.Group();this.group.add(this.inner);
    this.uni={uCurl:{value:0},uReveal:{value:0}};this.u=-1;this.halves=[];
    const red=cells(S.wingRed,.03,.03,'#e5201b',this.uni),yel=cells(S.wingYellow,.055,.03,'#ffe81a',this.uni);
    for(const side of[1,-1]){
      const h=new THREE.Group(),sheets=[];h.scale.x=side;
      for(let k=0;k<5;k++){const m=new MorphSheet(k,this.uni,side);sheets.push(m);h.add(m.mesh)}
      const r=side>0?red:red.clone(),y=side>0?yel:yel.clone();h.add(r,y);
      this.inner.add(h);this.halves.push({h,sheets,cells:[r,y]});
    }
    const b=this.body=new THREE.Group();
    const add=(l,c,z,d=.04)=>{const m=new THREE.Mesh(merge(toShapes(l).map(s=>extrude([s],d))),[paperMat(c),edgeMat(c)]);m.position.z=z;m.castShadow=m.receiveShadow=true;b.add(m);return m};
    add(S.bodySkin,'#e9c48c',.06);add(S.bodyRed,'#e5201b',.1,.05);add(S.bodyPurple,'#6f0a78',.15,.05);add(S.bodyYellow,'#ffe81a',.19);
    this.inner.add(b);this.set(0);
  }
  set(u){
    u=clamp(u);if(Math.abs(u-this.u)<1e-4)return;this.u=u;
    const m=seg(u,.06,.74);
    for(const{sheets}of this.halves)for(const s of sheets)s.update(m);
    const r=this.uni.uReveal.value=seg(u,.6,1);for(const{cells}of this.halves)cells.forEach(c=>c.visible=r>.001);
    const q=seg(u,.52,.84);this.body.visible=q>0;this.body.scale.set(outBack(q),Math.max(.001,outBack(q,1.1)),1);
  }
  /* open：0 展平，正值翅膀往前合 */
  pose(open,curl){this.halves[0].h.rotation.y=-open;this.halves[1].h.rotation.y=open;this.uni.uCurl.value=curl}
  flap(t,amp=1,base=.25){const s=Math.sin(t),f=base+amp*(.5+.5*s);this.pose(f,.35*Math.cos(t)*amp+.12)}
}
