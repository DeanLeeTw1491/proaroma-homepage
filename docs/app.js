(()=>{var mc=0,v1=1,gc=2;var Wi=1,_c=2,D0=3,Ti=0,ln=1,Qe=2,Xi=0,N0=1,y1=2,M1=3,S1=4,xc=5;var qi=100,vc=101,yc=102,Mc=103,Sc=104,bc=200,Ec=201,wc=202,Lc=203,b1=204,E1=205,Tc=206,Ac=207,Rc=208,Cc=209,Ic=210,Pc=211,Dc=212,Nc=213,Uc=214,zr=0,Hr=1,kr=2,v0=3,Gr=4,Vr=5,Wr=6,Xr=7,yo=0,Fc=1,Oc=2,Zn=0,w1=1,L1=2,T1=3,A1=4,R1=5,C1=6,I1=7;var P1=300,ui=301,Ai=302,zs=303,Hs=304,y0=1e3,Hn=1001,qr=1002,we=1003,Mo=1004;var D1=1005;var rn=1006,Bc=1007;var Yi=1008;var dn=1009,N1=1010,U1=1011,U0=1012,So=1013,Nn=1014,vn=1015,Un=1016,bo=1017,Eo=1018,Zi=1020,F1=35902,O1=35899,B1=1021,z1=1022,Fn=1023,Vn=1026,Jn=1027,wo=1028,Lo=1029,Ri=1030,To=1031;var Ao=1033,ks=33776,Gs=33777,Vs=33778,Ws=33779,Ro=35840,Co=35841,Io=35842,Po=35843,Do=36196,No=37492,Uo=37496,Fo=37488,Oo=37489,Xs=37490,Bo=37491,zo=37808,Ho=37809,ko=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,Jo=37818,$o=37819,Ko=37820,Qo=37821,jo=36492,ta=36494,ea=36495,na=36283,ia=36284,qs=36285,sa=36286;var as=2300,Yr=2301,Fr=2302,a1=2303,l1=2400,c1=2401,h1=2402;var zc=3200,F0=3201;var ra=0,Hc=1,di="",Pe="srgb",ls="srgb-linear",cs="linear",le="srgb";var Or=7680;var kc=519,Gc=512,Vc=513,Wc=514,H1=515,Xc=516,qc=517,k1=518,G1=519,Yc=35044,O0=35048;var V1="300 es",Sn=2e3,M0=2001;function xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vu.Float16Array=Float16Array);function yu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function S0(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zc(){let i=S0("canvas");return i.style.display="block",i}var Il={},b0=null;function W1(...i){let t="THREE."+i.shift();b0?b0("log",t,...i):console.log(t,...i)}function Jc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Jc(i);let t="THREE."+i.shift();if(b0)b0("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Jc(i);let t="THREE."+i.shift();if(b0)b0("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in Il||(Il[t]=!0,Bt(...i))}function $c(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kc={[zr]:zr,[kr]:Wr,[Gr]:Gr,[v0]:Vr,[Hr]:Hr,[Wr]:kr,[Xr]:Xr,[Vr]:v0},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=1234567,is=Math.PI/180,E0=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function X1(i,t){return(i%t+t)%t}function Mu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Su(i,t,e){return i!==t?(e-i)/(t-i):0}function ss(i,t,e){return(1-e)*i+e*t}function bu(i,t,e,n){return ss(i,t,1-Math.exp(-e*n))}function Eu(i,t=1){return t-Math.abs(X1(i,t*2)-t)}function wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Au(i,t){return i+Math.random()*(t-i)}function Ru(i){return i*(.5-Math.random())}function Cu(i){i!==void 0&&(Pl=i);let t=Pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Iu(i){return i*is}function Pu(i){return i*E0}function Du(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nu(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ys(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function q1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=q1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=q1(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zs={DEG2RAD:is,RAD2DEG:E0,generateUUID:Ji,clamp:$t,euclideanModulo:X1,mapLinear:Mu,inverseLerp:Su,lerp:ss,damp:bu,pingpong:Eu,smoothstep:wu,smootherstep:Lu,randInt:Tu,randFloat:Au,randFloatSpread:Ru,seededRandom:Cu,degToRad:Iu,radToDeg:Pu,isPowerOfTwo:Du,ceilPowerOfTwo:Nu,floorPowerOfTwo:Ys,setQuaternionFromProperEuler:Uu,normalize:jc,denormalize:Qc},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let E=Math.acos(g),b=Math.sin(E);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+p*a,d=d*m+x*a;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new U,Dl=new Xn,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],E=s[1],b=s[4],S=s[7],T=s[2],M=s[5],_=s[8];return r[0]=o*x+a*E+l*T,r[3]=o*g+a*b+l*M,r[6]=o*m+a*S+l*_,r[1]=c*x+h*E+d*T,r[4]=c*g+h*b+d*M,r[7]=c*m+h*S+d*_,r[2]=u*x+f*E+p*T,r[5]=u*g+f*b+p*M,r[8]=u*m+f*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new Gt,Nl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=x0(s.r),s.g=x0(s.g),s.b=x0(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?cs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:cs,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ne=Fu();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function x0(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var i0,Zr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{i0===void 0&&(i0=S0("canvas")),i0.width=t.width,i0.height=t.height;let s=i0.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=i0}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=S0("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ou=0,w0=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ba(s[o].image)):r.push(Ba(s[o]))}else r=Ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Bu=0,za=new U,Ke=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=rn,o=Yi,a=Fn,l=dn,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Ji(),this.name="",this.source=new w0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==P1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case y0:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case y0:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=P1;Ke.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(f+1)/2,T=(m+1)/2,M=(h+u)/4,_=(d+x)/4,w=(p+g)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=w/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-p)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jr=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new w0(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Jr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hs=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/s0.setFromMatrixColumn(t,0).length(),r=1/s0.setFromMatrixColumn(t,1).length(),o=1/s0.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Hu)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),_i.crossVectors(n,pn),_i.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),_i.crossVectors(n,pn)),_i.normalize(),lr.crossVectors(pn,_i),s[0]=_i.x,s[4]=lr.x,s[8]=pn.x,s[1]=_i.y,s[5]=lr.y,s[9]=pn.y,s[2]=_i.z,s[6]=lr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],E=n[3],b=n[7],S=n[11],T=n[15],M=s[0],_=s[4],w=s[8],D=s[12],A=s[1],N=s[5],k=s[9],P=s[13],z=s[2],G=s[6],Z=s[10],F=s[14],Q=s[3],W=s[7],j=s[11],ht=s[15];return r[0]=o*M+a*A+l*z+c*Q,r[4]=o*_+a*N+l*G+c*W,r[8]=o*w+a*k+l*Z+c*j,r[12]=o*D+a*P+l*F+c*ht,r[1]=h*M+d*A+u*z+f*Q,r[5]=h*_+d*N+u*G+f*W,r[9]=h*w+d*k+u*Z+f*j,r[13]=h*D+d*P+u*F+f*ht,r[2]=p*M+x*A+g*z+m*Q,r[6]=p*_+x*N+g*G+m*W,r[10]=p*w+x*k+g*Z+m*j,r[14]=p*D+x*P+g*F+m*ht,r[3]=E*M+b*A+S*z+T*Q,r[7]=E*_+b*N+S*G+T*W,r[11]=E*w+b*k+S*Z+T*j,r[15]=E*D+b*P+S*F+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],E=l*f-c*u,b=a*f-c*d,S=a*u-l*d,T=o*f-c*h,M=o*u-l*h,_=o*d-a*h;return e*(x*E-g*b+m*S)-n*(p*E-g*T+m*M)+s*(p*b-x*T+m*_)-r*(p*S-x*M+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],E=e*a-n*o,b=e*l-s*o,S=e*c-r*o,T=n*l-s*a,M=n*c-r*a,_=s*c-r*l,w=h*x-d*p,D=h*g-u*p,A=h*m-f*p,N=d*g-u*x,k=d*m-f*x,P=u*m-f*g,z=E*P-b*k+S*N+T*A-M*D+_*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=(a*P-l*k+c*N)*G,t[1]=(s*k-n*P-r*N)*G,t[2]=(x*_-g*M+m*T)*G,t[3]=(u*M-d*_-f*T)*G,t[4]=(l*A-o*P-c*D)*G,t[5]=(e*P-s*A+r*D)*G,t[6]=(g*S-p*_-m*b)*G,t[7]=(h*_-u*S+f*b)*G,t[8]=(o*k-a*A+c*w)*G,t[9]=(n*A-e*k-r*w)*G,t[10]=(p*M-x*S+m*E)*G,t[11]=(d*S-h*M-f*E)*G,t[12]=(a*D-o*N-l*w)*G,t[13]=(e*N-n*D+s*w)*G,t[14]=(x*b-p*T-g*E)*G,t[15]=(h*T-d*b+u*E)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,E=l*c,b=l*h,S=l*d,T=n.x,M=n.y,_=n.z;return s[0]=(1-(x+m))*T,s[1]=(f+S)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(u+m))*M,s[6]=(g+E)*M,s[7]=0,s[8]=(p+b)*_,s[9]=(g-E)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=s0.set(s[0],s[1],s[2]).length(),a=s0.set(s[4],s[5],s[6]).length(),l=s0.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Rn.copy(this);let c=1/o,h=1/a,d=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,e.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Sn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===M0)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Sn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===M0)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},s0=new U,Rn=new ce,zu=new U(0,0,0),Hu=new U(1,1,1),_i=new U,lr=new U,pn=new U,Fl=new ce,Ol=new Xn,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var L0=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,Bl=new U,r0=new Xn,ei=new ce,cr=new U,$0=new U,Gu=new U,Vu=new Xn,zl=new U(1,0,0),Hl=new U(0,1,0),kl=new U(0,0,1),Gl={type:"added"},Wu={type:"removed"},o0={type:"childadded",child:null},Ha={type:"childremoved",child:null},ka=!0,Ga=!0,Ue=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new ai,n=new Xn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Gt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ka,this.matrixWorldAutoUpdate=Ga,this.matrixWorldNeedsUpdate=!1,this.layers=new L0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return r0.setFromAxisAngle(t,e),this.quaternion.multiply(r0),this}rotateOnWorldAxis(t,e){return r0.setFromAxisAngle(t,e),this.quaternion.premultiply(r0),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Hl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Hl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt($0,cr,this.up):ei.lookAt(cr,$0,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),r0.setFromRotationMatrix(ei),this.quaternion.premultiply(r0.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gl),o0.child=t,this.dispatchEvent(o0),o0.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gl),o0.child=t,this.dispatchEvent(o0),o0.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($0,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($0,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga=t}};Ue.DEFAULT_UP=new U(0,1,0);var se=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xu={type:"move"},T0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function Va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=X1(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Va(o,r,t+1/3),this.g=Va(o,r,t),this.b=Va(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=x0(t.r),this.g=x0(t.g),this.b=x0(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ne.workingToColorSpace($e.copy(this),t),Math.round($t($e.r*255,0,255))*65536+Math.round($t($e.g*255,0,255))*256+Math.round($t($e.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Pe){ne.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Bi),Cn.s===0&&(Cn.h=Bi.h),Bi.s===0&&(Bi.h=Cn.h);let n=ss(Cn.h,Bi.h,e),s=ss(Cn.s,Bi.s,e),r=ss(Cn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new It;It.NAMES=th;var us=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new U,ni=new U,Wa=new U,ii=new U,a0=new U,l0=new U,Vl=new U,Xa=new U,qa=new U,Ya=new U,Za=new me,Ja=new me,$a=new me,ds=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ni.subVectors(n,e),Wa.subVectors(t,e);let o=In.dot(In),a=In.dot(ni),l=In.dot(Wa),c=ni.dot(ni),h=ni.dot(Wa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Za.setScalar(0),Ja.setScalar(0),$a.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ni.subVectors(t,e),In.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;a0.subVectors(s,n),l0.subVectors(r,n),Xa.subVectors(t,n);let l=a0.dot(Xa),c=l0.dot(Xa);if(l<=0&&c<=0)return e.copy(n);qa.subVectors(t,s);let h=a0.dot(qa),d=l0.dot(qa);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(a0,o);Ya.subVectors(t,r);let f=a0.dot(Ya),p=l0.dot(Ya);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(l0,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Vl.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Vl,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(a0,o).addScaledVector(l0,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(K0),ur.subVectors(this.max,K0),c0.subVectors(t.a,K0),h0.subVectors(t.b,K0),u0.subVectors(t.c,K0),!Ka(qu,c0,h0,u0,ur)))return!1;xi.subVectors(h0,c0),vi.subVectors(u0,h0),zi.subVectors(c0,u0);let e=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-zi.z,zi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,zi.z,0,-zi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-zi.y,zi.x,0];return Ka(e,c0,h0,u0,ur)?(dr.crossVectors(xi,vi),e=[dr.x,dr.y,dr.z],Ka(e,c0,h0,u0,ur)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,hr=new qn,c0=new U,h0=new U,u0=new U,xi=new U,vi=new U,zi=new U,K0=new U,ur=new U,dr=new U,Hi=new U,qu=[1,0,0,0,1,0,0,0,1];function Ka(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ie=new U,fr=new it,Yu=0,De=class extends Wn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?q1(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jc(t,this.array)}};var fs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zu=new qn,Q0=new U,Qa=new U,Mi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Q0.subVectors(t,this.center);let e=Q0.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Q0,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Q0.copy(t.center).add(Qa)),this.expandByPoint(Q0.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ju=0,Mn=new ce,ja=new Ue,d0=new U,mn=new qn,j0=new qn,Bn=new U,pr=new U,mr=new U,on=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(d0).negate(),this.translate(d0.x,d0.y,d0.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,mn.min),mr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];j0.setFromBufferAttribute(a),this.morphTargetsRelative?(pr.addVectors(mn.min,j0.min),mr.addVectors(mn.max,j0.max),mn.expandByPoint(pr),mn.expandByPoint(mr)):(mn.expandByPoint(j0.min),mn.expandByPoint(j0.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bn.fromBufferAttribute(a,c),l&&(d0.fromBufferAttribute(t,c),Bn.add(d0)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;let h=new U,d=new U,u=new U,f=new it,p=new it,x=new it,g=new U,m=new U;function E(D,A,N){c[D]=c[A]=c[N]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),a[D].add(g),a[A].add(g),a[N].add(g),l[D].add(m),l[A].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,A=b.length;D<A;++D){let N=b[D],k=N.start,P=N.count;for(let z=k,G=Math.min(t.count,k+P);z<G;z+=3)E(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new U,T=new U,M=new U,_=new U;function w(D){M.fromBufferAttribute(s,D),_.copy(M);let A=a[D];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),T.crossVectors(_,A);let k=T.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,k)}for(let D=0,A=n.count;D<A;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new De(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var t1=new U,$u=new U,Ku=new Gt,Dn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=t1.subVectors(n,e).cross($u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(t1),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(t1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qu=0,Si=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=N0,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=b1,this.blendDst=E1,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=v0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new U,e1=new U,gr=new U,_r=new U,ms=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){e1.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),_r.copy(this.origin).sub(e1);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=_r.dot(this.direction),l=-_r.dot(gr),c=_r.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(e1).addScaledVector(gr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,E=n.y-o.y,b=n.z-o.z,S=Math.abs(l),T=Math.abs(c),M=Math.abs(h),_,w,D,A,N,k,P,z,G,Z,F,Q;if(S>=T&&S>=M?(D=l,k=d,G=p,Q=m,l>=0?(_=c,w=h,A=u,N=f,P=x,z=g,Z=E,F=b):(_=h,w=c,A=f,N=u,P=g,z=x,Z=b,F=E)):T>=M?(D=c,k=u,G=x,Q=E,c>=0?(_=h,w=l,A=f,N=d,P=g,z=p,Z=b,F=m):(_=l,w=h,A=d,N=f,P=p,z=g,Z=m,F=b)):(D=h,k=f,G=g,Q=b,h>=0?(_=l,w=c,A=d,N=u,P=p,z=x,Z=m,F=E):(_=c,w=l,A=u,N=d,P=x,z=p,Z=E,F=m)),D===0)return null;let W=_/D,j=w/D,ht=1/D,St=A-W*k,Vt=N-j*k,q=P-W*G,gt=z-j*G,Et=Z-W*Q,Dt=F-j*Q,_t=Et*gt-Dt*q,Nt=St*Dt-Vt*Et,ve=q*Vt-gt*St;if(s){if(_t<0||Nt<0||ve<0)return null}else if((_t<0||Nt<0||ve<0)&&(_t>0||Nt>0||ve>0))return null;let Ut=_t+Nt+ve;if(Ut===0)return null;let Jt=ht*(_t*k+Nt*G+ve*Q);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wl=new ce,ki=new ms,xr=new Mi,Xl=new U,vr=new U,yr=new U,Mr=new U,ql=new U,Yl=new U,Zl=new U,Sr=new it,br=new it,Er=new it,n1=new me,wr=new me,Jl=new U,Lr=new U,Se=class extends Ue{constructor(t=new on,e=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wr.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(n1.fromBufferAttribute(o[c],e),a?wr.addScaledVector(n1,d):wr.addScaledVector(n1.sub(n),d))}n.add(wr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(xr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(xr,Xl)===null||ki.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(Wl.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=E,T=b;S<T;S+=3){let M=a.getX(S),_=a.getX(S+1),w=a.getX(S+2);s=Tr(this,m,t,n,c,h,d,M,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let E=a.getX(g),b=a.getX(g+1),S=a.getX(g+2);s=Tr(this,o,t,n,c,h,d,E,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=E,T=b;S<T;S+=3){let M=S,_=S+1,w=S+2;s=Tr(this,m,t,n,c,h,d,M,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let E=g,b=g+1,S=g+2;s=Tr(this,o,t,n,c,h,d,E,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ju(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;Lr.copy(a),Lr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:i}}function Tr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,vr),i.getVertexAttribute("position",l,yr),i.getVertexAttribute("position",c,Mr);let h=ju(i,t,e,n,vr,yr,Mr,Jl);if(h){let d=new U;ds.getBarycoord(Jl,vr,yr,Mr,d),s&&(i.getVertexAttribute("uv",a,Sr),i.getVertexAttribute("uv",l,br),i.getVertexAttribute("uv",c,Er),h.uv=new it().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Er,d.z)),r&&(i.getVertexAttribute("uv1",a,Sr),i.getVertexAttribute("uv1",l,br),i.getVertexAttribute("uv1",c,Er),h.uv1=new it().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Er,d.z)),o&&(i.getVertexAttribute("normal",a,ql),i.getVertexAttribute("normal",l,Yl),i.getVertexAttribute("normal",c,Zl),h.normal=new U().addScaledVector(ql,d.x).addScaledVector(Yl,d.y).addScaledVector(Zl,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};ds.getNormal(vr,yr,Mr,u.normal),h.face=u,h.barycoord=d}return h}var gs=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,h=we,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},f0=new ce,$l=new ce,Ar=[],Kl=new qn,t2=new ce,ts=new Se,es=new Mi,xs=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,f0),Kl.copy(t.boundingBox).applyMatrix4(f0),this.boundingBox.union(Kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,f0),es.copy(t.boundingSphere).applyMatrix4(f0),this.boundingSphere.union(es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ts.geometry=this.geometry,ts.material=this.material,ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(n),t.ray.intersectsSphere(es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,f0),$l.multiplyMatrices(n,f0),ts.matrixWorld=$l,ts.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){let l=Ar[o];l.instanceId=r,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,wo,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new Mi,e2=new it(.5,.5),Rr=new U,bi=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],E=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-p,T-E).normalize(),s[1].setComponents(c+o,f+h,m+p,T+E).normalize(),s[2].setComponents(c+a,f+d,m+x,T+b).normalize(),s[3].setComponents(c-a,f-d,m-x,T-b).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,m-g,T-S).normalize();else if(s[4].setComponents(c-l,f-u,m-g,T-S).normalize(),e===Sn)s[5].setComponents(c+l,f+u,m+g,T+S).normalize();else if(e===M0)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=e2.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ql=new ce,Qr=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ql.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Ql,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vs=class extends Ke{constructor(t=[],e=ui,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends Ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends Ke{constructor(t,e,n=Nn,s,r,o,a=we,l=we,c,h=Vn,d=1){if(h!==Vn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new w0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ys=class extends ci{constructor(t,e=Nn,n=ui,s,r,o=we,a=we,l,c=Vn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},A0=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function p(x,g,m,E,b,S,T,M,_,w,D){let A=S/_,N=T/w,k=S/2,P=T/2,z=M/2,G=_+1,Z=w+1,F=0,Q=0,W=new U;for(let j=0;j<Z;j++){let ht=j*N-P;for(let St=0;St<G;St++){let Vt=St*A-k;W[x]=Vt*E,W[g]=ht*b,W[m]=z,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),d.push(St/_),d.push(1-j/w),F+=1}}for(let j=0;j<w;j++)for(let ht=0;ht<_;ht++){let St=u+ht+G*j,Vt=u+ht+G*(j+1),q=u+(ht+1)+G*(j+1),gt=u+(ht+1)+G*j;l.push(St,Vt,gt),l.push(Vt,q,gt),Q+=6}a.addGroup(f,Q,D),f+=Q,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new ce;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},R0=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jr=class extends R0{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Y1(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jl=new U,tc=new U,i1=new Y1,s1=new Y1,r1=new Y1,to=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tc.subVectors(s[0],s[1]).add(s[0]),c=tc);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),i1.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),s1.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),r1.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(i1.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),s1.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),r1.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(i1.calc(l),s1.calc(l),r1.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ec(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function n2(i,t){let e=1-i;return e*e*t}function i2(i,t){return 2*(1-i)*i*t}function s2(i,t){return i*i*t}function rs(i,t,e,n){return n2(i,t)+i2(i,e)+s2(i,n)}function r2(i,t){let e=1-i;return e*e*e*t}function o2(i,t){let e=1-i;return 3*e*e*i*t}function a2(i,t){return 3*(1-i)*i*i*t}function l2(i,t){return i*i*i*t}function os(i,t,e,n,s){return r2(i,t)+o2(i,e)+a2(i,n)+l2(i,s)}var Ss=class extends _n{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(os(t,s.x,r.x,o.x,a.x),os(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends _n{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(os(t,s.x,r.x,o.x,a.x),os(t,s.y,r.y,o.y,a.y),os(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bs=class extends _n{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends _n{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends _n{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rs(t,s.x,r.x,o.x),rs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends _n{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rs(t,s.x,r.x,o.x),rs(t,s.y,r.y,o.y),rs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(ec(a,l.x,c.x,h.x,d.x),ec(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},u1=Object.freeze({__proto__:null,ArcCurve:jr,CatmullRomCurve3:to,CubicBezierCurve:Ss,CubicBezierCurve3:eo,EllipseCurve:R0,LineCurve:bs,LineCurve3:no,QuadraticBezierCurve:Es,QuadraticBezierCurve3:io,SplineCurve:ws}),so=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new u1[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new u1[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},an=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bs(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Es(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ss(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ws(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new R0(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ge=class extends an{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new an().fromJSON(s))}return this}};function c2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=eh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=p2(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ls(r,o,e,a,l,c,0),o}function eh(i,t,e,n,s){let r;if(s===w2(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=nc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=nc(o/n|0,i[o],i[o+1],r);return r&&C0(r,r.next)&&(As(r),r=r.next),r}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(C0(e,e.next)||Ee(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,o){if(!i)return;!o&&r&&v2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?u2(i,n,s,r):h2(i)){t.push(l.i,i.i,c.i),As(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=d2(Vi(i),t),Ls(i,t,e,n,s,r,2)):o===2&&f2(i,t,e,n,s,r):Ls(Vi(i),t,e,n,s,r,1);break}}}function h2(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&ns(s,a,r,l,o,c,p.x,p.y)&&Ee(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function u2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),g=Math.max(h,d,u),m=d1(f,p,t,e,n),E=d1(x,g,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=m&&S&&S.z<=E;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ns(a,h,l,d,c,u,b.x,b.y)&&Ee(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&ns(a,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&ns(a,h,l,d,c,u,b.x,b.y)&&Ee(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=E;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&ns(a,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function d2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!C0(n,s)&&ih(n,e,e.next,s)&&Ts(n,s)&&Ts(s,n)&&(t.push(n.i,e.i,s.i),As(e),As(e.next),e=i=s),e=e.next}while(e!==i);return Vi(e)}function f2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S2(o,a)){let l=sh(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Ls(o,t,e,n,s,r,0),Ls(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p2(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=eh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(M2(c))}s.sort(m2);for(let r=0;r<s.length;r++)e=g2(s[r],e);return e}function m2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function g2(i,t){let e=_2(i,t);if(!e)return t;let n=sh(e,i);return Vi(n,n.next),Vi(e,e.next)}function _2(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(C0(i,e))return e;do{if(C0(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ts(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&x2(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function x2(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function v2(i,t,e,n){let s=i;do s.z===0&&(s.z=d1(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y2(s)}function y2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function d1(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ns(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nh(i,t,e,n,s,r,o,a)}function S2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b2(i,t)&&(Ts(i,t)&&Ts(t,i)&&E2(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||C0(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function C0(i,t){return i.x===t.x&&i.y===t.y}function ih(i,t,e,n){let s=Ir(Ee(i,t,e)),r=Ir(Ee(i,t,n)),o=Ir(Ee(e,n,i)),a=Ir(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Cr(i,e,t)||r===0&&Cr(i,n,t)||o===0&&Cr(e,i,n)||a===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ir(i){return i>0?1:i<0?-1:0}function b2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function E2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sh(i,t){let e=f1(i.i,i.x,i.y),n=f1(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nc(i,t,e,n){let s=f1(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function f1(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var p1=class{static triangulate(t,e,n=2){return c2(t,e,n)}},Gn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ic(t),sc(n,t);let o=t.length;e.forEach(ic);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sc(n,e[l]);let a=p1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ic(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Rs=class i extends on{constructor(t=new ge([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:L2,b,S=!1,T,M,_,w;if(m){b=m.getSpacedPoints(h),S=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,K),M=new U,_=new U,w=new U}u||(g=0,f=0,p=0,x=0);let D=a.extractPoints(c),A=D.shape,N=D.holes;!Gn.isClockWise(A)&&(A=A.reverse());for(let K=0,lt=N.length;K<lt;K++){let rt=N[K];Gn.isClockWise(rt)&&(N[K]=rt.reverse())}function P(K){let rt=10000000000000001e-36,bt=K[0];for(let pt=1;pt<=K.length;pt++){let Xt=pt%K.length,Ct=K[Xt],Kt=Ct.x-bt.x,te=Ct.y-bt.y,oe=Kt*Kt+te*te,I=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(bt.x),Math.abs(bt.y)),Re=rt*I*I;if(oe<=Re){K.splice(Xt,1),pt--;continue}bt=Ct}}P(A),N.forEach(P);let z=N.length,G=A;for(let K=0;K<z;K++){let lt=N[K];A=A.concat(lt)}function Z(K,lt,rt){return lt||Ot("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(lt,rt)}let F=A.length;function Q(K,lt,rt){let bt,pt,Xt,Ct=K.x-lt.x,Kt=K.y-lt.y,te=rt.x-K.x,oe=rt.y-K.y,I=Ct*Ct+Kt*Kt,Re=Ct*oe-Kt*te;if(Math.abs(Re)>Number.EPSILON){let Qt=Math.sqrt(I),ue=Math.sqrt(te*te+oe*oe),ot=lt.x-Kt/Qt,Le=lt.y+Ct/Qt,Ft=rt.x-oe/ue,kt=rt.y+te/ue,L=((Ft-ot)*oe-(kt-Le)*te)/(Ct*oe-Kt*te);bt=ot+Ct*L-K.x,pt=Le+Kt*L-K.y;let v=bt*bt+pt*pt;if(v<=2)return new it(bt,pt);Xt=Math.sqrt(v/2)}else{let Qt=!1;Ct>Number.EPSILON?te>Number.EPSILON&&(Qt=!0):Ct<-Number.EPSILON?te<-Number.EPSILON&&(Qt=!0):Math.sign(Kt)===Math.sign(oe)&&(Qt=!0),Qt?(bt=-Kt,pt=Ct,Xt=Math.sqrt(I)):(bt=Ct,pt=Kt,Xt=Math.sqrt(I/2))}return new it(bt/Xt,pt/Xt)}let W=[];for(let K=0,lt=G.length,rt=lt-1,bt=K+1;K<lt;K++,rt++,bt++)rt===lt&&(rt=0),bt===lt&&(bt=0),W[K]=Q(G[K],G[rt],G[bt]);let j=[],ht,St=W.concat();for(let K=0,lt=z;K<lt;K++){let rt=N[K];ht=[];for(let bt=0,pt=rt.length,Xt=pt-1,Ct=bt+1;bt<pt;bt++,Xt++,Ct++)Xt===pt&&(Xt=0),Ct===pt&&(Ct=0),ht[bt]=Q(rt[bt],rt[Xt],rt[Ct]);j.push(ht),St=St.concat(ht)}let Vt;if(g===0)Vt=Gn.triangulateShape(G,N);else{let K=[],lt=[];for(let rt=0;rt<g;rt++){let bt=rt/g,pt=f*Math.cos(bt*Math.PI/2),Xt=p*Math.sin(bt*Math.PI/2)+x;for(let Ct=0,Kt=G.length;Ct<Kt;Ct++){let te=Z(G[Ct],W[Ct],Xt);Nt(te.x,te.y,-pt),bt===0&&K.push(te)}for(let Ct=0,Kt=z;Ct<Kt;Ct++){let te=N[Ct];ht=j[Ct];let oe=[];for(let I=0,Re=te.length;I<Re;I++){let Qt=Z(te[I],ht[I],Xt);Nt(Qt.x,Qt.y,-pt),bt===0&&oe.push(Qt)}bt===0&&lt.push(oe)}}Vt=Gn.triangulateShape(K,lt)}let q=Vt.length,gt=p+x;for(let K=0;K<F;K++){let lt=u?Z(A[K],St[K],gt):A[K];S?(_.copy(T.normals[0]).multiplyScalar(lt.x),M.copy(T.binormals[0]).multiplyScalar(lt.y),w.copy(b[0]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(lt.x,lt.y,0)}for(let K=1;K<=h;K++)for(let lt=0;lt<F;lt++){let rt=u?Z(A[lt],St[lt],gt):A[lt];S?(_.copy(T.normals[K]).multiplyScalar(rt.x),M.copy(T.binormals[K]).multiplyScalar(rt.y),w.copy(b[K]).add(_).add(M),Nt(w.x,w.y,w.z)):Nt(rt.x,rt.y,d/h*K)}for(let K=g-1;K>=0;K--){let lt=K/g,rt=f*Math.cos(lt*Math.PI/2),bt=p*Math.sin(lt*Math.PI/2)+x;for(let pt=0,Xt=G.length;pt<Xt;pt++){let Ct=Z(G[pt],W[pt],bt);Nt(Ct.x,Ct.y,d+rt)}for(let pt=0,Xt=N.length;pt<Xt;pt++){let Ct=N[pt];ht=j[pt];for(let Kt=0,te=Ct.length;Kt<te;Kt++){let oe=Z(Ct[Kt],ht[Kt],bt);S?Nt(oe.x,oe.y+b[h-1].y,b[h-1].x+rt):Nt(oe.x,oe.y,d+rt)}}}Et(),Dt();function Et(){let K=s.length/3;if(u){let lt=0,rt=F*lt;for(let bt=0;bt<q;bt++){let pt=Vt[bt];ve(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+g*2,rt=F*lt;for(let bt=0;bt<q;bt++){let pt=Vt[bt];ve(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<q;lt++){let rt=Vt[lt];ve(rt[2],rt[1],rt[0])}for(let lt=0;lt<q;lt++){let rt=Vt[lt];ve(rt[0]+F*h,rt[1]+F*h,rt[2]+F*h)}}n.addGroup(K,s.length/3-K,0)}function Dt(){let K=s.length/3,lt=0;_t(G,lt),lt+=G.length;for(let rt=0,bt=N.length;rt<bt;rt++){let pt=N[rt];_t(pt,lt),lt+=pt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,lt){let rt=K.length;for(;--rt>=0;){let bt=rt,pt=rt-1;pt<0&&(pt=K.length-1);for(let Xt=0,Ct=h+g*2;Xt<Ct;Xt++){let Kt=F*Xt,te=F*(Xt+1),oe=lt+bt+Kt,I=lt+pt+Kt,Re=lt+pt+te,Qt=lt+bt+te;Ut(oe,I,Re,Qt)}}}function Nt(K,lt,rt){l.push(K),l.push(lt),l.push(rt)}function ve(K,lt,rt){Jt(K),Jt(lt),Jt(rt);let bt=s.length/3,pt=E.generateTopUV(n,s,bt-3,bt-2,bt-1);ie(pt[0]),ie(pt[1]),ie(pt[2])}function Ut(K,lt,rt,bt){Jt(K),Jt(lt),Jt(bt),Jt(lt),Jt(rt),Jt(bt);let pt=s.length/3,Xt=E.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ie(Xt[0]),ie(Xt[1]),ie(Xt[3]),ie(Xt[1]),ie(Xt[2]),ie(Xt[3])}function Jt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function ie(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new u1[s.type]().fromJSON(s)),new i(n,t.options)}},L2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-d),new it(u,1-p),new it(x,1-m)]:[new it(a,1-l),new it(h,1-d),new it(f,1-p),new it(g,1-m)]}};function T2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bn=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let E=m*u-o;for(let b=0;b<c;b++){let S=b*d-r;p.push(S,-E,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let b=E+c*m,S=E+c*(m+1),T=E+1+c*(m+1),M=E+1+c*m;f.push(b,S,M),f.push(S,T,M)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cs=class i extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,u=new U,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let E=[],b=m/n,S=o+b*a,T=t*Math.cos(S),M=Math.sqrt(t*t-T*T),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let D=w/e,A=s+D*r;d.x=-M*Math.cos(A),d.y=T,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(D+_,1-b),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<e;E++){let b=h[m][E+1],S=h[m][E],T=h[m+1][E],M=h[m+1][E+1];(m!==0||o>0)&&f.push(b,S,M),(m!==n-1||l<Math.PI)&&f.push(S,T,M)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let s in n)t[s]=n[s]}return t}function rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Z1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var rh={clone:$i,merge:je},R2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R2,this.fragmentShader=C2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=A2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var We=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hi=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oo=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function p0(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends Ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:l1,endingEnd:l1}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case c1:r=t,a=2*e-n;break;case h1:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case c1:o=t,l=2*n-e;break;case h1:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,S=f*g-f*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+E*o[c+T]+b*o[l+T]+S*o[d+T];return r}},lo=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},co=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Ei{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=f*u+p*2,E=d[m],b=d[m+1],S=t*u+p*2,T=h[S],M=h[S+1],_=P2(n,e,E,T,s);r[p]=oh(_,x,b,M,g)}return r}};function oh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function I2(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function P2(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=oh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=I2(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=p0(e,this.TimeBufferType),this.values=p0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:p0(t.times,Array),values:p0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pr(t.settings)&&(n.settings={inTangents:p0(t.settings.inTangents,Array),outTangents:p0(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case as:e=this.InterpolantFactoryMethodDiscrete;break;case Yr:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break;case a1:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Fr;case this.InterpolantFactoryMethodBezier:return a1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pr(this.settings)&&(oc(this.settings.inTangents,t),oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pr(this.settings)&&(ac(this.settings.inTangents,t),ac(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ac(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Yr;var wi=class extends xn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=as;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Is=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends xn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=as;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="vector";var Br={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(lc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!lc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function lc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var go=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ah=new go,I0=class{constructor(t){this.manager=t!==void 0?t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};I0.DEFAULT_MATERIAL_NAME="__DEFAULT";var m0=new WeakMap,_o=class extends I0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Br.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=m0.get(o);d===void 0&&(d=[],m0.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=S0("img");function l(){h(),e&&e(this);let d=m0.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}m0.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Br.remove(`image:${t}`);let u=m0.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}m0.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Br.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ps=class extends I0{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,o=new _o(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ds=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ns=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},o1=new ce,cc=new U,hc=new U,xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){o1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(o1,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===M0||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(o1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dr=new U,Nr=new Xn,zn=new U,Us=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dr,Nr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Nr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Dr,Nr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Nr,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new U,uc=new it,dc=new it,sn=class extends Us{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=E0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return E0*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,uc,dc),e.subVectors(dc,uc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fs=class extends Us{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},m1=class extends xo{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new m1}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var g0=-90,_0=1,P0=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(g0,_0,t,e);s.layers=this.layers,this.add(s);let r=new sn(g0,_0,t,e);r.layers=this.layers,this.add(r);let o=new sn(g0,_0,t,e);o.layers=this.layers,this.add(o);let a=new sn(g0,_0,t,e);a.layers=this.layers,this.add(a);let l=new sn(g0,_0,t,e);l.layers=this.layers,this.add(l);let c=new sn(g0,_0,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===M0)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var J1="\\[\\]\\.:\\/",D2=new RegExp("["+J1+"]","g"),$1="[^"+J1+"]",N2="[^"+J1.replace("\\.","")+"]",U2=/((?:WC+[\/:])*)/.source.replace("WC",$1),F2=/(WCOD+)?/.source.replace("WCOD",N2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$1),B2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$1),z2=new RegExp("^"+U2+F2+O2+B2+"$"),H2=["material","materials","bones","map"],Ur=["__proto__","constructor","prototype"],g1=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D2,"")}static parseTrackName(t){let e=z2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ur.includes(n)||Ur.includes(e.objectIndex)||Ur.includes(s)||Ur.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=g1;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y5=new Float32Array(1);var fc=new ce,Bs=class{constructor(t,e,n=0,s=1/0){this.ray=new ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new L0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(t,e=!0,n=[]){return _1(t,this,n,e),n.sort(pc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_1(t[s],this,n,e);return n.sort(pc),n}};function pc(i,t){return i.distance-t.distance}function _1(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_1(r[o],t,e,!0)}}var x1=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function K1(i,t,e,n){let s=k2(n);switch(e){case B1:return i*t;case wo:return i*t/s.components*s.byteLength;case Lo:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case To:return i*t*2/s.components*s.byteLength;case z1:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Ao:return i*t*4/s.components*s.byteLength;case ks:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Do:case No:case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Xs:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case ta:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case na:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qs:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k2(i){switch(i){case dn:case N1:return{byteLength:1,components:1};case U0:case U1:case Un:return{byteLength:2,components:1};case bo:case Eo:return{byteLength:2,components:4};case Nn:case So:case vn:return{byteLength:4,components:1};case F1:case O1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function V2(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var W2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,K2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,j2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,id=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ud=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,r3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,m3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:W2,alphahash_pars_fragment:X2,alphamap_fragment:q2,alphamap_pars_fragment:Y2,alphatest_fragment:Z2,alphatest_pars_fragment:J2,aomap_fragment:$2,aomap_pars_fragment:K2,batching_pars_vertex:Q2,batching_vertex:j2,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:dd,common:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:Md,envmap_common_pars_fragment:Sd,envmap_pars_fragment:bd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Ud,envmap_vertex:wd,fog_vertex:Ld,fog_pars_vertex:Td,fog_fragment:Ad,fog_pars_fragment:Rd,gradientmap_pars_fragment:Cd,lightmap_pars_fragment:Id,lights_lambert_fragment:Pd,lights_lambert_pars_fragment:Dd,lights_pars_begin:Nd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:Hd,lights_physical_pars_fragment:kd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Wd,lightprobes_pars_fragment:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:$d,map_pars_fragment:Kd,map_particle_fragment:Qd,map_particle_pars_fragment:jd,metalnessmap_fragment:tf,metalnessmap_pars_fragment:ef,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:of,morphtarget_vertex:af,normal_fragment_begin:lf,normal_fragment_maps:cf,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:vf,premultiplied_alpha_fragment:yf,project_vertex:Mf,dithering_fragment:Sf,dithering_pars_fragment:bf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Af,shadowmask_pars_fragment:Rf,skinbase_vertex:Cf,skinning_pars_vertex:If,skinning_vertex:Pf,skinnormal_vertex:Df,specularmap_fragment:Nf,specularmap_pars_fragment:Uf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Of,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:Hf,uv_pars_vertex:kf,uv_vertex:Gf,worldpos_vertex:Vf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Zf,cube_frag:Jf,depth_vert:$f,depth_frag:Kf,distance_vert:Qf,distance_frag:jf,equirect_vert:t3,equirect_frag:e3,linedashed_vert:n3,linedashed_frag:i3,meshbasic_vert:s3,meshbasic_frag:r3,meshlambert_vert:o3,meshlambert_frag:a3,meshmatcap_vert:l3,meshmatcap_frag:c3,meshnormal_vert:h3,meshnormal_frag:u3,meshphong_vert:d3,meshphong_frag:f3,meshphysical_vert:p3,meshphysical_frag:m3,meshtoon_vert:g3,meshtoon_frag:_3,points_vert:x3,points_frag:v3,shadow_vert:y3,shadow_frag:M3,sprite_vert:S3,sprite_frag:b3},Ks=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new A0(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Xi});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=rn),new P0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},la=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new P0(1,10,null),this._boxMesh=new Se(new A0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ca(i,t,e){return new Ks(i,{minFilter:Yi,generateMipmaps:t,type:Un,colorSpace:ls,depthBuffer:e})}function z0(i,t,e){return new Yn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ln,blending:Xi,depthTest:!1,depthWrite:!1})}function lh(i){return z0(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ch(i){return z0(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E3=256,hh=256,w3=512,tl=class{constructor(t){this._cubeMapGenerator=new la(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ys(6/r),16),E3),a=Math.min(2*o,hh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ca(o,!1,!1),n.texture.minFilter=rn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=L3());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ys(s),hh),w3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ca(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function L3(){return z0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Kn={basic:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:je([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:je([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:je([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:je([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:je([yt.lights,yt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Kn.physical={uniforms:je([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var oa={r:0,b:0,g:0},T3=new ce,Ch=new Gt;Ch.set(-1,0,0,0,1,0,0,0,1);function A3(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ui||_===Ai||_===zs||_===Hs)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=t.get(M)}return M}function g(T){let M=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let w=T.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new tl(i)),_.renderTarget=p.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(T){let M=!1,_=x(T);_===null?b(o,a):_&&_.isColor&&(b(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(T,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Se(new A0(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:$i(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T3.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ch),c.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new bn(2,2),new Yn({name:"BackgroundMaterial",uniforms:$i(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,M){T.getRGB(oa,Z1(i)),e.buffers.color.setClear(oa.r,oa.g,oa.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:m,addToRenderList:E,dispose:S}}function R3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,k,P,z,G){let Z=!1,F=d(N,z,P,k);r!==F&&(r=F,c(r.object)),Z=f(N,z,P,G),Z&&p(N,z,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(N,k,P,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,k,P,z){let G=z.wireframe===!0,Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);let F=N.isInstancedMesh===!0?N.id:0,Q=Z[F];Q===void 0&&(Q={},Z[F]=Q);let W=Q[P.id];W===void 0&&(W={},Q[P.id]=W);let j=W[G];return j===void 0&&(j=u(l()),W[G]=j),j}function u(N){let k=[],P=[],z=[];for(let G=0;G<e;G++)k[G]=0,P[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:P,attributeDivisors:z,object:N,attributes:{},index:null}}function f(N,k,P,z){let G=r.attributes,Z=k.attributes,F=0,Q=P.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=G[W],St=Z[W];if(St===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function p(N,k,P,z){let G={},Z=k.attributes,F=0,Q=P.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=Z[W];ht===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),G[W]=St,F++}r.attributes=G,r.attributesNum=F,r.index=z}function x(){let N=r.newAttributes;for(let k=0,P=N.length;k<P;k++)N[k]=0}function g(N){m(N,0)}function m(N,k){let P=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;P[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),G[N]!==k&&(i.vertexAttribDivisor(N,k),G[N]=k)}function E(){let N=r.newAttributes,k=r.enabledAttributes;for(let P=0,z=k.length;P<z;P++)k[P]!==N[P]&&(i.disableVertexAttribArray(P),k[P]=0)}function b(N,k,P,z,G,Z,F){F===!0?i.vertexAttribIPointer(N,k,P,G,Z):i.vertexAttribPointer(N,k,P,z,G,Z)}function S(N,k,P,z){x();let G=z.attributes,Z=P.getAttributes(),F=k.defaultAttributeValues;for(let Q in Z){let W=Z[Q];if(W.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ht=j.normalized,St=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let q=Vt.buffer,gt=Vt.type,Et=Vt.bytesPerElement,Dt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===So;if(j.isInterleavedBufferAttribute){let _t=j.data,Nt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ve=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut,_t.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ut=0;Ut<W.locationSize;Ut++)b(W.location+Ut,St/W.locationSize,gt,ht,Nt*Et,(ve+St/W.locationSize*Ut)*Et,Dt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t,j.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,q);for(let _t=0;_t<W.locationSize;_t++)b(W.location+_t,St/W.locationSize,gt,ht,St*Et,St/W.locationSize*_t*Et,Dt)}}else if(F!==void 0){let ht=F[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}E()}function T(){D();for(let N in n){let k=n[N];for(let P in k){let z=k[P];for(let G in z){let Z=z[G];for(let F in Z)h(Z[F].object),delete Z[F];delete z[G]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let P in k){let z=k[P];for(let G in z){let Z=z[G];for(let F in Z)h(Z[F].object),delete Z[F];delete z[G]}}delete n[N.id]}function _(N){for(let k in n){let P=n[k];for(let z in P){let G=P[z];if(G[N.id]===void 0)continue;let Z=G[N.id];for(let F in Z)h(Z[F].object),delete Z[F];delete G[N.id]}}}function w(N){for(let k in n){let P=n[k],z=N.isInstancedMesh===!0?N.id:0,G=P[z];if(G!==void 0){for(let Z in G){let F=G[Z];for(let Q in F)h(F[Q].object),delete F[Q];delete G[Z]}delete P[z],Object.keys(P).length===0&&delete n[k]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function C3(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function I3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==vn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:M}}function P3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,b=E*4,S=m.clippingState||null;l.value=S,S=h(p,u,b,f);for(let T=0;T!==b;++T)S[T]=e[T];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=f;b!==x;++b,S+=4)o.copy(d[b]).applyMatrix4(E,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var uh=256,D3=3,N3=20,Ih=256,Ph=16,U3=3,F3=new U,O3=new It,ha=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new la(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=F3}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(O3));let g=new P0(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uh,Ys(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ai?this._setSize(t.image.length===0?uh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ca(t,!1,!1),n=Math.log2(t)-D3;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ca(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B3(),this._integrationMaterial=z3());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ph);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-U3)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ih*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B3(){return z0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ih}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z3(){return z0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H3(){return z0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function k3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===zs||f===Hs)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ks(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===zs||f===Hs,x=f===ui||f===Ai;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ha(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return p&&E&&E.height>0||x&&E&&l(E)?(n===null&&(n=new ha(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===zs?u.mapping=ui:f===Hs&&(u.mapping=Ai),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function G3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function V3(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,b=g.count>=65535?ps:fs,S=new b(Math.ceil(E/3)*6,1),T=S.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,D=0;w<E;w+=3){let A=_[w+0],N=_[w+1],k=_[w+2];T[D++]=A,T[D++]=N,T[D++]=N,T[D++]=k,T[D++]=k,T[D++]=A}}else{m=g.version;for(let _=0,w=0;_<E;_+=3){let D=_+0,A=_+1,N=_+2;T[w++]=D,T[w++]=A,T[w++]=A,T[w++]=N,T[w++]=N,T[w++]=D}}S.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function W3(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q3(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*T*4*d),_=new hs(M,S,T,d);_.type=vn,_.needsUpdate=!0;let w=b*4;for(let A=0;A<d;A++){let N=g[A],k=m[A],P=E[A],z=S*T*4*A;for(let G=0;G<N.count;G++){let Z=G*w;f===!0&&(s.fromBufferAttribute(N,G),M[z+Z+0]=s.x,M[z+Z+1]=s.y,M[z+Z+2]=s.z,M[z+Z+3]=0),p===!0&&(s.fromBufferAttribute(k,G),M[z+Z+4]=s.x,M[z+Z+5]=s.y,M[z+Z+6]=s.z,M[z+Z+7]=0),x===!0&&(s.fromBufferAttribute(P,G),M[z+Z+8]=s.x,M[z+Z+9]=s.y,M[z+Z+10]=s.z,M[z+Z+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new it(S,T)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y3(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Z3={[w1]:"LINEAR_TONE_MAPPING",[L1]:"REINHARD_TONE_MAPPING",[T1]:"CINEON_TONE_MAPPING",[A1]:"ACES_FILMIC_TONE_MAPPING",[C1]:"AGX_TONE_MAPPING",[I1]:"NEUTRAL_TONE_MAPPING",[R1]:"CUSTOM_TONE_MAPPING"};function J3(i,t,e,n,s,r){let o=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new on;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,d),f=new Fs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,E=null,b=[],S=!1,T=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<b.length;w++){let D=b[w];D.setSize&&D.setSize(M,_)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let _=o.width,w=o.height;b.length>0&&a===null&&(a=new gn(_,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(_,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ci(_,w),r===!0&&(c.format=Jn,c.type=Zi)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<b.length;A++){let N=b[A];N.setSize&&N.setSize(_,w),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,_){if(g||M.toneMapping===Zn&&b.length===0)return!1;if(E=_,_!==null){let w=_.width,D=_.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return S===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let _=performance.now(),w=(_-T)/1e3;T=_;let D=o,A=a;for(let N=0;N<b.length;N++){let k=b[N];k.enabled!==!1&&(k.render(M,A,D,w),k.needsSwap!==!1&&(D=A,A=A===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},ne.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let N=Z3[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(E),M.render(u,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Dh=new Ke,Nh=new ci(1,1),Uh=new ys(1),Fh=new hs,Oh=new $r,Bh=new vs,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function H0(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function j3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),He(e,n)}}function ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),He(e,n)}}function np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),He(e,n)}}function ip(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function ap(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function fa(i){return i.version===0&&(i.compareFunction=G1,i.needsUpdate=!0),i}function up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fa(Nh):r=Dh,e.setTexture2D(t||r,s)}function dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fa(Uh):r=Bh,e.setTextureCube(t||r,s)}function pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function mp(i){switch(i){case 5126:return $3;case 35664:return K3;case 35665:return Q3;case 35666:return j3;case 35674:return tp;case 35675:return ep;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return op;case 5125:return ap;case 36294:return lp;case 36295:return cp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return pp}}function gp(i,t){i.uniform1fv(this.addr,t)}function _p(i,t){let e=H0(t,this.size,2);i.uniform2fv(this.addr,e)}function xp(i,t){let e=H0(t,this.size,3);i.uniform3fv(this.addr,e)}function vp(i,t){let e=H0(t,this.size,4);i.uniform4fv(this.addr,e)}function yp(i,t){let e=H0(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mp(i,t){let e=H0(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sp(i,t){let e=H0(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bp(i,t){i.uniform1iv(this.addr,t)}function Ep(i,t){i.uniform2iv(this.addr,t)}function wp(i,t){i.uniform3iv(this.addr,t)}function Lp(i,t){i.uniform4iv(this.addr,t)}function Tp(i,t){i.uniform1uiv(this.addr,t)}function Ap(i,t){i.uniform2uiv(this.addr,t)}function Rp(i,t){i.uniform3uiv(this.addr,t)}function Cp(i,t){i.uniform4uiv(this.addr,t)}function Ip(i,t,e){let n=this.cache,s=t.length,r=da(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fa(Nh):o=Dh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Pp(i,t,e){let n=this.cache,s=t.length,r=da(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Oh,r[o])}function Dp(i,t,e){let n=this.cache,s=t.length,r=da(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fa(Uh):o=Bh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Np(i,t,e){let n=this.cache,s=t.length,r=da(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fh,r[o])}function Up(i){switch(i){case 5126:return gp;case 35664:return _p;case 35665:return xp;case 35666:return vp;case 35674:return yp;case 35675:return Mp;case 35676:return Sp;case 5124:case 35670:return bp;case 35667:case 35671:return Ep;case 35668:case 35672:return wp;case 35669:case 35673:return Lp;case 5125:return Tp;case 36294:return Ap;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Np}}var el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mp(e.type)}},nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Up(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Q1=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function Fp(i,t,e){let n=i.name,s=n.length;for(Q1.lastIndex=0;;){let r=Q1.exec(n),o=Q1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_h(e,c===void 0?new el(a,i,t):new nl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new il(a),_h(e,d)),e=d}}}var B0=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fp(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Op=37297,Bp=0;function zp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vh=new Gt;function Hp(i){ne._getMatrix(vh,ne.workingColorSpace,i);let t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case cs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zp(i.getShaderSource(t),a)}else return r}function kp(i,t){let e=Hp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gp={[w1]:"Linear",[L1]:"Reinhard",[T1]:"Cineon",[A1]:"ACESFilmic",[C1]:"AgX",[I1]:"Neutral",[R1]:"Custom"};function Vp(i,t){let e=Gp[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var aa=new U;function Wp(){ne.getLuminanceCoefficients(aa);let i=aa.x.toFixed(4),t=aa.y.toFixed(4),e=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function qp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $s(i){return i!==""}function Mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(Zp,Jp)}function Jp(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sl(e)}var $p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace($p,Kp)}function Kp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Qp={[Wi]:"SHADOWMAP_TYPE_PCF",[D0]:"SHADOWMAP_TYPE_VSM"};function jp(i){return Qp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t4={[Ai]:"ENVMAP_MODE_REFRACTION"};function e4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n4={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Fc]:"ENVMAP_BLENDING_MIX",[Oc]:"ENVMAP_BLENDING_ADD"};function i4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n4[i.combine]||"ENVMAP_BLENDING_NONE"}function s4(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jp(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e4(e),d=i4(e),u=Xp(e),f=qp(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($s).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($s).join(`
`),g.length>0&&(g+=`
`)):(x=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),g=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,kp("linearToOutputTexel",e.outputColorSpace),Wp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),o=sl(o),o=Mh(o,e),o=Sh(o,e),a=sl(a),a=Mh(a,e),a=Sh(a,e),o=bh(o),a=bh(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===V1?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===V1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=m+x+o,b=m+g+a,S=xh(s,s.VERTEX_SHADER,E),T=xh(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(T)||"",z=N.trim(),G=k.trim(),Z=P.trim(),F=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let W=yh(s,S,"vertex"),j=yh(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+W+`
`+j)}else z!==""?Bt("WebGLProgram: Program Info Log:",z):(G===""||Z==="")&&(Q=!1);Q&&(A.diagnostics={runnable:F,programLog:z,vertexShader:{log:G,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(S),s.deleteShader(T),_=new B0(s,p),w=Yp(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Op)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bp++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var r4=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=r4++,this.code=t,this.usedTimes=0}};function o4(i){return i===Ri||i===Xs||i===qs}function a4(i,t,e,n,s,r){let o=new L0,a=new rl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,A,N,k){let P=A.fog,z=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||G,Z),Q=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=j!==void 0?j.length:0,St=0;z.morphAttributes.position!==void 0&&(St=1),z.morphAttributes.normal!==void 0&&(St=2),z.morphAttributes.color!==void 0&&(St=3);let Vt,q,gt,Et;if(Q){let vt=Kn[Q];Vt=vt.vertexShader,q=vt.fragmentShader}else{Vt=_.vertexShader,q=_.fragmentShader;let vt=a.getVertexShaderStage(_),Yt=a.getFragmentShaderStage(_);a.update(_,vt,Yt),gt=vt.id,Et=Yt.id}let Dt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Ut=!!_.map,Jt=!!_.matcap,ie=!!F,K=ie&&F.isPMREMTexture===!0,lt=!!_.aoMap,rt=!!_.lightMap,bt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Xt=!!_.displacementMap,Ct=!!_.emissiveMap,Kt=!!_.metalnessMap,te=!!_.roughnessMap,oe=_.anisotropy>0,I=_.clearcoat>0,Re=_.diffuseRoughness>0,Qt=_.dispersion>0,ue=_.retroreflectivity>0,ot=_.iridescence>0,Le=_.sheen>0,Ft=_.transmission>0,kt=oe&&!!_.anisotropyMap,L=I&&!!_.clearcoatMap,v=I&&!!_.clearcoatNormalMap,O=I&&!!_.clearcoatRoughnessMap,tt=Re&&!!_.diffuseRoughnessMap,$=ot&&!!_.iridescenceMap,at=ot&&!!_.iridescenceThicknessMap,ut=Le&&!!_.sheenColorMap,Y=Le&&!!_.sheenRoughnessMap,J=!!_.specularMap,ct=!!_.specularColorMap,wt=!!_.specularIntensityMap,R=Ft&&!!_.transmissionMap,X=Ft&&!!_.thicknessMap,et=!!_.gradientMap,st=!!_.alphaMap,mt=_.alphaTest>0,xt=!!_.alphaHash,zt=!!_.extensions,nt=Zn;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=K?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Rt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Vt,fragmentShader:q,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:Jt,envMap:ie,envMapMode:ie&&F.mapping,envMapPMREM:K,envMapMaxLod:K?qt.length-1:null,envMapSize:K?qt[0].width:null,aoMap:lt,lightMap:rt,bumpMap:bt,normalMap:pt,displacementMap:Xt,emissiveMap:Ct,normalMapObjectSpace:pt&&_.normalMapType===Hc,normalMapTangentSpace:pt&&_.normalMapType===ra,packedNormalMap:pt&&_.normalMapType===ra&&o4(_.normalMap.format),metalnessMap:Kt,roughnessMap:te,anisotropy:oe,anisotropyMap:kt,clearcoat:I,clearcoatMap:L,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:Re,diffuseRoughnessMap:tt,dispersion:Qt,retroreflection:ue,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:at,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ct,specularIntensityMap:wt,transmission:Ft,transmissionMap:R,thicknessMap:X,gradientMap:et,opaque:_.transparent===!1&&_.blending===N0&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:_.combine,mapUv:Ut&&f(_.map.channel),aoMapUv:lt&&f(_.aoMap.channel),lightMapUv:rt&&f(_.lightMap.channel),bumpMapUv:bt&&f(_.bumpMap.channel),normalMapUv:pt&&f(_.normalMap.channel),displacementMapUv:Xt&&f(_.displacementMap.channel),emissiveMapUv:Ct&&f(_.emissiveMap.channel),metalnessMapUv:Kt&&f(_.metalnessMap.channel),roughnessMapUv:te&&f(_.roughnessMap.channel),anisotropyMapUv:kt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ct&&f(_.specularColorMap.channel),specularIntensityMapUv:wt&&f(_.specularIntensityMap.channel),transmissionMapUv:R&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||oe),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ut||st),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:Ct&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function E(_){let w=u[_.type],D;if(w){let A=Kn[w];D=rh.clone(A.uniforms)}else D=_.uniforms;return D}function b(_,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new s4(i,w,_,s),c.push(D),h.set(w,D)),D}function S(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:E,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:M}}function l4(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=p,E.materialVariant=o(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=g,E.group=m),t++,E}function l(u,f,p,x,g,m,E){E.reversedDepth===!0&&(g=-g);let b=a(u,f,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,f,p,x,g,m){let E=a(u,f,p,x,g,m);p.transmission>0?n.unshift(E):p.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,f){e.length>1&&e.sort(u||c4),n.length>1&&n.sort(f||wh),s.length>1&&s.sort(f||wh)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function h4(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lh,i.set(n,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function d4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f4=0;function p4(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m4(i){let t=new u4,e=d4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ce,o=new ce;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,g=0,m=0,E=0,b=0,S=0,T=0,M=0,_=0,w=0,D=0;c.sort(p4);for(let N=0,k=c.length;N<k;N++){let P=c[N],z=P.color,G=P.intensity,Z=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ri?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*G,d+=z.g*G,u+=z.b*G;else if(P.isSunLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=F;let ht=W.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[x+St]=W.getMatrix(St),n.sunShadowCascade[x+St]=W._cascadeData[St];x+=ht,p++}n.sun[f]=Q,f++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=Q,g++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(z).multiplyScalar(G),Q.distance=Z,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[E]=Q;let W=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[E]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[E]=j,n.spotShadowMap[E]=F,_++}E++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(z).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=Q,b++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=Q,m++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[S]=Q,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==E||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=E,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=E,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,n.version=f4++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let E=0,b=c.length;E<b;E++){let S=c[E];if(S.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Th(i){let t=new m4(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g4(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Th(i),t.set(s,[a])):r>=o.length?(a=new Th(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v4=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],y4=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ah=new ce,Js=new U,j1=new U;function M4(i,t,e){let n=new bi,s=new it,r=new it,o=new me,a=new hi,l=new oo,c={},h=e.maxTextureSize,d={[Ti]:ln,[ln]:Ti,[Qe]:Qe},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:_4,fragmentShader:x4}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let m=this.type;this.render=function(M,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===_c&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let P=m!==this.type;P&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=M.length;z<G;z++){let Z=M[z],F=Z.shadow;if(F===void 0){Bt("WebGLShadowMap:",Z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();s.multiply(Q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===D0){if(Z.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new gn(s.x,s.y,{format:Ri,type:Un,minFilter:rn,magFilter:rn,generateMipmaps:!1}),F.map.texture.name=Z.name+".shadowMap",F.map.depthTexture=new ci(s.x,s.y,vn),F.map.depthTexture.name=Z.name+".shadowMapDepth",F.map.depthTexture.format=Vn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we}else Z.isPointLight?(F.map=new Ks(s.x),F.map.depthTexture=new ys(s.x,Nn)):(F.map=new gn(s.x,s.y),F.map.depthTexture=new ci(s.x,s.y,Nn)),F.map.depthTexture.name=Z.name+".shadowMap",F.map.depthTexture.format=Vn,this.type===Wi?(F.map.depthTexture.compareFunction=W?k1:H1,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();Z.isPointLight!==!0&&F.updateMatrices(Z,w);let ht=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let St=0;St<j;St++){let Vt=F.getCamera(St);if(Z.isPointLight){let q=F.camera,gt=F.matrix,Et=Z.distance||q.far;Et!==q.far&&(q.far=Et,q.updateProjectionMatrix()),Js.setFromMatrixPosition(Z.matrixWorld),q.position.copy(Js),j1.copy(q.position),j1.add(v4[St]),q.up.copy(y4[St]),q.lookAt(j1),q.updateMatrixWorld(),gt.makeTranslation(-Js.x,-Js.y,-Js.z),Ah.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ah,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,St),i.clear();else{St===0&&(i.setRenderTarget(F.map),i.clear());let q=F.getViewport(St);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(o)}n=F.getFrustum(St),S(_,w,Vt,Z,ht,this.type)}F.isPointLightShadow!==!0&&this.type===D0&&E(F,w),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,A,N)};function E(M,_){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(s.x,s.y,{format:Ri,type:Un}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,w,f,x,null)}function b(M,_,w,D){let A=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=A.uuid,P=_.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let G=z[P];G===void 0&&(G=A.clone(),z[P]=G,_.addEventListener("dispose",T)),A=G}if(A.visible=_.visible,A.wireframe=_.wireframe,D===D0?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=w}return A}function S(M,_,w,D,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===D0)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let z=t.update(M),G=M.material;if(Array.isArray(G)){let Z=z.groups;for(let F=0,Q=Z.length;F<Q;F++){let W=Z[F],j=G[W.materialIndex];if(j&&j.visible){let ht=b(M,j,D,N);M.onBeforeShadow(i,M,_,w,z,ht,W),i.renderBufferDirect(w,null,z,ht,M,W),M.onAfterShadow(i,M,_,w,z,ht,W)}}}else if(G.visible){let Z=b(M,G,D,N);M.onBeforeShadow(i,M,_,w,z,Z,null),i.renderBufferDirect(w,null,z,Z,M,null),M.onAfterShadow(i,M,_,w,z,Z,null)}}let P=M.children;for(let z=0,G=P.length;z<G;z++)S(P[z],_,w,D,A,N)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let D=c[w],A=M.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function S4(i,t){function e(){let R=!1,X=new me,et=null,st=new me(0,0,0,0);return{setMask:function(mt){et!==mt&&!R&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){R=mt},setClear:function(mt,xt,zt,nt,qt){qt===!0&&(mt*=nt,xt*=nt,zt*=nt),X.set(mt,xt,zt,nt),st.equals(X)===!1&&(i.clearColor(mt,xt,zt,nt),st.copy(X))},reset:function(){R=!1,et=null,st.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,et=null,st=null,mt=null;return{setReversed:function(xt){if(X!==xt){let zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),X=xt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return X},setTest:function(xt){xt?_t(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(xt){et!==xt&&!R&&(i.depthMask(xt),et=xt)},setFunc:function(xt){if(X&&(xt=Kc[xt]),st!==xt){switch(xt){case zr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case v0:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){R=xt},setClear:function(xt){mt!==xt&&(mt=xt,X&&(xt=1-xt),i.clearDepth(xt))},reset:function(){R=!1,et=null,st=null,mt=null,X=!1}}}function s(){let R=!1,X=null,et=null,st=null,mt=null,xt=null,zt=null,nt=null,qt=null;return{setTest:function(Rt){R||(Rt?_t(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Rt){X!==Rt&&!R&&(i.stencilMask(Rt),X=Rt)},setFunc:function(Rt,vt,Yt){(et!==Rt||st!==vt||mt!==Yt)&&(i.stencilFunc(Rt,vt,Yt),et=Rt,st=vt,mt=Yt)},setOp:function(Rt,vt,Yt){(xt!==Rt||zt!==vt||nt!==Yt)&&(i.stencilOp(Rt,vt,Yt),xt=Rt,zt=vt,nt=Yt)},setLocked:function(Rt){R=Rt},setClear:function(Rt){qt!==Rt&&(i.clearStencil(Rt),qt=Rt)},reset:function(){R=!1,X=null,et=null,st=null,mt=null,xt=null,zt=null,nt=null,qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,E=null,b=null,S=null,T=null,M=null,_=null,w=new It(0,0,0),D=0,A=!1,N=null,k=null,P=null,z=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=Q>=2);let j=null,ht={},St=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),q=new me().fromArray(St),gt=new me().fromArray(Vt);function Et(R,X,et,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(R,xt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(X+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Dt={};Dt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(v0),pt(!1),Xt(v1),_t(i.CULL_FACE),rt(Xi);function _t(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ve(R,X){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[R]===X?!1:(i.bindFramebuffer(R,X),u[R]=X,!0)}function Ut(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Jt(R,X){let et=p,st=!1;if(R){et=f.get(X),et===void 0&&(et=[],f.set(X,et));let mt=R.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,zt=mt.length;xt<zt;xt++)et[xt]=i.COLOR_ATTACHMENT0+xt;et.length=mt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function ie(R){return x!==R?(i.useProgram(R),x=R,!0):!1}let K={[qi]:i.FUNC_ADD,[vc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};K[Mc]=i.MIN,K[Sc]=i.MAX;let lt={[bc]:i.ZERO,[Ec]:i.ONE,[wc]:i.SRC_COLOR,[b1]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[Lc]:i.ONE_MINUS_SRC_COLOR,[E1]:i.ONE_MINUS_SRC_ALPHA,[Cc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Dc]:i.ONE_MINUS_CONSTANT_COLOR,[Nc]:i.CONSTANT_ALPHA,[Uc]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(R,X,et,st,mt,xt,zt,nt,qt,Rt){if(R===Xi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),R!==xc){if(R!==m||Rt!==A){if((E!==qi||T!==qi)&&(i.blendEquation(i.FUNC_ADD),E=qi,T=qi),Rt)switch(R){case N0:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case y1:i.blendFunc(i.ONE,i.ONE);break;case M1:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case S1:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",R);break}else switch(R){case N0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case y1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case M1:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case S1:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",R);break}b=null,S=null,M=null,_=null,w.set(0,0,0),D=0,m=R,A=Rt}return}mt=mt||X,xt=xt||et,zt=zt||st,(X!==E||mt!==T)&&(i.blendEquationSeparate(K[X],K[mt]),E=X,T=mt),(et!==b||st!==S||xt!==M||zt!==_)&&(i.blendFuncSeparate(lt[et],lt[st],lt[xt],lt[zt]),b=et,S=st,M=xt,_=zt),(nt.equals(w)===!1||qt!==D)&&(i.blendColor(nt.r,nt.g,nt.b,qt),w.copy(nt),D=qt),m=R,A=!1}function bt(R,X){R.side===Qe?Nt(i.CULL_FACE):_t(i.CULL_FACE);let et=R.side===ln;X&&(et=!et),pt(et),R.blending===N0&&R.transparent===!1?rt(Xi):rt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let st=R.stencilWrite;a.setTest(st),st&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Kt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function Xt(R){R!==mc?(_t(i.CULL_FACE),R!==k&&(R===v1?i.cullFace(i.BACK):R===gc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),k=R}function Ct(R){R!==P&&(F&&i.lineWidth(R),P=R)}function Kt(R,X,et){R?(_t(i.POLYGON_OFFSET_FILL),(z!==X||G!==et)&&(z=X,G=et,o.getReversed()&&(X=-X,et=-et),i.polygonOffset(X,et))):Nt(i.POLYGON_OFFSET_FILL)}function te(R){R?_t(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function oe(R){R===void 0&&(R=i.TEXTURE0+Z-1),j!==R&&(i.activeTexture(R),j=R)}function I(R,X,et){et===void 0&&(j===null?et=i.TEXTURE0+Z-1:et=j);let st=ht[et];st===void 0&&(st={type:void 0,texture:void 0},ht[et]=st),(st.type!==R||st.texture!==X)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(R,X||Dt[R]),st.type=R,st.texture=X)}function Re(){let R=ht[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ot(){try{i.texSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Le(){try{i.texSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function L(){try{i.texStorage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function v(){try{i.texStorage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function tt(){try{i.texImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function $(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function at(R,X){d[R]!==X&&(i.pixelStorei(R,X),d[R]=X)}function ut(R){q.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),q.copy(R))}function Y(R){gt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),gt.copy(R))}function J(R,X){let et=c.get(X);et===void 0&&(et=new WeakMap,c.set(X,et));let st=et.get(R);st===void 0&&(st=i.getUniformBlockIndex(X,R.name),i.uniformBlockBinding(X,st,st),et.set(R,st))}function ct(R,X,et){let mt=c.get(X).get(R);l[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),l[mt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ht={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,E=null,b=null,S=null,T=null,M=null,_=null,w=new It(0,0,0),D=0,A=!1,N=null,k=null,P=null,z=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Nt,bindFramebuffer:ve,getBoundFramebuffer:Ut,drawBuffers:Jt,useProgram:ie,setBlending:rt,setMaterial:bt,setFlipSided:pt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:Kt,setScissorTest:te,activeTexture:oe,bindTexture:I,unbindTexture:Re,compressedTexImage2D:Qt,compressedTexImage3D:ue,texImage2D:O,texImage3D:tt,pixelStorei:at,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:L,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Le,compressedTexSubImage2D:Ft,compressedTexSubImage3D:kt,scissor:ut,viewport:Y,reset:wt}}function b4(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,v){return g?new OffscreenCanvas(L,v):S0("canvas")}function E(L,v,O){let tt=1,$=kt(L);if(($.width>O||$.height>O)&&(tt=O/Math.max($.width,$.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(tt*$.width),ut=Math.floor(tt*$.height);u===void 0&&(u=m(at,ut));let Y=v?m(at,ut):u;return Y.width=at,Y.height=ut,Y.getContext("2d").drawImage(L,0,0,at,ut),Bt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+at+"x"+ut+")."),Y}else return"data"in L&&Bt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function b(L){return L.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,v,O,tt,$,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),O===i.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),O===i.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),O===i.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let J=at?cs:ne.getTransfer($);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=J===le?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),O===i.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(L,v){let O;return L?v===null||v===Nn||v===Zi?O=i.DEPTH24_STENCIL8:v===vn?O=i.DEPTH32F_STENCIL8:v===U0&&(O=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===Zi?O=i.DEPTH_COMPONENT24:v===vn?O=i.DEPTH_COMPONENT32F:v===U0&&(O=i.DEPTH_COMPONENT16),O}function w(L,v){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==we&&L.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function D(L){let v=new WeakRef(L);n.get(L).__ref=v,p.add(v),x.register(L,v,v)}function A(L){let v=n.get(L).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function N(L){P(L.target)}function k(L){z(L.target)}function P(L){L.removeEventListener("dispose",N),A(L),Z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function z(L){L.removeEventListener("dispose",k),A(L),Q(L)}function G(){for(let L of p){let v=L.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):P(v))}p.clear(),d.clear()}function Z(L){let v=n.get(L);if(v.__webglInit===void 0)return;let O=L.source,tt=f.get(O);if(tt){let $=tt[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&F(L),Object.keys(tt).length===0&&f.delete(O)}n.remove(L)}function F(L){let v=n.get(L);i.deleteTexture(v.__webglTexture);let O=L.source,tt=f.get(O);delete tt[v.__cacheKey],o.memory.textures--}function Q(L){let v=n.get(L);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=L.depthTexture;if(O&&O.renderTarget===L&&P(O),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let at=0;at<v.__webglFramebuffer[$].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[$][at]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=L.textures;for(let $=0,at=tt.length;$<at;$++){let ut=n.get(tt[$]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[$])}n.remove(L)}let W=0;function j(){W=0}function ht(){return W}function St(L){W=L}function Vt(){let L=W;return L>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function q(L){let v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.mipmapsAutoUpdate),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function gt(L,v){let O=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){let tt=L.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,L,v);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function Et(L,v){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){rt(O,L,v);return}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Dt(L,v){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){rt(O,L,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function _t(L,v){let O=n.get(L);if(L.version>0&&O.__version!==L.version){bt(O,L,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Nt={[y0]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},ve={[we]:i.NEAREST,[Mo]:i.NEAREST_MIPMAP_NEAREST,[D1]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Gc]:i.NEVER,[G1]:i.ALWAYS,[Vc]:i.LESS,[H1]:i.LEQUAL,[Wc]:i.EQUAL,[k1]:i.GEQUAL,[Xc]:i.GREATER,[qc]:i.NOTEQUAL};function Jt(L,v){let O=v.magFilter,tt=v.minFilter;if(v.type===vn&&v.format!==Vn&&v.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((O!==we||tt!==we&&tt!==Mo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=we,tt=tt!==we&&tt!==rn&&v.mipmaps.length>0?Mo:we),i.texParameteri(L,i.TEXTURE_WRAP_S,Nt[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Nt[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Nt[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ve[O]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ve[tt]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==D1&&v.minFilter!==Yi||v.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(L,v){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",N),D(v));let tt=v.source,$=f.get(tt);$===void 0&&($={},f.set(tt,$));let at=q(v);if(at!==L.__cacheKey){$[at]===void 0&&($[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[at].usedTimes++;let ut=$[L.__cacheKey];ut!==void 0&&($[L.__cacheKey].usedTimes--,ut.usedTimes===0&&F(v)),L.__cacheKey=at,L.__webglTexture=$[at].texture}return O}function K(L,v,O){return Math.floor(Math.floor(L/O)/v)}function lt(L,v,O,tt){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,tt,v.data);else{at.sort((wt,R)=>wt.start-R.start);let ut=0;for(let wt=1;wt<at.length;wt++){let R=at[ut],X=at[wt],et=R.start+R.count,st=K(X.start,v.width,4),mt=K(R.start,v.width,4);X.start<=et+1&&st===mt&&K(X.start+X.count-1,v.width,4)===st?R.count=Math.max(R.count,X.start+X.count-R.start):(++ut,at[ut]=X)}at.length=ut+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let wt=0,R=at.length;wt<R;wt++){let X=at[wt],et=Math.floor(X.start/4),st=Math.ceil(X.count/4),mt=et%v.width,xt=Math.floor(et/v.width),zt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,zt,nt,O,tt,v.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(L,v,O){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let $=ie(L,v),at=v.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+O);let ut=n.get(at);if(at.version!==ut.__version||$===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=ne.getPrimaries(ne.workingColorSpace),qt=v.colorSpace===di?null:ne.getPrimaries(v.colorSpace),Rt=v.colorSpace===di||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=E(v.image,!1,s.maxTextureSize);J=Ft(v,J);let ct=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),R=M(v.internalFormat,ct,wt,v.normalized,v.colorSpace,v.isVideoTexture);Jt(tt,v);let X,et=v.mipmaps,st=v.isVideoTexture!==!0,mt=ut.__version===void 0||$===!0,xt=at.dataReady,zt=w(v,J);if(v.isDepthTexture)R=_(v.format===Jn,v.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,R,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,wt,null));else if(v.isDataTexture)if(et.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)X=et[nt],st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,ct,wt,X.data):e.texImage2D(i.TEXTURE_2D,nt,R,X.width,X.height,0,ct,wt,X.data);v.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,J.width,J.height),xt&&lt(v,J,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,wt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,R,et[0].width,et[0].height,J.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(X=et[nt],v.format!==Fn)if(ct!==null)if(st){if(xt)if(v.layerUpdates.size>0){let Rt=K1(X.width,X.height,v.format,v.type);for(let vt of v.layerUpdates){let Yt=X.data.subarray(vt*Rt/X.data.BYTES_PER_ELEMENT,(vt+1)*Rt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,vt,X.width,X.height,1,ct,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,J.depth,ct,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,R,X.width,X.height,J.depth,0,X.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,J.depth,ct,wt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,R,X.width,X.height,J.depth,0,ct,wt,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)X=et[nt],v.format!==Fn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,ct,X.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,R,X.width,X.height,0,X.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,X.width,X.height,ct,wt,X.data):e.texImage2D(i.TEXTURE_2D,nt,R,X.width,X.height,0,ct,wt,X.data)}else if(v.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,R,J.width,J.height,J.depth),xt)if(v.layerUpdates.size>0){let nt=K1(J.width,J.height,v.format,v.type);for(let qt of v.layerUpdates){let Rt=J.data.subarray(qt*nt/J.data.BYTES_PER_ELEMENT,(qt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,J.width,J.height,1,ct,wt,Rt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,ct,wt,J.data);else if(v.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,zt,R,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)):e.texImage3D(i.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,ct,wt,J.data);else if(v.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,zt,R,J.width,J.height);else{let nt=J.width,qt=J.height;for(let Rt=0;Rt<zt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,R,nt,qt,0,ct,wt,null),nt>>=1,qt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),d.add(v),nt.onpaint=Yt=>{let Ce=Yt.changedElements;for(let Tn of d)Ce.includes(Tn.image)&&(Tn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(J)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Rt=Math.ceil(qt.width),vt=Math.ceil(qt.height);if(Rt===0||vt===0)return;(mt||L.__width!==Rt||L.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Rt,L.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&mt){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,zt,R,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)X=et[nt],st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,wt,X):e.texImage2D(i.TEXTURE_2D,nt,R,ct,wt,X);v.generateMipmaps=!1}else if(st){if(mt){let nt=kt(J);e.texStorage2D(i.TEXTURE_2D,zt,R,nt.width,nt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,J)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,wt,J);b(v)&&v.mipmapsAutoUpdate===!0&&S(tt),ut.__version=at.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function bt(L,v,O){if(v.image.length!==6)return;let tt=ie(L,v),$=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+O);let at=n.get($);if($.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let ut=ne.getPrimaries(ne.workingColorSpace),Y=v.colorSpace===di?null:ne.getPrimaries(v.colorSpace),J=v.colorSpace===di||ut===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,wt=v.image[0]&&v.image[0].isDataTexture,R=[];for(let vt=0;vt<6;vt++)!ct&&!wt?R[vt]=E(v.image[vt],!0,s.maxCubemapSize):R[vt]=wt?v.image[vt].image:v.image[vt],R[vt]=Ft(v,R[vt]);let X=R[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),mt=M(v.internalFormat,et,st,v.normalized,v.colorSpace),xt=v.isVideoTexture!==!0,zt=at.__version===void 0||tt===!0,nt=$.dataReady,qt=w(v,X);Jt(i.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(mt=_(v.format===Jn,v.type),zt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,X.width,X.height,0,et,st,null)}else if(ct){xt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,X.width,X.height);for(let vt=0;vt<6;vt++){Rt=R[vt].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){let Ce=Rt[Yt];v.format!==Fn?et!==null?xt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,et,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,mt,Ce.width,Ce.height,0,Ce.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,et,st,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,mt,Ce.width,Ce.height,0,et,st,Ce.data)}}}else{if(Rt=v.mipmaps,xt&&zt){Rt.length>0&&qt++;let vt=kt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,R[vt].width,R[vt].height,et,st,R[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,R[vt].width,R[vt].height,0,et,st,R[vt].data);for(let Yt=0;Yt<Rt.length;Yt++){let Tn=Rt[Yt].image[vt].image;xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,Tn.width,Tn.height,et,st,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,mt,Tn.width,Tn.height,0,et,st,Tn.data)}}else{xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,st,R[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,et,st,R[vt]);for(let Yt=0;Yt<Rt.length;Yt++){let Ce=Rt[Yt];xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,et,st,Ce.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,mt,et,st,Ce.image[vt])}}}b(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),at.__version=$.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function pt(L,v,O,tt,$,at){let ut=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),J=M(O.internalFormat,ut,Y,O.normalized,O.colorSpace),ct=n.get(v),wt=n.get(O);if(wt.__renderTarget=v,!ct.__hasExternalTextures){let R=Math.max(1,v.width>>at),X=Math.max(1,v.height>>at);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,at,J,R,X,v.depth,0,ut,Y,null):e.texImage2D($,at,J,R,X,0,ut,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,$,wt.__webglTexture,0,ue(v)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,$,wt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){let tt=v.depthTexture,$=tt&&tt.isDepthTexture?tt.type:null,at=_(v.stencilBuffer,$),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(v),at,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,L)}else{let tt=v.textures;for(let $=0;$<tt.length;$++){let at=tt[$],ut=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),J=M(at.internalFormat,ut,Y,at.normalized,at.colorSpace);ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(L,v,O){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(v.depthTexture);$.__renderTarget=v;let at=tt?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),tt?_t(v.depthTexture,0):gt(v.depthTexture,0);let ut=$.__webglTexture,Y=ue(v),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=v.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Vn)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else if(v.depthTexture.format===Jn)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(L){let v=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",$)};tt.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=tt}if(L.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)Ct(v.__webglFramebuffer[tt],L,tt);else L.texture.mipmaps.length>0?Ct(v.__webglFramebuffer[0],L,0):Ct(v.__webglFramebuffer,L,0);else if(O){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),Xt(v.__webglDepthbuffer[tt],L,!1);else{let $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,at)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Xt(v.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(L,v,O){let tt=n.get(L);v!==void 0&&pt(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Kt(L)}function oe(L){let v=L.texture,O=n.get(L),tt=n.get(v);L.addEventListener("dispose",k),D(L);let $=L.textures,at=L.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,o.memory.textures++),at){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[Y][J]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Y=0,J=$.length;Y<J;Y++){let ct=n.get($[Y]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ot(L)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let J=$[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let ct=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),R=M(J.internalFormat,ct,wt,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),X=ue(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,R,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(O.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(O.__webglFramebuffer[Y][J],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else pt(O.__webglFramebuffer[Y],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Y=0,J=$.length;Y<J;Y++){let ct=$[Y],wt=n.get(ct),R=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(R=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,wt.__webglTexture),Jt(R,ct),pt(O.__webglFramebuffer,L,ct,i.COLOR_ATTACHMENT0+Y,R,0),b(ct)&&S(R)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),Jt(Y,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(O.__webglFramebuffer[J],L,v,i.COLOR_ATTACHMENT0,Y,J);else pt(O.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,Y,0);b(v)?S(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Kt(L)}function I(L){let v=L.textures;for(let O=0,tt=v.length;O<tt;O++){let $=v[O];if(b($)&&$.mipmapsAutoUpdate===!0){let at=T(L),ut=n.get($).__webglTexture;e.bindTexture(at,ut),S(at),e.unbindTexture()}}}let Re=[];function Qt(L){if(L.samples>0){if(ot(L)===!1){let v=L.textures,O=L.width,tt=L.height,$=i.COLOR_BUFFER_BIT,at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(L),Y=v.length>1;if(Y)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,$,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+ct),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Re.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ue(L){return Math.min(s.maxSamples,L.samples)}function ot(L){let v=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Le(L){let v=o.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function Ft(L,v){let O=L.colorSpace,tt=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==ls&&O!==di&&(ne.getTransfer(O)===le?(tt!==Fn||$!==dn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",O)),v}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=_t,this.rebindTextures=te,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=G}function E4(i,t){function e(n,s=di){let r,o=ne.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===F1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===O1)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===N1)return i.BYTE;if(n===U1)return i.SHORT;if(n===U0)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===B1)return i.ALPHA;if(n===z1)return i.RGB;if(n===Fn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===ks||n===Gs||n===Vs||n===Ws)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Xs||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===No)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Ho||n===ko||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===ta||n===ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===na||n===ia||n===qs||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ms(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Yn({vertexShader:w4,fragmentShader:L4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends Wn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new al,m={},E=e.getContextAttributes(),b=null,S=null,T=[],M=[],_=new it,w=null,D=null,A=new sn;A.viewport=new me;let N=new sn;N.viewport=new me;let k=[A,N],P=new vo,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let gt=T[q];return gt===void 0&&(gt=new T0,T[q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(q){let gt=T[q];return gt===void 0&&(gt=new T0,T[q]=gt),gt.getGripSpace()},this.getHand=function(q){let gt=T[q];return gt===void 0&&(gt=new T0,T[q]=gt),gt.getHandSpace()};function Z(q){let gt=M.indexOf(q.inputSource);if(gt===-1)return;let Et=T[gt];Et!==void 0&&(Et.update(q.inputSource,q.frame,c||o),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<T.length;q++){let gt=M[q];gt!==null&&(M[q]=null,T[q].disconnect(gt))}z=null,G=null,g.reset();for(let q in m)delete m[q];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,_t=null;E.depth&&(_t=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=E.stencil?Jn:Vn,Dt=E.stencil?Zi:Nn);let Nt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new gn(u.textureWidth,u.textureHeight,{format:Fn,type:dn,depthTexture:new ci(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new gn(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(q){for(let gt=0;gt<q.removed.length;gt++){let Et=q.removed[gt],Dt=M.indexOf(Et);Dt>=0&&(M[Dt]=null,T[Dt].disconnect(Et))}for(let gt=0;gt<q.added.length;gt++){let Et=q.added[gt],Dt=M.indexOf(Et);if(Dt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=M.length){M.push(Et),Dt=Nt;break}else if(M[Nt]===null){M[Nt]=Et,Dt=Nt;break}if(Dt===-1)break}let _t=T[Dt];_t&&_t.connect(Et)}}function W(q,gt){gt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(gt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let gt=q.near,Et=q.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),P.near=N.near=A.near=gt,P.far=N.far=A.far=Et,(z!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,G=P.far),P.layers.mask=q.layers.mask|6,A.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Dt=q.parent,_t=P.cameras;W(P,Dt);for(let Nt=0;Nt<_t.length;Nt++)W(_t[Nt],Dt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),j(q,P,Dt)};function j(q,gt,Et){Et===null?q.matrix.copy(gt.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(gt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(gt.projectionMatrix),q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=E0*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let ht=null;function St(q,gt){if(h=gt.getViewerPose(c||o),p=gt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Dt=!1;Et.length!==P.cameras.length&&(P.cameras.length=0,Dt=!0);for(let Ut=0;Ut<Et.length;Ut++){let Jt=Et[Ut],ie=null;if(f!==null)ie=f.getViewport(Jt);else{let lt=d.getViewSubImage(u,Jt);ie=lt.viewport,Ut===0&&(t.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(S))}let K=k[Ut];K===void 0&&(K=new sn,K.layers.enable(Ut),K.viewport=new me,k[Ut]=K),K.matrix.fromArray(Jt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Jt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ie.x,ie.y,ie.width,ie.height),Ut===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Dt===!0&&P.cameras.push(K)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ut=d.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<Et.length;Ut++){let Jt=Et[Ut].camera;if(Jt){let ie=m[Jt];ie||(ie=new Ms,m[Jt]=ie);let K=d.getCameraImage(Jt);ie.sourceTexture=K}}}}for(let Et=0;Et<T.length;Et++){let Dt=M[Et],_t=T[Et];Dt!==null&&_t!==void 0&&_t.update(Dt,gt,c||o)}ht&&ht(q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Vt=new Rh;Vt.setAnimationLoop(St),this.setAnimationLoop=function(q){ht=q},this.dispose=function(){}}},T4=new ce,zh=new Gt;zh.set(-1,0,0,0,1,0,0,0,1);function A4(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Z1(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),b=E.envMap,S=E.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(T4.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R4(i,t,e,n){let s={},r={};function o(E,b){let S=b.program;n.uniformBlockBinding(E,S,s[E.id])}function a(E,b){let S=s[E.id];S===void 0&&(p(E),S=l(E),s[E.id]=S,E.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(E,T);let M=t.render.frame;r[E.id]!==M&&(c(E),r[E.id]=M)}function l(E){let b=i.createBuffer(),S=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(E){let b=s[E.id],S=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,_=S.length;M<_;M++){let w=S[M];if(Array.isArray(w))for(let D=0,A=w.length;D<A;D++)h(w[D],M,D,T);else h(w,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,b,S,T){if(u(E,b,S,T)===!0){let M=E.__offset,_=E.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){let A=_[D],N=x(A,!0);d(A,E.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,E.__data)}}function d(E,b,S){typeof E=="number"||typeof E=="boolean"?b[S]=E:E.isMatrix3?(b[S]=E.elements[0],b[S+1]=E.elements[1],b[S+2]=E.elements[2],b[S+3]=0,b[S+4]=E.elements[3],b[S+5]=E.elements[4],b[S+6]=E.elements[5],b[S+7]=0,b[S+8]=E.elements[6],b[S+9]=E.elements[7],b[S+10]=E.elements[8],b[S+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-S),S):E.toArray(b,S)}function u(E,b,S,T){let M=E.value,_=b+"_"+S;if(Array.isArray(M)){T[_]===void 0&&(T[_]=[]);let w=T[_],D=!1;for(let A=0;A<M.length;A++)f(M[A],w,A)===!0&&(D=!0);return D}return f(M,T,_)}function f(E,b,S){if(b[S]===void 0)return typeof E=="number"||typeof E=="boolean"?b[S]=E:ArrayBuffer.isView(E)?b[S]=E.slice():b[S]=E.clone(),!0;{let T=b[S];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function p(E){let b=E.uniforms,S=0,T=16;for(let _=0,w=b.length;_<w;_++){let D=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,N=D.length;A<N;A++){let k=D[A],P=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(b[_])||Array.isArray(k.value),G=S;for(let F=0,Q=P.length;F<Q;F++){let W=P[F],j=x(W,z),ht=S%T,St=ht%j.boundary,Vt=ht+St;S+=St,Vt!==0&&T-Vt<j.storage&&(S+=T-Vt),F===0&&(G=S),S+=j.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((S-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let M=S%T;return M>0&&(S+=T-M),E.__size=S,E.__cache={},this}function x(E,b){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(E){let b=E.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:m}}var C4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function I4(){return $n===null&&($n=new gs(C4,16,16,Ri,Un),$n.name="DFG_LUT",$n.minFilter=rn,$n.magFilter=rn,$n.wrapS=Hn,$n.wrapT=Hn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var ua=class{constructor(t={}){let{canvas:e=Zc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([Ao,To,Lo]),m=new Set([dn,Nn,U0,Zi,bo,Eo]),E=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,_=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,k=null,P=null,z=null,G=null;this._outputColorSpace=Pe;let Z=0,F=0,Q=null,W=-1,j=null,ht=new me,St=new me,Vt=null,q=new It(0),gt=0,Et=e.width,Dt=e.height,_t=1,Nt=null,ve=null,Ut=new me(0,0,Et,Dt),Jt=new me(0,0,Et,Dt),ie=!1,K=new bi,lt=new Qr,rt=!1,bt=!1,pt=new ce,Xt=new U,Ct=new me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function oe(){return Q===null?_t:1}let I=n;function Re(y,C){return e.getContext(y,C)}let Qt,ue,ot,Le,Ft,kt,L,v,O,tt,$,at,ut,Y,J,ct,wt,R,X,et,st,mt,xt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),I===null){let C="webgl2";if(I=Re(C,y),I===null)throw Re(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(y){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot("WebGLRenderer: "+y.message),y}function zt(){Qt=new G3(I),Qt.init(),st=new E4(I,Qt),ue=new I3(I,Qt,t,st),ot=new S4(I,Qt),ue.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),P=I.createFramebuffer(),z=I.createFramebuffer(),G=I.createFramebuffer(),Le=new X3(I),Ft=new l4,kt=new b4(I,Qt,ot,Ft,ue,st,Le),L=new k3(A),v=new V2(I),mt=new R3(I,v),O=new V3(I,v,Le,mt),tt=new Y3(I,O,v,mt,Le),R=new q3(I,ue,kt),J=new P3(Ft),$=new a4(A,L,Qt,ue,mt,J),at=new A4(A,Ft),ut=new h4,Y=new g4(Qt),wt=new A3(A,L,ot,tt,p,l),ct=new M4(A,tt,ue),xt=new R4(I,Le,ue,ot),X=new C3(I,Qt,Le),et=new W3(I,Qt,Le),Le.programs=$.programs,A.capabilities=ue,A.extensions=Qt,A.properties=Ft,A.renderLists=ut,A.shadowMap=ct,A.state=ot,A.info=Le}x!==dn&&(D=new J3(x,e.width,e.height,a,s,r));let nt=new ll(A,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=Qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(y){y===void 0||y===_t||(_t=y,this.setSize(Et,Dt,!1))},this.getSize=function(y){return y.set(Et,Dt)},this.setSize=function(y,C,V=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=y,Dt=C,e.width=Math.floor(y*_t),e.height=Math.floor(C*_t),V===!0&&(e.style.width=y+"px",e.style.height=C+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,C)},this.getDrawingBufferSize=function(y){return y.set(Et*_t,Dt*_t).floor()},this.setDrawingBufferSize=function(y,C,V){Et=y,Dt=C,_t=V,e.width=Math.floor(y*V),e.height=Math.floor(C*V),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,C)},this.setEffects=function(y){if(x===dn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let C=0;C<y.length;C++)if(y[C].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ht)},this.getViewport=function(y){return y.copy(Ut)},this.setViewport=function(y,C,V,B){y.isVector4?Ut.set(y.x,y.y,y.z,y.w):Ut.set(y,C,V,B),ot.viewport(ht.copy(Ut).multiplyScalar(oe()).round())},this.getScissor=function(y){return y.copy(Jt)},this.setScissor=function(y,C,V,B){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,C,V,B),ot.scissor(St.copy(Jt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(y){ot.setScissorTest(ie=y)},this.setOpaqueSort=function(y){Nt=y},this.setTransparentSort=function(y){ve=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,C=!0,V=!0){let B=0;if(y){let H=!1;if(Q!==null){let dt=Q.texture.format;H=g.has(dt)}if(H){let dt=Q.texture.type,Lt=m.has(dt),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),Pt=ft.r,Ht=ft.g,ee=ft.b;Lt?(E[0]=Pt,E[1]=Ht,E[2]=ee,E[3]=Mt,I.clearBufferuiv(I.COLOR,0,E)):(b[0]=Pt,b[1]=Ht,b[2]=ee,b[3]=Mt,I.clearBufferiv(I.COLOR,0,b))}else B|=I.COLOR_BUFFER_BIT}C&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),D!==null&&D.dispose(),wt.dispose(),ut.dispose(),Y.dispose(),kt.dispose(),Ft.dispose(),L.dispose(),tt.dispose(),O.dispose(),mt.dispose(),xt.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ml),nt.removeEventListener("sessionend",Sl),Ui.stop()};function qt(y){y.preventDefault(),W1("WebGLRenderer: Context Lost."),N=!0}function Rt(){W1("WebGLRenderer: Context Restored."),N=!1;let y=Le.autoReset,C=ct.enabled,V=ct.autoUpdate,B=ct.needsUpdate,H=ct.type;zt(),Le.autoReset=y,ct.enabled=C,ct.autoUpdate=V,ct.needsUpdate=B,ct.type=H}function vt(y){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Yt(y){let C=y.target;C.removeEventListener("dispose",Yt),Ce(C)}function Ce(y){Tn(y),Ft.remove(y)}function Tn(y){let C=Ft.get(y).programs;C!==void 0&&(C.forEach(function(V){$.releaseProgram(V)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,C,V,B,H,dt){C===null&&(C=Kt);let Lt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=mu(y,C,V,B,H);ot.setMaterial(B,Lt);let Mt=V.index,Pt=1;if(B.wireframe===!0){if(Mt=O.getWireframeAttribute(V),Mt===void 0)return;Pt=2}let Ht=V.drawRange,ee=V.attributes.position,At=Ht.start*Pt,jt=(Ht.start+Ht.count)*Pt;dt!==null&&(At=Math.max(At,dt.start*Pt),jt=Math.min(jt,(dt.start+dt.count)*Pt)),Mt!==null?(At=Math.max(At,0),jt=Math.min(jt,Mt.count)):ee!=null&&(At=Math.max(At,0),jt=Math.min(jt,ee.count));let Te=jt-At;if(Te<0||Te===1/0)return;mt.setup(H,B,ft,V,Mt);let pe,de=X;if(Mt!==null&&(pe=v.get(Mt),de=et,de.setIndex(pe)),H.isMesh)B.wireframe===!0?(ot.setLineWidth(B.wireframeLinewidth*oe()),de.setMode(I.LINES)):de.setMode(I.TRIANGLES);else if(H.isLine){let Ye=B.linewidth;Ye===void 0&&(Ye=1),ot.setLineWidth(Ye*oe()),H.isLineSegments?de.setMode(I.LINES):H.isLineLoop?de.setMode(I.LINE_LOOP):de.setMode(I.LINE_STRIP)}else H.isPoints?de.setMode(I.POINTS):H.isSprite&&de.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ye=H._multiDrawStarts,Tt=H._multiDrawCounts,nn=H._multiDrawCount,ae=Mt?v.get(Mt).bytesPerElement:1,Fi=Ft.get(B).currentProgram.getUniforms();for(let Ze=0;Ze<nn;Ze++)Fi.setValue(I,"_gl_DrawID",Ze),de.render(Ye[Ze]/ae,Tt[Ze])}else if(H.isInstancedMesh)de.renderInstances(At,Te,H.count);else if(V.isInstancedBufferGeometry){let Ye=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,Ye);de.renderInstances(At,Te,Tt)}else de.render(At,Te)};function yl(y,C,V,B){k!==null&&y.isNodeMaterial&&k.setObject(B,y),rt===!0&&J.setState(y,V,!1),y.transparent===!0&&y.side===Qe&&y.forceSinglePass===!1?(y.side=ln,y.needsUpdate=!0,J0(y,C,B),y.side=Ti,y.needsUpdate=!0,J0(y,C,B),y.side=Qe):J0(y,C,B)}this.compile=function(y,C,V=null){V===null&&(V=y),k!==null&&k.renderStart(y,C,V),M=Y.get(V),M.init(C),w.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(C.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),y!==V&&y.traverseVisible(function(H){H.isLight&&H.layers.test(C.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),rt===!0&&J.setGlobalState(this.clippingPlanes,C),k!==null&&ct.render(M.state.shadowsArray,V,C);let B=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Lt=0;Lt<dt.length;Lt++){let ft=dt[Lt];yl(ft,V,C,H),B.add(ft)}else yl(dt,V,C,H),B.add(dt)}),M=w.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(y,C,V=null){let B=this.compile(y,C,V);return new Promise(H=>{function dt(){if(B.forEach(function(Lt){let Mt=Ft.get(Lt).currentProgram;(Mt===void 0||Mt.isReady())&&B.delete(Lt)}),B.size===0){H(y);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Na=null;function fu(y){Na&&Na(y)}function Ml(){Ui.stop()}function Sl(){Ui.start()}let Ui=new Rh;Ui.setAnimationLoop(fu),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(y){Na=y,nt.setAnimationLoop(y),y===null?Ui.stop():Ui.start()},nt.addEventListener("sessionstart",Ml),nt.addEventListener("sessionend",Sl),this.render=function(y,C){if(C!==void 0&&C.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(y,C);let V=nt.enabled===!0&&nt.isPresenting===!0,B=D!==null&&(Q===null||V)&&D.begin(A,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(C),C=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,C,Q),M=Y.get(y,w.length),M.init(C),M.state.textureUnits=kt.getTextureUnits(),w.push(M),pt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?lt.setFromArrayCamera(C):K.setFromProjectionMatrix(pt,Sn,C.reversedDepth),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),T=ut.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&Ua(Lt,C,-1/0,A.sortObjects)}Ua(y,C,0,A.sortObjects),T.finish(),k!==null&&k.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(Nt,ve),te=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,te&&wt.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let H=M.state.shadowsArray;if(ct.render(H,y,C),rt===!0&&J.endShadows(),(B&&D.hasRenderPass())===!1){let Lt=T.opaque,ft=T.transmissive;if(M.setupLights(),C.isArrayCamera){let Mt=C.cameras;if(ft.length>0)for(let Pt=0,Ht=Mt.length;Pt<Ht;Pt++){let ee=Mt[Pt];El(Lt,ft,y,ee)}te&&wt.render(y);for(let Pt=0,Ht=Mt.length;Pt<Ht;Pt++){let ee=Mt[Pt];bl(T,y,ee,ee.viewport)}}else ft.length>0&&El(Lt,ft,y,C),te&&wt.render(y),bl(T,y,C)}Q!==null&&F===0&&(kt.updateMultisampleRenderTarget(Q),kt.updateRenderTargetMipmap(Q)),B&&D.end(A),y.isScene===!0&&y.onAfterRender(A,y,C),mt.resetDefaultState(),W=-1,j=null,w.pop(),w.length>0?(M=w[w.length-1],kt.setTextureUnits(M.state.textureUnits),rt===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,k!==null&&k.renderEnd()};function Ua(y,C,V,B){if(y.visible===!1)return;if(y.layers.test(C.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(C);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Lt=C.isArrayCamera?lt:K;if(!y.frustumCulled||y.intersectsFrustum(Lt)){B&&Ct.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pt);let ft=tt.update(y),Mt=y.material;Mt.visible&&T.push(y,ft,Mt,V,Ct.z,null,C)}}else if(y.isMesh||y.isLine||y.isPoints){let Lt=C.isArrayCamera?lt:K;if(!y.frustumCulled||y.intersectsFrustum(Lt)){let ft=tt.update(y),Mt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ct.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ct.copy(ft.boundingSphere.center)),Ct.applyMatrix4(y.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Pt=ft.groups;for(let Ht=0,ee=Pt.length;Ht<ee;Ht++){let At=Pt[Ht],jt=Mt[At.materialIndex];jt&&jt.visible&&T.push(y,ft,jt,V,Ct.z,At,C)}}else Mt.visible&&T.push(y,ft,Mt,V,Ct.z,null,C)}}}let dt=y.children;for(let Lt=0,ft=dt.length;Lt<ft;Lt++)Ua(dt[Lt],C,V,B)}function bl(y,C,V,B){let{opaque:H,transmissive:dt,transparent:Lt}=y;M.setupLightsView(V),rt===!0&&J.setGlobalState(A.clippingPlanes,V),B&&ot.viewport(ht.copy(B)),H.length>0&&or(H,C,V),dt.length>0&&or(dt,C,V),Lt.length>0&&or(Lt,C,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function El(y,C,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let At=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new gn(1,1,{generateMipmaps:!0,type:At?Un:dn,minFilter:Yi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let dt=M.state.transmissionRenderTarget[B.id],Lt=B.viewport||ht;dt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(q),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),te&&wt.render(V);let Ht=A.toneMapping;A.toneMapping=Zn;let ee=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),rt===!0&&J.setGlobalState(A.clippingPlanes,B),or(y,V,B),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let jt=0,Te=C.length;jt<Te;jt++){let pe=C[jt],{object:de,geometry:Ye,material:Tt,group:nn}=pe;if(Tt.side===Qe&&de.layers.test(B.layers)){let ae=Tt.side;Tt.side=ln,Tt.needsUpdate=!0,wl(de,V,B,Ye,Tt,nn),Tt.side=ae,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,Pt),A.setClearColor(q,gt),ee!==void 0&&(B.viewport=ee),A.toneMapping=Ht}function or(y,C,V){let B=C.isScene===!0?C.overrideMaterial:null;for(let H=0,dt=y.length;H<dt;H++){let Lt=y[H],{object:ft,geometry:Mt,group:Pt}=Lt,Ht=Lt.material;Ht.allowOverride===!0&&B!==null&&(Ht=B),ft.layers.test(V.layers)&&wl(ft,C,V,Mt,Ht,Pt)}}function wl(y,C,V,B,H,dt){k!==null&&H.isNodeMaterial&&k.setObject(y,H),y.onBeforeRender(A,C,V,B,H,dt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(A,C,V,B,y,dt),H.transparent===!0&&H.side===Qe&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,A.renderBufferDirect(V,C,B,H,y,dt),H.side=Ti,H.needsUpdate=!0,A.renderBufferDirect(V,C,B,H,y,dt),H.side=Qe):A.renderBufferDirect(V,C,B,H,y,dt),y.onAfterRender(A,C,V,B,H,dt)}function Ll(y){let C=0;for(let V of y)V.texture!==null&&C++;return C}function J0(y,C,V){C.isScene!==!0&&(C=Kt);let B=Ft.get(y),H=M.state.lights,dt=M.state.shadowsArray,Lt=H.state.version,ft=$.getParameters(y,H.state,dt,C,V,M.state.lightProbeGridArray),Mt=$.getProgramCacheKey(ft),Pt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,B.fog=C.fog;let Ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=L.get(y.envMap||B.environment,Ht),B.envMapRotation=B.environment!==null&&y.envMap===null?C.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Yt),Pt=new Map,B.programs=Pt,B.programVariants=new Map);let ee=Pt.get(Mt);if(ee!==void 0){if(B.currentProgram===ee&&B.lightsStateVersion===Lt)return Al(y,ft),ee}else ft.uniforms=$.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,V,ft),y.onBeforeCompile(ft,A),ee=$.acquireProgram(ft,Mt),Pt.set(Mt,ee),B.uniforms=ft.uniforms;let At=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(At.clippingPlanes=J.uniform),Al(y,ft),B.needsLights=_u(y),B.lightsStateVersion=Lt,B.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Ll(M.state.lightProbeGridArray),B.currentProgram=ee,B.uniformsList=null,ee}function pu(y,C,V,B,H){let dt=Ft.get(y),Lt=dt.currentProgram.id+","+B+","+H,ft=dt.programVariants.get(Lt);return ft===void 0?(ft=J0(y,C,V),dt.programVariants.set(Lt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=H),ft}function Tl(y){if(y.uniformsList===null){let C=y.currentProgram.getUniforms();y.uniformsList=B0.seqWithValue(C.seq,y.uniforms)}return y.uniformsList}function Al(y,C){let V=Ft.get(y);V.outputColorSpace=C.outputColorSpace,V.batching=C.batching,V.batchingColor=C.batchingColor,V.instancing=C.instancing,V.instancingColor=C.instancingColor,V.instancingMorph=C.instancingMorph,V.skinning=C.skinning,V.morphTargets=C.morphTargets,V.morphNormals=C.morphNormals,V.morphColors=C.morphColors,V.morphTargetsCount=C.morphTargetsCount,V.numClippingPlanes=C.numClippingPlanes,V.numIntersection=C.numClipIntersection,V.vertexAlphas=C.vertexAlphas,V.vertexTangents=C.vertexTangents,V.toneMapping=C.toneMapping}function mu(y,C,V,B,H){C.isScene!==!0&&(C=Kt),kt.resetTextureUnits();let dt=C.fog,Lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?C.environment:null,ft=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ne.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pt=L.get(B.envMap||Lt,Mt),Ht=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ee=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,Te=!!V.morphAttributes.color,pe=Zn;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=A.toneMapping);let de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ye=de!==void 0?de.length:0,Tt=Ft.get(B),nn=M.state.lights;if(rt===!0&&(bt===!0||y!==j)){let ye=y===j&&B.id===W;J.setState(B,y,ye)}let ae=!1,Fi=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==nn.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Pt||B.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Ht||Tt.vertexTangents!==ee||Tt.morphTargets!==At||Tt.morphNormals!==jt||Tt.morphColors!==Te||Tt.morphTargetsCount!==Ye||Tt.numLightProbeGrids!==Ll(M.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==pe)&&(Fi=!0):(ae=!0,Tt.__version=B.version);let Ze=Tt.currentProgram;(ae===!0||Fi===!0)&&(Ze=Fi===!0?pu(B,C,H,ft,pe):J0(B,C,H),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ze,Tt));let ar=!1,gi=!1,Oi=!1,re=Ze.getUniforms(),Ve=Tt.uniforms;if(ot.useProgram(Ze.program)&&(ar=!0,gi=!0,Oi=!0),B.id!==W&&(W=B.id,gi=!0),ar||j!==y){ot.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),re.setValue(I,"projectionMatrix",y.projectionMatrix),re.setValue(I,"viewMatrix",y.matrixWorldInverse);let Be=re.map.cameraPosition;Be!==void 0&&Be.setValue(I,Xt.setFromMatrixPosition(y.matrixWorld)),ue.logarithmicDepthBuffer&&re.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&re.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,gi=!0,Oi=!0)}if(Tt.needsLights&&(nn.state.sunShadowMap.length>0&&re.setValue(I,"sunShadowMap",nn.state.sunShadowMap,kt),nn.state.directionalShadowMap.length>0&&re.setValue(I,"directionalShadowMap",nn.state.directionalShadowMap,kt),nn.state.spotShadowMap.length>0&&re.setValue(I,"spotShadowMap",nn.state.spotShadowMap,kt),nn.state.pointShadowMap.length>0&&re.setValue(I,"pointShadowMap",nn.state.pointShadowMap,kt)),H.isSkinnedMesh){re.setOptional(I,H,"bindMatrix"),re.setOptional(I,H,"bindMatrixInverse");let ye=H.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),re.setValue(I,"boneTexture",ye.boneTexture,kt))}H.isBatchedMesh&&(re.setOptional(I,H,"batchingTexture"),re.setValue(I,"batchingTexture",H._matricesTexture,kt),re.setOptional(I,H,"batchingIdTexture"),re.setValue(I,"batchingIdTexture",H._indirectTexture,kt),re.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&re.setValue(I,"batchingColorTexture",H._colorsTexture,kt));let An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&R.update(H,V,Ze),(gi||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,re.setValue(I,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&C.environment!==null&&(Ve.envMapIntensity.value=C.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=I4()),gi){if(re.setValue(I,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&gu(Ve,Oi),dt&&B.fog===!0&&at.refreshFogUniforms(Ve,dt),at.refreshMaterialUniforms(Ve,B,_t,Dt,M.state.transmissionRenderTarget[y.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ye=S,Be=0;for(let On of M.state.lightProbeGridArray)On.texture!==null&&(ye.textures[Be]=On.texture,ye.min[Be]=On.boundingBox.min,ye.max[Be]=On.boundingBox.max,ye.resolution[Be]=On.resolution,ye.intensity[Be]=On.intensity,Be++);for(let On in ye)ye[On].length=Be;Ve.probesSH.value=ye.textures,Ve.probesMin.value=ye.min,Ve.probesMax.value=ye.max,Ve.probesResolution.value=ye.resolution,Ve.probesIntensity.value=ye.intensity}B0.upload(I,Tl(Tt),Ve,kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(B0.upload(I,Tl(Tt),Ve,kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&re.setValue(I,"center",H.center),re.setValue(I,"modelViewMatrix",H.modelViewMatrix),re.setValue(I,"normalMatrix",H.normalMatrix),re.setValue(I,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let ye=B.uniformsGroups;for(let Be=0,On=ye.length;Be<On;Be++){let Cl=ye[Be];xt.update(Cl,Ze),xt.bind(Cl,Ze)}}return Ze}function gu(y,C){y.ambientLightColor.needsUpdate=C,y.sunLights.needsUpdate=C,y.sunLightShadows.needsUpdate=C,y.directionalLights.needsUpdate=C,y.directionalLightShadows.needsUpdate=C,y.pointLights.needsUpdate=C,y.pointLightShadows.needsUpdate=C,y.spotLights.needsUpdate=C,y.spotLightShadows.needsUpdate=C,y.rectAreaLights.needsUpdate=C,y.hemisphereLights.needsUpdate=C}function _u(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,C,V){let B=Ft.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ft.get(y.texture).__webglTexture=C,Ft.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,C){let V=Ft.get(y);V.__webglFramebuffer=C,V.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(y,C=0,V=0){Q=y,Z=C,F=V;let B=null,H=!1,dt=!1;if(y){let ft=Ft.get(y);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(I.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(y.viewport),St.copy(y.scissor),Vt=y.scissorTest,ot.viewport(ht),ot.scissor(St),ot.setScissorTest(Vt),W=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(y);else if(ft.__hasExternalTextures)kt.rebindTextures(y,Ft.get(y.texture).__webglTexture,Ft.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ht=y.depthTexture;if(ft.__boundDepthTexture!==Ht){if(Ht!==null&&Ft.has(Ht)&&(y.width!==Ht.image.width||y.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(y)}}let Mt=y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Pt=Ft.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[C])?B=Pt[C][V]:B=Pt[C],H=!0):y.samples>0&&kt.useMultisampledRTT(y)===!1?B=Ft.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[V]:B=Pt,ht.copy(y.viewport),St.copy(y.scissor),Vt=y.scissorTest}else ht.copy(Ut).multiplyScalar(_t).round(),St.copy(Jt).multiplyScalar(_t).round(),Vt=ie;if(V!==0&&(B=P),ot.bindFramebuffer(I.FRAMEBUFFER,B)&&ot.drawBuffers(y,B),ot.viewport(ht),ot.scissor(St),ot.setScissorTest(Vt),H){let ft=Ft.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+C,ft.__webglTexture,V)}else if(dt){let ft=C;for(let Mt=0;Mt<y.textures.length;Mt++){let Pt=Ft.get(y.textures[Mt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,V,ft)}}else if(y!==null&&V!==0){let ft=Ft.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ft.__webglTexture,V)}W=-1};function Rl(y){let C=Ft.get(y);return(C.__readFormat!==y.format||C.__readType!==y.type)&&(C.__readFormat=y.format,C.__readType=y.type,C.__formatReadable=ue.textureFormatReadable(y.format),C.__typeReadable=ue.textureTypeReadable(y.type)),C}this.readRenderTargetPixels=function(y,C,V,B,H,dt,Lt,ft=0){if(!(y&&y.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ft.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Mt=Mt[Lt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ot.getBoundFramebuffer(I.READ_FRAMEBUFFER);ot.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);try{let Ht=y.textures[ft],ee=Ht.format,At=Ht.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ft);let jt=Rl(Ht);if(jt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=y.width-B&&V>=0&&V<=y.height-H&&I.readPixels(C,V,B,H,st.convert(ee),st.convert(At),dt)}finally{ot.bindFramebuffer(I.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,C,V,B,H,dt,Lt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ft.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Mt=Mt[Lt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(C>=0&&C<=y.width-B&&V>=0&&V<=y.height-H){let Pt=ot.getBoundFramebuffer(I.READ_FRAMEBUFFER);ot.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);let Ht=y.textures[ft],ee=Ht.format,At=Ht.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ft);let jt=Rl(Ht);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),I.readPixels(C,V,B,H,st.convert(ee),st.convert(At),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(I.READ_FRAMEBUFFER,Pt);let pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $c(I,pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Te),I.deleteSync(pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,C=null,V=0){let B=Math.pow(2,-V),H=Math.floor(y.image.width*B),dt=Math.floor(y.image.height*B),Lt=C!==null?C.x:0,ft=C!==null?C.y:0;kt.setTexture2D(y,0),ot.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Lt,ft,H,dt),ot.unbindTexture()},this.copyTextureToTexture=function(y,C,V=null,B=null,H=0,dt=0){let Lt,ft,Mt,Pt,Ht,ee,At,jt,Te,pe=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(V!==null)Lt=V.max.x-V.min.x,ft=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,Ht=V.min.y,ee=V.isBox3?V.min.z:0;else{let re=Math.pow(2,-H);Lt=Math.floor(y.width*re),ft=Math.floor(y.height*re),y.isDataArrayTexture?Mt=pe.depth:y.isData3DTexture?Mt=Math.floor(pe.depth*re):Mt=1,Pt=0,Ht=0,ee=0}B!==null?(At=B.x,jt=B.y,Te=B.z):(At=0,jt=0,Te=0);let de=st.convert(C.format),Ye=st.convert(C.type),Tt;C.isData3DTexture?(kt.setTexture3D(C,0),Tt=I.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(kt.setTexture2DArray(C,0),Tt=I.TEXTURE_2D_ARRAY):(kt.setTexture2D(C,0),Tt=I.TEXTURE_2D),ot.activeTexture(I.TEXTURE0),ot.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,C.flipY),ot.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ot.pixelStorei(I.UNPACK_ALIGNMENT,C.unpackAlignment);let nn=ot.getParameter(I.UNPACK_ROW_LENGTH),ae=ot.getParameter(I.UNPACK_IMAGE_HEIGHT),Fi=ot.getParameter(I.UNPACK_SKIP_PIXELS),Ze=ot.getParameter(I.UNPACK_SKIP_ROWS),ar=ot.getParameter(I.UNPACK_SKIP_IMAGES);ot.pixelStorei(I.UNPACK_ROW_LENGTH,pe.width),ot.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe.height),ot.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),ot.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),ot.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let gi=y.isDataArrayTexture||y.isData3DTexture,Oi=C.isDataArrayTexture||C.isData3DTexture;if(y.isDepthTexture){let re=Ft.get(y),Ve=Ft.get(C),An=Ft.get(re.__renderTarget),ye=Ft.get(Ve.__renderTarget);ot.bindFramebuffer(I.READ_FRAMEBUFFER,An.__webglFramebuffer),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Be=0;Be<Mt;Be++)gi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.get(y).__webglTexture,H,ee+Be),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,dt,Te+Be)),I.blitFramebuffer(Pt,Ht,Pt+Lt,Ht+ft,At,jt,At+Lt,jt+ft,I.DEPTH_BUFFER_BIT,I.NEAREST);ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ft.has(y)){let re=Ft.get(y),Ve=Ft.get(C);ot.bindFramebuffer(I.READ_FRAMEBUFFER,z),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let An=0;An<Mt;An++)gi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,re.__webglTexture,H,ee+An):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,re.__webglTexture,H),Oi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Te+An):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,dt),H!==0?I.blitFramebuffer(Pt,Ht,Pt+Lt,Ht+ft,At,jt,At+Lt,jt+ft,I.COLOR_BUFFER_BIT,I.NEAREST):Oi?I.copyTexSubImage3D(Tt,dt,At,jt,Te+An,Pt,Ht,Lt,ft):I.copyTexSubImage2D(Tt,dt,At,jt,Pt,Ht,Lt,ft);ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Oi?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Tt,dt,At,jt,Te,Lt,ft,Mt,de,Ye,pe.data):C.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,dt,At,jt,Te,pe.width,pe.height,Mt,de,pe.data):I.texSubImage3D(Tt,dt,At,jt,Te,Lt,ft,Mt,de,Ye,pe):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,dt,At,jt,Lt,ft,de,Ye,pe.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,dt,At,jt,pe.width,pe.height,de,pe.data):I.texSubImage2D(I.TEXTURE_2D,dt,At,jt,Lt,ft,de,Ye,pe);ot.pixelStorei(I.UNPACK_ROW_LENGTH,nn),ot.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(I.UNPACK_SKIP_PIXELS,Fi),ot.pixelStorei(I.UNPACK_SKIP_ROWS,Ze),ot.pixelStorei(I.UNPACK_SKIP_IMAGES,ar),dt===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&I.generateMipmap(Tt),ot.unbindTexture()},this.initRenderTarget=function(y){Ft.get(y).__webglFramebuffer===void 0&&kt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?kt.setTextureCube(y,0):y.isData3DTexture?kt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?kt.setTexture2DArray(y,0):kt.setTexture2D(y,0),ot.unbindTexture()},this.resetState=function(){Z=0,F=0,Q=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Hh="1.3.32";function Xh(i,t,e){return Math.max(i,Math.min(t,e))}function P4(i,t,e){return(1-e)*i+e*t}function D4(i,t,e,n){return P4(i,t,1-Math.exp(-e*n))}function kh(i,t){return(i%t+t)%t}var N4=.05,U4=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Xh(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=D4(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<N4&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function F4(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var O4=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=F4(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},qh=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},Gh=40,B4=.875,z4=new Set(["button","checkbox","image","reset","submit"]);function H4(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&z4.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function k4({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*B4;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Gh};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Gh,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var G4=100/6,Ci={passive:!1};function Vh(i,t){return i===1?G4:i===2?t:1}var V4=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new qh;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ci),this.element.addEventListener("touchstart",this.onTouchStart,Ci),this.element.addEventListener("touchmove",this.onTouchMove,Ci),this.element.addEventListener("touchend",this.onTouchEnd,Ci)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ci),this.element.removeEventListener("touchstart",this.onTouchStart,Ci),this.element.removeEventListener("touchmove",this.onTouchMove,Ci),this.element.removeEventListener("touchend",this.onTouchEnd,Ci)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=Vh(t,this.window.width),r=Vh(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Wh=i=>Math.min(1,1.001-2**(-10*i)),Qs=new WeakMap,Yh=class Zh{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new U4;emitter=new qh;dimensions;virtualScroll;static get(t){return Qs.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:u="vertical",gestureOrientation:f=u==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:x=1,autoResize:g=!0,prevent:m,virtualScroll:E,overscroll:b=!0,autoRaf:S=!1,anchors:T=!1,autoToggle:M=!1,allowNestedScroll:_=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:D=w,stopInertiaOnNavigate:A=!1,respectReducedMotion:N=!0,smoothKeyboard:k=!1}={}){window.lenisVersion=Hh,window.lenis||(window.lenis={}),window.lenis.version=Hh,u==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Wh:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:f,orientation:u,touchMultiplier:p,wheelMultiplier:x,autoResize:g,prevent:m,virtualScroll:E,overscroll:b,autoRaf:S,anchors:T,autoToggle:M,allowNestedScroll:_,naiveDimensions:D,stopInertiaOnNavigate:A,respectReducedMotion:N,smoothKeyboard:k},this.dimensions=new O4(t,e,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new V4(n,{touchMultiplier:p,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Qs.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Qs.get(this.rootElement)===this&&Qs.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(H4(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=k4(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?kh(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||h&&!d)return;let u=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),p=this.options.prevent,x=M=>typeof p=="function"&&p?.(M)||M.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),g=f.find(M=>M instanceof HTMLElement&&(x(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:s})));if(g){d&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(g)).some(M=>M instanceof HTMLElement&&x(M))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(h)return;let m=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,E=!m&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!E){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let b=s;this.options.gestureOrientation==="both"?b=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(b=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?b:s)>0||this.animatedScroll===this.limit&&(this._adopter?b:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let S=o&&this.options.syncTouch,T=o&&r.type==="touchend";T&&(b=Math.sign(b)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+b,{programmatic:!1,...S?{lerp:T?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:u}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let f=t,p=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let x=null;if(typeof f=="string"?(x=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),x||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(x=f),x){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?T.left:T.top}let g=x.getBoundingClientRect(),m=getComputedStyle(x),E=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),b=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);f=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(E)?0:E)-(Number.isNaN(S)?0:S)}}if(typeof f=="number"){if(f+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=f-this.animatedScroll;x>this.limit/2?f-=this.limit:x<-this.limit/2&&(f+=this.limit)}}else f=Xh(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=u??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=Wh:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Qs.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Zh({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,d,u,f,p,x;if(s-(r.time??0)>2e3){r.time=Date.now();let _=window.getComputedStyle(t);if(r.computedStyle=_,o=["auto","overlay","scroll"].includes(_.overflowX),a=["auto","overlay","scroll"].includes(_.overflowY),h=["auto"].includes(_.overscrollBehaviorX),d=["auto"].includes(_.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;u=t.scrollWidth,f=t.scrollHeight,p=t.clientWidth,x=t.clientHeight,l=u>p,c=f>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=u,r.scrollHeight=f,r.clientWidth=p,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,u=r.scrollWidth,f=r.scrollHeight,p=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let g=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",m,E,b,S,T,M;if(g==="horizontal")m=Math.round(t.scrollLeft),E=u-p,b=e,S=o,T=l,M=h;else if(g==="vertical")m=Math.round(t.scrollTop),E=f-x,b=n,S=a,T=c,M=d;else return!1;return!M&&(m>=E||m<=0)?!0:(b>0?m<E:m>0)&&S&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?kh(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var ke={wingRed:[{o:[[1.1686,-1.5644],[1.1659,-1.5686],[1.1645,-1.5943],[1.1603,-1.6219],[1.1451,-1.6667],[1.1454,-1.6727],[1.1493,-1.6767],[1.1525,-1.6745],[1.1594,-1.6539],[1.1773,-1.6246],[1.1819,-1.612],[1.1824,-1.5984],[1.1799,-1.5848],[1.1743,-1.5702]],h:[]},{o:[[.3335,-1.289],[.3019,-1.3225],[.2996,-1.3294],[.3018,-1.3349],[.3176,-1.3552],[.3531,-1.4165],[.3818,-1.4511],[.4092,-1.4735],[.4309,-1.486],[.4541,-1.4953],[.4693,-1.4996],[.48,-1.499],[.4807,-1.4971],[.478,-1.4935],[.4577,-1.479],[.4398,-1.4633],[.4218,-1.4418],[.4098,-1.4198],[.3791,-1.3491],[.3627,-1.3167],[.3457,-1.2922],[.3388,-1.288]],h:[]},{o:[[.6199,-1.0632],[.6192,-1.0679],[.622,-1.0783],[.6843,-1.2555],[.7174,-1.3446],[.7493,-1.4165],[.7551,-1.42],[.7626,-1.4149],[.7765,-1.389],[.7933,-1.3519],[.8057,-1.3354],[.8132,-1.33],[.8215,-1.3273],[.8301,-1.3283],[.84,-1.3333],[.8495,-1.3432],[.8769,-1.3832],[.9058,-1.417],[.9204,-1.4428],[.9506,-1.5085],[.9677,-1.5406],[1.0005,-1.593],[1.0354,-1.6422],[1.063,-1.6746],[1.081,-1.6893],[1.0894,-1.6924],[1.0985,-1.6928],[1.1072,-1.6904],[1.1168,-1.6842],[1.1232,-1.6778],[1.1256,-1.6722],[1.1245,-1.664],[1.1199,-1.6565],[1.1131,-1.6513],[1.0868,-1.6444],[1.0642,-1.6283],[1.0413,-1.599],[1.0207,-1.5635],[1.0061,-1.5304],[.994,-1.4938],[.994,-1.4774],[1.0024,-1.4569],[1.0003,-1.4465],[.8533,-1.1723],[.7649,-1.0016],[.7604,-.9988],[.7591,-1.0019],[.7657,-1.0394],[.7693,-1.0722],[.7704,-1.096],[.768,-1.1219],[.7655,-1.1331],[.7598,-1.1454],[.7523,-1.1544],[.7428,-1.161],[.7295,-1.1639],[.7158,-1.1621],[.7035,-1.1564],[.6883,-1.1459],[.6619,-1.1183],[.6255,-1.0676]],h:[]},{o:[[.4222,-.9218],[.4177,-.9271],[.4175,-.9356],[.4282,-.98],[.4345,-.9891],[.462,-1.0146],[.4953,-1.0595],[.5024,-1.0761],[.5127,-1.1232],[.5319,-1.1543],[.5366,-1.1891],[.5371,-1.2221],[.5457,-1.2602],[.5472,-1.2739],[.5469,-1.3157],[.543,-1.3525],[.5502,-1.3736],[.5538,-1.3779],[.5577,-1.3785],[.5613,-1.3706],[.5635,-1.3351],[.5596,-1.3003],[.5597,-1.2787],[.5688,-1.2286],[.5708,-1.2053],[.566,-1.1855],[.5463,-1.1447],[.5415,-1.1296],[.5397,-1.1084],[.5407,-1.06],[.5378,-1.0417],[.5345,-1.0333],[.5279,-1.0238],[.5018,-.9993],[.49,-.9847],[.4813,-.9687],[.4723,-.9431],[.4678,-.9355],[.4608,-.9302],[.446,-.9248],[.4305,-.9213]],h:[]},{o:[[.4129,-.6178],[.4008,-.6236],[.3928,-.6346],[.3887,-.6525],[.3901,-.6736],[.3972,-.6953],[.4055,-.7088],[.4165,-.7167],[.4296,-.7183],[.4417,-.7125],[.4495,-.7015],[.4529,-.6835],[.452,-.6576],[.4459,-.6405],[.4358,-.6253],[.4264,-.6192]],h:[]},{o:[[.4503,-.548],[.4486,-.552],[.4502,-.56],[.4827,-.6591],[.4872,-.6681],[.4908,-.6686],[.4963,-.6487],[.5041,-.6375],[.5154,-.6302],[.5262,-.6282],[.5388,-.632],[.5516,-.6419],[.5602,-.6527],[.5674,-.6693],[.5715,-.6896],[.571,-.7056],[.5672,-.7187],[.5582,-.7289],[.5461,-.7348],[.5351,-.7351],[.5227,-.73],[.5067,-.7155],[.5047,-.7151],[.5035,-.7181],[.511,-.7455],[.5856,-.9692],[.5918,-.9788],[.608,-.9965],[.6488,-1.0336],[.664,-1.0443],[.6742,-1.0491],[.683,-1.0511],[.6915,-1.0498],[.6983,-1.0448],[.7029,-1.0373],[.7128,-1.0023],[.7175,-.9626],[.7187,-.9339],[.7174,-.9201],[.7137,-.9094],[.5284,-.5897],[.5169,-.5792],[.4901,-.5672],[.4586,-.549]],h:[]},{o:[[.5854,-.4108],[.5816,-.4193],[.5766,-.5221],[.5773,-.5309],[.5809,-.539],[.5885,-.5477],[.655,-.6055],[.7176,-.6653],[.7745,-.7224],[.8437,-.7966],[.9083,-.875],[.9655,-.9565],[1,-1.0181],[1.0233,-1.0693],[1.0282,-1.0744],[1.0321,-1.0735],[1.0364,-1.0622],[1.0361,-1.0409],[1.0306,-1.0139],[1.0132,-.9526],[1.0105,-.9317],[1.0122,-.9155],[1.0185,-.901],[1.0275,-.8907],[1.0427,-.8805],[1.0809,-.8611],[1.0853,-.8566],[1.0871,-.8508],[1.0854,-.8424],[1.0775,-.8262],[1.0498,-.7789],[1.0221,-.7392],[.9896,-.6994],[.9535,-.6605],[.913,-.6226],[.8365,-.559],[.8045,-.5359],[.7335,-.4893],[.7284,-.4872],[.7259,-.4881],[.7528,-.5248],[.7572,-.5352],[.7592,-.5465],[.7584,-.5581],[.7547,-.5688],[.7474,-.5804],[.7375,-.5906],[.7298,-.5956],[.7189,-.5988],[.7022,-.5997],[.6882,-.5981],[.6728,-.594],[.6604,-.5885],[.6316,-.5694],[.6128,-.551],[.5987,-.53],[.5931,-.508],[.5959,-.4877],[.606,-.4699],[.6202,-.4586],[.6354,-.4539],[.665,-.4547],[.6686,-.4527],[.6606,-.4463],[.5925,-.4109]],h:[]},{o:[[.1121,-.3532],[.1181,-.3963],[.1717,-.5624],[.1856,-.6178],[.1943,-.6803],[.2051,-.803],[.2274,-.9649],[.2408,-1.0499],[.2613,-1.1588],[.2792,-1.2199],[.2893,-1.2426],[.2975,-1.2535],[.3082,-1.2623],[.3184,-1.267],[.3292,-1.2676],[.3406,-1.2611],[.3512,-1.2463],[.3623,-1.2191],[.3663,-1.2001],[.3624,-1.1949],[.3454,-1.192],[.337,-1.1886],[.3179,-1.172],[.3007,-1.1449],[.2834,-1.1008],[.268,-1.0362],[.2578,-.9499],[.2378,-.8237],[.2218,-.7398],[.2049,-.6636],[.1771,-.5529],[.1566,-.4806],[.1224,-.3774]],h:[]},{o:[[.9552,-.2084],[.9579,-.2171],[.984,-.2601],[.9958,-.287],[1.0012,-.3092],[.9994,-.3252],[.9908,-.3384],[.9833,-.3437],[.9749,-.3469],[.9462,-.3474],[.9132,-.3408],[.9092,-.3418],[.9096,-.345],[.9614,-.3866],[1.0111,-.432],[1.0723,-.4947],[1.1344,-.5666],[1.139,-.5706],[1.1428,-.5712],[1.1443,-.5675],[1.1427,-.5595],[1.1274,-.5194],[1.105,-.4724],[1.0779,-.4249],[1.0659,-.398],[1.0444,-.3213],[1.0293,-.2835],[1.0207,-.2699],[.9961,-.2434],[.9649,-.2134],[.9583,-.2086]],h:[]},{o:[[.2086,-.185],[.2076,-.1871],[.209,-.192],[.2171,-.2031],[.2778,-.2685],[.3781,-.3837],[.4647,-.4874],[.5202,-.5597],[.5271,-.5646],[.5328,-.5647],[.5511,-.5513],[.5603,-.5386],[.5605,-.5325],[.5579,-.5266],[.4697,-.4138],[.4298,-.3666],[.3736,-.3092],[.2749,-.2165],[.2494,-.2011],[.2166,-.1861]],h:[]},{o:[[.1571,-.1341],[.1593,-.1398],[.1657,-.1459],[.1987,-.1667],[.3111,-.22],[.443,-.2913],[.4699,-.3027],[.4755,-.3038],[.4786,-.3022],[.4779,-.2979],[.4088,-.2122],[.3934,-.1978],[.313,-.1734],[.1638,-.1328],[.1588,-.1326]],h:[]},{o:[[.0785,-.1258],[.0756,-.1275],[.0733,-.1325],[.077,-.147],[.2541,-.5358],[.2739,-.5838],[.2825,-.6194],[.2902,-.7214],[.296,-.7556],[.3081,-.7971],[.3633,-.9528],[.3765,-1.0011],[.3828,-1.0327],[.3871,-1.0652],[.3893,-1.1034],[.3889,-1.1399],[.3844,-1.1769],[.3855,-1.1855],[.404,-1.2089],[.4192,-1.2393],[.4292,-1.2645],[.4576,-1.3555],[.473,-1.3882],[.492,-1.412],[.5118,-1.4286],[.5363,-1.4404],[.5498,-1.4431],[.5583,-1.4428],[.5633,-1.4384],[.5627,-1.4305],[.5119,-1.305],[.4834,-1.2238],[.452,-1.1243],[.4238,-1.0162],[.4077,-.9373],[.3846,-.8099],[.3256,-.4382],[.3203,-.4281],[.2618,-.3521],[.2248,-.2965],[.194,-.2555],[.0919,-.1339],[.0837,-.1266]],h:[]},{o:[[.2492,.0151],[.2426,.0167],[.2315,.0149],[.1852,.0028],[.167,-.0056],[.1589,-.0159],[.1224,-.0815],[.1193,-.089],[.1199,-.0931],[.1259,-.0942],[.1362,-.0906],[.1502,-.0831],[.1634,-.0735],[.2068,-.0283],[.2472,.0086],[.2498,.0129]],h:[]},{o:[[.1293,-.1068],[.1305,-.1104],[.1354,-.113],[.2002,-.1332],[.3148,-.1636],[.3781,-.1822],[.4225,-.1929],[.4662,-.1997],[.5222,-.2003],[.5649,-.2035],[.6065,-.2095],[.6469,-.2183],[.6906,-.2308],[.7478,-.252],[.8414,-.2973],[.8478,-.2974],[.856,-.2942],[.8753,-.2769],[.8877,-.2576],[.894,-.2358],[.8943,-.2244],[.8896,-.2044],[.8735,-.1646],[.8515,-.1274],[.8433,-.1194],[.8264,-.1075],[.7972,-.0894],[.743,-.0606],[.6687,-.0275],[.5918,-5e-4],[.5568,.0096],[.4942,.0237],[.4365,.032],[.3979,.0333],[.2971,.0227],[.2813,.0196],[.2655,.0105],[.2329,-.0171],[.1677,-.0831],[.1545,-.0926],[.1325,-.1032]],h:[[[.2908,-.0327],[.2972,-.0234],[.3061,-.0163],[.3187,-.0113],[.3327,-.0095],[.3741,-.0099],[.423,-.0159],[.4366,-.0187],[.4645,-.0282],[.494,-.0455],[.5037,-.0556],[.5111,-.0673],[.5157,-.0801],[.5175,-.094],[.5165,-.1106],[.512,-.1259],[.5049,-.1376],[.4945,-.1471],[.4862,-.1506],[.4657,-.1543],[.3931,-.153],[.3628,-.1494],[.3433,-.1434],[.3271,-.135],[.3161,-.1264],[.3022,-.1103],[.2941,-.0965],[.2897,-.0836],[.287,-.0627],[.2874,-.046]]]},{o:[[.4963,.0362],[.5034,.0315],[.5593,.0192],[.6095,.0045],[.6922,-.0264],[.7417,-.0488],[.7821,-.0695],[.8492,-.1076],[.8378,-.098],[.8068,-.0783],[.7437,-.0415],[.6909,-.0152],[.6453,.0047],[.5799,.0301],[.5537,.0377],[.5153,.0394],[.5014,.0383]],h:[]},{o:[[.6392,.0474],[.6423,.0448],[.7411,.0372],[.8285,.0358],[.8503,.0379],[.8524,.0406],[.8481,.0448],[.8262,.0501],[.8159,.0548],[.8072,.0624],[.8023,.07],[.8006,.0804],[.8042,.0879],[.813,.0942],[.8261,.0969],[.8511,.0935],[.866,.0883],[.8737,.0834],[.8798,.0766],[.8825,.0705],[.885,.0438],[.8873,.0411],[.8928,.0395],[.9615,.0437],[1.0008,.0492],[1.0163,.053],[1.0406,.0643],[1.0446,.0696],[1.0427,.0731],[1.0352,.0758],[.8668,.1064],[.7947,.1154],[.6852,.1223],[.676,.121],[.6656,.1166],[.6484,.1051],[.6408,.0969],[.6393,.0888],[.6454,.0653]],h:[]},{o:[[.1309,.1553],[.1298,.1524],[.1313,.147],[.1437,.1337],[.1512,.1304],[.1578,.1328],[.1588,.1393],[.1522,.1473],[.1389,.1559],[.1335,.1568]],h:[]},{o:[[.1847,.2022],[.186,.1948],[.2048,.166],[.2044,.1718],[.1946,.1946],[.1894,.2012]],h:[]},{o:[[.1803,.2663],[.1797,.2636],[.1822,.2593],[.209,.243],[.2235,.2313],[.2512,.1922],[.2557,.1893],[.2597,.1904],[.2609,.1967],[.2574,.2045],[.2292,.244],[.2145,.2553],[.1965,.2651],[.1863,.2685]],h:[]},{o:[[.4794,.2958],[.4709,.305],[.4655,.3057],[.4597,.3034],[.3948,.2595],[.2784,.1862],[.1314,.104],[.1113,.0954],[.1046,.098],[.102,.1075],[.1064,.1274],[.1165,.1569],[.1159,.1622],[.1126,.1615],[.1081,.1551],[.0967,.1281],[.0735,.0643],[.0641,.0341],[.0654,.0247],[.0701,.0214],[.0815,.02],[.1737,.0216],[.2582,.0284],[.4101,.045],[.4508,.0473],[.4587,.05],[.4629,.0588],[.462,.0909],[.4657,.1038],[.4756,.1125],[.5041,.12],[.5087,.1238],[.51,.127],[.5085,.1323],[.5005,.1429],[.4985,.149],[.5029,.1678],[.5015,.1755],[.4973,.1802],[.4824,.1901],[.4777,.1968],[.4779,.2025],[.4839,.2163],[.4826,.2245],[.4763,.234],[.4614,.2492],[.4571,.2566],[.4569,.2603],[.4597,.2652],[.4772,.2741],[.4829,.2801],[.4834,.288]],h:[]},{o:[[.7999,.4041],[.8054,.399],[.8318,.3865],[.9026,.3446],[.9233,.3248],[.935,.3051],[.939,.2946],[.94,.2861],[.9368,.2784],[.9319,.2744],[.9115,.2709],[.8613,.2706],[.89,.2635],[1.03,.2467],[1.1779,.2315],[1.1896,.2312],[1.1957,.2328],[1.2015,.2387],[1.2063,.2489],[1.2168,.2861],[1.2199,.3092],[1.2177,.325],[1.2142,.3301],[1.2088,.3333],[1.0378,.3695],[.9222,.392],[.8106,.406],[.8026,.4059]],h:[[[1.1055,.3294],[1.1155,.3348],[1.1291,.3352],[1.1413,.3295],[1.1533,.3189],[1.1644,.3016],[1.1711,.2824],[1.1707,.2691],[1.1636,.2585],[1.1534,.2543],[1.14,.2557],[1.1115,.2696],[1.1012,.2785],[1.0956,.2908],[1.0949,.3098],[1.098,.3208]]]},{o:[[.5371,.3562],[.537,.3532],[.5404,.3494],[.5632,.3408],[.661,.3112],[.6985,.3013],[.7084,.3004],[.7103,.3015],[.7095,.3048],[.6997,.313],[.6629,.3305],[.6384,.348],[.6249,.3643],[.6219,.3727],[.622,.3814],[.6256,.3896],[.6314,.3965],[.6473,.4049],[.6635,.4072],[.7209,.4077],[.7313,.4109],[.7267,.4129],[.6299,.4198],[.6186,.4188],[.6028,.41],[.5454,.3654]],h:[]},{o:[[.4133,.4778],[.4106,.4763],[.409,.4717],[.4111,.4671],[.4155,.4656],[.4196,.4679],[.4207,.4727],[.418,.4769]],h:[]},{o:[[.4737,.4937],[.4628,.4921],[.4586,.487],[.4628,.471],[.4638,.4551],[.4665,.4499],[.4693,.4482],[.4743,.4494],[.4815,.4574],[.487,.4674],[.49,.4781],[.4893,.4842],[.4859,.4893],[.4804,.4925]],h:[]},{o:[[.7973,.4683],[.8005,.4588],[.8133,.45],[.8396,.4425],[.8654,.4279],[.8925,.4225],[.904,.4234],[.9127,.4262],[.9421,.444],[.9739,.4474],[.9803,.4524],[.982,.4583],[.9802,.4667],[.9727,.4783],[.9642,.4864],[.9404,.4999],[.919,.5072],[.8892,.5121],[.8587,.5094],[.8265,.4982],[.8057,.4836],[.7999,.4764]],h:[]},{o:[[.3975,.5232],[.3921,.5228],[.3857,.5171],[.3638,.4923],[.362,.4861],[.3712,.4893],[.3893,.5042],[.3974,.5152]],h:[]},{o:[[.7389,.6148],[.7283,.6227],[.7174,.6233],[.6901,.6128],[.6684,.6003],[.6486,.5836],[.6388,.571],[.6363,.5581],[.6412,.5458],[.6493,.538],[.6575,.5359],[.6744,.5403],[.6962,.5403],[.7143,.5495],[.7275,.5626],[.7397,.5845],[.7431,.6022]],h:[]},{o:[[.469,.5864],[.4696,.58],[.4725,.574],[.4902,.5525],[.504,.5453],[.5202,.5434],[.5403,.5479],[.5601,.5594],[.5779,.5779],[.5816,.586],[.5823,.5924],[.5791,.5998],[.572,.6037],[.5401,.6006],[.5236,.6021],[.5145,.6084],[.5053,.6229],[.5005,.6247],[.4912,.6204],[.4812,.6105],[.4723,.597]],h:[]},{o:[[.7552,.5536],[.7567,.5492],[.7636,.5467],[.9329,.5376],[1.0453,.5257],[1.1263,.5087],[1.2328,.4821],[1.248,.4799],[1.2531,.4819],[1.2564,.489],[1.2645,.5998],[1.2614,.6073],[1.2523,.6118],[1.1728,.6265],[1.0787,.6413],[.9596,.6492],[.8209,.6494],[.8127,.647],[.8066,.641],[.7827,.5972],[.7585,.5609]],h:[[[1.0967,.6192],[1.1125,.6223],[1.1337,.6201],[1.1477,.6129],[1.159,.5986],[1.1675,.5776],[1.1673,.5617],[1.1593,.5453],[1.1454,.5329],[1.1305,.5274],[1.1168,.5271],[1.1015,.5316],[1.0918,.5407],[1.0894,.5508],[1.096,.5695],[1.0967,.5759],[1.0884,.5966],[1.0871,.6054],[1.09,.6135]],[[.8777,.6294],[.8869,.6283],[.8953,.6248],[.9104,.6105],[.9161,.5982],[.9181,.5751],[.9139,.5629],[.9038,.5537],[.887,.5469],[.8711,.5451],[.8562,.5499],[.8369,.5623],[.8265,.5745],[.8238,.5848],[.8253,.591],[.8299,.5988],[.8488,.6169],[.8643,.6267]]]},{o:[[1.1711,.718],[1.1652,.7201],[1.1565,.7193],[1.1486,.7155],[1.1443,.7108],[1.1348,.6789],[1.1359,.6733],[1.14,.669],[1.1457,.6673],[1.1539,.6693],[1.1653,.6769],[1.173,.6856],[1.1767,.6939],[1.1779,.7051],[1.1754,.7135]],h:[]},{o:[[1.3357,.8183],[1.3316,.8334],[1.3235,.8399],[1.3104,.8436],[1.2322,.8554],[1.1605,.8595],[1.0952,.8581],[1.0599,.8546],[.9962,.8432],[.9006,.8144],[.8376,.7895],[.7831,.7634],[.7801,.7578],[.7826,.7533],[.8064,.7308],[.8118,.7272],[.8178,.726],[.9127,.7429],[.9815,.752],[.9846,.7544],[.984,.7564],[.9633,.7661],[.9503,.7795],[.9454,.7919],[.9469,.8027],[.952,.81],[.9591,.8158],[.9869,.8312],[1.0098,.841],[1.0257,.8431],[1.0481,.8385],[1.0661,.8288],[1.0794,.8158],[1.0859,.7992],[1.0838,.7863],[1.076,.7757],[1.0643,.7691],[1.0379,.7625],[1.0322,.7585],[1.032,.7567],[1.034,.7554],[1.1194,.7543],[1.1745,.7517],[1.2852,.7416],[1.3044,.7414],[1.3109,.7431],[1.3161,.7468],[1.3288,.7681],[1.3357,.7921]],h:[[[1.1712,.8389],[1.1799,.8438],[1.2008,.8427],[1.2183,.8377],[1.2342,.8288],[1.2439,.8188],[1.2492,.8064],[1.2493,.7954],[1.2438,.7832],[1.2334,.775],[1.2177,.772],[1.2042,.7745],[1.1903,.7822],[1.1822,.7905],[1.1772,.8006],[1.1691,.8289]]]},{o:[[1.0546,.9154],[1.0545,.9099],[1.0676,.892],[1.0722,.8893],[1.0768,.8905],[1.0797,.8971],[1.0771,.9046],[1.0628,.9147]],h:[]},{o:[[1.4146,1.0213],[1.4106,1.0261],[1.4049,1.0294],[1.3723,1.039],[1.3343,1.0476],[1.2546,1.0617],[1.2022,1.0647],[1.1736,1.063],[1.1412,1.0585],[1.112,1.0523],[1.0684,1.0394],[1.0281,1.0245],[.9887,1.0075],[.8936,.9597],[.8031,.9068],[.7043,.8443],[.5367,.7295],[.4725,.6778],[.4129,.6227],[.3371,.5392],[.2759,.4595],[.2356,.4004],[.2104,.3595],[.1687,.2838],[.155,.253],[.1603,.2586],[.2196,.3585],[.2563,.4118],[.2965,.4636],[.3787,.5567],[.4472,.6195],[.4821,.6474],[.5216,.676],[.5867,.7197],[.6646,.7675],[.7699,.8263],[.8648,.8745],[.984,.929],[1.0678,.9629],[1.1211,.9797],[1.1236,.9828],[1.1215,.9861],[1.1004,.9976],[1.0852,1.012],[1.0828,1.0221],[1.0842,1.0259],[1.0887,1.0299],[1.0972,1.0324],[1.1112,1.0322],[1.1537,1.0227],[1.211,1.0017],[1.2345,.9875],[1.2799,.9793],[1.313,.9707],[1.341,.9614],[1.3689,.9463],[1.3768,.9439],[1.3823,.9455],[1.3884,.9516],[1.409,.9845],[1.4159,1.0061],[1.4163,1.0151]],h:[]}],wingYellow:[{o:[[1.1432,-1.7029],[1.1398,-1.6934],[1.1336,-1.6904],[1.1128,-1.7023],[1.1021,-1.706],[1.0906,-1.7063],[1.0735,-1.7017],[1.0809,-1.7102],[1.092,-1.7187],[1.1023,-1.7234],[1.1113,-1.7247],[1.1226,-1.7232],[1.1329,-1.7188],[1.1407,-1.711]],h:[]},{o:[[1.0361,-1.4798],[1.0357,-1.4828],[1.0953,-1.5896],[1.1106,-1.6149],[1.1143,-1.6185],[1.1167,-1.6187],[1.1191,-1.615],[1.1199,-1.6086],[1.1174,-1.5902],[1.1124,-1.5751],[1.1,-1.5507],[1.0811,-1.5216],[1.066,-1.5033],[1.0469,-1.4853]],h:[]},{o:[[.9083,-1.4527],[.9073,-1.4579],[.9106,-1.5222],[.9175,-1.5561],[.928,-1.5762],[.9578,-1.6129],[.9746,-1.6524],[.9823,-1.6609],[.994,-1.6679],[1.0373,-1.6817],[1.0619,-1.6928],[1.0227,-1.6465],[.9741,-1.576],[.9485,-1.5327],[.9138,-1.459]],h:[]},{o:[[.5753,-1.4901],[.5755,-1.4928],[.5794,-1.4952],[.6406,-1.506],[.6668,-1.5139],[.7112,-1.5311],[.7399,-1.5386],[.7515,-1.5388],[.7595,-1.5358],[.765,-1.5293],[.7683,-1.5186],[.7683,-1.5047],[.7634,-1.4823],[.7553,-1.4611],[.749,-1.4526],[.7433,-1.4503],[.7211,-1.447],[.6719,-1.4237],[.6457,-1.4159],[.6342,-1.4162],[.6237,-1.4203],[.5913,-1.4498],[.5871,-1.4573],[.5831,-1.4751]],h:[]},{o:[[.2574,-1.2031],[.2535,-1.2073],[.2378,-1.237],[.2359,-1.2431],[.2364,-1.2494],[.2499,-1.2779],[.2652,-1.3008],[.2775,-1.3108],[.2836,-1.3127],[.2898,-1.3122],[.2977,-1.3083],[.3082,-1.2988],[.3147,-1.2898],[.3153,-1.2846],[.3122,-1.2803],[.2918,-1.2663],[.2827,-1.2559],[.2715,-1.2361],[.2611,-1.2067]],h:[]},{o:[[.9978,-1.1274],[.9899,-1.1289],[.9651,-1.1398],[.9555,-1.1459],[.9496,-1.1528],[.9451,-1.1656],[.9425,-1.1892],[.9425,-1.2034],[.945,-1.2129],[.9527,-1.1881],[.9597,-1.1737],[.9713,-1.1589],[.995,-1.1351],[.9981,-1.1302]],h:[]},{o:[[.4405,-1.0145],[.439,-1.0178],[.4399,-1.026],[.45,-1.0658],[.4803,-1.1145],[.5097,-1.188],[.5154,-1.2273],[.5249,-1.2723],[.5262,-1.3026],[.5287,-1.3106],[.5322,-1.3134],[.5345,-1.3057],[.5344,-1.2743],[.5232,-1.2226],[.5232,-1.1893],[.5195,-1.159],[.5158,-1.1508],[.5042,-1.136],[.5002,-1.1278],[.4905,-1.0829],[.4842,-1.0659],[.4524,-1.0228],[.4459,-1.0165]],h:[]},{o:[[.7329,-.9617],[.7307,-.9661],[.7247,-1.0098],[.7191,-1.032],[.7104,-1.0505],[.6991,-1.0619],[.6864,-1.0657],[.6711,-1.0621],[.6492,-1.0497],[.622,-1.0284],[.6187,-1.0269],[.6182,-1.0281],[.6265,-1.0443],[.6486,-1.0793],[.6786,-1.1184],[.6923,-1.1322],[.7053,-1.1423],[.7174,-1.1485],[.7282,-1.1506],[.7407,-1.1471],[.7495,-1.1372],[.7549,-1.1223],[.7571,-1.1011],[.7567,-1.0768],[.7538,-1.0486],[.7397,-.9808],[.7356,-.9658]],h:[]},{o:[[.8928,-.8821],[.892,-.917],[.8869,-.9419],[.8779,-.9603],[.8635,-.9751],[.8471,-.9827],[.8268,-.9847],[.8044,-.9799],[.7741,-.9664],[.7708,-.9667],[.8007,-1.0001],[.833,-1.0286],[.8621,-1.0473],[.8769,-1.053],[.8881,-1.0548],[.899,-1.0525],[.9095,-1.0439],[.9164,-1.0296],[.9184,-1.0133],[.9182,-.9865],[.9149,-.9609],[.9012,-.9027],[.8965,-.8877]],h:[]},{o:[[.2903,-.7915],[.2883,-.7966],[.2794,-.9567],[.2808,-1.0223],[.2847,-1.0525],[.2933,-1.0881],[.3018,-1.114],[.3199,-1.1531],[.3296,-1.1662],[.34,-1.1755],[.3505,-1.1796],[.3619,-1.1793],[.3673,-1.1767],[.3713,-1.1696],[.3757,-1.1372],[.3743,-1.0669],[.3671,-1.0208],[.3575,-.9807],[.3429,-.9328],[.294,-.7966]],h:[]},{o:[[1.1201,-.7873],[1.1197,-.8257],[1.1174,-.8372],[1.1104,-.8558],[1.1114,-.8607],[1.1158,-.8579],[1.1199,-.8504],[1.1254,-.828],[1.1253,-.809]],h:[]},{o:[[.5207,-.6432],[.5131,-.6474],[.5071,-.6567],[.5057,-.6707],[.5084,-.6867],[.5156,-.7034],[.5242,-.7144],[.5336,-.7204],[.5442,-.7209],[.5533,-.7153],[.5581,-.7053],[.5585,-.6913],[.5555,-.6753],[.5492,-.6607],[.541,-.6497],[.5315,-.6437]],h:[]},{o:[[1.1677,-.6295],[1.1638,-.6282],[1.1615,-.6298],[1.1529,-.6494],[1.1442,-.6601],[1.1147,-.677],[1.1049,-.6865],[1.1017,-.6925],[1.0999,-.7015],[1.1006,-.7106],[1.1036,-.7182],[1.1053,-.7169],[1.1101,-.6962],[1.1178,-.6849],[1.1304,-.6745],[1.1602,-.6579],[1.1686,-.6502],[1.1724,-.6403],[1.1711,-.6342]],h:[]},{o:[[.5901,-.6019],[.5829,-.61],[.5807,-.621],[.5836,-.6344],[.5911,-.6485],[.6034,-.6627],[.615,-.6701],[.626,-.6723],[.6363,-.6687],[.642,-.662],[.6437,-.6512],[.6395,-.6359],[.632,-.6218],[.6209,-.6094],[.6094,-.6015],[.5985,-.5994]],h:[]},{o:[[1.0053,-.4471],[1.0037,-.4528],[1.0101,-.4839],[1.0127,-.5146],[1.0116,-.5362],[1.0057,-.5533],[.9939,-.5676],[.9767,-.5792],[.9562,-.5887],[.922,-.5992],[.9181,-.6025],[.922,-.6069],[.9457,-.6197],[.9915,-.6389],[1.025,-.6468],[1.0417,-.6472],[1.0533,-.6456],[1.0669,-.6382],[1.0748,-.6247],[1.0767,-.6089],[1.0727,-.5837],[1.0619,-.5491],[1.0412,-.5038],[1.0155,-.4582],[1.009,-.4494]],h:[]},{o:[[.603,-.2809],[.5956,-.2925],[.5915,-.3055],[.5905,-.3217],[.5936,-.3375],[.6002,-.3519],[.6093,-.3653],[.6386,-.3939],[.6739,-.4152],[.6973,-.4237],[.7133,-.4266],[.7298,-.4268],[.7434,-.4239],[.7554,-.4175],[.7653,-.408],[.7724,-.3963],[.7768,-.3834],[.7775,-.3717],[.7753,-.3605],[.7674,-.3441],[.7553,-.3271],[.7426,-.3128],[.7264,-.2988],[.6914,-.2768],[.6744,-.2703],[.6543,-.2657],[.6376,-.2651],[.6238,-.2674],[.6134,-.272]],h:[]},{o:[[.3267,-.2446],[.3323,-.2519],[.3915,-.3089],[.435,-.3539],[.4888,-.4174],[.5556,-.5021],[.5597,-.5058],[.563,-.5054],[.565,-.4986],[.5677,-.441],[.5675,-.419],[.5654,-.4052],[.5597,-.3953],[.5074,-.3369],[.4934,-.3253],[.4427,-.3057],[.3508,-.2553]],h:[]},{o:[[.8842,-.1534],[.8849,-.1585],[.9035,-.2043],[.9069,-.22],[.9072,-.2368],[.9044,-.2503],[.8975,-.2671],[.8875,-.2825],[.8701,-.3014],[.8689,-.3074],[.8745,-.3119],[.8932,-.3195],[.928,-.3303],[.9601,-.3353],[.9693,-.3345],[.9778,-.3315],[.9829,-.3273],[.9863,-.3217],[.9876,-.308],[.9831,-.2903],[.9722,-.2654],[.9522,-.232],[.9167,-.183],[.8979,-.1616],[.889,-.1547]],h:[]},{o:[[.0984,-.1175],[.0986,-.1212],[.1591,-.1931],[.2141,-.2608],[.2898,-.3689],[.3466,-.4383],[.3854,-.4784],[.4126,-.5014],[.4638,-.5371],[.4874,-.5509],[.4967,-.5538],[.4962,-.5493],[.4162,-.4486],[.3193,-.3346],[.211,-.2155],[.1789,-.1727],[.1501,-.1487],[.1268,-.1255],[.1061,-.1174]],h:[]},{o:[[.3026,-.0388],[.2998,-.0498],[.2997,-.0639],[.3024,-.0799],[.307,-.0927],[.3139,-.1046],[.3228,-.1152],[.3336,-.124],[.3457,-.1303],[.3652,-.1366],[.3836,-.1394],[.4637,-.1412],[.4777,-.1394],[.4862,-.1363],[.4934,-.1307],[.4997,-.1212],[.5035,-.1081],[.5045,-.0968],[.5027,-.083],[.4978,-.0703],[.4928,-.0627],[.4844,-.0547],[.4565,-.039],[.4169,-.028],[.3601,-.0229],[.3308,-.0231],[.3193,-.025],[.3093,-.03]],h:[]},{o:[[.8166,.0789],[.8159,.0757],[.8182,.0704],[.8291,.0632],[.8613,.0554],[.8643,.0561],[.8671,.06],[.8679,.0658],[.8663,.0712],[.8619,.0753],[.8539,.079],[.8293,.0839],[.8208,.0824]],h:[]},{o:[[.1276,.1289],[.1235,.129],[.1202,.125],[.1182,.1178],[.1198,.1147],[.1258,.1163],[.1299,.1202],[.1305,.1251]],h:[]},{o:[[.9561,.1921],[.9539,.1897],[.9539,.1848],[.9643,.1677],[.9673,.1592],[.9682,.1336],[.9706,.1253],[.975,.1212],[.9812,.1192],[.9926,.1185],[1.0008,.1208],[1.0076,.129],[1.0119,.1442],[1.0106,.1578],[1.0045,.1724],[.9938,.1845],[.9819,.1913],[.9662,.1942]],h:[]},{o:[[.1495,.1979],[.1462,.1933],[.145,.1871],[.1489,.1772],[.173,.1492],[.1783,.1474],[.1855,.1501],[.1888,.1549],[.1891,.1608],[.1843,.1733],[.1783,.1831],[.1625,.1968],[.1546,.1994]],h:[]},{o:[[.2683,.2156],[.2694,.2108],[.2731,.2062],[.2762,.2045],[.28,.2051],[.2807,.2071],[.278,.211]],h:[]},{o:[[.1701,.2427],[.1681,.2378],[.1696,.2326],[.1898,.2192],[.2002,.2095],[.2186,.1759],[.2231,.173],[.2267,.173],[.2353,.1781],[.2376,.1831],[.2359,.1909],[.2253,.2086],[.215,.2212],[.2006,.2334],[.1847,.2425],[.1766,.245]],h:[]},{o:[[.1964,.2906],[.194,.2882],[.1951,.2825],[.1984,.2812],[.2,.2855]],h:[]},{o:[[.6832,.2668],[.6737,.2721],[.6405,.2805],[.6096,.2945],[.585,.2987],[.5695,.2955],[.5362,.2815],[.5043,.2786],[.4776,.2577],[.4774,.2523],[.4905,.237],[.4965,.2248],[.4974,.2158],[.4953,.2],[.5107,.186],[.5166,.1765],[.5175,.1679],[.5137,.1513],[.5159,.1456],[.524,.1349],[.526,.1267],[.5218,.1167],[.5131,.1093],[.5048,.1059],[.4847,.1015],[.478,.0968],[.4757,.091],[.4765,.0627],[.4793,.0552],[.4844,.0525],[.5933,.0507],[.6067,.0539],[.6283,.0639],[.6302,.071],[.6242,.0917],[.6254,.0981],[.63,.1058],[.6595,.1283],[.7005,.1472],[.7056,.1512],[.7087,.1565],[.7086,.1626],[.7058,.1685],[.6784,.1987],[.67,.2147],[.6698,.2232],[.6722,.2289],[.6856,.2388],[.6887,.2439],[.6885,.2573]],h:[]},{o:[[1.114,.3189],[1.1097,.3139],[1.1073,.3052],[1.1084,.2937],[1.1125,.2858],[1.1213,.2789],[1.1397,.2698],[1.148,.2678],[1.155,.27],[1.158,.2769],[1.157,.2856],[1.1517,.2981],[1.1426,.3114],[1.1359,.3176],[1.1279,.3216],[1.1196,.3218]],h:[]},{o:[[.2304,.348],[.2301,.3438],[.2337,.3397],[.2768,.3146],[.3209,.2784],[.3027,.3032],[.2765,.3307],[.263,.3393],[.2446,.3481],[.2364,.3502]],h:[]},{o:[[1.1154,.4392],[1.1104,.4322],[1.1079,.4215],[1.1099,.4128],[1.1148,.4053],[1.122,.3998],[1.1327,.3965],[1.1436,.3978],[1.1512,.4022],[1.1557,.4092],[1.156,.4154],[1.1512,.4303],[1.1465,.4375],[1.1389,.4416],[1.1299,.4432],[1.121,.4423]],h:[]},{o:[[.6763,.524],[.6723,.5239],[.6674,.5204],[.6173,.4626],[.6347,.4759],[.656,.4957],[.6751,.5171],[.6771,.522]],h:[]},{o:[[.3961,.5447],[.3885,.5424],[.3777,.5335],[.3329,.4861],[.2886,.4335],[.262,.3963],[.2618,.3929],[.2647,.3887],[.2954,.3699],[.3178,.3484],[.3369,.3196],[.3532,.2849],[.3533,.2763],[.3505,.2709],[.3355,.264],[.3316,.2534],[.3228,.2486],[.3115,.2486],[.2959,.2521],[.2648,.2668],[.2686,.2596],[.3036,.2209],[.3087,.2211],[.4034,.2808],[.47,.3266],[.4769,.3326],[.4813,.34],[.481,.3506],[.4706,.3706],[.4688,.3792],[.4713,.3899],[.4818,.4073],[.4824,.4154],[.4777,.4222],[.4626,.4322],[.4547,.4404],[.4504,.4507],[.4489,.4666],[.4469,.4721],[.443,.4751],[.4403,.4749],[.4302,.4577],[.4189,.4511],[.4125,.4508],[.4044,.4535],[.3958,.4633],[.3939,.4719],[.3959,.4805],[.4012,.4875],[.4125,.4962],[.4135,.4991],[.4121,.5032],[.4098,.5044],[.4055,.5026],[.383,.4819],[.356,.4646],[.3436,.4622],[.3382,.4645],[.3348,.4692],[.3353,.4769],[.3413,.4864],[.3831,.5326],[.3959,.5428]],h:[[[.4212,.3738],[.4276,.374],[.4357,.3706],[.4419,.364],[.4442,.3579],[.4439,.3513],[.4412,.3453],[.435,.339],[.4292,.3363],[.4229,.3361],[.415,.3395],[.4088,.346],[.4065,.3521],[.4065,.3588],[.4089,.3649],[.4133,.3699]],[[.2883,.4209],[.2999,.4266],[.3064,.4262],[.3146,.4228],[.3704,.3699],[.3898,.3485],[.3979,.3347],[.4004,.3216],[.3989,.3153],[.3953,.3102],[.3883,.3075],[.3809,.3107],[.3559,.3414],[.3335,.3637],[.313,.3794],[.2874,.3937],[.2826,.4009],[.2818,.4073],[.2833,.4136]],[[.419,.4333],[.4254,.4343],[.4339,.432],[.4406,.4264],[.4436,.4205],[.4444,.414],[.4428,.4077],[.439,.4024],[.4316,.3976],[.423,.3965],[.4168,.3985],[.4101,.4041],[.407,.41],[.4062,.4165],[.4078,.423],[.4132,.43]],[[.3149,.453],[.3243,.4575],[.3355,.4567],[.3566,.4485],[.372,.4386],[.3857,.4225],[.3943,.4065],[.3958,.393],[.3915,.3829],[.3844,.3779],[.378,.3767],[.3716,.378],[.3641,.3831],[.3423,.4128],[.3149,.4383],[.312,.4458]]]},{o:[[.5927,.5513],[.5886,.5581],[.5819,.5593],[.5538,.5398],[.5391,.5337],[.5279,.5312],[.5071,.5312],[.4854,.5373],[.4771,.5367],[.4672,.5313],[.4468,.5153],[.4392,.5072],[.4384,.5031],[.4434,.5013],[.4627,.5062],[.4767,.507],[.4878,.5044],[.497,.4978],[.5026,.4881],[.5032,.4744],[.4885,.4401],[.4919,.4341],[.5014,.4332],[.5131,.4399],[.5392,.4599],[.5705,.4933],[.5808,.5087],[.5896,.5272],[.5931,.5403]],h:[]},{o:[[.4516,.5681],[.4384,.5577],[.4286,.5458],[.4457,.5595]],h:[]},{o:[[1.1067,.6082],[1.1026,.6046],[1.1021,.5992],[1.11,.5809],[1.1113,.5723],[1.1046,.5538],[1.1046,.5482],[1.11,.5429],[1.1185,.5405],[1.1276,.5406],[1.1363,.5432],[1.1473,.5514],[1.1527,.5613],[1.1538,.5752],[1.1499,.5884],[1.1425,.5998],[1.1335,.6064],[1.1201,.6097]],h:[]},{o:[[.8837,.6155],[.875,.6159],[.8645,.6122],[.8496,.6007],[.8401,.5909],[.838,.5852],[.8392,.5794],[.8521,.5668],[.8644,.561],[.8781,.5595],[.8935,.5633],[.9018,.5696],[.9036,.5775],[.9014,.5998],[.8952,.6089]],h:[]},{o:[[.7288,.6454],[.7261,.6532],[.7208,.6607],[.7138,.6668],[.7037,.6721],[.6813,.6771],[.6527,.6761],[.6147,.6673],[.5808,.6546],[.5344,.6309],[.5274,.6258],[.525,.6207],[.5264,.6192],[.5312,.6196],[.5833,.6402],[.6171,.6472],[.6387,.6479],[.6549,.6456],[.6656,.6421],[.683,.6311],[.689,.6294],[.7251,.6386],[.7278,.6406]],h:[]},{o:[[.6474,.7276],[.6528,.7272],[.6968,.7385],[.7224,.7417],[.7434,.7401],[.7582,.7344],[.7717,.7215],[.7826,.7015],[.7884,.672],[.7877,.6408],[.7886,.6393],[.791,.6412],[.801,.6703],[.8033,.6889],[.8026,.7031],[.7998,.7142],[.7945,.7242],[.7868,.7331],[.7775,.7403],[.7542,.7492],[.7208,.7501],[.7024,.7471],[.6783,.7404]],h:[]},{o:[[1.1855,.8276],[1.185,.8226],[1.1902,.8033],[1.2001,.7911],[1.208,.7869],[1.2171,.7854],[1.2261,.7866],[1.2329,.7914],[1.2355,.797],[1.2354,.8055],[1.2328,.8115],[1.227,.818],[1.2173,.8236],[1.2023,.8289],[1.1913,.8302]],h:[]},{o:[[1.2111,.9266],[1.2106,.9234],[1.2129,.9181],[1.235,.897],[1.2474,.8926],[1.2533,.8939],[1.256,.8962],[1.2558,.9023],[1.2337,.925],[1.219,.9297],[1.2134,.9288]],h:[]},{o:[[1.1006,1.0162],[1.1026,1.0123],[1.1094,1.007],[1.1282,.999],[1.1643,.9908],[1.1859,.9905],[1.1921,.9925],[1.1839,.9975],[1.141,1.0128],[1.1093,1.019],[1.1033,1.0186]],h:[]}],wingRings:[[.0708,.073,.0809,.1015,.0911,.13,.1012,.1584,.1111,.187,.121,.2156,.1309,.2441,.1408,.2727,.1507,.3012,.1625,.329,.1783,.3547,.1957,.3795,.2133,.4041,.2307,.4287,.2483,.4533,.266,.4778,.2837,.5023,.3015,.5267,.3192,.5512,.3372,.5755,.3569,.5984,.3774,.6207,.398,.6427,.4194,.6641,.4411,.6851,.4634,.7055,.4861,.7255,.5091,.745,.5327,.7639,.5568,.7821,.5812,.8001,.6058,.8176,.6306,.8348,.6555,.852,.6806,.8688,.7058,.8855,.7311,.902,.7567,.9182,.7825,.9339,.8084,.9495,.8345,.9647,.8609,.9794,.8875,.9937,.9144,1.0076,.9414,1.0211,.9687,1.0341,.9962,1.0466,1.0242,1.0579,1.0525,1.0684,1.0813,1.0775,1.1106,1.085,1.14,1.0922,1.1696,1.0983,1.1994,1.1033,1.2295,1.1063,1.2596,1.1076,1.2898,1.1062,1.3198,1.1025,1.3491,1.0951,1.3769,1.0834,1.4016,1.0661,1.4189,1.0416,1.4247,1.0122,1.4177,.983,1.4021,.9571,1.3858,.9317,1.37,.9059,1.3547,.8799,1.3421,.8525,1.3435,.8225,1.3434,.7923,1.3359,.7632,1.3199,.7377,1.3109,.7096,1.3096,.6794,1.3063,.6494,1.2923,.6231,1.2744,.5993,1.2706,.5693,1.2674,.5393,1.2649,.5092,1.2644,.479,1.262,.4489,1.257,.419,1.2504,.3896,1.2414,.3607,1.2296,.333,1.2274,.3029,1.2224,.2731,1.2137,.2442,1.2018,.2164,1.1867,.1902,1.1693,.1656,1.1501,.1422,1.1291,.1205,1.1068,.1001,1.0831,.0814,1.0579,.0646,1.0316,.0499,1.0029,.0408,.9729,.0367,.9428,.034,.9127,.0319,.8825,.0299,.8523,.0286,.8221,.0276,.7919,.0272,.7617,.0283,.7315,.0299,.7014,.032,.6712,.0339,.641,.0358,.6191,.0266,.6461,.0135,.6738,.0013,.7013,-.0113,.7286,-.0242,.7552,-.0384,.7816,-.0531,.8078,-.0683,.8334,-.0844,.8584,-.1013,.8831,-.1187,.9071,-.1371,.9305,-.1562,.953,-.1764,.9746,-.1975,.9953,-.2196,1.0146,-.2428,1.0351,-.265,1.053,-.2894,1.0699,-.3144,1.0871,-.3392,1.1015,-.3658,1.1092,-.3949,1.1132,-.4249,1.1192,-.4545,1.1298,-.4827,1.1467,-.5077,1.1642,-.5323,1.1767,-.5598,1.1844,-.589,1.1873,-.619,1.1828,-.6487,1.1624,-.6703,1.1361,-.6851,1.1192,-.7092,1.121,-.7392,1.1287,-.7684,1.1356,-.7978,1.1373,-.8278,1.1296,-.8569,1.1125,-.8816,1.0877,-.8986,1.0615,-.9134,1.0509,-.9407,1.0536,-.9708,1.0581,-1.0007,1.0582,-1.0309,1.0535,-1.0607,1.0431,-1.089,1.0265,-1.1142,1.0079,-1.138,.987,-1.1598,.9683,-1.1834,.959,-1.212,.9582,-1.2422,.9648,-1.2716,.9797,-1.2977,.9981,-1.3217,1.0176,-1.3448,1.0374,-1.3676,1.0576,-1.3902,1.0775,-1.4129,1.0969,-1.4361,1.1156,-1.4598,1.1329,-1.4846,1.1494,-1.5099,1.1655,-1.5355,1.1798,-1.5621,1.1896,-1.5906,1.1883,-1.6205,1.1731,-1.6465,1.1624,-1.6745,1.1566,-1.7041,1.1395,-1.7282,1.1108,-1.7365,1.0827,-1.7265,1.0593,-1.7075,1.033,-1.6928,1.0041,-1.6843,.977,-1.6713,.9588,-1.6475,.9474,-1.6196,.9288,-1.5959,.9114,-1.5712,.9015,-1.5427,.8986,-1.5127,.8973,-1.4825,.8941,-1.4525,.8884,-1.4228,.8742,-1.3965,.8464,-1.389,.8235,-1.4078,.8099,-1.4347,.8009,-1.4635,.7942,-1.493,.7835,-1.5212,.7665,-1.5456,.7371,-1.5498,.7079,-1.5424,.6797,-1.5315,.6512,-1.5215,.6219,-1.5141,.5921,-1.5092,.562,-1.5068,.5319,-1.5097,.5018,-1.5114,.4718,-1.5081,.4427,-1.5,.4154,-1.4871,.3795,-1.4603,.3498,-1.4265,.3261,-1.3884,.3031,-1.3499,.2693,-1.3204,.2409,-1.2859,.2191,-1.2467,.2005,-1.2063,.1944,-1.1617,.1895,-1.117,.1844,-1.0724,.1794,-1.0277,.1746,-.983,.172,-.9381,.1697,-.8932,.1674,-.8482,.1652,-.8033,.1629,-.7584,.1602,-.7135,.1544,-.669,.1501,-.6243,.1521,-.5793,.1509,-.5344,.1419,-.4906,.128,-.4478,.1182,-.404,.112,-.3595,.1039,-.3153,.0951,-.2712,.0864,-.2271,.0777,-.1829,.0691,-.1388,.068,-.0964,.059,-.0532,.0855,-.024,.1279,-.009,.1349,.0135,.09,.0138,.0586,.0299],[.0519,.0786,.0618,.1067,.0718,.1347,.0818,.1628,.0916,.1909,.1013,.2191,.1111,.2472,.1209,.2754,.1307,.3035,.142,.331,.1566,.357,.1732,.3818,.1904,.4061,.2077,.4303,.225,.4546,.2423,.4788,.2598,.5029,.2773,.5271,.2948,.5512,.3124,.5752,.3309,.5986,.3506,.6209,.3708,.6428,.3914,.6643,.4127,.6852,.4343,.7057,.4563,.7257,.4788,.7453,.5017,.7644,.525,.7828,.5488,.8008,.5729,.8183,.5972,.8355,.6217,.8526,.6462,.8694,.671,.886,.6958,.9025,.7208,.9186,.746,.9345,.7714,.9502,.7969,.9655,.8226,.9806,.8486,.9951,.8748,1.0093,.9013,1.023,.9279,1.0365,.9547,1.0494,.9818,1.0617,1.0093,1.0731,1.0372,1.0837,1.0655,1.0931,1.0942,1.101,1.1231,1.1081,1.1522,1.1146,1.1815,1.1199,1.211,1.1239,1.2407,1.1263,1.2705,1.1266,1.3002,1.1244,1.3296,1.1199,1.3584,1.1122,1.3857,1.1004,1.4102,1.0835,1.4295,1.061,1.441,1.0337,1.4428,1.0041,1.4349,.9755,1.4205,.9494,1.4044,.9243,1.3888,.8989,1.374,.8731,1.364,.8452,1.3634,.8154,1.3617,.7857,1.3538,.7571,1.3405,.7304,1.3314,.7022,1.3286,.6725,1.324,.6432,1.3115,.6163,1.2962,.5908,1.2899,.5617,1.2867,.5321,1.2846,.5024,1.2835,.4726,1.2808,.443,1.276,.4136,1.2694,.3845,1.2604,.3561,1.2508,.3279,1.2464,.2985,1.2414,.2691,1.233,.2406,1.2216,.2131,1.2075,.1868,1.191,.1621,1.1727,.1386,1.1527,.1164,1.1314,.0957,1.1087,.0763,1.0847,.0587,1.0595,.0428,1.0328,.0298,1.0041,.0218,.9746,.0176,.945,.0147,.9153,.0125,.8855,.0106,.8558,.0093,.826,.0083,.7962,.0079,.7664,.0086,.7367,.01,.7175,.0039,.7438,-.0101,.7701,-.0241,.796,-.0387,.8217,-.0539,.8468,-.0698,.8716,-.0865,.8959,-.1037,.9195,-.1218,.9426,-.1407,.9648,-.1605,.9862,-.1812,1.0067,-.2029,1.0262,-.2253,1.0458,-.2478,1.0642,-.2712,1.0811,-.2958,1.098,-.3203,1.1132,-.3459,1.1242,-.3735,1.1302,-.4027,1.135,-.4321,1.1429,-.4608,1.1567,-.4871,1.1737,-.5116,1.1883,-.5375,1.1986,-.5654,1.2048,-.5945,1.2061,-.6243,1.2005,-.6534,1.1836,-.6776,1.1596,-.6952,1.1421,-.7185,1.1441,-.7479,1.1512,-.7769,1.1561,-.8062,1.1552,-.8359,1.1468,-.8644,1.1308,-.8894,1.1082,-.9087,1.0837,-.9255,1.0728,-.9523,1.0754,-.9819,1.0779,-1.0116,1.0765,-1.0413,1.0707,-1.0705,1.0597,-1.0982,1.0439,-1.1234,1.0258,-1.147,1.006,-1.1693,.9879,-1.1929,.9793,-1.2212,.9809,-1.2508,.9918,-1.2784,1.0088,-1.3029,1.0277,-1.3259,1.0472,-1.3484,1.0669,-1.3708,1.0866,-1.3932,1.1059,-1.4159,1.1245,-1.4391,1.142,-1.4632,1.1586,-1.488,1.1747,-1.513,1.1896,-1.5388,1.2021,-1.5658,1.2088,-1.5948,1.2062,-1.6243,1.1941,-1.6514,1.1828,-1.6789,1.1751,-1.7077,1.1607,-1.7335,1.1363,-1.7501,1.107,-1.7542,1.0787,-1.7458,1.054,-1.7292,1.0286,-1.7137,1.0007,-1.7034,.9736,-1.6912,.9515,-1.6714,.9368,-1.6456,.922,-1.6198,.9043,-1.5958,.89,-1.5698,.8819,-1.5411,.8789,-1.5115,.8771,-1.4818,.8736,-1.4522,.8647,-1.4239,.8404,-1.4227,.8265,-1.4489,.8183,-1.4775,.8101,-1.5061,.7988,-1.5337,.7808,-1.5572,.7535,-1.568,.7239,-1.5665,.6952,-1.5585,.6673,-1.5481,.639,-1.5388,.61,-1.5321,.5805,-1.528,.5507,-1.5276,.521,-1.5299,.4913,-1.5298,.4618,-1.5254,.4333,-1.5169,.4064,-1.5041,.372,-1.4795,.3427,-1.449,.3185,-1.4144,.2972,-1.3777,.2696,-1.3459,.239,-1.3167,.216,-1.2812,.1946,-1.2447,.1806,-1.2049,.1747,-1.163,.1699,-1.1209,.1651,-1.0789,.1604,-1.0368,.1559,-.9947,.153,-.9524,.1508,-.9102,.1487,-.8679,.1465,-.8256,.1444,-.7833,.1422,-.741,.1383,-.6989,.1328,-.6569,.131,-.6146,.1319,-.5723,.1301,-.53,.1205,-.4888,.1076,-.4485,.0987,-.4071,.0926,-.3652,.0852,-.3235,.0769,-.282,.0687,-.2405,.0606,-.1989,.0524,-.1574,.0472,-.1154,.041,-.0735,.0428,-.0315,.0499,-.0012,.0405,.0379],[.0314,.0864,.0409,.1139,.0507,.1413,.0604,.1688,.07,.1963,.0796,.2238,.0891,.2513,.0987,.2788,.1085,.3062,.1195,.3332,.1328,.3591,.1482,.3838,.1647,.4078,.1815,.4316,.1984,.4553,.2154,.479,.2324,.5026,.2495,.5262,.2666,.5498,.2838,.5733,.3015,.5964,.32,.6189,.3393,.6407,.3592,.662,.3795,.6829,.4003,.7032,.4215,.7233,.443,.7429,.4649,.762,.4873,.7807,.5101,.7988,.5332,.8165,.5567,.8337,.5804,.8506,.6043,.8673,.6283,.8838,.6525,.9001,.6767,.9162,.7011,.9321,.7257,.9478,.7504,.9631,.7753,.9782,.8004,.993,.8257,1.0074,.8513,1.0214,.877,1.0351,.9029,1.0483,.9291,1.0612,.9554,1.0736,.9821,1.0853,1.0091,1.0962,1.0364,1.1062,1.0642,1.1151,1.0922,1.1229,1.1205,1.1299,1.149,1.1361,1.1776,1.1412,1.2065,1.1451,1.2355,1.1475,1.2646,1.1481,1.2937,1.1465,1.3226,1.1428,1.351,1.1364,1.3785,1.1268,1.4043,1.1134,1.4273,1.0956,1.4459,1.0733,1.4585,1.0471,1.4636,1.0185,1.461,.9896,1.4517,.9621,1.438,.9364,1.4228,.9115,1.4079,.8865,1.3951,.8604,1.3877,.8323,1.3849,.8033,1.3808,.7745,1.3725,.7466,1.362,.7194,1.3542,.6914,1.3493,.6627,1.3429,.6343,1.3319,.6074,1.3199,.5808,1.3123,.5527,1.3086,.5239,1.3066,.4948,1.3047,.4657,1.3017,.4368,1.2969,.4081,1.2903,.3797,1.2823,.3517,1.2744,.3237,1.2684,.2952,1.2627,.2666,1.2549,.2386,1.2445,.2114,1.2314,.1853,1.2161,.1606,1.199,.1371,1.1802,.1148,1.1601,.0937,1.1388,.0738,1.1164,.0552,1.0928,.0383,1.0678,.0232,1.0415,.0109,1.0136,.0023,.985,-.0028,.9561,-.0061,.927,-.0086,.898,-.0105,.8689,-.0121,.8398,-.0141,.8255,-.0281,.8491,-.0452,.8733,-.0612,.8973,-.0779,.9207,-.0952,.9435,-.1133,.9656,-.1322,.987,-.152,1.0076,-.1726,1.0275,-.1939,1.0468,-.2157,1.0655,-.238,1.0834,-.261,1.1002,-.2847,1.1164,-.309,1.131,-.3342,1.1423,-.361,1.1498,-.3891,1.1554,-.4177,1.163,-.4458,1.1751,-.4722,1.1901,-.4972,1.2045,-.5225,1.2158,-.5493,1.2233,-.5774,1.2269,-.6063,1.2258,-.6354,1.2181,-.6634,1.2024,-.6878,1.1825,-.709,1.1696,-.7347,1.1711,-.7636,1.1757,-.7924,1.1772,-.8214,1.1733,-.8502,1.1633,-.8775,1.1471,-.9017,1.1266,-.9223,1.1068,-.9435,1.0985,-.9711,1.0988,-1.0002,1.0987,-1.0293,1.0952,-1.0582,1.0876,-1.0863,1.0757,-1.1128,1.0602,-1.1374,1.0424,-1.1606,1.0242,-1.1833,1.0095,-1.2083,1.005,-1.2368,1.0125,-1.2648,1.0275,-1.2897,1.0455,-1.3126,1.0644,-1.3348,1.0836,-1.3567,1.1027,-1.3786,1.1216,-1.4008,1.1398,-1.4235,1.1571,-1.4469,1.1737,-1.4709,1.1895,-1.4954,1.2043,-1.5204,1.2172,-1.5465,1.2263,-1.5742,1.2295,-1.603,1.2254,-1.6318,1.2156,-1.6592,1.2051,-1.6864,1.1953,-1.7138,1.1816,-1.7394,1.1608,-1.7596,1.1344,-1.7716,1.1055,-1.7741,1.0773,-1.7674,1.0514,-1.7541,1.0264,-1.7393,1.0001,-1.7268,.9736,-1.7147,.9495,-1.6984,.9301,-1.6768,.9147,-1.6521,.8994,-1.6273,.8836,-1.6028,.8705,-1.5768,.8621,-1.549,.8578,-1.5202,.8549,-1.4912,.8441,-1.4741,.8343,-1.5015,.8243,-1.5288,.8103,-1.5543,.79,-1.575,.7635,-1.5865,.7345,-1.5885,.7058,-1.5837,.678,-1.5752,.6504,-1.5659,.6224,-1.558,.5938,-1.5526,.5648,-1.5504,.5356,-1.5509,.5065,-1.5514,.4775,-1.5494,.4489,-1.5438,.4213,-1.5346,.3952,-1.5218,.3604,-1.4972,.3303,-1.4671,.3047,-1.433,.2818,-1.397,.2551,-1.3638,.2256,-1.333,.2006,-1.2985,.1793,-1.2616,.1631,-1.2222,.1548,-1.1804,.1496,-1.1381,.1448,-1.0957,.14,-1.0533,.1354,-1.0109,.1319,-.9684,.1295,-.9258,.1274,-.8832,.1252,-.8407,.1231,-.7981,.1207,-.7555,.1173,-.713,.1124,-.6706,.1093,-.6281,.1094,-.5854,.1079,-.5428,.1004,-.5009,.0884,-.46,.0786,-.4185,.0718,-.3764,.0647,-.3343,.0565,-.2924,.0482,-.2506,.04,-.2088,.0319,-.1669,.0252,-.1248,.02,-.0824,.0173,-.0399,.0168,.0028,.0204,.0452],[.008,.0921,.0168,.119,.0261,.1457,.0355,.1724,.0448,.1991,.0541,.2258,.0634,.2525,.0728,.2792,.0824,.3058,.093,.332,.105,.3576,.1189,.3823,.1341,.4061,.15,.4294,.1663,.4526,.1828,.4756,.1992,.4986,.2158,.5215,.2324,.5444,.2491,.5672,.266,.5899,.2833,.6122,.3014,.634,.3201,.6552,.3393,.6759,.359,.6962,.3791,.7161,.3996,.7357,.4203,.7548,.4415,.7736,.4631,.7919,.485,.8098,.5073,.8272,.5299,.8442,.5528,.8608,.5759,.8771,.5991,.8933,.6225,.9092,.6459,.9249,.6695,.9405,.6933,.9559,.7171,.9711,.7412,.986,.7654,1.0006,.7898,1.015,.8143,1.0289,.8391,1.0426,.8641,1.0558,.8892,1.0688,.9146,1.0813,.9402,1.0933,.966,1.1048,.9922,1.1156,1.0186,1.1256,1.0454,1.1346,1.0725,1.1427,1.0999,1.1499,1.1274,1.1563,1.1552,1.1617,1.1831,1.1662,1.2112,1.1694,1.2394,1.1713,1.2677,1.1715,1.2959,1.1699,1.324,1.1663,1.3516,1.1604,1.3785,1.1518,1.4042,1.14,1.4279,1.1246,1.4489,1.1056,1.466,1.0832,1.4783,1.0578,1.485,1.0304,1.4856,1.0022,1.4806,.9744,1.4707,.9479,1.4579,.9227,1.4438,.8982,1.4305,.8732,1.4199,.847,1.4129,.8196,1.408,.7918,1.4023,.7641,1.3948,.7368,1.3864,.7098,1.379,.6825,1.3726,.655,1.3653,.6277,1.3561,.6009,1.3464,.5744,1.3388,.5471,1.334,.5193,1.3311,.4912,1.3287,.463,1.3255,.4349,1.321,.407,1.315,.3793,1.308,.3519,1.3009,.3246,1.2943,.297,1.288,.2695,1.2807,.2422,1.2715,.2154,1.2601,.1895,1.2466,.1647,1.2313,.141,1.2142,.1184,1.1958,.0969,1.1762,.0765,1.1556,.0572,1.1339,.039,1.1111,.0223,1.0872,.0072,1.062,-.0056,1.0356,-.0157,1.0083,-.0228,.9804,-.0275,.9523,-.0313,.9246,-.0365,.9165,-.0568,.9368,-.0764,.9585,-.0945,.9799,-.113,1.0007,-.1322,1.0208,-.152,1.0404,-.1725,1.0593,-.1935,1.0777,-.215,1.0954,-.237,1.1122,-.2597,1.1282,-.2831,1.1429,-.3072,1.1558,-.3324,1.166,-.3587,1.1738,-.3859,1.1809,-.4133,1.1898,-.4401,1.2014,-.4659,1.2146,-.4909,1.2274,-.5161,1.2379,-.5424,1.2453,-.5697,1.2493,-.5976,1.2495,-.6259,1.245,-.6538,1.2352,-.6803,1.2213,-.7049,1.2077,-.7297,1.2006,-.7569,1.2,-.7852,1.2004,-.8134,1.1981,-.8416,1.1913,-.869,1.1796,-.8947,1.1641,-.9184,1.1472,-.941,1.1333,-.9656,1.1262,-.9929,1.1233,-1.021,1.1202,-1.0491,1.1146,-1.0768,1.1056,-1.1036,1.0932,-1.129,1.0781,-1.153,1.0619,-1.1761,1.0468,-1.2,1.0378,-1.2266,1.0407,-1.2545,1.0532,-1.2798,1.0699,-1.3027,1.0879,-1.3244,1.1064,-1.3458,1.1248,-1.3673,1.143,-1.389,1.1605,-1.4111,1.1774,-1.4338,1.1935,-1.4571,1.2088,-1.4809,1.223,-1.5053,1.2355,-1.5307,1.2453,-1.5572,1.2509,-1.5849,1.2515,-1.6131,1.2468,-1.641,1.2386,-1.668,1.2288,-1.6945,1.218,-1.7207,1.2045,-1.7455,1.1865,-1.7672,1.1636,-1.7837,1.1372,-1.7937,1.1092,-1.7965,1.0812,-1.7925,1.0547,-1.7828,1.0294,-1.7701,1.0044,-1.757,.9791,-1.7442,.9546,-1.7302,.9322,-1.7131,.9129,-1.6924,.8965,-1.6694,.8812,-1.6455,.8658,-1.6218,.8485,-1.5995,.8231,-1.5905,.7964,-1.5999,.7694,-1.6082,.7414,-1.6112,.7132,-1.6089,.6856,-1.6028,.6585,-1.5948,.6313,-1.5869,.6038,-1.5807,.5757,-1.577,.5475,-1.5757,.5192,-1.5753,.4909,-1.5741,.4629,-1.5706,.4354,-1.5641,.4088,-1.5545,.3836,-1.5418,.348,-1.517,.3168,-1.4869,.2897,-1.4531,.2649,-1.4175,.2382,-1.3833,.2097,-1.3506,.1837,-1.3159,.1615,-1.2786,.1441,-1.2389,.1333,-1.197,.1269,-1.1541,.1218,-1.111,.117,-1.0679,.1123,-1.0247,.1085,-.9815,.1057,-.9382,.1034,-.8949,.1012,-.8516,.099,-.8083,.0965,-.765,.0931,-.7217,.0888,-.6785,.0856,-.6353,.0845,-.5919,.0822,-.5486,.075,-.5059,.0643,-.4638,.0547,-.4215,.0472,-.3788,.0399,-.336,.0318,-.2934,.0234,-.2508,.015,-.2083,.0071,-.1656,3e-4,-.1228,-.0046,-.0797,-.0073,-.0364,-.0073,.007,-.0025,.0501],[-.0169,.0994,-.0086,.1264,4e-4,.1531,.0097,.1797,.019,.2063,.0283,.2329,.0377,.2596,.0471,.2861,.057,.3125,.0677,.3386,.0796,.3642,.0929,.389,.1074,.4132,.1229,.4368,.1389,.46,.1552,.483,.1716,.506,.188,.5289,.2046,.5517,.2212,.5744,.2381,.597,.2554,.6193,.2731,.6412,.2915,.6626,.3104,.6836,.3297,.7041,.3495,.7241,.3697,.7438,.3902,.7632,.4111,.7821,.4324,.8007,.454,.8188,.476,.8364,.4983,.8537,.5208,.8706,.5437,.8871,.5667,.9034,.5898,.9195,.6131,.9354,.6366,.9511,.6602,.9665,.6839,.9818,.7077,.9968,.7318,1.0116,.756,1.0261,.7803,1.0403,.8049,1.0541,.8296,1.0677,.8545,1.0808,.8796,1.0937,.905,1.1061,.9305,1.118,.9563,1.1294,.9824,1.14,1.0088,1.1499,1.0356,1.1589,1.0625,1.1671,1.0898,1.1744,1.1172,1.1809,1.1449,1.1865,1.1727,1.191,1.2007,1.1945,1.2288,1.1967,1.257,1.1974,1.2851,1.1965,1.3132,1.1937,1.341,1.189,1.3683,1.1819,1.3947,1.1722,1.4199,1.1596,1.4433,1.1439,1.4643,1.125,1.4821,1.1032,1.496,1.0788,1.5055,1.0522,1.51,1.0244,1.5096,.9963,1.5045,.9686,1.4956,.9418,1.4841,.9161,1.4715,.8909,1.4594,.8654,1.4491,.8391,1.4411,.8121,1.4344,.7847,1.4279,.7573,1.4208,.73,1.4134,.7028,1.406,.6756,1.3988,.6483,1.3911,.6212,1.3828,.5942,1.3745,.5673,1.3674,.54,1.362,.5123,1.3581,.4844,1.3547,.4564,1.351,.4285,1.3463,.4007,1.3406,.373,1.3342,.3456,1.3275,.3182,1.3208,.2908,1.3138,.2635,1.306,.2364,1.2967,.2098,1.2857,.1838,1.2727,.1588,1.258,.1348,1.2417,.1118,1.224,.0898,1.205,.0689,1.185,.0491,1.164,.0303,1.1419,.0127,1.1188,-.0034,1.0946,-.0178,1.0693,-.0303,1.0433,-.0411,1.0171,-.0516,.996,-.0691,1.0053,-.0948,1.0236,-.1162,1.0429,-.1367,1.0622,-.1573,1.081,-.1783,1.0992,-.1998,1.1167,-.2219,1.1335,-.2446,1.1493,-.2679,1.1638,-.2921,1.1767,-.3172,1.1877,-.3431,1.1969,-.3698,1.2054,-.3967,1.2146,-.4233,1.2252,-.4494,1.237,-.4751,1.2487,-.5007,1.2592,-.5269,1.2673,-.5539,1.2726,-.5815,1.2747,-.6096,1.2731,-.6378,1.2677,-.6654,1.2589,-.6922,1.2484,-.7184,1.2388,-.7449,1.2324,-.7723,1.2288,-.8003,1.2257,-.8283,1.2207,-.856,1.2125,-.883,1.2012,-.9088,1.1877,-.9336,1.1743,-.9584,1.163,-.9842,1.155,-1.0112,1.1491,-1.0388,1.1433,-1.0664,1.1359,-1.0936,1.1259,-1.1199,1.1134,-1.1452,1.0996,-1.1698,1.0862,-1.1946,1.077,-1.2212,1.0774,-1.2492,1.0878,-1.2753,1.1034,-1.2988,1.1208,-1.3209,1.1389,-1.3426,1.1569,-1.3643,1.1745,-1.3863,1.1916,-1.4087,1.2079,-1.4317,1.2235,-1.4552,1.238,-1.4794,1.2513,-1.5043,1.2625,-1.5301,1.2709,-1.557,1.2757,-1.5848,1.2762,-1.613,1.2727,-1.6409,1.266,-1.6683,1.257,-1.695,1.2463,-1.7211,1.2334,-1.7462,1.2175,-1.7694,1.1978,-1.7895,1.1745,-1.8053,1.1484,-1.8158,1.1206,-1.8205,1.0925,-1.8196,1.065,-1.8136,1.0385,-1.8039,1.0129,-1.792,.9878,-1.7791,.9631,-1.7655,.9393,-1.7504,.9172,-1.733,.8972,-1.7132,.8789,-1.6917,.8607,-1.6701,.8398,-1.6513,.8141,-1.6401,.7861,-1.6373,.7579,-1.6373,.7297,-1.6362,.7018,-1.6326,.6742,-1.6267,.6469,-1.6198,.6194,-1.6132,.5917,-1.608,.5637,-1.6048,.5356,-1.6029,.5074,-1.6012,.4794,-1.5986,.4516,-1.594,.4243,-1.5869,.3979,-1.5771,.3727,-1.5645,.336,-1.5397,.3034,-1.5099,.2745,-1.4763,.2478,-1.441,.2207,-1.406,.1928,-1.3716,.1663,-1.3362,.143,-1.2985,.1243,-1.2585,.1112,-1.2162,.1028,-1.1728,.0969,-1.1289,.0919,-1.0849,.0872,-1.0409,.0831,-.9968,.0798,-.9527,.0772,-.9085,.0749,-.8643,.0726,-.82,.07,-.7759,.0667,-.7317,.0629,-.6876,.0596,-.6435,.0574,-.5992,.0541,-.5551,.0474,-.5113,.0379,-.4681,.0285,-.4248,.0204,-.3813,.0125,-.3378,.0043,-.2943,-.0042,-.2508,-.0126,-.2074,-.0203,-.1638,-.0268,-.12,-.0314,-.0759,-.0337,-.0317,-.0328,.0125,-.0273,.0564]],bodyPurple:[{o:[[.101,.6237],[.102,.6184],[.1042,.6174],[.1106,.6256],[.1155,.6268],[.1187,.6248],[.1238,.6184],[.1282,.6169],[.1376,.6268],[.141,.6278],[.1453,.6246],[.1504,.6151],[.1557,.6124],[.1619,.6135],[.1728,.6214],[.1789,.624],[.1876,.6228],[.1973,.6151],[.1998,.6152],[.2008,.6178],[.1941,.6361],[.1871,.6501],[.1832,.6536],[.1799,.6529],[.1771,.6502],[.1642,.6265],[.1613,.6238],[.1577,.623],[.1543,.6246],[.1511,.6297],[.1506,.6457],[.1474,.6525],[.1446,.6526],[.1418,.6502],[.1327,.6352],[.1294,.6328],[.1257,.6324],[.1213,.6357],[.1137,.6514],[.1098,.6538],[.1068,.6502],[.1048,.6366]],h:[]},{o:[[-.0199,.6578],[-.0232,.6581],[-.0274,.6543],[-.0411,.628],[-.0427,.6222],[-.0416,.6199],[-.0375,.6211],[-.0293,.6282],[-.0232,.6297],[-.017,.6279],[-.0073,.6202],[-.0042,.6209],[-.0093,.6388],[-.0159,.6533]],h:[]},{o:[[.0646,.6617],[.0546,.6567],[.047,.6483],[.044,.6399],[.0451,.6309],[.0486,.6227],[.0569,.6152],[.0657,.6129],[.0775,.6135],[.0853,.6176],[.0923,.6266],[.0956,.6345],[.0948,.6408],[.0904,.6511],[.0841,.6576],[.0737,.662]],h:[[[.0654,.6542],[.072,.6542],[.0783,.6516],[.0833,.6471],[.0865,.6413],[.0868,.635],[.0844,.6288],[.0801,.6236],[.0742,.6204],[.0675,.6198],[.0611,.6217],[.056,.6259],[.0518,.6338],[.0517,.64],[.0546,.6459],[.0594,.651]]]},{o:[[.0146,.6626],[.011,.6605],[.0078,.655],[.0052,.621],[.0085,.6192],[.0185,.6241],[.0313,.6171],[.0327,.6204],[.0292,.6321],[.0306,.636],[.038,.6463],[.0373,.652],[.0334,.6574],[.0277,.661],[.0211,.6629]],h:[[[.0195,.6531],[.0231,.6536],[.0261,.6517],[.0267,.6466],[.0241,.6442],[.0204,.6439],[.0165,.6473],[.0168,.6507]]]},{o:[[-.098,.6656],[-.1063,.6621],[-.1142,.6539],[-.1182,.6458],[-.1183,.6366],[-.1136,.6264],[-.1052,.6185],[-.0966,.6155],[-.0873,.6159],[-.0771,.6205],[-.0714,.6273],[-.0681,.638],[-.0685,.6467],[-.0723,.6547],[-.0805,.6624],[-.0889,.6656]],h:[[[-.096,.658],[-.0894,.658],[-.0834,.655],[-.0779,.648],[-.076,.6416],[-.0768,.635],[-.0802,.6291],[-.0854,.6246],[-.0916,.6223],[-.0981,.6231],[-.1037,.6266],[-.1089,.6339],[-.1107,.6403],[-.1103,.6446],[-.1072,.6506],[-.1022,.6553]]]},{o:[[-.1502,.6648],[-.1548,.6606],[-.1568,.6545],[-.1557,.6249],[-.1526,.6227],[-.1461,.6282],[-.1427,.6284],[-.1331,.621],[-.1304,.6203],[-.1294,.6239],[-.133,.6356],[-.1318,.6395],[-.1253,.6478],[-.1246,.6515],[-.1255,.6556],[-.129,.661],[-.1345,.6643],[-.1436,.6658]],h:[[[-.144,.6565],[-.1405,.6573],[-.1364,.6543],[-.1363,.6509],[-.1386,.6482],[-.1439,.6478],[-.1463,.6503],[-.1464,.6537]]]},{o:[[-.1709,.6636],[-.1773,.6658],[-.1862,.6665],[-.1899,.6652],[-.1924,.6623],[-.1939,.6562],[-.1945,.628],[-.1924,.6232],[-.1891,.6242],[-.1852,.6339],[-.1825,.6373],[-.1705,.6433],[-.1645,.6497],[-.1636,.6537],[-.1646,.6576]],h:[[[-.1812,.6578],[-.1779,.6577],[-.1748,.6538],[-.1755,.6504],[-.1781,.6482],[-.1815,.6482],[-.1845,.6522],[-.1838,.6556]]]},{o:[[-.4703,1.2617],[-.4843,1.2624],[-.4975,1.2585],[-.5071,1.2522],[-.5143,1.243],[-.5203,1.2283],[-.5218,1.2146],[-.5172,1.1994],[-.5135,1.1936],[-.5079,1.1886],[-.5076,1.1899],[-.5168,1.2021],[-.5192,1.2085],[-.5197,1.2252],[-.5175,1.2341],[-.5081,1.2473],[-.4952,1.2572],[-.487,1.2604]],h:[]},{o:[[.5106,1.2702],[.4875,1.2716],[.4786,1.2697],[.4626,1.261],[.4558,1.2544],[.4491,1.245],[.4454,1.2367],[.4394,1.2172],[.4318,1.1739],[.4291,1.1456],[.4071,.9836],[.3989,.9406],[.3833,.8835],[.3691,.8429],[.3467,.7886],[.3254,.7436],[.2877,.6737],[.2837,.6684],[.2797,.6661],[.278,.668],[.278,.6739],[.2884,.716],[.2952,.7523],[.3021,.8106],[.3057,.8846],[.3042,.8906],[.3003,.8927],[.2977,.8909],[.2953,.8851],[.2716,.785],[.2402,.6708],[.2342,.6538],[.2319,.6506],[.2293,.6495],[.2263,.6528],[.2225,.6703],[.2165,.6761],[.2055,.6787],[.1536,.6832],[.0912,.6859],[-.097,.6892],[-.1668,.687],[-.2182,.6819],[-.2245,.6833],[-.2299,.6898],[-.2342,.7027],[-.2579,.7931],[-.2747,.8668],[-.2769,.8729],[-.2809,.8758],[-.2844,.8729],[-.2854,.8668],[-.2814,.7881],[-.2735,.7254],[-.2672,.6938],[-.2565,.6519],[-.2574,.6452],[-.2614,.6459],[-.2716,.6605],[-.3156,.745],[-.3385,.7966],[-.3615,.858],[-.3758,.9059],[-.3843,.9439],[-.3993,1.0428],[-.416,1.1753],[-.4241,1.216],[-.4318,1.2347],[-.4384,1.2442],[-.4509,1.2545],[-.4578,1.2563],[-.4428,1.243],[-.4344,1.2318],[-.4293,1.2217],[-.4225,1.1976],[-.4078,1.0815],[-.4045,1.0462],[-.3909,.9467],[-.3828,.9085],[-.3756,.8821],[-.3543,.8176],[-.3246,.7467],[-.2934,.6839],[-.2517,.6107],[-.2482,.5901],[-.2433,.5311],[-.2373,.492],[-.229,.4612],[-.2223,.4444],[-.213,.4262],[-.1979,.4032],[-.1931,.3831],[-.1883,.3705],[-.1633,.3319],[-.1501,.2977],[-.1457,.3508],[-.1432,.3595],[-.1393,.3642],[-.1355,.3657],[-.129,.3655],[-.0767,.3562],[-.0707,.3539],[-.0675,.349],[-.0681,.3402],[-.0713,.3269],[-.0806,.3038],[-.0859,.2865],[-.0986,.2649],[-.0997,.2586],[-.0939,.2368],[-.0931,.2103],[-.0908,.1917],[-.0838,.1701],[-.079,.1624],[-.0722,.1558],[-.0428,.1385],[-.038,.1311],[-.0377,.1272],[-.0393,.1238],[-.0425,.1216],[-.0488,.1213],[-.0574,.124],[-.0673,.1295],[-.0798,.1401],[-.1065,.1712],[-.0618,.0431],[-.056,-7e-4],[-.0647,-.0817],[-.0626,-.085],[-.0553,-.0851],[-.0516,-.0865],[-.0489,-.0895],[-.0478,-.0957],[-.0627,-.1455],[-.0665,-.1506],[-.0744,-.1554],[-.0761,-.1587],[-.1097,-.3524],[-.1183,-.4227],[-.1163,-.4245],[-.1156,-.4471],[-.1208,-.5305],[-.1227,-.5357],[-.1255,-.5354],[-.1274,-.5299],[-.129,-.5039],[-.1319,-.5284],[-.1277,-.6044],[-.1278,-.6287],[-.1295,-.6476],[-.1328,-.6658],[-.1365,-.6764],[-.1408,-.6815],[-.1493,-.685],[-.1506,-.6867],[-.1493,-.6889],[-.1461,-.69],[-.1326,-.6873],[-.1301,-.6894],[-.1289,-.6953],[-.1398,-.9008],[-.1388,-.915],[-.137,-.919],[-.1322,-.9236],[-.1109,-.9371],[-.0927,-.9461],[-.0648,-.9556],[-.0402,-.9612],[-.012,-.9638],[.0166,-.9625],[.0328,-.9602],[.0595,-.9539],[.0832,-.946],[.114,-.932],[.1298,-.9229],[.1347,-.9186],[.1375,-.913],[.1375,-.9016],[.1208,-.7033],[.1237,-.6925],[.1282,-.6879],[.1319,-.6868],[.1355,-.6879],[.139,-.6928],[.1421,-.7135],[.1484,-.7915],[.1513,-.8784],[.1601,-.9701],[.1639,-.9919],[.1673,-.9877],[.1695,-.9815],[.169,-.9604],[.1519,-.7279],[.144,-.6611],[.1428,-.6589],[.1336,-.6743],[.1275,-.6811],[.1217,-.6838],[.1177,-.6834],[.1127,-.6798],[.1093,-.6741],[.1059,-.6633],[.1037,-.6495],[.1022,-.5988],[.1068,-.5299],[.1068,-.4836],[.1023,-.4341],[.0855,-.3336],[.0864,-.3278],[.0883,-.3266],[.0912,-.33],[.0987,-.3486],[.1091,-.3853],[.1047,-.3513],[.1007,-.336],[.0996,-.3202],[.0667,-.1319],[.0655,-.1302],[.0638,-.1314],[.0554,-.1441],[.0491,-.1506],[.0434,-.1519],[.04,-.15],[.0364,-.1446],[.0235,-.1035],[.0226,-.0925],[.0255,-.0872],[.0309,-.0852],[.056,-.0928],[.0591,-.0927],[.0606,-.0906],[.0552,-.0408],[.0521,-.0377],[.0445,-.0378],[.0409,-.0364],[.0388,-.0333],[.0387,-.027],[.0518,.009],[.06,.0497],[.1524,.3143],[.1529,.3181],[.1502,.3298],[.1501,.3603],[.1574,.3867],[.1616,.4167],[.1758,.4402],[.1818,.4471],[.2269,.4738],[.2454,.4879],[.2595,.5012],[.2755,.5215],[.2863,.5439],[.29,.5643],[.288,.5828],[.2818,.5974],[.268,.616],[.2672,.6222],[.2706,.6304],[.2888,.6595],[.3098,.6973],[.3473,.7722],[.37,.8264],[.3908,.8862],[.4046,.9392],[.4116,.9778],[.4264,1.0915],[.4362,1.1828],[.4443,1.2234],[.4519,1.2423],[.4606,1.2534],[.4752,1.2651],[.4902,1.2701],[.5015,1.2703],[.5162,1.2645],[.5264,1.2547],[.5354,1.2413],[.5335,1.249],[.5274,1.2586],[.5186,1.2661]],h:[[[.0808,.1916],[.0853,.1885],[.0863,.1823],[.0839,.1763],[.0796,.1736],[.0759,.1768],[.0747,.1832],[.0763,.1893]],[[-.067,.313],[-.0616,.3134],[-.0548,.3079],[-.0016,.2492],[.0131,.2283],[.0229,.2055],[.027,.1778],[.0307,.1646],[.0462,.1298],[.0462,.1261],[.044,.1233],[.0402,.1218],[-.0036,.1215],[-.0215,.1231],[-.0266,.1269],[-.0338,.1408],[-.0382,.146],[-.0644,.1595],[-.0756,.1712],[-.0811,.1837],[-.0839,.1947],[-.086,.2135],[-.0865,.2377],[-.0904,.2579],[-.089,.2644],[-.0795,.2826],[-.0717,.3063]],[[.0952,.3634],[.0992,.3643],[.1032,.3634],[.1084,.357],[.1094,.3442],[.1084,.3402],[.1062,.3377],[.1029,.3378],[.0996,.3401],[.0915,.3513],[.0903,.3554],[.0909,.3593]],[[.1479,.409],[.1512,.4038],[.1516,.397],[.1489,.3835],[.1435,.3711],[.1388,.3666],[.1346,.3651],[.1231,.3645],[.1173,.3663],[.1149,.3692],[.1148,.3729],[.1242,.3841],[.132,.4026],[.1405,.4095],[.1443,.4103]],[[-.1851,.4089],[-.1817,.4105],[-.1777,.4101],[-.172,.4068],[-.1674,.4017],[-.1618,.3845],[-.1542,.371],[-.1557,.3664],[-.1616,.3648],[-.171,.3651],[-.1751,.3666],[-.1798,.371],[-.1846,.3812],[-.1877,.3946],[-.188,.4036]],[[.2017,.53],[.2025,.5247],[.2012,.5181],[.1878,.4796],[.1742,.4509],[.1583,.4259],[.1533,.4217],[.1384,.4164],[.1309,.4115],[.125,.4047],[.1172,.389],[.0981,.3734],[.0834,.368],[.077,.3689],[.0712,.3722],[.0668,.3792],[.07,.387],[.0932,.4071],[.1307,.4446],[.1702,.4919],[.1931,.5264],[.1977,.5306]],[[.2367,.596],[.2426,.5929],[.2495,.5867],[.2557,.5746],[.2568,.5632],[.2529,.5403],[.2445,.5241],[.2332,.5117],[.2162,.4993],[.2102,.4968],[.2064,.4971],[.204,.4995],[.2038,.5054],[.2121,.5363],[.2214,.5791],[.2276,.5934],[.2327,.5964]],[[.2439,.6207],[.2537,.6106],[.262,.6078],[.2678,.6042],[.2777,.5913],[.2809,.5828],[.2828,.5714],[.2823,.557],[.2799,.5457],[.2735,.5312],[.2647,.5177],[.2414,.4931],[.2091,.4704],[.1991,.4652],[.1935,.4646],[.1911,.4666],[.1907,.4701],[.195,.4775],[.2022,.4831],[.2241,.4955],[.2408,.5084],[.2514,.5211],[.2594,.5374],[.2641,.56],[.2637,.574],[.2577,.5886],[.2362,.6089],[.2352,.6129],[.2371,.6186],[.2403,.6207]],[[-.2417,.6672],[-.2371,.6672],[-.2335,.6625],[-.2083,.5801],[-.1965,.5507],[-.1766,.5125],[-.1503,.4721],[-.1226,.4371],[-.0935,.4051],[-.0584,.3727],[-.056,.3673],[-.0586,.3628],[-.0671,.3614],[-.0879,.3643],[-.1263,.3718],[-.1438,.3768],[-.1496,.3802],[-.1541,.3852],[-.16,.4023],[-.1668,.4114],[-.1788,.4173],[-.1968,.4185],[-.2019,.4222],[-.2071,.4296],[-.2193,.4539],[-.2272,.4775],[-.2317,.4977],[-.2366,.5299],[-.2406,.5768],[-.2387,.5827],[-.2317,.5899],[-.2306,.5955],[-.2442,.6409],[-.2447,.66]],[[-.2222,.666],[-.221,.67],[-.2183,.6732],[-.2078,.6769],[-.1655,.6809],[-.1221,.6823],[-.0414,.6823],[.0798,.6798],[.1423,.6773],[.204,.6727],[.2142,.6689],[.2168,.6655],[.2187,.6591],[.2194,.6398],[.2171,.6041],[.2139,.5908],[.2019,.5639],[.1852,.5342],[.1649,.5035],[.1304,.4615],[.0867,.4172],[.054,.3901],[.0461,.3855],[.006,.3821],[-.0295,.3735],[-.036,.3731],[-.0421,.3754],[-.0496,.381],[-.098,.427],[-.1376,.4741],[-.1608,.5085],[-.1811,.5441],[-.193,.571],[-.2085,.6159],[-.2215,.6594]],[[-.2671,.7759],[-.2636,.7731],[-.2605,.765],[-.2417,.692],[-.2413,.6833],[-.2432,.6798],[-.2465,.6779],[-.2518,.6792],[-.2554,.6842],[-.2643,.7221],[-.2699,.7662],[-.2696,.7727]],[[.2872,.7942],[.2891,.7926],[.29,.7887],[.2898,.7769],[.28,.7173],[.2594,.6401],[.2555,.6322],[.2524,.6296],[.2487,.629],[.2452,.6305],[.2429,.6337],[.2427,.6423],[.2652,.7211],[.2818,.7853],[.284,.7914]]]}],bodyRed:[{o:[[.1998,.5296],[.1972,.529],[.1943,.5263],[.1714,.4919],[.1335,.4463],[.0926,.4052],[.0711,.3868],[.0687,.3831],[.0681,.3791],[.0696,.3754],[.0726,.3724],[.0786,.3696],[.0829,.3693],[.0977,.3744],[.1167,.39],[.1244,.4058],[.1304,.4125],[.1381,.4174],[.1529,.4227],[.1579,.4269],[.1725,.45],[.1863,.4786],[.2003,.5194],[.2014,.5257]],h:[]},{o:[[.2433,.6195],[.2399,.6193],[.2373,.6167],[.2364,.6129],[.2374,.609],[.259,.5886],[.2649,.574],[.2653,.5599],[.2606,.5373],[.255,.5249],[.2453,.5117],[.2272,.4965],[.1978,.4788],[.1924,.4719],[.1919,.4683],[.1935,.466],[.1987,.4663],[.2088,.4713],[.2429,.4956],[.2656,.5206],[.273,.5323],[.2791,.5469],[.2812,.5583],[.2816,.5703],[.2799,.5819],[.2768,.5904],[.2673,.6034],[.253,.6096]],h:[]},{o:[[.0647,.6529],[.059,.6494],[.0547,.6442],[.0526,.6382],[.0536,.6321],[.0569,.6264],[.0619,.6224],[.0683,.6209],[.0748,.6219],[.0787,.6239],[.083,.6287],[.0855,.6347],[.0853,.6409],[.0824,.6466],[.0775,.6509],[.0713,.6532]],h:[]},{o:[[-.0945,.6571],[-.1008,.655],[-.106,.6505],[-.1091,.6446],[-.1094,.6402],[-.1076,.6338],[-.1039,.6282],[-.0985,.6245],[-.092,.6234],[-.0858,.6256],[-.0806,.6301],[-.0775,.6361],[-.0771,.6406],[-.0786,.6471],[-.0824,.6526],[-.0879,.6562]],h:[]},{o:[[-.2405,.6664],[-.2425,.6641],[-.2435,.66],[-.243,.6409],[-.2294,.5954],[-.2304,.5896],[-.2374,.5824],[-.2394,.5767],[-.2356,.5321],[-.2266,.4796],[-.2189,.4559],[-.207,.4314],[-.202,.4239],[-.1972,.42],[-.1793,.4187],[-.1671,.4129],[-.1598,.4042],[-.1528,.3852],[-.1442,.3782],[-.129,.3736],[-.0883,.3655],[-.0676,.3627],[-.0593,.3638],[-.0574,.3666],[-.059,.3718],[-.0957,.406],[-.1231,.4362],[-.1507,.4713],[-.1774,.5116],[-.2002,.556],[-.2115,.5855],[-.2336,.6595],[-.2365,.665]],h:[]},{o:[[-.221,.6659],[-.2202,.6594],[-.2073,.6158],[-.1918,.5709],[-.1798,.5441],[-.1595,.5085],[-.1363,.474],[-.0967,.4269],[-.05,.3825],[-.0426,.3769],[-.0365,.3744],[-.03,.3745],[.0078,.3836],[.0457,.3866],[.0536,.391],[.0863,.4182],[.1284,.4607],[.1644,.5045],[.1834,.5332],[.2001,.563],[.2123,.5898],[.2161,.6053],[.2182,.6411],[.2172,.6602],[.2136,.6679],[.2034,.6715],[.1417,.6761],[.0792,.6786],[-.0421,.6811],[-.1228,.6811],[-.1662,.6796],[-.2085,.6755],[-.2169,.6728],[-.2197,.6699]],h:[[[.1056,.6503],[.1087,.6548],[.1131,.6538],[.1221,.6366],[.1247,.6341],[.128,.6338],[.1327,.637],[.1419,.6519],[.145,.654],[.1481,.6536],[.1517,.6468],[.1528,.6287],[.1549,.6256],[.1582,.6243],[.1615,.6254],[.1641,.6284],[.1771,.6519],[.1802,.6544],[.1837,.6548],[.188,.6512],[.2016,.6205],[.2015,.6151],[.1976,.6137],[.1879,.6214],[.1794,.6228],[.1732,.6205],[.1624,.6125],[.1541,.6115],[.149,.615],[.144,.6244],[.1397,.6264],[.1288,.6156],[.1238,.6167],[.1174,.6244],[.1143,.6256],[.1114,.6245],[.1061,.6168],[.1032,.6161],[.1007,.618],[.0997,.6237],[.1035,.6366]],[[-.0245,.6589],[-.0192,.6588],[-.0141,.6522],[-.0032,.6248],[-.0027,.6212],[-.0041,.6189],[-.0085,.6196],[-.0167,.6265],[-.0227,.6285],[-.0288,.6272],[-.0386,.619],[-.0418,.6185],[-.0437,.6205],[-.0437,.624],[-.0404,.6322],[-.0287,.6544]],[[.0631,.6624],[.0722,.6634],[.083,.6597],[.0913,.6516],[.0959,.6412],[.0968,.6349],[.0936,.6269],[.0867,.6175],[.079,.6127],[.0672,.6116],[.0581,.6134],[.049,.6204],[.0446,.6282],[.0427,.6372],[.0446,.6461],[.0532,.6569]],[[.0132,.6633],[.0196,.6643],[.0282,.662],[.0355,.6566],[.0389,.6509],[.0389,.6452],[.0307,.633],[.0306,.629],[.0342,.6194],[.032,.6159],[.0287,.6163],[.019,.6229],[.0089,.6179],[.0057,.6182],[.0038,.6207],[.0066,.655],[.0097,.6608]],[[-.0995,.6664],[-.0904,.667],[-.0797,.6632],[-.0729,.657],[-.0674,.6471],[-.0668,.6384],[-.07,.6275],[-.0757,.6204],[-.0857,.615],[-.0974,.6144],[-.1059,.6178],[-.1145,.6259],[-.1194,.6362],[-.1195,.6454],[-.1169,.6517],[-.1095,.6608]],[[-.1496,.6662],[-.143,.6669],[-.1339,.6654],[-.1283,.662],[-.1246,.6565],[-.1237,.6485],[-.1317,.6365],[-.1316,.6326],[-.1281,.6228],[-.1298,.619],[-.1328,.6195],[-.1423,.627],[-.1454,.6269],[-.1522,.6214],[-.155,.6219],[-.1569,.6247],[-.1577,.6566],[-.1548,.6625]],[[-.1723,.6656],[-.1638,.6584],[-.1624,.6546],[-.1629,.6506],[-.1683,.6436],[-.182,.6363],[-.1884,.623],[-.1923,.6217],[-.1953,.6259],[-.1961,.6327],[-.1951,.6562],[-.1937,.6625],[-.1912,.6657],[-.1856,.6678]]]}],bodyYellow:[{o:[[-.1373,-.5709],[-.1495,-.6716],[-.147,-.6749],[-.1441,-.674],[-.1406,-.6691],[-.1365,-.6487],[-.1351,-.6297],[-.135,-.5977]],h:[]},{o:[[.1055,-.4031],[.1051,-.409],[.1088,-.4343],[.1143,-.4932],[.1142,-.525],[.1097,-.5745],[.1085,-.6277],[.1118,-.6606],[.1166,-.6729],[.1209,-.6758],[.1274,-.672],[.1334,-.6624],[.139,-.6476],[.1405,-.634],[.1152,-.4341],[.1098,-.4119]],h:[]},{o:[[.033,-.0931],[.0297,-.0964],[.0306,-.1049],[.0407,-.1376],[.0436,-.1426],[.0463,-.1433],[.052,-.1381],[.0613,-.1223],[.0634,-.1159],[.0627,-.107],[.0609,-.1034],[.0559,-.1001],[.0389,-.0939]],h:[]},{o:[[-.0586,-.0934],[-.0635,-.0944],[-.0666,-.0991],[-.0726,-.1379],[-.0724,-.1414],[-.071,-.1428],[-.0669,-.1378],[-.0563,-.1031],[-.0556,-.0969]],h:[]},{o:[[.0515,-.0122],[.0468,-.0235],[.0464,-.0272],[.048,-.0292],[.0518,-.0279],[.053,-.0246]],h:[]}],geo:{ethiopia:[[{o:[[-.2626,.3449],[-.2681,.3346],[-.274,.3034],[-.2864,.2775],[-.2935,.247],[-.2986,.2426],[-.3149,.2385],[-.323,.2338],[-.3468,.195],[-.3599,.1804],[-.3688,.1428],[-.3718,.1208],[-.375,.1147],[-.3805,.1117],[-.3938,.1143],[-.4006,.113],[-.4061,.1085],[-.4111,.1003],[-.4137,.0913],[-.4139,.07],[-.4229,.0479],[-.4284,.0269],[-.4264,-.0235],[-.4291,-.0379],[-.4353,-.0448],[-.4441,-.0482],[-.468,-.0457],[-.4842,-.0491],[-.4974,-.0813],[-.4964,-.0854],[-.4915,-.0896],[-.4588,-.0979],[-.4422,-.1077],[-.4353,-.1147],[-.4284,-.1274],[-.4189,-.1389],[-.3878,-.1671],[-.3811,-.1797],[-.3663,-.2227],[-.3578,-.2373],[-.3463,-.2498],[-.325,-.2536],[-.316,-.2607],[-.3144,-.2914],[-.3028,-.3098],[-.2974,-.3143],[-.288,-.3164],[-.2473,-.3181],[-.2356,-.3212],[-.1582,-.3715],[-.1282,-.3738],[-.0751,-.3829],[-.0678,-.3829],[-.0614,-.38],[-.0419,-.3575],[-.0341,-.3515],[.0095,-.3321],[.0211,-.3326],[.039,-.3457],[.0478,-.3494],[.0899,-.3464],[.1084,-.3349],[.1514,-.3263],[.1575,-.3225],[.1738,-.3047],[.2061,-.2893],[.2321,-.2832],[.2852,-.2853],[.299,-.2814],[.3726,-.2014],[.4885,-.0862],[.4901,-.0805],[.4861,-.0771],[.428,-.0743],[.244,-.0128],[.2333,-.0075],[.1981,.0196],[.1875,.033],[.1793,.0477],[.1585,.072],[.1537,.0803],[.1472,.1003],[.1545,.1174],[.1531,.1251],[.1474,.1288],[.1379,.1302],[.0971,.1239],[.0909,.1262],[.0881,.1297],[.0844,.159],[.0859,.1684],[.1186,.2144],[.1217,.2232],[.1207,.23],[.1125,.2419],[.0941,.258],[.0805,.2781],[.0492,.3016],[.0304,.3271],[.0171,.3384],[-5e-4,.3458],[-.0189,.3575],[-.0578,.3634],[-.0795,.3623],[-.0969,.368],[-.1167,.3607],[-.1358,.359],[-.1527,.3725],[-.1718,.3809],[-.1786,.3763],[-.1899,.3501],[-.196,.3445],[-.1999,.345],[-.21,.3545],[-.2163,.3571],[-.223,.3558],[-.2334,.3501],[-.2521,.35]],h:[]}],[{o:[[-.2121,.2661],[-.2211,.2527],[-.2316,.2209],[-.2402,.2065],[-.2562,.1917],[-.2822,.1765],[-.3038,.1502],[-.3116,.1328],[-.3244,.0864],[-.3322,.0741],[-.3505,.0549],[-.3564,.0455],[-.3663,.0192],[-.3708,-.0377],[-.3814,-.0787],[-.3801,-.087],[-.3757,-.0951],[-.3453,-.1283],[-.335,-.1422],[-.312,-.1913],[-.289,-.2104],[-.2763,-.2255],[-.2695,-.2382],[-.2632,-.2582],[-.2567,-.266],[-.2151,-.2818],[-.1768,-.308],[-.1478,-.3247],[-.1342,-.3279],[-.0906,-.3307],[-.0824,-.3275],[-.0448,-.3013],[-.0173,-.2864],[.0027,-.2785],[.0293,-.2741],[.0694,-.2764],[.1122,-.2633],[.1432,-.2456],[.1722,-.2345],[.2216,-.2225],[.2657,-.2169],[.2755,-.2103],[.3073,-.1779],[.3482,-.1315],[.3517,-.1233],[.3446,-.1167],[.2512,-.0873],[.2133,-.0726],[.1945,-.0619],[.1479,-.0255],[.0866,.051],[.0512,.0685],[.0261,.0884],[.0116,.1106],[.0012,.145],[-.0013,.1667],[.0014,.2086],[-3e-4,.2197],[-.0288,.2589],[-.0448,.2736],[-.0643,.2826],[-.103,.2868],[-.1438,.2831],[-.1729,.2738],[-.2036,.271]],h:[]}],[{o:[[-.3317,.0156],[-.3449,-.0666],[-.3451,-.0778],[-.3405,-.0878],[-.3089,-.1287],[-.2912,-.1675],[-.2601,-.2019],[-.2362,-.2415],[-.2023,-.2568],[-.1558,-.2881],[-.132,-.2994],[-.1101,-.302],[-.0962,-.3004],[-.0359,-.2654],[.0016,-.25],[.0226,-.2445],[.0672,-.241],[.081,-.2382],[.0966,-.2323],[.1276,-.2135],[.1517,-.2032],[.2474,-.1787],[.2586,-.1706],[.2782,-.1485],[.2817,-.1421],[.278,-.1365],[.2235,-.1156],[.1954,-.1023],[.1771,-.0902],[.1271,-.0492],[.0681,.0239],[.0231,.0507],[-.0071,.0766],[-.0186,.0949],[-.0295,.1266],[-.0339,.1557],[-.0326,.1929],[-.0351,.2066],[-.0537,.2318],[-.0612,.2377],[-.0721,.2424],[-.0935,.2464],[-.1104,.2462],[-.1707,.2361],[-.1826,.2308],[-.198,.2],[-.2087,.1863],[-.2267,.1688],[-.2582,.1461],[-.2698,.1338],[-.2773,.1189],[-.2926,.071],[-.3046,.0528],[-.3241,.0304]],h:[]}],[{o:[[-.0944,.2046],[-.1365,.2013],[-.1474,.1987],[-.1691,.1754],[-.2358,.1209],[-.2443,.1068],[-.2624,.0574],[-.3015,.0078],[-.3142,-.0614],[-.3117,-.0746],[-.2845,-.1148],[-.2682,-.1516],[-.2427,-.182],[-.2186,-.2174],[-.2116,-.2226],[-.186,-.2348],[-.1348,-.2674],[-.1239,-.2722],[-.1125,-.2744],[-.0992,-.2715],[-.0445,-.2416],[.0128,-.2175],[.0291,-.2132],[.0778,-.206],[.1295,-.1748],[.1496,-.1671],[.1979,-.1535],[.2061,-.1478],[.2024,-.144],[.1699,-.1256],[.1216,-.0861],[.102,-.0668],[.0521,-.0028],[-.0041,.0342],[-.0358,.0626],[-.0482,.0832],[-.0628,.1237],[-.0698,.1569],[-.0716,.1928],[-.0806,.2019]],h:[]}],[{o:[[-.115,.1607],[-.1566,.1383],[-.1996,.1114],[-.2103,.1021],[-.2172,.09],[-.2346,.0455],[-.2748,-.0045],[-.2788,-.0181],[-.2845,-.0538],[-.2813,-.067],[-.2603,-.1021],[-.2468,-.1353],[-.2048,-.1923],[-.1961,-.1997],[-.175,-.2103],[-.1298,-.2386],[-.1194,-.2436],[-.1111,-.2451],[-.0206,-.2054],[.0156,-.1867],[.0724,-.1741],[.1203,-.1424],[.1241,-.1359],[.1192,-.128],[.0855,-.0935],[.034,-.0276],[-.0255,.0138],[-.064,.05],[-.0765,.0732],[-.1071,.1531],[-.1111,.1593]],h:[]}],[{o:[[-.1282,.1115],[-.172,.0917],[-.1847,.0823],[-.2083,.031],[-.2474,-.0149],[-.2521,-.0284],[-.2549,-.0472],[-.2526,-.0583],[-.2363,-.0901],[-.2248,-.1216],[-.1905,-.1691],[-.182,-.1766],[-.1198,-.2121],[-.1113,-.2138],[-.0983,-.2106],[-.0366,-.1849],[.0158,-.1551],[.061,-.1459],[.0702,-.1396],[.0732,-.1309],[.07,-.1233],[.0467,-.0892],[.0173,-.0527],[-.0455,-.0062],[-.0877,.0343],[-.0978,.0508],[-.1189,.1038],[-.1236,.11]],h:[]}],[{o:[[-.1429,.068],[-.1504,.0652],[-.157,.0596],[-.179,.0177],[-.2153,-.0216],[-.2214,-.0343],[-.2221,-.0456],[-.2022,-.1066],[-.1755,-.1443],[-.167,-.1521],[-.1154,-.1812],[-.1071,-.1819],[-.0964,-.1787],[-.0532,-.1583],[-.008,-.1301],[.0235,-.1178],[.0263,-.1138],[.0198,-.1016],[-.0021,-.0752],[-.0656,-.0243],[-.1079,.0166],[-.1195,.0325],[-.1337,.0641],[-.1377,.0674]],h:[]}]],kenya:[[{o:[[-.3447,.4673],[-.3653,.4546],[-.391,.4294],[-.3969,.4215],[-.3978,.4126],[-.3915,.3895],[-.387,.381],[-.3787,.372],[-.3622,.3625],[-.3578,.3571],[-.3568,.3506],[-.36,.3344],[-.3554,.3132],[-.3393,.2838],[-.3252,.271],[-.311,.2434],[-.3098,.2226],[-.3033,.2022],[-.3002,.1802],[-.3002,.1599],[-.3028,.1507],[-.3156,.1301],[-.3221,.1123],[-.3436,.0976],[-.3503,.0909],[-.3606,.0695],[-.3866,.0404],[-.3945,.0179],[-.4091,-.0045],[-.4102,-.0139],[-.4065,-.0352],[-.4119,-.0843],[-.4088,-.1164],[-.402,-.1224],[-.3699,-.1384],[-.0322,-.3277],[-.0245,-.3364],[-.0217,-.348],[-.022,-.355],[-.0279,-.3679],[-.0282,-.3743],[-.0076,-.3976],[.1238,-.4922],[.135,-.4956],[.1537,-.4911],[.1609,-.4844],[.169,-.4723],[.1827,-.4366],[.1974,-.4143],[.2095,-.3753],[.2288,-.3505],[.2353,-.33],[.2359,-.308],[.2406,-.2945],[.2474,-.2879],[.2579,-.2821],[.282,-.2777],[.2903,-.2729],[.2971,-.2661],[.3034,-.2537],[.3111,-.2464],[.3145,-.2315],[.3244,-.2259],[.3536,-.2154],[.3644,-.2047],[.3732,-.1904],[.3737,-.1835],[.3711,-.1769],[.3208,-.1098],[.3182,-.1006],[.3165,-.0315],[.3166,.2631],[.3184,.2727],[.3222,.2789],[.3558,.3134],[.3983,.3733],[.4028,.3816],[.4021,.3877],[.3969,.3914],[.3897,.3925],[.3603,.389],[.3361,.3902],[.3277,.3949],[.3016,.4173],[.2907,.4198],[.2618,.4088],[.2057,.3822],[.1992,.3755],[.1909,.3609],[.1719,.3414],[.1614,.3379],[.1204,.3446],[.1001,.3455],[.0677,.3547],[.0484,.3535],[.0215,.3566],[-.0961,.4344],[-.1149,.4391],[-.1879,.4413],[-.1964,.4453],[-.2097,.4581],[-.2188,.4605],[-.2324,.4607],[-.2401,.469],[-.245,.4863],[-.2587,.495],[-.2846,.4907]],h:[]}],[{o:[[-.2942,.4305],[-.3158,.4167],[-.3192,.4119],[-.3195,.4067],[-.3051,.3782],[-.2978,.329],[-.2619,.2741],[-.255,.2589],[-.2482,.1982],[-.2472,.1482],[-.2508,.1266],[-.2596,.1044],[-.2682,.0744],[-.2765,.0629],[-.2971,.0438],[-.3202,.0126],[-.3272,-0],[-.335,-.027],[-.3361,-.0596],[-.3346,-.0675],[-.3259,-.0755],[-.2849,-.0941],[-.197,-.1253],[-.1573,-.148],[-.1285,-.171],[-.086,-.2137],[-.0284,-.2492],[-6e-4,-.2736],[.0119,-.2891],[.0202,-.3037],[.0332,-.3497],[.0416,-.3625],[.1086,-.3982],[.1168,-.4007],[.1246,-.3993],[.1404,-.3852],[.1582,-.3539],[.1817,-.3249],[.1933,-.2884],[.2027,-.2718],[.2235,-.2552],[.2642,-.2371],[.2703,-.2304],[.2863,-.2041],[.3124,-.1847],[.3163,-.1794],[.313,-.1688],[.286,-.1285],[.2799,-.1104],[.2752,-.0219],[.2601,.101],[.2622,.1335],[.2738,.2165],[.278,.2871],[.286,.307],[.3087,.3376],[.3086,.3456],[.3013,.3531],[.2896,.3605],[.2814,.3618],[.2706,.359],[.2381,.3448],[.1923,.3039],[.1816,.2987],[.1699,.296],[.1553,.2958],[.0943,.3018],[.0614,.3077],[.0157,.3103],[.0016,.3135],[-.0114,.3195],[-.0626,.3517],[-.1208,.3923],[-.1348,.3958],[-.2011,.4043],[-.2297,.415],[-.2555,.4201],[-.2801,.4329],[-.286,.4333]],h:[]}],[{o:[[-.2739,.3859],[-.2765,.3827],[-.2768,.3751],[-.2705,.3394],[-.232,.2856],[-.2241,.2656],[-.2123,.1775],[-.2112,.1448],[-.2141,.1124],[-.2316,.0576],[-.2447,.0347],[-.2714,.0084],[-.2886,-.0129],[-.2955,-.0331],[-.2936,-.0484],[-.2861,-.0563],[-.2674,-.0666],[-.1876,-.0924],[-.1619,-.1051],[-.1416,-.1186],[-.1148,-.1413],[-.0685,-.187],[-.0094,-.2245],[.0167,-.247],[.0323,-.2662],[.0434,-.2849],[.0502,-.3002],[.0595,-.3323],[.0669,-.3437],[.0763,-.3502],[.0978,-.3602],[.1079,-.3634],[.1131,-.3626],[.1187,-.3576],[.152,-.3127],[.1663,-.2721],[.1752,-.258],[.1859,-.2479],[.2001,-.2385],[.2472,-.2172],[.278,-.1718],[.2761,-.1621],[.2588,-.1334],[.2523,-.1102],[.249,-.0248],[.2304,.0941],[.2317,.132],[.2471,.2213],[.2508,.2895],[.256,.3187],[.249,.3148],[.2041,.2767],[.1912,.2705],[.1704,.2649],[.149,.2648],[.0587,.2766],[.0145,.2804],[-.0097,.2845],[-.023,.2897],[-.1311,.3586],[-.1937,.368],[-.2193,.3748],[-.248,.3857]],h:[]}],[{o:[[-.2296,.3359],[-.2055,.3043],[-.1982,.2892],[-.1858,.2219],[-.166,.1577],[-.1634,.1179],[-.166,.1009],[-.1705,.09],[-.1889,.0679],[-.2013,.042],[-.2166,.0174],[-.2536,-.0218],[-.2577,-.0293],[-.2572,-.0358],[-.2496,-.0419],[-.2364,-.0468],[-.1679,-.0624],[-.1505,-.0702],[-.1342,-.081],[-.0532,-.1634],[-.0313,-.1792],[.0127,-.2039],[.0356,-.2233],[.0551,-.2462],[.0712,-.2731],[.0774,-.2861],[.0883,-.3198],[.0953,-.3259],[.1018,-.3248],[.1235,-.3],[.1386,-.2598],[.148,-.2457],[.1749,-.2242],[.2279,-.1979],[.2382,-.1858],[.245,-.1714],[.2449,-.1631],[.2339,-.1375],[.2252,-.1049],[.2196,-.0244],[.201,.0919],[.2017,.1273],[.2151,.2148],[.2158,.2434],[.2098,.2451],[.1768,.2348],[.1579,.233],[.018,.2476],[-.021,.2534],[-.041,.2612],[-.1359,.3191],[-.1473,.3216],[-.1891,.3231]],h:[]}],[{o:[[-.1588,.2844],[-.1626,.2795],[-.1628,.2713],[-.1532,.2342],[-.1426,.2127],[-.1164,.1719],[-.1082,.152],[-.0987,.0991],[-.0973,.0664],[-.0992,.0543],[-.1032,.0458],[-.1241,.0231],[-.1346,.015],[-.1566,.0065],[-.1667,2e-4],[-.178,-.0116],[-.1801,-.0192],[-.1732,-.0228],[-.1356,-.0285],[-.1171,-.039],[-.1054,-.0518],[-.0678,-.106],[-.0487,-.129],[-.0217,-.1507],[.0184,-.1725],[.0402,-.1879],[.0711,-.2209],[.0957,-.256],[.1015,-.259],[.1142,-.2388],[.1264,-.2267],[.1546,-.2074],[.2056,-.1813],[.2139,-.174],[.2169,-.1665],[.2156,-.1559],[.2003,-.103],[.1944,-.0563],[.1693,.078],[.1688,.1082],[.1788,.1841],[.1778,.1981],[.1724,.2014],[.1152,.2088],[.0669,.2104],[.0195,.2081],[-.0471,.2149],[-.06,.221],[-.1393,.2793],[-.1496,.2843]],h:[]}],[{o:[[-.0608,.1498],[-.0678,.1454],[-.0712,.1386],[-.0674,.0851],[-.0678,.0544],[-.0716,.0352],[-.0828,.0091],[-.0834,4e-4],[-.0531,-.069],[-.037,-.0959],[-.0142,-.1183],[.0444,-.158],[.0831,-.1978],[.0923,-.2036],[.1004,-.2037],[.109,-.2007],[.1795,-.1655],[.1874,-.1561],[.187,-.1435],[.1764,-.1067],[.1682,-.0609],[.159,-.0259],[.1484,.0059],[.1328,.0434],[.1276,.0646],[.128,.0895],[.1426,.1532],[.1434,.1618],[.1417,.1669],[.1314,.172],[.1077,.1737],[.0686,.1689],[.0246,.1565],[-.0304,.1569]],h:[]}],[{o:[[-.0335,.1035],[-.0384,.1002],[-.0418,.0931],[-.0443,.0509],[-.0518,.0095],[-.0281,-.0521],[-.0153,-.0752],[.0012,-.0933],[.0438,-.1271],[.0869,-.1675],[.0951,-.1688],[.1358,-.1567],[.1503,-.1495],[.1556,-.1435],[.1566,-.1336],[.1398,-.0532],[.1256,-.0177],[.0943,.034],[.0846,.0585],[.0821,.0804],[.0875,.1106],[.0869,.1169],[.0835,.1191],[.0756,.119],[.031,.1087],[-.0173,.1067]],h:[]}]],colombia:[[{o:[[.0777,.4981],[.0521,.4857],[.0417,.4702],[.0345,.4637],[.0104,.4533],[-.022,.4316],[-.0364,.429],[-.0634,.4323],[-.0703,.4312],[-.0752,.4267],[-.0831,.4097],[-.0879,.4066],[-.0989,.4135],[-.1078,.4164],[-.1148,.4157],[-.1211,.4123],[-.1466,.3928],[-.1526,.3853],[-.1589,.3649],[-.16,.329],[-.162,.323],[-.1856,.313],[-.2036,.2903],[-.2307,.2701],[-.2324,.2643],[-.2295,.2508],[-.2315,.2452],[-.2383,.2458],[-.26,.2651],[-.2635,.2667],[-.2664,.2656],[-.2666,.2579],[-.2573,.2386],[-.2581,.2297],[-.2682,.2137],[-.2865,.2064],[-.2926,.1916],[-.291,.1848],[-.2805,.1659],[-.2677,.1505],[-.2653,.1438],[-.2679,.125],[-.2597,.1008],[-.2685,.0832],[-.2643,.0673],[-.2613,.035],[-.2662,-9e-4],[-.264,-.0073],[-.2555,-.0184],[-.2553,-.0248],[-.2741,-.053],[-.2914,-.0842],[-.3113,-.0905],[-.3254,-.0917],[-.333,-.0973],[-.3414,-.1119],[-.3404,-.1323],[-.3536,-.1402],[-.3575,-.1476],[-.3537,-.1558],[-.3394,-.1701],[-.3088,-.1899],[-.2823,-.2007],[-.2608,-.2229],[-.2354,-.23],[-.223,-.2312],[-.2133,-.2298],[-.2016,-.2224],[-.1949,-.2223],[-.1864,-.2266],[-.1708,-.2389],[-.1465,-.2488],[-.1305,-.2515],[-.1113,-.2612],[-.0906,-.2786],[-.0785,-.3016],[-.0455,-.3211],[-.0402,-.3262],[-.0303,-.3473],[-.0158,-.3581],[-.0112,-.3793],[-.0048,-.3859],[.0044,-.3886],[.0342,-.3908],[.0459,-.3884],[.0699,-.3779],[.0771,-.3783],[.0946,-.3853],[.1175,-.3804],[.1245,-.382],[.1564,-.3987],[.1653,-.4067],[.1665,-.4154],[.1403,-.4588],[.1371,-.4694],[.1428,-.4752],[.1582,-.4788],[.1683,-.4888],[.1741,-.4909],[.1797,-.4855],[.1855,-.4595],[.208,-.3344],[.2092,-.3194],[.208,-.3096],[.1962,-.2785],[.1765,-.2607],[.1726,-.2549],[.1709,-.2455],[.1722,-.2229],[.1745,-.2162],[.1796,-.2117],[.2,-.2051],[.2189,-.2058],[.2223,-.2039],[.2241,-.1979],[.2221,-.1913],[.2177,-.1863],[.2089,-.1831],[.1942,-.1812],[.1868,-.1761],[.1848,-.159],[.1876,-.1474],[.1928,-.143],[.1997,-.1412],[.2218,-.1432],[.2677,-.142],[.2863,-.1352],[.301,-.139],[.3196,-.1239],[.3281,-.1214],[.3357,-.1261],[.347,-.142],[.3497,-.1512],[.3506,-.1663],[.3536,-.1709],[.3576,-.169],[.3584,-.1626],[.3401,-.1031],[.3118,-.0727],[.3132,-.0665],[.3288,-.0505],[.3323,-.0421],[.3294,-.0334],[.3132,-.0091],[.3079,.0068],[.3041,.0284],[.3057,.0679],[.3251,.1114],[.326,.1182],[.3233,.1244],[.318,.1287],[.309,.1307],[.2583,.1233],[.2363,.1249],[.2149,.1221],[.2045,.1274],[.1756,.1616],[.1664,.1691],[.134,.1779],[.1078,.1732],[.0804,.1754],[.0634,.1738],[.0566,.1754],[.0286,.2062],[.0277,.2183],[.0332,.2389],[.0327,.248],[.0169,.2724],[.0083,.2947],[-.0024,.3038],[-.0161,.3071],[-.019,.3094],[-.0178,.3175],[-.0046,.3405],[.0033,.3811],[.0207,.4101],[.027,.4174],[.0425,.4284],[.0581,.4498],[.0915,.4625],[.104,.4738],[.1048,.4829],[.0999,.4909],[.0896,.4966]],h:[]}],[{o:[[-.0928,.3494],[-.0983,.3468],[-.1018,.3422],[-.108,.3079],[-.1166,.2909],[-.129,.2791],[-.1542,.2653],[-.1711,.2507],[-.1784,.2415],[-.1867,.2219],[-.1932,.2118],[-.2171,.1925],[-.2222,.1861],[-.2232,.1783],[-.2191,.1579],[-.2153,.1023],[-.2196,.0689],[-.2206,.0346],[-.2247,.0114],[-.2218,-.0117],[-.2232,-.0261],[-.2309,-.0435],[-.252,-.0704],[-.2711,-.1007],[-.2799,-.1084],[-.3011,-.1179],[-.3072,-.1229],[-.3109,-.1347],[-.3109,-.1497],[-.3015,-.1612],[-.2702,-.1786],[-.2407,-.2025],[-.2277,-.2052],[-.2032,-.1991],[-.1866,-.2003],[-.1529,-.2188],[-.1183,-.2288],[-.0969,-.2394],[-.0738,-.2575],[-.0533,-.2832],[-.0289,-.2976],[-.0194,-.3055],[.0172,-.3514],[.0234,-.3561],[.0361,-.3564],[.0581,-.3481],[.07,-.346],[.0986,-.3479],[.1273,-.3459],[.1508,-.3493],[.1582,-.3485],[.1633,-.3433],[.1663,-.335],[.1666,-.314],[.1612,-.2983],[.1426,-.2698],[.1375,-.2462],[.1378,-.2141],[.145,-.184],[.1451,-.1546],[.1472,-.1375],[.151,-.1261],[.1574,-.116],[.1757,-.1004],[.2004,-.0915],[.2433,-.086],[.249,-.0838],[.2527,-.0796],[.2622,-.0347],[.2541,.0177],[.255,.055],[.2534,.0656],[.2502,.0697],[.2451,.0718],[.2094,.0707],[.1835,.0766],[.166,.0896],[.1436,.1181],[.1322,.1252],[.1206,.1267],[.0911,.1258],[.0488,.1221],[.0325,.1259],[.0183,.1348],[-.0152,.1743],[-.0252,.1985],[-.0344,.2386],[-.0409,.2481],[-.0613,.2685],[-.0691,.2833],[-.0718,.3002],[-.0709,.3175],[-.0668,.3339],[-.0566,.3578],[-.0604,.3586]],h:[]}],[{o:[[-.1023,.2594],[-.135,.2418],[-.1444,.2347],[-.1518,.2257],[-.1649,.2004],[-.1888,.1735],[-.1911,.1649],[-.1919,.1375],[-.1896,.1004],[-.1922,.0381],[-.1958,.0148],[-.1974,-.0142],[-.2011,-.0308],[-.2114,-.0524],[-.2356,-.0811],[-.2543,-.1095],[-.2661,-.1216],[-.287,-.1349],[-.289,-.1428],[-.2824,-.1503],[-.2598,-.1632],[-.234,-.1832],[-.2259,-.1842],[-.1981,-.1794],[-.1813,-.1812],[-.1678,-.1862],[-.1428,-.2008],[-.1104,-.2098],[-.0929,-.2176],[-.0613,-.2409],[-.0376,-.268],[-.0054,-.2886],[.025,-.3212],[.0332,-.3277],[.0406,-.3287],[.0684,-.3241],[.1021,-.3263],[.1375,-.3228],[.1416,-.3199],[.1422,-.3134],[.1225,-.2786],[.1154,-.2453],[.1158,-.2122],[.1222,-.1766],[.1236,-.1441],[.1266,-.1247],[.1376,-.1008],[.1577,-.0789],[.19,-.0634],[.2197,-.0559],[.2257,-.0507],[.2289,-.0328],[.222,.0348],[.2154,.0406],[.1781,.048],[.1649,.0536],[.1494,.0653],[.13,.0896],[.1212,.0953],[.0949,.0967],[.0516,.0938],[.0281,.099],[.0132,.1066],[-.0073,.1246],[-.0382,.1635],[-.0458,.1784],[-.0606,.2212],[-.0652,.2292],[-.0927,.2582],[-.0972,.2603]],h:[]}],[{o:[[-.1091,.2191],[-.1222,.2104],[-.1367,.1889],[-.1592,.1659],[-.1644,.1558],[-.1676,.129],[-.1656,.0324],[-.1728,-.0188],[-.1825,-.0484],[-.1917,-.0653],[-.2159,-.0915],[-.2487,-.1335],[-.2511,-.1383],[-.2504,-.1429],[-.2397,-.1535],[-.2277,-.1602],[-.219,-.1609],[-.1931,-.1574],[-.1687,-.1601],[-.1575,-.1641],[-.1304,-.18],[-.1002,-.1882],[-.0871,-.1941],[-.0533,-.2185],[-.0226,-.2502],[.0071,-.2694],[.0408,-.3007],[.0514,-.303],[.1025,-.3028],[.1054,-.2973],[.0947,-.2573],[.0932,-.227],[.1074,-.1098],[.121,-.0818],[.1417,-.0571],[.1534,-.0485],[.1905,-.0328],[.1985,-.0269],[.2007,-.0151],[.1964,.0081],[.1877,.0166],[.1599,.0233],[.1449,.0306],[.1079,.06],[.0893,.0638],[.0511,.0666],[.0215,.0764],[.0046,.0854],[-.0201,.1062],[-.0585,.1515],[-.0674,.1659],[-.0906,.2147],[-.0991,.2201]],h:[]}],[{o:[[-.1085,.178],[-.1334,.1577],[-.1388,.15],[-.1428,.1389],[-.1445,.1241],[-.1443,.0762],[-.1402,.0302],[-.147,-.0185],[-.1602,-.0622],[-.1693,-.0791],[-.2003,-.1112],[-.2153,-.1294],[-.2175,-.1348],[-.2138,-.1366],[-.1817,-.1319],[-.1542,-.1341],[-.143,-.1384],[-.1184,-.1539],[-.0822,-.1664],[-.06,-.1814],[-.0295,-.2076],[-.0074,-.231],[.0226,-.2515],[.0477,-.275],[.0576,-.2785],[.0676,-.277],[.0717,-.2739],[.0733,-.269],[.0718,-.2201],[.0799,-.1642],[.085,-.1102],[.089,-.0938],[.1051,-.0616],[.1274,-.0323],[.1382,-.023],[.165,-.0112],[.1676,-.0081],[.1354,.0057],[.0927,.0322],[.0503,.0419],[.0127,.0573],[-.0021,.0655],[-.038,.0961],[-.0813,.1452],[-.1006,.1748],[-.1043,.178]],h:[]}],[{o:[[-.1136,.1432],[-.1194,.1344],[-.1218,.1178],[-.1219,.0752],[-.1163,.0342],[-.1201,-.0129],[-.1357,-.0763],[-.1493,-.1022],[-.1293,-.1091],[-.1047,-.1247],[-.0676,-.1413],[-.0125,-.1891],[.011,-.2138],[.0386,-.2324],[.0462,-.235],[.05,-.2268],[.066,-.0915],[.0826,-.0518],[.1017,-.016],[.1038,-.008],[.1027,-.0026],[.0973,.0035],[.0852,.0106],[.0457,.0214],[-.0086,.0465],[-.0453,.0762],[-.1095,.1428]],h:[]}],[{o:[[-.0951,.0937],[-.0982,.0876],[-.099,.0735],[-.0947,.0341],[-.0932,-.0164],[-.1051,-.0727],[-.1044,-.0854],[-.0937,-.0958],[-.0654,-.1081],[-.0532,-.1161],[.0234,-.1898],[.0301,-.1925],[.0334,-.1876],[.0359,-.1741],[.044,-.0804],[.0681,-.0184],[.0692,-.0083],[.0639,-.0048],[.0061,.0155],[-.0155,.0257],[-.0604,.0606],[-.0891,.0901]],h:[]}]],costarica:[[{o:[[-.4887,.3861],[-.489,.3809],[-.482,.3758],[-.4619,.3681],[-.4476,.3589],[-.4266,.3535],[-.4213,.349],[-.4174,.3404],[-.4164,.3282],[-.4209,.3099],[-.4156,.3003],[-.4157,.2968],[-.4313,.2816],[-.4543,.2702],[-.4566,.2639],[-.4546,.2524],[-.4557,.2458],[-.4705,.2302],[-.4746,.2194],[-.4698,.184],[-.4528,.1419],[-.4261,.1064],[-.4139,.0867],[-.3987,.0805],[-.366,.0721],[-.342,.07],[-.3155,.0593],[-.3079,.0535],[-.2909,.0332],[-.2596,-.0103],[-.2524,-.012],[-.2392,.012],[-.2261,.0228],[-.2187,.032],[-.2069,.0395],[-.1914,.0579],[-.1969,.0722],[-.1991,.0859],[-.2026,.0917],[-.2087,.0949],[-.2277,.099],[-.2628,.114],[-.2874,.1438],[-.2915,.16],[-.2898,.1662],[-.2866,.1678],[-.2529,.1636],[-.2462,.1612],[-.2256,.1484],[-.2049,.1298],[-.1724,.1084],[-.1512,.1037],[-.1436,.0984],[-.1357,.0785],[-.1154,.0483],[-.1157,.0393],[-.1241,.0222],[-.1243,.0127],[-.1189,.0021],[-.1042,-.0144],[-.0837,-.0269],[-.0518,-.0308],[-.0096,-.0414],[.0147,-.0511],[.0302,-.0691],[.0574,-.0781],[.0897,-.0937],[.119,-.1167],[.1338,-.1246],[.181,-.1738],[.1886,-.1886],[.1868,-.2071],[.1934,-.2317],[.184,-.248],[.1778,-.2712],[.1598,-.2867],[.1547,-.2948],[.1534,-.3016],[.1571,-.3097],[.1983,-.3497],[.2094,-.3537],[.2268,-.3529],[.2364,-.3546],[.2735,-.3709],[.2803,-.3708],[.2855,-.3666],[.2875,-.3525],[.2812,-.3268],[.2707,-.317],[.2494,-.306],[.2418,-.2963],[.2346,-.2815],[.2345,-.2774],[.2385,-.2728],[.2588,-.2666],[.2675,-.2698],[.2804,-.2864],[.3132,-.3002],[.318,-.3048],[.3286,-.3235],[.3396,-.3497],[.3389,-.3563],[.33,-.3704],[.3301,-.3769],[.3359,-.3845],[.3478,-.3929],[.3549,-.3941],[.3634,-.3818],[.3847,-.3649],[.404,-.3553],[.4114,-.3489],[.4158,-.3405],[.4178,-.3286],[.4154,-.3042],[.4103,-.2908],[.397,-.2705],[.3954,-.2617],[.4091,-.2368],[.4167,-.2314],[.4428,-.2195],[.4475,-.2146],[.449,-.2079],[.4473,-.2011],[.4416,-.1938],[.3947,-.1641],[.3888,-.1572],[.3864,-.1324],[.3871,-.0552],[.3936,-.0457],[.4097,-.0376],[.409,-.0157],[.4164,-.008],[.4257,-.0076],[.4345,-.0111],[.4655,-.0347],[.4742,-.0378],[.4786,-.0372],[.4837,-.0329],[.4937,-.0199],[.4937,-.0139],[.4866,-.0041],[.4791,.002],[.4506,.008],[.4358,.0157],[.4249,.0339],[.4075,.0467],[.3812,.0795],[.3608,.1121],[.3373,.1229],[.3024,.1626],[.2548,.2256],[.2326,.2629],[.2049,.329],[.1958,.3425],[.1948,.3633],[.1886,.3788],[.1826,.386],[.1768,.3871],[.1738,.3845],[.1722,.3608],[.167,.3535],[.1115,.3318],[.0973,.3303],[.0709,.3472],[.0473,.3454],[.0171,.3532],[.0125,.3579],[.0107,.3692],[.0075,.3753],[-.0168,.3905],[-.0322,.4071],[-.0387,.4065],[-.0496,.402],[-.0563,.402],[-.0852,.4194],[-.1281,.4331],[-.1434,.4272],[-.1863,.3996],[-.2003,.3974],[-.3598,.4551],[-.3751,.462],[-.3914,.4726],[-.398,.4744],[-.4046,.4729],[-.4103,.4686],[-.4219,.4504],[-.4242,.4437],[-.4245,.4279],[-.4347,.4189],[-.4304,.4067],[-.4333,.3988],[-.4394,.3958],[-.4558,.3931],[-.4733,.3968]],h:[]}],[{o:[[-.3752,.3973],[-.3773,.3924],[-.377,.384],[-.3682,.3622],[-.3639,.3407],[-.3616,.3017],[-.3628,.2872],[-.366,.2757],[-.3716,.2651],[-.4006,.2312],[-.4112,.21],[-.4137,.199],[-.4108,.1855],[-.4027,.1656],[-.3804,.1341],[-.3732,.1286],[-.3622,.1249],[-.3467,.1234],[-.3406,.1256],[-.3384,.1318],[-.3392,.165],[-.335,.1838],[-.3248,.2001],[-.3074,.2132],[-.2914,.2178],[-.2769,.2182],[-.2401,.2136],[-.2222,.2069],[-.1984,.1898],[-.1649,.1598],[-.1525,.1523],[-.126,.1414],[-.1096,.1271],[-.0751,.0666],[-.0716,.0479],[-.0732,.0252],[-.0691,.017],[-.0615,.0135],[.0062,-.0037],[.0308,-.0131],[.06,-.0334],[.0907,-.0459],[.1141,-.0579],[.1604,-.0899],[.1912,-.1193],[.223,-.1563],[.2311,-.1762],[.2345,-.2115],[.2391,-.2222],[.2457,-.2246],[.2689,-.2258],[.2826,-.23],[.2928,-.2364],[.3127,-.2541],[.3377,-.2677],[.3503,-.282],[.3695,-.319],[.3729,-.3216],[.3756,-.3208],[.3745,-.3089],[.3587,-.2795],[.3558,-.2608],[.36,-.2425],[.3762,-.2135],[.3783,-.2063],[.3754,-.1999],[.3591,-.1828],[.3523,-.1675],[.3492,-.1403],[.3476,-.0738],[.3515,-.0418],[.3564,-.0309],[.371,-.0091],[.3783,.0102],[.378,.0198],[.3371,.0711],[.2972,.1019],[.2668,.133],[.2311,.1751],[.2107,.2029],[.193,.2317],[.1637,.2946],[.1557,.2962],[.1258,.2838],[.0969,.2801],[.0802,.283],[.0535,.2934],[.0113,.3038],[-.0044,.3096],[-.0146,.3161],[-.038,.3432],[-.0452,.3488],[-.0769,.3591],[-.1017,.374],[-.1149,.379],[-.1239,.3796],[-.1325,.3771],[-.1607,.3583],[-.1737,.3522],[-.19,.3482],[-.2044,.3477],[-.2284,.3517],[-.3109,.3772],[-.3637,.3986],[-.3711,.3996]],h:[]}],[{o:[[-.334,.3515],[-.3341,.2971],[-.3401,.2687],[-.3491,.2518],[-.3764,.2202],[-.3841,.2035],[-.3836,.1879],[-.3739,.1695],[-.371,.1687],[-.3687,.1717],[-.3609,.1979],[-.3523,.2124],[-.3351,.2299],[-.3186,.2399],[-.2956,.2465],[-.2791,.2475],[-.2403,.2418],[-.2132,.2324],[-.1855,.2119],[-.1522,.1815],[-.1398,.1741],[-.1134,.163],[-.0928,.1457],[-.0811,.1299],[-.054,.0817],[-.0454,.0432],[-.0414,.0373],[-.0319,.033],[.0211,.0179],[.0456,.0083],[.0742,-.0101],[.1266,-.0334],[.1731,-.0648],[.2056,-.0957],[.2425,-.1397],[.2514,-.1566],[.2585,-.1869],[.2635,-.1957],[.2974,-.2098],[.3255,-.2318],[.332,-.2323],[.3377,-.2276],[.3434,-.2183],[.3444,-.2102],[.3313,-.1833],[.3268,-.1645],[.3233,-.1323],[.322,-.0607],[.324,-.0434],[.3285,-.0272],[.3475,.0035],[.3487,.0123],[.347,.0187],[.3212,.0513],[.2811,.0834],[.2486,.1158],[.2203,.1479],[.1831,.1971],[.1487,.2558],[.1402,.2589],[.1095,.2552],[.0898,.2565],[.0688,.2619],[.0421,.2725],[-.0091,.2862],[-.0319,.2997],[-.059,.3268],[-.0903,.3371],[-.1153,.3499],[-.1278,.3484],[-.1499,.334],[-.163,.3281],[-.1863,.3219],[-.2006,.3205],[-.2394,.3256],[-.3309,.3531]],h:[]}],[{o:[[-.3049,.3137],[-.3089,.2827],[-.3073,.2754],[-.2805,.2753],[-.2515,.2708],[-.2077,.258],[-.1798,.2379],[-.1389,.2011],[-.1041,.1854],[-.0822,.1699],[-.0687,.1555],[-.0575,.1395],[-.0471,.1179],[-.0317,.0933],[-.0238,.066],[-.0179,.0575],[-.0079,.0528],[.0291,.0425],[.0582,.0317],[.087,.0138],[.1369,-.0092],[.1976,-.0499],[.2262,-.0801],[.2625,-.127],[.2705,-.1418],[.2779,-.1669],[.2819,-.1746],[.2923,-.1812],[.3009,-.1806],[.3019,-.1744],[.2975,-.136],[.2955,-.0547],[.3024,-.0215],[.3171,.0053],[.3174,.015],[.3015,.0357],[.265,.0649],[.2059,.1266],[.1741,.1677],[.1328,.2289],[.1251,.232],[.1011,.2321],[.0867,.2345],[.059,.2425],[.0324,.2531],[-.0214,.2667],[-.0442,.2804],[-.0735,.3064],[-.1159,.3199],[-.1261,.3188],[-.1561,.305],[-.1864,.2969],[-.201,.295],[-.2455,.2992],[-.2956,.3143]],h:[]}],[{o:[[-.1768,.2737],[-.1782,.2703],[-.1746,.2646],[-.1288,.2228],[-.1187,.2165],[-.0899,.2047],[-.0678,.1895],[-.0569,.1796],[-.0362,.1521],[-.0253,.1308],[-.0093,.1063],[-.002,.0866],[.0027,.0798],[.0122,.0748],[.0424,.0669],[.0671,.0577],[.0979,.0384],[.1512,.0109],[.2176,-.0345],[.2415,-.06],[.2619,-.0865],[.2682,-.0907],[.2702,-.0465],[.2845,.0061],[.2832,.0157],[.2776,.0224],[.2509,.0442],[.1876,.111],[.1633,.1423],[.1219,.2042],[.1146,.2083],[.0891,.2124],[.0566,.2214],[.0229,.2337],[-.0338,.2469],[-.0564,.2611],[-.0828,.2835],[-.098,.2899],[-.1144,.2927],[-.1232,.2922]],h:[]}],[{o:[[-.1308,.2635],[-.1315,.2597],[-.1289,.2551],[-.1149,.242],[-.0779,.225],[-.0426,.1988],[-.0166,.1659],[-.0027,.1406],[.0257,.1004],[.059,.0895],[.0832,.0791],[.1115,.06],[.1558,.0357],[.2395,-.0224],[.2452,-.0244],[.2482,-.022],[.2537,-.0037],[.2509,.0083],[.161,.1063],[.1407,.1342],[.1138,.177],[.1077,.1835],[.0998,.1874],[.0417,.2031],[.0146,.2126],[-.0425,.2248],[-.0552,.2317],[-.0939,.262],[-.1043,.2675],[-.1184,.2685]],h:[]}]],taiwan:[[{o:[[.1443,.4991],[.1299,.4984],[.1167,.4927],[.1081,.4841],[.098,.4653],[.0906,.4598],[.0796,.455],[.0398,.445],[.0077,.4289],[-.0065,.4156],[-.028,.3806],[-.038,.3537],[-.0486,.3348],[-.0586,.3213],[-.0747,.3111],[-.0902,.2952],[-.1052,.2627],[-.1255,.2374],[-.1488,.185],[-.1628,.165],[-.1718,.1454],[-.1858,.128],[-.1992,.0973],[-.2275,.0522],[-.2392,.0156],[-.2435,-.0262],[-.2399,-.0627],[-.256,-.1102],[-.2599,-.1291],[-.2604,-.1588],[-.2381,-.173],[-.2323,-.2063],[-.2235,-.2388],[-.213,-.2629],[-.2114,-.2794],[-.1885,-.3163],[-.1798,-.3244],[-.1625,-.3325],[-.1442,-.3444],[-.1257,-.3618],[-.1119,-.3845],[-.0935,-.4311],[-.0935,-.4652],[-.0884,-.481],[-.084,-.4851],[-.0704,-.4852],[-.0577,-.4888],[-.0539,-.4854],[-.0419,-.4545],[-.0412,-.3731],[-.0199,-.3121],[5e-4,-.2766],[.0372,-.2431],[.0458,-.2208],[.0687,-.1922],[.0833,-.1569],[.0977,-.1344],[.103,-.1004],[.1169,-.0674],[.1317,.017],[.1546,.098],[.1595,.1243],[.158,.1387],[.1591,.1483],[.1706,.1746],[.196,.208],[.204,.2461],[.2145,.2617],[.221,.2797],[.2213,.2969],[.2122,.3164],[.21,.3513],[.2125,.3656],[.2187,.3785],[.2311,.3941],[.2559,.4151],[.254,.4198],[.24,.4269],[.2333,.4444],[.229,.4493],[.1834,.4634],[.1526,.4947]],h:[]}],[{o:[[.1436,.4269],[.1344,.4259],[.1033,.4098],[.056,.3991],[.0363,.3909],[.0258,.382],[.0131,.3617],[-2e-4,.331],[-.0129,.3105],[-.0268,.2932],[-.0493,.2752],[-.0567,.2664],[-.0686,.2406],[-.0876,.2123],[-.108,.1665],[-.1486,.1037],[-.1614,.0782],[-.1883,.0351],[-.1961,.0151],[-.2026,-.0257],[-.2021,-.0698],[-.2174,-.1175],[-.2183,-.1327],[-.2033,-.158],[-.1966,-.1914],[-.1884,-.2164],[-.1647,-.2712],[-.1515,-.2876],[-.1183,-.3111],[-.0814,-.3483],[-.0784,-.347],[-.0745,-.3407],[-.0562,-.2944],[-.037,-.261],[-.0248,-.2459],[.0035,-.2192],[.0149,-.1984],[.0365,-.1719],[.0656,-.1168],[.0718,-.0858],[.0817,-.0537],[.0899,.0308],[.1111,.115],[.1166,.1634],[.1282,.1922],[.1519,.2289],[.1607,.2614],[.1698,.2852],[.1632,.357],[.1677,.3833],[.1773,.409],[.1737,.4132]],h:[]}],[{o:[[.1381,.3971],[.1094,.3871],[.0696,.3772],[.0528,.3689],[.0444,.3611],[.0354,.3471],[.0227,.3188],[.0119,.3026],[-.007,.2795],[-.037,.2515],[-.0477,.2302],[-.0679,.1998],[-.0881,.1565],[-.1286,.0957],[-.1453,.0639],[-.1687,.027],[-.1752,.0116],[-.1816,-.0241],[-.1824,-.0712],[-.1955,-.1146],[-.1957,-.1271],[-.1842,-.152],[-.1778,-.183],[-.1686,-.2102],[-.1474,-.2583],[-.1348,-.2729],[-.0898,-.3061],[-.0839,-.3035],[-.0743,-.2808],[-.0516,-.2437],[-.0165,-.2094],[-.0027,-.1876],[.018,-.1632],[.0469,-.1106],[.0625,-.0472],[.0698,.0402],[.0882,.1179],[.0945,.166],[.1081,.2017],[.1319,.2409],[.144,.2872],[.1445,.2985],[.138,.3518],[.1423,.3897],[.1413,.3948]],h:[]}],[{o:[[.1089,.3609],[.1014,.3613],[.0879,.358],[.0749,.3522],[.0657,.3454],[.0586,.3362],[.0458,.3106],[.0349,.2944],[.0091,.264],[-.0173,.2398],[-.0477,.191],[-.0699,.1459],[-.111,.0854],[-.1254,.0578],[-.1498,.0188],[-.1556,.0057],[-.1613,-.0253],[-.162,-.0662],[-.1744,-.1122],[-.1744,-.123],[-.1661,-.1447],[-.1524,-.1959],[-.1317,-.2441],[-.1216,-.2569],[-.1024,-.2691],[-.0973,-.2697],[-.0913,-.2659],[-.0674,-.2304],[-.0338,-.1975],[-.0186,-.1761],[-6e-4,-.1557],[.0297,-.1012],[.0439,-.0399],[.0512,.0517],[.0674,.1223],[.0734,.1681],[.0876,.2087],[.1115,.2505],[.1194,.2883],[.12,.302],[.1122,.3579]],h:[]}],[{o:[[.0897,.3314],[.0857,.3308],[.0799,.3256],[.0636,.2968],[.047,.2753],[.0238,.2489],[-3e-4,.2253],[-.0309,.1787],[-.0516,.1356],[-.0937,.0755],[-.1363,1e-4],[-.1411,-.0238],[-.143,-.066],[-.1536,-.1102],[-.154,-.1188],[-.1319,-.1939],[-.1145,-.233],[-.1065,-.2412],[-.102,-.2408],[-.0978,-.2374],[-.0787,-.2128],[-.0502,-.1856],[-.0173,-.1455],[.0119,-.093],[.0259,-.0316],[.0328,.0586],[.0463,.1226],[.0495,.1515],[.0553,.18],[.0667,.2141],[.0883,.2517],[.0938,.2675],[.0969,.3017],[.0937,.3251]],h:[]}],[{o:[[.0716,.2697],[.0169,.212],[-.0115,.1698],[-.0325,.1268],[-.0773,.0653],[-.1177,-.0059],[-.1218,-.0248],[-.1238,-.0628],[-.1333,-.1026],[-.1342,-.1165],[-.1285,-.1417],[-.1162,-.1806],[-.1095,-.1956],[-.1021,-.2038],[-.095,-.2015],[-.0687,-.1766],[-.0367,-.1388],[-.0057,-.0845],[.0088,-.021],[.0152,.0686],[.0259,.121],[.0357,.1842],[.0473,.2207],[.0691,.2605]],h:[]}],[{o:[[.0097,.1624],[.0028,.1525],[-.0136,.1181],[-.06,.0569],[-.1009,-.0142],[-.1037,-.0282],[-.1057,-.063],[-.1143,-.0982],[-.1159,-.1124],[-.1139,-.1265],[-.1065,-.1519],[-.1006,-.1666],[-.096,-.1711],[-.0899,-.17],[-.083,-.1647],[-.0525,-.129],[-.0226,-.0741],[-.0084,-.0126],[-.003,.0733],[.0068,.126]],h:[]}]]},sea:[[{o:[[.1799,.642],[.1531,.6461],[.1303,.6461],[.0881,.6389],[.0603,.6312],[.0407,.6212],[-.0038,.5904],[-.0672,.5595],[-.0874,.5451],[-.1061,.5282],[-.1427,.4817],[-.177,.4245],[-.215,.3783],[-.2568,.3098],[-.2824,.2585],[-.3597,.1237],[-.3708,.095],[-.3797,.0606],[-.3872,.0184],[-.395,-.0498],[-.4071,-.1091],[-.411,-.1409],[-.4096,-.18],[-.3984,-.2254],[-.3695,-.2754],[-.3476,-.3425],[-.3312,-.3739],[-.2991,-.4176],[-.2564,-.456],[-.2456,-.47],[-.2392,-.4864],[-.2249,-.5448],[-.2077,-.5758],[-.1861,-.5995],[-.1606,-.6182],[-.1363,-.6286],[-.0933,-.6398],[-.0644,-.6448],[-.0439,-.6453],[-.0127,-.6405],[.0128,-.633],[.0321,-.6223],[.0516,-.6066],[.068,-.5877],[.0797,-.5687],[.0884,-.5438],[.1024,-.4828],[.1062,-.4558],[.1082,-.4114],[.1125,-.3918],[.1228,-.3722],[.153,-.3371],[.1724,-.3094],[.2025,-.2599],[.2314,-.2004],[.2547,-.1243],[.2712,-.0406],[.3044,.0909],[.3117,.1094],[.3325,.146],[.3562,.2077],[.3696,.2545],[.3797,.3147],[.3981,.3547],[.4048,.3781],[.4098,.4185],[.4035,.4608],[.3929,.4898],[.3718,.5192],[.3406,.5534],[.3157,.5732],[.2681,.5963],[.22,.6297],[.2037,.6363]],h:[]}],[{o:[[.1687,.5903],[.1485,.5929],[.128,.5923],[.1014,.5876],[.0805,.5807],[.0612,.5697],[.0268,.5435],[-.0411,.5118],[-.0724,.485],[-.1009,.4469],[-.1311,.3927],[-.1703,.3476],[-.2085,.2848],[-.235,.2315],[-.3104,.1007],[-.3211,.0742],[-.3297,.042],[-.3367,-.0052],[-.3411,-.0557],[-.3528,-.1057],[-.3572,-.1373],[-.3569,-.1719],[-.35,-.2001],[-.3216,-.2478],[-.2985,-.3193],[-.2795,-.3543],[-.2542,-.3864],[-.2095,-.4207],[-.1968,-.4357],[-.1906,-.4521],[-.1784,-.5137],[-.1654,-.5417],[-.1505,-.5586],[-.1323,-.5716],[-.1119,-.5799],[-.0775,-.589],[-.0437,-.5917],[-.0113,-.5841],[.0023,-.5767],[.0145,-.5665],[.0249,-.5545],[.0326,-.541],[.0502,-.4744],[.053,-.4494],[.054,-.4031],[.062,-.3707],[.0756,-.343],[.1135,-.2998],[.1461,-.249],[.1827,-.176],[.206,-.0999],[.2202,-.0247],[.2563,.1175],[.2629,.1339],[.2829,.1685],[.3068,.2301],[.32,.277],[.3238,.3332],[.3461,.3715],[.3539,.3944],[.356,.4237],[.3494,.4542],[.3375,.4755],[.3101,.507],[.2876,.5265],[.2397,.5488],[.1997,.5787],[.1858,.5855]],h:[]}],[{o:[[.1549,.5414],[.1281,.542],[.1006,.534],[.0874,.5257],[.056,.4994],[.0111,.4813],[-.0144,.4682],[-.0399,.4455],[-.0615,.414],[-.0866,.3649],[-.1251,.3232],[-.1648,.2587],[-.1893,.2093],[-.2646,.0785],[-.274,.0562],[-.2817,.0283],[-.2874,-.0121],[-.2903,-.06],[-.3066,-.1319],[-.3076,-.1572],[-.304,-.177],[-.277,-.22],[-.2532,-.2959],[-.2369,-.3272],[-.2136,-.3549],[-.1682,-.3877],[-.1519,-.4092],[-.1421,-.4338],[-.1342,-.4853],[-.1246,-.5097],[-.1164,-.5197],[-.1059,-.5273],[-.0682,-.5395],[-.0506,-.5412],[-.0357,-.5383],[-.023,-.5305],[-.0139,-.5186],[-.0072,-.5001],[.0018,-.4609],[.0046,-.3868],[.0193,-.3405],[.0363,-.3094],[.0676,-.2759],[.0796,-.2596],[.1089,-.2122],[.1359,-.1567],[.1593,-.0806],[.1726,-.0099],[.1988,.0913],[.2089,.1395],[.2148,.1537],[.2377,.1919],[.2686,.2768],[.2711,.301],[.2618,.3369],[.2624,.3513],[.2699,.3639],[.2957,.3887],[.3046,.4083],[.3049,.4235],[.2992,.44],[.2888,.4547],[.2683,.4766],[.2518,.4878],[.2134,.5045],[.1734,.5344]],h:[]}]],taichung:[-.1054,.1875],bodySkin:[{o:[[-.1683,.4033],[.165,.4033],[.1117,.1033],[-.0683,.1033]],h:[]}],text:{\u52C1:{w:1,p:[{o:[[.0675,.0897],[.0834,.091],[.1006,.0924],[.119,.094],[.1384,.0957],[.1587,.0976],[.1799,.0996],[.2019,.1018],[.2248,.1041],[.229,.1045],[.229,.273],[.056,.273],[.048,.301],[.229,.301],[.369,.301],[.392,.301],[.4382,.3614],[.4367,.3622],[.429,.367],[.4281,.3755],[.4267,.3844],[.4248,.3936],[.4223,.4032],[.4194,.4132],[.416,.4235],[.4121,.434],[.4079,.4444],[.4032,.4549],[.3982,.4653],[.3928,.4757],[.387,.486],[.3808,.4961],[.3741,.5058],[.367,.515],[.3594,.5238],[.3514,.5321],[.343,.54],[.3474,.5489],[.3519,.5583],[.3565,.5683],[.3612,.5787],[.3661,.5896],[.371,.601],[.3759,.6126],[.3808,.6241],[.3855,.6354],[.3901,.6466],[.3946,.6576],[.399,.6685],[.4031,.6789],[.4068,.6884],[.41,.6971],[.4128,.7049],[.4151,.7119],[.417,.718],[.561,.67],[.5582,.6649],[.5543,.661],[.5495,.6583],[.5437,.6567],[.5368,.6562],[.529,.657],[.5236,.6528],[.5174,.6481],[.5105,.6429],[.5028,.6372],[.4943,.6311],[.485,.6245],[.4753,.6176],[.4653,.6107],[.4552,.6036],[.445,.5965],[.4346,.5893],[.424,.582],[.4135,.5748],[.4033,.5679],[.3935,.5613],[.384,.5549],[.3748,.5488],[.366,.543],[.3882,.5372],[.4086,.5309],[.4274,.5244],[.4444,.5174],[.4598,.5102],[.4735,.5025],[.4857,.4946],[.4964,.4866],[.5059,.4785],[.5139,.4703],[.5207,.4619],[.526,.4535],[.5302,.4451],[.5333,.4368],[.5355,.4288],[.5367,.4208],[.5368,.4131],[.536,.4055],[.5343,.3982],[.5319,.3914],[.5289,.385],[.5251,.3791],[.5207,.3736],[.5155,.3685],[.5098,.364],[.5037,.3603],[.4973,.3573],[.4947,.3564],[.4998,.3524],[.5079,.3458],[.5165,.3388],[.5255,.3315],[.5345,.3241],[.5432,.3168],[.5516,.3096],[.5597,.3026],[.5675,.2957],[.575,.289],[.5731,.2841],[.5701,.2801],[.566,.277],[.5608,.2748],[.5544,.2734],[.547,.273],[.369,.273],[.369,.1189],[.3766,.1197],[.404,.1225],[.4317,.1254],[.4596,.1283],[.4875,.1314],[.5156,.1345],[.5437,.1377],[.5535,.1388],[.5624,.1644],[.5708,.1919],[.578,.22],[.5843,.2487],[.5898,.278],[.5945,.308],[.5984,.3387],[.6016,.37],[.604,.402],[.6058,.4347],[.6073,.4682],[.6084,.5024],[.6091,.5373],[.6093,.556],[.538,.556],[.529,.584],[.6095,.584],[.6095,.6095],[.6093,.6468],[.6092,.6849],[.6091,.7239],[.6091,.7637],[.609,.8044],[.609,.846],[.788,.83],[.7874,.8261],[.7864,.8226],[.785,.8193],[.7831,.8162],[.7808,.8135],[.778,.811],[.7748,.8088],[.771,.8068],[.7668,.805],[.762,.8034],[.7568,.8021],[.751,.801],[.7503,.7591],[.7497,.7181],[.7491,.6779],[.7486,.6386],[.748,.6001],[.7478,.584],[.792,.584],[.863,.655],[.979,.553],[.9772,.5507],[.9751,.5485],[.9726,.5464],[.9699,.5443],[.9668,.5424],[.9635,.5405],[.9598,.5387],[.9558,.5371],[.9514,.5356],[.9466,.5343],[.9415,.5331],[.936,.532],[.9353,.4815],[.9345,.4339],[.9336,.3892],[.9327,.3476],[.9316,.3088],[.9305,.273],[.9292,.2398],[.9277,.2088],[.926,.18],[.9241,.1534],[.9219,.1291],[.9195,.107],[.9168,.0868],[.9139,.0681],[.9106,.051],[.9071,.0354],[.9032,.0214],[.899,.009],[.8944,-.0022],[.8894,-.0127],[.884,-.0222],[.8781,-.031],[.8718,-.0389],[.865,-.046],[.8561,-.0543],[.8468,-.0617],[.8371,-.0684],[.827,-.0742],[.8165,-.0793],[.8055,-.0835],[.7941,-.087],[.7822,-.0899],[.7699,-.0921],[.7571,-.0937],[.7438,-.0947],[.73,-.095],[.7299,-.084],[.7297,-.0736],[.7294,-.0638],[.7289,-.0546],[.7283,-.046],[.7275,-.038],[.7265,-.0306],[.7251,-.0238],[.7234,-.0175],[.7213,-.0118],[.7188,-.0066],[.716,-.002],[.7125,.0029],[.7086,.0076],[.7044,.012],[.6998,.0162],[.6948,.0202],[.6895,.024],[.6837,.0276],[.6773,.0309],[.6704,.034],[.6628,.0369],[.6547,.0396],[.646,.042],[.646,.054],[.6504,.0537],[.655,.0533],[.6597,.053],[.6647,.0527],[.6697,.0523],[.675,.052],[.6803,.0517],[.6856,.0514],[.6909,.0511],[.6961,.0509],[.7013,.0507],[.7065,.0505],[.7115,.0503],[.7161,.0502],[.7204,.0501],[.7243,.0501],[.7278,.05],[.731,.05],[.7346,.0501],[.7379,.0503],[.741,.0508],[.7439,.0513],[.7466,.0521],[.749,.053],[.7513,.0541],[.7536,.0552],[.7558,.0565],[.7579,.0579],[.76,.0594],[.762,.061],[.7671,.0671],[.7718,.0756],[.776,.0862],[.7798,.0992],[.7831,.1145],[.786,.132],[.7886,.1522],[.7909,.1753],[.793,.2015],[.7949,.2307],[.7966,.2628],[.798,.298],[.7993,.3365],[.8004,.3787],[.8015,.4245],[.8024,.474],[.8033,.5272],[.8036,.556],[.7474,.556],[.7467,.5258],[.7452,.4899],[.7431,.4549],[.7404,.4207],[.737,.3874],[.733,.355],[.7281,.3234],[.7221,.2926],[.7149,.2625],[.7066,.2332],[.6971,.2047],[.6865,.177],[.6745,.1501],[.6608,.1239],[.6455,.0985],[.6285,.0739],[.6098,.0501],[.5895,.027],[.5672,.0047],[.5426,-.0169],[.5156,-.0377],[.4864,-.0579],[.4548,-.0773],[.421,-.096],[.411,-.082],[.4326,-.0594],[.4527,-.0364],[.4713,-.013],[.4883,.0109],[.5039,.0352],[.518,.06],[.5308,.0853],[.5424,.1111],[.5445,.1162],[.5232,.1062],[.4949,.0935],[.4643,.0802],[.4315,.0664],[.3965,.052],[.3588,.0369],[.318,.0211],[.2741,.0045],[.2272,-.0129],[.1771,-.0311],[.124,-.05],[.1201,-.0565],[.1157,-.062],[.1108,-.0665],[.1053,-.07],[.0994,-.0725],[.093,-.074],[.027,.087],[.0393,.0878],[.0528,.0887]],h:[]},{o:[[.2456,.6884],[.2482,.6971],[.2506,.7049],[.2525,.7119],[.254,.718],[.399,.673],[.3979,.6707],[.3964,.6686],[.3947,.6666],[.3928,.6648],[.3905,.6631],[.388,.6615],[.3852,.6602],[.382,.6592],[.3785,.6586],[.3747,.6584],[.3705,.6585],[.366,.659],[.3607,.6547],[.3546,.6499],[.3479,.6446],[.3404,.6388],[.3323,.6324],[.3235,.6255],[.3143,.6183],[.3049,.611],[.2954,.6036],[.2857,.5962],[.2759,.5886],[.266,.581],[.2561,.5735],[.2466,.5663],[.2372,.5595],[.2282,.553],[.2195,.5468],[.211,.541],[.2322,.5348],[.2517,.5283],[.2695,.5214],[.2857,.5141],[.3002,.5065],[.313,.4985],[.3243,.4903],[.3344,.482],[.3431,.4736],[.3506,.4652],[.3567,.4566],[.3615,.448],[.3652,.4394],[.3679,.4311],[.3696,.423],[.3704,.4151],[.3702,.4074],[.369,.4],[.367,.3929],[.3643,.3862],[.3609,.38],[.3568,.3742],[.352,.3689],[.3465,.364],[.3405,.3597],[.3343,.3561],[.3277,.3531],[.3209,.3509],[.3139,.3493],[.3065,.3485],[.299,.3485],[.2914,.3496],[.2839,.3516],[.2763,.3547],[.2687,.3588],[.261,.364],[.2605,.3725],[.2595,.3813],[.2581,.3905],[.2563,.4],[.2541,.4098],[.2515,.42],[.2485,.4304],[.2451,.4408],[.2412,.4512],[.2371,.4618],[.2325,.4724],[.2275,.483],[.2221,.4934],[.2163,.5034],[.2101,.513],[.2035,.5221],[.1965,.5308],[.189,.539],[.193,.5479],[.1972,.5574],[.2014,.5674],[.2057,.5779],[.21,.5889],[.2145,.6005],[.2189,.6123],[.2232,.6238],[.2274,.6352],[.2314,.6465],[.2353,.6576],[.239,.6685],[.2391,.6688],[.2353,.6649],[.2305,.662],[.2247,.6602],[.2178,.6596],[.21,.66],[.205,.6554],[.1992,.6504],[.1928,.6449],[.1856,.6389],[.1776,.6324],[.169,.6255],[.1599,.6183],[.1507,.611],[.1414,.6036],[.1319,.5962],[.1223,.5886],[.1125,.581],[.1028,.5735],[.0934,.5662],[.0844,.5593],[.0756,.5526],[.0672,.5461],[.059,.54],[.0798,.5335],[.099,.5266],[.1165,.5194],[.1323,.5118],[.1465,.5038],[.159,.4955],[.17,.487],[.1798,.4784],[.1883,.4699],[.1954,.4613],[.2014,.4527],[.206,.444],[.2095,.4354],[.2121,.4271],[.2136,.419],[.2142,.4111],[.2138,.4034],[.2125,.396],[.2103,.3889],[.2075,.3822],[.204,.376],[.1998,.3702],[.195,.3649],[.1895,.36],[.1835,.3557],[.1773,.3521],[.1708,.3491],[.1639,.3469],[.1569,.3453],[.1495,.3445],[.142,.3445],[.1346,.3456],[.1271,.3476],[.1197,.3507],[.1123,.3548],[.105,.36],[.1048,.3685],[.1041,.3774],[.103,.3867],[.1014,.3964],[.0994,.4065],[.097,.417],[.0942,.4277],[.0909,.4383],[.0874,.449],[.0834,.4597],[.0792,.4703],[.0745,.481],[.0695,.4914],[.064,.5014],[.0581,.511],[.0518,.5201],[.0451,.5288],[.038,.537],[.0417,.5462],[.0454,.5559],[.0493,.5661],[.0531,.5768],[.057,.5879],[.061,.5995],[.065,.6113],[.0688,.6229],[.0726,.6344],[.0763,.6457],[.08,.6569],[.0835,.668],[.0868,.6786],[.0897,.6882],[.0921,.697],[.0942,.7049],[.0958,.7119],[.097,.718],[.2409,.6743],[.2425,.6789]],h:[]},{o:[[.4674,.8469],[.4691,.8455],[.4716,.8436],[.4747,.8411],[.4785,.838],[.4829,.8345],[.4876,.8307],[.4928,.8266],[.4983,.8222],[.5042,.8175],[.5105,.8125],[.5171,.8073],[.5237,.8019],[.5305,.7964],[.5374,.7907],[.5444,.7849],[.5515,.779],[.5585,.7731],[.5653,.7673],[.5719,.7618],[.5782,.7563],[.5842,.7511],[.59,.746],[.5881,.7411],[.585,.7371],[.5807,.734],[.5753,.7318],[.5687,.7304],[.561,.73],[.043,.73],[.035,.758],[.397,.758],[.466,.848],[.4663,.8477]],h:[]}]},\u9999:{w:1,p:[{o:[[.351,-.047],[.3505,-.0494],[.349,-.0521],[.3465,-.055],[.343,-.0581],[.3385,-.0614],[.333,-.065],[.3267,-.0686],[.3199,-.0721],[.3126,-.0754],[.3048,-.0786],[.2964,-.0816],[.2875,-.0845],[.2783,-.0871],[.2689,-.0892],[.2594,-.0909],[.2497,-.0921],[.2399,-.0928],[.23,-.093],[.209,-.093],[.209,.317],[.209,.3532],[.1787,.3385],[.1313,.318],[.0821,.2992],[.031,.282],[.025,.292],[.0461,.3057],[.0666,.3202],[.0865,.3354],[.1059,.3513],[.1247,.368],[.143,.3855],[.1607,.4035],[.1777,.4218],[.1941,.4404],[.2099,.4593],[.225,.4785],[.2395,.498],[.2532,.5176],[.266,.537],[.2779,.5563],[.2888,.5753],[.294,.585],[.051,.585],[.043,.613],[.308,.613],[.433,.613],[.433,.7027],[.4236,.7021],[.3936,.7004],[.3635,.6989],[.3333,.6976],[.3029,.6964],[.2725,.6955],[.2422,.6948],[.2122,.6942],[.1826,.6939],[.1534,.6937],[.1245,.6938],[.096,.694],[.094,.709],[.1209,.7128],[.1481,.717],[.1757,.7215],[.2038,.7263],[.2322,.7315],[.261,.737],[.2899,.7428],[.3188,.7487],[.3475,.7549],[.3761,.7612],[.4046,.7678],[.433,.7745],[.461,.7813],[.4884,.7882],[.5152,.7951],[.5414,.8021],[.567,.809],[.592,.816],[.6161,.823],[.6389,.8299],[.6605,.8367],[.6809,.8436],[.7001,.8503],[.718,.857],[.842,.733],[.8385,.7309],[.8345,.7291],[.8301,.7278],[.8253,.7268],[.8201,.7262],[.8145,.726],[.8084,.7263],[.8019,.7271],[.7949,.7285],[.7874,.7304],[.7794,.7329],[.771,.736],[.7489,.7327],[.7258,.7296],[.7019,.7265],[.677,.7236],[.6512,.7207],[.6245,.718],[.5971,.7154],[.58,.7139],[.58,.613],[.77,.613],[.844,.711],[.8444,.7107],[.8456,.7098],[.8475,.7083],[.8502,.7061],[.8537,.7034],[.858,.7],[.8629,.6962],[.8681,.6921],[.8738,.6876],[.8798,.6829],[.8862,.6778],[.893,.6725],[.9001,.6669],[.9072,.6612],[.9145,.6554],[.9219,.6494],[.9294,.6433],[.937,.637],[.9446,.6307],[.9519,.6246],[.959,.6185],[.9659,.6126],[.9726,.6067],[.979,.601],[.9782,.5984],[.977,.5961],[.9755,.594],[.9737,.5921],[.9715,.5904],[.969,.589],[.9663,.5878],[.9633,.5868],[.9603,.586],[.957,.5854],[.9536,.5851],[.95,.585],[.58,.585],[.58,.5597],[.6127,.5592],[.6462,.5574],[.6777,.5543],[.7069,.55],[.734,.5445],[.7591,.538],[.7824,.5308],[.804,.523],[.8238,.5145],[.8418,.5053],[.858,.4955],[.8725,.4853],[.8855,.4748],[.8969,.4642],[.9067,.4535],[.9149,.4426],[.9215,.4315],[.9267,.4205],[.9306,.4097],[.9331,.3992],[.9344,.3891],[.9343,.3791],[.933,.3695],[.9305,.3604],[.9269,.3521],[.9223,.3445],[.9166,.3377],[.9098,.3317],[.902,.3265],[.8933,.3223],[.8839,.3194],[.8738,.3179],[.8629,.3176],[.8513,.3187],[.839,.321],[.8301,.3314],[.8206,.3418],[.8105,.3524],[.7999,.363],[.7887,.3737],[.777,.3845],[.7648,.3953],[.7523,.406],[.7395,.4166],[.7263,.4272],[.7128,.4376],[.699,.448],[.685,.4582],[.6709,.4682],[.6569,.4779],[.6428,.4873],[.6287,.4965],[.6145,.5055],[.6004,.5141],[.5866,.5222],[.58,.5259],[.58,.378],[.5796,.3768],[.5784,.3753],[.5764,.3735],[.5736,.3713],[.5699,.3688],[.5655,.366],[.5603,.363],[.5545,.3601],[.548,.3573],[.5408,.3544],[.533,.3517],[.5245,.349],[.5153,.3466],[.5056,.3446],[.4951,.343],[.4841,.3419],[.4723,.3412],[.46,.341],[.433,.341],[.433,.5122],[.4183,.4963],[.3854,.4659],[.3494,.4371],[.31,.41],[.2681,.3845],[.2325,.3651],[.359,.317],[.652,.317],[.715,.387],[.846,.288],[.8445,.286],[.8427,.2839],[.8406,.2819],[.8382,.2798],[.8355,.2777],[.8325,.2755],[.8292,.2734],[.8254,.2716],[.8214,.2699],[.8169,.2684],[.8122,.2671],[.807,.266],[.807,-.058],[.8064,-.0594],[.8047,-.0611],[.8019,-.063],[.7979,-.0651],[.7928,-.0674],[.7865,-.07],[.7795,-.0726],[.7721,-.0752],[.7642,-.0776],[.7561,-.08],[.7475,-.0823],[.7385,-.0845],[.7294,-.0865],[.7206,-.0881],[.7119,-.0894],[.7034,-.0903],[.6951,-.0908],[.687,-.091],[.662,-.091],[.662,-.02],[.351,-.02]],h:[[[.351,.164],[.662,.164],[.662,.289],[.351,.289]],[[.662,.008],[.662,.136],[.351,.136],[.351,.008]]]}]},ETHIOPIA:{w:3.357,p:[{o:[[.469,-.002],[.4532,-.0021],[.435,-.0022],[.4145,-.0025],[.3917,-.0029],[.3665,-.0034],[.339,-.004],[.208,-.005],[.1783,-.0048],[.1487,-.0043],[.119,-.0035],[.0893,-.0023],[.0597,-8e-4],[.03,.001],[.0302,.0168],[.0301,.0429],[.0297,.0793],[.0291,.1259],[.0282,.1828],[.027,.25],[.0261,.2894],[.0253,.3257],[.0248,.3588],[.0243,.3887],[.0241,.4154],[.024,.439],[.0242,.4841],[.0248,.5282],[.0257,.5713],[.0271,.6132],[.0289,.6541],[.031,.694],[.119,.697],[.1664,.6988],[.2099,.7003],[.2495,.7015],[.2852,.7023],[.3171,.7028],[.345,.703],[.3672,.7029],[.3892,.7024],[.411,.7017],[.4326,.7008],[.4539,.6995],[.475,.698],[.4762,.6908],[.4772,.6832],[.478,.6753],[.4786,.6669],[.4789,.6581],[.479,.649],[.4789,.6435],[.4788,.6369],[.4785,.6292],[.4781,.6206],[.4776,.6108],[.477,.6],[.4764,.5897],[.4759,.5802],[.4755,.5715],[.4752,.5636],[.4751,.5564],[.475,.55],[.4546,.546],[.4334,.5428],[.4115,.5403],[.3888,.5384],[.3653,.5374],[.341,.537],[.211,.536],[.2095,.5208],[.2082,.5064],[.2072,.493],[.2066,.4804],[.2061,.4688],[.206,.458],[.2062,.4502],[.2067,.4427],[.2075,.4355],[.2087,.4287],[.2102,.4222],[.212,.416],[.278,.424],[.2831,.4239],[.2889,.4238],[.2955,.4235],[.3029,.4231],[.3111,.4226],[.32,.422],[.333,.421],[.3345,.4109],[.3358,.4004],[.3367,.3897],[.3374,.3788],[.3379,.3675],[.338,.356],[.336,.276],[.3247,.2733],[.3122,.271],[.2985,.2692],[.2836,.268],[.2674,.2672],[.25,.267],[.224,.268],[.2218,.2679],[.2199,.2678],[.2182,.2675],[.2169,.2671],[.2158,.2666],[.215,.266],[.211,.214],[.2111,.2007],[.2114,.1882],[.212,.1765],[.2128,.1656],[.2138,.1554],[.215,.146],[.2323,.1459],[.2493,.1457],[.2662,.1452],[.283,.1447],[.2996,.1439],[.316,.143],[.3219,.1427],[.3282,.1423],[.335,.142],[.3422,.1417],[.3499,.1413],[.358,.141],[.3666,.1407],[.3757,.1404],[.3852,.1403],[.3953,.1401],[.4059,.14],[.417,.14],[.478,.142],[.4786,.1278],[.4791,.1157],[.4795,.1057],[.4798,.098],[.4799,.0924],[.48,.089],[.4797,.0723],[.4788,.0562],[.4773,.0408],[.4751,.0259],[.4724,.0116]],h:[]},{o:[[.93,.636],[.9298,.617],[.9292,.5987],[.9283,.581],[.9269,.564],[.9251,.5477],[.923,.532],[.9124,.5338],[.9026,.5353],[.8935,.5365],[.8852,.5373],[.8777,.5378],[.871,.538],[.824,.539],[.8161,.5389],[.8096,.5387],[.8045,.5383],[.8009,.5377],[.7987,.5369],[.798,.536],[.7974,.5305],[.7969,.5232],[.7965,.5142],[.7962,.5036],[.7961,.4911],[.796,.477],[.7962,.4394],[.7968,.3852],[.7977,.3145],[.7991,.2272],[.8009,.1234],[.803,.003],[.7931,.0015],[.7826,2e-4],[.7715,-8e-4],[.7599,-.0014],[.7477,-.0019],[.735,-.002],[.706,-.002],[.6896,-.0022],[.6736,-.0028],[.658,-.0037],[.6429,-.0051],[.6282,-.0069],[.614,-.009],[.613,-.007],[.6122,-.0045],[.6114,-.0014],[.6107,.0023],[.61,.0066],[.6095,.0115],[.6091,.0166],[.6088,.0216],[.6086,.0264],[.6086,.0311],[.6087,.0356],[.609,.04],[.609,.089],[.61,.179],[.6098,.2394],[.6091,.2993],[.608,.3588],[.6064,.4177],[.6044,.4761],[.602,.534],[.5981,.5355],[.5937,.5368],[.5887,.5377],[.5833,.5384],[.5774,.5389],[.571,.539],[.531,.538],[.5202,.5381],[.5104,.5386],[.5018,.5393],[.4941,.5402],[.4875,.5415],[.482,.543],[.481,.5456],[.4801,.5493],[.4793,.5543],[.4784,.5603],[.4777,.5676],[.477,.576],[.4764,.5852],[.4759,.5948],[.4755,.6048],[.4752,.6151],[.4751,.6259],[.475,.637],[.475,.6529],[.4751,.6672],[.4753,.68],[.4754,.6912],[.4757,.7009],[.476,.709],[.519,.709],[.558,.71],[.614,.71],[.672,.711],[.7201,.7107],[.7652,.7098],[.8073,.7083],[.8462,.7061],[.8821,.7034],[.915,.7],[.928,.7],[.9286,.6888],[.9291,.6778],[.9295,.667],[.9298,.6564],[.9299,.6461]],h:[]},{o:[[1.408,.003],[1.3936,9e-4],[1.3778,-9e-4],[1.3605,-.0022],[1.3418,-.0032],[1.3216,-.0038],[1.3,-.004],[1.2888,-.0041],[1.278,-.0042],[1.2675,-.0045],[1.2573,-.0049],[1.2475,-.0054],[1.238,-.006],[1.2361,.0102],[1.2343,.03],[1.2328,.0535],[1.2313,.0807],[1.2301,.1115],[1.229,.146],[1.2282,.1729],[1.2271,.1977],[1.2257,.2203],[1.2241,.2407],[1.2222,.2589],[1.22,.275],[1.182,.277],[1.1724,.2769],[1.1636,.2766],[1.1555,.276],[1.1482,.2752],[1.1417,.2742],[1.136,.273],[1.1351,.2634],[1.1343,.254],[1.1338,.2447],[1.1333,.2357],[1.1331,.2268],[1.133,.218],[1.133,.2036],[1.1331,.1906],[1.1333,.1787],[1.1334,.1682],[1.1337,.159],[1.134,.151],[1.134,.125],[1.135,.099],[1.1349,.0798],[1.1344,.0622],[1.1338,.0462],[1.1328,.0319],[1.1315,.0191],[1.13,.008],[1.1221,.004],[1.1136,8e-4],[1.1045,-.0018],[1.0949,-.0036],[1.0847,-.0046],[1.074,-.005],[1.0684,-.0049],[1.0624,-.0048],[1.056,-.0045],[1.0491,-.0041],[1.0418,-.0036],[1.034,-.003],[1.025,-.002],[1.0193,-.0014],[1.0143,-9e-4],[1.01,-5e-4],[1.0063,-2e-4],[1.0033,-1e-4],[1.001,0],[.969,-.002],[.9667,.0305],[.9643,.0681],[.962,.1108],[.9597,.1584],[.9573,.2112],[.955,.269],[.9529,.3282],[.9511,.3852],[.9497,.44],[.9488,.4926],[.9482,.5429],[.948,.591],[.948,.6163],[.9481,.639],[.9483,.659],[.9484,.6763],[.9487,.691],[.949,.703],[1.062,.705],[1.0705,.7048],[1.0788,.7042],[1.0868,.7033],[1.0944,.7019],[1.1019,.7001],[1.109,.698],[1.1106,.6833],[1.112,.6679],[1.1133,.6518],[1.1143,.6349],[1.1153,.6173],[1.116,.599],[1.117,.575],[1.1177,.5607],[1.1184,.5473],[1.1193,.5346],[1.1201,.5228],[1.121,.5117],[1.122,.5015],[1.1231,.4915],[1.1244,.4812],[1.126,.4706],[1.1278,.4597],[1.1298,.4485],[1.132,.437],[1.17,.433],[1.1733,.4331],[1.1766,.4332],[1.1799,.4335],[1.1831,.4339],[1.1863,.4344],[1.1895,.435],[1.1927,.4356],[1.1958,.4362],[1.1989,.4368],[1.2019,.4372],[1.205,.4376],[1.208,.438],[1.21,.438],[1.2121,.4632],[1.2139,.4881],[1.2152,.5128],[1.2162,.5371],[1.2168,.5612],[1.217,.585],[1.2169,.6026],[1.2167,.6206],[1.2163,.639],[1.2157,.6579],[1.2149,.6772],[1.214,.697],[1.2219,.6993],[1.2304,.7013],[1.2395,.7033],[1.2491,.705],[1.2593,.7066],[1.27,.708],[1.2809,.7092],[1.2918,.7102],[1.3025,.711],[1.3131,.7116],[1.3236,.7119],[1.334,.712],[1.3428,.7119],[1.3512,.7118],[1.3593,.7115],[1.3669,.7111],[1.3741,.7106],[1.381,.71]],h:[]},{o:[[1.66,.699],[1.6599,.6599],[1.6597,.6208],[1.6592,.5815],[1.6587,.5421],[1.6579,.5026],[1.657,.463],[1.6558,.4122],[1.6548,.3651],[1.654,.3217],[1.6534,.2821],[1.6531,.2462],[1.653,.214],[1.6532,.179],[1.6537,.1441],[1.6545,.1092],[1.6557,.0744],[1.6572,.0397],[1.659,.005],[1.6527,4e-4],[1.6437,-.0033],[1.632,-.0063],[1.6177,-.0083],[1.6007,-.0096],[1.581,-.01],[1.5695,-.01],[1.5591,-.0099],[1.5497,-.0097],[1.5414,-.0096],[1.5342,-.0093],[1.528,-.009],[1.516,-.008],[1.498,-.007],[1.491,-.0072],[1.4834,-.0079],[1.4752,-.009],[1.4664,-.0106],[1.457,-.0126],[1.447,-.015],[1.4488,.0143],[1.4503,.0442],[1.4515,.0747],[1.4523,.1059],[1.4528,.1376],[1.453,.17],[1.4529,.184],[1.4528,.2001],[1.4525,.2182],[1.4521,.2384],[1.4516,.2607],[1.451,.285],[1.45,.343],[1.4488,.3772],[1.4478,.4092],[1.447,.439],[1.4464,.4666],[1.4461,.4919],[1.446,.515],[1.4463,.5479],[1.447,.5807],[1.4483,.6132],[1.45,.6457],[1.4523,.6779],[1.455,.71],[1.4594,.7106],[1.4639,.7111],[1.4685,.7115],[1.4732,.7118],[1.4781,.7119],[1.483,.712],[1.4858,.712],[1.489,.7118],[1.4925,.7116],[1.4963,.7113],[1.5005,.711],[1.505,.7105],[1.5098,.7101],[1.5149,.7098],[1.5203,.7096],[1.5259,.7096],[1.5318,.7097],[1.538,.71],[1.5548,.7091],[1.5703,.7084],[1.5848,.708],[1.598,.7078],[1.6101,.7078],[1.621,.708],[1.66,.708]],h:[]},{o:[[2.153,.449],[2.153,.431],[2.1524,.4191],[2.1519,.4056],[2.1515,.3902],[2.1512,.3732],[2.1511,.3545],[2.151,.334],[2.1509,.3113],[2.1507,.2904],[2.1503,.2715],[2.1497,.2544],[2.1489,.2393],[2.148,.226],[2.145,.193],[2.1425,.1667],[2.1382,.1417],[2.1322,.118],[2.1246,.0957],[2.1151,.0747],[2.104,.055],[2.0986,.0481],[2.0923,.0416],[2.0852,.0352],[2.0773,.0292],[2.0686,.0235],[2.059,.018],[2.0488,.0128],[2.0383,.008],[2.0275,.0035],[2.0163,-7e-4],[2.0048,-.0045],[1.993,-.008],[1.9803,-.0114],[1.9669,-.0141],[1.9527,-.0163],[1.9379,-.0178],[1.9223,-.0187],[1.906,-.019],[1.8987,-.019],[1.8922,-.0189],[1.8865,-.0187],[1.8816,-.0186],[1.8774,-.0183],[1.874,-.018],[1.858,-.0163],[1.8425,-.0138],[1.8276,-.0106],[1.8133,-.0067],[1.7996,-.002],[1.7865,.0035],[1.7742,.0098],[1.7631,.017],[1.7531,.0251],[1.7443,.0342],[1.7366,.0441],[1.73,.055],[1.7226,.0706],[1.7164,.0876],[1.7115,.1057],[1.7078,.1252],[1.7053,.146],[1.704,.168],[1.702,.2],[1.7017,.2031],[1.7014,.2072],[1.7012,.2122],[1.7011,.2182],[1.701,.2251],[1.701,.233],[1.6995,.2601],[1.6982,.2869],[1.6972,.3132],[1.6966,.3392],[1.6961,.3648],[1.696,.39],[1.6961,.4053],[1.6963,.4207],[1.6967,.436],[1.6973,.4513],[1.6981,.4667],[1.699,.482],[1.7003,.4986],[1.7023,.5151],[1.7049,.5314],[1.7081,.5476],[1.712,.5636],[1.7165,.5795],[1.7218,.595],[1.7279,.6099],[1.7349,.6241],[1.7427,.6377],[1.7514,.6507],[1.761,.663],[1.783,.675],[1.8047,.6845],[1.827,.6922],[1.85,.6983],[1.8737,.7026],[1.898,.7051],[1.923,.706],[1.9388,.7057],[1.9544,.7046],[1.9696,.7029],[1.9846,.7004],[1.9992,.6973],[2.0135,.6935],[2.0274,.689],[2.0407,.6839],[2.0534,.6781],[2.0655,.6717],[2.077,.6647],[2.088,.657],[2.099,.6464],[2.1087,.6358],[2.117,.6252],[2.124,.6148],[2.1297,.6044],[2.134,.594],[2.1378,.5833],[2.1412,.5727],[2.1442,.562],[2.1469,.5513],[2.1491,.5407],[2.151,.53],[2.1519,.5196],[2.1527,.5092],[2.1532,.4988],[2.1537,.4882],[2.1539,.4776],[2.154,.467]],h:[[[1.992,.473],[1.9911,.4822],[1.9896,.4909],[1.9876,.4994],[1.9851,.5074],[1.9821,.5152],[1.9785,.5225],[1.9745,.5293],[1.9701,.5354],[1.9654,.5409],[1.9603,.5456],[1.9548,.5497],[1.949,.553],[1.9463,.5539],[1.9437,.5547],[1.941,.5553],[1.9383,.5557],[1.9357,.5559],[1.933,.556],[1.925,.5556],[1.9171,.5542],[1.9092,.552],[1.9014,.5489],[1.8937,.5449],[1.886,.54],[1.882,.5364],[1.8781,.5324],[1.8741,.5279],[1.8702,.5229],[1.8663,.5174],[1.8625,.5115],[1.8588,.5053],[1.8554,.4991],[1.8524,.4929],[1.8496,.4866],[1.8472,.4803],[1.845,.474],[1.8419,.4587],[1.8394,.442],[1.8375,.424],[1.8361,.4047],[1.8353,.384],[1.835,.362],[1.835,.3511],[1.8351,.3412],[1.8353,.3322],[1.8354,.3242],[1.8357,.3171],[1.836,.311],[1.836,.312],[1.8373,.305],[1.8384,.2972],[1.8395,.2888],[1.8404,.2796],[1.8413,.2696],[1.842,.259],[1.843,.245],[1.8444,.2291],[1.846,.2146],[1.8478,.2015],[1.8497,.1899],[1.8518,.1797],[1.854,.171],[1.854,.172],[1.8572,.1656],[1.8609,.1597],[1.8651,.1544],[1.8698,.1496],[1.8749,.1453],[1.8805,.1415],[1.8864,.1383],[1.8924,.1357],[1.8986,.1336],[1.9049,.1322],[1.9114,.1313],[1.918,.131],[1.9233,.1312],[1.9287,.1318],[1.9341,.1329],[1.9396,.1343],[1.945,.1362],[1.9505,.1385],[1.9559,.1412],[1.961,.1442],[1.9659,.1476],[1.9705,.1514],[1.9749,.1555],[1.979,.16],[1.9821,.1642],[1.9848,.1682],[1.9871,.172],[1.989,.1756],[1.9905,.1789],[1.9915,.182],[1.9923,.1853],[1.9929,.1891],[1.9934,.1935],[1.9937,.1984],[1.9939,.2039],[1.994,.21],[1.994,.2154],[1.9941,.2203],[1.9943,.2248],[1.9944,.2287],[1.9947,.2321],[1.995,.235],[1.996,.248],[1.997,.267],[1.997,.281],[1.998,.3],[1.998,.348],[1.996,.416],[1.996,.421]]]},{o:[[2.6608,.4443],[2.656,.426],[2.6495,.4083],[2.6413,.391],[2.6315,.3743],[2.62,.358],[2.6072,.3426],[2.5933,.3283],[2.5785,.3151],[2.5627,.3031],[2.5458,.2922],[2.528,.2825],[2.5095,.2741],[2.4907,.2672],[2.4715,.2619],[2.452,.2581],[2.4322,.2558],[2.412,.255],[2.4109,.255],[2.4098,.2549],[2.4085,.2549],[2.4071,.2548],[2.4056,.2547],[2.404,.2545],[2.4023,.2544],[2.4004,.2543],[2.3985,.2544],[2.3964,.2545],[2.3943,.2547],[2.392,.255],[2.3923,.251],[2.3925,.247],[2.3926,.243],[2.3927,.239],[2.3926,.235],[2.3925,.231],[2.3923,.2271],[2.3922,.2232],[2.3921,.2195],[2.3921,.2159],[2.392,.2124],[2.392,.209],[2.392,.006],[2.381,.005],[2.3709,.0026],[2.3586,6e-4],[2.344,-.001],[2.3272,-.0021],[2.3082,-.0028],[2.287,-.003],[2.2706,-.0029],[2.2546,-.0024],[2.239,-.0018],[2.2239,-8e-4],[2.2092,5e-4],[2.195,.002],[2.1938,.0383],[2.1928,.0826],[2.192,.1348],[2.1914,.1949],[2.1911,.263],[2.191,.339],[2.191,.46],[2.1909,.5119],[2.1907,.5588],[2.1902,.6008],[2.1897,.6378],[2.1889,.6699],[2.188,.697],[2.2139,.7037],[2.2401,.7092],[2.2668,.7135],[2.2938,.7166],[2.3212,.7184],[2.349,.719],[2.3909,.7175],[2.4307,.7129],[2.4684,.7054],[2.5039,.6948],[2.5373,.6812],[2.5685,.6645],[2.5963,.6445],[2.6194,.621],[2.6379,.5939],[2.6516,.5632],[2.6607,.5289],[2.665,.491],[2.665,.49],[2.665,.484],[2.6649,.4786],[2.6648,.4738],[2.6646,.4696],[2.6643,.466],[2.664,.463]],h:[[[2.3643,.5521],[2.3646,.5449],[2.3647,.5365],[2.3649,.5269],[2.365,.5161],[2.365,.504],[2.365,.495],[2.365,.4853],[2.3652,.4762],[2.3654,.4676],[2.3657,.4597],[2.366,.4523],[2.3665,.4455],[2.3671,.4391],[2.3679,.433],[2.3689,.4271],[2.3701,.4215],[2.3714,.4161],[2.373,.411],[2.387,.411],[2.3898,.411],[2.3934,.411],[2.3979,.411],[2.4032,.411],[2.4094,.411],[2.4165,.411],[2.4238,.4112],[2.4308,.4117],[2.4375,.4125],[2.4438,.4137],[2.4498,.4152],[2.4555,.417],[2.4608,.4192],[2.4657,.4219],[2.4701,.425],[2.4742,.4286],[2.4778,.4326],[2.481,.437],[2.4841,.4428],[2.4866,.4489],[2.4885,.4552],[2.4899,.4619],[2.4907,.4688],[2.491,.476],[2.4906,.4849],[2.4892,.4936],[2.487,.502],[2.4839,.5102],[2.4799,.5182],[2.475,.526],[2.467,.535],[2.4616,.5394],[2.456,.5432],[2.4503,.5465],[2.4443,.5492],[2.4383,.5514],[2.432,.553],[2.4257,.5542],[2.4193,.5553],[2.4129,.5561],[2.4064,.5568],[2.4,.5572],[2.3935,.5575],[2.3873,.5577],[2.3816,.5578],[2.3764,.5579],[2.3717,.5579],[2.3676,.558],[2.364,.558]]]},{o:[[2.9,.699],[2.8999,.6599],[2.8997,.6208],[2.8992,.5815],[2.8987,.5421],[2.8979,.5026],[2.897,.463],[2.8958,.4122],[2.8948,.3651],[2.894,.3217],[2.8934,.2821],[2.8931,.2462],[2.893,.214],[2.8932,.179],[2.8937,.1441],[2.8945,.1092],[2.8957,.0744],[2.8972,.0397],[2.899,.005],[2.8927,4e-4],[2.8837,-.0033],[2.872,-.0063],[2.8577,-.0083],[2.8407,-.0096],[2.821,-.01],[2.8095,-.01],[2.7991,-.0099],[2.7898,-.0097],[2.7814,-.0096],[2.7742,-.0093],[2.768,-.009],[2.756,-.008],[2.738,-.007],[2.731,-.0072],[2.7234,-.0079],[2.7153,-.009],[2.7064,-.0106],[2.697,-.0126],[2.687,-.015],[2.6888,.0143],[2.6903,.0442],[2.6915,.0747],[2.6923,.1059],[2.6928,.1376],[2.693,.17],[2.6929,.184],[2.6928,.2001],[2.6925,.2182],[2.6921,.2384],[2.6916,.2607],[2.691,.285],[2.69,.343],[2.6888,.3772],[2.6878,.4092],[2.687,.439],[2.6864,.4666],[2.6861,.4919],[2.686,.515],[2.6862,.5479],[2.687,.5807],[2.6883,.6132],[2.69,.6457],[2.6923,.6779],[2.695,.71],[2.6994,.7106],[2.7039,.7111],[2.7085,.7115],[2.7132,.7118],[2.7181,.7119],[2.723,.712],[2.7258,.712],[2.729,.7118],[2.7325,.7116],[2.7363,.7113],[2.7405,.711],[2.745,.7105],[2.7498,.7101],[2.7549,.7098],[2.7603,.7096],[2.7659,.7096],[2.7718,.7097],[2.778,.71],[2.7948,.7091],[2.8103,.7084],[2.8247,.708],[2.838,.7078],[2.8501,.7078],[2.861,.708],[2.9,.708]],h:[]},{o:[[3.2921,-.0097],[3.2768,-.0088],[3.261,-.0073],[3.2448,-.0051],[3.2281,-.0024],[3.211,.001],[3.2084,.0085],[3.2054,.0183],[3.202,.0305],[3.1981,.045],[3.1938,.0618],[3.189,.081],[3.1842,.1005],[3.1797,.1177],[3.1755,.1325],[3.1717,.145],[3.1682,.1552],[3.165,.163],[3.145,.164],[3.128,.163],[3.1265,.158],[3.1248,.1511],[3.1227,.1422],[3.1204,.1314],[3.1179,.1187],[3.115,.104],[3.1127,.0914],[3.1103,.0796],[3.108,.0686],[3.1057,.0584],[3.1033,.0491],[3.101,.0405],[3.0985,.0325],[3.0957,.0247],[3.0925,.0171],[3.089,.0098],[3.0852,.0028],[3.081,-.004],[3.0774,-.0046],[3.0732,-.0051],[3.0685,-.0055],[3.0632,-.0058],[3.0574,-.0059],[3.051,-.006],[3.0474,-.0059],[3.0427,-.0058],[3.0368,-.0055],[3.0297,-.0051],[3.0214,-.0046],[3.012,-.004],[2.9851,-.0028],[2.9626,-.0018],[2.9442,-.001],[2.9302,-4e-4],[2.9205,-1e-4],[2.915,0],[2.9151,.002],[2.9152,.0048],[2.9155,.0084],[2.9159,.0127],[2.9164,.0177],[2.917,.0235],[2.9177,.0298],[2.9186,.0363],[2.9195,.0431],[2.9206,.0502],[2.9217,.0575],[2.923,.065],[2.945,.191],[2.9536,.2416],[2.9621,.2899],[2.9704,.336],[2.9786,.3799],[2.9866,.4216],[2.9945,.461],[3.0027,.4997],[3.0118,.5391],[3.0216,.5793],[3.0323,.6201],[3.0437,.6617],[3.056,.704],[3.0609,.7046],[3.0664,.7051],[3.0725,.7055],[3.0791,.7058],[3.0863,.7059],[3.094,.706],[3.1,.706],[3.1216,.7061],[3.143,.7066],[3.1643,.7073],[3.1853,.7082],[3.2062,.7095],[3.227,.711],[3.2309,.6954],[3.2348,.6798],[3.2385,.6644],[3.2421,.649],[3.2456,.6337],[3.249,.6185],[3.2523,.6036],[3.2554,.5892],[3.2585,.5754],[3.2614,.5621],[3.2643,.5493],[3.267,.537],[3.2771,.4933],[3.286,.4547],[3.2938,.4213],[3.3003,.393],[3.3058,.3699],[3.31,.352],[3.376,-.003],[3.3652,-.0051],[3.3541,-.0069],[3.3428,-.0083],[3.3311,-.0092],[3.3192,-.0098],[3.307,-.01]],h:[[[3.145,.501],[3.1449,.5003],[3.1448,.4983],[3.1445,.495],[3.1441,.4903],[3.1436,.4843],[3.143,.477],[3.1419,.4529],[3.1407,.4304],[3.1393,.4098],[3.1377,.3908],[3.1359,.3735],[3.134,.358],[3.125,.291],[3.167,.291],[3.1603,.3521],[3.1549,.4021],[3.1507,.441],[3.1479,.4688],[3.1463,.4854],[3.146,.491]]]}]},KENYA:{w:2.307,p:[{o:[[.479,.002],[.4679,-4e-4],[.4564,-.0024],[.4447,-.004],[.4328,-.0051],[.4205,-.0058],[.408,-.006],[.4012,-.0059],[.3937,-.0058],[.3852,-.0055],[.376,-.0051],[.3659,-.0046],[.355,-.004],[.3508,-.0037],[.3456,-.0034],[.3392,-.0032],[.3319,-.0031],[.3235,-.003],[.314,-.003],[.3052,.0079],[.2967,.0192],[.2885,.0309],[.2807,.043],[.2732,.0555],[.266,.0685],[.2589,.0822],[.2514,.097],[.2437,.1129],[.2358,.1298],[.2275,.1479],[.219,.167],[.2174,.1704],[.2158,.1739],[.2144,.1776],[.213,.1814],[.2117,.1854],[.2105,.1895],[.2094,.1934],[.2086,.1967],[.2079,.1994],[.2074,.2015],[.2071,.203],[.207,.204],[.204,.216],[.2,.229],[.2001,.2113],[.2002,.1922],[.2005,.1718],[.2009,.1499],[.2014,.1266],[.202,.102],[.2026,.082],[.2031,.0634],[.2035,.0462],[.2038,.0304],[.2039,.016],[.204,.003],[.1917,-1e-4],[.1787,-.0026],[.165,-.0045],[.1507,-.0059],[.1357,-.0067],[.12,-.007],[.1038,-.0067],[.088,-.0059],[.0725,-.0045],[.0573,-.0026],[.0425,-1e-4],[.028,.003],[.0268,.0326],[.0258,.0636],[.025,.0958],[.0244,.1292],[.0241,.164],[.024,.2],[.0241,.2396],[.0243,.2792],[.0248,.3187],[.0253,.3582],[.0261,.3976],[.027,.437],[.0279,.4778],[.0287,.52],[.0293,.5637],[.0297,.609],[.0299,.6558],[.03,.704],[.0418,.7043],[.055,.7043],[.0698,.7043],[.086,.704],[.1037,.7036],[.123,.703],[.1303,.7027],[.1393,.7024],[.1502,.7023],[.163,.7021],[.1776,.702],[.194,.702],[.1943,.6863],[.1946,.6644],[.1948,.6365],[.1949,.6024],[.195,.5623],[.195,.516],[.195,.496],[.2057,.5134],[.2157,.5302],[.225,.5465],[.2337,.5622],[.2417,.5774],[.249,.592],[.2606,.6137],[.272,.6342],[.2833,.6535],[.2943,.6716],[.3053,.6884],[.316,.704],[.382,.703],[.3988,.7034],[.4153,.7033],[.4315,.7027],[.4473,.7017],[.4628,.7001],[.478,.698],[.4738,.684],[.469,.6701],[.4637,.6561],[.458,.6422],[.4517,.6283],[.445,.6145],[.4375,.6],[.4291,.5841],[.4198,.5669],[.4094,.5483],[.3982,.5283],[.386,.507],[.38,.497],[.3674,.4765],[.355,.455],[.3427,.4325],[.3307,.409],[.3187,.3845],[.307,.359]],h:[]},{o:[[.928,-.002],[.9122,-.0021],[.894,-.0022],[.8735,-.0025],[.8507,-.0029],[.8255,-.0034],[.798,-.004],[.667,-.005],[.6373,-.0048],[.6077,-.0043],[.578,-.0035],[.5483,-.0023],[.5187,-8e-4],[.489,.001],[.4892,.0168],[.4891,.0429],[.4888,.0793],[.4881,.1259],[.4872,.1828],[.486,.25],[.4851,.2894],[.4843,.3257],[.4838,.3588],[.4833,.3887],[.4831,.4154],[.483,.439],[.4832,.4841],[.4838,.5282],[.4848,.5713],[.4861,.6132],[.4879,.6541],[.49,.694],[.578,.697],[.6254,.6988],[.6689,.7003],[.7085,.7015],[.7442,.7023],[.7761,.7028],[.804,.703],[.8262,.7029],[.8482,.7024],[.87,.7017],[.8916,.7008],[.9129,.6995],[.934,.698],[.9352,.6908],[.9362,.6832],[.937,.6753],[.9376,.6669],[.9379,.6581],[.938,.649],[.9379,.6435],[.9378,.6369],[.9375,.6292],[.9371,.6206],[.9366,.6108],[.936,.6],[.9354,.5897],[.9349,.5802],[.9345,.5715],[.9342,.5636],[.9341,.5564],[.934,.55],[.9136,.546],[.8924,.5428],[.8705,.5403],[.8478,.5384],[.8243,.5374],[.8,.537],[.67,.536],[.6685,.5208],[.6672,.5064],[.6663,.493],[.6656,.4804],[.6651,.4688],[.665,.458],[.6652,.4502],[.6657,.4427],[.6665,.4355],[.6677,.4287],[.6692,.4222],[.671,.416],[.737,.424],[.7421,.4239],[.7479,.4238],[.7545,.4235],[.7619,.4231],[.7701,.4226],[.779,.422],[.792,.421],[.7935,.4109],[.7948,.4004],[.7957,.3897],[.7964,.3788],[.7969,.3675],[.797,.356],[.795,.276],[.7837,.2733],[.7712,.271],[.7575,.2692],[.7426,.268],[.7264,.2672],[.709,.267],[.683,.268],[.6808,.2679],[.6789,.2678],[.6773,.2675],[.6759,.2671],[.6748,.2666],[.674,.266],[.67,.214],[.6701,.2007],[.6704,.1882],[.671,.1765],[.6718,.1656],[.6728,.1554],[.674,.146],[.6913,.1459],[.7083,.1457],[.7252,.1452],[.742,.1447],[.7586,.1439],[.775,.143],[.7809,.1427],[.7872,.1423],[.794,.142],[.8012,.1417],[.8089,.1413],[.817,.141],[.8256,.1407],[.8347,.1404],[.8442,.1403],[.8543,.1401],[.8649,.14],[.876,.14],[.937,.142],[.9376,.1278],[.9381,.1157],[.9385,.1057],[.9388,.098],[.9389,.0924],[.939,.089],[.9387,.0723],[.9378,.0562],[.9363,.0408],[.9341,.0259],[.9314,.0116]],h:[]},{o:[[1.219,.084],[1.1992,.1276],[1.1818,.1666],[1.1667,.2008],[1.1541,.2302],[1.1439,.255],[1.136,.275],[1.136,.083],[1.136,.0634],[1.1361,.046],[1.1362,.0307],[1.1364,.0177],[1.1367,.0068],[1.137,-.002],[1.1279,-.0044],[1.1184,-.0064],[1.1087,-.008],[1.0988,-.0091],[1.0885,-.0098],[1.078,-.01],[1.0744,-.0099],[1.0702,-.0098],[1.0655,-.0095],[1.0602,-.0091],[1.0544,-.0086],[1.048,-.008],[1.041,-.0074],[1.0347,-.0069],[1.029,-.0065],[1.024,-.0062],[1.0197,-.0061],[1.016,-.006],[.967,-.004],[.967,.071],[.9669,.0938],[.9668,.1197],[.9665,.1485],[.9661,.1803],[.9656,.2152],[.965,.253],[.9647,.2744],[.9644,.2991],[.9643,.3272],[.9641,.3588],[.964,.3937],[.964,.432],[.9643,.4842],[.965,.5336],[.9663,.58],[.968,.6236],[.9702,.6642],[.973,.702],[.9822,.7041],[.9917,.7059],[1.0015,.7073],[1.0117,.7082],[1.0222,.7088],[1.033,.709],[1.0406,.7089],[1.0487,.7086],[1.0574,.708],[1.0666,.7072],[1.0763,.7062],[1.0865,.705],[1.0965,.7036],[1.1053,.7019],[1.1131,.7],[1.1198,.6979],[1.1255,.6956],[1.13,.693],[1.1348,.6838],[1.1401,.6734],[1.1456,.6619],[1.1516,.6492],[1.1578,.6354],[1.1645,.6205],[1.1713,.605],[1.178,.5896],[1.1846,.5741],[1.1912,.5587],[1.1976,.5433],[1.204,.528],[1.244,.436],[1.2434,.46],[1.2429,.4854],[1.2425,.5122],[1.2422,.5404],[1.2421,.57],[1.242,.601],[1.242,.6253],[1.2421,.647],[1.2423,.666],[1.2424,.6823],[1.2427,.696],[1.243,.707],[1.2568,.7094],[1.2709,.7114],[1.2853,.713],[1.2999,.7141],[1.3148,.7148],[1.33,.715],[1.3431,.7147],[1.3563,.714],[1.3698,.7127],[1.3833,.711],[1.3971,.7087],[1.411,.706],[1.411,-.003],[1.4098,-.0031],[1.4083,-.0033],[1.4065,-.0037],[1.4043,-.0043],[1.4018,-.0051],[1.399,-.006],[1.3953,-.0072],[1.3907,-.0082],[1.3853,-.009],[1.379,-.0096],[1.3719,-.0099],[1.364,-.01],[1.3611,-.0102],[1.3559,-.0101],[1.3482,-.0097],[1.3382,-.0091],[1.3258,-.0082],[1.311,-.007],[1.3068,-.0067],[1.3023,-.0063],[1.2974,-.006],[1.2921,-.0057],[1.2865,-.0053],[1.2805,-.005],[1.2748,-.0047],[1.2699,-.0046],[1.2659,-.0045],[1.2627,-.0046],[1.2604,-.0047],[1.259,-.005]],h:[]},{o:[[1.561,-.004],[1.5557,-.0041],[1.5498,-.0042],[1.5433,-.0045],[1.5361,-.0049],[1.5284,-.0054],[1.52,-.006],[1.478,-.007],[1.4712,-.0069],[1.464,-.0067],[1.4565,-.0063],[1.4487,-.0057],[1.4405,-.0049],[1.432,-.004],[1.4412,.0229],[1.4529,.0556],[1.467,.094],[1.4836,.1382],[1.5026,.1882],[1.524,.244],[1.565,.348],[1.5615,.3613],[1.5578,.3745],[1.5537,.3876],[1.5494,.4007],[1.5449,.4136],[1.54,.4265],[1.5348,.4397],[1.5291,.4538],[1.523,.4686],[1.5164,.4843],[1.5094,.5007],[1.502,.518],[1.4934,.5395],[1.4855,.5592],[1.4784,.5773],[1.472,.5936],[1.4664,.6081],[1.4615,.621],[1.4571,.6331],[1.4529,.6454],[1.4489,.658],[1.4451,.6708],[1.4414,.6838],[1.438,.697],[1.4449,.6968],[1.453,.6969],[1.4623,.6973],[1.4727,.6979],[1.4843,.6988],[1.497,.7],[1.5072,.7012],[1.5164,.7022],[1.5248,.703],[1.5321,.7036],[1.5385,.7039],[1.544,.704],[1.5553,.7036],[1.566,.7026],[1.576,.7007],[1.5853,.6982],[1.594,.695],[1.602,.691],[1.6053,.6782],[1.6091,.6643],[1.6134,.6495],[1.6182,.6337],[1.6236,.6168],[1.6295,.599],[1.6356,.581],[1.6417,.5637],[1.6476,.547],[1.6535,.531],[1.6593,.5157],[1.665,.501],[1.6673,.5063],[1.6708,.5156],[1.6755,.5288],[1.6814,.5459],[1.6886,.567],[1.697,.592],[1.7063,.6197],[1.7141,.6429],[1.7205,.6615],[1.7254,.6756],[1.7289,.6851],[1.731,.69],[1.7493,.6934],[1.7676,.6961],[1.7857,.6983],[1.8039,.6998],[1.822,.7007],[1.84,.701],[1.8508,.7009],[1.8611,.7006],[1.871,.7],[1.8804,.6992],[1.8894,.6982],[1.898,.697],[1.8897,.6672],[1.8808,.6377],[1.8713,.6086],[1.8611,.5799],[1.8504,.5515],[1.839,.5235],[1.8266,.4945],[1.8129,.4631],[1.7977,.4294],[1.7812,.3933],[1.7633,.3548],[1.744,.314],[1.7284,.282],[1.7138,.2514],[1.7,.2221],[1.6871,.1942],[1.6751,.1677],[1.664,.1425],[1.6535,.1179],[1.6434,.0932],[1.6338,.0684],[1.6244,.0434],[1.6155,.0183],[1.607,-.007],[1.5991,-.0061],[1.5912,-.0053],[1.5835,-.0047],[1.5759,-.0043],[1.5684,-.0041]],h:[]},{o:[[2.2421,-.0097],[2.2268,-.0088],[2.211,-.0073],[2.1948,-.0051],[2.1781,-.0024],[2.161,.001],[2.1584,.0085],[2.1554,.0183],[2.152,.0305],[2.1481,.045],[2.1438,.0618],[2.139,.081],[2.1342,.1005],[2.1297,.1177],[2.1255,.1325],[2.1217,.145],[2.1182,.1552],[2.115,.163],[2.095,.164],[2.078,.163],[2.0765,.158],[2.0748,.1511],[2.0728,.1422],[2.0704,.1314],[2.0679,.1187],[2.065,.104],[2.0627,.0914],[2.0603,.0796],[2.058,.0686],[2.0557,.0584],[2.0533,.0491],[2.051,.0405],[2.0485,.0325],[2.0457,.0247],[2.0425,.0171],[2.039,.0098],[2.0352,.0028],[2.031,-.004],[2.0274,-.0046],[2.0232,-.0051],[2.0185,-.0055],[2.0132,-.0058],[2.0074,-.0059],[2.001,-.006],[1.9974,-.0059],[1.9927,-.0058],[1.9868,-.0055],[1.9797,-.0051],[1.9714,-.0046],[1.962,-.004],[1.9351,-.0028],[1.9126,-.0018],[1.8942,-.001],[1.8802,-4e-4],[1.8705,-1e-4],[1.865,0],[1.8651,.002],[1.8652,.0048],[1.8655,.0084],[1.8659,.0127],[1.8664,.0177],[1.867,.0235],[1.8677,.0298],[1.8686,.0363],[1.8695,.0431],[1.8706,.0502],[1.8717,.0575],[1.873,.065],[1.895,.191],[1.9036,.2416],[1.9121,.2899],[1.9204,.336],[1.9286,.3799],[1.9366,.4216],[1.9445,.461],[1.9527,.4997],[1.9618,.5391],[1.9716,.5793],[1.9823,.6201],[1.9937,.6617],[2.006,.704],[2.0109,.7046],[2.0164,.7051],[2.0225,.7055],[2.0291,.7058],[2.0363,.7059],[2.044,.706],[2.05,.706],[2.0716,.7061],[2.093,.7066],[2.1143,.7073],[2.1353,.7082],[2.1562,.7095],[2.177,.711],[2.1809,.6954],[2.1848,.6798],[2.1885,.6644],[2.1921,.649],[2.1956,.6337],[2.199,.6185],[2.2023,.6036],[2.2054,.5892],[2.2085,.5754],[2.2114,.5621],[2.2143,.5493],[2.217,.537],[2.2271,.4933],[2.236,.4547],[2.2437,.4213],[2.2503,.393],[2.2557,.3699],[2.26,.352],[2.326,-.003],[2.3152,-.0051],[2.3041,-.0069],[2.2927,-.0083],[2.2811,-.0092],[2.2692,-.0098],[2.257,-.01]],h:[[[2.095,.501],[2.0949,.5003],[2.0948,.4983],[2.0945,.495],[2.0941,.4903],[2.0936,.4843],[2.093,.477],[2.0919,.4529],[2.0907,.4304],[2.0892,.4098],[2.0877,.3908],[2.0859,.3735],[2.084,.358],[2.075,.291],[2.117,.291],[2.1103,.3521],[2.1049,.4021],[2.1008,.441],[2.0979,.4688],[2.0963,.4854],[2.096,.491]]]}]},COLOMBIA:{w:3.587,p:[{o:[[.195,.348],[.1951,.3279],[.1953,.3089],[.1958,.291],[.1963,.2742],[.1971,.2586],[.198,.244],[.1993,.235],[.2011,.2262],[.2035,.2174],[.2064,.2087],[.2099,.2],[.214,.1915],[.2185,.1835],[.2232,.1763],[.2283,.1701],[.2336,.1648],[.2391,.1605],[.245,.157],[.2562,.1573],[.2664,.1597],[.2757,.164],[.2841,.1703],[.2915,.1787],[.298,.189],[.297,.189],[.2998,.1959],[.302,.2038],[.3038,.2127],[.305,.2228],[.3058,.2339],[.306,.246],[.3061,.2556],[.3064,.2646],[.307,.2727],[.3078,.2802],[.3088,.287],[.31,.293],[.3183,.2918],[.3264,.2908],[.3345,.29],[.3424,.2894],[.3503,.2891],[.358,.289],[.404,.29],[.4159,.2898],[.4276,.2891],[.439,.288],[.4502,.2864],[.4612,.2844],[.472,.282],[.4757,.2702],[.4787,.2583],[.481,.2462],[.4827,.234],[.4837,.2216],[.484,.209],[.4832,.1902],[.4808,.1717],[.4769,.1535],[.4713,.1357],[.4642,.1182],[.4555,.101],[.4454,.0845],[.4341,.0691],[.4216,.0548],[.4079,.0414],[.3931,.0292],[.377,.018],[.36,.0082],[.3424,0],[.3242,-.0065],[.3054,-.0113],[.286,-.0145],[.266,-.016],[.2598,-.0169],[.2533,-.0177],[.2465,-.0182],[.2393,-.0187],[.2318,-.0189],[.224,-.019],[.1985,-.018],[.1741,-.0151],[.1507,-.0103],[.1284,-.0034],[.1072,.0053],[.087,.016],[.0688,.0286],[.0534,.0432],[.041,.0597],[.0314,.0782],[.0248,.0986],[.021,.121],[.0195,.1548],[.0182,.1893],[.0173,.2248],[.0166,.261],[.0161,.2981],[.016,.336],[.016,.3667],[.0161,.3956],[.0163,.4225],[.0164,.4476],[.0167,.4707],[.017,.492],[.018,.537],[.0178,.5421],[.0178,.5475],[.0181,.5531],[.0187,.559],[.0195,.5651],[.0205,.5715],[.0217,.5779],[.0231,.584],[.0246,.5899],[.0263,.5955],[.0281,.6009],[.03,.606],[.0332,.6137],[.0366,.6213],[.0404,.629],[.0444,.6367],[.0488,.6443],[.0535,.652],[.0584,.6594],[.0633,.6664],[.0684,.673],[.0735,.6791],[.0787,.6848],[.084,.69],[.0916,.6955],[.1002,.7008],[.11,.7057],[.1209,.7104],[.1329,.7149],[.146,.719],[.1591,.7227],[.1723,.7257],[.1857,.728],[.1993,.7297],[.2131,.7307],[.227,.731],[.2494,.7301],[.2714,.7275],[.293,.7231],[.3141,.717],[.3348,.7091],[.355,.6995],[.3743,.6884],[.3923,.6759],[.409,.6623],[.4243,.6473],[.4383,.631],[.451,.6135],[.462,.5951],[.471,.5761],[.478,.5566],[.483,.5366],[.486,.5161],[.487,.495],[.4866,.4823],[.4854,.4697],[.4835,.457],[.4808,.4443],[.4773,.4317],[.473,.419],[.4594,.4163],[.4466,.414],[.4345,.4123],[.4232,.411],[.4127,.4103],[.403,.41],[.3895,.4104],[.3744,.4114],[.3578,.4133],[.3394,.4158],[.3195,.419],[.298,.423],[.295,.461],[.2941,.4757],[.2928,.4892],[.2911,.5014],[.289,.5123],[.2865,.522],[.2835,.5305],[.2797,.5377],[.2748,.5434],[.2686,.5479],[.2613,.5509],[.2527,.5527],[.243,.553],[.2427,.553],[.2423,.5529],[.2419,.5529],[.2414,.5528],[.241,.5527],[.2405,.5525],[.24,.5523],[.2393,.5522],[.2386,.5521],[.2378,.5521],[.237,.552],[.236,.552],[.237,.552],[.2274,.55],[.2194,.5474],[.213,.5443],[.2081,.5404],[.2048,.536],[.203,.531],[.2023,.5281],[.2016,.5222],[.2008,.5132],[.1999,.5012],[.199,.4861],[.198,.468],[.1971,.4483],[.1963,.4284],[.1958,.4085],[.1953,.3884],[.1951,.3683]],h:[]},{o:[[.958,.449],[.958,.431],[.9574,.4191],[.9569,.4056],[.9565,.3902],[.9562,.3732],[.9561,.3545],[.956,.334],[.9559,.3113],[.9557,.2904],[.9553,.2715],[.9547,.2544],[.9539,.2393],[.953,.226],[.95,.193],[.9475,.1667],[.9432,.1417],[.9373,.118],[.9296,.0957],[.9201,.0747],[.909,.055],[.9036,.0481],[.8973,.0416],[.8902,.0352],[.8823,.0292],[.8736,.0235],[.864,.018],[.8538,.0128],[.8433,.008],[.8325,.0035],[.8213,-7e-4],[.8098,-.0045],[.798,-.008],[.7853,-.0114],[.7719,-.0141],[.7578,-.0163],[.7429,-.0178],[.7273,-.0187],[.711,-.019],[.7037,-.019],[.6972,-.0189],[.6915,-.0187],[.6866,-.0186],[.6824,-.0183],[.679,-.018],[.663,-.0163],[.6475,-.0138],[.6326,-.0106],[.6183,-.0067],[.6046,-.002],[.5915,.0035],[.5792,.0098],[.5681,.017],[.5581,.0251],[.5493,.0342],[.5416,.0441],[.535,.055],[.5276,.0706],[.5214,.0876],[.5165,.1057],[.5128,.1252],[.5103,.146],[.509,.168],[.507,.2],[.5067,.2031],[.5064,.2072],[.5062,.2122],[.5061,.2182],[.506,.2251],[.506,.233],[.5045,.2601],[.5032,.2869],[.5022,.3132],[.5016,.3392],[.5011,.3648],[.501,.39],[.5011,.4053],[.5013,.4207],[.5018,.436],[.5023,.4513],[.5031,.4667],[.504,.482],[.5053,.4986],[.5073,.5151],[.5099,.5314],[.5131,.5476],[.517,.5636],[.5215,.5795],[.5268,.595],[.5329,.6099],[.5399,.6241],[.5477,.6377],[.5564,.6507],[.566,.663],[.588,.675],[.6097,.6845],[.632,.6922],[.655,.6983],[.6787,.7026],[.703,.7051],[.728,.706],[.7438,.7057],[.7594,.7046],[.7746,.7029],[.7896,.7004],[.8042,.6973],[.8185,.6935],[.8324,.689],[.8457,.6839],[.8584,.6781],[.8705,.6717],[.882,.6647],[.893,.657],[.904,.6464],[.9137,.6358],[.922,.6252],[.929,.6148],[.9347,.6044],[.939,.594],[.9428,.5833],[.9462,.5727],[.9493,.562],[.9519,.5513],[.9541,.5407],[.956,.53],[.9569,.5196],[.9577,.5092],[.9583,.4988],[.9587,.4882],[.9589,.4776],[.959,.467]],h:[[[.797,.473],[.7961,.4822],[.7946,.4909],[.7926,.4994],[.7901,.5074],[.7871,.5152],[.7835,.5225],[.7795,.5293],[.7751,.5354],[.7704,.5409],[.7653,.5456],[.7598,.5497],[.754,.553],[.7513,.5539],[.7487,.5547],[.746,.5553],[.7433,.5557],[.7407,.5559],[.738,.556],[.73,.5556],[.7221,.5542],[.7143,.552],[.7064,.5489],[.6987,.5449],[.691,.54],[.687,.5364],[.6831,.5324],[.6791,.5279],[.6752,.5229],[.6713,.5174],[.6675,.5115],[.6638,.5053],[.6604,.4991],[.6574,.4929],[.6546,.4866],[.6522,.4803],[.65,.474],[.6469,.4587],[.6444,.442],[.6425,.424],[.6411,.4047],[.6403,.384],[.64,.362],[.64,.3511],[.6401,.3412],[.6402,.3322],[.6404,.3242],[.6407,.3171],[.641,.311],[.641,.312],[.6423,.305],[.6434,.2972],[.6445,.2888],[.6454,.2796],[.6463,.2696],[.647,.259],[.648,.245],[.6494,.2291],[.651,.2146],[.6528,.2015],[.6547,.1899],[.6567,.1797],[.659,.171],[.659,.172],[.6622,.1656],[.6659,.1597],[.6701,.1544],[.6748,.1496],[.6799,.1453],[.6855,.1415],[.6914,.1383],[.6974,.1357],[.7036,.1336],[.7099,.1322],[.7164,.1313],[.723,.131],[.7283,.1312],[.7337,.1318],[.7391,.1329],[.7446,.1343],[.75,.1362],[.7555,.1385],[.7609,.1412],[.766,.1442],[.7709,.1476],[.7755,.1514],[.7799,.1555],[.784,.16],[.7871,.1642],[.7898,.1682],[.7921,.172],[.794,.1756],[.7955,.1789],[.7965,.182],[.7973,.1853],[.7979,.1891],[.7984,.1935],[.7987,.1984],[.7989,.2039],[.799,.21],[.799,.2154],[.7991,.2203],[.7993,.2248],[.7994,.2287],[.7997,.2321],[.8,.235],[.801,.248],[.802,.267],[.802,.281],[.803,.3],[.803,.348],[.801,.416],[.801,.421]]]},{o:[[1.445,.037],[1.4449,.0303],[1.4446,.0244],[1.4441,.0191],[1.4434,.0146],[1.4426,.0107],[1.4415,.0075],[1.4402,.0048],[1.4388,.0026],[1.4371,6e-4],[1.4353,-9e-4],[1.4332,-.0022],[1.431,-.003],[1.4284,-.0036],[1.4252,-.0041],[1.4215,-.0045],[1.4172,-.0048],[1.4124,-.0049],[1.407,-.005],[1.4,-.005],[1.384,-.004],[1.358,-.005],[1.3357,-.0056],[1.3101,-.0061],[1.2812,-.0065],[1.2491,-.0068],[1.2137,-.0069],[1.175,-.007],[1.138,-.007],[1.1036,-.0069],[1.0717,-.0067],[1.0426,-.0066],[1.016,-.0063],[.992,-.006],[.992,.017],[.9941,.0721],[.9959,.1272],[.9972,.1825],[.9982,.2379],[.9988,.2934],[.999,.349],[.9989,.3673],[.9988,.3896],[.9985,.4158],[.9981,.4459],[.9976,.48],[.997,.518],[.997,.542],[.997,.579],[.9967,.5854],[.9964,.5933],[.9962,.6028],[.9961,.6137],[.996,.6261],[.996,.64],[.995,.705],[1,.7066],[1.0056,.7082],[1.0117,.7096],[1.0186,.711],[1.026,.7123],[1.034,.7135],[1.0423,.7146],[1.0507,.7154],[1.059,.7161],[1.0673,.7166],[1.0757,.7169],[1.084,.717],[1.0933,.7169],[1.1027,.7166],[1.112,.716],[1.1213,.7152],[1.1307,.7142],[1.14,.713],[1.149,.7116],[1.1574,.71],[1.1652,.7083],[1.1724,.7063],[1.179,.7043],[1.185,.702],[1.1844,.6788],[1.1839,.6572],[1.1835,.6372],[1.1832,.6189],[1.1831,.6021],[1.183,.587],[1.1831,.5653],[1.1832,.5403],[1.1835,.512],[1.1839,.4803],[1.1844,.4453],[1.185,.407],[1.1853,.3854],[1.1856,.3607],[1.1858,.3327],[1.1859,.3017],[1.186,.2674],[1.186,.23],[1.186,.165],[1.1974,.1649],[1.2097,.1647],[1.2228,.1643],[1.2367,.1637],[1.2514,.1629],[1.267,.162],[1.32,.16],[1.3339,.1591],[1.3474,.1583],[1.3607,.1578],[1.3738,.1573],[1.3865,.1571],[1.399,.157],[1.4075,.1571],[1.4157,.1572],[1.4235,.1575],[1.431,.1579],[1.4382,.1584],[1.445,.159],[1.445,.1518],[1.4449,.1454],[1.4447,.14],[1.4446,.1354],[1.4443,.1318],[1.444,.129],[1.444,.13],[1.4434,.1214],[1.443,.1137],[1.4427,.1067],[1.4427,.1007],[1.4427,.0954],[1.443,.091],[1.444,.072],[1.4443,.0677],[1.4446,.0628],[1.4447,.0573],[1.4449,.0511],[1.445,.0444]],h:[]},{o:[[1.902,.449],[1.902,.431],[1.9014,.4191],[1.9009,.4056],[1.9005,.3902],[1.9002,.3732],[1.9001,.3545],[1.9,.334],[1.8999,.3113],[1.8997,.2904],[1.8993,.2715],[1.8987,.2544],[1.8979,.2393],[1.897,.226],[1.894,.193],[1.8915,.1667],[1.8872,.1417],[1.8813,.118],[1.8736,.0957],[1.8641,.0747],[1.853,.055],[1.8476,.0481],[1.8413,.0416],[1.8342,.0352],[1.8263,.0292],[1.8176,.0235],[1.808,.018],[1.7978,.0128],[1.7873,.008],[1.7765,.0035],[1.7653,-7e-4],[1.7538,-.0045],[1.742,-.008],[1.7293,-.0114],[1.7159,-.0141],[1.7018,-.0163],[1.6869,-.0178],[1.6713,-.0187],[1.655,-.019],[1.6477,-.019],[1.6412,-.0189],[1.6355,-.0187],[1.6306,-.0186],[1.6264,-.0183],[1.623,-.018],[1.607,-.0163],[1.5915,-.0138],[1.5766,-.0106],[1.5623,-.0067],[1.5486,-.002],[1.5355,.0035],[1.5232,.0098],[1.5121,.017],[1.5021,.0251],[1.4933,.0342],[1.4856,.0441],[1.479,.055],[1.4716,.0706],[1.4654,.0876],[1.4605,.1057],[1.4568,.1252],[1.4543,.146],[1.453,.168],[1.451,.2],[1.4507,.2031],[1.4504,.2072],[1.4503,.2122],[1.4501,.2182],[1.45,.2251],[1.45,.233],[1.4485,.2601],[1.4472,.2869],[1.4463,.3132],[1.4456,.3392],[1.4451,.3648],[1.445,.39],[1.4451,.4053],[1.4453,.4207],[1.4458,.436],[1.4463,.4513],[1.4471,.4667],[1.448,.482],[1.4493,.4986],[1.4513,.5151],[1.4539,.5314],[1.4571,.5476],[1.461,.5636],[1.4655,.5795],[1.4708,.595],[1.4769,.6099],[1.4839,.6241],[1.4917,.6377],[1.5004,.6507],[1.51,.663],[1.532,.675],[1.5537,.6845],[1.576,.6922],[1.599,.6983],[1.6227,.7026],[1.647,.7051],[1.672,.706],[1.6878,.7057],[1.7034,.7046],[1.7186,.7029],[1.7336,.7004],[1.7482,.6973],[1.7625,.6935],[1.7764,.689],[1.7897,.6839],[1.8024,.6781],[1.8145,.6717],[1.826,.6647],[1.837,.657],[1.848,.6464],[1.8577,.6358],[1.866,.6252],[1.873,.6148],[1.8787,.6044],[1.883,.594],[1.8868,.5833],[1.8902,.5727],[1.8933,.562],[1.8959,.5513],[1.8981,.5407],[1.9,.53],[1.9009,.5196],[1.9017,.5092],[1.9022,.4988],[1.9027,.4882],[1.9029,.4776],[1.903,.467]],h:[[[1.741,.473],[1.7401,.4822],[1.7386,.4909],[1.7366,.4994],[1.7341,.5074],[1.7311,.5152],[1.7275,.5225],[1.7235,.5293],[1.7191,.5354],[1.7144,.5409],[1.7093,.5456],[1.7038,.5497],[1.698,.553],[1.6953,.5539],[1.6927,.5547],[1.69,.5553],[1.6873,.5557],[1.6847,.5559],[1.682,.556],[1.674,.5556],[1.6661,.5542],[1.6583,.552],[1.6504,.5489],[1.6427,.5449],[1.635,.54],[1.631,.5364],[1.6271,.5324],[1.6231,.5279],[1.6192,.5229],[1.6153,.5174],[1.6115,.5115],[1.6078,.5053],[1.6044,.4991],[1.6014,.4929],[1.5986,.4866],[1.5962,.4803],[1.594,.474],[1.5909,.4587],[1.5884,.442],[1.5865,.424],[1.5851,.4047],[1.5843,.384],[1.584,.362],[1.584,.3511],[1.5841,.3412],[1.5842,.3322],[1.5844,.3242],[1.5847,.3171],[1.585,.311],[1.585,.312],[1.5863,.305],[1.5874,.2972],[1.5885,.2888],[1.5894,.2796],[1.5903,.2696],[1.591,.259],[1.592,.245],[1.5934,.2291],[1.595,.2146],[1.5967,.2015],[1.5987,.1899],[1.6007,.1797],[1.603,.171],[1.603,.172],[1.6062,.1656],[1.6099,.1597],[1.6141,.1544],[1.6188,.1496],[1.6239,.1453],[1.6295,.1415],[1.6354,.1383],[1.6414,.1357],[1.6476,.1336],[1.6539,.1322],[1.6604,.1313],[1.667,.131],[1.6723,.1312],[1.6777,.1318],[1.6831,.1329],[1.6886,.1343],[1.694,.1362],[1.6995,.1385],[1.7049,.1412],[1.71,.1442],[1.7149,.1476],[1.7195,.1514],[1.7239,.1555],[1.728,.16],[1.7311,.1642],[1.7338,.1682],[1.7361,.172],[1.738,.1756],[1.7395,.1789],[1.7405,.182],[1.7413,.1853],[1.7419,.1891],[1.7424,.1935],[1.7427,.1984],[1.7429,.2039],[1.743,.21],[1.743,.2154],[1.7431,.2203],[1.7432,.2248],[1.7434,.2287],[1.7437,.2321],[1.744,.235],[1.745,.248],[1.746,.267],[1.746,.281],[1.747,.3],[1.747,.348],[1.745,.416],[1.745,.421]]]},{o:[[2.317,-.003],[2.3154,-.003],[2.3131,-.0031],[2.3102,-.0031],[2.3068,-.0032],[2.3027,-.0033],[2.298,-.0035],[2.2918,-.0037],[2.2831,-.0039],[2.272,-.0041],[2.2584,-.0044],[2.2424,-.0047],[2.224,-.005],[2.2234,.0126],[2.2229,.0296],[2.2225,.0457],[2.2222,.0612],[2.2221,.076],[2.222,.09],[2.215,.31],[2.203,.287],[2.1982,.2784],[2.1937,.2708],[2.1896,.264],[2.1859,.2581],[2.1825,.2531],[2.1795,.249],[2.1766,.2456],[2.1737,.2429],[2.1706,.2407],[2.1675,.2392],[2.1643,.2383],[2.161,.238],[2.1534,.2403],[2.1454,.2464],[2.137,.2565],[2.1281,.2704],[2.1188,.2883],[2.109,.31],[2.1087,.3065],[2.1085,.3027],[2.1084,.2985],[2.1083,.294],[2.1084,.2892],[2.1085,.284],[2.1087,.2789],[2.1088,.2741],[2.1089,.2697],[2.1089,.2658],[2.109,.2622],[2.109,.259],[2.109,.234],[2.1092,.2006],[2.11,.1649],[2.1113,.127],[2.113,.0869],[2.1153,.0446],[2.118,0],[2.1036,-.0021],[2.0892,-.0039],[2.0747,-.0053],[2.0602,-.0062],[2.0456,-.0068],[2.031,-.007],[1.963,-.005],[1.949,-.005],[1.9481,-.005],[1.9472,-.0049],[1.9465,-.0049],[1.9459,-.0048],[1.9454,-.0047],[1.945,-.0045],[1.9447,-.0043],[1.9444,-.004],[1.9443,-.0036],[1.9441,-.0032],[1.944,-.0026],[1.944,-.002],[1.943,.009],[1.9424,.0239],[1.9419,.0432],[1.9415,.067],[1.9412,.0952],[1.9411,.1279],[1.941,.165],[1.9411,.2178],[1.9413,.2843],[1.9418,.3645],[1.9423,.4583],[1.9431,.5658],[1.944,.687],[1.949,.6886],[1.9542,.69],[1.9594,.6913],[1.9647,.6923],[1.97,.6933],[1.9755,.694],[1.9814,.6946],[1.9881,.6951],[1.9956,.6955],[2.0039,.6958],[2.0131,.6959],[2.023,.696],[2.072,.695],[2.079,.695],[2.0854,.6951],[2.0913,.6953],[2.0964,.6954],[2.101,.6957],[2.105,.696],[2.1092,.6908],[2.1133,.6851],[2.1172,.679],[2.121,.6724],[2.1246,.6654],[2.128,.658],[2.1318,.649],[2.1366,.6373],[2.1423,.623],[2.1489,.606],[2.1565,.5863],[2.165,.564],[2.1655,.5651],[2.1662,.5671],[2.1671,.57],[2.1683,.5738],[2.1698,.5784],[2.1715,.584],[2.1743,.5923],[2.1791,.605],[2.1859,.6222],[2.1946,.644],[2.2053,.6703],[2.218,.701],[2.2226,.7001],[2.2276,.6993],[2.233,.6987],[2.2389,.6983],[2.2452,.6981],[2.252,.698],[2.2579,.6981],[2.2651,.6982],[2.2735,.6985],[2.2831,.6989],[2.2939,.6994],[2.306,.7],[2.39,.702],[2.386,-.008],[2.3752,-.0065],[2.3641,-.0052],[2.3527,-.0043],[2.3411,-.0036],[2.3292,-.0031]],h:[]},{o:[[2.8969,.1752],[2.8967,.1693],[2.8963,.1633],[2.8957,.157],[2.8949,.1506],[2.894,.144],[2.8872,.1159],[2.8777,.0909],[2.8653,.0691],[2.85,.0504],[2.8319,.0349],[2.811,.0225],[2.7876,.0126],[2.7621,.0044],[2.7345,-.0019],[2.7048,-.0064],[2.6729,-.0091],[2.639,-.01],[2.625,-.0097],[2.6037,-.0087],[2.575,-.007],[2.539,-.0047],[2.4957,-.0017],[2.445,.002],[2.4441,.0295],[2.4433,.062],[2.4428,.0995],[2.4423,.142],[2.4421,.1895],[2.442,.242],[2.442,.3007],[2.4421,.3574],[2.4423,.4123],[2.4424,.4651],[2.4427,.516],[2.443,.565],[2.443,.695],[2.4721,.7026],[2.5009,.7089],[2.5293,.7137],[2.5572,.7172],[2.5848,.7193],[2.612,.72],[2.6485,.7186],[2.6828,.7145],[2.7149,.7076],[2.7447,.698],[2.7722,.6856],[2.7975,.6705],[2.8197,.6522],[2.8378,.6304],[2.8519,.6051],[2.8619,.5763],[2.868,.5439],[2.87,.508],[2.8686,.4833],[2.8643,.4579],[2.8573,.4318],[2.8473,.4049],[2.8346,.3773],[2.819,.349],[2.819,.35],[2.8184,.3487],[2.8179,.3476],[2.8175,.3465],[2.8172,.3456],[2.8171,.3447],[2.817,.344],[2.8172,.3429],[2.8177,.3417],[2.8185,.3402],[2.8197,.3387],[2.8212,.3369],[2.823,.335],[2.823,.334],[2.8351,.3185],[2.8461,.3038],[2.856,.2901],[2.8648,.2773],[2.8724,.2655],[2.879,.2545],[2.8845,.2437],[2.889,.2323],[2.8925,.2204],[2.895,.2078],[2.8965,.1947],[2.897,.181]],h:[[[2.706,.238],[2.706,.237],[2.7042,.2406],[2.7022,.2441],[2.7,.2475],[2.6976,.2508],[2.6949,.2539],[2.692,.257],[2.689,.2598],[2.686,.2622],[2.683,.2642],[2.68,.2659],[2.677,.2671],[2.674,.268],[2.6683,.2693],[2.6617,.2704],[2.6543,.2715],[2.646,.2724],[2.6369,.2733],[2.627,.274],[2.626,.274],[2.6249,.2739],[2.6239,.2739],[2.6228,.2738],[2.6217,.2737],[2.6205,.2735],[2.6193,.2734],[2.6181,.2733],[2.6169,.2734],[2.6156,.2735],[2.6143,.2737],[2.613,.274],[2.6099,.2603],[2.6074,.2472],[2.6055,.2347],[2.6041,.2229],[2.6033,.2116],[2.603,.201],[2.6033,.1894],[2.6042,.1788],[2.6058,.169],[2.6079,.1601],[2.6106,.1521],[2.614,.145],[2.6256,.1448],[2.6363,.1448],[2.6461,.1451],[2.6551,.1457],[2.6632,.1465],[2.6705,.1475],[2.6772,.149],[2.6834,.1513],[2.6894,.1544],[2.6949,.1582],[2.7002,.1627],[2.705,.168],[2.7071,.1717],[2.7089,.1761],[2.7102,.1812],[2.7112,.1871],[2.7118,.1937],[2.712,.201],[2.7118,.2068],[2.7113,.2127],[2.7105,.2188],[2.7093,.225],[2.7078,.2314]],[[2.674,.542],[2.6689,.5426],[2.6641,.5431],[2.6597,.5435],[2.6558,.5438],[2.6522,.5439],[2.649,.544],[2.6407,.5447],[2.6331,.5454],[2.6263,.5463],[2.6201,.5471],[2.6147,.548],[2.61,.549],[2.6109,.5428],[2.6117,.5357],[2.6122,.5275],[2.6127,.5183],[2.6129,.5082],[2.613,.497],[2.613,.461],[2.613,.453],[2.6131,.4456],[2.6132,.4387],[2.6134,.4326],[2.6137,.427],[2.614,.422],[2.643,.422],[2.6569,.4228],[2.6692,.4253],[2.68,.4295],[2.6892,.4353],[2.6969,.4428],[2.703,.452],[2.707,.4598],[2.7102,.467],[2.7128,.4738],[2.7146,.48],[2.7156,.4858],[2.716,.491],[2.7159,.494],[2.7156,.4969],[2.715,.4998],[2.7142,.5026],[2.7132,.5053],[2.712,.508],[2.7068,.5167],[2.7011,.5242],[2.695,.5305],[2.6884,.5356],[2.6814,.5394]]]},{o:[[3.13,.699],[3.1299,.6599],[3.1297,.6208],[3.1292,.5815],[3.1287,.5421],[3.1279,.5026],[3.127,.463],[3.1258,.4122],[3.1248,.3651],[3.124,.3217],[3.1234,.2821],[3.1231,.2462],[3.123,.214],[3.1232,.179],[3.1237,.1441],[3.1245,.1092],[3.1257,.0744],[3.1272,.0397],[3.129,.005],[3.1227,4e-4],[3.1137,-.0033],[3.102,-.0063],[3.0877,-.0083],[3.0707,-.0096],[3.051,-.01],[3.0395,-.01],[3.0291,-.0099],[3.0198,-.0097],[3.0114,-.0096],[3.0042,-.0093],[2.998,-.009],[2.986,-.008],[2.968,-.007],[2.961,-.0072],[2.9534,-.0079],[2.9453,-.009],[2.9364,-.0106],[2.927,-.0126],[2.917,-.015],[2.9188,.0143],[2.9203,.0442],[2.9215,.0747],[2.9223,.1059],[2.9228,.1376],[2.923,.17],[2.9229,.184],[2.9228,.2001],[2.9225,.2182],[2.9221,.2384],[2.9216,.2607],[2.921,.285],[2.92,.343],[2.9188,.3772],[2.9178,.4092],[2.917,.439],[2.9164,.4666],[2.9161,.4919],[2.916,.515],[2.9162,.5479],[2.917,.5807],[2.9183,.6132],[2.92,.6457],[2.9223,.6779],[2.925,.71],[2.9294,.7106],[2.9339,.7111],[2.9385,.7115],[2.9432,.7118],[2.9481,.7119],[2.953,.712],[2.9558,.712],[2.959,.7118],[2.9625,.7116],[2.9663,.7113],[2.9705,.711],[2.975,.7105],[2.9798,.7101],[2.9849,.7098],[2.9903,.7096],[2.9959,.7096],[3.0018,.7097],[3.008,.71],[3.0248,.7091],[3.0403,.7084],[3.0547,.708],[3.068,.7078],[3.0801,.7078],[3.091,.708],[3.13,.708]],h:[]},{o:[[3.5221,-.0097],[3.5068,-.0088],[3.491,-.0073],[3.4748,-.0051],[3.4581,-.0024],[3.441,.001],[3.4384,.0085],[3.4354,.0183],[3.432,.0305],[3.4281,.045],[3.4238,.0618],[3.419,.081],[3.4142,.1005],[3.4097,.1177],[3.4055,.1325],[3.4017,.145],[3.3982,.1552],[3.395,.163],[3.375,.164],[3.358,.163],[3.3565,.158],[3.3548,.1511],[3.3527,.1422],[3.3504,.1314],[3.3479,.1187],[3.345,.104],[3.3427,.0914],[3.3403,.0796],[3.338,.0686],[3.3357,.0584],[3.3333,.0491],[3.331,.0405],[3.3285,.0325],[3.3257,.0247],[3.3225,.0171],[3.319,.0098],[3.3152,.0028],[3.311,-.004],[3.3074,-.0046],[3.3032,-.0051],[3.2985,-.0055],[3.2932,-.0058],[3.2874,-.0059],[3.281,-.006],[3.2774,-.0059],[3.2727,-.0058],[3.2668,-.0055],[3.2597,-.0051],[3.2514,-.0046],[3.242,-.004],[3.2151,-.0028],[3.1926,-.0018],[3.1742,-.001],[3.1602,-4e-4],[3.1505,-1e-4],[3.145,0],[3.1451,.002],[3.1452,.0048],[3.1455,.0084],[3.1459,.0127],[3.1464,.0177],[3.147,.0235],[3.1477,.0298],[3.1486,.0363],[3.1495,.0431],[3.1506,.0502],[3.1517,.0575],[3.153,.065],[3.175,.191],[3.1836,.2416],[3.1921,.2899],[3.2004,.336],[3.2086,.3799],[3.2166,.4216],[3.2245,.461],[3.2327,.4997],[3.2418,.5391],[3.2516,.5793],[3.2623,.6201],[3.2737,.6617],[3.286,.704],[3.2909,.7046],[3.2964,.7051],[3.3025,.7055],[3.3091,.7058],[3.3163,.7059],[3.324,.706],[3.33,.706],[3.3516,.7061],[3.373,.7066],[3.3942,.7073],[3.4153,.7082],[3.4362,.7095],[3.457,.711],[3.4609,.6954],[3.4648,.6798],[3.4685,.6644],[3.4721,.649],[3.4756,.6337],[3.479,.6185],[3.4823,.6036],[3.4854,.5892],[3.4885,.5754],[3.4914,.5621],[3.4943,.5493],[3.497,.537],[3.5071,.4933],[3.516,.4547],[3.5238,.4213],[3.5303,.393],[3.5358,.3699],[3.54,.352],[3.606,-.003],[3.5952,-.0051],[3.5841,-.0069],[3.5728,-.0083],[3.5611,-.0092],[3.5492,-.0098],[3.537,-.01]],h:[[[3.375,.501],[3.3749,.5003],[3.3748,.4983],[3.3745,.495],[3.3741,.4903],[3.3736,.4843],[3.373,.477],[3.3719,.4529],[3.3707,.4304],[3.3693,.4098],[3.3677,.3908],[3.3659,.3735],[3.364,.358],[3.355,.291],[3.397,.291],[3.3903,.3521],[3.3849,.4021],[3.3807,.441],[3.3779,.4688],[3.3763,.4854],[3.376,.491]]]}]},"COSTA RICA":{w:4.233,p:[{o:[[.195,.348],[.1951,.3279],[.1953,.3089],[.1958,.291],[.1963,.2742],[.1971,.2586],[.198,.244],[.1993,.235],[.2011,.2262],[.2035,.2174],[.2064,.2087],[.2099,.2],[.214,.1915],[.2185,.1835],[.2232,.1763],[.2283,.1701],[.2336,.1648],[.2391,.1605],[.245,.157],[.2562,.1573],[.2664,.1597],[.2757,.164],[.2841,.1703],[.2915,.1787],[.298,.189],[.297,.189],[.2998,.1959],[.302,.2038],[.3038,.2127],[.305,.2228],[.3058,.2339],[.306,.246],[.3061,.2556],[.3064,.2646],[.307,.2727],[.3078,.2802],[.3088,.287],[.31,.293],[.3183,.2918],[.3264,.2908],[.3345,.29],[.3424,.2894],[.3503,.2891],[.358,.289],[.404,.29],[.4159,.2898],[.4276,.2891],[.439,.288],[.4502,.2864],[.4612,.2844],[.472,.282],[.4757,.2702],[.4787,.2583],[.481,.2462],[.4827,.234],[.4837,.2216],[.484,.209],[.4832,.1902],[.4808,.1717],[.4769,.1535],[.4713,.1357],[.4642,.1182],[.4555,.101],[.4454,.0845],[.4341,.0691],[.4216,.0548],[.4079,.0414],[.3931,.0292],[.377,.018],[.36,.0082],[.3424,0],[.3242,-.0065],[.3054,-.0113],[.286,-.0145],[.266,-.016],[.2598,-.0169],[.2533,-.0177],[.2465,-.0182],[.2393,-.0187],[.2318,-.0189],[.224,-.019],[.1985,-.018],[.1741,-.0151],[.1507,-.0103],[.1284,-.0034],[.1072,.0053],[.087,.016],[.0688,.0286],[.0534,.0432],[.041,.0597],[.0314,.0782],[.0248,.0986],[.021,.121],[.0195,.1548],[.0182,.1893],[.0173,.2248],[.0166,.261],[.0161,.2981],[.016,.336],[.016,.3667],[.0161,.3956],[.0163,.4225],[.0164,.4476],[.0167,.4707],[.017,.492],[.018,.537],[.0178,.5421],[.0178,.5475],[.0181,.5531],[.0187,.559],[.0195,.5651],[.0205,.5715],[.0217,.5779],[.0231,.584],[.0246,.5899],[.0263,.5955],[.0281,.6009],[.03,.606],[.0332,.6137],[.0366,.6213],[.0404,.629],[.0444,.6367],[.0488,.6443],[.0535,.652],[.0584,.6594],[.0633,.6664],[.0684,.673],[.0735,.6791],[.0787,.6848],[.084,.69],[.0916,.6955],[.1002,.7008],[.11,.7057],[.1209,.7104],[.1329,.7149],[.146,.719],[.1591,.7227],[.1723,.7257],[.1857,.728],[.1993,.7297],[.2131,.7307],[.227,.731],[.2494,.7301],[.2714,.7275],[.293,.7231],[.3141,.717],[.3348,.7091],[.355,.6995],[.3743,.6884],[.3923,.6759],[.409,.6623],[.4243,.6473],[.4383,.631],[.451,.6135],[.462,.5951],[.471,.5761],[.478,.5566],[.483,.5366],[.486,.5161],[.487,.495],[.4866,.4823],[.4854,.4697],[.4835,.457],[.4808,.4443],[.4773,.4317],[.473,.419],[.4594,.4163],[.4466,.414],[.4345,.4123],[.4232,.411],[.4127,.4103],[.403,.41],[.3895,.4104],[.3744,.4114],[.3578,.4133],[.3394,.4158],[.3195,.419],[.298,.423],[.295,.461],[.2941,.4757],[.2928,.4892],[.2911,.5014],[.289,.5123],[.2865,.522],[.2835,.5305],[.2797,.5377],[.2748,.5434],[.2686,.5479],[.2613,.5509],[.2527,.5527],[.243,.553],[.2427,.553],[.2423,.5529],[.2419,.5529],[.2414,.5528],[.241,.5527],[.2405,.5525],[.24,.5523],[.2393,.5522],[.2386,.5521],[.2378,.5521],[.237,.552],[.236,.552],[.237,.552],[.2274,.55],[.2194,.5474],[.213,.5443],[.2081,.5404],[.2048,.536],[.203,.531],[.2023,.5281],[.2016,.5222],[.2008,.5132],[.1999,.5012],[.199,.4861],[.198,.468],[.1971,.4483],[.1963,.4284],[.1958,.4085],[.1953,.3884],[.1951,.3683]],h:[]},{o:[[.958,.449],[.958,.431],[.9574,.4191],[.9569,.4056],[.9565,.3902],[.9562,.3732],[.9561,.3545],[.956,.334],[.9559,.3113],[.9557,.2904],[.9553,.2715],[.9547,.2544],[.9539,.2393],[.953,.226],[.95,.193],[.9475,.1667],[.9432,.1417],[.9373,.118],[.9296,.0957],[.9201,.0747],[.909,.055],[.9036,.0481],[.8973,.0416],[.8902,.0352],[.8823,.0292],[.8736,.0235],[.864,.018],[.8538,.0128],[.8433,.008],[.8325,.0035],[.8213,-7e-4],[.8098,-.0045],[.798,-.008],[.7853,-.0114],[.7719,-.0141],[.7578,-.0163],[.7429,-.0178],[.7273,-.0187],[.711,-.019],[.7037,-.019],[.6972,-.0189],[.6915,-.0187],[.6866,-.0186],[.6824,-.0183],[.679,-.018],[.663,-.0163],[.6475,-.0138],[.6326,-.0106],[.6183,-.0067],[.6046,-.002],[.5915,.0035],[.5792,.0098],[.5681,.017],[.5581,.0251],[.5493,.0342],[.5416,.0441],[.535,.055],[.5276,.0706],[.5214,.0876],[.5165,.1057],[.5128,.1252],[.5103,.146],[.509,.168],[.507,.2],[.5067,.2031],[.5064,.2072],[.5062,.2122],[.5061,.2182],[.506,.2251],[.506,.233],[.5045,.2601],[.5032,.2869],[.5022,.3132],[.5016,.3392],[.5011,.3648],[.501,.39],[.5011,.4053],[.5013,.4207],[.5018,.436],[.5023,.4513],[.5031,.4667],[.504,.482],[.5053,.4986],[.5073,.5151],[.5099,.5314],[.5131,.5476],[.517,.5636],[.5215,.5795],[.5268,.595],[.5329,.6099],[.5399,.6241],[.5477,.6377],[.5564,.6507],[.566,.663],[.588,.675],[.6097,.6845],[.632,.6922],[.655,.6983],[.6787,.7026],[.703,.7051],[.728,.706],[.7438,.7057],[.7594,.7046],[.7746,.7029],[.7896,.7004],[.8042,.6973],[.8185,.6935],[.8324,.689],[.8457,.6839],[.8584,.6781],[.8705,.6717],[.882,.6647],[.893,.657],[.904,.6464],[.9137,.6358],[.922,.6252],[.929,.6148],[.9347,.6044],[.939,.594],[.9428,.5833],[.9462,.5727],[.9493,.562],[.9519,.5513],[.9541,.5407],[.956,.53],[.9569,.5196],[.9577,.5092],[.9583,.4988],[.9587,.4882],[.9589,.4776],[.959,.467]],h:[[[.797,.473],[.7961,.4822],[.7946,.4909],[.7926,.4994],[.7901,.5074],[.7871,.5152],[.7835,.5225],[.7795,.5293],[.7751,.5354],[.7704,.5409],[.7653,.5456],[.7598,.5497],[.754,.553],[.7513,.5539],[.7487,.5547],[.746,.5553],[.7433,.5557],[.7407,.5559],[.738,.556],[.73,.5556],[.7221,.5542],[.7143,.552],[.7064,.5489],[.6987,.5449],[.691,.54],[.687,.5364],[.6831,.5324],[.6791,.5279],[.6752,.5229],[.6713,.5174],[.6675,.5115],[.6638,.5053],[.6604,.4991],[.6574,.4929],[.6546,.4866],[.6522,.4803],[.65,.474],[.6469,.4587],[.6444,.442],[.6425,.424],[.6411,.4047],[.6403,.384],[.64,.362],[.64,.3511],[.6401,.3412],[.6402,.3322],[.6404,.3242],[.6407,.3171],[.641,.311],[.641,.312],[.6423,.305],[.6434,.2972],[.6445,.2888],[.6454,.2796],[.6463,.2696],[.647,.259],[.648,.245],[.6494,.2291],[.651,.2146],[.6528,.2015],[.6547,.1899],[.6567,.1797],[.659,.171],[.659,.172],[.6622,.1656],[.6659,.1597],[.6701,.1544],[.6748,.1496],[.6799,.1453],[.6855,.1415],[.6914,.1383],[.6974,.1357],[.7036,.1336],[.7099,.1322],[.7164,.1313],[.723,.131],[.7283,.1312],[.7337,.1318],[.7391,.1329],[.7446,.1343],[.75,.1362],[.7555,.1385],[.7609,.1412],[.766,.1442],[.7709,.1476],[.7755,.1514],[.7799,.1555],[.784,.16],[.7871,.1642],[.7898,.1682],[.7921,.172],[.794,.1756],[.7955,.1789],[.7965,.182],[.7973,.1853],[.7979,.1891],[.7984,.1935],[.7987,.1984],[.7989,.2039],[.799,.21],[.799,.2154],[.7991,.2203],[.7993,.2248],[.7994,.2287],[.7997,.2321],[.8,.235],[.801,.248],[.802,.267],[.802,.281],[.803,.3],[.803,.348],[.801,.416],[.801,.421]]]},{o:[[1.353,.462],[1.337,.4623],[1.3217,.4632],[1.307,.4647],[1.293,.4669],[1.2797,.4696],[1.267,.473],[1.2676,.4762],[1.2681,.479],[1.2685,.4815],[1.2688,.4837],[1.2689,.4855],[1.269,.487],[1.2685,.4944],[1.2671,.5014],[1.2648,.508],[1.2614,.5141],[1.2572,.5198],[1.252,.525],[1.2462,.5296],[1.2402,.5333],[1.234,.5363],[1.2276,.5383],[1.2209,.5396],[1.214,.54],[1.2091,.5397],[1.2044,.5389],[1.1999,.5376],[1.1956,.5358],[1.1914,.5334],[1.1875,.5305],[1.1839,.5271],[1.1809,.5231],[1.1784,.5186],[1.1764,.5136],[1.1749,.5081],[1.174,.502],[1.1731,.4991],[1.1723,.4962],[1.1718,.4935],[1.1713,.4909],[1.1711,.4884],[1.171,.486],[1.172,.477],[1.172,.4764],[1.172,.4759],[1.172,.4755],[1.172,.4752],[1.172,.4751],[1.172,.475],[1.1745,.4684],[1.1774,.4624],[1.1806,.4572],[1.1842,.4528],[1.1882,.449],[1.1925,.446],[1.1972,.4435],[1.2021,.4412],[1.2074,.4392],[1.2129,.4376],[1.2188,.4361],[1.225,.435],[1.2417,.432],[1.2584,.4278],[1.2752,.4223],[1.2921,.4154],[1.309,.4074],[1.326,.398],[1.3424,.3877],[1.3578,.3769],[1.372,.3655],[1.3851,.3536],[1.3971,.3411],[1.408,.328],[1.4141,.3192],[1.4198,.3101],[1.425,.3006],[1.4298,.2909],[1.4341,.2808],[1.438,.2705],[1.4414,.26],[1.4441,.2497],[1.4463,.2394],[1.4478,.2292],[1.4487,.219],[1.449,.209],[1.4484,.1918],[1.4464,.1747],[1.4432,.1578],[1.4388,.141],[1.433,.1244],[1.426,.108],[1.4166,.09],[1.4056,.0734],[1.393,.0583],[1.3789,.0444],[1.3632,.032],[1.346,.021],[1.3277,.0115],[1.3089,.0038],[1.2895,-.0022],[1.2696,-.0066],[1.2491,-.0091],[1.228,-.01],[1.2064,-.0093],[1.1851,-.0072],[1.1639,-.0036],[1.1429,.0013],[1.1221,.0077],[1.1015,.0155],[1.0817,.0246],[1.0631,.035],[1.0459,.0466],[1.0299,.0595],[1.0153,.0736],[1.002,.089],[.9905,.1054],[.9813,.1227],[.9745,.1407],[.97,.1597],[.9678,.1794],[.968,.2],[.968,.209],[.9778,.2105],[.988,.2118],[.9985,.2127],[1.0093,.2134],[1.0205,.2139],[1.032,.214],[1.0417,.214],[1.051,.2139],[1.0597,.2137],[1.068,.2136],[1.0757,.2133],[1.083,.213],[1.0902,.2127],[1.099,.2124],[1.1095,.2122],[1.1217,.2121],[1.1355,.212],[1.151,.212],[1.1518,.2024],[1.1535,.1934],[1.1561,.1852],[1.1597,.1778],[1.1641,.171],[1.1695,.165],[1.1755,.1598],[1.1818,.1556],[1.1884,.1522],[1.1953,.1499],[1.2025,.1485],[1.21,.148],[1.2165,.1484],[1.2226,.1494],[1.2284,.1512],[1.2338,.1538],[1.2388,.157],[1.2435,.161],[1.2476,.1656],[1.251,.1709],[1.2536,.1767],[1.2555,.1832],[1.2566,.1903],[1.257,.198],[1.257,.2009],[1.2569,.2036],[1.2568,.206],[1.2566,.2082],[1.2563,.2102],[1.256,.212],[1.2536,.2237],[1.2499,.2342],[1.2448,.2435],[1.2382,.2516],[1.2303,.2584],[1.221,.264],[1.2104,.2689],[1.1987,.2734],[1.1858,.2777],[1.1717,.2818],[1.1564,.2855],[1.14,.289],[1.125,.292],[1.111,.2952],[1.0976,.2994],[1.0848,.3048],[1.0726,.3111],[1.061,.3185],[1.05,.327],[1.0385,.3388],[1.028,.3509],[1.0185,.3633],[1.01,.3759],[1.0025,.3888],[.996,.402],[.9905,.4153],[.986,.4287],[.9825,.442],[.98,.4553],[.9785,.4687],[.978,.482],[.9791,.5035],[.9824,.5245],[.9879,.5451],[.9956,.5653],[1.0054,.5851],[1.0175,.6045],[1.0313,.6228],[1.0464,.6393],[1.0629,.6541],[1.0806,.6672],[1.0997,.6785],[1.12,.688],[1.1335,.6929],[1.1481,.6969],[1.1638,.7],[1.1804,.7022],[1.1982,.7036],[1.217,.704],[1.2416,.7032],[1.2656,.7009],[1.2888,.697],[1.3112,.6916],[1.333,.6846],[1.354,.676],[1.3688,.6676],[1.3826,.6583],[1.3953,.6482],[1.4069,.6373],[1.4175,.6256],[1.427,.613],[1.4352,.5996],[1.442,.5854],[1.4472,.5705],[1.451,.5548],[1.4532,.5383],[1.454,.521],[1.4538,.514],[1.4533,.5063],[1.4525,.498],[1.4513,.489],[1.4498,.4793],[1.448,.469],[1.436,.469],[1.422,.4669],[1.4081,.4651],[1.3942,.4637],[1.3804,.4628],[1.3667,.4622]],h:[]},{o:[[1.905,.636],[1.9048,.617],[1.9042,.5987],[1.9033,.581],[1.9019,.564],[1.9001,.5477],[1.898,.532],[1.8874,.5338],[1.8776,.5353],[1.8685,.5365],[1.8602,.5373],[1.8527,.5378],[1.846,.538],[1.799,.539],[1.7911,.5389],[1.7846,.5387],[1.7795,.5383],[1.7759,.5377],[1.7737,.5369],[1.773,.536],[1.7724,.5305],[1.7719,.5232],[1.7715,.5142],[1.7712,.5036],[1.7711,.4911],[1.771,.477],[1.7712,.4394],[1.7718,.3852],[1.7728,.3145],[1.7741,.2272],[1.7759,.1234],[1.778,.003],[1.7681,.0015],[1.7576,2e-4],[1.7465,-8e-4],[1.7349,-.0014],[1.7227,-.0019],[1.71,-.002],[1.681,-.002],[1.6646,-.0022],[1.6486,-.0028],[1.633,-.0037],[1.6179,-.0051],[1.6032,-.0069],[1.589,-.009],[1.588,-.007],[1.5872,-.0045],[1.5864,-.0014],[1.5857,.0023],[1.585,.0066],[1.5845,.0115],[1.5841,.0166],[1.5838,.0216],[1.5836,.0264],[1.5836,.0311],[1.5837,.0356],[1.584,.04],[1.584,.089],[1.585,.179],[1.5848,.2394],[1.5841,.2993],[1.583,.3588],[1.5814,.4177],[1.5794,.4761],[1.577,.534],[1.5731,.5355],[1.5687,.5368],[1.5637,.5377],[1.5583,.5384],[1.5524,.5389],[1.546,.539],[1.506,.538],[1.4952,.5381],[1.4854,.5386],[1.4768,.5393],[1.4691,.5402],[1.4625,.5415],[1.457,.543],[1.456,.5456],[1.4551,.5493],[1.4543,.5543],[1.4534,.5603],[1.4527,.5676],[1.452,.576],[1.4514,.5852],[1.4509,.5948],[1.4505,.6048],[1.4502,.6151],[1.4501,.6259],[1.45,.637],[1.45,.6529],[1.4501,.6672],[1.4503,.68],[1.4504,.6912],[1.4507,.7009],[1.451,.709],[1.494,.709],[1.533,.71],[1.589,.71],[1.647,.711],[1.6951,.7107],[1.7402,.7098],[1.7822,.7083],[1.8212,.7061],[1.8571,.7034],[1.89,.7],[1.903,.7],[1.9036,.6888],[1.9041,.6778],[1.9045,.667],[1.9048,.6564],[1.9049,.6461]],h:[]},{o:[[2.2681,-.0097],[2.2528,-.0088],[2.237,-.0073],[2.2208,-.0051],[2.2041,-.0024],[2.187,.001],[2.1844,.0085],[2.1814,.0183],[2.178,.0305],[2.1741,.045],[2.1698,.0618],[2.165,.081],[2.1602,.1005],[2.1557,.1177],[2.1515,.1325],[2.1477,.145],[2.1442,.1552],[2.141,.163],[2.121,.164],[2.104,.163],[2.1025,.158],[2.1008,.1511],[2.0987,.1422],[2.0964,.1314],[2.0939,.1187],[2.091,.104],[2.0887,.0914],[2.0863,.0796],[2.084,.0686],[2.0817,.0584],[2.0793,.0491],[2.077,.0405],[2.0745,.0325],[2.0717,.0247],[2.0685,.0171],[2.065,.0098],[2.0612,.0028],[2.057,-.004],[2.0534,-.0046],[2.0492,-.0051],[2.0445,-.0055],[2.0392,-.0058],[2.0334,-.0059],[2.027,-.006],[2.0234,-.0059],[2.0187,-.0058],[2.0128,-.0055],[2.0057,-.0051],[1.9974,-.0046],[1.988,-.004],[1.9611,-.0028],[1.9386,-.0018],[1.9203,-.001],[1.9062,-4e-4],[1.8965,-1e-4],[1.891,0],[1.8911,.002],[1.8912,.0048],[1.8915,.0084],[1.8919,.0127],[1.8924,.0177],[1.893,.0235],[1.8937,.0298],[1.8946,.0363],[1.8955,.0431],[1.8966,.0502],[1.8977,.0575],[1.899,.065],[1.921,.191],[1.9296,.2416],[1.9381,.2899],[1.9464,.336],[1.9546,.3799],[1.9626,.4216],[1.9705,.461],[1.9787,.4997],[1.9878,.5391],[1.9976,.5793],[2.0083,.6201],[2.0197,.6617],[2.032,.704],[2.0369,.7046],[2.0424,.7051],[2.0485,.7055],[2.0551,.7058],[2.0623,.7059],[2.07,.706],[2.076,.706],[2.0976,.7061],[2.119,.7066],[2.1402,.7073],[2.1613,.7082],[2.1822,.7095],[2.203,.711],[2.2069,.6954],[2.2108,.6798],[2.2145,.6644],[2.2181,.649],[2.2216,.6337],[2.225,.6185],[2.2283,.6036],[2.2314,.5892],[2.2345,.5754],[2.2374,.5621],[2.2403,.5493],[2.243,.537],[2.2531,.4933],[2.262,.4547],[2.2698,.4213],[2.2763,.393],[2.2818,.3699],[2.286,.352],[2.352,-.003],[2.3412,-.0051],[2.3301,-.0069],[2.3188,-.0083],[2.3071,-.0092],[2.2952,-.0098],[2.283,-.01]],h:[[[2.121,.501],[2.1209,.5003],[2.1208,.4983],[2.1205,.495],[2.1201,.4903],[2.1196,.4843],[2.119,.477],[2.1179,.4529],[2.1167,.4304],[2.1153,.4098],[2.1137,.3908],[2.1119,.3735],[2.11,.358],[2.101,.291],[2.143,.291],[2.1363,.3521],[2.1309,.4021],[2.1267,.441],[2.1239,.4688],[2.1223,.4854],[2.122,.491]]]},{o:[[3.05,-.002],[3.0452,-.0021],[3.0387,-.0022],[3.0305,-.0025],[3.0207,-.0029],[3.0092,-.0034],[2.996,-.004],[2.9825,-.0046],[2.9699,-.0051],[2.9583,-.0055],[2.9476,-.0058],[2.9378,-.0059],[2.929,-.006],[2.9239,-.0059],[2.9181,-.0058],[2.9115,-.0055],[2.9041,-.0051],[2.8959,-.0046],[2.887,-.004],[2.87,-.003],[2.8487,.0443],[2.8282,.0874],[2.8085,.1265],[2.7896,.1614],[2.7714,.1923],[2.754,.219],[2.754,.193],[2.7542,.1713],[2.7548,.1477],[2.7557,.122],[2.7571,.0943],[2.7589,.0647],[2.761,.033],[2.761,.034],[2.7613,.0314],[2.7616,.0282],[2.7618,.0245],[2.7619,.0202],[2.762,.0154],[2.762,.01],[2.7494,.0051],[2.7344,.0011],[2.717,-.002],[2.6971,-.0042],[2.6748,-.0056],[2.65,-.006],[2.626,-.005],[2.573,-.005],[2.5696,0],[2.5669,.0151],[2.5648,.0403],[2.5632,.0754],[2.5623,.1207],[2.562,.176],[2.5619,.2307],[2.5617,.2854],[2.5612,.3401],[2.5607,.3949],[2.5599,.4497],[2.559,.5045],[2.5579,.5557],[2.5567,.5996],[2.5553,.6361],[2.5537,.6654],[2.5519,.6873],[2.55,.702],[2.577,.706],[2.5964,.7086],[2.6147,.7109],[2.6317,.713],[2.6477,.7149],[2.6624,.7166],[2.676,.718],[2.6891,.7192],[2.7022,.7202],[2.7155,.721],[2.7289,.7216],[2.7424,.7219],[2.756,.722],[2.7703,.7219],[2.7839,.7216],[2.7967,.721],[2.8089,.7202],[2.8203,.7192],[2.831,.718],[2.8501,.7149],[2.8688,.7104],[2.8871,.7045],[2.905,.6971],[2.9225,.6883],[2.9395,.678],[2.9558,.6666],[2.9709,.6543],[2.985,.6412],[2.9979,.6273],[3.0098,.6126],[3.0205,.597],[3.0298,.5809],[3.0374,.5647],[3.0434,.5483],[3.0476,.5317],[3.0502,.5149],[3.051,.498],[3.0501,.4814],[3.0474,.4643],[3.043,.4467],[3.0368,.4287],[3.0288,.4101],[3.019,.391],[3.012,.3793],[3.0042,.3683],[2.9958,.358],[2.9866,.3483],[2.9766,.3393],[2.966,.331],[2.9546,.3235],[2.9426,.3171],[2.9297,.3118],[2.9162,.3074],[2.902,.3042],[2.887,.302],[2.8963,.2859],[2.906,.2696],[2.9162,.253],[2.927,.2362],[2.9383,.2192],[2.95,.202],[2.9522,.1982],[2.9543,.1949],[2.9562,.192],[2.958,.1896],[2.9596,.1876],[2.961,.186],[2.9739,.1662],[2.9859,.1474],[2.9971,.1298],[3.0074,.1131],[3.0169,.0975],[3.0255,.083],[3.0334,.069],[3.0409,.0549],[3.0479,.0408],[3.0544,.0266],[3.0604,.0123],[3.066,-.002]],h:[[[2.8464,.5119],[2.8448,.5231],[2.842,.5327],[2.8381,.5408],[2.8331,.5472],[2.827,.552],[2.8227,.5545],[2.8183,.5567],[2.8139,.5585],[2.8094,.56],[2.805,.5612],[2.8005,.562],[2.7959,.5626],[2.7911,.5631],[2.7861,.5635],[2.7809,.5638],[2.7756,.5639],[2.77,.564],[2.727,.557],[2.7276,.5473],[2.7281,.538],[2.7285,.5292],[2.7288,.521],[2.7289,.5132],[2.729,.506],[2.7291,.4892],[2.7293,.4747],[2.7298,.4625],[2.7303,.4527],[2.7311,.4452],[2.732,.44],[2.7379,.4394],[2.7442,.4389],[2.751,.4385],[2.7582,.4382],[2.7659,.4381],[2.774,.438],[2.7816,.4381],[2.789,.4383],[2.7963,.4387],[2.8033,.4393],[2.8102,.4401],[2.817,.441],[2.8215,.4427],[2.8257,.445],[2.8295,.448],[2.833,.4517],[2.8362,.456],[2.839,.461],[2.8414,.4665],[2.8434,.4723],[2.845,.4785],[2.8461,.485],[2.8468,.4918],[2.847,.499]]]},{o:[[3.288,.699],[3.2879,.6599],[3.2877,.6208],[3.2872,.5815],[3.2867,.5421],[3.2859,.5026],[3.285,.463],[3.2838,.4122],[3.2828,.3651],[3.282,.3217],[3.2814,.2821],[3.2811,.2462],[3.281,.214],[3.2812,.179],[3.2817,.1441],[3.2825,.1092],[3.2837,.0744],[3.2852,.0397],[3.287,.005],[3.2807,4e-4],[3.2717,-.0033],[3.26,-.0063],[3.2457,-.0083],[3.2287,-.0096],[3.209,-.01],[3.1975,-.01],[3.1871,-.0099],[3.1778,-.0097],[3.1694,-.0096],[3.1622,-.0093],[3.156,-.009],[3.144,-.008],[3.126,-.007],[3.119,-.0072],[3.1114,-.0079],[3.1033,-.009],[3.0944,-.0106],[3.085,-.0126],[3.075,-.015],[3.0768,.0143],[3.0783,.0442],[3.0795,.0747],[3.0803,.1059],[3.0808,.1376],[3.081,.17],[3.0809,.184],[3.0808,.2001],[3.0805,.2182],[3.0801,.2384],[3.0796,.2607],[3.079,.285],[3.078,.343],[3.0768,.3772],[3.0758,.4092],[3.075,.439],[3.0744,.4666],[3.0741,.4919],[3.074,.515],[3.0743,.5479],[3.075,.5807],[3.0762,.6132],[3.078,.6457],[3.0802,.6779],[3.083,.71],[3.0874,.7106],[3.0919,.7111],[3.0965,.7115],[3.1012,.7118],[3.1061,.7119],[3.111,.712],[3.1138,.712],[3.117,.7118],[3.1205,.7116],[3.1243,.7113],[3.1285,.711],[3.133,.7105],[3.1378,.7101],[3.1429,.7098],[3.1482,.7096],[3.1539,.7096],[3.1598,.7097],[3.166,.71],[3.1827,.7091],[3.1983,.7084],[3.2128,.708],[3.226,.7078],[3.2381,.7078],[3.249,.708],[3.288,.708]],h:[]},{o:[[3.506,.348],[3.5061,.3279],[3.5063,.3089],[3.5067,.291],[3.5073,.2742],[3.5081,.2586],[3.509,.244],[3.5103,.235],[3.5121,.2262],[3.5145,.2174],[3.5174,.2087],[3.5209,.2],[3.525,.1915],[3.5295,.1835],[3.5342,.1763],[3.5393,.1701],[3.5446,.1648],[3.5501,.1605],[3.556,.157],[3.5672,.1573],[3.5774,.1597],[3.5867,.164],[3.5951,.1703],[3.6025,.1787],[3.609,.189],[3.608,.189],[3.6107,.1959],[3.613,.2038],[3.6147,.2127],[3.616,.2228],[3.6168,.2339],[3.617,.246],[3.6171,.2556],[3.6174,.2646],[3.618,.2727],[3.6188,.2802],[3.6198,.287],[3.621,.293],[3.6293,.2918],[3.6374,.2908],[3.6455,.29],[3.6534,.2894],[3.6613,.2891],[3.669,.289],[3.715,.29],[3.7269,.2898],[3.7386,.2891],[3.75,.288],[3.7612,.2864],[3.7722,.2844],[3.783,.282],[3.7867,.2702],[3.7897,.2583],[3.792,.2462],[3.7937,.234],[3.7947,.2216],[3.795,.209],[3.7942,.1902],[3.7918,.1717],[3.7879,.1535],[3.7823,.1357],[3.7752,.1182],[3.7665,.101],[3.7564,.0845],[3.7451,.0691],[3.7326,.0548],[3.7189,.0414],[3.7041,.0292],[3.688,.018],[3.671,.0082],[3.6534,0],[3.6353,-.0065],[3.6164,-.0113],[3.597,-.0145],[3.577,-.016],[3.5708,-.0169],[3.5643,-.0177],[3.5575,-.0182],[3.5503,-.0187],[3.5428,-.0189],[3.535,-.019],[3.5095,-.018],[3.4851,-.0151],[3.4617,-.0103],[3.4394,-.0034],[3.4182,.0053],[3.398,.016],[3.3798,.0286],[3.3644,.0432],[3.352,.0597],[3.3424,.0782],[3.3358,.0986],[3.332,.121],[3.3305,.1548],[3.3292,.1893],[3.3283,.2248],[3.3276,.261],[3.3271,.2981],[3.327,.336],[3.327,.3667],[3.3271,.3956],[3.3272,.4225],[3.3274,.4476],[3.3277,.4707],[3.328,.492],[3.329,.537],[3.3288,.5421],[3.3288,.5475],[3.3291,.5531],[3.3297,.559],[3.3305,.5651],[3.3315,.5715],[3.3327,.5779],[3.3341,.584],[3.3356,.5899],[3.3373,.5955],[3.3391,.6009],[3.341,.606],[3.3442,.6137],[3.3476,.6213],[3.3514,.629],[3.3554,.6367],[3.3598,.6443],[3.3645,.652],[3.3694,.6594],[3.3743,.6664],[3.3794,.673],[3.3845,.6791],[3.3897,.6848],[3.395,.69],[3.4026,.6955],[3.4112,.7008],[3.421,.7057],[3.4319,.7104],[3.4439,.7149],[3.457,.719],[3.4701,.7227],[3.4833,.7257],[3.4968,.728],[3.5103,.7297],[3.5241,.7307],[3.538,.731],[3.5604,.7301],[3.5824,.7275],[3.604,.7231],[3.6251,.717],[3.6458,.7091],[3.666,.6995],[3.6853,.6884],[3.7033,.6759],[3.72,.6623],[3.7353,.6473],[3.7493,.631],[3.762,.6135],[3.773,.5951],[3.782,.5761],[3.789,.5566],[3.794,.5366],[3.797,.5161],[3.798,.495],[3.7976,.4823],[3.7964,.4697],[3.7945,.457],[3.7918,.4443],[3.7883,.4317],[3.784,.419],[3.7704,.4163],[3.7576,.414],[3.7455,.4123],[3.7342,.411],[3.7237,.4103],[3.714,.41],[3.7005,.4104],[3.6854,.4114],[3.6688,.4133],[3.6504,.4158],[3.6305,.419],[3.609,.423],[3.606,.461],[3.6051,.4757],[3.6038,.4892],[3.6021,.5014],[3.6,.5123],[3.5975,.522],[3.5945,.5305],[3.5907,.5377],[3.5858,.5434],[3.5796,.5479],[3.5723,.5509],[3.5637,.5527],[3.554,.553],[3.5537,.553],[3.5533,.5529],[3.5529,.5529],[3.5524,.5528],[3.552,.5527],[3.5515,.5525],[3.551,.5523],[3.5503,.5522],[3.5496,.5521],[3.5488,.5521],[3.548,.552],[3.547,.552],[3.548,.552],[3.5384,.55],[3.5304,.5474],[3.524,.5443],[3.5191,.5404],[3.5158,.536],[3.514,.531],[3.5133,.5281],[3.5126,.5222],[3.5118,.5132],[3.5109,.5012],[3.51,.4861],[3.509,.468],[3.5081,.4483],[3.5073,.4284],[3.5067,.4085],[3.5063,.3884],[3.5061,.3683]],h:[]},{o:[[4.1681,-.0097],[4.1528,-.0088],[4.137,-.0073],[4.1208,-.0051],[4.1041,-.0024],[4.087,.001],[4.0844,.0085],[4.0814,.0183],[4.078,.0305],[4.0741,.045],[4.0698,.0618],[4.065,.081],[4.0602,.1005],[4.0557,.1177],[4.0515,.1325],[4.0477,.145],[4.0442,.1552],[4.041,.163],[4.021,.164],[4.004,.163],[4.0025,.158],[4.0008,.1511],[3.9987,.1422],[3.9964,.1314],[3.9939,.1187],[3.991,.104],[3.9887,.0914],[3.9863,.0796],[3.984,.0686],[3.9817,.0584],[3.9793,.0491],[3.977,.0405],[3.9745,.0325],[3.9717,.0247],[3.9685,.0171],[3.965,.0098],[3.9612,.0028],[3.957,-.004],[3.9534,-.0046],[3.9492,-.0051],[3.9445,-.0055],[3.9392,-.0058],[3.9334,-.0059],[3.927,-.006],[3.9234,-.0059],[3.9187,-.0058],[3.9127,-.0055],[3.9057,-.0051],[3.8974,-.0046],[3.888,-.004],[3.8611,-.0028],[3.8386,-.0018],[3.8203,-.001],[3.8062,-4e-4],[3.7965,-1e-4],[3.791,0],[3.7911,.002],[3.7912,.0048],[3.7915,.0084],[3.7919,.0127],[3.7924,.0177],[3.793,.0235],[3.7937,.0298],[3.7946,.0363],[3.7955,.0431],[3.7966,.0502],[3.7977,.0575],[3.799,.065],[3.821,.191],[3.8296,.2416],[3.8381,.2899],[3.8464,.336],[3.8546,.3799],[3.8626,.4216],[3.8705,.461],[3.8787,.4997],[3.8878,.5391],[3.8976,.5793],[3.9083,.6201],[3.9197,.6617],[3.932,.704],[3.9369,.7046],[3.9424,.7051],[3.9485,.7055],[3.9551,.7058],[3.9623,.7059],[3.97,.706],[3.976,.706],[3.9976,.7061],[4.019,.7066],[4.0403,.7073],[4.0613,.7082],[4.0823,.7095],[4.103,.711],[4.1069,.6954],[4.1108,.6798],[4.1145,.6644],[4.1181,.649],[4.1216,.6337],[4.125,.6185],[4.1283,.6036],[4.1314,.5892],[4.1345,.5754],[4.1374,.5621],[4.1403,.5493],[4.143,.537],[4.1531,.4933],[4.162,.4547],[4.1697,.4213],[4.1763,.393],[4.1818,.3699],[4.186,.352],[4.252,-.003],[4.2412,-.0051],[4.2301,-.0069],[4.2188,-.0083],[4.2071,-.0092],[4.1952,-.0098],[4.183,-.01]],h:[[[4.021,.501],[4.0209,.5003],[4.0208,.4983],[4.0205,.495],[4.0201,.4903],[4.0196,.4843],[4.019,.477],[4.0179,.4529],[4.0167,.4304],[4.0152,.4098],[4.0137,.3908],[4.0119,.3735],[4.01,.358],[4.001,.291],[4.043,.291],[4.0363,.3521],[4.0309,.4021],[4.0267,.441],[4.0239,.4688],[4.0223,.4854],[4.022,.491]]]}]},XLVI:{w:1.597,p:[{o:[[.4,.139],[.4075,.1144],[.4148,.0901],[.4218,.066],[.4284,.0421],[.4349,.0184],[.441,-.005],[.4334,-.0044],[.4264,-.0039],[.4203,-.0035],[.4148,-.0032],[.41,-.0031],[.406,-.003],[.344,-.004],[.3301,-.0038],[.3172,-.0031],[.3053,-.002],[.2942,-4e-4],[.2841,.0016],[.275,.004],[.2723,.0103],[.2696,.0172],[.2669,.0248],[.2641,.0329],[.2613,.0416],[.2585,.051],[.2556,.061],[.2527,.0718],[.2496,.0833],[.2465,.0954],[.2433,.1084],[.24,.122],[.2378,.1296],[.2352,.1389],[.2323,.15],[.2289,.1629],[.2251,.1776],[.221,.194],[.215,.174],[.2105,.1583],[.2056,.1417],[.2004,.1242],[.1948,.106],[.1888,.0869],[.1825,.067],[.1764,.0481],[.1711,.0322],[.1666,.0192],[.1629,.0092],[.1601,.0021],[.158,-.002],[.121,-.003],[.1163,-.0033],[.111,-.0036],[.105,-.0037],[.0983,-.0039],[.091,-.004],[.083,-.004],[.0664,-.0037],[.0504,-.0027],[.0352,-.001],[.0208,.0013],[.007,.0043],[-.006,.008],[.0016,.031],[.0103,.0578],[.0201,.0886],[.0311,.1233],[.0432,.162],[.0565,.2045],[.0692,.2455],[.0796,.2797],[.0876,.3069],[.0934,.3272],[.0968,.3405],[.098,.347],[.0851,.4019],[.0696,.4578],[.0515,.5148],[.0309,.5728],[.0077,.6319],[-.018,.692],[.0033,.6935],[.026,.6948],[.05,.6957],[.0753,.6964],[.102,.6969],[.13,.697],[.164,.697],[.1676,.6831],[.1717,.6673],[.1762,.6498],[.1813,.6303],[.1869,.6091],[.193,.586],[.1989,.5638],[.2041,.5451],[.2085,.53],[.2121,.5184],[.2149,.5104],[.217,.506],[.232,.557],[.237,.5757],[.2427,.5964],[.249,.6192],[.256,.6441],[.2637,.671],[.272,.7],[.2965,.7012],[.3233,.7022],[.3525,.703],[.384,.7036],[.4178,.7039],[.454,.704],[.346,.341],[.3492,.3261],[.3527,.3106],[.3565,.2945],[.3607,.2779],[.3652,.2607],[.37,.243],[.375,.2251],[.38,.2074],[.385,.19],[.39,.1728],[.395,.1558]],h:[]},{o:[[.91,.037],[.9099,.0303],[.9096,.0244],[.9091,.0191],[.9084,.0146],[.9076,.0107],[.9065,.0075],[.9052,.0048],[.9038,.0026],[.9021,6e-4],[.9003,-9e-4],[.8982,-.0022],[.896,-.003],[.8934,-.0036],[.8902,-.0041],[.8865,-.0045],[.8822,-.0048],[.8774,-.0049],[.872,-.005],[.865,-.005],[.849,-.004],[.823,-.005],[.8007,-.0056],[.7751,-.0061],[.7462,-.0065],[.7141,-.0068],[.6787,-.0069],[.64,-.007],[.603,-.007],[.5686,-.0069],[.5367,-.0067],[.5076,-.0066],[.481,-.0063],[.457,-.006],[.457,.017],[.4591,.0721],[.4609,.1272],[.4622,.1825],[.4632,.2379],[.4638,.2934],[.464,.349],[.4639,.3673],[.4638,.3896],[.4635,.4158],[.4631,.4459],[.4626,.48],[.462,.518],[.462,.542],[.462,.579],[.4617,.5854],[.4614,.5933],[.4612,.6028],[.4611,.6137],[.461,.6261],[.461,.64],[.46,.705],[.465,.7066],[.4706,.7082],[.4768,.7096],[.4836,.711],[.491,.7123],[.499,.7135],[.5073,.7146],[.5157,.7154],[.524,.7161],[.5323,.7166],[.5407,.7169],[.549,.717],[.5583,.7169],[.5677,.7166],[.577,.716],[.5863,.7152],[.5957,.7142],[.605,.713],[.614,.7116],[.6224,.71],[.6302,.7083],[.6374,.7063],[.644,.7043],[.65,.702],[.6494,.6788],[.6489,.6572],[.6485,.6372],[.6482,.6189],[.6481,.6021],[.648,.587],[.6481,.5653],[.6482,.5403],[.6485,.512],[.6489,.4803],[.6494,.4453],[.65,.407],[.6503,.3854],[.6506,.3607],[.6508,.3327],[.6509,.3017],[.651,.2674],[.651,.23],[.651,.165],[.6624,.1649],[.6747,.1647],[.6877,.1643],[.7017,.1637],[.7164,.1629],[.732,.162],[.785,.16],[.7989,.1591],[.8124,.1583],[.8257,.1578],[.8388,.1573],[.8515,.1571],[.864,.157],[.8725,.1571],[.8807,.1572],[.8885,.1575],[.896,.1579],[.9032,.1584],[.91,.159],[.91,.1518],[.9099,.1454],[.9097,.14],[.9096,.1354],[.9093,.1318],[.909,.129],[.909,.13],[.9084,.1214],[.908,.1137],[.9077,.1067],[.9077,.1007],[.9077,.0954],[.908,.091],[.909,.072],[.9093,.0677],[.9096,.0628],[.9097,.0573],[.9099,.0511],[.91,.0444]],h:[]},{o:[[1.19,-.004],[1.1831,-.004],[1.1769,-.0041],[1.1715,-.0043],[1.1669,-.0044],[1.1631,-.0047],[1.16,-.005],[1.15,-.006],[1.144,-.0066],[1.1379,-.0071],[1.1318,-.0075],[1.1256,-.0078],[1.1193,-.0079],[1.113,-.008],[1.0928,-.0077],[1.0741,-.0067],[1.057,-.005],[1.0414,-.0027],[1.0274,3e-4],[1.015,.004],[.9876,.1081],[.9633,.2157],[.9423,.3267],[.9243,.4413],[.9096,.5594],[.898,.681],[.9015,.6842],[.9061,.6871],[.9117,.6897],[.9184,.6921],[.9262,.6942],[.935,.696],[.9445,.6975],[.9543,.6988],[.9645,.6997],[.975,.7004],[.9858,.7009],[.997,.701],[1.0079,.7008],[1.0192,.7002],[1.031,.6993],[1.0432,.6979],[1.0559,.6961],[1.069,.694],[1.075,.605],[1.077,.5727],[1.0791,.5419],[1.0813,.5126],[1.0834,.4848],[1.0857,.4584],[1.088,.4335],[1.0905,.4094],[1.0933,.3853],[1.0965,.3614],[1.1,.3375],[1.1038,.3137],[1.108,.29],[1.1124,.3108],[1.1174,.3367],[1.1233,.3675],[1.1298,.4033],[1.137,.4442],[1.145,.49],[1.1544,.545],[1.1628,.5921],[1.17,.6312],[1.1761,.6624],[1.1811,.6857],[1.185,.701],[1.1983,.6986],[1.2122,.6966],[1.2268,.695],[1.2419,.6939],[1.2576,.6932],[1.274,.693],[1.2899,.6929],[1.3041,.6926],[1.3168,.692],[1.3278,.6912],[1.3372,.6902],[1.345,.689],[1.358,.689],[1.3474,.6342],[1.3364,.58],[1.325,.5262],[1.3131,.473],[1.3008,.4203],[1.288,.368],[1.2744,.3143],[1.2598,.2573],[1.244,.197],[1.2271,.1333],[1.2091,.0663]],h:[]},{o:[[1.574,.699],[1.5739,.6599],[1.5737,.6208],[1.5733,.5815],[1.5727,.5421],[1.5719,.5026],[1.571,.463],[1.5698,.4122],[1.5688,.3651],[1.568,.3217],[1.5674,.2821],[1.5671,.2462],[1.567,.214],[1.5672,.179],[1.5677,.1441],[1.5685,.1092],[1.5697,.0744],[1.5712,.0397],[1.573,.005],[1.5667,4e-4],[1.5577,-.0033],[1.546,-.0063],[1.5317,-.0083],[1.5147,-.0096],[1.495,-.01],[1.4835,-.01],[1.4731,-.0099],[1.4638,-.0097],[1.4554,-.0096],[1.4482,-.0093],[1.442,-.009],[1.43,-.008],[1.412,-.007],[1.405,-.0072],[1.3974,-.0079],[1.3893,-.009],[1.3804,-.0106],[1.371,-.0126],[1.361,-.015],[1.3628,.0143],[1.3643,.0442],[1.3655,.0747],[1.3663,.1059],[1.3668,.1376],[1.367,.17],[1.3669,.184],[1.3668,.2001],[1.3665,.2182],[1.3661,.2384],[1.3656,.2607],[1.365,.285],[1.364,.343],[1.3628,.3772],[1.3618,.4092],[1.361,.439],[1.3604,.4666],[1.3601,.4919],[1.36,.515],[1.3602,.5479],[1.361,.5807],[1.3622,.6132],[1.364,.6457],[1.3662,.6779],[1.369,.71],[1.3734,.7106],[1.3779,.7111],[1.3825,.7115],[1.3872,.7118],[1.3921,.7119],[1.397,.712],[1.3998,.712],[1.403,.7118],[1.4065,.7116],[1.4103,.7113],[1.4145,.711],[1.419,.7105],[1.4238,.7101],[1.4289,.7098],[1.4343,.7096],[1.4399,.7096],[1.4458,.7097],[1.452,.71],[1.4688,.7091],[1.4843,.7084],[1.4988,.708],[1.512,.7078],[1.5241,.7078],[1.535,.708],[1.574,.708]],h:[]}]}}};var cn=(i,t=0,e=1)=>i<t?t:i>e?e:i,be=(i,t,e)=>i+(t-i)*e,Wt=(i,t,e)=>cn((i-t)/(e-t)),Qn=i=>i*i*(3-2*i),Fe=i=>i*i*i*(i*(i*6-15)+10),En=(i,t=1.4)=>(i-=1,i*i*((t+1)*i+t)+1),G0=i=>1-Math.pow(1-i,3);function jn(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xe(i){let t=i.map(o=>o[0]),e=i.map(o=>o[1]),n=t.length,s=[],r=new Array(n);for(let o=0;o<n-1;o++)s[o]=(e[o+1]-e[o])/(t[o+1]-t[o]);r[0]=0,r[n-1]=0;for(let o=1;o<n-1;o++)r[o]=s[o-1]*s[o]<=0?0:(()=>{let a=t[o]-t[o-1],l=t[o+1]-t[o],c=2*l+a,h=l+2*a;return(c+h)/(c/s[o-1]+h/s[o])})();return o=>{if(o<=t[0])return e[0];if(o>=t[n-1])return e[n-1];let a=0;for(;o>t[a+1];)a++;let l=t[a+1]-t[a],c=(o-t[a])/l,h=c*c,d=h*c;return(2*d-3*h+1)*e[a]+(d-2*h+c)*l*r[a]+(-2*d+3*h)*e[a+1]+(d-h)*l*r[a+1]}}var js,cl;function X4(){let t=jn(4),e=()=>{let l=document.createElement("canvas");return l.width=l.height=512,l},n=e(),s=n.getContext("2d");s.fillStyle="#808080",s.fillRect(0,0,512,512);let r=s.getImageData(0,0,512,512);for(let l=0;l<r.data.length;l+=4){let c=128+(t()-.5)*46;r.data[l]=r.data[l+1]=r.data[l+2]=c}s.putImageData(r,0,0);for(let l=0;l<900;l++){let c=t()*512,h=t()*512,d=8+t()*26,u=t()*6.28;s.strokeStyle=t()<.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.14)",s.lineWidth=.6+t()*.9;for(let f of[0,-512,512])for(let p of[0,-512,512])s.beginPath(),s.moveTo(c+f,h+p),s.quadraticCurveTo(c+f+Math.cos(u)*d*.5+(t()-.5)*8,h+p+Math.sin(u)*d*.5,c+f+Math.cos(u)*d,h+p+Math.sin(u)*d),s.stroke()}cl=new li(n);let o=e(),a=o.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,512,512),a.globalAlpha=.07,a.drawImage(n,0,0),js=new li(o),js.colorSpace=Pe;for(let l of[js,cl])l.wrapS=l.wrapT=y0,l.anisotropy=4}function Ki(i,t={}){return js||X4(),new We({color:i,map:js,bumpMap:cl,bumpScale:t.bump??.9,...t.side?{side:t.side}:{}})}function tr(i,t=.32){return new We({color:new It(i).lerp(new It("#fff"),t)})}var q4=(i,t)=>[Ki(i),tr(i,t)];function wn(i,t=1,e=0,n=0){return i.map(({o:s,h:r})=>{let o=new ge(s.map(a=>new it(a[0]*t+e,a[1]*t+n)));for(let a of r||[])o.holes.push(new an(a.map(l=>new it(l[0]*t+e,l[1]*t+n))));return o})}function Y4(i,t){let e=i.attributes.uv;for(let n=0;n<e.count;n++)e.setXY(n,e.getX(n)*t,e.getY(n)*t);return i}function V0(i,t=.05,e=.4,n=14){return Y4(new Rs(i,{depth:t,bevelEnabled:!1,curveSegments:n}),e)}function _e(i,t,e=.05,n={}){let s=new Se(V0(i,e,n.uv??.4,n.seg),q4(t,n.edge));return s.castShadow=n.cast!==!1,s.receiveShadow=!0,s}function pa(i,t,e,n=-i/2,s=-t/2){let r=new ge;return r.moveTo(n+e,s),r.lineTo(n+i-e,s),r.absarc(n+i-e,s+e,e,-Math.PI/2,0),r.lineTo(n+i,s+t-e),r.absarc(n+i-e,s+t-e,e,0,Math.PI/2),r.lineTo(n+e,s+t),r.absarc(n+e,s+t-e,e,Math.PI/2,Math.PI),r.lineTo(n,s+e),r.absarc(n+e,s+e,e,Math.PI,1.5*Math.PI),r}function ma(i=.34,t=.5){let s=[],r=[],o=[],a=c=>{let h=Math.pow(Math.sin(Math.PI*Math.pow(c,.82)),.9)*.27;return Math.max(.004,h*(1-.55*Math.pow(c,6))+.012*Math.sin(c*34)*Math.sin(Math.PI*c))};for(let c of[-1,1]){let h=s.length/3;for(let d=0;d<=20;d++){let u=d/20;for(let f=0;f<=2;f++){let p=f/2,x=a(u)*p;s.push(c*x,u,x*i*1.2+-t*.35*u*u+.012*Math.sin(u*30)*p),r.push(.5+c*p*.5,u)}}for(let d=0;d<20;d++)for(let u=0;u<2;u++){let f=h+d*3+u,p=f+1,x=f+2+1,g=x+1;c>0?o.push(f,p,g,f,g,x):o.push(f,g,p,f,x,g)}}let l=new on;return l.setAttribute("position",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function Jh(){let i=document.createElement("canvas");i.width=256,i.height=512;let t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,512);let e=jn(9);for(let s=0;s<5e3;s++)t.fillStyle=`rgba(0,0,0,${e()*.05})`,t.fillRect(e()*256,e()*512,2,2);t.strokeStyle="rgba(0,0,0,.30)",t.lineCap="round",t.lineWidth=5,t.beginPath(),t.moveTo(128,512),t.lineTo(128,0),t.stroke();for(let s=0;s<11;s++){let r=480-s*42;t.lineWidth=3.4-s*.12;for(let o of[-1,1])t.beginPath(),t.moveTo(128,r),t.quadraticCurveTo(128+o*66,r-16,128+o*122,r-66),t.stroke()}let n=new li(i);return n.colorSpace=Pe,n.anisotropy=4,n}function $h(i=16,t=12){let e=new Cs(1,i,t);e.rotateX(Math.PI/2);let n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=r-.16*Math.sin(o*2.2);a>0?a=a*.92-.42*Math.exp(-(l*l)/.022)*Math.sqrt(Math.max(0,1-o*o)):a*=.62,n.setXYZ(s,r*.68,o,a*.6)}return e.computeVertexNormals(),e}function Ii(i,t,e,n=!0){let s=new xs(i,t,e);return s.castShadow=n,s.receiveShadow=!0,s.frustumCulled=!1,s}var hl=["#4d6b48","#6b8759","#8aa36b","#a9bd80","#c9d69a"],Z4=["#fff3dc","#e2231a","#f6891f","#ffe01b","#6f0a78"],xe=ke.wingRings[0].length/2;function J4(i){let t=new Float32Array(xe*2),e=1.02*(1-.165*i),n=1.42*(1-.15*i),s=.018+.032*i,r=220;for(let o=0;o<xe;o++){let a,l;if(o<=r){let c=o/r*Math.PI;a=Math.max(s,Math.sin(c)*e),l=Math.cos(c)*n}else{let c=(o-r)/(xe-r);a=s+.03*Math.sin(c*Math.PI),l=be(-n,n,c)}t[o*2]=a,t[o*2+1]=l}return t}var ul=class{constructor(t,e,n){this.k=t,this.side=n,this.A=J4(t),this.B=Float32Array.from(ke.wingRings[4-t]),this.P=new Float32Array(xe*2);let s=this.geo=new on,r=xe*2+xe*4;s.setAttribute("position",new De(new Float32Array(r*3),3).setUsage(O0)),s.setAttribute("normal",new De(new Float32Array(r*3),3).setUsage(O0)),s.setAttribute("uv",new De(new Float32Array(r*2),2).setUsage(O0)),this.idx=new Uint16Array((xe-2)*6+xe*6),s.setIndex(new De(this.idx,1).setUsage(O0)),this.cA=new It(hl[t]),this.cB=new It(Z4[t]),this.mat=[W0(Ki(hl[t]),e),W0(tr(hl[t]),e)],this.mesh=new Se(s,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.customDepthMaterial=W0(new hi({depthPacking:F0}),e),this.tmp=[];for(let o=0;o<xe;o++)this.tmp.push(new it)}update(t){let e=this.k,n=Fe(cn(t*1.35-(4-e)*.0875)),s=this.P,r=this.A,o=this.B,a=be(.13,.028,n),l=be(e*.13,-(4-e)*.034,n),c=Math.sin(n*Math.PI);for(let b=0;b<xe;b++){let S=be(r[b*2],o[b*2],n),T=be(r[b*2+1],o[b*2+1],n);S+=this.side*.17*Math.sin(T*1.9)*(1-n),S+=c*.12*Math.sin(b/xe*Math.PI*6),s[b*2]=S,s[b*2+1]=T,this.tmp[b].set(S,T)}let h=this.geo.attributes.position.array,d=this.geo.attributes.normal.array,u=this.geo.attributes.uv.array;for(let b=0;b<xe;b++){let S=s[b*2],T=s[b*2+1],M=b*3,_=(xe+b)*3;h[M]=S,h[M+1]=T,h[M+2]=l+a,d[M]=0,d[M+1]=0,d[M+2]=1,u[b*2]=S*.4,u[b*2+1]=T*.4,h[_]=S,h[_+1]=T,h[_+2]=l,d[_]=0,d[_+1]=0,d[_+2]=-1,u[(xe+b)*2]=S*.4,u[(xe+b)*2+1]=T*.4;let w=(b+1)%xe,D=s[w*2],A=s[w*2+1],N=-(A-T),k=D-S,P=Math.hypot(N,k)||1;N/=P,k/=P;let z=xe*2+b*4;[[S,T,l+a],[D,A,l+a],[D,A,l],[S,T,l]].forEach((G,Z)=>{let F=(z+Z)*3;h[F]=G[0],h[F+1]=G[1],h[F+2]=G[2],d[F]=N,d[F+1]=k,d[F+2]=0})}let f=Gn.triangulateShape(this.tmp,[]),p=this.idx,x=0,g=Gn.area(this.tmp)>0;for(let[b,S,T]of f){if(x>=(xe-2)*6)break;p[x++]=b,p[x++]=S,p[x++]=T,p[x++]=xe+b,p[x++]=xe+T,p[x++]=xe+S}let m=x;for(let b=0;b<xe;b++){let S=xe*2+b*4;p[x++]=S,p[x++]=S+1,p[x++]=S+2,p[x++]=S,p[x++]=S+2,p[x++]=S+3}this.geo.clearGroups(),this.geo.addGroup(0,m,0),this.geo.addGroup(m,x-m,1);for(let b of["position","normal","uv"])this.geo.attributes[b].needsUpdate=!0;this.geo.index.needsUpdate=!0;let E=this.mat[0].color.copy(this.cA).lerp(this.cB,Fe(Wt(n,.15,.8)));this.mat[1].color.copy(E).lerp($4,.34)}},$4=new It("#fff");function W0(i,t,e=!1){return i.side=Qe,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`uniform float uCurl;uniform float uReveal;
`+(e?`attribute vec4 aCell;
`:"")+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        ${e?`float r_=clamp(uReveal*1.7-aCell.w*1.0,0.,1.);r_=1.-pow(1.-r_,3.);float o_=r_*(1.+.35*(1.-r_)*sin(r_*6.));
        transformed.xy=mix(aCell.xy,transformed.xy,o_);transformed.z=mix(-.07,transformed.z,smoothstep(0.,.25,r_))+.25*sin(r_*3.1416)*(1.-r_);`:""}
        transformed.z+=uCurl*(transformed.x*transformed.x*.32-abs(transformed.x)*.06)+uCurl*.05*sin(transformed.y*2.2)*abs(transformed.x);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal=normalize(objectNormal+vec3(-uCurl*position.x*.64*objectNormal.z,0.,0.));`)},i.customProgramCacheKey=()=>"wing"+e,i}function Kh(i,t,e,n,s){let r=wn(i).map((l,c)=>{let h=V0([l],e),d=i[c].o,u=0,f=0;for(let m of d)u+=m[0],f+=m[1];u/=d.length,f/=d.length;let p=h.attributes.position.count,x=new Float32Array(p*4),g=cn(Math.hypot(u,f)/1.75);for(let m=0;m<p;m++)x[m*4]=u,x[m*4+1]=f,x[m*4+3]=g*.7;return h.setAttribute("aCell",new De(x,4)),h.translate(0,0,t),h}),o=_a(r),a=new Se(o,[W0(Ki(n),s,!0),W0(tr(n),s,!0)]);return a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.customDepthMaterial=W0(new hi({depthPacking:F0}),s,!0),a}function _a(i){let t=Object.keys(i[0].attributes),e=[[],[]];for(let o of i)for(let a of o.groups)e[a.materialIndex].push([o,a.start,a.count]);let n=new on,s=e.map(o=>o.reduce((a,l)=>a+l[2],0)),r=s[0]+s[1];for(let o of t){let a=i[0].attributes[o].itemSize,l=new Float32Array(r*a),c=0;for(let h of e)for(let[d,u,f]of h)l.set(d.attributes[o].array.subarray(u*a,(u+f)*a),c),c+=f*a;n.setAttribute(o,new De(l,a))}return n.addGroup(0,s[0],0),n.addGroup(s[0],s[1],1),n}var ga=class{constructor(){this.group=new se,this.inner=new se,this.group.add(this.inner),this.uni={uCurl:{value:0},uReveal:{value:0}},this.u=-1,this.halves=[];let t=Kh(ke.wingRed,.03,.03,"#e5201b",this.uni),e=Kh(ke.wingYellow,.055,.03,"#ffe81a",this.uni);for(let r of[1,-1]){let o=new se,a=[];o.scale.x=r;for(let h=0;h<5;h++){let d=new ul(h,this.uni,r);a.push(d),o.add(d.mesh)}let l=r>0?t:t.clone(),c=r>0?e:e.clone();o.add(l,c),this.inner.add(o),this.halves.push({h:o,sheets:a,cells:[l,c]})}let n=this.body=new se,s=(r,o,a,l=.04)=>{let c=new Se(_a(wn(r).map(h=>V0([h],l))),[Ki(o),tr(o)]);return c.position.z=a,c.castShadow=c.receiveShadow=!0,n.add(c),c};s(ke.bodySkin,"#e9c48c",.06),s(ke.bodyRed,"#e5201b",.1,.05),s(ke.bodyPurple,"#6f0a78",.15,.05),s(ke.bodyYellow,"#ffe81a",.19),this.inner.add(n),this.set(0)}set(t){if(t=cn(t),Math.abs(t-this.u)<1e-4)return;this.u=t;let e=Wt(t,.06,.74);for(let{sheets:r}of this.halves)for(let o of r)o.update(e);let n=this.uni.uReveal.value=Wt(t,.6,1);for(let{cells:r}of this.halves)r.forEach(o=>o.visible=n>.001);let s=Wt(t,.52,.84);this.body.visible=s>0,this.body.scale.set(En(s),Math.max(.001,En(s,1.1)),1)}pose(t,e){this.halves[0].h.rotation.y=-t,this.halves[1].h.rotation.y=t,this.uni.uCurl.value=e}flap(t,e=1,n=.25){let s=Math.sin(t),r=n+e*(.5+.5*s);this.pose(r,.35*Math.cos(t)*e+.12)}};var K4=[[-2.2,2.62,"#b3151b",7],[-3.7,2.66,"#c8231e",9],[-5.3,2.62,"#dc3f22",8],[-7,2.52,"#ea6128",11],[-8.9,2.34,"#f38a34",9],[-11,2.06,"#f8ae3c",12],[-15,3.6,"#1c5a44",7],[-19,3.5,"#2a7850",8],[-23.5,3.5,"#5f9a4f",9],[-28,3.5,"#a9bf55",8],[-32.5,3.6,"#f4c83a",10]];function Q4(i,t,e,n=.055){let s=[],r=t*18;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=i*(1+n*Math.pow(Math.abs(Math.sin(a*t/2+e)),.7)*1.6-n+.03*Math.sin(a*3+e*2));s.push(new it(Math.cos(a)*l,Math.sin(a)*l))}return new an(s)}function dl(){let i=(t,e,n,s,r,o)=>{let a=new ge;a.absarc(e,n,t,0,Math.PI*2);let l=V0([a],r,.4,t>.9?10:t>.4?8:4);l.translate(0,0,s);let c=l.attributes.position.count,h=new Float32Array(c*3),d=new It(o);for(let u=0;u<c;u++)h.set([d.r,d.g,d.b],u*3);return l.setAttribute("color",new De(h,3)),l};return _a([i(1,0,0,0,.16,"#7d0f1c"),i(.84,-.07,.08,.16,.12,"#c91c26"),i(.5,-.2,.24,.28,.1,"#ec4a3a"),i(.13,-.36,.44,.38,.05,"#fff1dc")])}var xa=class{constructor(t,e){this.group=new se,this.layers=[];let n=jn(21);K4.forEach(([o,a,l,c],h)=>{let d=new ge([[-26,-20],[26,-20],[26,20],[-26,20]].map(f=>new it(...f)));d.holes.push(Q4(a,c,h*1.3,h<6?.055:.09));let u=_e([d],l,.1,{uv:.28,edge:.42});h&&h<6&&u.material.forEach(f=>{f.emissive=f.color.clone(),f.emissiveIntensity=.1+h*.05}),u.position.z=o,u.userData.spin=(h%2?1:-1)*(.12+h*.025),this.group.add(u),this.layers.push(u)}),this.char=["\u52C1","\u9999"].map((o,a)=>{let l=ke.text[o],c=_e(wn(l.p,1,-l.w/2,-.38),"#fff3dc",.09,{uv:.6,edge:.1});return this.group.add(c),c}),this.leaves=[];let s=150;for(let o=0;o<s;o++){let a=-10.5-n()*25,l=n()*Math.PI*2,c=2.9+n()*2.6;this.leaves.push({z:a,a:l,rad:c,s:1.5+n()*1.9,in:l+Math.PI+(n()-.5)*1.5,tx:(n()-.5)*1.1,ty:(n()-.5)*.9,p:n()*6.28})}this.leaf=Ii(ma(),t,s);let r=["#0f4636","#1b5f43","#2c7a4c","#4d8f4b","#7ba351","#14503f"].map(o=>new It(o));this.leaves.forEach((o,a)=>this.leaf.setColorAt(a,r[Math.floor(n()*r.length)])),this.group.add(this.leaf),this.ch=[];for(let o=0;o<26;o++){let a=-11-n()*23,l=n()*Math.PI*2,c=2.75+n()*1.1,h=3+Math.floor(n()*4);for(let d=0;d<h;d++)this.ch.push({z:a+d*.12,x:Math.cos(l)*c+(n()-.5)*.9,y:Math.sin(l)*c+(n()-.5)*.9,s:.2+n()*.13,p:n()*6.28})}this.cherry=Ii(dl(),e,this.ch.length),this.group.add(this.cherry),this.o=new Ue}update(t,e,n,s){if(this.group.visible=t<2.12,!this.group.visible)return;let r=Wt(t,.6,2);this.layers.forEach((h,d)=>{h.rotation.z=h.userData.spin*(r*3.2+t*.5)+Math.sin(e*.12+d)*.025,h.visible=h.position.z<n.position.z+.5});let o=Fe(Wt(t,.16,.62)),a=Fe(Wt(t,.6,.95));this.char.forEach((h,d)=>{let u=d?1:-1;h.visible=t<1;let f=s?1.55:2.95;h.scale.set(f,f,1),s?h.position.set(0,-u*(3+o*1.1+Fe(Wt(t,.34,.64))*5.2),-1.95+o*.8):h.position.set(u*(4.4+o*.95+a*5),.42,-1.95+o*.5),h.rotation.z=u*-.06*o,h.rotation.y=s?0:-u*.35*o});let l=t>.5,c=this.o;this.leaf.visible=this.cherry.visible=l,l&&(this.leaves.forEach((h,d)=>{let u=En(Wt(n.position.z-h.z,17,10.5),1.1)*(n.position.z-h.z<-1?0:1);c.position.set(Math.cos(h.a)*h.rad*1.18,Math.sin(h.a)*h.rad*1.1,h.z),c.rotation.set(h.tx+Math.sin(e*.9+h.p)*.06,h.ty,h.in-Math.PI/2+Math.sin(e*.7+h.p)*.05),c.scale.setScalar(Math.max(1e-4,h.s*u)),c.updateMatrix(),this.leaf.setMatrixAt(d,c.matrix)}),this.leaf.instanceMatrix.needsUpdate=!0,this.ch.forEach((h,d)=>{let u=En(Wt(n.position.z-h.z,14,9),2);c.position.set(h.x,h.y+Math.sin(e+h.p)*.03,h.z),c.rotation.set(0,Math.sin(e*.8+h.p)*.2,0),c.scale.setScalar(Math.max(1e-4,h.s*u)),c.updateMatrix(),this.cherry.setMatrixAt(d,c.matrix)}),this.cherry.instanceMatrix.needsUpdate=!0)}};var va={ethiopia:{w:911,h:767,shape:[{o:[[-.6099,.0082],[-.6066,.0028],[-.5952,.0013],[-.0484,.0022],[-.0433,.0051],[-.0404,.0105],[-.0316,.051],[-.0313,.1229],[-.024,.1563],[-.018,.1669],[.0017,.1867],[.0154,.2042],[.0232,.2098],[.0323,.2121],[.0416,.2114],[.0525,.2067],[.0817,.1889],[.1246,.154],[.1692,.1293],[.1979,.1168],[.2755,.09],[.3177,.0785],[.44,.0525],[.4818,.0464],[.5528,.042],[.5674,.0444],[.5801,.0513],[.5952,.0705],[.6082,.1017],[.6106,.1163],[.6103,.1526],[.6078,.162],[.6018,.1725],[.5876,.1856],[.5699,.1933],[.4898,.2203],[.4545,.236],[.4424,.2444],[.3766,.3133],[.297,.3848],[.2616,.4325],[.2285,.4629],[.1947,.5141],[.1659,.5424],[.1348,.5921],[.1295,.6078],[.1318,.6194],[.1447,.6401],[.1541,.6832],[.1667,.7118],[.1666,.7216],[.159,.7598],[.172,.8064],[.1727,.8478],[.1704,.8652],[.1622,.8878],[.1483,.9108],[.1346,.926],[.0969,.9608],[.0689,.9814],[.0325,1.0005],[5e-4,1.0114],[-.0308,1.0177],[-.0641,1.0172],[-.1023,1.0086],[-.1218,.9992],[-.1401,.9865],[-.1666,.9587],[-.2117,.8887],[-.2288,.8488],[-.2349,.8122],[-.2336,.7896],[-.2247,.7753],[-.2074,.7613],[-.1947,.754],[-.1742,.747],[-.1665,.7411],[-.1613,.7331],[-.1595,.7262],[-.1621,.7123],[-.2041,.6628],[-.2451,.6301],[-.2824,.5915],[-.2938,.5755],[-.315,.5373],[-.3751,.4631],[-.403,.4173],[-.4149,.3935],[-.4614,.2745],[-.5205,.1398],[-.533,.1216],[-.5627,.0939],[-.572,.0826],[-.588,.0501],[-.6054,.0208]],h:[]}]},sidama:{w:363,h:412,shape:[{o:[[.0925,1.011],[.0568,1.0176],[.0207,1.0133],[-.0037,1.0017],[-.0393,.9722],[-.0578,.9462],[-.0702,.9124],[-.0856,.8216],[-.0805,.7572],[-.0925,.7284],[-.1121,.7077],[-.1308,.6943],[-.2809,.6229],[-.2965,.6064],[-.3323,.5537],[-.3861,.5201],[-.4105,.4978],[-.4394,.4612],[-.4539,.4332],[-.4597,.4015],[-.4584,.3488],[-.4514,.3274],[-.4326,.2965],[-.354,.2326],[-.3379,.2247],[-.291,.2135],[-.2766,.203],[-.2665,.1882],[-.2499,.1079],[-.2534,.0565],[-.2663,.0155],[-.2649,.0093],[-.257,.0041],[.152,.0046],[.158,.0082],[.1618,.0179],[.1582,.0484],[.1601,.0661],[.1778,.0915],[.2024,.1019],[.2677,.1085],[.3249,.1348],[.3434,.1477],[.3761,.1855],[.4275,.2127],[.4472,.2424],[.4546,.2828],[.4536,.3048],[.4448,.3301],[.4233,.3649],[.409,.4069],[.4004,.4151],[.3851,.4175],[.3458,.3976],[.3244,.394],[.3075,.3975],[.2926,.4072],[.2773,.4342],[.2673,.503],[.2546,.5366],[.2262,.5783],[.1733,.6328],[.1578,.6555],[.1536,.6726],[.1558,.6902],[.1729,.7414],[.1937,.7862],[.2009,.8172],[.201,.8354],[.1922,.8705],[.1883,.9078],[.1782,.9376],[.1598,.9637],[.1207,.997]],h:[]}]},kenya:{w:607,h:845,shape:[{o:[[-.1564,1.007],[-.1943,.9785],[-.2122,.9578],[-.2299,.9249],[-.2369,.8899],[-.2367,.8714],[-.2287,.8368],[-.227,.8115],[-.2168,.7731],[-.211,.7613],[-.1842,.725],[-.1801,.7126],[-.1807,.7016],[-.1842,.6936],[-.19,.6866],[-.2339,.6499],[-.2488,.6328],[-.258,.6153],[-.2732,.5766],[-.2779,.5597],[-.2777,.5509],[-.275,.5426],[-.2459,.4954],[-.2386,.4748],[-.2328,.444],[-.2324,.3803],[-.2306,.3598],[-.2321,.3465],[-.2368,.3318],[-.2533,.2984],[-.2665,.266],[-.2773,.235],[-.3075,.1836],[-.3173,.1616],[-.3256,.1508],[-.3572,.1196],[-.3698,.1011],[-.3743,.0888],[-.3756,.0775],[-.3755,.0445],[-.3722,.0317],[-.3651,.0229],[-.3352,.0039],[-.3221,.0013],[-.1706,.0013],[-.1287,.008],[-.1019,.0079],[-.0894,.0121],[-.0732,.0243],[-.0612,.0297],[-.0395,.0343],[-.0078,.0376],[.0078,.0354],[.0272,.0252],[.0569,.0169],[.0771,.0085],[.1146,.0017],[.3558,.0012],[.3705,.0031],[.3736,.0072],[.3745,.0724],[.3728,.0859],[.3654,.0961],[.3384,.116],[.3309,.1292],[.3308,.1379],[.3361,.1569],[.3366,.1802],[.3289,.2221],[.3271,.2544],[.3092,.2849],[.2914,.3297],[.2664,.369],[.2488,.3901],[.242,.4039],[.218,.5029],[.202,.6099],[.1952,.6331],[.1905,.6595],[.1707,.6808],[.1352,.7346],[.1165,.7544],[.0921,.7696],[.0524,.7824],[.0454,.7878],[.0386,.7967],[.0333,.8131],[.0403,.8643],[.0392,.8823],[.0293,.9114],[.0237,.9375],[.0146,.9527],[-.0016,.9718],[-.0196,.9849],[-.0569,1.0033],[-.0716,1.008],[-.1201,1.0162],[-.1357,1.0142]],h:[]}]},colombia:{w:555,h:726,shape:[{o:[[-.2014,1.0152],[-.2092,1.0089],[-.2165,.9984],[-.2448,.9413],[-.2846,.8952],[-.3076,.8524],[-.3346,.8112],[-.3379,.796],[-.3368,.7537],[-.3509,.7266],[-.3557,.6982],[-.3727,.6695],[-.375,.6541],[-.3727,.6414],[-.3599,.6136],[-.3564,.5544],[-.3475,.5252],[-.3465,.4935],[-.3384,.475],[-.323,.4618],[-.2989,.4536],[-.2804,.4522],[-.2275,.4562],[-.2104,.4522],[-.2009,.4438],[-.1949,.43],[-.1985,.3939],[-.2056,.3776],[-.2198,.3669],[-.2873,.3569],[-.3097,.3511],[-.3234,.3444],[-.3428,.3278],[-.3622,.2946],[-.3795,.2494],[-.3969,.1739],[-.3976,.1302],[-.4013,.1014],[-.4014,.0602],[-.399,.0447],[-.3893,.0184],[-.3836,.0103],[-.3776,.006],[-.3681,.0026],[-.3548,.0014],[.2981,.0014],[.3184,.004],[.3238,.011],[.3257,.0266],[.3255,.0567],[.3209,.0824],[.3197,.1067],[.308,.179],[.2888,.2509],[.2535,.33],[.2303,.37],[.216,.3888],[.2024,.4019],[.1607,.4265],[.1543,.4373],[.1533,.4473],[.1561,.4569],[.1622,.4652],[.1973,.4926],[.2273,.5261],[.2406,.5333],[.2528,.5335],[.2643,.5286],[.3073,.4848],[.3224,.4752],[.3324,.4734],[.3449,.4753],[.3554,.4818],[.3608,.4902],[.3634,.5078],[.3583,.5247],[.3392,.5471],[.2808,.6048],[.2744,.6159],[.2731,.6258],[.2758,.6354],[.2834,.6459],[.3246,.679],[.3476,.7047],[.3762,.748],[.392,.7855],[.3996,.8209],[.3997,.8784],[.3914,.9163],[.3737,.9585],[.3424,1.0086],[.3326,1.0158],[.3201,1.0187],[-.1917,1.0183]],h:[]}]},costarica:{w:1130,h:1092,shape:[{o:[[.1486,.9984],[.1318,1.0064],[.1133,1.0104],[.0861,1.0109],[.0615,1.0084],[.0499,1.0055],[.039,1.0008],[.003,.9773],[-.0042,.9698],[-.0143,.952],[-.0283,.934],[-.0439,.9002],[-.0517,.8937],[-.0781,.8821],[-.0919,.8713],[-.1003,.8602],[-.1118,.8338],[-.1237,.8186],[-.1258,.8121],[-.1255,.8035],[-.123,.7973],[-.1107,.7804],[-.1096,.7721],[-.1114,.7638],[-.1177,.7481],[-.1547,.6718],[-.1738,.6431],[-.1827,.6229],[-.1889,.6146],[-.1984,.607],[-.2077,.6029],[-.2302,.5996],[-.2931,.5834],[-.3151,.5791],[-.334,.5716],[-.4215,.5085],[-.4565,.478],[-.4976,.449],[-.515,.4384],[-.5197,.4337],[-.5231,.4261],[-.5246,.4176],[-.5247,.3187],[-.523,.2883],[-.5278,.2647],[-.5284,.014],[-.5276,.0056],[-.5253,.0024],[-.5193,.001],[-.4958,.0011],[-.4915,.0022],[-.4892,.0051],[-.4869,.0636],[-.4803,.1451],[-.4695,.1901],[-.4649,.1991],[-.4585,.2048],[-.4384,.2138],[-.4282,.22],[-.4209,.2276],[-.4106,.2434],[-.404,.2485],[-.3942,.2515],[-.3299,.2637],[-.3202,.2619],[-.3135,.2568],[-.3094,.2495],[-.3049,.233],[-.2934,.1425],[-.2861,.1052],[-.2823,.0647],[-.2813,.0303],[-.2779,.0064],[-.2759,.0028],[-.2734,.0016],[.2018,.0015],[.2075,.0043],[.211,.0097],[.2129,.0309],[.2167,.0476],[.2165,.0583],[.211,.0871],[.2114,.1068],[.2137,.1131],[.2181,.1183],[.2239,.1215],[.2304,.1224],[.2414,.1192],[.2812,.0914],[.2956,.0865],[.3056,.0854],[.3304,.0864],[.3628,.0917],[.3912,.0879],[.3991,.0849],[.405,.0789],[.4076,.0727],[.4082,.0475],[.4064,.0391],[.3964,.0249],[.3947,.0187],[.3975,.0113],[.4043,.0067],[.4188,.0019],[.4275,.001],[.5222,.0015],[.5257,.0035],[.5274,.0127],[.5274,.1135],[.5266,.1223],[.523,.1298],[.518,.1344],[.5091,.1393],[.4588,.1595],[.4207,.1692],[.3911,.1729],[.3704,.1805],[.3615,.1855],[.3441,.2009],[.3307,.2173],[.3101,.2619],[.2927,.2895],[.2903,.3142],[.2856,.3305],[.2752,.383],[.2746,.4285],[.2716,.4585],[.2641,.4846],[.254,.5116],[.2336,.5453],[.2246,.5873],[.2253,.5961],[.2306,.6177],[.2384,.6621],[.2391,.6947],[.2406,.7033],[.2439,.7092],[.249,.7137],[.2822,.7301],[.2874,.7386],[.2874,.7469],[.2817,.7573],[.2453,.7943],[.2334,.8114],[.231,.8214],[.2299,.8503],[.2108,.9211],[.196,.9553],[.1846,.9704],[.1635,.9857]],h:[]}]},machine:{w:760,h:736},machine2:{w:759,h:787}};var t5=[138,513],Oe=17,fe=-56,e5=[{k:"ethiopia",name:"ETHIOPIA",panels:["#2f9d92","#f2b92c","#e0697a"],ramp:["#7c2b4a","#b9405a","#dd6a6c","#f0957a","#f8bd8c","#fbdca8","#fff3d6"],letter:"#6f0a78",who:[["ethiopia",4.5,.35,-3.55,.4],["sidama",3.5,3.55,-3.2,-1.1]]},{k:"kenya",name:"KENYA",panels:["#b3201f","#ee5d38","#1b1416"],ramp:["#5d0f1b","#8d1a22","#c9341f","#ee6a2c","#f79b3a","#fbc65a","#ffe9a6"],letter:"#fff3dc",who:[["kenya",5,.9,-3.6,.4]]},{k:"colombia",name:"COLOMBIA",panels:["#f39a2b","#fff0d6","#e02f7c"],ramp:["#17357e","#2450a8","#3b77c9","#f1c22e","#f6d65a","#fbe79a","#fff6d6"],letter:"#1d3f94",who:[["colombia",4.35,1.1,-3.5,.4]]},{k:"costarica",name:"COSTA RICA",panels:["#f2a02f","#1f8a60","#1c4fa3"],ramp:["#0e4636","#1d6a4b","#358a58","#6aab5c","#a7c86a","#e4e6a0"],letter:"#fff3dc",who:[["costarica",5,.75,-3.6,.4]]}],ya=class{constructor(t,e,n){this.group=new se,this.sets=[];let s=jn(5);e5.forEach((l,c)=>{let h=new se;h.position.set(c*Oe,0,fe),this.group.add(h);let d={g:h,p:l,layers:[],who:[]};[[-9.4,60],[-3.4,60],[5,60]].forEach(([m,E],b)=>{let S=new ge([[m-5,-11],[m+E,-11],[m+E,11],[m+5,11]].map(M=>new it(...M))),T=_e([S],l.panels[b],.08,{uv:.25,edge:.4});T.position.set(c*Oe,0,fe-5.2+(c*3+b)*.06),this.group.add(T)});let u=new se;u.position.set(1.7,.55,-4.25),ke.geo[l.k].forEach((m,E)=>{let b=_e(wn(m,l.k==="costarica"?7.4:7),l.ramp[E],.07,{uv:.35});u.add(b),d.layers.push(b)}),h.add(u),d.map=u;let f=ke.text[l.name],p=l.name.length>8?7.9:l.name.length<6?6.2:7.7,x=p/f.w,g=_e(wn(f.p,x,-p/2,0),l.letter,.12,{uv:.4,edge:.12});if(g.position.set(1,1.5,-2.6),l.k==="costarica"&&(g.position.y=1.7),h.add(g),d.letter=g,g.userData.y=g.position.y,l.who.forEach(([m,E,b,S,T])=>{let M=va[m],_=new se;_.position.set(b,S,T);let w=_e(wn(M.shape,E),"#fffaf0",.07,{edge:.1});_.add(w);let D=new Se(new bn(E*M.w/M.h,E),new We({map:t[m],alphaTest:.45}));if(D.position.set(0,E/2,.078),D.receiveShadow=!0,_.add(D),m==="colombia"){let[A,N]=t5,k=E/M.h,P=((A+N)/2-M.w/2)*k,z=(N-A)/2*k,G=new ge;G.absellipse(P,E-.03,z,z*.42,0,Math.PI);let Z=_e([G],"#17161c",.075,{edge:.05});Z.position.z=.012;let F=new ge;F.absellipse(P,E-.05,z+14*k,z*.42+14*k,0,Math.PI),_.add(Z,_e([F],"#fffaf0",.07,{edge:.1}))}h.add(_),d.who.push(_)}),l.k==="colombia"){let m=["#d8232a","#1d3f94","#f7c81e"],E=new se;for(let b=0;b<17;b++){let S=-6.6+b*.86,T=new ge([[-.42,0],[.42,0],[0,-.92]].map(_=>new it(..._))),M=_e([T],m[b%3],.035);M.position.set(S,3.62-Math.sin(b%8.5/8.5*Math.PI)*.75,1.55+.02*(b%2)),M.rotation.z=Math.cos(b%8.5/8.5*Math.PI)*-.26,E.add(M)}h.add(E),d.flags=E}this.sets.push(d)});let r=(l,c,h,d,u,f,p)=>{let x=new ge,g=-16,m=Oe*3+16;x.moveTo(g,p);for(let b=g;b<=m;b+=.4)x.lineTo(b,l+c*Math.sin(b*h+d)+c*.45*Math.sin(b*h*2.3+d*2));x.lineTo(m,p);for(let b=m,S=0;b>g;b-=.8,S++)x.lineTo(b,p+(S%2?-.7:0));let E=_e([x],f,.08,{uv:.25});return E.position.z=u,this.group.add(E),E};r(-2.7,.42,.42,1,fe-1.7,"#2f7f52",-9),r(-2.95,.34,.5,3,fe+1.1,"#1c5e44",-9.6),r(-3,.28,.62,.4,fe+2.2,"#0f4334",-10.4);let o=130;this.lv=[];for(let l=0;l<o;l++){let c=s()<.5;this.lv.push({x:-8+s()*(Oe*3+16),y:c?-3.15:-3.05,z:fe+(c?2.35:1.3)+s()*.2,rz:(s()-.5)*2.1,rx:-.25+s()*.3,s:.9+s()*1.05,p:s()*6.28})}[[Oe*3-1.75,2.7,.25],[Oe*3-1.2,2.1,-.35],[Oe*3-2.3,2.2,.6],[Oe*3+3.6,2.3,-.3]].forEach(([l,c,h],d)=>Object.assign(this.lv[d],{x:l,y:-3.05,z:fe+1.45+d*.05,s:c,rz:h,rx:-.12})),this.leaf=Ii(ma(),e,o);let a=["#1f6a4a","#2f8553","#5b9b50","#89ad55","#155240"].map(l=>new It(l));this.lv.forEach((l,c)=>this.leaf.setColorAt(c,a[c%5])),this.group.add(this.leaf),this.ch=[];for(let l=0;l<150;l++){let c=Math.floor(l/5),d=-7+jn(c+90)()*(Oe*3+14);this.ch.push({x:d+(s()-.5)*1.1,y:-2.72-s()*.75,z:fe+2.42+s()*.2,s:.13+s()*.09,p:s()*6})}this.cherry=Ii(dl(),n,150),this.group.add(this.cherry),this.o=new Ue}update(t,e,n){if(this.group.visible=t>.86&&t<3.2,!this.group.visible)return;let s=this.o;this.sets.forEach((r,o)=>{let a=o===0?Wt(t,1.72,2.04):Wt(t,2+o*.25-.115,2+o*.25+.035),l=1;r.g.visible=Math.abs(t-(2.06+o*.25))<.42||o===0&&t<2.4,r.layers.forEach((c,h)=>{c.position.z=h*be(.02,.2,G0(a))+Math.sin(e*.8+h*.6)*.012*h}),r.map.rotation.set(.04,be(-.5,-.1,Fe(a)),be(.12,0,a)),r.map.scale.setScalar((n?.8:1)*be(.7,1,G0(a))),r.letter.position.y=r.letter.userData.y+(n?.5:0)-(1-En(Wt(a,.25,1),1))*2.6,r.letter.scale.setScalar(n?.74:1),r.letter.rotation.x=(1-Wt(a,.25,.9))*-.9,r.letter.position.x=n?.2:.95,r.who.forEach((c,h)=>{let d=Wt(a,.3+h*.12,.95+h*.05);c.rotation.x=(1-En(d,1.25))*-1.45,c.rotation.y=Math.sin(e*.5+o+h)*.03,c.scale.setScalar(n?.8:1),c.position.x=r.p.who[h][2]*(n?.55:1)}),r.flags&&r.flags.children.forEach((c,h)=>c.rotation.x=Math.sin(e*1.4+h*.5)*.16)}),this.lv.forEach((r,o)=>{s.position.set(r.x,r.y,r.z),s.rotation.set(r.rx,0,r.rz+Math.sin(e*.8+r.p)*.05),s.scale.setScalar(r.s),s.updateMatrix(),this.leaf.setMatrixAt(o,s.matrix)}),this.leaf.instanceMatrix.needsUpdate=!0,this.done||(this.ch.forEach((r,o)=>{s.position.set(r.x,r.y,r.z),s.rotation.set(0,0,r.p),s.scale.setScalar(r.s),s.updateMatrix(),this.cherry.setMatrixAt(o,s.matrix)}),this.cherry.instanceMatrix.needsUpdate=!0,this.done=1)}};var er={w:1573,h:1215,d:"M430 998L426 999L421 1003L409 1025L403 1087L395 1114L388 1123L378 1128L343 1127L333 1130L330 1136L330 1143L334 1152L341 1158L357 1163L376 1164L403 1161L410 1158L414 1153L421 1123L426 1064L430 1047L432 1005ZM544 997L539 998L536 1006L536 1124L534 1138L529 1145L521 1148L493 1144L481 1145L476 1147L472 1154L471 1163L474 1170L479 1175L552 1183L564 1179L573 1168L574 1155L562 1094L560 1016L556 1006ZM831 955L828 954L824 957L819 971L818 994L819 1034L815 1073L810 1090L802 1109L783 1136L755 1157L729 1167L703 1173L670 1173L623 1157L617 1157L617 1161L621 1167L644 1188L663 1200L682 1207L707 1210L731 1208L759 1200L778 1192L801 1174L812 1161L832 1125L840 1091L844 1066L844 1013L838 979ZM702 874L693 876L688 881L685 890L683 907L678 1040L683 1066L686 1070L693 1072L703 1069L709 1056L710 1016L713 993L713 886L710 877ZM812 829L809 831L809 838L820 909L823 916L828 918L833 914L835 906L833 861L831 852L822 836L817 830ZM558 794L556 794L556 796L561 813L566 845L566 861L561 885L556 895L542 915L515 938L512 942L511 949L514 956L518 959L525 962L532 962L539 960L559 946L574 926L583 898L585 865L582 840L572 808L566 800ZM1132 785L1127 787L1121 791L1118 796L1118 801L1123 829L1129 888L1136 922L1147 1019L1152 1041L1159 1084L1162 1113L1159 1123L1148 1134L1136 1140L1114 1144L1109 1148L1107 1153L1110 1163L1119 1173L1130 1176L1144 1177L1166 1174L1183 1166L1193 1157L1196 1145L1192 1118L1188 1102L1179 1056L1176 1019L1168 966L1168 943L1162 896L1159 859L1150 802L1148 795L1144 789L1139 786ZM716 764L696 764L665 767L639 781L630 788L615 805L607 822L601 842L596 872L594 927L587 978L586 1030L583 1051L589 1088L596 1105L604 1118L622 1136L631 1142L659 1153L679 1158L695 1157L720 1151L742 1141L753 1134L765 1121L780 1101L790 1079L794 1059L798 992L798 903L795 878L782 814L778 805L767 790L756 779L738 769ZM693 842L707 845L720 856L728 871L730 890L729 963L731 1008L730 1056L727 1068L720 1077L707 1085L696 1088L678 1085L667 1078L662 1068L659 1045L659 947L665 873L670 859L676 850L683 844ZM1084 759L1066 755L1047 758L1024 766L1015 772L1004 785L999 795L996 812L997 841L995 846L991 848L983 845L975 832L958 785L952 776L945 770L932 767L904 772L880 773L870 777L864 785L861 798L861 840L864 861L864 895L868 954L871 1075L877 1123L882 1133L891 1139L909 1140L925 1135L935 1128L939 1117L940 1100L936 1035L930 990L926 911L928 906L934 906L941 912L951 932L955 947L957 980L955 1041L956 1128L952 1140L937 1153L925 1157L900 1160L892 1166L891 1172L896 1178L903 1184L913 1188L922 1191L936 1191L957 1190L982 1183L990 1173L991 1165L987 1099L980 1032L982 1028L986 1028L999 1044L1006 1049L1011 1049L1015 1044L1019 1030L1035 928L1040 906L1044 899L1047 900L1049 904L1052 941L1048 969L1029 1067L1028 1085L1030 1098L1033 1101L1035 1101L1041 1092L1047 1078L1052 1049L1057 1037L1062 1033L1064 1034L1066 1038L1068 1060L1072 1080L1073 1102L1076 1112L1079 1119L1086 1123L1096 1126L1119 1124L1131 1118L1140 1104L1142 1093L1141 1044L1131 1000L1108 840L1106 804L1099 773L1094 766ZM295 755L289 757L283 769L279 811L279 911L277 934L278 1029L277 1069L274 1088L269 1100L258 1107L243 1109L216 1103L207 1106L205 1113L205 1118L209 1125L222 1138L231 1142L259 1148L280 1148L290 1146L299 1141L303 1133L306 975L309 950L312 883L313 789L311 775L308 767L301 758ZM379 744L368 752L363 766L353 862L348 888L329 1010L323 1039L321 1082L322 1093L329 1102L344 1107L368 1106L375 1103L380 1097L387 1082L390 1051L406 968L413 957L419 954L425 954L433 957L441 963L448 974L450 983L452 1000L448 1061L450 1094L454 1107L461 1117L469 1123L485 1127L502 1126L510 1121L513 1114L519 1025L513 997L505 976L489 949L487 941L489 934L495 927L513 916L527 903L542 881L547 861L548 849L542 804L531 786L518 772L512 767L493 760L416 748L398 743ZM466 826L477 841L479 848L478 852L472 853L457 848L450 848L444 854L440 868L436 875L428 878L422 875L419 867L419 854L422 841L429 830L436 823L447 820L456 821ZM1342 743L1336 747L1333 752L1333 762L1345 783L1404 927L1415 951L1421 970L1449 1034L1455 1058L1453 1070L1443 1081L1432 1086L1410 1091L1404 1094L1402 1101L1403 1112L1410 1120L1424 1124L1438 1123L1470 1114L1490 1106L1499 1098L1502 1088L1498 1071L1443 944L1415 868L1389 806L1359 751L1350 743ZM1280 728L1235 731L1223 735L1207 747L1199 768L1197 787L1198 820L1197 871L1200 910L1200 1042L1202 1082L1206 1094L1215 1103L1228 1106L1244 1103L1257 1092L1261 1085L1263 1074L1263 1016L1267 1006L1276 998L1307 992L1324 993L1331 996L1338 1002L1343 1010L1344 1017L1341 1020L1322 1014L1305 1012L1296 1015L1290 1021L1285 1032L1283 1043L1281 1093L1278 1104L1272 1110L1261 1118L1249 1123L1230 1127L1225 1133L1226 1140L1235 1152L1243 1158L1252 1160L1272 1160L1283 1157L1297 1148L1309 1135L1313 1126L1316 1104L1314 1083L1316 1065L1325 1047L1339 1029L1344 1028L1349 1032L1356 1041L1369 1067L1373 1071L1380 1074L1403 1074L1418 1070L1428 1062L1433 1050L1431 1039L1403 981L1397 963L1384 933L1338 813L1328 782L1314 747L1309 740L1302 733ZM1263 834L1268 834L1274 838L1282 855L1284 866L1282 894L1284 899L1295 905L1297 909L1296 915L1288 919L1270 919L1264 916L1261 909L1258 894L1258 860L1260 839ZM242 715L196 707L181 707L167 712L159 718L145 738L118 820L112 842L49 1026L47 1035L48 1043L53 1050L63 1055L85 1058L97 1054L102 1049L111 1034L117 1015L125 995L134 984L141 979L155 979L167 982L181 992L184 996L184 1001L178 1005L153 1006L140 1012L134 1021L122 1056L117 1066L112 1071L96 1075L69 1073L59 1076L56 1082L56 1093L60 1099L68 1105L98 1114L119 1115L128 1112L137 1105L144 1096L164 1051L169 1045L175 1042L180 1043L182 1045L186 1062L190 1070L196 1077L205 1082L225 1086L238 1085L250 1080L258 1072L260 1059L256 1029L260 948L262 841L267 787L267 750L265 739L259 729L250 720ZM192 821L196 824L199 830L200 845L194 859L185 875L178 896L175 899L172 900L168 898L165 893L166 880L185 826L188 822ZM590 683L592 688L631 701L638 701L654 698L663 699L697 719L733 725L738 730L745 744L755 748L762 746L766 743L771 728L775 724L793 720L817 711L842 698L851 696L859 697L874 707L881 708L898 697L927 694L931 691L933 687L933 685L929 682L913 680L892 682L711 681L605 677L594 679ZM792 588L793 593L800 605L799 622L802 646L805 654L810 656L818 647L825 645L831 648L845 659L852 661L868 656L886 662L901 662L908 660L921 648L927 646L934 648L940 658L944 661L949 660L962 652L984 647L990 648L995 658L1001 661L1021 660L1039 663L1064 659L1072 654L1079 645L1082 637L1081 630L1077 620L1070 613L1047 610L1039 606L1038 602L1039 597L1043 594L1049 593L1071 596L1092 594L1100 598L1103 604L1099 620L1102 637L1102 652L1104 658L1111 661L1117 660L1120 656L1120 616L1122 602L1126 597L1132 594L1141 595L1146 600L1144 616L1146 633L1140 652L1142 659L1150 663L1190 662L1199 660L1217 652L1236 662L1262 661L1271 657L1285 643L1289 637L1290 629L1287 609L1277 591L1268 585L1243 577L1217 580L1192 577L1120 579L1057 577L1042 579L1032 585L1027 590L1024 601L1025 610L1034 621L1060 628L1063 631L1064 634L1061 638L1055 642L1041 646L1033 645L1024 634L1010 631L1002 625L997 616L987 586L984 581L979 579L974 579L969 584L958 601L949 623L945 629L940 631L938 631L935 627L929 603L924 593L916 583L907 579L898 578L887 579L865 594L860 596L854 594L843 582L825 578L802 578L795 582ZM840 624L848 621L854 623L858 631L857 640L852 641L842 636L838 630ZM977 611L983 614L985 623L982 629L974 631L970 629L968 623L972 613ZM1254 597L1261 600L1275 613L1278 618L1279 623L1274 633L1261 643L1254 645L1248 643L1245 635L1248 602L1250 598ZM828 594L836 597L840 604L833 615L826 619L821 615L819 607L822 596ZM1163 599L1166 595L1171 593L1186 597L1202 593L1209 593L1215 597L1222 606L1224 613L1224 618L1218 625L1205 632L1192 643L1181 645L1170 645L1164 639L1167 631L1173 628L1197 622L1201 619L1203 615L1201 612L1196 610L1168 608L1163 603ZM897 593L903 595L908 601L914 614L916 623L905 642L901 645L895 646L888 644L880 639L876 633L875 625L878 613L885 600L890 595ZM730 580L724 578L716 581L709 589L698 613L691 616L687 614L683 610L676 593L670 584L664 580L658 582L657 588L669 616L683 636L680 644L664 651L664 655L668 660L674 663L684 664L703 661L710 656L711 650L704 644L703 637L717 614L730 600L733 588ZM223 583L234 599L234 608L229 622L229 627L235 641L238 657L245 661L250 661L254 658L253 643L256 639L262 636L279 633L285 627L284 623L281 619L260 618L254 615L252 609L253 598L256 594L261 593L277 597L295 596L301 599L303 606L300 620L305 647L308 652L312 652L321 646L326 646L344 658L353 661L380 663L412 662L434 654L452 662L477 661L491 656L501 643L505 641L509 643L514 656L521 659L525 657L529 649L533 645L550 639L555 639L560 642L566 656L574 660L579 657L583 646L588 642L593 645L601 657L609 660L627 657L647 661L653 658L656 650L656 642L653 639L649 639L640 644L631 644L622 639L616 629L614 610L616 599L621 594L635 594L639 590L636 582L628 578L614 579L607 584L600 605L599 623L596 627L587 623L582 617L581 589L576 582L572 582L569 586L563 615L558 620L551 622L538 620L532 616L529 609L526 589L522 583L518 580L513 581L511 583L511 603L508 609L503 612L492 614L462 609L458 606L457 603L459 598L463 595L478 592L495 596L499 593L501 589L498 583L491 578L472 578L462 580L453 586L448 591L444 601L446 610L460 622L484 628L487 631L488 634L485 639L479 643L461 647L453 644L450 635L447 633L423 641L403 646L394 646L388 642L387 636L391 630L398 627L419 621L424 616L423 613L419 611L400 610L393 608L388 603L388 597L394 594L412 596L424 592L428 589L430 585L428 581L423 579L373 578L364 581L363 587L368 600L365 616L368 633L365 641L358 645L351 643L343 638L334 626L324 619L321 614L321 599L324 595L328 593L335 595L338 598L340 603L338 615L340 619L348 619L354 613L356 604L353 595L349 589L337 581L318 577L293 579L250 578L227 580ZM587 544L590 548L601 550L650 547L669 551L785 550L822 552L845 550L894 554L911 551L915 548L915 546L913 542L908 540L888 540L862 535L829 522L809 512L794 507L780 500L761 499L750 489L743 487L737 490L716 508L669 525L644 533L628 536L598 536L590 539ZM1566 322L1563 320L1558 322L1530 341L1500 365L1446 403L1341 470L1313 483L1304 483L1300 481L1297 476L1296 461L1294 454L1288 450L1279 450L1269 454L1260 464L1256 476L1258 486L1266 495L1282 505L1291 507L1302 508L1327 504L1358 482L1365 481L1372 484L1380 493L1381 504L1374 515L1355 536L1351 545L1350 552L1352 567L1370 602L1375 607L1389 617L1412 625L1437 626L1460 617L1471 610L1476 605L1500 558L1507 527L1508 499L1513 483L1522 473L1550 454L1552 448L1548 442L1539 436L1530 436L1516 442L1506 451L1499 460L1490 480L1485 512L1479 521L1471 524L1450 520L1437 520L1422 526L1411 538L1406 551L1407 566L1413 575L1423 579L1432 579L1439 574L1440 567L1439 551L1444 543L1451 540L1458 540L1464 543L1468 547L1471 559L1468 576L1460 589L1450 597L1436 603L1413 606L1404 603L1392 594L1387 586L1383 570L1383 554L1386 541L1402 508L1421 484L1458 444L1512 398L1544 365L1566 330ZM738 281L734 281L729 287L720 305L717 314L714 345L715 396L711 417L702 427L689 434L673 436L654 435L642 440L639 446L640 455L646 464L655 471L675 475L718 471L728 466L735 456L738 447L737 431L741 399L739 346L741 288ZM486 279L479 280L475 285L473 295L475 306L496 369L507 389L523 412L526 424L522 430L515 435L502 439L476 443L455 451L448 456L444 464L445 477L451 486L459 490L481 488L510 477L537 470L562 458L566 454L568 449L565 434L529 369L512 330L496 288L492 282ZM864 269L856 271L853 281L855 312L858 327L860 364L868 413L867 430L864 437L856 440L817 439L807 440L803 443L799 451L799 462L803 470L809 473L828 475L893 474L907 470L913 461L914 444L895 382L889 346L884 294L874 276ZM11 261L11 266L17 280L77 379L92 411L100 443L101 458L98 461L94 457L90 448L78 405L58 378L38 364L29 363L20 367L17 375L19 383L45 398L55 410L57 416L53 422L35 428L18 439L12 448L6 464L4 483L7 502L17 523L29 538L45 549L61 554L80 554L94 549L106 539L118 522L130 514L134 510L133 500L120 484L122 478L127 474L136 476L142 483L149 502L162 555L170 569L178 574L185 574L189 570L192 564L193 554L180 519L168 501L167 494L170 490L181 491L217 505L265 519L274 518L285 511L291 502L294 490L293 481L289 475L278 469L269 470L264 475L257 487L253 491L246 492L235 487L208 468L155 416L118 369L82 320L51 283L27 264L17 260ZM47 444L56 443L68 448L77 458L82 468L80 478L74 483L69 479L64 465L61 462L55 461L49 464L46 473L46 482L49 493L55 502L61 506L70 507L80 503L94 491L99 491L102 494L101 505L94 518L86 526L73 533L62 533L47 524L35 512L29 498L27 479L29 464L38 450ZM1209 257L1205 256L1200 260L1187 288L1180 308L1176 336L1159 381L1130 419L1112 434L1101 440L1066 452L1023 453L997 449L972 438L935 412L930 411L930 418L948 452L965 470L989 485L1001 490L1023 495L1059 498L1100 490L1110 486L1132 472L1158 446L1175 419L1193 380L1202 350L1210 309L1211 268ZM1098 140L1092 140L1085 141L1077 148L1061 191L1055 213L1027 295L1024 308L1024 334L1026 341L1032 345L1037 345L1044 344L1054 335L1060 313L1072 282L1076 258L1089 219L1093 199L1106 158L1105 148L1102 143ZM1223 123L1219 126L1215 141L1211 204L1213 219L1216 222L1219 223L1225 220L1228 214L1237 175L1237 153L1235 142L1229 128ZM854 40L852 42L853 48L864 70L869 85L873 112L873 128L867 152L859 168L841 193L825 206L821 212L820 219L822 226L827 231L835 233L844 233L851 230L879 207L884 199L892 176L896 151L896 126L892 102L883 77L878 67L866 50L860 43ZM451 24L406 31L353 49L326 61L307 66L300 72L297 79L300 90L319 120L337 165L358 236L389 313L406 374L409 393L410 431L415 440L423 444L456 437L493 421L499 414L499 407L497 398L478 362L456 295L451 283L450 274L455 264L483 241L505 214L522 187L532 163L537 147L539 132L536 106L531 88L524 73L509 52L484 32L470 27ZM439 97L447 98L453 102L465 116L473 133L475 150L470 163L458 177L445 184L430 187L420 183L411 174L396 140L394 125L399 114L411 103L422 98ZM502 23L499 25L501 29L541 71L558 107L562 130L559 149L553 166L535 203L537 210L542 212L547 212L561 207L567 203L575 194L583 178L590 153L593 136L589 107L584 87L576 71L559 50L535 32L512 24ZM1140 29L1111 21L1086 20L1047 30L1029 42L1009 65L1004 73L974 144L958 192L936 259L923 293L921 317L922 354L928 372L944 395L972 419L999 431L1019 436L1040 436L1068 430L1085 423L1119 398L1132 378L1142 357L1175 257L1184 219L1194 175L1196 110L1193 83L1183 61L1168 44ZM1099 106L1114 114L1120 124L1124 140L1123 158L1111 192L1107 222L1094 263L1090 287L1073 344L1068 352L1055 360L1046 363L1037 362L1013 352L1009 348L1005 342L1003 323L1009 293L1043 171L1063 123L1070 114L1078 107L1086 105ZM653 6L642 16L637 32L637 125L634 150L635 173L632 192L629 272L621 367L622 386L625 397L636 410L643 413L652 414L667 412L676 409L686 404L694 395L697 385L699 325L707 254L710 245L715 238L722 234L727 234L736 236L745 243L752 252L757 262L762 290L762 339L769 386L775 402L783 412L800 420L817 422L830 420L838 412L841 398L841 347L834 289L824 261L796 225L793 213L794 206L799 200L831 173L841 157L849 140L851 129L851 89L842 63L833 43L827 36L812 24L788 14L773 11L735 11L670 4ZM757 87L763 92L775 113L774 117L769 119L751 113L740 116L736 121L733 138L729 146L722 151L716 150L709 141L708 127L710 116L717 96L725 88L735 84L747 83Z"};var Qh={series:[{u:"https://proaromacafe.com.tw/product-category/no07/",l:["\u9802\u898F\u6279\u6B21","\u897F\u9054\u6469","\u6591\u838E\u738B"],c:"#c83c3b"},{u:"https://proaromacafe.com.tw/product-category/no02/",l:["\u8863\u7D22\u6BD4\u4E9E","\u8FB2\u6C11\u5609\u5E74\u83EF"],c:"#ee8198"},{u:"https://proaromacafe.com.tw/product-category/no03/",l:["\u897F\u9054\u6469","\u5927\u6469\u50B3\u5947","\u5FAE\u6279\u6B21\u7CBE\u54C1"],c:"#f4a755"},{u:"https://proaromacafe.com.tw/product-category/no04/",l:["\u914D\u65B9\u8C46\u9996\u9078","\u5C0F\u8FB2\u5C08\u5340"],c:"#e2993b"},{u:"https://proaromacafe.com.tw/product-category/no05/",l:["\u73CD\u85CF\u897F\u9054\u6469","\u67CF\u5A1C\u7CFB\u5217"],c:"#ba3842"},{u:"https://proaromacafe.com.tw/product-category/no06/",l:["\u9650\u91CF\u7D05\u9B54\u5973","\u5FAE\u6279\u6B21\u7CFB\u5217"],c:"#c94d41"},{u:"https://proaromacafe.com.tw/product-category/no01/",l:["\u6975\u7DFB\u6162\u901F\u4E7E\u71E5","\u65E5\u66EC\u7CFB\u5217"],c:"#2897ce"},{u:"https://proaromacafe.com.tw/product-category/no08/",l:["\u80AF\u4E9E","\u9802\u7D1A\u7CFB\u5217"],c:"#d65832"},{u:"https://proaromacafe.com.tw/product-category/no09/",l:["\u54E5\u502B\u6BD4\u4E9E","\u9802\u7D1A","\u982D\u7B49\u8259\u7CFB\u5217"],c:"#b05b85"},{u:"https://proaromacafe.com.tw/product-category/no10/",l:["\u8863\u7D22\u6BD4\u4E9E","\u6D77\u5CF6\u5496\u5561"],c:"#32b596"},{u:"https://proaromacafe.com.tw/product-category/no11/",l:["TOP 40","\u8863\u7D22\u6BD4\u4E9E","\u7AF6\u8CFD\u8C46"],c:"#f5d822",t:"#c4161c"},{u:"https://proaromacafe.com.tw/product-category/no12/",l:["\u897F\u9054\u6469","\u5927\u6469\u69AE\u8000"],c:"#cc1859"},{u:"https://proaromacafe.com.tw/product-category/no13/",l:["\u54E5\u65AF\u5927\u9ECE\u52A0","\u7CBE\u54C1"],c:"#ce5f54"},{u:"https://proaromacafe.com.tw/product-category/no15/",l:["\u5384\u74DC\u591A","\u7CBE\u54C1"],c:"#22508e"},{u:"https://proaromacafe.com.tw/product-category/no19/",l:["\u5C3C\u52A0\u62C9\u74DC","\u7CBE\u54C1"],c:"#2c9e9f"},{u:"https://proaromacafe.com.tw/product-category/no18/",l:["\u74DC\u5730\u99AC\u62C9","\u7CBE\u54C1"],c:"#babd78"},{u:"https://proaromacafe.com.tw/product-category/no16/",l:["\u9802\u7D1A","\u5DF4\u62FF\u99AC\u5496\u5561"],c:"#c9838b"},{u:"https://proaromacafe.com.tw/product-category/no17/",l:["\u9802\u7D1A","\u7259\u8CB7\u52A0\u85CD\u5C71","No.1"],c:"#dbbc9f",t:"#2b2a33"},{u:"https://proaromacafe.com.tw/product-category/np18/",l:["\u9802\u7D1A","\u590F\u5A01\u5937"],c:"#cd2b74"}],shop:[{id:1746,n:"\u5229\u7A46\u85DD\u4F0E \u5FAE\u53AD\u6C27\u6C34\u6D17",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,850\u20131,900 m",pr:"\u5FAE\u53AD\u6C27\u6C34\u6D17",fl:"\u767D\u82B1\u3001\u8309\u8389\u3001\u4F5B\u624B\u67D1\u3001\u871C\u6843",p:"NT$4,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e4%be%9d%e7%b4%a2%e6%af%94%e4%ba%9e-%e5%88%a9%e7%a9%86%e8%97%9d%e4%bc%8e%e5%be%ae%e5%8e%ad%e6%b0%a7%e6%b0%b4%e6%b4%97-2026%e7%a9%ba%e9%81%8b%e6%89%b9%e6%ac%a15%e5%85%ac/"},{id:1750,n:"\u897F\u9054\u6469 \u6591\u838E\u963F\u6D1B",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"2,300\u20132,450 m",pr:"\u65E5\u66EC",fl:"\u85CD\u8393\u3001\u7D2B\u8461\u8404\u3001\u6C34\u871C\u6843",p:"NT$2,550",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e4%be%9d%e7%b4%a2%e6%af%94%e4%ba%9e-%e8%a5%bf%e9%81%94%e6%91%a9-%e6%96%91%e8%8e%8e%e9%98%bf%e6%b4%9b%e6%97%a5%e6%9b%ac5%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1762,n:"\u5409\u5B89\u5E03 \u7D05\u706B\u5C71",o:"\u80AF\u4E9E",alt:"1,700\u20132,000 m",pr:"\u65E5\u66EC\u6162\u4E7E",fl:"\u7D05\u918B\u6817\u3001\u8513\u8D8A\u8393\u3001\u7D05\u6AFB\u6843",p:"NT$3,000",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%82%af%e4%ba%9e-%e5%90%89%e5%ae%89%e5%b8%83-%e7%b4%85%e7%81%ab%e5%b1%b1-%e6%97%a5%e6%9b%ac-%e6%85%a2%e4%b9%be%e6%89%b9%e6%ac%a15%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1764,n:"Kii \u57FA\u91CC\u5C3C\u4E9E\u52A0",o:"\u80AF\u4E9E",alt:"1,600\u20131,900 m",pr:"\u6C34\u6D17",fl:"\u9ED1\u918B\u6817\u3001\u7C89\u7D05\u8461\u8404\u67DA\u3001\u7D05\u7CD6",p:"NT$2,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%82%af%e4%ba%9e-kii-%e5%9f%ba%e9%87%8c%e5%b0%bc%e4%ba%9e%e5%8a%a0-%e9%99%90%e9%87%8f%e9%a0%82%e7%b4%9a%e6%89%b9%e6%ac%a1%e6%b0%b4%e6%b4%975%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1740,n:"\u51B0\u6DC7\u6DCB\u8607\u6253",o:"\u54E5\u502B\u6BD4\u4E9E",alt:"1,600 m",pr:"\u5FAE\u53AD\u6C27\u65E5\u66EC",fl:"\u8349\u8393\u3001\u871C\u6843\u3001\u8607\u6253\u6C23\u6CE1\u611F",p:"NT$4,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e5%93%a5%e5%80%ab%e6%af%94%e4%ba%9e-%e5%86%b0%e6%b7%87%e6%b7%8b%e8%98%87%e6%89%93%e6%97%a5%e6%9b%ac5%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1285,n:"\u97F3\u6A02\u5BB6 4 \u865F \u746A\u5C3C\u8AFE",o:"\u54E5\u65AF\u5927\u9ECE\u52A0",alt:"1,650\u20131,900 m",pr:"\u8461\u8404\u4E7E\u871C\u8655\u7406",fl:"\u73AB\u7470\u3001\u8461\u8404\u4E7E\u3001\u7D05\u9152\u5C3E\u97FB",p:"NT$3,350",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%93%a5%e6%96%af%e5%a4%a7%e9%bb%8e%e5%8a%a0%e9%9f%b3%e6%a8%82%e5%ae%b6%e7%b3%bb%e5%88%97%e8%91%a1%e8%90%84%e4%b9%be%e8%9c%9c%e8%99%95%e7%90%86top4/"},{id:818,n:"\u8036\u52A0\u9435\u4EBA",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,700\u20132,200 m",pr:"\u65E5\u66EC",fl:"\u5DE7\u514B\u529B\u3001\u8393\u679C\u3001\u5805\u679C",p:"NT$320",q:"\u8D77",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%a1%a3%e7%b4%a2%e6%af%94%e4%ba%9e-%e8%80%b6%e5%8a%a0%e9%90%b5%e4%ba%ba-%e7%94%9c%e7%be%8e%e6%97%a5%e6%9b%ac/"},{id:827,n:"\u6591\u838E \u767C\u8CA1\u8C46",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,900\u20132,217 m",pr:"\u6C34\u6D17",fl:"\u67D1\u6A58\u3001\u6AFB\u6843\u3001\u8702\u871C",p:"NT$300",q:"\u8D77",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%a1%a3%e7%b4%a2%e6%af%94%e4%ba%9e-%e6%96%91%e8%8e%8e-%e7%99%bc%e8%b2%a1%e8%b1%86-%e6%b0%b4%e6%b4%97/"}]};var Qi=Qh.series;var he=Oe*3,Ae=[-17,-26,-35,-44],fi=-54,ji=-74,nr=-92,X0=-108,t0=-125;function jh(i){let t=(o,a,l,c,h=.5,d=.55,u=0)=>{let f=new ge,p=he-22,x=he+22;f.moveTo(p,a);for(let m=p;m<=x;m+=.35)f.lineTo(m,o+h*Math.sin(m*d+u)+h*.4*Math.sin(m*d*2.7+u));f.lineTo(x,a);let g=_e([f],l,.09,{uv:.22,edge:.4});return g.position.z=c,e.add(g),g},e,n=i.userData.lay=[],s=fe-5.4,r=(o,a,l,c)=>{i.add(e=new se),n.push(e),l.forEach((h,d)=>t(o-d*.85,a,h,s+=.1,.42,.5+d*.07,c+d*1.7))};r(-6,-76,["#8b5a2c","#e58a2b","#f7cf33"],0),r(-61.5,-94,["#e2338a","#8e1c86","#36104b"],2),r(-81.5,-110,["#6f0a78","#e5533c","#d2a66b"],4),r(-98,-130,["#8d1a22","#4b1026","#1c1218"],1),r(-114.5,-140,["#f38a34","#dc3f22","#b3151b"],3)}function tu(i,t,e){[[8,3.95,4.1],[4.5,4.92,5.07],[6,5.9,6.07],[9,6.42,6.6]].forEach(([n,s,r],o)=>i.userData.lay[o+1].position.y=e?-n*(1-Qn(Wt(t,s,r))):0)}function eu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new li(n);return s.colorSpace=Pe,s.anisotropy=8,s}function nu(i,t,e,n,s="#c4161c",r="#fff3dc",o=!0){s&&(i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,7),i.fill());let a=n*1.12/er.w;i.save(),i.translate(t-er.w*a/2,e-er.h*a*(o?.72:.5)),i.scale(a,a),i.fillStyle=r,i.fill(new Path2D(er.d),"evenodd"),i.restore(),o&&(i.fillStyle=r,i.font=`900 ${n*.3}px "PA Serif"`,i.textAlign="center",i.textBaseline="middle",i.fillText("\u52C1\u9999\u5718",t,e+n*.52))}var Ma=class{constructor(){let t=this.group=new se;t.position.set(he,0,fe);let e=jn(77),n=["#6f0a78","#e2231a","#16806f","#d8571f"],s=[.36,.29,.22,.165];this.sv=[];let r=new se;for(let u=0;u<9;u++)for(let f=-6;f<=6;f++){if((f+u)%2)continue;let p=1.05,x=new ge([[0,p],[p*.8,0],[0,-p],[-p*.8,0]].map(E=>new it(...E)));x.holes.push(new an([[0,p*.62],[p*.5,0],[0,-p*.62],[-p*.5,0]].map(E=>new it(...E))));let g=new ge([[0,p*.34],[p*.27,0],[0,-p*.34],[-p*.27,0]].map(E=>new it(...E))),m=_e([x,g],u%3===0?"#f2a52c":"#f9dc58",.06);m.position.set(f*1.75,-13-u*5.4,-4.95),r.add(m)}t.add(r),Ae.forEach((u,f)=>{let p=new se;p.position.y=u;let x=new ge;x.absarc(0,0,2.72,0,Math.PI*2);let g=new an;g.absarc(0,0,2.52,0,Math.PI*2),x.holes.push(g);let m=_e([x],n[f],.62,{edge:.06,seg:72});m.rotation.x=-Math.PI/2,m.position.y=-.12,p.add(m);let E=new ge;E.absarc(0,0,2.84,0,Math.PI*2);let b=new an;b.absarc(0,0,2.5,0,Math.PI*2),E.holes.push(b);let S=_e([E],"#fff3dc",.05,{seg:72});S.rotation.x=-Math.PI/2,S.position.y=.5,p.add(S);let T=new ge;T.absarc(0,0,2.53,0,Math.PI*2);let M=s[f],_=M*2.75;for(let D=-12;D<=12;D++)for(let A=-14;A<=14;A++){let N=D*_+(A%2?_/2:0),k=A*_*.87;if(Math.hypot(N,k)<2.4-M){let P=new an;P.absarc(N,k,M,0,Math.PI*2,!0),T.holes.push(P)}}let w=_e([T],"#fbe9c8",.05,{uv:.5});w.rotation.x=-Math.PI/2,p.add(w),t.add(p),this.sv.push(p)});let o=this.n=320;this.b=[];for(let u=0;u<o;u++){let f=e(),p=f<.1?0:f<.2?1:f<.3?2:f<.38?3:4,x=e()*6.28,g=[];for(let m=0;m<6;m++){let E=Math.sqrt(e())*1.95,b=e()*6.28;g.push([Math.cos(b)*E,Math.sin(b)*E])}this.b.push({fate:p,ph:u/o+e()*.004,a:x,pts:g,r1:e()*6,r2:e()*6,s:p===1?.12:.225+e()*.03})}this.beans=Ii($h(12,8),new We({color:"#fff"}),o);let a=["#8fa56c","#a7ba7d","#bccb91","#7c9560"],l=["#4a2517","#6d8a3f","#e9dcb4","#c9703a"];this.b.forEach((u,f)=>this.beans.setColorAt(f,new It(u.fate<4?l[u.fate]:a[f%4]))),t.add(this.beans),this.o=new Ue;let c=eu(768,960,u=>{u.fillStyle="#d3a56a",u.fillRect(0,0,768,960),u.fillStyle="#6f0a78";for(let f=0;f<12;f++)u.beginPath(),u.moveTo(f*64,960),u.lineTo(f*64+32,890),u.lineTo(f*64+64,960),u.fill(),u.beginPath(),u.moveTo(f*64,0),u.lineTo(f*64+32,70),u.lineTo(f*64+64,0),u.fill();nu(u,384,400,215),u.fillStyle="#4a0b52",u.textAlign="center",u.font='900 58px "PA Serif"',u.fillText("\u7CBE\u54C1\u5496\u5561\u751F\u8C46",384,740),u.font='700 34px "PA Sans"',u.fillText("\u6046\u6EAB\u6046\u5009\u4FDD\u5B58",384,806)});this.bags=[];let h=(u,f,p)=>{let x=new se,g=3.2,m=4,E=new Se(new bn(g,m),new We({map:c}));E.position.set(0,m/2,.78),E.castShadow=E.receiveShadow=!0;let b=_e([pa(g,m+.5,.02,-g/2,0)],"#b98a50",.05);b.position.z=-.78;let S=T=>{let M=new Se(new bn(1.56,m),[Ki("#a8783f",{side:Qe})][0]);return M.rotation.y=Math.PI/2,M.position.set(T,m/2,0),M.castShadow=M.receiveShadow=!0,M};return x.add(E,b,S(-g/2),S(g/2)),x.position.set(u,fi-2.6,f),x.scale.setScalar(p),t.add(x),this.bags.push(x),x};h(0,0,1),[[-3.7,-1.7,.88],[-7,-2.4,.82],[3.5,-2.2,.7]].forEach(u=>h(...u));let d=_e([pa(40,.5,.05,-20,-.5)],"#6f0a78",4.6,{edge:.12});d.position.set(0,fi-2.6,-3.4),t.add(d)}update(t,e){if(this.group.visible=t>2.93&&t<4.14,!this.group.visible)return;let n=this.o;this.sv.forEach((h,d)=>{h.rotation.y=Math.sin(e*2.6+d)*.05,h.position.x=Math.sin(e*5.2+d*2)*.07,h.rotation.z=Math.sin(e*2.6+d)*.012});let s=.95,r=.85,o=s+r,a=o*4+s+.25,l=[Ae[0]+9,...Ae,fi+.4];this.b.forEach((h,d)=>{let u=(h.ph+e/a)%1*a,f=Math.min(4,Math.floor(u/o)),p=u-f*o,x=h.s,g,m,E,b,S=h.pts[f],T=h.pts[f+1]||S;if(f>h.fate)x=0,g=m=E=0,b=0;else if(p<s||f===4){let M=cn(p/s),_=M*M*.75+M*.25,w=f===4?.42:1;g=be(S[0]*(f?1:.35),S[0]*w,M),E=be(S[1]*(f?1:.35),S[1]*(f===4?.2:1),M),m=be(l[f]-(f?.35:0),l[f+1]+(f===4?-1.2:.2),_),b=p*5,f===4&&M>=1&&(x=0)}else{let M=(p-s)/r;if(b=s*5,f===h.fate){let _=Qn(M),w=Math.atan2(S[1],S[0]),D=Math.hypot(S[0],S[1]),A=be(D,4.6,_);g=Math.cos(w)*A,E=Math.sin(w)*A*.8+.3*_,m=Ae[f]+.2+Math.sin(cn(M*1.5)*Math.PI)*1.15-Math.max(0,M-.55)*Math.max(0,M-.55)*26,x*=1-Wt(M,.85,1),b+=M*6}else g=be(S[0],T[0],Qn(M)),E=be(S[1],T[1],Qn(M)),m=Ae[f]+.2+Math.abs(Math.sin(M*Math.PI*3))*.22*(1-M)-Wt(M,.86,1)*.5;f!==h.fate&&(h.pts[f+1]=T)}n.position.set(g,m,E),n.rotation.set(h.r1+b,h.a,h.r2+b*.6),n.scale.setScalar(Math.max(x,1e-4)),n.updateMatrix(),this.beans.setMatrixAt(d,n.matrix)}),this.beans.instanceMatrix.needsUpdate=!0;let c=Wt(t,3.7,3.86);this.bags.forEach((h,d)=>{d&&(h.position.y=fi-2.6-(1-En(Wt(c,.1*d,.6+.1*d),1))*6)})}},Sa=class{constructor(){this.group=new se,this.group.position.set(he,ji,fe),this.piv=new se,this.group.add(this.piv),this.cards=[],Qi.forEach((n,s)=>{let a=new se,l=eu(524,740,d=>{d.fillStyle=n.c,d.fillRect(0,0,524,740),d.strokeStyle=n.t||"#fff",d.lineWidth=7,d.strokeRect(30,30,464,680),d.fillStyle=n.t||"#fff",d.textAlign="center",d.textBaseline="middle";let u=Math.max(...n.l.map(p=>[...p].reduce((x,g)=>x+(g.charCodeAt(0)<256?.56:1),0))),f=Math.min(84,400/u);d.font=`900 ${f}px "PA Serif"`,n.l.forEach((p,x)=>d.fillText(p,262,340+(x-(n.l.length-1)/2)*f*1.24)),nu(d,262,622,50,null,n.t||"#fff",!1)}),c=_e([pa(2.62,3.7,.09)],n.c,.06,{edge:.5}),h=new Se(new bn(2.62-.06,3.7-.06),new We({map:l}));h.position.z=.064,h.receiveShadow=!0,a.add(c,h),a.userData.i=s,h.userData.i=s,this.piv.add(a),this.cards.push(a)});let t=new ge;t.absarc(0,0,.5,0,Math.PI*2);let e=_e([t],"#ffe01b",.2);e.position.set(0,-5.4,1.4),this.group.add(e),this.active=0,this.f=0}update(t,e,n,s){if(this.group.visible=t>3.86&&t<5.16,!this.group.visible)return;let r=Fe(Wt(t,3.97,4.14)),o=Fe(Wt(t,4.95,5.08)),a=Wt(t,4.16,4.92)*(Qi.length-1),l=a-Math.floor(a),c=Math.floor(a)+Fe(cn((l-.18)/.64));this.f=c,this.active=Math.round(a);let h=5.4,d=.268*r*(1-o);this.group.scale.setScalar(n?.7:1),this.group.position.y=ji+(n?1.1:0),this.cards.forEach((u,f)=>{let p=f-c,x=cn(p*d+Math.sign(p)*Math.min(1,Math.abs(p))*.12*r,-2.6,2.6),g=Math.max(0,1-Math.abs(p)),m=Qn(g)*r,E=h+m*.42+(s===f?.18:0);u.position.set(Math.sin(x)*E,Math.cos(x)*E-5.4,-Math.abs(p)*.085*1-(p>0?.02:0)+m*.75),u.rotation.set(0,Math.sin(e*.7)*.05*m+(s===f?.06:0),-x),u.scale.setScalar(1+m*.13),u.visible=Math.abs(x)<2.2})}},ba=class{constructor(t){let e=this.group=new se;e.position.set(he,0,fe);let n=this.mach=new se;n.position.y=X0,["#3a1524","#6d1b2c","#b3151b","#e2571f","#f7b52f"].forEach((l,c)=>{let h=new ge,d=4.3-c*.62;for(let f=0;f<=140;f++){let p=f/140*Math.PI*2,x=d*(1+.035*Math.sin(p*14+c*2));f?h.lineTo(Math.cos(p)*x,Math.sin(p)*x):h.moveTo(Math.cos(p)*x,Math.sin(p)*x)}let u=_e([h],l,.07);u.position.z=-3+c*.3,n.add(u),u.userData.s=(c%2?1:-1)*.05}),this.discs=[...n.children];let s=5.1,r=va.machine,o=this.ph=new Se(new bn(s*r.w/r.h,s),new We({map:t.machine,transparent:!0,alphaTest:.02}));o.customDepthMaterial=new hi({depthPacking:F0,map:t.machine,alphaTest:.5}),o.castShadow=!0,o.position.set(0,-.1,.2),n.add(o),e.add(n);let a=this.tw=new se;a.position.set(0,t0,-1.6),this.k=6.3,this.lay=ke.geo.taiwan.map((l,c)=>{let h=_e(wn(l,this.k),["#0f4334","#1c5e44","#2f7f52","#5f9a4f","#93b257","#cfd57f","#fff3dc"][c],.07);return a.add(h),h}),["#c62a22","#de4a26","#f08a34"].forEach((l,c)=>{let h=_e(wn(ke.sea[c],this.k),l,.06);h.position.z=-.66+c*.2,a.add(h)}),this.pin=new U(ke.taichung[0]*this.k,ke.taichung[1]*this.k,1.3),this.rip=[0,1,2].map(l=>{let c=new ge;c.absarc(0,0,1,0,Math.PI*2);let h=new an;h.absarc(0,0,.86,0,Math.PI*2),c.holes.push(h);let d=_e([c],l%2?"#ffe01b":"#fff3dc",.03,{cast:!1});return d.position.copy(this.pin),a.add(d),d}),e.add(a)}update(t,e,n){if(this.group.visible=t>5.75,!this.group.visible)return;let s=Wt(t,5.95,6.12);this.discs.forEach((a,l)=>{a.rotation.z=e*a.userData.s,a.scale.setScalar(Math.max(.001,En(Wt(s,l*.1,.55+l*.1),1)))}),this.mach.scale.setScalar(n?.72:1),this.ph.rotation.y=Math.sin(e*.5)*.07,this.ph.position.y=-.1-(1-G0(Wt(s,.3,1)))*2;let r=Wt(t,6.42,6.66);this.lay.forEach((a,l)=>a.position.z=l*be(.02,.19,G0(r))),this.tw.rotation.set(-.12,be(.5,n?0:-.16,Fe(r)),0),this.tw.scale.setScalar(n?.72:1);let o=Wt(t,6.86,6.93);this.rip.forEach((a,l)=>{let c=(e*.45+l/3)%1;a.visible=o>0,a.scale.set(.16+c*.62*o,.16+c*.62*o,Math.max(.001,1-c))})}};var sr=(i,t=document)=>t.querySelector(i),Ni=(i,t=document)=>[...t.querySelectorAll(i)],Aa=matchMedia("(prefers-reduced-motion:reduce)").matches,s5=i=>window.__A&&window.__A[i]||`assets/${i}.webp`;Ni(".ch").forEach(i=>{let t=i.textContent;i.setAttribute("aria-label",t),i.innerHTML=[...t].map((e,n)=>`<i aria-hidden="true" style="--i:${n}">${e}</i>`).join("")});var r5=Ni(".p").map(i=>({e:i,a:+i.dataset.in,b:+i.dataset.out,on:null})),ou=Ni("main>section"),o5=Ni("header nav a"),Ra=sr("#rail"),Ca=Ni("#rail li"),pl=sr("#pick"),au=Ni(".chips a");Ni(".shop img").forEach(i=>{let t=0,e=()=>{t++<3&&setTimeout(()=>{let n=i.getAttribute("src").split("?")[0];i.src=n.startsWith("data:")?n:n+"?r="+t},600*t)};i.addEventListener("error",e),i.complete&&!i.naturalWidth&&i.currentSrc&&e()});var mi=[],ti=innerHeight,Ln=innerWidth,qe=!1,lu=0,cu=0;function a5(){ti=innerHeight,Ln=innerWidth,qe=Ln/ti<1,cu=qe?Math.max(0,parseFloat(getComputedStyle(sr("header")).paddingTop)-8):0,mi=ou.map(i=>i.offsetTop),mi.push(document.documentElement.scrollHeight-ti),lu=Math.max(0,Ra.scrollWidth-Ln+Ra.offsetLeft*2)}function xl(i){for(let t=ou.length-1;t>=0;t--)if(i>=mi[t])return t+cn((i-mi[t])/(mi[t+1]-mi[t]));return 0}var Ia=i=>{let t=Math.min(6,Math.floor(i));return mi[t]+(i-t)*(mi[t+1]-mi[t])},Di;Aa||(Di=new Yh({lerp:.095,wheelMultiplier:.95,touchMultiplier:1.2}));var rr=(i,t={})=>Di?Di.scrollTo(Ia(i),{duration:cn(Math.abs(i-un)*1.1,1.2,3.4),easing:Fe,...t}):scrollTo(0,Ia(i));Ni("[data-t]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),rr(+i.dataset.t)}));sr(".skip").addEventListener("click",i=>{i.preventDefault(),rr(5.15),Ca[0].firstElementChild.focus({preventScroll:!0})});Ca.forEach((i,t)=>i.firstElementChild.addEventListener("focus",e=>{e.target.matches(":focus-visible")&&rr(5.12+.74*t/(Ca.length-1))}));var l5=Xe([[0,0],[2.16,0],[2.29,Oe],[2.41,Oe],[2.54,Oe*2],[2.66,Oe*2],[2.79,he],[8,he]]),c5=Xe([[0,9.8],[.14,9.6],[.45,8.9],[.66,8.6],[.8,8],[1,3.4],[1.35,-7],[1.7,-23],[1.95,-41.5],[2.06,-44.3],[2.16,-44.6],[2.225,-43],[2.29,-44.6],[2.41,-44.6],[2.475,-43],[2.54,-44.6],[2.66,-44.6],[2.725,-43],[2.79,-44.6],[4.93,-44.6],[5,-43.4],[5.08,-44.6],[8,-44.6]]),h5=Xe([[0,0],[2.9,0],[3.09,Ae[0]+3],[3.2,Ae[0]+3],[3.31,Ae[1]+3],[3.41,Ae[1]+3],[3.51,Ae[2]+3],[3.6,Ae[2]+3],[3.69,Ae[3]+3],[3.77,Ae[3]+3],[3.88,fi+1],[3.96,fi+1],[4.1,ji+.18],[4.94,ji+.18],[5.07,nr],[5.92,nr],[6.07,X0],[6.42,X0],[6.6,t0],[8,t0]]),u5=Xe([[2.94,0],[3.08,-3],[3.78,-3],[3.88,-1.3],[4.04,0]]),d5=Xe([[0,0],[1.9,0],[2.06,.15],[2.93,.15],[3.08,-.17],[3.96,-.17],[4.1,0],[4.93,0],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.2],[8,.2]]),f5=Xe([[0,.06],[.9,.06],[1.1,.1],[1.9,.1],[2.05,.19],[2.93,.19],[3.08,.17],[3.96,.17],[4.1,.02],[4.93,.02],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.24],[8,.24]]),fn={x:Xe([[1.9,0],[2.06,-2.5],[2.16,-2.4],[2.29,Oe-2.3],[2.41,Oe-2.2],[2.54,Oe*2-2.5],[2.66,Oe*2-2.4],[2.79,he-2.9],[2.92,he-2.8],[3.06,he+1.6],[3.2,he+2.1],[3.31,he-2.2],[3.41,he-2.4],[3.51,he+1.6],[3.6,he+2.1],[3.69,he-2.2],[3.77,he-2.4],[3.88,he+1.9],[3.96,he+1.9],[4.12,he+1.3],[4.93,he+1.3],[5.08,he+.9],[5.9,he+.9],[6.08,he-2.5],[6.4,he-2.5],[6.58,he+.2],[8,he+.2]]),y:Xe([[1.9,.4],[2.06,.6],[2.16,.4],[2.225,1.9],[2.29,1],[2.41,.7],[2.475,2.1],[2.54,.5],[2.66,.3],[2.725,2],[2.79,1.5],[2.92,1.2],[3.06,Ae[0]+2.5],[3.2,Ae[0]+2.1],[3.31,Ae[1]+1.9],[3.41,Ae[1]+1.5],[3.51,Ae[2]+2.5],[3.6,Ae[2]+2.1],[3.69,Ae[3]+1.9],[3.77,Ae[3]+1.5],[3.88,fi+2.2],[3.96,fi+2.1],[4.12,ji+1.5],[4.93,ji+1.5],[5.08,nr+2.3],[5.9,nr+2.3],[6.08,X0+2.3],[6.4,X0+2.3],[6.58,t0+.6],[6.7,t0+.5],[8,t0+.5]]),z:Xe([[1.9,fe+7],[2.06,fe+2.2],[2.95,fe+2.2],[3.08,fe+2],[3.96,fe+1.5],[4.12,fe+1.6],[4.93,fe+1.6],[5.08,fe+1],[5.9,fe+1],[6.08,fe+1.2],[6.4,fe+1.2],[6.58,fe+1.6],[8,fe+1.6]]),s:Xe([[0,1],[.12,1],[.7,1.12],[1,.92],[1.8,.62],[2.06,.5],[3,.5],[3.96,.46],[4.12,.34],[4.93,.34],[5.08,.42],[5.9,.42],[6.08,.4],[6.4,.42],[6.58,1.05],[6.8,.95],[6.92,.16],[8,.16]]),tilt:Xe([[.68,0],[.98,-1.02],[1.85,-.95],[2.06,-.28],[2.95,-.28],[3.1,-.5],[3.96,-.3],[4.12,-.3],[5.9,-.25],[6.08,-.35],[6.4,-.35],[6.6,-.06],[8,-.06]]),roll:Xe([[1.9,0],[2.06,-.55],[2.95,-.5],[3.06,-.4],[3.31,.4],[3.51,-.4],[3.69,.4],[3.9,.3],[4.12,-.5],[4.93,-.5],[5.08,-.45],[5.9,-.45],[6.08,.4],[6.4,.4],[6.6,0],[8,0]]),amp:Xe([[.6,0],[.72,.2],[.95,1],[1.9,1],[2.08,.5],[2.95,.55],[3.05,.8],[3.96,.6],[4.12,.42],[5.9,.42],[6.08,.4],[6.4,.6],[6.58,.3],[6.68,0],[8,0]]),spd:Xe([[.6,2],[.95,8.5],[1.9,8.5],[2.08,2.6],[2.95,3],[3.06,6],[3.96,5],[4.12,2.2],[6.4,2.2],[6.58,3],[8,2]]),u:Xe([[.1,0],[.24,.2],[.62,1],[6.66,1],[6.84,0],[8,0]]),open:Xe([[.1,0],[.26,.85],[.46,.5],[.66,.1],[.8,.16],[6.66,.16],[6.76,.8],[6.84,0],[8,0]])},yn,Pi,hn,en,p5,e0,wa,La,Ta,Y0,Z0,un=0,ml=0,fl=0,gl=0,Pa=null,tn={x:0,y:0,tx:0,ty:0},iu=new Bs,pi=-1,n0=0,_l=1,q0=[[0,"#f8ae3c"],[1.3,"#f8c43c"],[1.9,"#f2b92c"],[2.9,"#1c4fa3"],[3.1,"#f7cf33"],[3.98,"#f7cf33"],[4.1,"#36104b"],[4.95,"#36104b"],[5.08,"#d2a66b"],[5.92,"#d2a66b"],[6.07,"#1c1218"],[6.45,"#1c1218"],[6.6,"#b3151b"],[8,"#b3151b"]].map(([i,t])=>[i,new It(t)]);async function Da(){try{yn=new ua({canvas:sr("#gl"),antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat","ready");return}yn.shadowMap.enabled=!0,yn.shadowMap.type=Wi,Pi=new us,Pi.background=new It("#f8ae3c"),hn=new sn(35,1,.1,90),en=new Os("#fff6e8",2.75),en.castShadow=!0;let i=en.shadow.camera;i.left=-13,i.right=13,i.top=12,i.bottom=-12,i.near=1,i.far=48,en.shadow.bias=-6e-4,en.shadow.normalBias=.03,en.shadow.radius=4,en.shadow.intensity=.66,Pi.add(en,en.target,p5=new Ns("#ffffff","#f6d9c2",1.4));let t=new Ps,e={},n=c=>new Promise(h=>setTimeout(h,c)),s=(c,h=3)=>c().catch(d=>h>1?n(500*(4-h)).then(()=>s(c,h-1)):Promise.reject(d));await Promise.all([...["ethiopia","sidama","kenya","colombia","costarica","machine"].map(c=>s(()=>t.loadAsync(s5(c))).then(h=>{h.colorSpace=Pe,h.anisotropy=8,e[c]=h})),document.fonts.load('900 40px "PA Serif"',"\u52C1\u9999\u5718\u5341\u4E5D"),document.fonts.load('700 30px "PA Sans"',"\u6046\u6EAB")]);let r=new We({map:Jh(),side:Qe}),o=[new We({vertexColors:!0}),new We({vertexColors:!0})];e0=new ga,wa=new xa(r,o),La=new ya(e,r,o),Ta=new Ma,Y0=new Sa,Z0=new ba(e);let a=new se;jh(a),Pi.add(e0.group,wa.group,La.group,Ta.group,Y0.group,Z0.group,a),Da.wall=a,vl();let l=new URLSearchParams(location.search).get("t");l!==null&&scrollTo(0,Ia(+l)),un=xl(scrollY),Object.values(e).forEach(c=>yn.initTexture(c)),[wa,La,Ta,Y0,Z0].forEach(c=>c.group.visible=!0),e0.set(1),yn.compile(Pi,hn),requestAnimationFrame(c=>{gl=c,hu(c),document.body.classList.add("ready")})}function vl(){a5(),n0=yn?n0:0,_l=Math.min(devicePixelRatio||1,1.75)*[1,.78,.6][n0],yn.setPixelRatio(_l),yn.setSize(Ln,ti,!1);let i=n0||Ln<700?1024:1536;en.shadow.mapSize.x!==i&&(en.shadow.mapSize.set(i,i),en.shadow.map?.dispose(),en.shadow.map=null),hn.aspect=Ln/ti;let t=Zs.degToRad(35),e=Zs.degToRad(31);hn.fov=Zs.radToDeg(Math.max(t,2*Math.atan(Math.tan(e/2)/(qe?Math.min(hn.aspect,ti<720?.425:.46):hn.aspect)))),hn.updateProjectionMatrix()}var m5=[0,.7,1.3,1.7,2.08,2.35,2.6,2.85,3.14,3.36,3.56,3.73,3.92,4.2,5.2,6.2,7];function hu(i){requestAnimationFrame(hu);let t=(i-gl)/1e3,e=Math.min(.05,t)||.016;gl=i,Di&&Di.raf(i);let n=Pa??xl(scrollY);if(Aa){let s=0;for(let r of m5)n>=r-.06&&(s=r);(n>4.16&&n<4.93||n>5.14&&n<5.9)&&(s=n),n=s,un=n}else un+=(n-un)*(1-Math.exp(-e*11));Math.abs(n-un)<1e-5&&(un=n),n=un,Aa||(ml+=e),du(n),uu(n,ml,e),g5(t)}var Ge={sum:0,n:0,skip:1,st:0,ref:0};function ir(i){n0!==i&&(n0=i,vl()),Ge.skip=1}function g5(i){if(document.hidden||i>.6||Pa!==null||(Ge.sum+=i,++Ge.n<45))return;let t=Ge.sum/Ge.n;if(Ge.sum=Ge.n=0,Ge.skip){Ge.skip=0;return}Ge.st===0?t>.0215&&(Ge.ref=t,Ge.st=1,ir(2)):Ge.st===1?t>Ge.ref*.88?(Ge.st=9,ir(0)):(Ge.st=2,ir(1)):Ge.st===2&&t>.0215&&(Ge.st=9,ir(2))}var _5=new U,Ea=new U,Um=new It;function uu(i,t,e){tn.x+=(tn.tx-tn.x)*Math.min(1,e*4),tn.y+=(tn.ty-tn.y)*Math.min(1,e*4);let n=l5(i),s=h5(i),r=c5(i),o=u5(i),a=qe?0:1,l=Qn(Wt(i,1,1.2))*(1-Qn(Wt(i,1.75,1.95)));hn.position.set(n+tn.x*.42*a+Math.sin(i*8)*.5*l,s+tn.y*.26*a+Math.cos(i*6.5)*.3*l,r),hn.lookAt(n+tn.x*.1*a,s+o,r-11.4),hn.rotateZ(Math.sin(i*7)*.07*l),hn.setViewOffset(Ln,ti,qe?0:-d5(i)*Ln,qe?f5(i)*ti-cu*.6:0,Ln,ti);let c=0;for(;c<q0.length-2&&i>q0[c+1][0];)c++;Pi.background.copy(q0[c][1]).lerp(q0[c+1][1],Wt(i,q0[c][0],q0[c+1][0]));let h=_5.set(n,s+o*.6,r-10.5);en.target.position.copy(h),en.position.set(h.x-5.2,h.y+8.4,h.z+18);let d=fn.s(i)*(qe?i<1?.74:.8:1),u=i>.98&&i<1.92,f=e0.group;fl+=e*fn.spd(i);let p=Fe(Wt(i,.72,1)),x=Fe(Wt(i,1.84,2.02));if(i<2.02){let b=i<1?be(0,-3.0000000000000004,p):r-6.4;f.position.set(be(Math.sin(i*9)*1.05*p,fn.x(i)*(qe?.5:1),x),be(Math.sin(t*.9)*.05+(Math.sin(i*7.5)*.45+.1)*p,fn.y(i),x),be(b,fn.z(i),x))}else{let b=qe?cn(fn.x(i)-n,-1.7,1.7)*(i>6.5?1:.95):fn.x(i)-n;f.position.set(n+b+Math.sin(t*.7)*.08,fn.y(i)-(qe?.95*Wt(i,2.7,2.78)*(1-Wt(i,2.93,3.02)):0)+Math.sin(t*1.1)*.07,fn.z(i))}let g=Fe(Wt(i,6.8,6.92));g>0&&(Ea.copy(Z0.pin).applyMatrix4(Z0.tw.matrixWorld),Ea.y+=.12+(1-g)*1.4+Math.sin(t*1.6)*.03,Ea.z+=.25,f.position.lerp(Ea,g)),f.scale.setScalar(d);let m=1-Qn(Wt(i,.1,.3));f.rotation.set(fn.tilt(i)+Math.sin(t*.8)*.07*m,Math.sin(t*.55)*.32*m+(u?Math.cos(i*9)*.3:0)+tn.x*.25*(i<.9?1:.3)+g*Math.sin(t)*.4,fn.roll(i)+Math.sin(t*.7)*.04+(u?-Math.cos(i*9)*.32:0)+.18*m),e0.set(fn.u(i));let E=fn.amp(i);if(e0.pose(fn.open(i)+E*(.5+.5*Math.sin(fl)),E*.4*Math.cos(fl)+.1*Math.min(1,e0.u*2)),tu(Da.wall,i,qe),wa.update(i,t,hn,qe),La.update(i,t,qe),Ta.update(i,t),Z0.update(i,t,qe),Da.wall.visible=i>2.7,i>4&&i<5&&!qe){iu.setFromCamera(tn.n||x5,hn);let b=iu.intersectObjects(Y0.cards.filter(S=>S.visible),!0)[0];pi=b?b.object.userData.i??b.object.parent.userData.i:-1,document.documentElement.style.cursor=pi>=0?"pointer":""}else pi>=0&&(pi=-1,document.documentElement.style.cursor="");Y0.update(i,t,qe,pi),yn.render(Pi,hn)}var x5=new it(9,9),su=-1,ru=-1;function du(i){for(let n of r5){let s=i>=n.a&&i<=n.b;s!==n.on&&(n.on=s,n.e.classList.toggle("on",s)),n.e.classList.toggle("past",i>n.b)}let t=i<.98?0:i<1.98?1:i<3.03?2:i<4.03?3:i<5.01?4:i<6?5:i<6.53?6:7;t!==ru&&(ru=t,document.body.dataset.s=t,o5.forEach((n,s)=>n.classList.toggle("cur",s===t-2)));let e=Math.round(Wt(i,4.16,4.92)*(Qi.length-1));if(e!==su){su=e;let n=Qi[e];pl.href=n.u,pl.setAttribute("aria-label","\u770B\u9019\u500B\u7CFB\u5217\uFF1A"+n.l.join("")),au.forEach((s,r)=>s.classList.toggle("cur",r===e))}if(i>4.9&&i<6.05){let n=v5(Wt(i,5.09,5.88)),s=-n*lu;Ra.style.transform=`translate3d(${s}px,0,0)`;let r=1-Fe(Wt(i,5,5.12));Ca.forEach((o,a)=>{let l=o.offsetLeft+o.offsetWidth/2+s+Ra.offsetLeft,c=cn((l-Ln/2)/Ln,-1.2,1.2);o.style.transform=Aa?"":`translate3d(0,${(r*(260+a*70)+Math.abs(c)*18).toFixed(1)}px,${(-Math.abs(c)*190).toFixed(1)}px) rotateY(${(-c*34).toFixed(2)}deg) rotateZ(${(c*2.4+r*(a%2?9:-9)).toFixed(2)}deg)`})}}var v5=i=>i;addEventListener("resize",()=>{let i=un;vl(),Di&&(Di.resize(),Math.abs(xl(scrollY)-i)>.05&&Di.scrollTo(Ia(i),{immediate:!0}))});addEventListener("pointermove",i=>{i.pointerType!=="touch"&&(tn.tx=i.clientX/Ln*2-1,tn.ty=-(i.clientY/ti*2-1),(tn.n||=new it).set(tn.tx,tn.ty))},{passive:!0});addEventListener("click",i=>{qe||un<4||un>5||pi<0||i.target.closest("a,button")||(pi===Y0.active?pl.click():rr(4.16+.76*pi/(Qi.length-1),{duration:.9}))});au.forEach((i,t)=>i.addEventListener("mouseenter",()=>{pi=t}));window.__pa={go:rr,dbg:()=>({renderer:yn,sun:en,setQ:ir,ql:Ge}),set:i=>{Pa=i,i!=null&&(un=i)},get T(){return un},info:()=>({T:un,q:n0,PR:_l,calls:yn.info.render.calls,tris:yn.info.render.triangles}),shot(i,t=2){Pa=i,un=i,ml=t,du(i),uu(i,t,.016),yn.render(Pi,hn)}};Da();})();
