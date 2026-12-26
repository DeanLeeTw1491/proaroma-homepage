import * as THREE from 'three';
import Lenis from 'lenis';
import {Butterfly} from './butterfly.js';
import {Forest} from './scenes/forest.js';
import {Origins,STEP,Z} from './scenes/origins.js';
import {Sieve,Fan,Finale,strata,strataUpdate,X,SY,BAG,FAN,SHOP,MACH,TW} from './scenes/descent.js';
import {leafTexture} from './paper.js';
import {SERIES} from './data.js';
import {Ride,Person} from './tiger.js';
import {Cover} from './scenes/cover.js';
import {foilNormal} from './foil.js';
import {track,clamp,seg,lerp,smoother,smooth} from './util.js';

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 系統開了「減少動態效果」：紅米版逐幕切換；虎袋版仍跟著手指連續走，只拿掉鏡頭搖晃與慣性，點選單改成淡出淡入
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,still=!TIGER&&calm;
const url=n=>(window.__A&&window.__A[n])||(TIGER?`../assets/${n}.webp`:`assets/${n}.webp`);

/* ---------- 文字 ---------- */
$$('.ch').forEach(e=>{const t=e.textContent;e.setAttribute('aria-label',t);e.innerHTML=[...t].map((c,i)=>`<i aria-hidden="true" style="--i:${i}">${c}</i>`).join('')});
const panels=$$('.p').map(e=>({e,a:+e.dataset.in,b:+e.dataset.out,on:null}));
const secs=$$('main>section'),navs=$$('header nav a'),rail=$('#rail'),cardsEl=$$('#rail li'),pick=$('#pick'),list=$$('.chips a');

/* ---------- 捲動 → T（0～7，每幕 1） ---------- */
$$('.shop img').forEach(im=>{let n=0;const again=()=>{if(n++<3)setTimeout(()=>{const s=im.getAttribute('src').split('?')[0];im.src=s.startsWith('data:')?s:s+'?r='+n},600*n)};im.addEventListener('error',again);if(im.complete&&!im.naturalWidth&&im.currentSrc)again()});
let tops=[],vh=innerHeight,vw=innerWidth,portrait=false,railMax=0,sat=0;
// 手機滑動時網址列會收合：構圖固定用較矮的高度，畫布一次開到較高的高度，就不必邊滑邊重建
const touch=TIGER&&matchMedia('(pointer:coarse)').matches,probe=u=>{const e=document.createElement('i');e.style.cssText='position:fixed;visibility:hidden;height:100'+u;document.body.append(e);const h=e.offsetHeight;e.remove();return h||innerHeight};let ch=innerHeight;
function setTops(){tops=secs.map(s=>s.offsetTop);tops.push(document.documentElement.scrollHeight-(TIGER?Math.max(innerHeight,Math.min(ch,probe('lvh'))):vh))}
function measure(){const same=touch&&vw===innerWidth,h0=vh,c0=ch;vh=innerHeight;vw=innerWidth;ch=vh;if(touch){vh=Math.min(vh,probe('svh'),same?h0:1e5);ch=Math.max(innerHeight,probe('lvh'),same?c0:0);$('#gl').style.height=ch+'px'}portrait=vw/vh<1;sat=portrait?Math.max(0,parseFloat(getComputedStyle($('header')).paddingTop)-8):0;setTops();railMax=Math.max(0,rail.scrollWidth-vw+rail.offsetLeft*2)}
function toT(y){for(let i=secs.length-1;i>=0;i--)if(y>=tops[i])return i+clamp((y-tops[i])/(tops[i+1]-tops[i]));return 0}
const toY=T=>{const i=Math.min(6,Math.floor(T));return tops[i]+(T-i)*(tops[i+1]-tops[i])};
let lenis;if(!calm)lenis=new Lenis({lerp:.095,wheelMultiplier:.95,touchMultiplier:1.2});
const go=(T,o={})=>lenis?lenis.scrollTo(toY(T),{duration:clamp(Math.abs(T-cur)*1.1,1.2,3.4),easing:smoother,...o}):TIGER?cut(T):scrollTo(0,toY(T));
const cut=T=>{const s=$('#gl').style;s.transition='opacity .18s';s.opacity=0;setTimeout(()=>{scrollTo(0,toY(T));cur=T;s.opacity=1},190)};
$$('[data-t]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(+a.dataset.t)}));
$('.skip').addEventListener('click',e=>{e.preventDefault();go(5.15);cardsEl[0].firstElementChild.focus({preventScroll:true})});
cardsEl.forEach((l,i)=>l.firstElementChild.addEventListener('focus',e=>{if(e.target.matches(':focus-visible'))go(5.12+.74*i/(cardsEl.length-1))}));

/* ---------- 鏡頭軌道 ---------- */
const W=T=>T;
const cx=track([[0,0],[2.16,0],[2.29,STEP],[2.41,STEP],[2.54,STEP*2],[2.66,STEP*2],[2.79,X],[8,X]]);
const cz=track([[0,9.8],[.14,9.6],[.45,8.9],[.66,8.6],[.8,8],[1,3.4],[1.35,-7],[1.7,-23],[1.95,-41.5],[2.06,-44.3],[2.16,-44.6],[2.225,-43],[2.29,-44.6],[2.41,-44.6],[2.475,-43],[2.54,-44.6],[2.66,-44.6],[2.725,-43],[2.79,-44.6],[4.93,-44.6],[5,-43.4],[5.08,-44.6],[8,-44.6]]);
const cy=track([[0,0],[2.9,0],[3.09,SY[0]+3],[3.2,SY[0]+3],[3.31,SY[1]+3],[3.41,SY[1]+3],[3.51,SY[2]+3],[3.6,SY[2]+3],[3.69,SY[3]+3],[3.77,SY[3]+3],[3.88,BAG+1],[3.96,BAG+1],[4.1,FAN+.18],[4.94,FAN+.18],[5.07,SHOP],[5.92,SHOP],[6.07,MACH],[6.42,MACH],[6.6,TW],[8,TW]]);
const dip=track([[2.94,0],[3.08,-3],[3.78,-3],[3.88,-1.3],[4.04,0]]);
const ox=track([[0,0],[1.9,0],[2.06,.15],[2.93,.15],[3.08,-.17],[3.96,-.17],[4.1,0],[4.93,0],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.2],[8,.2]]);
const oy=track([[0,.06],[.9,.06],[1.1,.1],[1.9,.1],[2.05,.19],[2.93,.19],[3.08,.17],[3.96,.17],[4.1,.02],[4.93,.02],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.24],[8,.24]]); // 直式畫面往上讓位
/* 蝴蝶軌道 */
const B={
  x:track([[1.9,0],[2.06,-2.5],[2.16,-2.4],[2.29,STEP-2.3],[2.41,STEP-2.2],[2.54,STEP*2-2.5],[2.66,STEP*2-2.4],[2.79,X-2.9],[2.92,X-2.8],[3.06,X+1.6],[3.2,X+2.1],[3.31,X-2.2],[3.41,X-2.4],[3.51,X+1.6],[3.6,X+2.1],[3.69,X-2.2],[3.77,X-2.4],[3.88,X+1.9],[3.96,X+1.9],[4.12,X+1.3],[4.93,X+1.3],[5.08,X+.9],[5.9,X+.9],[6.08,X-2.5],[6.4,X-2.5],[6.58,X+.2],[8,X+.2]]),
  y:track([[1.9,.4],[2.06,.6],[2.16,.4],[2.225,1.9],[2.29,1],[2.41,.7],[2.475,2.1],[2.54,.5],[2.66,.3],[2.725,2],[2.79,1.5],[2.92,1.2],[3.06,SY[0]+2.5],[3.2,SY[0]+2.1],[3.31,SY[1]+1.9],[3.41,SY[1]+1.5],[3.51,SY[2]+2.5],[3.6,SY[2]+2.1],[3.69,SY[3]+1.9],[3.77,SY[3]+1.5],[3.88,BAG+2.2],[3.96,BAG+2.1],[4.12,FAN+1.5],[4.93,FAN+1.5],[5.08,SHOP+2.3],[5.9,SHOP+2.3],[6.08,MACH+2.3],[6.4,MACH+2.3],[6.58,TW+.6],[6.7,TW+.5],[8,TW+.5]]),
  z:track([[1.9,Z+7],[2.06,Z+2.2],[2.95,Z+2.2],[3.08,Z+2],[3.96,Z+1.5],[4.12,Z+1.6],[4.93,Z+1.6],[5.08,Z+1],[5.9,Z+1],[6.08,Z+1.2],[6.4,Z+1.2],[6.58,Z+1.6],[8,Z+1.6]]),
  s:track([[0,1],[.12,1],[.7,1.12],[1,.92],[1.8,.62],[2.06,.5],[3,.5],[3.96,.46],[4.12,.34],[4.93,.34],[5.08,.42],[5.9,.42],[6.08,.4],[6.4,.42],[6.58,1.05],[6.8,.95],[6.92,.16],[8,.16]]),
  tilt:track([[.68,0],[.98,-1.02],[1.85,-.95],[2.06,-.28],[2.95,-.28],[3.1,-.5],[3.96,-.3],[4.12,-.3],[5.9,-.25],[6.08,-.35],[6.4,-.35],[6.6,-.06],[8,-.06]]),
  roll:track([[1.9,0],[2.06,-.55],[2.95,-.5],[3.06,-.4],[3.31,.4],[3.51,-.4],[3.69,.4],[3.9,.3],[4.12,-.5],[4.93,-.5],[5.08,-.45],[5.9,-.45],[6.08,.4],[6.4,.4],[6.6,0],[8,0]]),
  amp:track([[.6,0],[.72,.2],[.95,1],[1.9,1],[2.08,.5],[2.95,.55],[3.05,.8],[3.96,.6],[4.12,.42],[5.9,.42],[6.08,.4],[6.4,.6],[6.58,.3],[6.68,0],[8,0]]),
  spd:track([[.6,2],[.95,8.5],[1.9,8.5],[2.08,2.6],[2.95,3],[3.06,6],[3.96,5],[4.12,2.2],[6.4,2.2],[6.58,3],[8,2]]),
  u:track([[.1,0],[.25,.15],[.6,1],[6.66,1],[6.84,0],[8,0]]),
  open:track([[.08,0],[.22,-.5],[.27,-.5],[.42,.42],[.64,.1],[.8,.16],[6.66,.16],[6.74,.5],[6.79,-.3],[6.85,0],[8,0]])
};

if(TIGER)B.s=track([[0,1],[.12,1],[.6,.84],[1,.78],[1.8,.68],[2.06,.58],[2.95,.58],[3.08,.52],[3.96,.52],[4.12,.4],[4.93,.4],[5.08,.3],[5.9,.3],[6.08,.5],[6.4,.5],[6.58,.84],[6.74,.8],[6.92,.17],[8,.17]]);
let cover,lady,boss;
let renderer,scene,camera,sun,hemi,bf,forest,origins,sieve,fan,finale,cur=0,tt=0,phase=0,last=0,dbg=null;
const ptr={x:0,y:0,tx:0,ty:0},ray=new THREE.Raycaster();let hover=-1,q=0,PR=1;
const BG=(TIGER?[[0,'#eef0f1'],[1.3,'#eef0f1'],[1.9,'#e6e9ea'],[2.9,'#1c3a9e'],[3.1,'#f7941d'],[3.98,'#f7941d'],[4.1,'#1c3a9e'],[4.95,'#1c3a9e'],[5.08,'#e4e8ee'],[5.92,'#e4e8ee'],[6.07,'#10246d'],[6.45,'#10246d'],[6.6,'#e4e8ee'],[8,'#e4e8ee']]:[[0,'#f8ae3c'],[1.3,'#f8c43c'],[1.9,'#f2b92c'],[2.9,'#1c4fa3'],[3.1,'#f7cf33'],[3.98,'#f7cf33'],[4.1,'#123d2f'],[4.95,'#123d2f'],[5.08,'#d2a66b'],[5.92,'#d2a66b'],[6.07,'#1a120d'],[6.45,'#1a120d'],[6.6,'#fff0d2'],[8,'#fff0d2']]).map(([t,c])=>[t,new THREE.Color(c)]);

async function init(){
  try{renderer=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,powerPreference:'high-performance'})}catch(e){document.body.classList.add('flat','ready');return}
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  scene=new THREE.Scene();scene.background=new THREE.Color('#f8ae3c');camera=new THREE.PerspectiveCamera(35,1,.1,90);
  sun=new THREE.DirectionalLight(TIGER?'#fffefa':'#fff6e8',2.75);sun.castShadow=true;const c=sun.shadow.camera;c.left=-13;c.right=13;c.top=12;c.bottom=-12;c.near=1;c.far=48;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;sun.shadow.intensity=.66;
  scene.add(sun,sun.target,hemi=new THREE.HemisphereLight('#ffffff',TIGER?'#e3e7ef':'#f6d9c2',TIGER?1.7:1.4));
  // 圖片偶發斷線：隔一下再試，最多三次
  const L=new THREE.TextureLoader(),tex={},wait=ms=>new Promise(r=>setTimeout(r,ms)),retry=(f,n=3)=>f().catch(e=>n>1?wait(500*(4-n)).then(()=>retry(f,n-1)):Promise.reject(e));
  await Promise.all([...['ethiopia','sidama','kenya','colombia','costarica','machine'].map(n=>retry(()=>L.loadAsync(url(n))).then(t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;tex[n]=t})),document.fonts.load('900 40px "PA Serif"','勁香團十九'),document.fonts.load('700 30px "PA Sans"','恆溫')]);
  if(TIGER){const n=foilNormal.value=await retry(()=>L.loadAsync('foil.webp'));n.wrapS=n.wrapT=THREE.RepeatWrapping;n.anisotropy=touch?2:8;renderer.initTexture(n)}
  const leafMat=new THREE.MeshLambertMaterial({map:leafTexture(),side:THREE.DoubleSide}),cherryMat=[new THREE.MeshLambertMaterial({vertexColors:true}),new THREE.MeshLambertMaterial({vertexColors:true})];
  bf=TIGER?new Ride():new Butterfly();forest=new Forest(leafMat,cherryMat);origins=new Origins(tex,leafMat,cherryMat);sieve=new Sieve();fan=new Fan();finale=new Finale(tex);
  const w=new THREE.Group();strata(w);if(TIGER)scene.add((lady=new Person('lady')).group,(boss=new Person('boss')).group,(cover=new Cover()).group);scene.add(bf.group,forest.group,origins.group,sieve.group,fan.group,finale.group,w);init.wall=w;
  resize();const h=new URLSearchParams(location.search).get('t');if(h!==null)scrollTo(0,toY(+h));
  cur=toT(scrollY);
  // 先把所有材質編譯好，捲動時才不會頓
  Object.values(tex).forEach(x=>renderer.initTexture(x));
  [forest,origins,sieve,fan,finale].forEach(s=>s.group.visible=true);bf.set(1);renderer.compile(scene,camera);
  if(TIGER){const T0=cur,S=renderer.shadowMap,t0=performance.now();let n=0;warm=true;renderer.setViewport(0,0,24,48);S.autoUpdate=false;for(const T of [.5,.9,1.2,1.6,2.1,2.35,2.6,2.85,3.14,3.36,3.56,3.73,3.92,4.5,5.3,6.2,6.6,6.9]){if(performance.now()-t0>(touch?1800:4000))break;cur=T;S.needsUpdate=n++%6===0;draw(T,0,0);await new Promise(r=>setTimeout(r))}cur=T0;warm=false;S.autoUpdate=true;S.needsUpdate=true;resize()}
  requestAnimationFrame(t=>{last=t;frame(t);document.body.classList.add('ready')});
}
function resize(){
  measure();q=renderer?q:0;PR=touch?Math.min(devicePixelRatio||1,[1.6,1.15,.8][q]):Math.min(devicePixelRatio||1,1.75)*[1,.78,.6][q];
  renderer.setPixelRatio(PR);renderer.setSize(vw,TIGER?ch:vh,false);const s=q||vw<700?1024:1536;if(sun.shadow.mapSize.x!==s){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}
  camera.aspect=vw/vh;const base=THREE.MathUtils.degToRad(35),hf=THREE.MathUtils.degToRad(31);
  camera.fov=THREE.MathUtils.radToDeg(Math.max(base,2*Math.atan(Math.tan(hf/2)/(portrait?Math.min(camera.aspect,vh<720?.425:.46):camera.aspect))));camera.updateProjectionMatrix();
}
const STOPS=[0,.7,1.3,1.7,2.08,2.35,2.6,2.85,3.14,3.36,3.56,3.73,3.92,4.2,5.2,6.2,7];
function frame(now){
  requestAnimationFrame(frame);const raw=(now-last)/1000,dt=Math.min(.05,raw)||.016;last=now;if(lenis)lenis.raf(now);
  let T=dbg??toT(scrollY);if(still){let s=0;for(const k of STOPS)if(T>=k-.06)s=k;if((T>4.16&&T<4.93)||(T>5.14&&T<5.9))s=T;T=s;cur=T}else cur+=(T-cur)*(1-Math.exp(-dt*11));
  if(Math.abs(T-cur)<1e-5)cur=T;T=cur;if(!still)tt+=dt;
  ui(T);draw(T,tt,dt);quality(raw);
}
/* 掉幀時自動降解析度，順暢優先 */
// 平均太慢時先試最低檔：沒變快代表是系統鎖幀，還原並不再試；有變快就回中間檔，看夠不夠順
const ql={sum:0,n:0,skip:1,st:0,ref:0};
function setQ(n){if(q!==n){q=n;resize()}ql.skip=1}
function quality(dt){
  if(document.hidden||(dt>.6&&!touch)||dbg!==null)return;
  ql.sum+=Math.min(dt,.6);if(++ql.n<45&&!(touch&&ql.n>=4&&ql.sum>.7))return; // 手機很慢時不等 45 格，0.7 秒就反應
  const avg=ql.sum/ql.n;ql.sum=ql.n=0;
  if(ql.skip){ql.skip=0;return}
  if(ql.st===0){if(avg>.0215){ql.ref=avg;ql.st=1;setQ(2)}}
  else if(ql.st===1){if(avg>ql.ref*.88){ql.st=9;setQ(0)}else{ql.st=2;setQ(1)}}
  else if(ql.st===2&&avg>.0215){ql.st=9;setQ(2)}
}
const v3=new THREE.Vector3(),v4=new THREE.Vector3(),col=new THREE.Color();
let tick=0,warm=false;
function draw(T,t,dt){
  ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*4);ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*4);
  const x=cx(T),y=cy(T),z=cz(T),d=dip(T),k=portrait?0:1;
  const wob=smooth(seg(T,1,1.2))*(1-smooth(seg(T,1.75,1.95)))*(TIGER&&calm?0:1);
  camera.position.set(x+ptr.x*.42*k+Math.sin(T*8)*.5*wob,y+ptr.y*.26*k+Math.cos(T*6.5)*.3*wob,z);
  camera.lookAt(x+ptr.x*.1*k,y+d,z-11.4);camera.rotateZ(Math.sin(T*7)*.07*wob);
  if(touch&&!warm){const m=renderer.shadowMap;m.autoUpdate=false;m.needsUpdate=(tick=(tick+1)%(q===2?3:2))===0||dbg!==null}
  camera.setViewOffset(vw,vh,portrait?0:-ox(T)*vw,portrait?oy(T)*vh-sat*.6:0,vw,TIGER?ch:vh);
  let i=0;while(i<BG.length-2&&T>BG[i+1][0])i++;scene.background.copy(BG[i][1]).lerp(BG[i+1][1],seg(T,BG[i][0],BG[i+1][0]));
  const f=v3.set(x,y+d*.6,z-10.5);sun.target.position.copy(f);sun.position.set(f.x-5.2,f.y+8.4,f.z+18);
  // 蝴蝶
  const s=B.s(T)*(portrait?(T<1?.74:.8):1),fly=T>.98&&T<1.92,g=bf.group;phase+=dt*B.spd(T);
  const w=smoother(seg(T,.72,1)),e=smoother(seg(T,1.84,2.02));
  if(T<2.02){const fz=T<1?lerp(0,3.4-6.4,w):z-6.4;g.position.set(lerp(Math.sin(T*9)*1.05*w,B.x(T)*(portrait?.5:1),e),lerp(Math.sin(t*.9)*.05+(Math.sin(T*7.5)*.45+.1)*w,B.y(T),e),lerp(fz,B.z(T),e))}
  else{const px=portrait?clamp(B.x(T)-x,-1.7,1.7)*(T>6.5?1:.95):B.x(T)-x;g.position.set(x+px+Math.sin(t*.7)*.08,B.y(T)-(portrait?.95*seg(T,2.7,2.78)*(1-seg(T,2.93,3.02)):0)+Math.sin(t*1.1)*.07,B.z(T))}
  const land=smoother(seg(T,6.8,6.92));if(land>0){v4.copy(finale.pin).applyMatrix4(finale.tw.matrixWorld);v4.y+=.12+(1-land)*1.4+Math.sin(t*1.6)*.03;v4.z+=.25;g.position.lerp(v4,land)}
  g.scale.setScalar(s);const idle=1-smooth(seg(T,.1,.3));
  g.rotation.set(B.tilt(T)+Math.sin(t*.8)*.07*idle,Math.sin(t*.55)*.32*idle+(fly?Math.cos(T*9)*.3:0)+ptr.x*.25*(T<.9?1:.3)+land*Math.sin(t)*.4,B.roll(T)+Math.sin(t*.7)*.04+(fly?-Math.cos(T*9)*.32:0)+.18*idle);
  bf.set(B.u(T));const a=B.amp(T);bf.pose(B.open(T)+a*(.5+.5*Math.sin(phase)),a*.4*Math.cos(phase)+.1*Math.min(1,bf.u*2));
  if(TIGER)ride(T,t,s,g);
  strataUpdate(init.wall,T,portrait);forest.update(T,t,camera,portrait);origins.update(T,t,portrait);sieve.update(T,t);finale.update(T,t,portrait);
  init.wall.visible=T>2.7;
  if(T>4&&T<5&&!portrait){ray.setFromCamera(ptr.n||v2,camera);const h=ray.intersectObjects(fan.cards.filter(c=>c.visible),true)[0];hover=h?(h.object.userData.i??h.object.parent.userData.i):-1;document.documentElement.style.cursor=hover>=0?'pointer':''}else if(hover>=0){hover=-1;document.documentElement.style.cursor=''}
  fan.update(T,t,portrait,hover);
  renderer.render(scene,camera);
}
/* 虎袋版：老闆娘與老闆先在左下的藍桌後面，往下滑時依序跳上豆子，一路飛到台中；最後豆子落在台中，兩位坐到台灣旁邊 */
const sv=new THREE.Vector3(),sq=new THREE.Quaternion(),off=new THREE.Vector3(),eu=new THREE.Euler();
// 兩位加豆子比蝴蝶高：各幕往下讓開選單與國名（PY 為直式）
const PY=track([[1.86,0],[2.03,-.55],[2.9,-.55],[3.03,0],[5.95,0],[6.08,-.5],[6.42,-.5],[6.56,0]]);
const DX=track([[1.86,0],[2.03,.5],[2.9,.5],[3.03,0],[5.95,0],[6.08,-.7],[6.42,-.7],[6.56,0]]),DY=track([[1.86,0],[2.03,-1.05],[2.9,-1.05],[3.05,-.7],[3.96,-.45],[4.1,0],[4.95,0],[5.08,-.3],[5.9,-.3],[6.08,-.8],[6.42,-.8],[6.56,0]]);
function ride(T,t,s,g){
  if(portrait){const k=1+.22*(1-smoother(seg(T,.5,1)));s*=k;g.scale.multiplyScalar(k)} // 手機首頁讓兩位大一點
  cover.update(T,t,portrait,vw/vh);const up=smoother(seg(T,6.76,6.92)),a=B.amp(T),hop=x=>Math.sin(clamp(x)*Math.PI),bob=phase*.42;
  // 飛行姿態比蝴蝶平穩，像坐在小船上
  const on=lerp(.8,1,smoother(seg(T,.3,.7)));g.rotation.set(lerp(g.rotation.x,g.rotation.x*.18+.14,on),g.rotation.y*lerp(1,.8,on),g.rotation.z*lerp(1,.4,on)*(1-up)+.35*up);
  const L=1-up,go_=hop(seg(T,.43,.57))+hop(seg(T,.52,.68)); // 每跳上一個，豆子沉一下
  bf.inner.scale.setScalar(lerp(1,1.05,L));bf.inner.rotation.set(0,L*Math.sin(bob)*(.08+.14*a),L*Math.PI/2);bf.inner.position.y=-L+Math.abs(Math.sin(bob))*.05*a*L;
  if(!portrait){g.position.x+=DX(T);g.position.y+=DY(T)}else g.position.y+=PY(T)-.42*smoother(seg(T,3.12,3.24))*(1-smoother(seg(T,3.42,3.54)));g.position.y+=.24*(1-smoother(seg(T,.6,.95)))-go_*.17;
  const gap=3.437*vw/vh-2.35,sk=portrait?1.12:Math.min(1.42,gap*.455),sx=portrait?-1.45:-2.29-gap/2; // 左下座位：依圓盤左邊剩下的寬度決定大小
  [[lady.group,-.56,.66,.04,.8,.25],[boss.group,.53,.68,-.1,1.7,.15]].forEach(([w,x,y,z,ph,at],i)=>{
    off.set(x,y+Math.abs(Math.sin(bob+ph))*.06*a,z).multiplyScalar(s).applyQuaternion(g.quaternion).add(g.position);w.position.copy(off);w.quaternion.copy(g.quaternion);w.scale.setScalar(s);
    const e=smoother(seg(T,at,at+.31));
    if(e<1){sv.set(sx+(i-.5)*1.02*sk,(portrait?-3.62:-1.86)+(i?.56:.52)*sk-.16*hop(seg(T,at-.1,at+.05)),-1.32-i*.06);w.position.lerpVectors(sv,off,e);w.position.x-=hop(e)*(portrait?[.12,.75][i]:0);w.position.y+=hop(e)*(portrait?1.15:.85);w.position.z+=hop(e)*(portrait?[1.5,2.2][i]:.9); // 手機是從豆子正下方起跳，要往左前方繞出來
     w.quaternion.copy(sq.setFromEuler(eu.set(0,.1,-hop(e)*.32))).slerp(g.quaternion,e);w.scale.setScalar(lerp(sk,s,e))}
    if(T>6.68){const q=smoother(seg(T,6.7+i*.025,6.84+i*.025));sv.set(X+(portrait?[.8,1.5][i]:Math.min(2.78,1.88*vw/vh-.5)-1+i),TW+(portrait?-1.62:-1.86),Z+.95-i*.14);w.position.lerp(sv,q);w.position.y+=hop(q)*.7;w.quaternion.slerp(sq.setFromEuler(eu.set(0,-.1,0)),q);w.scale.setScalar(lerp(s,portrait?.68:.96,q))} // 依序跳下來坐好
  });
  const end=smoother(seg(T,6.7,6.86)),look=clamp(ptr.x*.7+(1-end)*Math.sin(t*.6)*.3-end*.6,-1,1),ly=clamp(ptr.y*.6+end*.25,-1,1);lady.update(t,look,ly);boss.update(t+.7,look,ly);
}
const v2=new THREE.Vector2(9,9);
let act=-1,sc=-1;
function ui(T){
  for(const p of panels){const on=T>=p.a&&T<=p.b;if(on!==p.on){p.on=on;p.e.classList.toggle('on',on)}p.e.classList.toggle('past',T>p.b)}
  const s=T<.98?0:T<1.98?1:T<3.03?2:T<4.03?3:T<5.01?4:T<6?5:T<6.53?6:7;if(s!==sc){sc=s;document.body.dataset.s=s;navs.forEach((n,i)=>n.classList.toggle('cur',i===s-2))}
  const i=Math.round(seg(T,4.16,4.92)*(SERIES.length-1));if(i!==act){act=i;const c=SERIES[i];pick.href=c.u;pick.setAttribute('aria-label','看這個系列：'+c.l.join(''));list.forEach((a,j)=>a.classList.toggle('cur',j===i))}
  if(T>4.9&&T<6.05){const r=smoothRail(seg(T,5.09,5.88)),xx=-r*railMax;rail.style.transform=`translate3d(${xx}px,0,0)`;const enter=1-smoother(seg(T,5.0,5.12));
    cardsEl.forEach((c,j)=>{const m=c.offsetLeft+c.offsetWidth/2+xx+rail.offsetLeft,n=clamp((m-vw/2)/vw,-1.2,1.2);c.style.transform=still?'':`translate3d(0,${(enter*(260+j*70)+Math.abs(n)*18).toFixed(1)}px,${(-Math.abs(n)*190).toFixed(1)}px) rotateY(${(-n*34).toFixed(2)}deg) rotateZ(${(n*2.4+enter*(j%2?9:-9)).toFixed(2)}deg)`})}
}
const smoothRail=t=>t;
addEventListener('resize',()=>{const T=cur;if(touch&&innerWidth===vw&&innerHeight<=ch&&innerHeight>ch*.72){const h=tops[1];setTops();if(tops[1]===h)return}else resize();if(!lenis){if(TIGER&&Math.abs(toT(scrollY)-T)>.05)scrollTo(0,toY(T));return}lenis.resize();if(Math.abs(toT(scrollY)-T)>.05)lenis.scrollTo(toY(T),{immediate:true})});
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;ptr.tx=e.clientX/vw*2-1;ptr.ty=-(e.clientY/vh*2-1);(ptr.n||=new THREE.Vector2()).set(ptr.tx,ptr.ty)},{passive:true});
addEventListener('click',e=>{if(portrait||cur<4||cur>5||hover<0||e.target.closest('a,button'))return;if(hover===fan.active)pick.click();else go(4.16+.76*hover/(SERIES.length-1),{duration:.9})});
list.forEach((a,i)=>a.addEventListener('mouseenter',()=>{hover=i}));
window.__pa={go,dbg:()=>({lady,boss,cover,renderer,sun,setQ,ql,forest,finale,bf,BG,wall:init.wall}),set:T=>{dbg=T;if(T!=null)cur=T},get T(){return cur},info:()=>({T:cur,q,PR,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}),
  shot(T,t=2){dbg=T;cur=T;tt=t;ui(T);draw(T,t,.016);renderer.render(scene,camera)}};
init();
