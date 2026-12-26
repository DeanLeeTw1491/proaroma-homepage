/* 平滑立體的生豆：左右兩半各是一個連續曲面，沿 S 形中線裂開後攤平成翅膀最內層 */
import * as THREE from 'three';
import S from './shapes.json';
import {paperMat} from './paper.js';
import {clamp,lerp,smooth} from './util.js';

const R=96,A=1.02,B=1.44,HF=.5,HB=.66;          // 列數、半寬、半高、正面厚、背面厚
export const crease=y=>.17*Math.sin(y*2.05)*Math.pow(Math.max(0,1-(y/B)*(y/B)),.35);
const F=36,BK=12,WL=4;                            // 正面、背面、剖面的欄數
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),rgb=h=>new THREE.Color(h).toArray();
const C={face:rgb('#a6c47c'),pale:rgb('#c6dc97'),rim:rgb('#7c9f5b'),back:rgb('#719455'),deep:rgb('#566a3e'),slit:rgb('#2c3519'),skin:rgb('#dcc593'),cut:rgb('#e6e6b4')};

function build(side){
  const pos=[],wing=[],sw=[],col=[],uv=[],idx=[],ring=S.wingRings[0],n=ring.length/2,no=220;
  const rp=i=>{const a=Math.min(n-1,Math.floor(i)),b=Math.min(n-1,a+1),f=i-a;return[lerp(ring[a*2],ring[b*2],f),lerp(ring[a*2+1],ring[b*2+1],f)]};
  const put=(x,y,z,w,s,c)=>{pos.push(x,y,z);wing.push(...w);sw.push(s);col.push(...c);uv.push(x*.42,y*.42)};
  const strip=(cols,f)=>{const base=pos.length/3;for(let j=0;j<=R;j++)for(let i=0;i<=cols;i++)f(j,i/cols);
    for(let j=0;j<R;j++)for(let i=0;i<cols;i++){const a=base+j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;idx.push(a,c,b,b,c,d)}};
  const row=j=>{const f=lerp(.012,Math.PI-.012,j/R),y=B*Math.cos(f),w=A*Math.pow(Math.sin(f),.88),e=rp(j/R*no),c=rp(n-1-j/R*(n-1-no));return{f,y,w,k:crease(y)*side,e,c,h:Math.pow(Math.sin(f),.72)}};
  const wp=(r,s,z,nz)=>[lerp(r.c[0],r.e[0],s),lerp(r.c[1],r.e[1],s),z,nz];
  const noise=(x,y)=>.5+.25*Math.sin(x*5.1+y*2.3+side)+.25*Math.sin(x*2.7-y*4.4+side*2);
  const groove=(d,h)=>h*(.3*Math.exp(-Math.pow(d/.034,1.6))+.13*Math.exp(-Math.pow(d/.12,2))); // 中線：細而深的縫＋往內捲的豆唇
  const dent=(x,y)=>.011*Math.sin(x*4.3+y*2.1+side*1.3)*Math.sin(y*3.7-x*1.9)+.0045*Math.sin(x*17+Math.sin(y*3)*1.6)*Math.sin(y*5.3+side); // 天然豆子的微微起伏
  // 正面：溝底 → 豆唇 → 微凸的豆面 → 圓潤的豆緣
  strip(F,(j,t)=>{const r=row(j),s=t<.5?.24*Math.pow(t/.5,1.9):lerp(.24,1,Math.sin((t-.5)/.5*Math.PI/2)),W=Math.max(1e-4,r.w-r.k),x=r.k+W*s,q=Math.abs(x)/r.w,d=x-r.k;
    const z=HF*r.h*Math.pow(Math.max(0,1-Math.pow(clamp(Math.abs(q)),2.5)),.56)-groove(d,r.h)+(.03*Math.exp(-Math.pow((d-.2)/.1,2))+dent(x*side,r.y))*r.h;
    const g=Math.exp(-Math.pow(d/.026,2)),g1=Math.exp(-Math.pow((d-.05)/.026,2)),g2=Math.exp(-Math.pow(d/.12,2));let c=mix(C.face,C.pale,noise(x*side,r.y)*.75);c=mix(c,C.rim,Math.pow(clamp(q),3)*.8);c=mix(c,C.deep,g2*.42);c=mix(c,C.skin,g1*.5);c=mix(c,C.slit,g);
    put(x,r.y,z,wp(r,t,.028,1),t*.8,c)});
  // 背面：飽滿的圓背
  strip(BK,(j,t)=>{const r=row(j),a=t*Math.PI/2,x=lerp(r.w,r.k,1-Math.cos(a)),q=clamp(Math.abs(x)/r.w),z=-HB*r.h*Math.sqrt(Math.max(0,1-q*q));
    put(x,r.y,z,wp(r,1-t,0,-1),.8+t*.2,mix(C.rim,C.back,t))});
  // 裂開時看得到的淺色剖面
  strip(WL,(j,t)=>{const r=row(j),z=lerp(-HB*r.h,HF*r.h-groove(0,r.h)+.0005,t);put(r.k,r.y,z,[r.c[0],r.c[1],.028*t,1],0,mix(C.cut,C.skin,t*t))});
  const g=new THREE.BufferGeometry(),F3=(a,k)=>new THREE.Float32BufferAttribute(a,k);
  g.setAttribute('position',F3(pos,3));g.setAttribute('aWing',F3(wing,4));g.setAttribute('aSw',F3(sw,1));g.setAttribute('color',F3(col,3));g.setAttribute('uv',F3(uv,2));g.setIndex(idx);g.computeVertexNormals();
  // 豆緣：正面與背面共用同一條法線，才不會看出接縫
  const N=g.attributes.normal,b0=(R+1)*(F+1);for(let j=0;j<=R;j++){const a=j*(F+1)+F,b=b0+j*(BK+1),v=new THREE.Vector3().fromBufferAttribute(N,a).add(new THREE.Vector3().fromBufferAttribute(N,b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}
  return g;
}
const HEAD='uniform float uCurl,uM;attribute vec4 aWing;attribute float aSw;varying float vM;float mv_(){float x=clamp(uM*1.38-aSw*.38,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}\n';
function morph(mat,uni,wing){
  mat.side=THREE.DoubleSide;
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,uni,{uWing:{value:new THREE.Color(wing)}});
    s.vertexShader=HEAD+s.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vM=mv_();transformed=mix(position,aWing.xyz,vM);transformed.z+=sin(vM*3.1416)*(.1+.2*aSw)*abs(transformed.x);
        transformed.z+=uCurl*(transformed.x*transformed.x*.32-abs(transformed.x)*.06)+uCurl*.05*sin(transformed.y*2.2)*abs(transformed.x);`)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        objectNormal=normalize(mix(objectNormal,vec3(-uCurl*aWing.x*.64*aWing.w,0.,aWing.w),mv_()));`);
    s.fragmentShader='uniform vec3 uWing;varying float vM;\n'+s.fragmentShader
      .replace('#include <color_fragment>','diffuseColor.rgb*=mix(vColor.rgb,uWing,smoothstep(.3,.9,vM));')
      .replace('#include <specularmap_fragment>','float specularStrength=1.-smoothstep(.1,.6,vM);');
  };
  mat.customProgramCacheKey=()=>'bean';return mat;
}
export class Bean{
  constructor(uni,wing){
    this.uM={value:0};const u={uCurl:uni.uCurl,uM:this.uM},p=paperMat('#fff');
    const m=morph(new THREE.MeshPhongMaterial({vertexColors:true,map:p.map,bumpMap:p.bumpMap,bumpScale:.8,specular:'#4d5340',shininess:16}),u,wing),d=morph(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),u,wing);
    this.half=[1,-1].map(side=>{const q=new THREE.Mesh(build(side),m);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;q.customDepthMaterial=d;return q});
  }
}
