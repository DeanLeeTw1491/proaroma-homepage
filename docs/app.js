(()=>{var Dc=0,P1=1,Nc=2;var ji=1,Uc=2,X0=3,Pi=0,cn=1,qe=2,t0=0,q0=1,D1=2,N1=3,U1=4,Fc=5;var e0=100,Oc=101,Bc=102,zc=103,kc=104,Hc=200,Gc=201,Vc=202,Wc=203,F1=204,O1=205,Xc=206,qc=207,Yc=208,Zc=209,Jc=210,$c=211,Kc=212,Qc=213,jc=214,Qr=0,jr=1,to=2,D0=3,eo=4,no=5,io=6,so=7,Ys=0,th=1,eh=2,ti=0,B1=1,z1=2,k1=3,H1=4,G1=5,V1=6,W1=7;var X1=300,pi=301,Di=302,Zs=303,Js=304,Ei=1e3,Wn=1001,ro=1002,Te=1003,Do=1004;var q1=1005;var an=1006,nh=1007;var n0=1008;var dn=1009,Y1=1010,Z1=1011,Y0=1012,No=1013,Bn=1014,Mn=1015,zn=1016,Uo=1017,Fo=1018,i0=1020,J1=35902,$1=35899,K1=1021,Q1=1022,kn=1023,Yn=1026,ei=1027,Oo=1028,Bo=1029,Ni=1030,zo=1031;var ko=1033,$s=33776,Ks=33777,Qs=33778,js=33779,Ho=35840,Go=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37488,Jo=37489,tr=37490,$o=37491,Ko=37808,Qo=37809,jo=37810,ta=37811,ea=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ha=37821,ua=36492,da=36494,fa=36495,pa=36283,ma=36284,er=36285,ga=36286;var ms=2300,oo=2301,Jr=2302,y1=2303,M1=2400,S1=2401,b1=2402;var ih=3200,Ui=3201;var nr=0,sh=1,mi="",Ce="srgb",gs="srgb-linear",_s="linear",ce="srgb";var $r=7680;var rh=519,oh=512,ah=513,lh=514,j1=515,ch=516,hh=517,tl=518,el=519,uh=35044,Z0=35048;var nl="300 es",wn=2e3,N0=2001;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gu.Float16Array=Float16Array);function Vu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function U0(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dh(){let i=U0("canvas");return i.style.display="block",i}var Jl={},F0=null;function il(...i){let t="THREE."+i.shift();F0?F0("log",t,...i):console.log(t,...i)}function fh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=fh(i);let t="THREE."+i.shift();if(F0)F0("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=fh(i);let t="THREE."+i.shift();if(F0)F0("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in Jl||(Jl[t]=!0,Bt(...i))}function ph(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mh={[Qr]:Qr,[to]:io,[eo]:eo,[D0]:no,[jr]:jr,[io]:to,[so]:so,[no]:D0},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$l=1234567,us=Math.PI/180,O0=180/Math.PI;function s0(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function sl(i,t){return(i%t+t)%t}function Wu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xu(i,t,e){return i!==t?(e-i)/(t-i):0}function ds(i,t,e){return(1-e)*i+e*t}function qu(i,t,e,n){return ds(i,t,1-Math.exp(-e*n))}function Yu(i,t=1){return t-Math.abs(sl(i,t*2)-t)}function Zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $u(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ku(i,t){return i+Math.random()*(t-i)}function Qu(i){return i*(.5-Math.random())}function ju(i){i!==void 0&&($l=i);let t=$l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function t2(i){return i*us}function e2(i){return i*O0}function n2(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function i2(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ir(i){return Math.pow(2,Math.floor(Math.log2(i)))}function s2(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _h(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sr={DEG2RAD:us,RAD2DEG:O0,generateUUID:s0,clamp:$t,euclideanModulo:sl,mapLinear:Wu,inverseLerp:Xu,lerp:ds,damp:qu,pingpong:Yu,smoothstep:Zu,smootherstep:Ju,randInt:$u,randFloat:Ku,randFloatSpread:Qu,seededRandom:ju,degToRad:t2,radToDeg:e2,isPowerOfTwo:n2,ceilPowerOfTwo:i2,floorPowerOfTwo:ir,setQuaternionFromProperEuler:s2,normalize:_h,denormalize:gh},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let _=l*d+c*f+h*m+u*x;_<0&&(d=-d,f=-f,m=-m,x=-x,_=-_);let g=1-a;if(_<.9995){let M=Math.acos(_),E=Math.sin(M);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new U,Kl=new Jn,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],_=s[3],g=s[6],M=s[1],E=s[4],w=s[7],T=s[2],y=s[5],p=s[8];return r[0]=o*x+a*M+l*T,r[3]=o*_+a*E+l*y,r[6]=o*g+a*w+l*p,r[1]=c*x+h*M+u*T,r[4]=c*_+h*E+u*y,r[7]=c*g+h*w+u*p,r[2]=d*x+f*M+m*T,r[5]=d*_+f*E+m*y,r[8]=d*g+f*w+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Gt,Ql=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r2(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=P0(s.r),s.g=P0(s.g),s.b=P0(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var ie=r2();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function P0(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _0,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_0===void 0&&(_0=U0("canvas")),_0.width=t.width,_0.height=t.height;let s=_0.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_0}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=U0("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o2=0,B0=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=s0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var a2=0,Qa=new U,je=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=an,o=n0,a=kn,l=dn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=s0(),this.name="",this.source=new B0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==X1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=X1;je.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(f+1)/2,T=(g+1)/2,y=(h+d)/4,p=(u+x)/4,b=(m+_)/4;return E>w&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=p/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((_-m)*(_-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(_-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new B0(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,_)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,x,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/x0.setFromMatrixColumn(t,0).length(),r=1/x0.setFromMatrixColumn(t,1).length(),o=1/x0.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l2,t,c2)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),yi.crossVectors(n,gn),yi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),yi.crossVectors(n,gn)),yi.normalize(),Mr.crossVectors(gn,yi),s[0]=yi.x,s[4]=Mr.x,s[8]=gn.x,s[1]=yi.y,s[5]=Mr.y,s[9]=gn.y,s[2]=yi.z,s[6]=Mr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],_=n[10],g=n[14],M=n[3],E=n[7],w=n[11],T=n[15],y=s[0],p=s[4],b=s[8],C=s[12],A=s[1],I=s[5],z=s[9],N=s[13],F=s[2],G=s[6],X=s[10],k=s[14],$=s[3],W=s[7],j=s[11],ht=s[15];return r[0]=o*y+a*A+l*F+c*$,r[4]=o*p+a*I+l*G+c*W,r[8]=o*b+a*z+l*X+c*j,r[12]=o*C+a*N+l*k+c*ht,r[1]=h*y+u*A+d*F+f*$,r[5]=h*p+u*I+d*G+f*W,r[9]=h*b+u*z+d*X+f*j,r[13]=h*C+u*N+d*k+f*ht,r[2]=m*y+x*A+_*F+g*$,r[6]=m*p+x*I+_*G+g*W,r[10]=m*b+x*z+_*X+g*j,r[14]=m*C+x*N+_*k+g*ht,r[3]=M*y+E*A+w*F+T*$,r[7]=M*p+E*I+w*G+T*W,r[11]=M*b+E*z+w*X+T*j,r[15]=M*C+E*N+w*k+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],_=t[11],g=t[15],M=l*f-c*d,E=a*f-c*u,w=a*d-l*u,T=o*f-c*h,y=o*d-l*h,p=o*u-a*h;return e*(x*M-_*E+g*w)-n*(m*M-_*T+g*y)+s*(m*E-x*T+g*p)-r*(m*w-x*y+_*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],_=t[14],g=t[15],M=e*a-n*o,E=e*l-s*o,w=e*c-r*o,T=n*l-s*a,y=n*c-r*a,p=s*c-r*l,b=h*x-u*m,C=h*_-d*m,A=h*g-f*m,I=u*_-d*x,z=u*g-f*x,N=d*g-f*_,F=M*N-E*z+w*I+T*A-y*C+p*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(a*N-l*z+c*I)*G,t[1]=(s*z-n*N-r*I)*G,t[2]=(x*p-_*y+g*T)*G,t[3]=(d*y-u*p-f*T)*G,t[4]=(l*A-o*N-c*C)*G,t[5]=(e*N-s*A+r*C)*G,t[6]=(_*w-m*p-g*E)*G,t[7]=(h*p-d*w+f*E)*G,t[8]=(o*z-a*A+c*b)*G,t[9]=(n*A-e*z-r*b)*G,t[10]=(m*y-x*w+g*M)*G,t[11]=(u*w-h*y-f*M)*G,t[12]=(a*C-o*I-l*b)*G,t[13]=(e*I-n*C+s*b)*G,t[14]=(x*E-m*T-_*M)*G,t[15]=(h*T-u*E+d*M)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,_=o*u,g=a*u,M=l*c,E=l*h,w=l*u,T=n.x,y=n.y,p=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+w)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(f-w)*y,s[5]=(1-(d+g))*y,s[6]=(_+M)*y,s[7]=0,s[8]=(m+E)*p,s[9]=(_-M)*p,s[10]=(1-(d+x))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=x0.set(s[0],s[1],s[2]).length(),a=x0.set(s[4],s[5],s[6]).length(),l=x0.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let c=1/o,h=1/a,u=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===wn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===N0)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===wn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===N0)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},x0=new U,In=new he,l2=new U(0,0,0),c2=new U(1,1,1),yi=new U,Mr=new U,gn=new U,tc=new he,ec=new Jn,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var z0=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},h2=0,nc=new U,v0=new Jn,oi=new he,Sr=new U,ss=new U,u2=new U,d2=new Jn,ic=new U(1,0,0),sc=new U(0,1,0),rc=new U(0,0,1),oc={type:"added"},f2={type:"removed"},y0={type:"childadded",child:null},ja={type:"childremoved",child:null},t1=!0,e1=!0,Oe=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=s0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new $n,n=new Jn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=t1,this.matrixWorldAutoUpdate=e1,this.matrixWorldNeedsUpdate=!1,this.layers=new z0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return v0.setFromAxisAngle(t,e),this.quaternion.multiply(v0),this}rotateOnWorldAxis(t,e){return v0.setFromAxisAngle(t,e),this.quaternion.premultiply(v0),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ss,Sr,this.up):oi.lookAt(Sr,ss,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),v0.setFromRotationMatrix(oi),this.quaternion.premultiply(v0.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),y0.child=t,this.dispatchEvent(y0),y0.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f2),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),y0.child=t,this.dispatchEvent(y0),y0.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,u2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,d2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),t1}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),t1=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),e1}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),e1=t}};Oe.DEFAULT_UP=new U(0,1,0);var se=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},p2={type:"move"},k0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),g=this._getHandJoint(c,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function n1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=sl(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=n1(o,r,t+1/3),this.g=n1(o,r,t),this.b=n1(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=P0(t.r),this.g=P0(t.g),this.b=P0(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ie.workingToColorSpace(Qe.copy(this),t),Math.round($t(Qe.r*255,0,255))*65536+Math.round($t(Qe.g*255,0,255))*256+Math.round($t(Qe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ce){ie.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Yi),Pn.s===0&&(Pn.h=Yi.h),Yi.s===0&&(Yi.h=Pn.h);let n=ds(Pn.h,Yi.h,e),s=ds(Pn.s,Yi.s,e),r=ds(Pn.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new It;It.NAMES=xh;var vs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new U,ai=new U,i1=new U,li=new U,M0=new U,S0=new U,ac=new U,s1=new U,r1=new U,o1=new U,a1=new _e,l1=new _e,c1=new _e,ys=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ai.subVectors(n,e),i1.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ai),l=Dn.dot(i1),c=ai.dot(ai),h=ai.dot(i1),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return a1.setScalar(0),l1.setScalar(0),c1.setScalar(0),a1.fromBufferAttribute(t,e),l1.fromBufferAttribute(t,n),c1.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(a1,r.x),o.addScaledVector(l1,r.y),o.addScaledVector(c1,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ai.subVectors(t,e),Dn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;M0.subVectors(s,n),S0.subVectors(r,n),s1.subVectors(t,n);let l=M0.dot(s1),c=S0.dot(s1);if(l<=0&&c<=0)return e.copy(n);r1.subVectors(t,s);let h=M0.dot(r1),u=S0.dot(r1);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(M0,o);o1.subVectors(t,r);let f=M0.dot(o1),m=S0.dot(o1);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(S0,a);let _=h*m-f*u;if(_<=0&&u-h>=0&&f-m>=0)return ac.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(ac,a);let g=1/(_+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(M0,o).addScaledVector(S0,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rs),Er.subVectors(this.max,rs),b0.subVectors(t.a,rs),E0.subVectors(t.b,rs),w0.subVectors(t.c,rs),!h1(m2,b0,E0,w0,Er)))return!1;Mi.subVectors(E0,b0),Si.subVectors(w0,E0),Zi.subVectors(b0,w0);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Zi.z,Zi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Zi.z,0,-Zi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Zi.y,Zi.x,0];return h1(e,b0,E0,w0,Er)?(wr.crossVectors(Mi,Si),e=[wr.x,wr.y,wr.z],h1(e,b0,E0,w0,Er)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,br=new Kn,b0=new U,E0=new U,w0=new U,Mi=new U,Si=new U,Zi=new U,rs=new U,Er=new U,wr=new U,Ji=new U,m2=[1,0,0,0,1,0,0,0,1];function h1(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ji.fromArray(i,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ue=new U,Lr=new it,g2=0,Fe=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_h(t,this.array)}};var Ms=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ss=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},_2=new Kn,os=new U,u1=new U,wi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(u1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(u1)),this.expandByPoint(os.copy(t.center).sub(u1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},x2=0,En=new he,d1=new Oe,L0=new U,_n=new Kn,as=new Kn,Gn=new U,Tr=new U,Ar=new U,He=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=s0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Ss:Ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return d1.lookAt(t),d1.updateMatrix(),this.applyMatrix4(d1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(L0).negate(),this.translate(L0.x,L0.y,L0.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Tr.addVectors(this.boundingBox.min,_n.min),Ar.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Tr),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Tr.addVectors(_n.min,as.min),Ar.addVectors(_n.max,as.max),_n.expandByPoint(Tr),_n.expandByPoint(Ar)):(_n.expandByPoint(as.min),_n.expandByPoint(as.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(L0.fromBufferAttribute(t,c),Gn.add(L0)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let h=new U,u=new U,d=new U,f=new it,m=new it,x=new it,_=new U,g=new U;function M(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(z),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[C].add(_),a[A].add(_),a[I].add(_),l[C].add(g),l[A].add(g),l[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,A=E.length;C<A;++C){let I=E[C],z=I.start,N=I.count;for(let F=z,G=Math.min(t.count,z+N);F<G;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new U,T=new U,y=new U,p=new U;function b(C){y.fromBufferAttribute(s,C),p.copy(y);let A=a[C];w.copy(A),w.sub(y.multiplyScalar(y.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),T.crossVectors(p,A);let z=T.dot(l[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,z)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var f1=new U,v2=new U,y2=new Gt,Un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=f1.subVectors(n,e).cross(v2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(f1),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y2.getNormalMatrix(t),s=this.coplanarPoint(f1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},M2=0,di=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=s0(),this.name="",this.type="Material",this.blending=q0,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F1,this.blendDst=O1,this.blendEquation=e0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=D0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new U,p1=new U,Rr=new U,Cr=new U,bs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){p1.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(p1);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(p1).addScaledVector(Rr,d),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,_=e.z-o.z,g=n.x-o.x,M=n.y-o.y,E=n.z-o.z,w=Math.abs(l),T=Math.abs(c),y=Math.abs(h),p,b,C,A,I,z,N,F,G,X,k,$;if(w>=T&&w>=y?(C=l,z=u,G=m,$=g,l>=0?(p=c,b=h,A=d,I=f,N=x,F=_,X=M,k=E):(p=h,b=c,A=f,I=d,N=_,F=x,X=E,k=M)):T>=y?(C=c,z=d,G=x,$=M,c>=0?(p=h,b=l,A=f,I=u,N=_,F=m,X=E,k=g):(p=l,b=h,A=u,I=f,N=m,F=_,X=g,k=E)):(C=h,z=f,G=_,$=E,h>=0?(p=l,b=c,A=u,I=d,N=m,F=x,X=g,k=M):(p=c,b=l,A=d,I=u,N=x,F=m,X=M,k=g)),C===0)return null;let W=p/C,j=b/C,ht=1/C,St=A-W*z,Vt=I-j*z,Y=N-W*G,gt=F-j*G,Et=X-W*$,Dt=k-j*$,_t=Et*gt-Dt*Y,Nt=St*Dt-Vt*Et,ye=Y*Vt-gt*St;if(s){if(_t<0||Nt<0||ye<0)return null}else if((_t<0||Nt<0||ye<0)&&(_t>0||Nt>0||ye>0))return null;let Ut=_t+Nt+ye;if(Ut===0)return null;let Jt=ht*(_t*z+Nt*G+ye*$);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ho=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lc=new he,$i=new bs,Ir=new wi,cc=new U,Pr=new U,Dr=new U,Nr=new U,hc=new U,uc=new U,dc=new U,Ur=new it,Fr=new it,Or=new it,m1=new _e,Br=new _e,fc=new U,zr=new U,ue=class extends Oe{constructor(t=new He,e=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Br.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(m1.fromBufferAttribute(o[c],e),a?Br.addScaledVector(m1,u):Br.addScaledVector(m1.sub(n),u))}n.add(Br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Ir.containsPoint($i.origin)===!1&&($i.intersectSphere(Ir,cc)===null||$i.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),$i.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let _=d[m],g=o[_.materialIndex],M=Math.max(_.start,f.start),E=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let w=M,T=E;w<T;w+=3){let y=a.getX(w),p=a.getX(w+1),b=a.getX(w+2);s=kr(this,g,t,n,c,h,u,y,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let _=m,g=x;_<g;_+=3){let M=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);s=kr(this,o,t,n,c,h,u,M,E,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let _=d[m],g=o[_.materialIndex],M=Math.max(_.start,f.start),E=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let w=M,T=E;w<T;w+=3){let y=w,p=w+1,b=w+2;s=kr(this,g,t,n,c,h,u,y,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=m,g=x;_<g;_+=3){let M=_,E=_+1,w=_+2;s=kr(this,o,t,n,c,h,u,M,E,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function S2(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pr),i.getVertexAttribute("position",l,Dr),i.getVertexAttribute("position",c,Nr);let h=S2(i,t,e,n,Pr,Dr,Nr,fc);if(h){let u=new U;ys.getBarycoord(fc,Pr,Dr,Nr,u),s&&(i.getVertexAttribute("uv",a,Ur),i.getVertexAttribute("uv",l,Fr),i.getVertexAttribute("uv",c,Or),h.uv=new it().addScaledVector(Ur,u.x).addScaledVector(Fr,u.y).addScaledVector(Or,u.z)),r&&(i.getVertexAttribute("uv1",a,Ur),i.getVertexAttribute("uv1",l,Fr),i.getVertexAttribute("uv1",c,Or),h.uv1=new it().addScaledVector(Ur,u.x).addScaledVector(Fr,u.y).addScaledVector(Or,u.z)),o&&(i.getVertexAttribute("normal",a,hc),i.getVertexAttribute("normal",l,uc),i.getVertexAttribute("normal",c,dc),h.normal=new U().addScaledVector(hc,u.x).addScaledVector(uc,u.y).addScaledVector(dc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};ys.getNormal(Pr,Dr,Nr,d.normal),h.face=d,h.barycoord=u}return h}var Es=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Te,h=Te,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},T0=new he,pc=new he,Hr=[],mc=new Kn,b2=new he,ls=new ue,cs=new wi,Ls=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,T0),mc.copy(t.boundingBox).applyMatrix4(T0),this.boundingBox.union(mc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,T0),cs.copy(t.boundingSphere).applyMatrix4(T0),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),t.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,T0),pc.multiplyMatrices(n,T0),ls.matrixWorld=pc,ls.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){let l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,Oo,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new wi,E2=new it(.5,.5),Gr=new U,Li=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],_=r[10],g=r[11],M=r[12],E=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-m,T-M).normalize(),s[1].setComponents(c+o,f+h,g+m,T+M).normalize(),s[2].setComponents(c+a,f+u,g+x,T+E).normalize(),s[3].setComponents(c-a,f-u,g-x,T-E).normalize(),n)s[4].setComponents(l,d,_,w).normalize(),s[5].setComponents(c-l,f-d,g-_,T-w).normalize();else if(s[4].setComponents(c-l,f-d,g-_,T-w).normalize(),e===wn)s[5].setComponents(c+l,f+d,g+_,T+w).normalize();else if(e===N0)s[5].setComponents(l,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=E2.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gc=new he,uo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(gc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ts=class extends je{constructor(t=[],e=pi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends je{constructor(t,e,n=Bn,s,r,o,a=Te,l=Te,c,h=Yn,u=1){if(h!==Yn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new B0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},As=class extends fi{constructor(t,e=Bn,n=pi,s,r,o=Te,a=Te,l,c=Yn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rs=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function m(x,_,g,M,E,w,T,y,p,b,C){let A=w/p,I=T/b,z=w/2,N=T/2,F=y/2,G=p+1,X=b+1,k=0,$=0,W=new U;for(let j=0;j<X;j++){let ht=j*I-N;for(let St=0;St<G;St++){let Vt=St*A-z;W[x]=Vt*M,W[_]=ht*E,W[g]=F,c.push(W.x,W.y,W.z),W[x]=0,W[_]=0,W[g]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push(St/p),u.push(1-j/b),k+=1}}for(let j=0;j<b;j++)for(let ht=0;ht<p;ht++){let St=d+ht+G*j,Vt=d+ht+G*(j+1),Y=d+(ht+1)+G*(j+1),gt=d+(ht+1)+G*j;l.push(St,Vt,gt),l.push(Vt,Y,gt),$+=6}a.addGroup(f,$,C),f+=$,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new he;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},H0=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends H0{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _c=new U,xc=new U,g1=new ol,_1=new ol,x1=new ol,po=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xc.subVectors(s[0],s[1]).add(s[0]),c=xc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_c),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),g1.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,_),_1.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,_),x1.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,_)}else this.curveType==="catmullrom"&&(g1.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_1.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),x1.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(g1.calc(l),_1.calc(l),x1.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function w2(i,t){let e=1-i;return e*e*t}function L2(i,t){return 2*(1-i)*i*t}function T2(i,t){return i*i*t}function fs(i,t,e,n){return w2(i,t)+L2(i,e)+T2(i,n)}function A2(i,t){let e=1-i;return e*e*e*t}function R2(i,t){let e=1-i;return 3*e*e*i*t}function C2(i,t){return 3*(1-i)*i*i*t}function I2(i,t){return i*i*i*t}function ps(i,t,e,n,s){return A2(i,t)+R2(i,e)+C2(i,n)+I2(i,s)}var Cs=class extends vn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y),ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Is=class extends vn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends vn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fs(t,s.x,r.x,o.x),fs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fs(t,s.x,r.x,o.x),fs(t,s.y,r.y,o.y),fs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ds=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vc(a,l.x,c.x,h.x,u.x),vc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},E1=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:po,CubicBezierCurve:Cs,CubicBezierCurve3:mo,EllipseCurve:H0,LineCurve:Is,LineCurve3:go,QuadraticBezierCurve:Ps,QuadraticBezierCurve3:_o,SplineCurve:Ds}),xo=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new E1[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new E1[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ln=class extends xo{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Is(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ps(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Cs(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ds(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new H0(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xe=class extends ln{constructor(t){super(t),this.uuid=s0(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ln().fromJSON(s))}return this}};function P2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=O2(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ns(r,o,e,a,l,c,0),o}function vh(i,t,e,n,s){let r;if(s===Z2(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=yc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yc(o/n|0,i[o],i[o+1],r);return r&&G0(r,r.next)&&(Fs(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(G0(e,e.next)||Le(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,s,r,o){if(!i)return;!o&&r&&G2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?N2(i,n,s,r):D2(i)){t.push(l.i,i.i,c.i),Fs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=U2(Qi(i),t),Ns(i,t,e,n,s,r,2)):o===2&&F2(i,t,e,n,s,r):Ns(Qi(i),t,e,n,s,r,1);break}}}function D2(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&hs(s,a,r,l,o,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function N2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),_=Math.max(h,u,d),g=w1(f,m,t,e,n),M=w1(x,_,t,e,n),E=i.prevZ,w=i.nextZ;for(;E&&E.z>=g&&w&&w.z<=M;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=_&&E!==s&&E!==o&&hs(a,h,l,u,c,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=f&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==o&&hs(a,h,l,u,c,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=_&&E!==s&&E!==o&&hs(a,h,l,u,c,d,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=M;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==o&&hs(a,h,l,u,c,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function U2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!G0(n,s)&&Mh(n,e,e.next,s)&&Us(n,s)&&Us(s,n)&&(t.push(n.i,e.i,s.i),Fs(e),Fs(e.next),e=i=s),e=e.next}while(e!==i);return Qi(e)}function F2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X2(o,a)){let l=Sh(o,a);o=Qi(o,o.next),l=Qi(l,l.next),Ns(o,t,e,n,s,r,0),Ns(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function O2(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(W2(c))}s.sort(B2);for(let r=0;r<s.length;r++)e=z2(s[r],e);return e}function B2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function z2(i,t){let e=k2(i,t);if(!e)return t;let n=Sh(e,i);return Qi(n,n.next),Qi(e,e.next)}function k2(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(G0(i,e))return e;do{if(G0(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Us(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&H2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function H2(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function G2(i,t,e,n){let s=i;do s.z===0&&(s.z=w1(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V2(s)}function V2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function w1(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function W2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yh(i,t,e,n,s,r,o,a)}function X2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!q2(i,t)&&(Us(i,t)&&Us(t,i)&&Y2(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||G0(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function G0(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){let s=Wr(Le(i,t,e)),r=Wr(Le(i,t,n)),o=Wr(Le(e,n,i)),a=Wr(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||o===0&&Vr(e,i,n)||a===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wr(i){return i>0?1:i<0?-1:0}function q2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Y2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sh(i,t){let e=L1(i.i,i.x,i.y),n=L1(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yc(i,t,e,n){let s=L1(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function L1(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var T1=class{static triangulate(t,e,n=2){return P2(t,e,n)}},qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mc(t),Sc(n,t);let o=t.length;e.forEach(Mc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sc(n,e[l]);let a=T1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Os=class i extends He{constructor(t=new xe([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:J2,E,w=!1,T,y,p,b;if(g){E=g.getSpacedPoints(h),w=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Q),y=new U,p=new U,b=new U}d||(_=0,f=0,m=0,x=0);let C=a.extractPoints(c),A=C.shape,I=C.holes;!qn.isClockWise(A)&&(A=A.reverse());for(let Q=0,lt=I.length;Q<lt;Q++){let rt=I[Q];qn.isClockWise(rt)&&(I[Q]=rt.reverse())}function N(Q){let rt=10000000000000001e-36,bt=Q[0];for(let pt=1;pt<=Q.length;pt++){let Xt=pt%Q.length,Ct=Q[Xt],Kt=Ct.x-bt.x,ee=Ct.y-bt.y,ae=Kt*Kt+ee*ee,D=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(bt.x),Math.abs(bt.y)),De=rt*D*D;if(ae<=De){Q.splice(Xt,1),pt--;continue}bt=Ct}}N(A),I.forEach(N);let F=I.length,G=A;for(let Q=0;Q<F;Q++){let lt=I[Q];A=A.concat(lt)}function X(Q,lt,rt){return lt||Ot("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(lt,rt)}let k=A.length;function $(Q,lt,rt){let bt,pt,Xt,Ct=Q.x-lt.x,Kt=Q.y-lt.y,ee=rt.x-Q.x,ae=rt.y-Q.y,D=Ct*Ct+Kt*Kt,De=Ct*ae-Kt*ee;if(Math.abs(De)>Number.EPSILON){let Qt=Math.sqrt(D),fe=Math.sqrt(ee*ee+ae*ae),ot=lt.x-Kt/Qt,Ae=lt.y+Ct/Qt,Ft=rt.x-ae/fe,Ht=rt.y+ee/fe,L=((Ft-ot)*ae-(Ht-Ae)*ee)/(Ct*ae-Kt*ee);bt=ot+Ct*L-Q.x,pt=Ae+Kt*L-Q.y;let v=bt*bt+pt*pt;if(v<=2)return new it(bt,pt);Xt=Math.sqrt(v/2)}else{let Qt=!1;Ct>Number.EPSILON?ee>Number.EPSILON&&(Qt=!0):Ct<-Number.EPSILON?ee<-Number.EPSILON&&(Qt=!0):Math.sign(Kt)===Math.sign(ae)&&(Qt=!0),Qt?(bt=-Kt,pt=Ct,Xt=Math.sqrt(D)):(bt=Ct,pt=Kt,Xt=Math.sqrt(D/2))}return new it(bt/Xt,pt/Xt)}let W=[];for(let Q=0,lt=G.length,rt=lt-1,bt=Q+1;Q<lt;Q++,rt++,bt++)rt===lt&&(rt=0),bt===lt&&(bt=0),W[Q]=$(G[Q],G[rt],G[bt]);let j=[],ht,St=W.concat();for(let Q=0,lt=F;Q<lt;Q++){let rt=I[Q];ht=[];for(let bt=0,pt=rt.length,Xt=pt-1,Ct=bt+1;bt<pt;bt++,Xt++,Ct++)Xt===pt&&(Xt=0),Ct===pt&&(Ct=0),ht[bt]=$(rt[bt],rt[Xt],rt[Ct]);j.push(ht),St=St.concat(ht)}let Vt;if(_===0)Vt=qn.triangulateShape(G,I);else{let Q=[],lt=[];for(let rt=0;rt<_;rt++){let bt=rt/_,pt=f*Math.cos(bt*Math.PI/2),Xt=m*Math.sin(bt*Math.PI/2)+x;for(let Ct=0,Kt=G.length;Ct<Kt;Ct++){let ee=X(G[Ct],W[Ct],Xt);Nt(ee.x,ee.y,-pt),bt===0&&Q.push(ee)}for(let Ct=0,Kt=F;Ct<Kt;Ct++){let ee=I[Ct];ht=j[Ct];let ae=[];for(let D=0,De=ee.length;D<De;D++){let Qt=X(ee[D],ht[D],Xt);Nt(Qt.x,Qt.y,-pt),bt===0&&ae.push(Qt)}bt===0&&lt.push(ae)}}Vt=qn.triangulateShape(Q,lt)}let Y=Vt.length,gt=m+x;for(let Q=0;Q<k;Q++){let lt=d?X(A[Q],St[Q],gt):A[Q];w?(p.copy(T.normals[0]).multiplyScalar(lt.x),y.copy(T.binormals[0]).multiplyScalar(lt.y),b.copy(E[0]).add(p).add(y),Nt(b.x,b.y,b.z)):Nt(lt.x,lt.y,0)}for(let Q=1;Q<=h;Q++)for(let lt=0;lt<k;lt++){let rt=d?X(A[lt],St[lt],gt):A[lt];w?(p.copy(T.normals[Q]).multiplyScalar(rt.x),y.copy(T.binormals[Q]).multiplyScalar(rt.y),b.copy(E[Q]).add(p).add(y),Nt(b.x,b.y,b.z)):Nt(rt.x,rt.y,u/h*Q)}for(let Q=_-1;Q>=0;Q--){let lt=Q/_,rt=f*Math.cos(lt*Math.PI/2),bt=m*Math.sin(lt*Math.PI/2)+x;for(let pt=0,Xt=G.length;pt<Xt;pt++){let Ct=X(G[pt],W[pt],bt);Nt(Ct.x,Ct.y,u+rt)}for(let pt=0,Xt=I.length;pt<Xt;pt++){let Ct=I[pt];ht=j[pt];for(let Kt=0,ee=Ct.length;Kt<ee;Kt++){let ae=X(Ct[Kt],ht[Kt],bt);w?Nt(ae.x,ae.y+E[h-1].y,E[h-1].x+rt):Nt(ae.x,ae.y,u+rt)}}}Et(),Dt();function Et(){let Q=s.length/3;if(d){let lt=0,rt=k*lt;for(let bt=0;bt<Y;bt++){let pt=Vt[bt];ye(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+_*2,rt=k*lt;for(let bt=0;bt<Y;bt++){let pt=Vt[bt];ye(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Y;lt++){let rt=Vt[lt];ye(rt[2],rt[1],rt[0])}for(let lt=0;lt<Y;lt++){let rt=Vt[lt];ye(rt[0]+k*h,rt[1]+k*h,rt[2]+k*h)}}n.addGroup(Q,s.length/3-Q,0)}function Dt(){let Q=s.length/3,lt=0;_t(G,lt),lt+=G.length;for(let rt=0,bt=I.length;rt<bt;rt++){let pt=I[rt];_t(pt,lt),lt+=pt.length}n.addGroup(Q,s.length/3-Q,1)}function _t(Q,lt){let rt=Q.length;for(;--rt>=0;){let bt=rt,pt=rt-1;pt<0&&(pt=Q.length-1);for(let Xt=0,Ct=h+_*2;Xt<Ct;Xt++){let Kt=k*Xt,ee=k*(Xt+1),ae=lt+bt+Kt,D=lt+pt+Kt,De=lt+pt+ee,Qt=lt+bt+ee;Ut(ae,D,De,Qt)}}}function Nt(Q,lt,rt){l.push(Q),l.push(lt),l.push(rt)}function ye(Q,lt,rt){Jt(Q),Jt(lt),Jt(rt);let bt=s.length/3,pt=M.generateTopUV(n,s,bt-3,bt-2,bt-1);re(pt[0]),re(pt[1]),re(pt[2])}function Ut(Q,lt,rt,bt){Jt(Q),Jt(lt),Jt(bt),Jt(lt),Jt(rt),Jt(bt);let pt=s.length/3,Xt=M.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);re(Xt[0]),re(Xt[1]),re(Xt[3]),re(Xt[1]),re(Xt[2]),re(Xt[3])}function Jt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function re(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new E1[s.type]().fromJSON(s)),new i(n,t.options)}},J2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-m),new it(x,1-g)]:[new it(a,1-l),new it(h,1-u),new it(f,1-m),new it(_,1-g)]}};function $2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],_=[];for(let g=0;g<h;g++){let M=g*d-o;for(let E=0;E<c;E++){let w=E*u-r;m.push(w,-M,0),x.push(0,0,1),_.push(E/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let E=M+c*g,w=M+c*(g+1),T=M+1+c*(g+1),y=M+1+c*g;f.push(E,w,y),f.push(w,T,y)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bs=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],x=[],_=[];for(let g=0;g<=n;g++){let M=[],E=g/n,w=o+E*a,T=t*Math.cos(w),y=Math.sqrt(t*t-T*T),p=0;g===0&&o===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=s+C*r;u.x=-y*Math.cos(A),u.y=T,u.z=y*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),_.push(C+p,1-E),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let E=h[g][M+1],w=h[g][M],T=h[g+1][M],y=h[g+1][M+1];(g!==0||o>0)&&f.push(E,w,y),(g!==n-1||l<Math.PI)&&f.push(w,T,y)}this.setIndex(f),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function r0(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=r0(i[e]);for(let s in n)t[s]=n[s]}return t}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var bh={clone:r0,merge:en},Q2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q2,this.fragmentShader=j2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=r0(t.uniforms),this.uniformsGroups=K2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ai=class extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tn=class extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nr,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ys,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function A0(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M1,endingEnd:M1}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case S1:r=t,a=2*e-n;break;case b1:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case S1:o=t,l=2*n-e;break;case b1:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,_=x*m,g=-d*_+2*d*x-d*m,M=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*_+(1.5+f)*x+.5*m,w=f*_-f*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+M*o[c+T]+E*o[l+T]+w*o[u+T];return r}},So=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},bo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eo=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let _=0;_!==a;++_)r[_]=o[c+_]*x+o[l+_]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],_=o[l+m],g=f*d+m*2,M=u[g],E=u[g+1],w=t*d+m*2,T=h[w],y=h[w+1],p=ed(n,e,M,T,s);r[m]=Eh(p,x,E,y,_)}return r}};function Eh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function td(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Eh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=td(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=A0(e,this.TimeBufferType),this.values=A0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:A0(t.times,Array),values:A0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xr(t.settings)&&(n.settings={inTangents:A0(t.settings.inTangents,Array),outTangents:A0(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ms:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break;case y1:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Jr;case this.InterpolantFactoryMethodBezier:return y1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xr(this.settings)&&(Ec(this.settings.inTangents,t),Ec(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xr(this.settings)&&(wc(this.settings.inTangents,t),wc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Vu(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ec(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=oo;var Ci=class extends yn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ms;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="color";var Lo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="number";var To=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},zs=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ms;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="vector";var Kr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Lc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Lc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ro=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new Ro,V0=class{constructor(t){this.manager=t!==void 0?t:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};V0.DEFAULT_MATERIAL_NAME="__DEFAULT";var R0=new WeakMap,Co=class extends V0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=R0.get(o);u===void 0&&(u=[],R0.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=U0("img");function l(){h(),e&&e(this);let u=R0.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}R0.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Kr.remove(`image:${t}`);let d=R0.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}R0.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ks=class extends V0{constructor(t){super(t)}load(t,e,n,s){let r=new je,o=new Co(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Hs=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gs=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},v1=new he,Tc=new U,Ac=new U,Io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){v1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(v1,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===N0||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(v1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qr=new U,Yr=new Jn,Vn=new U,Vs=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qr,Yr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qr,Yr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new U,Rc=new it,Cc=new it,on=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=O0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return O0*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ws=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},A1=class extends Io{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new A1}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var C0=-90,I0=1,W0=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(C0,I0,t,e);s.layers=this.layers,this.add(s);let r=new on(C0,I0,t,e);r.layers=this.layers,this.add(r);let o=new on(C0,I0,t,e);o.layers=this.layers,this.add(o);let a=new on(C0,I0,t,e);a.layers=this.layers,this.add(a);let l=new on(C0,I0,t,e);l.layers=this.layers,this.add(l);let c=new on(C0,I0,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===N0)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Po=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ll="\\[\\]\\.:\\/",nd=new RegExp("["+ll+"]","g"),cl="[^"+ll+"]",id="[^"+ll.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",cl),rd=/(WCOD+)?/.source.replace("WCOD",id),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),ld=new RegExp("^"+sd+rd+od+ad+"$"),cd=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],R1=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nd,"")}static parseTrackName(t){let e=ld.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=R1;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t6=new Float32Array(1);var Ic=new he,qs=class{constructor(t,e,n=0,s=1/0){this.ray=new bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new z0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(t,e=!0,n=[]){return C1(t,this,n,e),n.sort(Pc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)C1(t[s],this,n,e);return n.sort(Pc),n}};function Pc(i,t){return i.distance-t.distance}function C1(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)C1(r[o],t,e,!0)}}var I1=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function hl(i,t,e,n){let s=hd(n);switch(e){case K1:return i*t;case Oo:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case Q1:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Ho:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case tr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case da:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(i){switch(i){case dn:case Y1:return{byteLength:1,components:1};case Y0:case Z1:case zn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Bn:case No:case Mn:return{byteLength:4,components:1};case J1:case $1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dd(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],_=d[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let _=d[m];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rf=`#ifdef USE_ANISOTROPY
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`uniform sampler2D dfgLUT;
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t3=`#ifdef USE_SKINNING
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
#endif`,e3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n3=`#ifdef USE_SKINNING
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
#endif`,i3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a3=`#ifdef USE_TRANSMISSION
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
#endif`,l3=`#ifdef USE_TRANSMISSION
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
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p3=`uniform sampler2D t2D;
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g3=`uniform float backgroundBlurriness;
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`#include <common>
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
}`,y3=`#if DEPTH_PACKING == 3200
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
}`,M3=`#define DISTANCE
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
}`,S3=`#define DISTANCE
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`uniform float scale;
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
}`,L3=`uniform vec3 diffuse;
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
}`,T3=`#include <common>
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
}`,A3=`uniform vec3 diffuse;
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
}`,R3=`#define LAMBERT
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
}`,C3=`#define LAMBERT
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
}`,I3=`#define MATCAP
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
}`,P3=`#define MATCAP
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
}`,D3=`#define NORMAL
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
}`,N3=`#define NORMAL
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
}`,U3=`#define PHONG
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
}`,F3=`#define PHONG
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
}`,O3=`#define STANDARD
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
}`,B3=`#define STANDARD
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
}`,z3=`#define TOON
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
}`,k3=`#define TOON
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
}`,H3=`uniform float size;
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
}`,G3=`uniform vec3 diffuse;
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
}`,V3=`#include <common>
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
}`,W3=`uniform vec3 color;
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
}`,X3=`uniform float rotation;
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
}`,q3=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:fd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:yd,batching_pars_vertex:Md,batching_vertex:Sd,begin_vertex:bd,beginnormal_vertex:Ed,bsdfs:wd,iridescence_fragment:Ld,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Dd,color_pars_vertex:Nd,color_vertex:Ud,common:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:rf,envmap_vertex:Zd,fog_vertex:Jd,fog_pars_vertex:$d,fog_fragment:Kd,fog_pars_fragment:Qd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:tf,lights_lambert_fragment:ef,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:of,lights_toon_pars_fragment:af,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,lightprobes_pars_fragment:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:vf,map_fragment:yf,map_pars_fragment:Mf,map_particle_fragment:Sf,map_particle_pars_fragment:bf,metalnessmap_fragment:Ef,metalnessmap_pars_fragment:wf,morphinstance_vertex:Lf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:If,normal_fragment_maps:Pf,normal_pars_fragment:Df,normal_pars_vertex:Nf,normal_vertex:Uf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:kf,opaque_fragment:Hf,packing:Gf,premultiplied_alpha_fragment:Vf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:qf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:$f,shadowmap_vertex:Kf,shadowmask_pars_fragment:Qf,skinbase_vertex:jf,skinning_pars_vertex:t3,skinning_vertex:e3,skinnormal_vertex:n3,specularmap_fragment:i3,specularmap_pars_fragment:s3,tonemapping_fragment:r3,tonemapping_pars_fragment:o3,transmission_fragment:a3,transmission_pars_fragment:l3,uv_pars_fragment:c3,uv_pars_vertex:h3,uv_vertex:u3,worldpos_vertex:d3,background_vert:f3,background_frag:p3,backgroundCube_vert:m3,backgroundCube_frag:g3,cube_vert:_3,cube_frag:x3,depth_vert:v3,depth_frag:y3,distance_vert:M3,distance_frag:S3,equirect_vert:b3,equirect_frag:E3,linedashed_vert:w3,linedashed_frag:L3,meshbasic_vert:T3,meshbasic_frag:A3,meshlambert_vert:R3,meshlambert_frag:C3,meshmatcap_vert:I3,meshmatcap_frag:P3,meshnormal_vert:D3,meshnormal_frag:N3,meshphong_vert:U3,meshphong_frag:F3,meshphysical_vert:O3,meshphysical_frag:B3,meshtoon_vert:z3,meshtoon_frag:k3,points_vert:H3,points_frag:G3,shadow_vert:V3,shadow_frag:W3,sprite_vert:X3,sprite_frag:q3},ar=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ts(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:r0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:t0});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===n0&&(e.minFilter=an),new W0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},va=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new W0(1,10,null),this._boxMesh=new ue(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===pi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ya(i,t,e){return new ar(i,{minFilter:n0,generateMipmaps:t,type:zn,colorSpace:gs,depthBuffer:e})}function $0(i,t,e){return new jn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:cn,blending:t0,depthTest:!1,depthWrite:!1})}function Lh(i){return $0(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(i){return $0(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y3=256,Ah=256,Z3=512,fl=class{constructor(t){this._cubeMapGenerator=new va(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ir(6/r),16),Y3),a=Math.min(2*o,Ah),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ya(o,!1,!1),n.texture.minFilter=an);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J3());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===pi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ir(s),Ah),Z3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function J3(){return $0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ii={basic:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new It(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:en([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:en([yt.lights,yt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ii.physical={uniforms:en([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var _a={r:0,b:0,g:0},$3=new he,Zh=new Gt;Zh.set(-1,0,0,0,1,0,0,0,1);function K3(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let p=y.mapping;(p===pi||p===Di||p===Zs||p===Js)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=_(T):y=t.get(y)}return y}function _(T){let y=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==b){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new fl(i)),p.renderTarget=m.fromTexture(y,b,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(T){let y=!1,p=x(T);p===null?E(o,a):p&&p.isColor&&(E(p,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,y){let p=x(y);p&&p.isCubeTexture?(c===void 0&&(c=new ue(new Ti(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:r0(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($3.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zh),c.material.toneMapped=ie.getTransfer(p.colorSpace)!==ce,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ue(new Qn(2,2),new jn({name:"BackgroundMaterial",uniforms:r0(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(p.colorSpace)!==ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,y){T.getRGB(_a,al(i)),e.buffers.color.setClear(_a.r,_a.g,_a.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:g,addToRenderList:M,dispose:w}}function Q3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(I,z,N,F,G){let X=!1,k=u(I,F,N,z);r!==k&&(r=k,c(r.object)),X=f(I,F,N,G),X&&m(I,F,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,w(I,z,N,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,z,N,F){let G=F.wireframe===!0,X=n[z.id];X===void 0&&(X={},n[z.id]=X);let k=I.isInstancedMesh===!0?I.id:0,$=X[k];$===void 0&&($={},X[k]=$);let W=$[N.id];W===void 0&&(W={},$[N.id]=W);let j=W[G];return j===void 0&&(j=d(l()),W[G]=j),j}function d(I){let z=[],N=[],F=[];for(let G=0;G<e;G++)z[G]=0,N[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,z,N,F){let G=r.attributes,X=z.attributes,k=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let ht=G[W],St=X[W];if(St===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function m(I,z,N,F){let G={},X=z.attributes,k=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let ht=X[W];ht===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),G[W]=St,k++}r.attributes=G,r.attributesNum=k,r.index=F}function x(){let I=r.newAttributes;for(let z=0,N=I.length;z<N;z++)I[z]=0}function _(I){g(I,0)}function g(I,z){let N=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;N[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),G[I]!==z&&(i.vertexAttribDivisor(I,z),G[I]=z)}function M(){let I=r.newAttributes,z=r.enabledAttributes;for(let N=0,F=z.length;N<F;N++)z[N]!==I[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function E(I,z,N,F,G,X,k){k===!0?i.vertexAttribIPointer(I,z,N,G,X):i.vertexAttribPointer(I,z,N,F,G,X)}function w(I,z,N,F){x();let G=F.attributes,X=N.getAttributes(),k=z.defaultAttributeValues;for(let $ in X){let W=X[$];if(W.location>=0){let j=G[$];if(j===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let ht=j.normalized,St=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let Y=Vt.buffer,gt=Vt.type,Et=Vt.bytesPerElement,Dt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===No;if(j.isInterleavedBufferAttribute){let _t=j.data,Nt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ye=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut,_t.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)_(W.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ut=0;Ut<W.locationSize;Ut++)E(W.location+Ut,St/W.locationSize,gt,ht,Nt*Et,(ye+St/W.locationSize*Ut)*Et,Dt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t,j.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<W.locationSize;_t++)_(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)E(W.location+_t,St/W.locationSize,gt,ht,St*Et,St/W.locationSize*_t*Et,Dt)}}else if(k!==void 0){let ht=k[$];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}M()}function T(){C();for(let I in n){let z=n[I];for(let N in z){let F=z[N];for(let G in F){let X=F[G];for(let k in X)h(X[k].object),delete X[k];delete F[G]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let z=n[I.id];for(let N in z){let F=z[N];for(let G in F){let X=F[G];for(let k in X)h(X[k].object),delete X[k];delete F[G]}}delete n[I.id]}function p(I){for(let z in n){let N=n[z];for(let F in N){let G=N[F];if(G[I.id]===void 0)continue;let X=G[I.id];for(let k in X)h(X[k].object),delete X[k];delete G[I.id]}}}function b(I){for(let z in n){let N=n[z],F=I.isInstancedMesh===!0?I.id:0,G=N[F];if(G!==void 0){for(let X in G){let k=G[X];for(let $ in k)h(k[$].object),delete k[$];delete G[X]}delete N[F],Object.keys(N).length===0&&delete n[z]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function j3(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==dn&&p!==Mn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:T,samples:y}}function ep(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!_)r?h(null):c();else{let M=r?0:n,E=M*4,w=g.clippingState||null;l.value=w,w=h(m,d,E,f);for(let T=0;T!==E;++T)w[T]=e[T];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,_=null;if(x!==0){if(_=l.value,m!==!0||_===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(_===null||_.length<g)&&(_=new Float32Array(g));for(let E=0,w=f;E!==x;++E,w+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(_,w),_[w+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}var Rh=256,np=3,ip=20,Jh=256,$h=16,sp=3,rp=new U,op=new It,Ma=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new va(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=rp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(op));let _=new W0(n,s,h);return _.position.copy(a),_.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,ir(t))}_fromTexture(t,e){t.mapping===pi||t.mapping===Di?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ya(t,!1,!1),n=Math.log2(t)-np;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ya(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ap(),this._integrationMaterial=lp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$h);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-sp)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ap(){return $0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jh}u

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
	`)}function lp(){return $0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$h}},`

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
	`)}function cp(){return $0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ip}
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
	`)}function hp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zs||f===Js)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new ar(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Zs||f===Js,x=f===pi||f===Di;if(m||x){let _=e.get(d),g=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ma(i)),_=m?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let M=d.image;return m&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Ma(i)),_=m?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function a(d,f){return f===Zs?d.mapping=pi:f===Js&&(d.mapping=Di),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function up(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function dp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let _ in x)t.update(x[_],i.ARRAY_BUFFER)}function u(m){let x=m.index,_=m.attributes.position,g=0;if(_===void 0)return;let M=x!==null?x.count:_.count-1,E=_.count>=65535?Ss:Ms,w=new E(Math.ceil(M/3)*6,1),T=w.array;if(x!==null){let p=x.array;g=x.version;for(let b=0,C=0;b<M;b+=3){let A=p[b+0],I=p[b+1],z=p[b+2];T[C++]=A,T[C++]=I,T[C++]=I,T[C++]=z,T[C++]=z,T[C++]=A}}else{g=_.version;for(let p=0,b=0;p<M;p+=3){let C=p+0,A=p+1,I=p+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=I,T[b++]=I,T[b++]=C}}w.version=g;let y=r.get(m);y&&t.remove(y),r.set(m,w)}function d(m){let x=r.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function fp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let _=0;_<f;_++)x+=d[_];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mp(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let w=a.attributes.position.count*E,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let y=new Float32Array(w*T*4*u),p=new xs(y,w,T,u);p.type=Mn,p.needsUpdate=!0;let b=E*4;for(let A=0;A<u;A++){let I=_[A],z=g[A],N=M[A],F=w*T*4*A;for(let G=0;G<I.count;G++){let X=G*b;f===!0&&(s.fromBufferAttribute(I,G),y[F+X+0]=s.x,y[F+X+1]=s.y,y[F+X+2]=s.z,y[F+X+3]=0),m===!0&&(s.fromBufferAttribute(z,G),y[F+X+4]=s.x,y[F+X+5]=s.y,y[F+X+6]=s.z,y[F+X+7]=0),x===!0&&(s.fromBufferAttribute(N,G),y[F+X+8]=s.x,y[F+X+9]=s.y,y[F+X+10]=s.z,y[F+X+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new it(w,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gp(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _p={[B1]:"LINEAR_TONE_MAPPING",[z1]:"REINHARD_TONE_MAPPING",[k1]:"CINEON_TONE_MAPPING",[H1]:"ACES_FILMIC_TONE_MAPPING",[V1]:"AGX_TONE_MAPPING",[W1]:"NEUTRAL_TONE_MAPPING",[G1]:"CUSTOM_TONE_MAPPING"};function xp(i,t,e,n,s,r){let o=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new He;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,u),f=new Ws(-1,1,1,-1,0,1),m=null,x=null,_=!1,g,M=null,E=[],w=!1,T=performance.now();this.setSize=function(y,p){o.setSize(y,p),a!==null&&a.setSize(y,p),l!==null&&l.setSize(y,p);for(let b=0;b<E.length;b++){let C=E[b];C.setSize&&C.setSize(y,p)}},this.setEffects=function(y){E=y,w=E.length>0&&E[0].isRenderPass===!0;let p=o.width,b=o.height;E.length>0&&a===null&&(a=new xn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new fi(p,b),r===!0&&(c.format=ei,c.type=i0)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){let I=E[A];I.setSize&&I.setSize(p,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,p){if(_||y.toneMapping===ti&&E.length===0)return!1;if(M=p,p!==null){let b=p.width,C=p.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return w===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=ti,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=g,_=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let C=o,A=a;for(let I=0;I<E.length;I++){let z=E[I];z.enabled!==!1&&(z.render(y,A,C,b),z.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(m!==y.outputColorSpace||x!==y.toneMapping){m=y.outputColorSpace,x=y.toneMapping,u.defines={},ie.getTransfer(m)===ce&&(u.defines.SRGB_TRANSFER="");let I=_p[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(M),y.render(d,f),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Kh=new je,Qh=new fi(1,1),jh=new As(1),tu=new xs,eu=new co,nu=new Ts,Ch=[],Ih=[],Ph=new Float32Array(16),Dh=new Float32Array(9),Nh=new Float32Array(4);function K0(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ba(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Ve(e,n)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),Ve(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Ve(e,n)}}function Lp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Ea(i){return i.version===0&&(i.compareFunction=el,i.needsUpdate=!0),i}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ea(Qh):r=Kh,e.setTexture2D(t||r,s)}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ea(jh):r=nu,e.setTextureCube(t||r,s)}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function Bp(i){switch(i){case 5126:return vp;case 35664:return yp;case 35665:return Mp;case 35666:return Sp;case 35674:return bp;case 35675:return Ep;case 35676:return wp;case 5124:case 35670:return Lp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ap;case 35669:case 35673:return Rp;case 5125:return Cp;case 36294:return Ip;case 36295:return Pp;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Op}}function zp(i,t){i.uniform1fv(this.addr,t)}function kp(i,t){let e=K0(t,this.size,2);i.uniform2fv(this.addr,e)}function Hp(i,t){let e=K0(t,this.size,3);i.uniform3fv(this.addr,e)}function Gp(i,t){let e=K0(t,this.size,4);i.uniform4fv(this.addr,e)}function Vp(i,t){let e=K0(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wp(i,t){let e=K0(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xp(i,t){let e=K0(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qp(i,t){i.uniform1iv(this.addr,t)}function Yp(i,t){i.uniform2iv(this.addr,t)}function Zp(i,t){i.uniform3iv(this.addr,t)}function Jp(i,t){i.uniform4iv(this.addr,t)}function $p(i,t){i.uniform1uiv(this.addr,t)}function Kp(i,t){i.uniform2uiv(this.addr,t)}function Qp(i,t){i.uniform3uiv(this.addr,t)}function jp(i,t){i.uniform4uiv(this.addr,t)}function t4(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ea(Qh):o=Kh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function e4(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eu,r[o])}function n4(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ea(jh):o=nu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function i4(i,t,e){let n=this.cache,s=t.length,r=ba(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tu,r[o])}function s4(i){switch(i){case 5126:return zp;case 35664:return kp;case 35665:return Hp;case 35666:return Gp;case 35674:return Vp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return Kp;case 36295:return Qp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return t4;case 35679:case 36299:case 36307:return e4;case 35680:case 36300:case 36308:case 36293:return n4;case 36289:case 36303:case 36311:case 36292:return i4}}var pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bp(e.type)}},ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s4(e.type)}},gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function r4(i,t,e){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),o=ul.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uh(e,c===void 0?new pl(a,i,t):new ml(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new gl(a),Uh(e,u)),e=u}}}var J0=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);r4(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o4=37297,a4=0;function l4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Oh=new Gt;function c4(i){ie._getMatrix(Oh,ie.workingColorSpace,i);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case _s:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+l4(i.getShaderSource(t),a)}else return r}function h4(i,t){let e=c4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u4={[B1]:"Linear",[z1]:"Reinhard",[k1]:"Cineon",[H1]:"ACESFilmic",[V1]:"AgX",[W1]:"Neutral",[G1]:"Custom"};function d4(i,t){let e=u4[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new U;function f4(){ie.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function m4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function or(i){return i!==""}function zh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _4=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(_4,x4)}function x4(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _l(e)}var v4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(v4,y4)}function y4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var M4={[ji]:"SHADOWMAP_TYPE_PCF",[X0]:"SHADOWMAP_TYPE_VSM"};function S4(i){return M4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b4={[Di]:"ENVMAP_MODE_REFRACTION"};function E4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w4={[Ys]:"ENVMAP_BLENDING_MULTIPLY",[th]:"ENVMAP_BLENDING_MIX",[eh]:"ENVMAP_BLENDING_ADD"};function L4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w4[i.combine]||"ENVMAP_BLENDING_NONE"}function T4(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=S4(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E4(e),u=L4(e),d=p4(e),f=m4(r),m=s.createProgram(),x,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),_.length>0&&(_+=`
`)):(x=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),_=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?d4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,h4("linearToOutputTexel",e.outputColorSpace),f4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=_l(o),o=zh(o,e),o=kh(o,e),a=_l(a),a=zh(a,e),a=kh(a,e),o=Hh(o),a=Hh(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=g+x+o,E=g+_+a,w=Fh(s,s.VERTEX_SHADER,M),T=Fh(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",F=I.trim(),G=z.trim(),X=N.trim(),k=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,T);else{let W=Bh(s,w,"vertex"),j=Bh(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+j)}else F!==""?Bt("WebGLProgram: Program Info Log:",F):(G===""||X==="")&&($=!1);$&&(A.diagnostics={runnable:k,programLog:F,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:_}})}s.deleteShader(w),s.deleteShader(T),p=new J0(s,m),b=g4(s,m)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,o4)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var A4=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vl(t),e.set(t,n)),n}},vl=class{constructor(t){this.id=A4++,this.code=t,this.usedTimes=0}};function R4(i){return i===Ni||i===tr||i===er}function C4(i,t,e,n,s,r){let o=new z0,a=new xl,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,C,A,I,z){let N=A.fog,F=I.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||G,X),$=d[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Bt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ht=j!==void 0?j.length:0,St=0;F.morphAttributes.position!==void 0&&(St=1),F.morphAttributes.normal!==void 0&&(St=2),F.morphAttributes.color!==void 0&&(St=3);let Vt,Y,gt,Et;if($){let vt=ii[$];Vt=vt.vertexShader,Y=vt.fragmentShader}else{Vt=p.vertexShader,Y=p.fragmentShader;let vt=a.getVertexShaderStage(p),Yt=a.getFragmentShaderStage(p);a.update(p,vt,Yt),gt=vt.id,Et=Yt.id}let Dt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Ut=!!p.map,Jt=!!p.matcap,re=!!k,Q=re&&k.isPMREMTexture===!0,lt=!!p.aoMap,rt=!!p.lightMap,bt=!!p.bumpMap&&p.wireframe===!1,pt=!!p.normalMap,Xt=!!p.displacementMap,Ct=!!p.emissiveMap,Kt=!!p.metalnessMap,ee=!!p.roughnessMap,ae=p.anisotropy>0,D=p.clearcoat>0,De=p.diffuseRoughness>0,Qt=p.dispersion>0,fe=p.retroreflectivity>0,ot=p.iridescence>0,Ae=p.sheen>0,Ft=p.transmission>0,Ht=ae&&!!p.anisotropyMap,L=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,O=D&&!!p.clearcoatRoughnessMap,tt=De&&!!p.diffuseRoughnessMap,K=ot&&!!p.iridescenceMap,at=ot&&!!p.iridescenceThicknessMap,ut=Ae&&!!p.sheenColorMap,Z=Ae&&!!p.sheenRoughnessMap,J=!!p.specularMap,ct=!!p.specularColorMap,wt=!!p.specularIntensityMap,R=Ft&&!!p.transmissionMap,q=Ft&&!!p.thicknessMap,et=!!p.gradientMap,st=!!p.alphaMap,mt=p.alphaTest>0,xt=!!p.alphaHash,zt=!!p.extensions,nt=ti;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Rt={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Vt,fragmentShader:Y,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:Jt,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?qt.length-1:null,envMapSize:Q?qt[0].width:null,aoMap:lt,lightMap:rt,bumpMap:bt,normalMap:pt,displacementMap:Xt,emissiveMap:Ct,normalMapObjectSpace:pt&&p.normalMapType===sh,normalMapTangentSpace:pt&&p.normalMapType===nr,packedNormalMap:pt&&p.normalMapType===nr&&R4(p.normalMap.format),metalnessMap:Kt,roughnessMap:ee,anisotropy:ae,anisotropyMap:Ht,clearcoat:D,clearcoatMap:L,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:De,diffuseRoughnessMap:tt,dispersion:Qt,retroreflection:fe,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:at,sheen:Ae,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:wt,transmission:Ft,transmissionMap:R,thicknessMap:q,gradientMap:et,opaque:p.transparent===!1&&p.blending===q0&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:p.combine,mapUv:Ut&&f(p.map.channel),aoMapUv:lt&&f(p.aoMap.channel),lightMapUv:rt&&f(p.lightMap.channel),bumpMapUv:bt&&f(p.bumpMap.channel),normalMapUv:pt&&f(p.normalMap.channel),displacementMapUv:Xt&&f(p.displacementMap.channel),emissiveMapUv:Ct&&f(p.emissiveMap.channel),metalnessMapUv:Kt&&f(p.metalnessMap.channel),roughnessMapUv:ee&&f(p.roughnessMap.channel),anisotropyMapUv:Ht&&f(p.anisotropyMap.channel),clearcoatMapUv:L&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ct&&f(p.specularColorMap.channel),specularIntensityMapUv:wt&&f(p.specularIntensityMap.channel),transmissionMapUv:R&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:st&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||ae),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ut||st),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&ie.getTransfer(p.map.colorSpace)===ce,decodeVideoTextureEmissive:Ct&&p.emissiveMap.isVideoTexture===!0&&ie.getTransfer(p.emissiveMap.colorSpace)===ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===qe,flipSided:p.side===cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:zt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&p.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)b.push(C),b.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(_(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function _(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let b=d[p.type],C;if(b){let A=ii[b];C=bh.clone(A.uniforms)}else C=p.uniforms;return C}function E(p,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new T4(i,b,p,s),c.push(C),h.set(b,C)),C}function w(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:y}}function I4(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,_,g){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:_,group:g},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=_,M.group=g),t++,M}function l(d,f,m,x,_,g,M){M.reversedDepth===!0&&(_=-_);let E=a(d,f,m,x,_,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(d,f,m,x,_,g){let M=a(d,f,m,x,_,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||P4),n.length>1&&n.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function D4(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function U4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F4=0;function O4(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B4(i){let t=new N4,e=U4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new he,o=new he;function a(c){let h=0,u=0,d=0,f=0,m=0,x=0,_=0,g=0,M=0,E=0,w=0,T=0,y=0,p=0,b=0,C=0;c.sort(O4);for(let I=0,z=c.length;I<z;I++){let N=c[I],F=N.color,G=N.intensity,X=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ni?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=k;let ht=W.getViewportCount();for(let St=0;St<ht;St++)n.sunShadowMatrix[x+St]=W.getMatrix(St),n.sunShadowCascade[x+St]=W._cascadeData[St];x+=ht,m++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[_]=j,n.directionalShadowMap[_]=k,n.directionalShadowMatrix[_]=N.shadow.matrix,T++}n.directional[_]=$,_++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(F).multiplyScalar(G),$.distance=X,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[M]=$;let W=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,W.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[M]=W.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=k,p++}M++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(F).multiplyScalar(G),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=$,E++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let W=N.shadow,j=e.get(N);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=$,g++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(G),$.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[w]=$,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==_||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==E||A.hemiLength!==w||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=_,n.spot.length=M,n.rectArea.length=E,n.point.length=g,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=_,A.pointLength=g,A.spotLength=M,A.rectAreaLength=E,A.hemiLength=w,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=b,n.version=F4++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,_=0,g=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let w=c[M];if(w.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(w.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Xh(i){let t=new B4(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function z4(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xh(i),t.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var k4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H4=`uniform sampler2D shadow_pass;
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
}`,G4=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],V4=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],qh=new he,rr=new U,dl=new U;function W4(i,t,e){let n=new Li,s=new it,r=new it,o=new _e,a=new On,l=new yo,c={},h=e.maxTextureSize,u={[Pi]:cn,[cn]:Pi,[qe]:qe},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:k4,fragmentShader:H4}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(m,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let g=this.type;this.render=function(y,p,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;this.type===Uc&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(t0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=g!==this.type;N&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=y.length;F<G;F++){let X=y[F],k=X.shadow;if(k===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===X0){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new xn(s.x,s.y,{format:Ni,type:zn,minFilter:an,magFilter:an,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new fi(s.x,s.y,Mn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Yn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te}else X.isPointLight?(k.map=new ar(s.x),k.map.depthTexture=new As(s.x,Bn)):(k.map=new xn(s.x,s.y),k.map.depthTexture=new fi(s.x,s.y,Bn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Yn,this.type===ji?(k.map.depthTexture.compareFunction=W?tl:j1,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);let ht=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let St=0;St<j;St++){let Vt=k.getCamera(St);if(X.isPointLight){let Y=k.camera,gt=k.matrix,Et=X.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),rr.setFromMatrixPosition(X.matrixWorld),Y.position.copy(rr),dl.copy(Y.position),dl.add(G4[St]),Y.up.copy(V4[St]),Y.lookAt(dl),Y.updateMatrixWorld(),gt.makeTranslation(-rr.x,-rr.y,-rr.z),qh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qh,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,St),i.clear();else{St===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(St);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(o)}n=k.getFrustum(St),w(p,b,Vt,X,ht,this.type)}k.isPointLightShadow!==!0&&this.type===X0&&M(k,b),k.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(C,A,I)};function M(y,p){let b=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new xn(s.x,s.y,{format:Ni,type:zn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,b,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,b,f,x,null)}function E(y,p,b,C){let A=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=A.uuid,N=p.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let G=F[N];G===void 0&&(G=A.clone(),F[N]=G,p.addEventListener("dispose",T)),A=G}if(A.visible=p.visible,A.wireframe=p.wireframe,C===X0?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=b}return A}function w(y,p,b,C,A,I){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===X0)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let F=t.update(y),G=y.material;if(Array.isArray(G)){let X=F.groups;for(let k=0,$=X.length;k<$;k++){let W=X[k],j=G[W.materialIndex];if(j&&j.visible){let ht=E(y,j,C,I);y.onBeforeShadow(i,y,p,b,F,ht,W),i.renderBufferDirect(b,null,F,ht,y,W),y.onAfterShadow(i,y,p,b,F,ht,W)}}}else if(G.visible){let X=E(y,G,C,I);y.onBeforeShadow(i,y,p,b,F,X,null),i.renderBufferDirect(b,null,F,X,y,null),y.onAfterShadow(i,y,p,b,F,X,null)}}let N=y.children;for(let F=0,G=N.length;F<G;F++)w(N[F],p,b,C,A,I)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function X4(i,t){function e(){let R=!1,q=new _e,et=null,st=new _e(0,0,0,0);return{setMask:function(mt){et!==mt&&!R&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){R=mt},setClear:function(mt,xt,zt,nt,qt){qt===!0&&(mt*=nt,xt*=nt,zt*=nt),q.set(mt,xt,zt,nt),st.equals(q)===!1&&(i.clearColor(mt,xt,zt,nt),st.copy(q))},reset:function(){R=!1,et=null,st.set(-1,0,0,0)}}}function n(){let R=!1,q=!1,et=null,st=null,mt=null;return{setReversed:function(xt){if(q!==xt){let zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),q=xt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(xt){xt?_t(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(xt){et!==xt&&!R&&(i.depthMask(xt),et=xt)},setFunc:function(xt){if(q&&(xt=mh[xt]),st!==xt){switch(xt){case Qr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case to:i.depthFunc(i.LESS);break;case D0:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){R=xt},setClear:function(xt){mt!==xt&&(mt=xt,q&&(xt=1-xt),i.clearDepth(xt))},reset:function(){R=!1,et=null,st=null,mt=null,q=!1}}}function s(){let R=!1,q=null,et=null,st=null,mt=null,xt=null,zt=null,nt=null,qt=null;return{setTest:function(Rt){R||(Rt?_t(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Rt){q!==Rt&&!R&&(i.stencilMask(Rt),q=Rt)},setFunc:function(Rt,vt,Yt){(et!==Rt||st!==vt||mt!==Yt)&&(i.stencilFunc(Rt,vt,Yt),et=Rt,st=vt,mt=Yt)},setOp:function(Rt,vt,Yt){(xt!==Rt||zt!==vt||nt!==Yt)&&(i.stencilOp(Rt,vt,Yt),xt=Rt,zt=vt,nt=Yt)},setLocked:function(Rt){R=Rt},setClear:function(Rt){qt!==Rt&&(i.clearStencil(Rt),qt=Rt)},reset:function(){R=!1,q=null,et=null,st=null,mt=null,xt=null,zt=null,nt=null,qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,_=!1,g=null,M=null,E=null,w=null,T=null,y=null,p=null,b=new It(0,0,0),C=0,A=!1,I=null,z=null,N=null,F=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=$>=2);let j=null,ht={},St=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Y=new _e().fromArray(St),gt=new _e().fromArray(Vt);function Et(R,q,et,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(R,xt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(q+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Dt={};Dt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(D0),pt(!1),Xt(P1),_t(i.CULL_FACE),rt(t0);function _t(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ye(R,q){return R===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[R]===q?!1:(i.bindFramebuffer(R,q),d[R]=q,!0)}function Ut(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),d[R]||null}function Jt(R,q){let et=m,st=!1;if(R){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let mt=R.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,zt=mt.length;xt<zt;xt++)et[xt]=i.COLOR_ATTACHMENT0+xt;et.length=mt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function re(R){return x!==R?(i.useProgram(R),x=R,!0):!1}let Q={[e0]:i.FUNC_ADD,[Oc]:i.FUNC_SUBTRACT,[Bc]:i.FUNC_REVERSE_SUBTRACT};Q[zc]=i.MIN,Q[kc]=i.MAX;let lt={[Hc]:i.ZERO,[Gc]:i.ONE,[Vc]:i.SRC_COLOR,[F1]:i.SRC_ALPHA,[Jc]:i.SRC_ALPHA_SATURATE,[Yc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[Wc]:i.ONE_MINUS_SRC_COLOR,[O1]:i.ONE_MINUS_SRC_ALPHA,[Zc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[$c]:i.CONSTANT_COLOR,[Kc]:i.ONE_MINUS_CONSTANT_COLOR,[Qc]:i.CONSTANT_ALPHA,[jc]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(R,q,et,st,mt,xt,zt,nt,qt,Rt){if(R===t0){_===!0&&(Nt(i.BLEND),_=!1);return}if(_===!1&&(_t(i.BLEND),_=!0),R!==Fc){if(R!==g||Rt!==A){if((M!==e0||T!==e0)&&(i.blendEquation(i.FUNC_ADD),M=e0,T=e0),Rt)switch(R){case q0:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case D1:i.blendFunc(i.ONE,i.ONE);break;case N1:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case U1:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",R);break}else switch(R){case q0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case D1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case N1:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U1:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",R);break}E=null,w=null,y=null,p=null,b.set(0,0,0),C=0,g=R,A=Rt}return}mt=mt||q,xt=xt||et,zt=zt||st,(q!==M||mt!==T)&&(i.blendEquationSeparate(Q[q],Q[mt]),M=q,T=mt),(et!==E||st!==w||xt!==y||zt!==p)&&(i.blendFuncSeparate(lt[et],lt[st],lt[xt],lt[zt]),E=et,w=st,y=xt,p=zt),(nt.equals(b)===!1||qt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,qt),b.copy(nt),C=qt),g=R,A=!1}function bt(R,q){R.side===qe?Nt(i.CULL_FACE):_t(i.CULL_FACE);let et=R.side===cn;q&&(et=!et),pt(et),R.blending===q0&&R.transparent===!1?rt(t0):rt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let st=R.stencilWrite;a.setTest(st),st&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Kt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(R){I!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),I=R)}function Xt(R){R!==Dc?(_t(i.CULL_FACE),R!==z&&(R===P1?i.cullFace(i.BACK):R===Nc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),z=R}function Ct(R){R!==N&&(k&&i.lineWidth(R),N=R)}function Kt(R,q,et){R?(_t(i.POLYGON_OFFSET_FILL),(F!==q||G!==et)&&(F=q,G=et,o.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Nt(i.POLYGON_OFFSET_FILL)}function ee(R){R?_t(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function ae(R){R===void 0&&(R=i.TEXTURE0+X-1),j!==R&&(i.activeTexture(R),j=R)}function D(R,q,et){et===void 0&&(j===null?et=i.TEXTURE0+X-1:et=j);let st=ht[et];st===void 0&&(st={type:void 0,texture:void 0},ht[et]=st),(st.type!==R||st.texture!==q)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(R,q||Dt[R]),st.type=R,st.texture=q)}function De(){let R=ht[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ot(){try{i.texSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function L(){try{i.texStorage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function v(){try{i.texStorage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function tt(){try{i.texImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function K(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function at(R,q){u[R]!==q&&(i.pixelStorei(R,q),u[R]=q)}function ut(R){Y.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Y.copy(R))}function Z(R){gt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),gt.copy(R))}function J(R,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let st=et.get(R);st===void 0&&(st=i.getUniformBlockIndex(q,R.name),i.uniformBlockBinding(q,st,st),et.set(R,st))}function ct(R,q,et){let mt=c.get(q).get(R);l[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),l[mt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ht={},d={},l={},f=new WeakMap,m=[],x=null,_=!1,g=null,M=null,E=null,w=null,T=null,y=null,p=null,b=new It(0,0,0),C=0,A=!1,I=null,z=null,N=null,F=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Nt,bindFramebuffer:ye,getBoundFramebuffer:Ut,drawBuffers:Jt,useProgram:re,setBlending:rt,setMaterial:bt,setFlipSided:pt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:Kt,setScissorTest:ee,activeTexture:ae,bindTexture:D,unbindTexture:De,compressedTexImage2D:Qt,compressedTexImage3D:fe,texImage2D:O,texImage3D:tt,pixelStorei:at,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:L,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Ae,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:ut,viewport:Z,reset:wt}}function q4(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,v){return _?new OffscreenCanvas(L,v):U0("canvas")}function M(L,v,O){let tt=1,K=Ht(L);if((K.width>O||K.height>O)&&(tt=O/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(tt*K.width),ut=Math.floor(tt*K.height);d===void 0&&(d=g(at,ut));let Z=v?g(at,ut):d;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(L,0,0,at,ut),Bt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+at+"x"+ut+")."),Z}else return"data"in L&&Bt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function E(L){return L.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,v,O,tt,K,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),O===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),O===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),O===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let J=at?_s:ie.getTransfer(K);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=J===ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),O===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(L,v){let O;return L?v===null||v===Bn||v===i0?O=i.DEPTH24_STENCIL8:v===Mn?O=i.DEPTH32F_STENCIL8:v===Y0&&(O=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Bn||v===i0?O=i.DEPTH_COMPONENT24:v===Mn?O=i.DEPTH_COMPONENT32F:v===Y0&&(O=i.DEPTH_COMPONENT16),O}function b(L,v){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Te&&L.minFilter!==an?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function C(L){let v=new WeakRef(L);n.get(L).__ref=v,m.add(v),x.register(L,v,v)}function A(L){let v=n.get(L).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function I(L){N(L.target)}function z(L){F(L.target)}function N(L){L.removeEventListener("dispose",I),A(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function F(L){L.removeEventListener("dispose",z),A(L),$(L)}function G(){for(let L of m){let v=L.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):N(v))}m.clear(),u.clear()}function X(L){let v=n.get(L);if(v.__webglInit===void 0)return;let O=L.source,tt=f.get(O);if(tt){let K=tt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(L),Object.keys(tt).length===0&&f.delete(O)}n.remove(L)}function k(L){let v=n.get(L);i.deleteTexture(v.__webglTexture);let O=L.source,tt=f.get(O);delete tt[v.__cacheKey],o.memory.textures--}function $(L){let v=n.get(L);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=L.depthTexture;if(O&&O.renderTarget===L&&N(O),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let at=0;at<v.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[K][at]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=L.textures;for(let K=0,at=tt.length;K<at;K++){let ut=n.get(tt[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[K])}n.remove(L)}let W=0;function j(){W=0}function ht(){return W}function St(L){W=L}function Vt(){let L=W;return L>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function Y(L){let v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.mipmapsAutoUpdate),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function gt(L,v){let O=n.get(L);if(L.isVideoTexture&&Ae(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&O.__version!==L.version){let tt=L.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,L,v);return}}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function Et(L,v){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){rt(O,L,v);return}else L.isExternalTexture&&(O.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Dt(L,v){let O=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){rt(O,L,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function _t(L,v){let O=n.get(L);if(L.version>0&&O.__version!==L.version){bt(O,L,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Nt={[Ei]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ye={[Te]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[q1]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[n0]:i.LINEAR_MIPMAP_LINEAR},Ut={[oh]:i.NEVER,[el]:i.ALWAYS,[ah]:i.LESS,[j1]:i.LEQUAL,[lh]:i.EQUAL,[tl]:i.GEQUAL,[ch]:i.GREATER,[hh]:i.NOTEQUAL};function Jt(L,v){let O=v.magFilter,tt=v.minFilter;if(v.type===Mn&&v.format!==Yn&&v.format!==ei&&t.has("OES_texture_float_linear")===!1&&((O!==Te||tt!==Te&&tt!==Do)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Te,tt=tt!==Te&&tt!==an&&v.mipmaps.length>0?Do:Te),i.texParameteri(L,i.TEXTURE_WRAP_S,Nt[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Nt[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Nt[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ye[O]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ye[tt]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==q1&&v.minFilter!==n0||v.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function re(L,v){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",I),C(v));let tt=v.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let at=Y(v);if(at!==L.__cacheKey){K[at]===void 0&&(K[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[at].usedTimes++;let ut=K[L.__cacheKey];ut!==void 0&&(K[L.__cacheKey].usedTimes--,ut.usedTimes===0&&k(v)),L.__cacheKey=at,L.__webglTexture=K[at].texture}return O}function Q(L,v,O){return Math.floor(Math.floor(L/O)/v)}function lt(L,v,O,tt){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,tt,v.data);else{at.sort((wt,R)=>wt.start-R.start);let ut=0;for(let wt=1;wt<at.length;wt++){let R=at[ut],q=at[wt],et=R.start+R.count,st=Q(q.start,v.width,4),mt=Q(R.start,v.width,4);q.start<=et+1&&st===mt&&Q(q.start+q.count-1,v.width,4)===st?R.count=Math.max(R.count,q.start+q.count-R.start):(++ut,at[ut]=q)}at.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let wt=0,R=at.length;wt<R;wt++){let q=at[wt],et=Math.floor(q.start/4),st=Math.ceil(q.count/4),mt=et%v.width,xt=Math.floor(et/v.width),zt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,zt,nt,O,tt,v.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(L,v,O){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let K=re(L,v),at=v.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+O);let ut=n.get(at);if(at.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=ie.getPrimaries(ie.workingColorSpace),qt=v.colorSpace===mi?null:ie.getPrimaries(v.colorSpace),Rt=v.colorSpace===mi||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,s.maxTextureSize);J=Ft(v,J);let ct=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),R=y(v.internalFormat,ct,wt,v.normalized,v.colorSpace,v.isVideoTexture);Jt(tt,v);let q,et=v.mipmaps,st=v.isVideoTexture!==!0,mt=ut.__version===void 0||K===!0,xt=at.dataReady,zt=b(v,J);if(v.isDepthTexture)R=p(v.format===ei,v.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,R,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,wt,null));else if(v.isDataTexture)if(et.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)q=et[nt],st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,ct,wt,q.data);v.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,J.width,J.height),xt&&lt(v,J,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ct,wt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,R,et[0].width,et[0].height,J.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(q=et[nt],v.format!==kn)if(ct!==null)if(st){if(xt)if(v.layerUpdates.size>0){let Rt=hl(q.width,q.height,v.format,v.type);for(let vt of v.layerUpdates){let Yt=q.data.subarray(vt*Rt/q.data.BYTES_PER_ELEMENT,(vt+1)*Rt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,vt,q.width,q.height,1,ct,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,ct,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,R,q.width,q.height,J.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,J.depth,ct,wt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,R,q.width,q.height,J.depth,0,ct,wt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,zt,R,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)q=et[nt],v.format!==kn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,ct,wt,q.data)}else if(v.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,R,J.width,J.height,J.depth),xt)if(v.layerUpdates.size>0){let nt=hl(J.width,J.height,v.format,v.type);for(let qt of v.layerUpdates){let Rt=J.data.subarray(qt*nt/J.data.BYTES_PER_ELEMENT,(qt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,J.width,J.height,1,ct,wt,Rt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,ct,wt,J.data);else if(v.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,zt,R,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)):e.texImage3D(i.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,ct,wt,J.data);else if(v.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,zt,R,J.width,J.height);else{let nt=J.width,qt=J.height;for(let Rt=0;Rt<zt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,R,nt,qt,0,ct,wt,null),nt>>=1,qt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),u.add(v),nt.onpaint=Yt=>{let Ne=Yt.changedElements;for(let Rn of u)Ne.includes(Rn.image)&&(Rn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(J)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Rt=Math.ceil(qt.width),vt=Math.ceil(qt.height);if(Rt===0||vt===0)return;(mt||L.__width!==Rt||L.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Rt,L.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Rt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&mt){let nt=Ht(et[0]);e.texStorage2D(i.TEXTURE_2D,zt,R,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)q=et[nt],st?xt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,wt,q):e.texImage2D(i.TEXTURE_2D,nt,R,ct,wt,q);v.generateMipmaps=!1}else if(st){if(mt){let nt=Ht(J);e.texStorage2D(i.TEXTURE_2D,zt,R,nt.width,nt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,J)}else e.texImage2D(i.TEXTURE_2D,0,R,ct,wt,J);E(v)&&v.mipmapsAutoUpdate===!0&&w(tt),ut.__version=at.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function bt(L,v,O){if(v.image.length!==6)return;let tt=re(L,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+O);let at=n.get(K);if(K.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let ut=ie.getPrimaries(ie.workingColorSpace),Z=v.colorSpace===mi?null:ie.getPrimaries(v.colorSpace),J=v.colorSpace===mi||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,wt=v.image[0]&&v.image[0].isDataTexture,R=[];for(let vt=0;vt<6;vt++)!ct&&!wt?R[vt]=M(v.image[vt],!0,s.maxCubemapSize):R[vt]=wt?v.image[vt].image:v.image[vt],R[vt]=Ft(v,R[vt]);let q=R[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),mt=y(v.internalFormat,et,st,v.normalized,v.colorSpace),xt=v.isVideoTexture!==!0,zt=at.__version===void 0||tt===!0,nt=K.dataReady,qt=b(v,q);Jt(i.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(mt=p(v.format===ei,v.type),zt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,q.width,q.height,0,et,st,null)}else if(ct){xt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,q.width,q.height);for(let vt=0;vt<6;vt++){Rt=R[vt].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){let Ne=Rt[Yt];v.format!==kn?et!==null?xt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ne.width,Ne.height,et,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,mt,Ne.width,Ne.height,0,Ne.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ne.width,Ne.height,et,st,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,mt,Ne.width,Ne.height,0,et,st,Ne.data)}}}else{if(Rt=v.mipmaps,xt&&zt){Rt.length>0&&qt++;let vt=Ht(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,R[vt].width,R[vt].height,et,st,R[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,R[vt].width,R[vt].height,0,et,st,R[vt].data);for(let Yt=0;Yt<Rt.length;Yt++){let Rn=Rt[Yt].image[vt].image;xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,Rn.width,Rn.height,et,st,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,mt,Rn.width,Rn.height,0,et,st,Rn.data)}}else{xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,st,R[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,et,st,R[vt]);for(let Yt=0;Yt<Rt.length;Yt++){let Ne=Rt[Yt];xt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,et,st,Ne.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,mt,et,st,Ne.image[vt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),at.__version=K.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function pt(L,v,O,tt,K,at){let ut=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=y(O.internalFormat,ut,Z,O.normalized,O.colorSpace),ct=n.get(v),wt=n.get(O);if(wt.__renderTarget=v,!ct.__hasExternalTextures){let R=Math.max(1,v.width>>at),q=Math.max(1,v.height>>at);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,at,J,R,q,v.depth,0,ut,Z,null):e.texImage2D(K,at,J,R,q,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,wt.__webglTexture,0,fe(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,wt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){let tt=v.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,at=p(v.stencilBuffer,K),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(v),at,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,L)}else{let tt=v.textures;for(let K=0;K<tt.length;K++){let at=tt[K],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=y(at.internalFormat,ut,Z,at.normalized,at.colorSpace);ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(v),J,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(L,v,O){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let at=tt?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),tt?_t(v.depthTexture,0):gt(v.depthTexture,0);let ut=K.__webglTexture,Z=fe(v),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=v.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yn)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else if(v.depthTexture.format===ei)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(L){let v=n.get(L),O=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=tt}if(L.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)Ct(v.__webglFramebuffer[tt],L,tt);else L.texture.mipmaps.length>0?Ct(v.__webglFramebuffer[0],L,0):Ct(v.__webglFramebuffer,L,0);else if(O){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),Xt(v.__webglDepthbuffer[tt],L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Xt(v.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(L,v,O){let tt=n.get(L);v!==void 0&&pt(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Kt(L)}function ae(L){let v=L.texture,O=n.get(L),tt=n.get(v);L.addEventListener("dispose",z),C(L);let K=L.textures,at=L.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,o.memory.textures++),at){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,J=K.length;Z<J;Z++){let ct=n.get(K[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ot(L)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),R=y(J.internalFormat,ct,wt,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),q=fe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,R,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(O.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(O.__webglFramebuffer[Z][J],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(O.__webglFramebuffer[Z],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=K.length;Z<J;Z++){let ct=K[Z],wt=n.get(ct),R=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(R=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,wt.__webglTexture),Jt(R,ct),pt(O.__webglFramebuffer,L,ct,i.COLOR_ATTACHMENT0+Z,R,0),E(ct)&&w(R)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),Jt(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)pt(O.__webglFramebuffer[J],L,v,i.COLOR_ATTACHMENT0,Z,J);else pt(O.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,Z,0);E(v)?w(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Kt(L)}function D(L){let v=L.textures;for(let O=0,tt=v.length;O<tt;O++){let K=v[O];if(E(K)&&K.mipmapsAutoUpdate===!0){let at=T(L),ut=n.get(K).__webglTexture;e.bindTexture(at,ut),w(at),e.unbindTexture()}}}let De=[];function Qt(L){if(L.samples>0){if(ot(L)===!1){let v=L.textures,O=L.width,tt=L.height,K=i.COLOR_BUFFER_BIT,at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(L),Z=v.length>1;if(Z)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(v[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,K,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+ct),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&De.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(v[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function fe(L){return Math.min(s.maxSamples,L.samples)}function ot(L){let v=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ae(L){let v=o.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function Ft(L,v){let O=L.colorSpace,tt=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==gs&&O!==mi&&(ie.getTransfer(O)===ce?(tt!==kn||K!==dn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",O)),v}function Ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=_t,this.rebindTextures=ee,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=G}function Y4(i,t){function e(n,s=mi){let r,o=ie.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===J1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$1)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Y1)return i.BYTE;if(n===Z1)return i.SHORT;if(n===Y0)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===K1)return i.ALPHA;if(n===Q1)return i.RGB;if(n===kn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===$s||n===Ks||n===Qs||n===js)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===Vo||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===tr||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===la)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===da||n===fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pa||n===ma||n===er||n===ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===i0?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J4=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:Z4,fragmentShader:J4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",_=new yl,g={},M=e.getContextAttributes(),E=null,w=null,T=[],y=[],p=new it,b=null,C=null,A=new on;A.viewport=new _e;let I=new on;I.viewport=new _e;let z=[A,I],N=new Po,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=T[Y];return gt===void 0&&(gt=new k0,T[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=T[Y];return gt===void 0&&(gt=new k0,T[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=T[Y];return gt===void 0&&(gt=new k0,T[Y]=gt),gt.getHandSpace()};function X(Y){let gt=y.indexOf(Y.inputSource);if(gt===-1)return;let Et=T[gt];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||o),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<T.length;Y++){let gt=y[Y];gt!==null&&(y[Y]=null,T[Y].disconnect(gt))}F=null,G=null,_.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,w=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?ei:Yn,Dt=M.stencil?i0:Bn);let Nt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new xn(d.textureWidth,d.textureHeight,{format:kn,type:dn,depthTexture:new fi(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new xn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let gt=0;gt<Y.removed.length;gt++){let Et=Y.removed[gt],Dt=y.indexOf(Et);Dt>=0&&(y[Dt]=null,T[Dt].disconnect(Et))}for(let gt=0;gt<Y.added.length;gt++){let Et=Y.added[gt],Dt=y.indexOf(Et);if(Dt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=y.length){y.push(Et),Dt=Nt;break}else if(y[Nt]===null){y[Nt]=Et,Dt=Nt;break}if(Dt===-1)break}let _t=T[Dt];_t&&_t.connect(Et)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,Et=Y.far;_.texture!==null&&(_.depthNear>0&&(gt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),N.near=I.near=A.near=gt,N.far=I.far=A.far=Et,(F!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,G=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Dt=Y.parent,_t=N.cameras;W(N,Dt);for(let Nt=0;Nt<_t.length;Nt++)W(_t[Nt],Dt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,N,Dt)};function j(Y,gt,Et){Et===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=O0*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let ht=null;function St(Y,gt){if(h=gt.getViewerPose(c||o),m=gt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Dt=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let Ut=0;Ut<Et.length;Ut++){let Jt=Et[Ut],re=null;if(f!==null)re=f.getViewport(Jt);else{let lt=u.getViewSubImage(d,Jt);re=lt.viewport,Ut===0&&(t.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(w))}let Q=z[Ut];Q===void 0&&(Q=new on,Q.layers.enable(Ut),Q.viewport=new _e,z[Ut]=Q),Q.matrix.fromArray(Jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(re.x,re.y,re.width,re.height),Ut===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Q)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ut=u.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(Ut,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<Et.length;Ut++){let Jt=Et[Ut].camera;if(Jt){let re=g[Jt];re||(re=new Rs,g[Jt]=re);let Q=u.getCameraImage(Jt);re.sourceTexture=Q}}}}for(let Et=0;Et<T.length;Et++){let Dt=y[Et],_t=T[Et];Dt!==null&&_t!==void 0&&_t.update(Dt,gt,c||o)}ht&&ht(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Vt=new Yh;Vt.setAnimationLoop(St),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},$4=new he,iu=new Gt;iu.set(-1,0,0,0,1,0,0,0,1);function K4(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,al(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,M,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),u(_,g)):g.isMeshPhongMaterial?(r(_,g),h(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),d(_,g),g.isMeshPhysicalMaterial&&f(_,g,w)):g.isMeshMatcapMaterial?(r(_,g),m(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),x(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,M,E):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===cn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===cn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let M=t.get(g),E=M.envMap,w=M.envMapRotation;E&&(_.envMap.value=E,_.envMapRotation.value.setFromMatrix4($4.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(iu),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,M,E){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*M,_.scale.value=E*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,M){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){let M=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q4(i,t,e,n){let s={},r={};function o(M,E){let w=E.program;n.uniformBlockBinding(M,w,s[M.id])}function a(M,E){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",_));let T=E.program;n.updateUBOMapping(M,T);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let E=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],w=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,p=w.length;y<p;y++){let b=w[y];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],y,C,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,w,T){if(d(M,E,w,T)===!0){let y=M.__offset,p=M.value;if(Array.isArray(p)){let b=0;for(let C=0;C<p.length;C++){let A=p[C],I=x(A,!0);u(A,M.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function u(M,E,w){typeof M=="number"||typeof M=="boolean"?E[w]=M:M.isMatrix3?(E[w]=M.elements[0],E[w+1]=M.elements[1],E[w+2]=M.elements[2],E[w+3]=0,E[w+4]=M.elements[3],E[w+5]=M.elements[4],E[w+6]=M.elements[5],E[w+7]=0,E[w+8]=M.elements[6],E[w+9]=M.elements[7],E[w+10]=M.elements[8],E[w+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-w),w):M.toArray(E,w)}function d(M,E,w,T){let y=M.value,p=E+"_"+w;if(Array.isArray(y)){T[p]===void 0&&(T[p]=[]);let b=T[p],C=!1;for(let A=0;A<y.length;A++)f(y[A],b,A)===!0&&(C=!0);return C}return f(y,T,p)}function f(M,E,w){if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:ArrayBuffer.isView(M)?E[w]=M.slice():E[w]=M.clone(),!0;{let T=E[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let E=M.uniforms,w=0,T=16;for(let p=0,b=E.length;p<b;p++){let C=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,I=C.length;A<I;A++){let z=C[A],N=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(E[p])||Array.isArray(z.value),G=w;for(let k=0,$=N.length;k<$;k++){let W=N[k],j=x(W,F),ht=w%T,St=ht%j.boundary,Vt=ht+St;w+=St,Vt!==0&&T-Vt<j.storage&&(w+=T-Vt),k===0&&(G=w),w+=j.storage}let X=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new X((w-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let y=w%T;return y>0&&(w+=T-y),M.__size=w,M.__cache={},this}function x(M,E){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(M){let E=M.target;E.removeEventListener("dispose",_),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var j4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function t5(){return ni===null&&(ni=new Es(j4,16,16,Ni,zn),ni.name="DFG_LUT",ni.minFilter=an,ni.magFilter=an,ni.wrapS=Wn,ni.wrapT=Wn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Sa=class{constructor(t={}){let{canvas:e=dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,_=new Set([ko,zo,Bo]),g=new Set([dn,Bn,Y0,i0,Uo,Fo]),M=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,p=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,z=null,N=null,F=null,G=null;this._outputColorSpace=Ce;let X=0,k=0,$=null,W=-1,j=null,ht=new _e,St=new _e,Vt=null,Y=new It(0),gt=0,Et=e.width,Dt=e.height,_t=1,Nt=null,ye=null,Ut=new _e(0,0,Et,Dt),Jt=new _e(0,0,Et,Dt),re=!1,Q=new Li,lt=new uo,rt=!1,bt=!1,pt=new he,Xt=new U,Ct=new _e,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ae(){return $===null?_t:1}let D=n;function De(S,P){return e.getContext(S,P)}let Qt,fe,ot,Ae,Ft,Ht,L,v,O,tt,K,at,ut,Z,J,ct,wt,R,q,et,st,mt,xt;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let P="webgl2";if(D=De(P,S),D===null)throw De(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(S){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot("WebGLRenderer: "+S.message),S}function zt(){Qt=new up(D),Qt.init(),st=new Y4(D,Qt),fe=new tp(D,Qt,t,st),ot=new X4(D,Qt),fe.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),N=D.createFramebuffer(),F=D.createFramebuffer(),G=D.createFramebuffer(),Ae=new pp(D),Ft=new I4,Ht=new q4(D,Qt,ot,Ft,fe,st,Ae),L=new hp(A),v=new dd(D),mt=new Q3(D,v),O=new dp(D,v,Ae,mt),tt=new gp(D,O,v,mt,Ae),R=new mp(D,fe,Ht),J=new ep(Ft),K=new C4(A,L,Qt,fe,mt,J),at=new K4(A,Ft),ut=new D4,Z=new z4(Qt),wt=new K3(A,L,ot,tt,m,l),ct=new W4(A,tt,fe),xt=new Q4(D,Ae,fe,ot),q=new j3(D,Qt,Ae),et=new fp(D,Qt,Ae),Ae.programs=K.programs,A.capabilities=fe,A.extensions=Qt,A.properties=Ft,A.renderLists=ut,A.shadowMap=ct,A.state=ot,A.info=Ae}x!==dn&&(C=new xp(x,e.width,e.height,a,s,r));let nt=new Ml(A,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S===void 0||S===_t||(_t=S,this.setSize(Et,Dt,!1))},this.getSize=function(S){return S.set(Et,Dt)},this.setSize=function(S,P,V=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Dt=P,e.width=Math.floor(S*_t),e.height=Math.floor(P*_t),V===!0&&(e.style.width=S+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(Et*_t,Dt*_t).floor()},this.setDrawingBufferSize=function(S,P,V){Et=S,Dt=P,_t=V,e.width=Math.floor(S*V),e.height=Math.floor(P*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(x===dn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ht)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,P,V,B){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,P,V,B),ot.viewport(ht.copy(Ut).multiplyScalar(ae()).round())},this.getScissor=function(S){return S.copy(Jt)},this.setScissor=function(S,P,V,B){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,P,V,B),ot.scissor(St.copy(Jt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){ot.setScissorTest(re=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,V=!0){let B=0;if(S){let H=!1;if($!==null){let dt=$.texture.format;H=_.has(dt)}if(H){let dt=$.texture.type,Lt=g.has(dt),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),Pt=ft.r,kt=ft.g,ne=ft.b;Lt?(M[0]=Pt,M[1]=kt,M[2]=ne,M[3]=Mt,D.clearBufferuiv(D.COLOR,0,M)):(E[0]=Pt,E[1]=kt,E[2]=ne,E[3]=Mt,D.clearBufferiv(D.COLOR,0,E))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),C!==null&&C.dispose(),wt.dispose(),ut.dispose(),Z.dispose(),Ht.dispose(),Ft.dispose(),L.dispose(),tt.dispose(),O.dispose(),mt.dispose(),xt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",zl),nt.removeEventListener("sessionend",kl),Wi.stop()};function qt(S){S.preventDefault(),il("WebGLRenderer: Context Lost."),I=!0}function Rt(){il("WebGLRenderer: Context Restored."),I=!1;let S=Ae.autoReset,P=ct.enabled,V=ct.autoUpdate,B=ct.needsUpdate,H=ct.type;zt(),Ae.autoReset=S,ct.enabled=P,ct.autoUpdate=V,ct.needsUpdate=B,ct.type=H}function vt(S){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){let P=S.target;P.removeEventListener("dispose",Yt),Ne(P)}function Ne(S){Rn(S),Ft.remove(S)}function Rn(S){let P=Ft.get(S).programs;P!==void 0&&(P.forEach(function(V){K.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,V,B,H,dt){P===null&&(P=Kt);let Lt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=Bu(S,P,V,B,H);ot.setMaterial(B,Lt);let Mt=V.index,Pt=1;if(B.wireframe===!0){if(Mt=O.getWireframeAttribute(V),Mt===void 0)return;Pt=2}let kt=V.drawRange,ne=V.attributes.position,At=kt.start*Pt,jt=(kt.start+kt.count)*Pt;dt!==null&&(At=Math.max(At,dt.start*Pt),jt=Math.min(jt,(dt.start+dt.count)*Pt)),Mt!==null?(At=Math.max(At,0),jt=Math.min(jt,Mt.count)):ne!=null&&(At=Math.max(At,0),jt=Math.min(jt,ne.count));let Re=jt-At;if(Re<0||Re===1/0)return;mt.setup(H,B,ft,V,Mt);let ge,pe=q;if(Mt!==null&&(ge=v.get(Mt),pe=et,pe.setIndex(ge)),H.isMesh)B.wireframe===!0?(ot.setLineWidth(B.wireframeLinewidth*ae()),pe.setMode(D.LINES)):pe.setMode(D.TRIANGLES);else if(H.isLine){let Je=B.linewidth;Je===void 0&&(Je=1),ot.setLineWidth(Je*ae()),H.isLineSegments?pe.setMode(D.LINES):H.isLineLoop?pe.setMode(D.LINE_LOOP):pe.setMode(D.LINE_STRIP)}else H.isPoints?pe.setMode(D.POINTS):H.isSprite&&pe.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Je=H._multiDrawStarts,Tt=H._multiDrawCounts,rn=H._multiDrawCount,le=Mt?v.get(Mt).bytesPerElement:1,Xi=Ft.get(B).currentProgram.getUniforms();for(let $e=0;$e<rn;$e++)Xi.setValue(D,"_gl_DrawID",$e),pe.render(Je[$e]/le,Tt[$e])}else if(H.isInstancedMesh)pe.renderInstances(At,Re,H.count);else if(V.isInstancedBufferGeometry){let Je=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,Je);pe.renderInstances(At,Re,Tt)}else pe.render(At,Re)};function Bl(S,P,V,B){z!==null&&S.isNodeMaterial&&z.setObject(B,S),rt===!0&&J.setState(S,V,!1),S.transparent===!0&&S.side===qe&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,is(S,P,B),S.side=Pi,S.needsUpdate=!0,is(S,P,B),S.side=qe):is(S,P,B)}this.compile=function(S,P,V=null){V===null&&(V=S),z!==null&&z.renderStart(S,P,V),y=Z.get(V),y.init(P),b.push(y),V.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),z!==null&&z.updateLights(y.state.lightsArray),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),rt===!0&&J.setGlobalState(this.clippingPlanes,P),z!==null&&ct.render(y.state.shadowsArray,V,P);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Lt=0;Lt<dt.length;Lt++){let ft=dt[Lt];Bl(ft,V,P,H),B.add(ft)}else Bl(dt,V,P,H),B.add(dt)}),y=b.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(S,P,V=null){let B=this.compile(S,P,V);return new Promise(H=>{function dt(){if(B.forEach(function(Lt){let Mt=Ft.get(Lt).currentProgram;(Mt===void 0||Mt.isReady())&&B.delete(Lt)}),B.size===0){H(S);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ya=null;function Fu(S){Ya&&Ya(S)}function zl(){Wi.stop()}function kl(){Wi.start()}let Wi=new Yh;Wi.setAnimationLoop(Fu),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(S){Ya=S,nt.setAnimationLoop(S),S===null?Wi.stop():Wi.start()},nt.addEventListener("sessionstart",zl),nt.addEventListener("sessionend",kl),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(S,P);let V=nt.enabled===!0&&nt.isPresenting===!0,B=C!==null&&($===null||V)&&C.begin(A,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,P,$),y=Z.get(S,b.length),y.init(P),y.state.textureUnits=Ht.getTextureUnits(),b.push(y),pt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?lt.setFromArrayCamera(P):Q.setFromProjectionMatrix(pt,wn,P.reversedDepth),bt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,bt),T=ut.get(S,p.length),T.init(),p.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&Za(Lt,P,-1/0,A.sortObjects)}Za(S,P,0,A.sortObjects),T.finish(),z!==null&&z.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(Nt,ye),ee=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ee&&wt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let H=y.state.shadowsArray;if(ct.render(H,S,P),rt===!0&&J.endShadows(),(B&&C.hasRenderPass())===!1){let Lt=T.opaque,ft=T.transmissive;if(y.setupLights(),P.isArrayCamera){let Mt=P.cameras;if(ft.length>0)for(let Pt=0,kt=Mt.length;Pt<kt;Pt++){let ne=Mt[Pt];Gl(Lt,ft,S,ne)}ee&&wt.render(S);for(let Pt=0,kt=Mt.length;Pt<kt;Pt++){let ne=Mt[Pt];Hl(T,S,ne,ne.viewport)}}else ft.length>0&&Gl(Lt,ft,S,P),ee&&wt.render(S),Hl(T,S,P)}$!==null&&k===0&&(Ht.updateMultisampleRenderTarget($),Ht.updateRenderTargetMipmap($)),B&&C.end(A),S.isScene===!0&&S.onAfterRender(A,S,P),mt.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(y=b[b.length-1],Ht.setTextureUnits(y.state.textureUnits),rt===!0&&J.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,z!==null&&z.renderEnd()};function Za(S,P,V,B){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let Lt=P.isArrayCamera?lt:Q;if(!S.frustumCulled||S.intersectsFrustum(Lt)){B&&Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let ft=tt.update(S),Mt=S.material;Mt.visible&&T.push(S,ft,Mt,V,Ct.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){let Lt=P.isArrayCamera?lt:Q;if(!S.frustumCulled||S.intersectsFrustum(Lt)){let ft=tt.update(S),Mt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ct.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ct.copy(ft.boundingSphere.center)),Ct.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Pt=ft.groups;for(let kt=0,ne=Pt.length;kt<ne;kt++){let At=Pt[kt],jt=Mt[At.materialIndex];jt&&jt.visible&&T.push(S,ft,jt,V,Ct.z,At,P)}}else Mt.visible&&T.push(S,ft,Mt,V,Ct.z,null,P)}}}let dt=S.children;for(let Lt=0,ft=dt.length;Lt<ft;Lt++)Za(dt[Lt],P,V,B)}function Hl(S,P,V,B){let{opaque:H,transmissive:dt,transparent:Lt}=S;y.setupLightsView(V),rt===!0&&J.setGlobalState(A.clippingPlanes,V),B&&ot.viewport(ht.copy(B)),H.length>0&&vr(H,P,V),dt.length>0&&vr(dt,P,V),Lt.length>0&&vr(Lt,P,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Gl(S,P,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[B.id]===void 0){let At=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[B.id]=new xn(1,1,{generateMipmaps:!0,type:At?zn:dn,minFilter:n0,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let dt=y.state.transmissionRenderTarget[B.id],Lt=B.viewport||ht;dt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Y),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ee&&wt.render(V);let kt=A.toneMapping;A.toneMapping=ti;let ne=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),y.setupLightsView(B),rt===!0&&J.setGlobalState(A.clippingPlanes,B),vr(S,V,B),Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let jt=0,Re=P.length;jt<Re;jt++){let ge=P[jt],{object:pe,geometry:Je,material:Tt,group:rn}=ge;if(Tt.side===qe&&pe.layers.test(B.layers)){let le=Tt.side;Tt.side=cn,Tt.needsUpdate=!0,Vl(pe,V,B,Je,Tt,rn),Tt.side=le,Tt.needsUpdate=!0,At=!0}}At===!0&&(Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,Mt,Pt),A.setClearColor(Y,gt),ne!==void 0&&(B.viewport=ne),A.toneMapping=kt}function vr(S,P,V){let B=P.isScene===!0?P.overrideMaterial:null;for(let H=0,dt=S.length;H<dt;H++){let Lt=S[H],{object:ft,geometry:Mt,group:Pt}=Lt,kt=Lt.material;kt.allowOverride===!0&&B!==null&&(kt=B),ft.layers.test(V.layers)&&Vl(ft,P,V,Mt,kt,Pt)}}function Vl(S,P,V,B,H,dt){z!==null&&H.isNodeMaterial&&z.setObject(S,H),S.onBeforeRender(A,P,V,B,H,dt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(A,P,V,B,S,dt),H.transparent===!0&&H.side===qe&&H.forceSinglePass===!1?(H.side=cn,H.needsUpdate=!0,A.renderBufferDirect(V,P,B,H,S,dt),H.side=Pi,H.needsUpdate=!0,A.renderBufferDirect(V,P,B,H,S,dt),H.side=qe):A.renderBufferDirect(V,P,B,H,S,dt),S.onAfterRender(A,P,V,B,H,dt)}function Wl(S){let P=0;for(let V of S)V.texture!==null&&P++;return P}function is(S,P,V){P.isScene!==!0&&(P=Kt);let B=Ft.get(S),H=y.state.lights,dt=y.state.shadowsArray,Lt=H.state.version,ft=K.getParameters(S,H.state,dt,P,V,y.state.lightProbeGridArray),Mt=K.getProgramCacheKey(ft),Pt=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=L.get(S.envMap||B.environment,kt),B.envMapRotation=B.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",Yt),Pt=new Map,B.programs=Pt,B.programVariants=new Map);let ne=Pt.get(Mt);if(ne!==void 0){if(B.currentProgram===ne&&B.lightsStateVersion===Lt)return ql(S,ft),ne}else ft.uniforms=K.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,V,ft),S.onBeforeCompile(ft,A),ne=K.acquireProgram(ft,Mt),Pt.set(Mt,ne),B.uniforms=ft.uniforms;let At=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=J.uniform),ql(S,ft),B.needsLights=ku(S),B.lightsStateVersion=Lt,B.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Wl(y.state.lightProbeGridArray),B.currentProgram=ne,B.uniformsList=null,ne}function Ou(S,P,V,B,H){let dt=Ft.get(S),Lt=dt.currentProgram.id+","+B+","+H,ft=dt.programVariants.get(Lt);return ft===void 0?(ft=is(S,P,V),dt.programVariants.set(Lt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=H),ft}function Xl(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=J0.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function ql(S,P){let V=Ft.get(S);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Bu(S,P,V,B,H){P.isScene!==!0&&(P=Kt),Ht.resetTextureUnits();let dt=P.fog,Lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ft=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ie.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pt=L.get(B.envMap||Lt,Mt),kt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ne=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,Re=!!V.morphAttributes.color,ge=ti;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ge=A.toneMapping);let pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Je=pe!==void 0?pe.length:0,Tt=Ft.get(B),rn=y.state.lights;if(rt===!0&&(bt===!0||S!==j)){let Me=S===j&&B.id===W;J.setState(B,S,Me)}let le=!1,Xi=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Pt||B.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==ne||Tt.morphTargets!==At||Tt.morphNormals!==jt||Tt.morphColors!==Re||Tt.morphTargetsCount!==Je||Tt.numLightProbeGrids!==Wl(y.state.lightProbeGridArray)?le=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==ge)&&(Xi=!0):(le=!0,Tt.__version=B.version);let $e=Tt.currentProgram;(le===!0||Xi===!0)&&($e=Xi===!0?Ou(B,P,H,ft,ge):is(B,P,H),z&&B.isNodeMaterial&&z.onUpdateProgram(B,$e,Tt));let yr=!1,vi=!1,qi=!1,oe=$e.getUniforms(),Xe=Tt.uniforms;if(ot.useProgram($e.program)&&(yr=!0,vi=!0,qi=!0),B.id!==W&&(W=B.id,vi=!0),yr||j!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),oe.setValue(D,"projectionMatrix",S.projectionMatrix),oe.setValue(D,"viewMatrix",S.matrixWorldInverse);let ke=oe.map.cameraPosition;ke!==void 0&&ke.setValue(D,Xt.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&oe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&oe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,vi=!0,qi=!0)}if(Tt.needsLights&&(rn.state.sunShadowMap.length>0&&oe.setValue(D,"sunShadowMap",rn.state.sunShadowMap,Ht),rn.state.directionalShadowMap.length>0&&oe.setValue(D,"directionalShadowMap",rn.state.directionalShadowMap,Ht),rn.state.spotShadowMap.length>0&&oe.setValue(D,"spotShadowMap",rn.state.spotShadowMap,Ht),rn.state.pointShadowMap.length>0&&oe.setValue(D,"pointShadowMap",rn.state.pointShadowMap,Ht)),H.isSkinnedMesh){oe.setOptional(D,H,"bindMatrix"),oe.setOptional(D,H,"bindMatrixInverse");let Me=H.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),oe.setValue(D,"boneTexture",Me.boneTexture,Ht))}H.isBatchedMesh&&(oe.setOptional(D,H,"batchingTexture"),oe.setValue(D,"batchingTexture",H._matricesTexture,Ht),oe.setOptional(D,H,"batchingIdTexture"),oe.setValue(D,"batchingIdTexture",H._indirectTexture,Ht),oe.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&oe.setValue(D,"batchingColorTexture",H._colorsTexture,Ht));let Cn=V.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&R.update(H,V,$e),(vi||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,oe.setValue(D,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Xe.envMapIntensity.value=P.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=t5()),vi){if(oe.setValue(D,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&zu(Xe,qi),dt&&B.fog===!0&&at.refreshFogUniforms(Xe,dt),at.refreshMaterialUniforms(Xe,B,_t,Dt,y.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Me=w,ke=0;for(let Hn of y.state.lightProbeGridArray)Hn.texture!==null&&(Me.textures[ke]=Hn.texture,Me.min[ke]=Hn.boundingBox.min,Me.max[ke]=Hn.boundingBox.max,Me.resolution[ke]=Hn.resolution,Me.intensity[ke]=Hn.intensity,ke++);for(let Hn in Me)Me[Hn].length=ke;Xe.probesSH.value=Me.textures,Xe.probesMin.value=Me.min,Xe.probesMax.value=Me.max,Xe.probesResolution.value=Me.resolution,Xe.probesIntensity.value=Me.intensity}J0.upload(D,Xl(Tt),Xe,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(J0.upload(D,Xl(Tt),Xe,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&oe.setValue(D,"center",H.center),oe.setValue(D,"modelViewMatrix",H.modelViewMatrix),oe.setValue(D,"normalMatrix",H.normalMatrix),oe.setValue(D,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Me=B.uniformsGroups;for(let ke=0,Hn=Me.length;ke<Hn;ke++){let Zl=Me[ke];xt.update(Zl,$e),xt.bind(Zl,$e)}}return $e}function zu(S,P){S.ambientLightColor.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function ku(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,P,V){let B=Ft.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ft.get(S.texture).__webglTexture=P,Ft.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let V=Ft.get(S);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,V=0){$=S,X=P,k=V;let B=null,H=!1,dt=!1;if(S){let ft=Ft.get(S);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(D.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(S.viewport),St.copy(S.scissor),Vt=S.scissorTest,ot.viewport(ht),ot.scissor(St),ot.setScissorTest(Vt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ht.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Ft.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Pt=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pt[P])?B=Pt[P][V]:B=Pt[P],H=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?B=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[V]:B=Pt,ht.copy(S.viewport),St.copy(S.scissor),Vt=S.scissorTest}else ht.copy(Ut).multiplyScalar(_t).round(),St.copy(Jt).multiplyScalar(_t).round(),Vt=re;if(V!==0&&(B=N),ot.bindFramebuffer(D.FRAMEBUFFER,B)&&ot.drawBuffers(S,B),ot.viewport(ht),ot.scissor(St),ot.setScissorTest(Vt),H){let ft=Ft.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,ft.__webglTexture,V)}else if(dt){let ft=P;for(let Mt=0;Mt<S.textures.length;Mt++){let Pt=Ft.get(S.textures[Mt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,V,ft)}}else if(S!==null&&V!==0){let ft=Ft.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,V)}W=-1};function Yl(S){let P=Ft.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=fe.textureFormatReadable(S.format),P.__typeReadable=fe.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,V,B,H,dt,Lt,ft=0){if(!(S&&S.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Mt=Mt[Lt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ot.getBoundFramebuffer(D.READ_FRAMEBUFFER);ot.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);try{let kt=S.textures[ft],ne=kt.format,At=kt.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft);let jt=Yl(kt);if(jt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-B&&V>=0&&V<=S.height-H&&D.readPixels(P,V,B,H,st.convert(ne),st.convert(At),dt)}finally{ot.bindFramebuffer(D.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,P,V,B,H,dt,Lt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Mt=Mt[Lt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(P>=0&&P<=S.width-B&&V>=0&&V<=S.height-H){let Pt=ot.getBoundFramebuffer(D.READ_FRAMEBUFFER);ot.bindFramebuffer(D.READ_FRAMEBUFFER,Mt);let kt=S.textures[ft],ne=kt.format,At=kt.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ft);let jt=Yl(kt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(P,V,B,H,st.convert(ne),st.convert(At),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(D.READ_FRAMEBUFFER,Pt);let ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ph(D,ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Re),D.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,V=0){let B=Math.pow(2,-V),H=Math.floor(S.image.width*B),dt=Math.floor(S.image.height*B),Lt=P!==null?P.x:0,ft=P!==null?P.y:0;Ht.setTexture2D(S,0),ot.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Lt,ft,H,dt),ot.unbindTexture()},this.copyTextureToTexture=function(S,P,V=null,B=null,H=0,dt=0){let Lt,ft,Mt,Pt,kt,ne,At,jt,Re,ge=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(V!==null)Lt=V.max.x-V.min.x,ft=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,kt=V.min.y,ne=V.isBox3?V.min.z:0;else{let oe=Math.pow(2,-H);Lt=Math.floor(S.width*oe),ft=Math.floor(S.height*oe),S.isDataArrayTexture?Mt=ge.depth:S.isData3DTexture?Mt=Math.floor(ge.depth*oe):Mt=1,Pt=0,kt=0,ne=0}B!==null?(At=B.x,jt=B.y,Re=B.z):(At=0,jt=0,Re=0);let pe=st.convert(P.format),Je=st.convert(P.type),Tt;P.isData3DTexture?(Ht.setTexture3D(P,0),Tt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ht.setTexture2DArray(P,0),Tt=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(P,0),Tt=D.TEXTURE_2D),ot.activeTexture(D.TEXTURE0),ot.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ot.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ot.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let rn=ot.getParameter(D.UNPACK_ROW_LENGTH),le=ot.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=ot.getParameter(D.UNPACK_SKIP_PIXELS),$e=ot.getParameter(D.UNPACK_SKIP_ROWS),yr=ot.getParameter(D.UNPACK_SKIP_IMAGES);ot.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),ot.pixelStorei(D.UNPACK_SKIP_ROWS,kt),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,ne);let vi=S.isDataArrayTexture||S.isData3DTexture,qi=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let oe=Ft.get(S),Xe=Ft.get(P),Cn=Ft.get(oe.__renderTarget),Me=Ft.get(Xe.__renderTarget);ot.bindFramebuffer(D.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ke=0;ke<Mt;ke++)vi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,H,ne+ke),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.get(P).__webglTexture,dt,Re+ke)),D.blitFramebuffer(Pt,kt,Pt+Lt,kt+ft,At,jt,At+Lt,jt+ft,D.DEPTH_BUFFER_BIT,D.NEAREST);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Ft.has(S)){let oe=Ft.get(S),Xe=Ft.get(P);ot.bindFramebuffer(D.READ_FRAMEBUFFER,F),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Cn=0;Cn<Mt;Cn++)vi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.__webglTexture,H,ne+Cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oe.__webglTexture,H),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.__webglTexture,dt,Re+Cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xe.__webglTexture,dt),H!==0?D.blitFramebuffer(Pt,kt,Pt+Lt,kt+ft,At,jt,At+Lt,jt+ft,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(Tt,dt,At,jt,Re+Cn,Pt,kt,Lt,ft):D.copyTexSubImage2D(Tt,dt,At,jt,Pt,kt,Lt,ft);ot.bindFramebuffer(D.READ_FRAMEBUFFER,null),ot.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Tt,dt,At,jt,Re,Lt,ft,Mt,pe,Je,ge.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,dt,At,jt,Re,ge.width,ge.height,Mt,pe,ge.data):D.texSubImage3D(Tt,dt,At,jt,Re,Lt,ft,Mt,pe,Je,ge):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,At,jt,Lt,ft,pe,Je,ge.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,At,jt,ge.width,ge.height,pe,ge.data):D.texSubImage2D(D.TEXTURE_2D,dt,At,jt,Lt,ft,pe,Je,ge);ot.pixelStorei(D.UNPACK_ROW_LENGTH,rn),ot.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),ot.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),ot.pixelStorei(D.UNPACK_SKIP_ROWS,$e),ot.pixelStorei(D.UNPACK_SKIP_IMAGES,yr),dt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Tt),ot.unbindTexture()},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){X=0,k=0,$=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var su="1.3.32";function cu(i,t,e){return Math.max(i,Math.min(t,e))}function e5(i,t,e){return(1-e)*i+e*t}function n5(i,t,e,n){return e5(i,t,1-Math.exp(-e*n))}function ru(i,t){return(i%t+t)%t}var i5=.05,s5=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=cu(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=n5(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<i5&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function r5(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var o5=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=r5(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},hu=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},ou=40,a5=.875,l5=new Set(["button","checkbox","image","reset","submit"]);function c5(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&l5.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function h5({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*a5;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:ou};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:ou,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var u5=100/6,Oi={passive:!1};function au(i,t){return i===1?u5:i===2?t:1}var d5=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new hu;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Oi),this.element.addEventListener("touchstart",this.onTouchStart,Oi),this.element.addEventListener("touchmove",this.onTouchMove,Oi),this.element.addEventListener("touchend",this.onTouchEnd,Oi)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Oi),this.element.removeEventListener("touchstart",this.onTouchStart,Oi),this.element.removeEventListener("touchmove",this.onTouchMove,Oi),this.element.removeEventListener("touchend",this.onTouchEnd,Oi)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=au(t,this.window.width),r=au(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},lu=i=>Math.min(1,1.001-2**(-10*i)),lr=new WeakMap,uu=class du{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new s5;emitter=new hu;dimensions;virtualScroll;static get(t){return lr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:x=1,autoResize:_=!0,prevent:g,virtualScroll:M,overscroll:E=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:y=!1,allowNestedScroll:p=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:C=b,stopInertiaOnNavigate:A=!1,respectReducedMotion:I=!0,smoothKeyboard:z=!1}={}){window.lenisVersion=su,window.lenis||(window.lenis={}),window.lenis.version=su,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=lu:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:m,wheelMultiplier:x,autoResize:_,prevent:g,virtualScroll:M,overscroll:E,autoRaf:w,anchors:T,autoToggle:y,allowNestedScroll:p,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:I,smoothKeyboard:z},this.dimensions=new o5(t,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new d5(n,{touchMultiplier:m,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),lr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),lr.get(this.rootElement)===this&&lr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(c5(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=h5(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ru(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),m=this.options.prevent,x=y=>typeof m=="function"&&m?.(y)||y.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||o&&y.hasAttribute?.("data-lenis-prevent-touch")||a&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),_=f.find(y=>y instanceof HTMLElement&&(x(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:s})));if(_){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(_)).some(y=>y instanceof HTMLElement&&x(y))&&this.isNestedAdoptable(_)&&this.adoptNestedScroller(_,t);return}if(h)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,M=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!M){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let E=s;this.options.gestureOrientation==="both"?E=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(E=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:s)>0||this.animatedScroll===this.limit&&(this._adopter?E:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let w=o&&this.options.syncTouch,T=o&&r.type==="touchend";T&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...w?{lerp:T?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,m=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let x=null;if(typeof f=="string"?(x=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),x||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(x=f),x){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?T.left:T.top}let _=x.getBoundingClientRect(),g=getComputedStyle(x),M=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),E=getComputedStyle(this.rootElement),w=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);f=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(w)?0:w)}}if(typeof f=="number"){if(f+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=f-this.animatedScroll;x>this.limit/2?f-=this.limit:x<-this.limit/2&&(f+=this.limit)}}else f=cu(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=lu:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),_||this.emit(),_&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(lr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new du({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,d,f,m,x;if(s-(r.time??0)>2e3){r.time=Date.now();let p=window.getComputedStyle(t);if(r.computedStyle=p,o=["auto","overlay","scroll"].includes(p.overflowX),a=["auto","overlay","scroll"].includes(p.overflowY),h=["auto"].includes(p.overscrollBehaviorX),u=["auto"].includes(p.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,f=t.scrollHeight,m=t.clientWidth,x=t.clientHeight,l=d>m,c=f>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=m,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,m=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let _=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,M,E,w,T,y;if(_==="horizontal")g=Math.round(t.scrollLeft),M=d-m,E=e,w=o,T=l,y=h;else if(_==="vertical")g=Math.round(t.scrollTop),M=f-x,E=n,w=a,T=c,y=u;else return!1;return!y&&(g>=M||g<=0)?!0:(E>0?g<M:g>0)&&w&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?ru(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Pe={wingRed:[{o:[[1.1686,-1.5644],[1.1659,-1.5686],[1.1645,-1.5943],[1.1603,-1.6219],[1.1451,-1.6667],[1.1454,-1.6727],[1.1493,-1.6767],[1.1525,-1.6745],[1.1594,-1.6539],[1.1773,-1.6246],[1.1819,-1.612],[1.1824,-1.5984],[1.1799,-1.5848],[1.1743,-1.5702]],h:[]},{o:[[.3335,-1.289],[.3019,-1.3225],[.2996,-1.3294],[.3018,-1.3349],[.3176,-1.3552],[.3531,-1.4165],[.3818,-1.4511],[.4092,-1.4735],[.4309,-1.486],[.4541,-1.4953],[.4693,-1.4996],[.48,-1.499],[.4807,-1.4971],[.478,-1.4935],[.4577,-1.479],[.4398,-1.4633],[.4218,-1.4418],[.4098,-1.4198],[.3791,-1.3491],[.3627,-1.3167],[.3457,-1.2922],[.3388,-1.288]],h:[]},{o:[[.6199,-1.0632],[.6192,-1.0679],[.622,-1.0783],[.6843,-1.2555],[.7174,-1.3446],[.7493,-1.4165],[.7551,-1.42],[.7626,-1.4149],[.7765,-1.389],[.7933,-1.3519],[.8057,-1.3354],[.8132,-1.33],[.8215,-1.3273],[.8301,-1.3283],[.84,-1.3333],[.8495,-1.3432],[.8769,-1.3832],[.9058,-1.417],[.9204,-1.4428],[.9506,-1.5085],[.9677,-1.5406],[1.0005,-1.593],[1.0354,-1.6422],[1.063,-1.6746],[1.081,-1.6893],[1.0894,-1.6924],[1.0985,-1.6928],[1.1072,-1.6904],[1.1168,-1.6842],[1.1232,-1.6778],[1.1256,-1.6722],[1.1245,-1.664],[1.1199,-1.6565],[1.1131,-1.6513],[1.0868,-1.6444],[1.0642,-1.6283],[1.0413,-1.599],[1.0207,-1.5635],[1.0061,-1.5304],[.994,-1.4938],[.994,-1.4774],[1.0024,-1.4569],[1.0003,-1.4465],[.8533,-1.1723],[.7649,-1.0016],[.7604,-.9988],[.7591,-1.0019],[.7657,-1.0394],[.7693,-1.0722],[.7704,-1.096],[.768,-1.1219],[.7655,-1.1331],[.7598,-1.1454],[.7523,-1.1544],[.7428,-1.161],[.7295,-1.1639],[.7158,-1.1621],[.7035,-1.1564],[.6883,-1.1459],[.6619,-1.1183],[.6255,-1.0676]],h:[]},{o:[[.4222,-.9218],[.4177,-.9271],[.4175,-.9356],[.4282,-.98],[.4345,-.9891],[.462,-1.0146],[.4953,-1.0595],[.5024,-1.0761],[.5127,-1.1232],[.5319,-1.1543],[.5366,-1.1891],[.5371,-1.2221],[.5457,-1.2602],[.5472,-1.2739],[.5469,-1.3157],[.543,-1.3525],[.5502,-1.3736],[.5538,-1.3779],[.5577,-1.3785],[.5613,-1.3706],[.5635,-1.3351],[.5596,-1.3003],[.5597,-1.2787],[.5688,-1.2286],[.5708,-1.2053],[.566,-1.1855],[.5463,-1.1447],[.5415,-1.1296],[.5397,-1.1084],[.5407,-1.06],[.5378,-1.0417],[.5345,-1.0333],[.5279,-1.0238],[.5018,-.9993],[.49,-.9847],[.4813,-.9687],[.4723,-.9431],[.4678,-.9355],[.4608,-.9302],[.446,-.9248],[.4305,-.9213]],h:[]},{o:[[.4129,-.6178],[.4008,-.6236],[.3928,-.6346],[.3887,-.6525],[.3901,-.6736],[.3972,-.6953],[.4055,-.7088],[.4165,-.7167],[.4296,-.7183],[.4417,-.7125],[.4495,-.7015],[.4529,-.6835],[.452,-.6576],[.4459,-.6405],[.4358,-.6253],[.4264,-.6192]],h:[]},{o:[[.4503,-.548],[.4486,-.552],[.4502,-.56],[.4827,-.6591],[.4872,-.6681],[.4908,-.6686],[.4963,-.6487],[.5041,-.6375],[.5154,-.6302],[.5262,-.6282],[.5388,-.632],[.5516,-.6419],[.5602,-.6527],[.5674,-.6693],[.5715,-.6896],[.571,-.7056],[.5672,-.7187],[.5582,-.7289],[.5461,-.7348],[.5351,-.7351],[.5227,-.73],[.5067,-.7155],[.5047,-.7151],[.5035,-.7181],[.511,-.7455],[.5856,-.9692],[.5918,-.9788],[.608,-.9965],[.6488,-1.0336],[.664,-1.0443],[.6742,-1.0491],[.683,-1.0511],[.6915,-1.0498],[.6983,-1.0448],[.7029,-1.0373],[.7128,-1.0023],[.7175,-.9626],[.7187,-.9339],[.7174,-.9201],[.7137,-.9094],[.5284,-.5897],[.5169,-.5792],[.4901,-.5672],[.4586,-.549]],h:[]},{o:[[.5854,-.4108],[.5816,-.4193],[.5766,-.5221],[.5773,-.5309],[.5809,-.539],[.5885,-.5477],[.655,-.6055],[.7176,-.6653],[.7745,-.7224],[.8437,-.7966],[.9083,-.875],[.9655,-.9565],[1,-1.0181],[1.0233,-1.0693],[1.0282,-1.0744],[1.0321,-1.0735],[1.0364,-1.0622],[1.0361,-1.0409],[1.0306,-1.0139],[1.0132,-.9526],[1.0105,-.9317],[1.0122,-.9155],[1.0185,-.901],[1.0275,-.8907],[1.0427,-.8805],[1.0809,-.8611],[1.0853,-.8566],[1.0871,-.8508],[1.0854,-.8424],[1.0775,-.8262],[1.0498,-.7789],[1.0221,-.7392],[.9896,-.6994],[.9535,-.6605],[.913,-.6226],[.8365,-.559],[.8045,-.5359],[.7335,-.4893],[.7284,-.4872],[.7259,-.4881],[.7528,-.5248],[.7572,-.5352],[.7592,-.5465],[.7584,-.5581],[.7547,-.5688],[.7474,-.5804],[.7375,-.5906],[.7298,-.5956],[.7189,-.5988],[.7022,-.5997],[.6882,-.5981],[.6728,-.594],[.6604,-.5885],[.6316,-.5694],[.6128,-.551],[.5987,-.53],[.5931,-.508],[.5959,-.4877],[.606,-.4699],[.6202,-.4586],[.6354,-.4539],[.665,-.4547],[.6686,-.4527],[.6606,-.4463],[.5925,-.4109]],h:[]},{o:[[.1121,-.3532],[.1181,-.3963],[.1717,-.5624],[.1856,-.6178],[.1943,-.6803],[.2051,-.803],[.2274,-.9649],[.2408,-1.0499],[.2613,-1.1588],[.2792,-1.2199],[.2893,-1.2426],[.2975,-1.2535],[.3082,-1.2623],[.3184,-1.267],[.3292,-1.2676],[.3406,-1.2611],[.3512,-1.2463],[.3623,-1.2191],[.3663,-1.2001],[.3624,-1.1949],[.3454,-1.192],[.337,-1.1886],[.3179,-1.172],[.3007,-1.1449],[.2834,-1.1008],[.268,-1.0362],[.2578,-.9499],[.2378,-.8237],[.2218,-.7398],[.2049,-.6636],[.1771,-.5529],[.1566,-.4806],[.1224,-.3774]],h:[]},{o:[[.9552,-.2084],[.9579,-.2171],[.984,-.2601],[.9958,-.287],[1.0012,-.3092],[.9994,-.3252],[.9908,-.3384],[.9833,-.3437],[.9749,-.3469],[.9462,-.3474],[.9132,-.3408],[.9092,-.3418],[.9096,-.345],[.9614,-.3866],[1.0111,-.432],[1.0723,-.4947],[1.1344,-.5666],[1.139,-.5706],[1.1428,-.5712],[1.1443,-.5675],[1.1427,-.5595],[1.1274,-.5194],[1.105,-.4724],[1.0779,-.4249],[1.0659,-.398],[1.0444,-.3213],[1.0293,-.2835],[1.0207,-.2699],[.9961,-.2434],[.9649,-.2134],[.9583,-.2086]],h:[]},{o:[[.2086,-.185],[.2076,-.1871],[.209,-.192],[.2171,-.2031],[.2778,-.2685],[.3781,-.3837],[.4647,-.4874],[.5202,-.5597],[.5271,-.5646],[.5328,-.5647],[.5511,-.5513],[.5603,-.5386],[.5605,-.5325],[.5579,-.5266],[.4697,-.4138],[.4298,-.3666],[.3736,-.3092],[.2749,-.2165],[.2494,-.2011],[.2166,-.1861]],h:[]},{o:[[.1571,-.1341],[.1593,-.1398],[.1657,-.1459],[.1987,-.1667],[.3111,-.22],[.443,-.2913],[.4699,-.3027],[.4755,-.3038],[.4786,-.3022],[.4779,-.2979],[.4088,-.2122],[.3934,-.1978],[.313,-.1734],[.1638,-.1328],[.1588,-.1326]],h:[]},{o:[[.0785,-.1258],[.0756,-.1275],[.0733,-.1325],[.077,-.147],[.2541,-.5358],[.2739,-.5838],[.2825,-.6194],[.2902,-.7214],[.296,-.7556],[.3081,-.7971],[.3633,-.9528],[.3765,-1.0011],[.3828,-1.0327],[.3871,-1.0652],[.3893,-1.1034],[.3889,-1.1399],[.3844,-1.1769],[.3855,-1.1855],[.404,-1.2089],[.4192,-1.2393],[.4292,-1.2645],[.4576,-1.3555],[.473,-1.3882],[.492,-1.412],[.5118,-1.4286],[.5363,-1.4404],[.5498,-1.4431],[.5583,-1.4428],[.5633,-1.4384],[.5627,-1.4305],[.5119,-1.305],[.4834,-1.2238],[.452,-1.1243],[.4238,-1.0162],[.4077,-.9373],[.3846,-.8099],[.3256,-.4382],[.3203,-.4281],[.2618,-.3521],[.2248,-.2965],[.194,-.2555],[.0919,-.1339],[.0837,-.1266]],h:[]},{o:[[.2492,.0151],[.2426,.0167],[.2315,.0149],[.1852,.0028],[.167,-.0056],[.1589,-.0159],[.1224,-.0815],[.1193,-.089],[.1199,-.0931],[.1259,-.0942],[.1362,-.0906],[.1502,-.0831],[.1634,-.0735],[.2068,-.0283],[.2472,.0086],[.2498,.0129]],h:[]},{o:[[.1293,-.1068],[.1305,-.1104],[.1354,-.113],[.2002,-.1332],[.3148,-.1636],[.3781,-.1822],[.4225,-.1929],[.4662,-.1997],[.5222,-.2003],[.5649,-.2035],[.6065,-.2095],[.6469,-.2183],[.6906,-.2308],[.7478,-.252],[.8414,-.2973],[.8478,-.2974],[.856,-.2942],[.8753,-.2769],[.8877,-.2576],[.894,-.2358],[.8943,-.2244],[.8896,-.2044],[.8735,-.1646],[.8515,-.1274],[.8433,-.1194],[.8264,-.1075],[.7972,-.0894],[.743,-.0606],[.6687,-.0275],[.5918,-5e-4],[.5568,.0096],[.4942,.0237],[.4365,.032],[.3979,.0333],[.2971,.0227],[.2813,.0196],[.2655,.0105],[.2329,-.0171],[.1677,-.0831],[.1545,-.0926],[.1325,-.1032]],h:[[[.2908,-.0327],[.2972,-.0234],[.3061,-.0163],[.3187,-.0113],[.3327,-.0095],[.3741,-.0099],[.423,-.0159],[.4366,-.0187],[.4645,-.0282],[.494,-.0455],[.5037,-.0556],[.5111,-.0673],[.5157,-.0801],[.5175,-.094],[.5165,-.1106],[.512,-.1259],[.5049,-.1376],[.4945,-.1471],[.4862,-.1506],[.4657,-.1543],[.3931,-.153],[.3628,-.1494],[.3433,-.1434],[.3271,-.135],[.3161,-.1264],[.3022,-.1103],[.2941,-.0965],[.2897,-.0836],[.287,-.0627],[.2874,-.046]]]},{o:[[.4963,.0362],[.5034,.0315],[.5593,.0192],[.6095,.0045],[.6922,-.0264],[.7417,-.0488],[.7821,-.0695],[.8492,-.1076],[.8378,-.098],[.8068,-.0783],[.7437,-.0415],[.6909,-.0152],[.6453,.0047],[.5799,.0301],[.5537,.0377],[.5153,.0394],[.5014,.0383]],h:[]},{o:[[.6392,.0474],[.6423,.0448],[.7411,.0372],[.8285,.0358],[.8503,.0379],[.8524,.0406],[.8481,.0448],[.8262,.0501],[.8159,.0548],[.8072,.0624],[.8023,.07],[.8006,.0804],[.8042,.0879],[.813,.0942],[.8261,.0969],[.8511,.0935],[.866,.0883],[.8737,.0834],[.8798,.0766],[.8825,.0705],[.885,.0438],[.8873,.0411],[.8928,.0395],[.9615,.0437],[1.0008,.0492],[1.0163,.053],[1.0406,.0643],[1.0446,.0696],[1.0427,.0731],[1.0352,.0758],[.8668,.1064],[.7947,.1154],[.6852,.1223],[.676,.121],[.6656,.1166],[.6484,.1051],[.6408,.0969],[.6393,.0888],[.6454,.0653]],h:[]},{o:[[.1309,.1553],[.1298,.1524],[.1313,.147],[.1437,.1337],[.1512,.1304],[.1578,.1328],[.1588,.1393],[.1522,.1473],[.1389,.1559],[.1335,.1568]],h:[]},{o:[[.1847,.2022],[.186,.1948],[.2048,.166],[.2044,.1718],[.1946,.1946],[.1894,.2012]],h:[]},{o:[[.1803,.2663],[.1797,.2636],[.1822,.2593],[.209,.243],[.2235,.2313],[.2512,.1922],[.2557,.1893],[.2597,.1904],[.2609,.1967],[.2574,.2045],[.2292,.244],[.2145,.2553],[.1965,.2651],[.1863,.2685]],h:[]},{o:[[.4794,.2958],[.4709,.305],[.4655,.3057],[.4597,.3034],[.3948,.2595],[.2784,.1862],[.1314,.104],[.1113,.0954],[.1046,.098],[.102,.1075],[.1064,.1274],[.1165,.1569],[.1159,.1622],[.1126,.1615],[.1081,.1551],[.0967,.1281],[.0735,.0643],[.0641,.0341],[.0654,.0247],[.0701,.0214],[.0815,.02],[.1737,.0216],[.2582,.0284],[.4101,.045],[.4508,.0473],[.4587,.05],[.4629,.0588],[.462,.0909],[.4657,.1038],[.4756,.1125],[.5041,.12],[.5087,.1238],[.51,.127],[.5085,.1323],[.5005,.1429],[.4985,.149],[.5029,.1678],[.5015,.1755],[.4973,.1802],[.4824,.1901],[.4777,.1968],[.4779,.2025],[.4839,.2163],[.4826,.2245],[.4763,.234],[.4614,.2492],[.4571,.2566],[.4569,.2603],[.4597,.2652],[.4772,.2741],[.4829,.2801],[.4834,.288]],h:[]},{o:[[.7999,.4041],[.8054,.399],[.8318,.3865],[.9026,.3446],[.9233,.3248],[.935,.3051],[.939,.2946],[.94,.2861],[.9368,.2784],[.9319,.2744],[.9115,.2709],[.8613,.2706],[.89,.2635],[1.03,.2467],[1.1779,.2315],[1.1896,.2312],[1.1957,.2328],[1.2015,.2387],[1.2063,.2489],[1.2168,.2861],[1.2199,.3092],[1.2177,.325],[1.2142,.3301],[1.2088,.3333],[1.0378,.3695],[.9222,.392],[.8106,.406],[.8026,.4059]],h:[[[1.1055,.3294],[1.1155,.3348],[1.1291,.3352],[1.1413,.3295],[1.1533,.3189],[1.1644,.3016],[1.1711,.2824],[1.1707,.2691],[1.1636,.2585],[1.1534,.2543],[1.14,.2557],[1.1115,.2696],[1.1012,.2785],[1.0956,.2908],[1.0949,.3098],[1.098,.3208]]]},{o:[[.5371,.3562],[.537,.3532],[.5404,.3494],[.5632,.3408],[.661,.3112],[.6985,.3013],[.7084,.3004],[.7103,.3015],[.7095,.3048],[.6997,.313],[.6629,.3305],[.6384,.348],[.6249,.3643],[.6219,.3727],[.622,.3814],[.6256,.3896],[.6314,.3965],[.6473,.4049],[.6635,.4072],[.7209,.4077],[.7313,.4109],[.7267,.4129],[.6299,.4198],[.6186,.4188],[.6028,.41],[.5454,.3654]],h:[]},{o:[[.4133,.4778],[.4106,.4763],[.409,.4717],[.4111,.4671],[.4155,.4656],[.4196,.4679],[.4207,.4727],[.418,.4769]],h:[]},{o:[[.4737,.4937],[.4628,.4921],[.4586,.487],[.4628,.471],[.4638,.4551],[.4665,.4499],[.4693,.4482],[.4743,.4494],[.4815,.4574],[.487,.4674],[.49,.4781],[.4893,.4842],[.4859,.4893],[.4804,.4925]],h:[]},{o:[[.7973,.4683],[.8005,.4588],[.8133,.45],[.8396,.4425],[.8654,.4279],[.8925,.4225],[.904,.4234],[.9127,.4262],[.9421,.444],[.9739,.4474],[.9803,.4524],[.982,.4583],[.9802,.4667],[.9727,.4783],[.9642,.4864],[.9404,.4999],[.919,.5072],[.8892,.5121],[.8587,.5094],[.8265,.4982],[.8057,.4836],[.7999,.4764]],h:[]},{o:[[.3975,.5232],[.3921,.5228],[.3857,.5171],[.3638,.4923],[.362,.4861],[.3712,.4893],[.3893,.5042],[.3974,.5152]],h:[]},{o:[[.7389,.6148],[.7283,.6227],[.7174,.6233],[.6901,.6128],[.6684,.6003],[.6486,.5836],[.6388,.571],[.6363,.5581],[.6412,.5458],[.6493,.538],[.6575,.5359],[.6744,.5403],[.6962,.5403],[.7143,.5495],[.7275,.5626],[.7397,.5845],[.7431,.6022]],h:[]},{o:[[.469,.5864],[.4696,.58],[.4725,.574],[.4902,.5525],[.504,.5453],[.5202,.5434],[.5403,.5479],[.5601,.5594],[.5779,.5779],[.5816,.586],[.5823,.5924],[.5791,.5998],[.572,.6037],[.5401,.6006],[.5236,.6021],[.5145,.6084],[.5053,.6229],[.5005,.6247],[.4912,.6204],[.4812,.6105],[.4723,.597]],h:[]},{o:[[.7552,.5536],[.7567,.5492],[.7636,.5467],[.9329,.5376],[1.0453,.5257],[1.1263,.5087],[1.2328,.4821],[1.248,.4799],[1.2531,.4819],[1.2564,.489],[1.2645,.5998],[1.2614,.6073],[1.2523,.6118],[1.1728,.6265],[1.0787,.6413],[.9596,.6492],[.8209,.6494],[.8127,.647],[.8066,.641],[.7827,.5972],[.7585,.5609]],h:[[[1.0967,.6192],[1.1125,.6223],[1.1337,.6201],[1.1477,.6129],[1.159,.5986],[1.1675,.5776],[1.1673,.5617],[1.1593,.5453],[1.1454,.5329],[1.1305,.5274],[1.1168,.5271],[1.1015,.5316],[1.0918,.5407],[1.0894,.5508],[1.096,.5695],[1.0967,.5759],[1.0884,.5966],[1.0871,.6054],[1.09,.6135]],[[.8777,.6294],[.8869,.6283],[.8953,.6248],[.9104,.6105],[.9161,.5982],[.9181,.5751],[.9139,.5629],[.9038,.5537],[.887,.5469],[.8711,.5451],[.8562,.5499],[.8369,.5623],[.8265,.5745],[.8238,.5848],[.8253,.591],[.8299,.5988],[.8488,.6169],[.8643,.6267]]]},{o:[[1.1711,.718],[1.1652,.7201],[1.1565,.7193],[1.1486,.7155],[1.1443,.7108],[1.1348,.6789],[1.1359,.6733],[1.14,.669],[1.1457,.6673],[1.1539,.6693],[1.1653,.6769],[1.173,.6856],[1.1767,.6939],[1.1779,.7051],[1.1754,.7135]],h:[]},{o:[[1.3357,.8183],[1.3316,.8334],[1.3235,.8399],[1.3104,.8436],[1.2322,.8554],[1.1605,.8595],[1.0952,.8581],[1.0599,.8546],[.9962,.8432],[.9006,.8144],[.8376,.7895],[.7831,.7634],[.7801,.7578],[.7826,.7533],[.8064,.7308],[.8118,.7272],[.8178,.726],[.9127,.7429],[.9815,.752],[.9846,.7544],[.984,.7564],[.9633,.7661],[.9503,.7795],[.9454,.7919],[.9469,.8027],[.952,.81],[.9591,.8158],[.9869,.8312],[1.0098,.841],[1.0257,.8431],[1.0481,.8385],[1.0661,.8288],[1.0794,.8158],[1.0859,.7992],[1.0838,.7863],[1.076,.7757],[1.0643,.7691],[1.0379,.7625],[1.0322,.7585],[1.032,.7567],[1.034,.7554],[1.1194,.7543],[1.1745,.7517],[1.2852,.7416],[1.3044,.7414],[1.3109,.7431],[1.3161,.7468],[1.3288,.7681],[1.3357,.7921]],h:[[[1.1712,.8389],[1.1799,.8438],[1.2008,.8427],[1.2183,.8377],[1.2342,.8288],[1.2439,.8188],[1.2492,.8064],[1.2493,.7954],[1.2438,.7832],[1.2334,.775],[1.2177,.772],[1.2042,.7745],[1.1903,.7822],[1.1822,.7905],[1.1772,.8006],[1.1691,.8289]]]},{o:[[1.0546,.9154],[1.0545,.9099],[1.0676,.892],[1.0722,.8893],[1.0768,.8905],[1.0797,.8971],[1.0771,.9046],[1.0628,.9147]],h:[]},{o:[[1.4146,1.0213],[1.4106,1.0261],[1.4049,1.0294],[1.3723,1.039],[1.3343,1.0476],[1.2546,1.0617],[1.2022,1.0647],[1.1736,1.063],[1.1412,1.0585],[1.112,1.0523],[1.0684,1.0394],[1.0281,1.0245],[.9887,1.0075],[.8936,.9597],[.8031,.9068],[.7043,.8443],[.5367,.7295],[.4725,.6778],[.4129,.6227],[.3371,.5392],[.2759,.4595],[.2356,.4004],[.2104,.3595],[.1687,.2838],[.155,.253],[.1603,.2586],[.2196,.3585],[.2563,.4118],[.2965,.4636],[.3787,.5567],[.4472,.6195],[.4821,.6474],[.5216,.676],[.5867,.7197],[.6646,.7675],[.7699,.8263],[.8648,.8745],[.984,.929],[1.0678,.9629],[1.1211,.9797],[1.1236,.9828],[1.1215,.9861],[1.1004,.9976],[1.0852,1.012],[1.0828,1.0221],[1.0842,1.0259],[1.0887,1.0299],[1.0972,1.0324],[1.1112,1.0322],[1.1537,1.0227],[1.211,1.0017],[1.2345,.9875],[1.2799,.9793],[1.313,.9707],[1.341,.9614],[1.3689,.9463],[1.3768,.9439],[1.3823,.9455],[1.3884,.9516],[1.409,.9845],[1.4159,1.0061],[1.4163,1.0151]],h:[]}],wingYellow:[{o:[[1.1432,-1.7029],[1.1398,-1.6934],[1.1336,-1.6904],[1.1128,-1.7023],[1.1021,-1.706],[1.0906,-1.7063],[1.0735,-1.7017],[1.0809,-1.7102],[1.092,-1.7187],[1.1023,-1.7234],[1.1113,-1.7247],[1.1226,-1.7232],[1.1329,-1.7188],[1.1407,-1.711]],h:[]},{o:[[1.0361,-1.4798],[1.0357,-1.4828],[1.0953,-1.5896],[1.1106,-1.6149],[1.1143,-1.6185],[1.1167,-1.6187],[1.1191,-1.615],[1.1199,-1.6086],[1.1174,-1.5902],[1.1124,-1.5751],[1.1,-1.5507],[1.0811,-1.5216],[1.066,-1.5033],[1.0469,-1.4853]],h:[]},{o:[[.9083,-1.4527],[.9073,-1.4579],[.9106,-1.5222],[.9175,-1.5561],[.928,-1.5762],[.9578,-1.6129],[.9746,-1.6524],[.9823,-1.6609],[.994,-1.6679],[1.0373,-1.6817],[1.0619,-1.6928],[1.0227,-1.6465],[.9741,-1.576],[.9485,-1.5327],[.9138,-1.459]],h:[]},{o:[[.5753,-1.4901],[.5755,-1.4928],[.5794,-1.4952],[.6406,-1.506],[.6668,-1.5139],[.7112,-1.5311],[.7399,-1.5386],[.7515,-1.5388],[.7595,-1.5358],[.765,-1.5293],[.7683,-1.5186],[.7683,-1.5047],[.7634,-1.4823],[.7553,-1.4611],[.749,-1.4526],[.7433,-1.4503],[.7211,-1.447],[.6719,-1.4237],[.6457,-1.4159],[.6342,-1.4162],[.6237,-1.4203],[.5913,-1.4498],[.5871,-1.4573],[.5831,-1.4751]],h:[]},{o:[[.2574,-1.2031],[.2535,-1.2073],[.2378,-1.237],[.2359,-1.2431],[.2364,-1.2494],[.2499,-1.2779],[.2652,-1.3008],[.2775,-1.3108],[.2836,-1.3127],[.2898,-1.3122],[.2977,-1.3083],[.3082,-1.2988],[.3147,-1.2898],[.3153,-1.2846],[.3122,-1.2803],[.2918,-1.2663],[.2827,-1.2559],[.2715,-1.2361],[.2611,-1.2067]],h:[]},{o:[[.9978,-1.1274],[.9899,-1.1289],[.9651,-1.1398],[.9555,-1.1459],[.9496,-1.1528],[.9451,-1.1656],[.9425,-1.1892],[.9425,-1.2034],[.945,-1.2129],[.9527,-1.1881],[.9597,-1.1737],[.9713,-1.1589],[.995,-1.1351],[.9981,-1.1302]],h:[]},{o:[[.4405,-1.0145],[.439,-1.0178],[.4399,-1.026],[.45,-1.0658],[.4803,-1.1145],[.5097,-1.188],[.5154,-1.2273],[.5249,-1.2723],[.5262,-1.3026],[.5287,-1.3106],[.5322,-1.3134],[.5345,-1.3057],[.5344,-1.2743],[.5232,-1.2226],[.5232,-1.1893],[.5195,-1.159],[.5158,-1.1508],[.5042,-1.136],[.5002,-1.1278],[.4905,-1.0829],[.4842,-1.0659],[.4524,-1.0228],[.4459,-1.0165]],h:[]},{o:[[.7329,-.9617],[.7307,-.9661],[.7247,-1.0098],[.7191,-1.032],[.7104,-1.0505],[.6991,-1.0619],[.6864,-1.0657],[.6711,-1.0621],[.6492,-1.0497],[.622,-1.0284],[.6187,-1.0269],[.6182,-1.0281],[.6265,-1.0443],[.6486,-1.0793],[.6786,-1.1184],[.6923,-1.1322],[.7053,-1.1423],[.7174,-1.1485],[.7282,-1.1506],[.7407,-1.1471],[.7495,-1.1372],[.7549,-1.1223],[.7571,-1.1011],[.7567,-1.0768],[.7538,-1.0486],[.7397,-.9808],[.7356,-.9658]],h:[]},{o:[[.8928,-.8821],[.892,-.917],[.8869,-.9419],[.8779,-.9603],[.8635,-.9751],[.8471,-.9827],[.8268,-.9847],[.8044,-.9799],[.7741,-.9664],[.7708,-.9667],[.8007,-1.0001],[.833,-1.0286],[.8621,-1.0473],[.8769,-1.053],[.8881,-1.0548],[.899,-1.0525],[.9095,-1.0439],[.9164,-1.0296],[.9184,-1.0133],[.9182,-.9865],[.9149,-.9609],[.9012,-.9027],[.8965,-.8877]],h:[]},{o:[[.2903,-.7915],[.2883,-.7966],[.2794,-.9567],[.2808,-1.0223],[.2847,-1.0525],[.2933,-1.0881],[.3018,-1.114],[.3199,-1.1531],[.3296,-1.1662],[.34,-1.1755],[.3505,-1.1796],[.3619,-1.1793],[.3673,-1.1767],[.3713,-1.1696],[.3757,-1.1372],[.3743,-1.0669],[.3671,-1.0208],[.3575,-.9807],[.3429,-.9328],[.294,-.7966]],h:[]},{o:[[1.1201,-.7873],[1.1197,-.8257],[1.1174,-.8372],[1.1104,-.8558],[1.1114,-.8607],[1.1158,-.8579],[1.1199,-.8504],[1.1254,-.828],[1.1253,-.809]],h:[]},{o:[[.5207,-.6432],[.5131,-.6474],[.5071,-.6567],[.5057,-.6707],[.5084,-.6867],[.5156,-.7034],[.5242,-.7144],[.5336,-.7204],[.5442,-.7209],[.5533,-.7153],[.5581,-.7053],[.5585,-.6913],[.5555,-.6753],[.5492,-.6607],[.541,-.6497],[.5315,-.6437]],h:[]},{o:[[1.1677,-.6295],[1.1638,-.6282],[1.1615,-.6298],[1.1529,-.6494],[1.1442,-.6601],[1.1147,-.677],[1.1049,-.6865],[1.1017,-.6925],[1.0999,-.7015],[1.1006,-.7106],[1.1036,-.7182],[1.1053,-.7169],[1.1101,-.6962],[1.1178,-.6849],[1.1304,-.6745],[1.1602,-.6579],[1.1686,-.6502],[1.1724,-.6403],[1.1711,-.6342]],h:[]},{o:[[.5901,-.6019],[.5829,-.61],[.5807,-.621],[.5836,-.6344],[.5911,-.6485],[.6034,-.6627],[.615,-.6701],[.626,-.6723],[.6363,-.6687],[.642,-.662],[.6437,-.6512],[.6395,-.6359],[.632,-.6218],[.6209,-.6094],[.6094,-.6015],[.5985,-.5994]],h:[]},{o:[[1.0053,-.4471],[1.0037,-.4528],[1.0101,-.4839],[1.0127,-.5146],[1.0116,-.5362],[1.0057,-.5533],[.9939,-.5676],[.9767,-.5792],[.9562,-.5887],[.922,-.5992],[.9181,-.6025],[.922,-.6069],[.9457,-.6197],[.9915,-.6389],[1.025,-.6468],[1.0417,-.6472],[1.0533,-.6456],[1.0669,-.6382],[1.0748,-.6247],[1.0767,-.6089],[1.0727,-.5837],[1.0619,-.5491],[1.0412,-.5038],[1.0155,-.4582],[1.009,-.4494]],h:[]},{o:[[.603,-.2809],[.5956,-.2925],[.5915,-.3055],[.5905,-.3217],[.5936,-.3375],[.6002,-.3519],[.6093,-.3653],[.6386,-.3939],[.6739,-.4152],[.6973,-.4237],[.7133,-.4266],[.7298,-.4268],[.7434,-.4239],[.7554,-.4175],[.7653,-.408],[.7724,-.3963],[.7768,-.3834],[.7775,-.3717],[.7753,-.3605],[.7674,-.3441],[.7553,-.3271],[.7426,-.3128],[.7264,-.2988],[.6914,-.2768],[.6744,-.2703],[.6543,-.2657],[.6376,-.2651],[.6238,-.2674],[.6134,-.272]],h:[]},{o:[[.3267,-.2446],[.3323,-.2519],[.3915,-.3089],[.435,-.3539],[.4888,-.4174],[.5556,-.5021],[.5597,-.5058],[.563,-.5054],[.565,-.4986],[.5677,-.441],[.5675,-.419],[.5654,-.4052],[.5597,-.3953],[.5074,-.3369],[.4934,-.3253],[.4427,-.3057],[.3508,-.2553]],h:[]},{o:[[.8842,-.1534],[.8849,-.1585],[.9035,-.2043],[.9069,-.22],[.9072,-.2368],[.9044,-.2503],[.8975,-.2671],[.8875,-.2825],[.8701,-.3014],[.8689,-.3074],[.8745,-.3119],[.8932,-.3195],[.928,-.3303],[.9601,-.3353],[.9693,-.3345],[.9778,-.3315],[.9829,-.3273],[.9863,-.3217],[.9876,-.308],[.9831,-.2903],[.9722,-.2654],[.9522,-.232],[.9167,-.183],[.8979,-.1616],[.889,-.1547]],h:[]},{o:[[.0984,-.1175],[.0986,-.1212],[.1591,-.1931],[.2141,-.2608],[.2898,-.3689],[.3466,-.4383],[.3854,-.4784],[.4126,-.5014],[.4638,-.5371],[.4874,-.5509],[.4967,-.5538],[.4962,-.5493],[.4162,-.4486],[.3193,-.3346],[.211,-.2155],[.1789,-.1727],[.1501,-.1487],[.1268,-.1255],[.1061,-.1174]],h:[]},{o:[[.3026,-.0388],[.2998,-.0498],[.2997,-.0639],[.3024,-.0799],[.307,-.0927],[.3139,-.1046],[.3228,-.1152],[.3336,-.124],[.3457,-.1303],[.3652,-.1366],[.3836,-.1394],[.4637,-.1412],[.4777,-.1394],[.4862,-.1363],[.4934,-.1307],[.4997,-.1212],[.5035,-.1081],[.5045,-.0968],[.5027,-.083],[.4978,-.0703],[.4928,-.0627],[.4844,-.0547],[.4565,-.039],[.4169,-.028],[.3601,-.0229],[.3308,-.0231],[.3193,-.025],[.3093,-.03]],h:[]},{o:[[.8166,.0789],[.8159,.0757],[.8182,.0704],[.8291,.0632],[.8613,.0554],[.8643,.0561],[.8671,.06],[.8679,.0658],[.8663,.0712],[.8619,.0753],[.8539,.079],[.8293,.0839],[.8208,.0824]],h:[]},{o:[[.1276,.1289],[.1235,.129],[.1202,.125],[.1182,.1178],[.1198,.1147],[.1258,.1163],[.1299,.1202],[.1305,.1251]],h:[]},{o:[[.9561,.1921],[.9539,.1897],[.9539,.1848],[.9643,.1677],[.9673,.1592],[.9682,.1336],[.9706,.1253],[.975,.1212],[.9812,.1192],[.9926,.1185],[1.0008,.1208],[1.0076,.129],[1.0119,.1442],[1.0106,.1578],[1.0045,.1724],[.9938,.1845],[.9819,.1913],[.9662,.1942]],h:[]},{o:[[.1495,.1979],[.1462,.1933],[.145,.1871],[.1489,.1772],[.173,.1492],[.1783,.1474],[.1855,.1501],[.1888,.1549],[.1891,.1608],[.1843,.1733],[.1783,.1831],[.1625,.1968],[.1546,.1994]],h:[]},{o:[[.2683,.2156],[.2694,.2108],[.2731,.2062],[.2762,.2045],[.28,.2051],[.2807,.2071],[.278,.211]],h:[]},{o:[[.1701,.2427],[.1681,.2378],[.1696,.2326],[.1898,.2192],[.2002,.2095],[.2186,.1759],[.2231,.173],[.2267,.173],[.2353,.1781],[.2376,.1831],[.2359,.1909],[.2253,.2086],[.215,.2212],[.2006,.2334],[.1847,.2425],[.1766,.245]],h:[]},{o:[[.1964,.2906],[.194,.2882],[.1951,.2825],[.1984,.2812],[.2,.2855]],h:[]},{o:[[.6832,.2668],[.6737,.2721],[.6405,.2805],[.6096,.2945],[.585,.2987],[.5695,.2955],[.5362,.2815],[.5043,.2786],[.4776,.2577],[.4774,.2523],[.4905,.237],[.4965,.2248],[.4974,.2158],[.4953,.2],[.5107,.186],[.5166,.1765],[.5175,.1679],[.5137,.1513],[.5159,.1456],[.524,.1349],[.526,.1267],[.5218,.1167],[.5131,.1093],[.5048,.1059],[.4847,.1015],[.478,.0968],[.4757,.091],[.4765,.0627],[.4793,.0552],[.4844,.0525],[.5933,.0507],[.6067,.0539],[.6283,.0639],[.6302,.071],[.6242,.0917],[.6254,.0981],[.63,.1058],[.6595,.1283],[.7005,.1472],[.7056,.1512],[.7087,.1565],[.7086,.1626],[.7058,.1685],[.6784,.1987],[.67,.2147],[.6698,.2232],[.6722,.2289],[.6856,.2388],[.6887,.2439],[.6885,.2573]],h:[]},{o:[[1.114,.3189],[1.1097,.3139],[1.1073,.3052],[1.1084,.2937],[1.1125,.2858],[1.1213,.2789],[1.1397,.2698],[1.148,.2678],[1.155,.27],[1.158,.2769],[1.157,.2856],[1.1517,.2981],[1.1426,.3114],[1.1359,.3176],[1.1279,.3216],[1.1196,.3218]],h:[]},{o:[[.2304,.348],[.2301,.3438],[.2337,.3397],[.2768,.3146],[.3209,.2784],[.3027,.3032],[.2765,.3307],[.263,.3393],[.2446,.3481],[.2364,.3502]],h:[]},{o:[[1.1154,.4392],[1.1104,.4322],[1.1079,.4215],[1.1099,.4128],[1.1148,.4053],[1.122,.3998],[1.1327,.3965],[1.1436,.3978],[1.1512,.4022],[1.1557,.4092],[1.156,.4154],[1.1512,.4303],[1.1465,.4375],[1.1389,.4416],[1.1299,.4432],[1.121,.4423]],h:[]},{o:[[.6763,.524],[.6723,.5239],[.6674,.5204],[.6173,.4626],[.6347,.4759],[.656,.4957],[.6751,.5171],[.6771,.522]],h:[]},{o:[[.3961,.5447],[.3885,.5424],[.3777,.5335],[.3329,.4861],[.2886,.4335],[.262,.3963],[.2618,.3929],[.2647,.3887],[.2954,.3699],[.3178,.3484],[.3369,.3196],[.3532,.2849],[.3533,.2763],[.3505,.2709],[.3355,.264],[.3316,.2534],[.3228,.2486],[.3115,.2486],[.2959,.2521],[.2648,.2668],[.2686,.2596],[.3036,.2209],[.3087,.2211],[.4034,.2808],[.47,.3266],[.4769,.3326],[.4813,.34],[.481,.3506],[.4706,.3706],[.4688,.3792],[.4713,.3899],[.4818,.4073],[.4824,.4154],[.4777,.4222],[.4626,.4322],[.4547,.4404],[.4504,.4507],[.4489,.4666],[.4469,.4721],[.443,.4751],[.4403,.4749],[.4302,.4577],[.4189,.4511],[.4125,.4508],[.4044,.4535],[.3958,.4633],[.3939,.4719],[.3959,.4805],[.4012,.4875],[.4125,.4962],[.4135,.4991],[.4121,.5032],[.4098,.5044],[.4055,.5026],[.383,.4819],[.356,.4646],[.3436,.4622],[.3382,.4645],[.3348,.4692],[.3353,.4769],[.3413,.4864],[.3831,.5326],[.3959,.5428]],h:[[[.4212,.3738],[.4276,.374],[.4357,.3706],[.4419,.364],[.4442,.3579],[.4439,.3513],[.4412,.3453],[.435,.339],[.4292,.3363],[.4229,.3361],[.415,.3395],[.4088,.346],[.4065,.3521],[.4065,.3588],[.4089,.3649],[.4133,.3699]],[[.2883,.4209],[.2999,.4266],[.3064,.4262],[.3146,.4228],[.3704,.3699],[.3898,.3485],[.3979,.3347],[.4004,.3216],[.3989,.3153],[.3953,.3102],[.3883,.3075],[.3809,.3107],[.3559,.3414],[.3335,.3637],[.313,.3794],[.2874,.3937],[.2826,.4009],[.2818,.4073],[.2833,.4136]],[[.419,.4333],[.4254,.4343],[.4339,.432],[.4406,.4264],[.4436,.4205],[.4444,.414],[.4428,.4077],[.439,.4024],[.4316,.3976],[.423,.3965],[.4168,.3985],[.4101,.4041],[.407,.41],[.4062,.4165],[.4078,.423],[.4132,.43]],[[.3149,.453],[.3243,.4575],[.3355,.4567],[.3566,.4485],[.372,.4386],[.3857,.4225],[.3943,.4065],[.3958,.393],[.3915,.3829],[.3844,.3779],[.378,.3767],[.3716,.378],[.3641,.3831],[.3423,.4128],[.3149,.4383],[.312,.4458]]]},{o:[[.5927,.5513],[.5886,.5581],[.5819,.5593],[.5538,.5398],[.5391,.5337],[.5279,.5312],[.5071,.5312],[.4854,.5373],[.4771,.5367],[.4672,.5313],[.4468,.5153],[.4392,.5072],[.4384,.5031],[.4434,.5013],[.4627,.5062],[.4767,.507],[.4878,.5044],[.497,.4978],[.5026,.4881],[.5032,.4744],[.4885,.4401],[.4919,.4341],[.5014,.4332],[.5131,.4399],[.5392,.4599],[.5705,.4933],[.5808,.5087],[.5896,.5272],[.5931,.5403]],h:[]},{o:[[.4516,.5681],[.4384,.5577],[.4286,.5458],[.4457,.5595]],h:[]},{o:[[1.1067,.6082],[1.1026,.6046],[1.1021,.5992],[1.11,.5809],[1.1113,.5723],[1.1046,.5538],[1.1046,.5482],[1.11,.5429],[1.1185,.5405],[1.1276,.5406],[1.1363,.5432],[1.1473,.5514],[1.1527,.5613],[1.1538,.5752],[1.1499,.5884],[1.1425,.5998],[1.1335,.6064],[1.1201,.6097]],h:[]},{o:[[.8837,.6155],[.875,.6159],[.8645,.6122],[.8496,.6007],[.8401,.5909],[.838,.5852],[.8392,.5794],[.8521,.5668],[.8644,.561],[.8781,.5595],[.8935,.5633],[.9018,.5696],[.9036,.5775],[.9014,.5998],[.8952,.6089]],h:[]},{o:[[.7288,.6454],[.7261,.6532],[.7208,.6607],[.7138,.6668],[.7037,.6721],[.6813,.6771],[.6527,.6761],[.6147,.6673],[.5808,.6546],[.5344,.6309],[.5274,.6258],[.525,.6207],[.5264,.6192],[.5312,.6196],[.5833,.6402],[.6171,.6472],[.6387,.6479],[.6549,.6456],[.6656,.6421],[.683,.6311],[.689,.6294],[.7251,.6386],[.7278,.6406]],h:[]},{o:[[.6474,.7276],[.6528,.7272],[.6968,.7385],[.7224,.7417],[.7434,.7401],[.7582,.7344],[.7717,.7215],[.7826,.7015],[.7884,.672],[.7877,.6408],[.7886,.6393],[.791,.6412],[.801,.6703],[.8033,.6889],[.8026,.7031],[.7998,.7142],[.7945,.7242],[.7868,.7331],[.7775,.7403],[.7542,.7492],[.7208,.7501],[.7024,.7471],[.6783,.7404]],h:[]},{o:[[1.1855,.8276],[1.185,.8226],[1.1902,.8033],[1.2001,.7911],[1.208,.7869],[1.2171,.7854],[1.2261,.7866],[1.2329,.7914],[1.2355,.797],[1.2354,.8055],[1.2328,.8115],[1.227,.818],[1.2173,.8236],[1.2023,.8289],[1.1913,.8302]],h:[]},{o:[[1.2111,.9266],[1.2106,.9234],[1.2129,.9181],[1.235,.897],[1.2474,.8926],[1.2533,.8939],[1.256,.8962],[1.2558,.9023],[1.2337,.925],[1.219,.9297],[1.2134,.9288]],h:[]},{o:[[1.1006,1.0162],[1.1026,1.0123],[1.1094,1.007],[1.1282,.999],[1.1643,.9908],[1.1859,.9905],[1.1921,.9925],[1.1839,.9975],[1.141,1.0128],[1.1093,1.019],[1.1033,1.0186]],h:[]}],wingRings:[[.0708,.073,.0809,.1015,.0911,.13,.1012,.1584,.1111,.187,.121,.2156,.1309,.2441,.1408,.2727,.1507,.3012,.1625,.329,.1783,.3547,.1957,.3795,.2133,.4041,.2307,.4287,.2483,.4533,.266,.4778,.2837,.5023,.3015,.5267,.3192,.5512,.3372,.5755,.3569,.5984,.3774,.6207,.398,.6427,.4194,.6641,.4411,.6851,.4634,.7055,.4861,.7255,.5091,.745,.5327,.7639,.5568,.7821,.5812,.8001,.6058,.8176,.6306,.8348,.6555,.852,.6806,.8688,.7058,.8855,.7311,.902,.7567,.9182,.7825,.9339,.8084,.9495,.8345,.9647,.8609,.9794,.8875,.9937,.9144,1.0076,.9414,1.0211,.9687,1.0341,.9962,1.0466,1.0242,1.0579,1.0525,1.0684,1.0813,1.0775,1.1106,1.085,1.14,1.0922,1.1696,1.0983,1.1994,1.1033,1.2295,1.1063,1.2596,1.1076,1.2898,1.1062,1.3198,1.1025,1.3491,1.0951,1.3769,1.0834,1.4016,1.0661,1.4189,1.0416,1.4247,1.0122,1.4177,.983,1.4021,.9571,1.3858,.9317,1.37,.9059,1.3547,.8799,1.3421,.8525,1.3435,.8225,1.3434,.7923,1.3359,.7632,1.3199,.7377,1.3109,.7096,1.3096,.6794,1.3063,.6494,1.2923,.6231,1.2744,.5993,1.2706,.5693,1.2674,.5393,1.2649,.5092,1.2644,.479,1.262,.4489,1.257,.419,1.2504,.3896,1.2414,.3607,1.2296,.333,1.2274,.3029,1.2224,.2731,1.2137,.2442,1.2018,.2164,1.1867,.1902,1.1693,.1656,1.1501,.1422,1.1291,.1205,1.1068,.1001,1.0831,.0814,1.0579,.0646,1.0316,.0499,1.0029,.0408,.9729,.0367,.9428,.034,.9127,.0319,.8825,.0299,.8523,.0286,.8221,.0276,.7919,.0272,.7617,.0283,.7315,.0299,.7014,.032,.6712,.0339,.641,.0358,.6191,.0266,.6461,.0135,.6738,.0013,.7013,-.0113,.7286,-.0242,.7552,-.0384,.7816,-.0531,.8078,-.0683,.8334,-.0844,.8584,-.1013,.8831,-.1187,.9071,-.1371,.9305,-.1562,.953,-.1764,.9746,-.1975,.9953,-.2196,1.0146,-.2428,1.0351,-.265,1.053,-.2894,1.0699,-.3144,1.0871,-.3392,1.1015,-.3658,1.1092,-.3949,1.1132,-.4249,1.1192,-.4545,1.1298,-.4827,1.1467,-.5077,1.1642,-.5323,1.1767,-.5598,1.1844,-.589,1.1873,-.619,1.1828,-.6487,1.1624,-.6703,1.1361,-.6851,1.1192,-.7092,1.121,-.7392,1.1287,-.7684,1.1356,-.7978,1.1373,-.8278,1.1296,-.8569,1.1125,-.8816,1.0877,-.8986,1.0615,-.9134,1.0509,-.9407,1.0536,-.9708,1.0581,-1.0007,1.0582,-1.0309,1.0535,-1.0607,1.0431,-1.089,1.0265,-1.1142,1.0079,-1.138,.987,-1.1598,.9683,-1.1834,.959,-1.212,.9582,-1.2422,.9648,-1.2716,.9797,-1.2977,.9981,-1.3217,1.0176,-1.3448,1.0374,-1.3676,1.0576,-1.3902,1.0775,-1.4129,1.0969,-1.4361,1.1156,-1.4598,1.1329,-1.4846,1.1494,-1.5099,1.1655,-1.5355,1.1798,-1.5621,1.1896,-1.5906,1.1883,-1.6205,1.1731,-1.6465,1.1624,-1.6745,1.1566,-1.7041,1.1395,-1.7282,1.1108,-1.7365,1.0827,-1.7265,1.0593,-1.7075,1.033,-1.6928,1.0041,-1.6843,.977,-1.6713,.9588,-1.6475,.9474,-1.6196,.9288,-1.5959,.9114,-1.5712,.9015,-1.5427,.8986,-1.5127,.8973,-1.4825,.8941,-1.4525,.8884,-1.4228,.8742,-1.3965,.8464,-1.389,.8235,-1.4078,.8099,-1.4347,.8009,-1.4635,.7942,-1.493,.7835,-1.5212,.7665,-1.5456,.7371,-1.5498,.7079,-1.5424,.6797,-1.5315,.6512,-1.5215,.6219,-1.5141,.5921,-1.5092,.562,-1.5068,.5319,-1.5097,.5018,-1.5114,.4718,-1.5081,.4427,-1.5,.4154,-1.4871,.3795,-1.4603,.3498,-1.4265,.3261,-1.3884,.3031,-1.3499,.2693,-1.3204,.2409,-1.2859,.2191,-1.2467,.2005,-1.2063,.1944,-1.1617,.1895,-1.117,.1844,-1.0724,.1794,-1.0277,.1746,-.983,.172,-.9381,.1697,-.8932,.1674,-.8482,.1652,-.8033,.1629,-.7584,.1602,-.7135,.1544,-.669,.1501,-.6243,.1521,-.5793,.1509,-.5344,.1419,-.4906,.128,-.4478,.1182,-.404,.112,-.3595,.1039,-.3153,.0951,-.2712,.0864,-.2271,.0777,-.1829,.0691,-.1388,.068,-.0964,.059,-.0532,.0855,-.024,.1279,-.009,.1349,.0135,.09,.0138,.0586,.0299],[.0519,.0786,.0618,.1067,.0718,.1347,.0818,.1628,.0916,.1909,.1013,.2191,.1111,.2472,.1209,.2754,.1307,.3035,.142,.331,.1566,.357,.1732,.3818,.1904,.4061,.2077,.4303,.225,.4546,.2423,.4788,.2598,.5029,.2773,.5271,.2948,.5512,.3124,.5752,.3309,.5986,.3506,.6209,.3708,.6428,.3914,.6643,.4127,.6852,.4343,.7057,.4563,.7257,.4788,.7453,.5017,.7644,.525,.7828,.5488,.8008,.5729,.8183,.5972,.8355,.6217,.8526,.6462,.8694,.671,.886,.6958,.9025,.7208,.9186,.746,.9345,.7714,.9502,.7969,.9655,.8226,.9806,.8486,.9951,.8748,1.0093,.9013,1.023,.9279,1.0365,.9547,1.0494,.9818,1.0617,1.0093,1.0731,1.0372,1.0837,1.0655,1.0931,1.0942,1.101,1.1231,1.1081,1.1522,1.1146,1.1815,1.1199,1.211,1.1239,1.2407,1.1263,1.2705,1.1266,1.3002,1.1244,1.3296,1.1199,1.3584,1.1122,1.3857,1.1004,1.4102,1.0835,1.4295,1.061,1.441,1.0337,1.4428,1.0041,1.4349,.9755,1.4205,.9494,1.4044,.9243,1.3888,.8989,1.374,.8731,1.364,.8452,1.3634,.8154,1.3617,.7857,1.3538,.7571,1.3405,.7304,1.3314,.7022,1.3286,.6725,1.324,.6432,1.3115,.6163,1.2962,.5908,1.2899,.5617,1.2867,.5321,1.2846,.5024,1.2835,.4726,1.2808,.443,1.276,.4136,1.2694,.3845,1.2604,.3561,1.2508,.3279,1.2464,.2985,1.2414,.2691,1.233,.2406,1.2216,.2131,1.2075,.1868,1.191,.1621,1.1727,.1386,1.1527,.1164,1.1314,.0957,1.1087,.0763,1.0847,.0587,1.0595,.0428,1.0328,.0298,1.0041,.0218,.9746,.0176,.945,.0147,.9153,.0125,.8855,.0106,.8558,.0093,.826,.0083,.7962,.0079,.7664,.0086,.7367,.01,.7175,.0039,.7438,-.0101,.7701,-.0241,.796,-.0387,.8217,-.0539,.8468,-.0698,.8716,-.0865,.8959,-.1037,.9195,-.1218,.9426,-.1407,.9648,-.1605,.9862,-.1812,1.0067,-.2029,1.0262,-.2253,1.0458,-.2478,1.0642,-.2712,1.0811,-.2958,1.098,-.3203,1.1132,-.3459,1.1242,-.3735,1.1302,-.4027,1.135,-.4321,1.1429,-.4608,1.1567,-.4871,1.1737,-.5116,1.1883,-.5375,1.1986,-.5654,1.2048,-.5945,1.2061,-.6243,1.2005,-.6534,1.1836,-.6776,1.1596,-.6952,1.1421,-.7185,1.1441,-.7479,1.1512,-.7769,1.1561,-.8062,1.1552,-.8359,1.1468,-.8644,1.1308,-.8894,1.1082,-.9087,1.0837,-.9255,1.0728,-.9523,1.0754,-.9819,1.0779,-1.0116,1.0765,-1.0413,1.0707,-1.0705,1.0597,-1.0982,1.0439,-1.1234,1.0258,-1.147,1.006,-1.1693,.9879,-1.1929,.9793,-1.2212,.9809,-1.2508,.9918,-1.2784,1.0088,-1.3029,1.0277,-1.3259,1.0472,-1.3484,1.0669,-1.3708,1.0866,-1.3932,1.1059,-1.4159,1.1245,-1.4391,1.142,-1.4632,1.1586,-1.488,1.1747,-1.513,1.1896,-1.5388,1.2021,-1.5658,1.2088,-1.5948,1.2062,-1.6243,1.1941,-1.6514,1.1828,-1.6789,1.1751,-1.7077,1.1607,-1.7335,1.1363,-1.7501,1.107,-1.7542,1.0787,-1.7458,1.054,-1.7292,1.0286,-1.7137,1.0007,-1.7034,.9736,-1.6912,.9515,-1.6714,.9368,-1.6456,.922,-1.6198,.9043,-1.5958,.89,-1.5698,.8819,-1.5411,.8789,-1.5115,.8771,-1.4818,.8736,-1.4522,.8647,-1.4239,.8404,-1.4227,.8265,-1.4489,.8183,-1.4775,.8101,-1.5061,.7988,-1.5337,.7808,-1.5572,.7535,-1.568,.7239,-1.5665,.6952,-1.5585,.6673,-1.5481,.639,-1.5388,.61,-1.5321,.5805,-1.528,.5507,-1.5276,.521,-1.5299,.4913,-1.5298,.4618,-1.5254,.4333,-1.5169,.4064,-1.5041,.372,-1.4795,.3427,-1.449,.3185,-1.4144,.2972,-1.3777,.2696,-1.3459,.239,-1.3167,.216,-1.2812,.1946,-1.2447,.1806,-1.2049,.1747,-1.163,.1699,-1.1209,.1651,-1.0789,.1604,-1.0368,.1559,-.9947,.153,-.9524,.1508,-.9102,.1487,-.8679,.1465,-.8256,.1444,-.7833,.1422,-.741,.1383,-.6989,.1328,-.6569,.131,-.6146,.1319,-.5723,.1301,-.53,.1205,-.4888,.1076,-.4485,.0987,-.4071,.0926,-.3652,.0852,-.3235,.0769,-.282,.0687,-.2405,.0606,-.1989,.0524,-.1574,.0472,-.1154,.041,-.0735,.0428,-.0315,.0499,-.0012,.0405,.0379],[.0314,.0864,.0409,.1139,.0507,.1413,.0604,.1688,.07,.1963,.0796,.2238,.0891,.2513,.0987,.2788,.1085,.3062,.1195,.3332,.1328,.3591,.1482,.3838,.1647,.4078,.1815,.4316,.1984,.4553,.2154,.479,.2324,.5026,.2495,.5262,.2666,.5498,.2838,.5733,.3015,.5964,.32,.6189,.3393,.6407,.3592,.662,.3795,.6829,.4003,.7032,.4215,.7233,.443,.7429,.4649,.762,.4873,.7807,.5101,.7988,.5332,.8165,.5567,.8337,.5804,.8506,.6043,.8673,.6283,.8838,.6525,.9001,.6767,.9162,.7011,.9321,.7257,.9478,.7504,.9631,.7753,.9782,.8004,.993,.8257,1.0074,.8513,1.0214,.877,1.0351,.9029,1.0483,.9291,1.0612,.9554,1.0736,.9821,1.0853,1.0091,1.0962,1.0364,1.1062,1.0642,1.1151,1.0922,1.1229,1.1205,1.1299,1.149,1.1361,1.1776,1.1412,1.2065,1.1451,1.2355,1.1475,1.2646,1.1481,1.2937,1.1465,1.3226,1.1428,1.351,1.1364,1.3785,1.1268,1.4043,1.1134,1.4273,1.0956,1.4459,1.0733,1.4585,1.0471,1.4636,1.0185,1.461,.9896,1.4517,.9621,1.438,.9364,1.4228,.9115,1.4079,.8865,1.3951,.8604,1.3877,.8323,1.3849,.8033,1.3808,.7745,1.3725,.7466,1.362,.7194,1.3542,.6914,1.3493,.6627,1.3429,.6343,1.3319,.6074,1.3199,.5808,1.3123,.5527,1.3086,.5239,1.3066,.4948,1.3047,.4657,1.3017,.4368,1.2969,.4081,1.2903,.3797,1.2823,.3517,1.2744,.3237,1.2684,.2952,1.2627,.2666,1.2549,.2386,1.2445,.2114,1.2314,.1853,1.2161,.1606,1.199,.1371,1.1802,.1148,1.1601,.0937,1.1388,.0738,1.1164,.0552,1.0928,.0383,1.0678,.0232,1.0415,.0109,1.0136,.0023,.985,-.0028,.9561,-.0061,.927,-.0086,.898,-.0105,.8689,-.0121,.8398,-.0141,.8255,-.0281,.8491,-.0452,.8733,-.0612,.8973,-.0779,.9207,-.0952,.9435,-.1133,.9656,-.1322,.987,-.152,1.0076,-.1726,1.0275,-.1939,1.0468,-.2157,1.0655,-.238,1.0834,-.261,1.1002,-.2847,1.1164,-.309,1.131,-.3342,1.1423,-.361,1.1498,-.3891,1.1554,-.4177,1.163,-.4458,1.1751,-.4722,1.1901,-.4972,1.2045,-.5225,1.2158,-.5493,1.2233,-.5774,1.2269,-.6063,1.2258,-.6354,1.2181,-.6634,1.2024,-.6878,1.1825,-.709,1.1696,-.7347,1.1711,-.7636,1.1757,-.7924,1.1772,-.8214,1.1733,-.8502,1.1633,-.8775,1.1471,-.9017,1.1266,-.9223,1.1068,-.9435,1.0985,-.9711,1.0988,-1.0002,1.0987,-1.0293,1.0952,-1.0582,1.0876,-1.0863,1.0757,-1.1128,1.0602,-1.1374,1.0424,-1.1606,1.0242,-1.1833,1.0095,-1.2083,1.005,-1.2368,1.0125,-1.2648,1.0275,-1.2897,1.0455,-1.3126,1.0644,-1.3348,1.0836,-1.3567,1.1027,-1.3786,1.1216,-1.4008,1.1398,-1.4235,1.1571,-1.4469,1.1737,-1.4709,1.1895,-1.4954,1.2043,-1.5204,1.2172,-1.5465,1.2263,-1.5742,1.2295,-1.603,1.2254,-1.6318,1.2156,-1.6592,1.2051,-1.6864,1.1953,-1.7138,1.1816,-1.7394,1.1608,-1.7596,1.1344,-1.7716,1.1055,-1.7741,1.0773,-1.7674,1.0514,-1.7541,1.0264,-1.7393,1.0001,-1.7268,.9736,-1.7147,.9495,-1.6984,.9301,-1.6768,.9147,-1.6521,.8994,-1.6273,.8836,-1.6028,.8705,-1.5768,.8621,-1.549,.8578,-1.5202,.8549,-1.4912,.8441,-1.4741,.8343,-1.5015,.8243,-1.5288,.8103,-1.5543,.79,-1.575,.7635,-1.5865,.7345,-1.5885,.7058,-1.5837,.678,-1.5752,.6504,-1.5659,.6224,-1.558,.5938,-1.5526,.5648,-1.5504,.5356,-1.5509,.5065,-1.5514,.4775,-1.5494,.4489,-1.5438,.4213,-1.5346,.3952,-1.5218,.3604,-1.4972,.3303,-1.4671,.3047,-1.433,.2818,-1.397,.2551,-1.3638,.2256,-1.333,.2006,-1.2985,.1793,-1.2616,.1631,-1.2222,.1548,-1.1804,.1496,-1.1381,.1448,-1.0957,.14,-1.0533,.1354,-1.0109,.1319,-.9684,.1295,-.9258,.1274,-.8832,.1252,-.8407,.1231,-.7981,.1207,-.7555,.1173,-.713,.1124,-.6706,.1093,-.6281,.1094,-.5854,.1079,-.5428,.1004,-.5009,.0884,-.46,.0786,-.4185,.0718,-.3764,.0647,-.3343,.0565,-.2924,.0482,-.2506,.04,-.2088,.0319,-.1669,.0252,-.1248,.02,-.0824,.0173,-.0399,.0168,.0028,.0204,.0452],[.008,.0921,.0168,.119,.0261,.1457,.0355,.1724,.0448,.1991,.0541,.2258,.0634,.2525,.0728,.2792,.0824,.3058,.093,.332,.105,.3576,.1189,.3823,.1341,.4061,.15,.4294,.1663,.4526,.1828,.4756,.1992,.4986,.2158,.5215,.2324,.5444,.2491,.5672,.266,.5899,.2833,.6122,.3014,.634,.3201,.6552,.3393,.6759,.359,.6962,.3791,.7161,.3996,.7357,.4203,.7548,.4415,.7736,.4631,.7919,.485,.8098,.5073,.8272,.5299,.8442,.5528,.8608,.5759,.8771,.5991,.8933,.6225,.9092,.6459,.9249,.6695,.9405,.6933,.9559,.7171,.9711,.7412,.986,.7654,1.0006,.7898,1.015,.8143,1.0289,.8391,1.0426,.8641,1.0558,.8892,1.0688,.9146,1.0813,.9402,1.0933,.966,1.1048,.9922,1.1156,1.0186,1.1256,1.0454,1.1346,1.0725,1.1427,1.0999,1.1499,1.1274,1.1563,1.1552,1.1617,1.1831,1.1662,1.2112,1.1694,1.2394,1.1713,1.2677,1.1715,1.2959,1.1699,1.324,1.1663,1.3516,1.1604,1.3785,1.1518,1.4042,1.14,1.4279,1.1246,1.4489,1.1056,1.466,1.0832,1.4783,1.0578,1.485,1.0304,1.4856,1.0022,1.4806,.9744,1.4707,.9479,1.4579,.9227,1.4438,.8982,1.4305,.8732,1.4199,.847,1.4129,.8196,1.408,.7918,1.4023,.7641,1.3948,.7368,1.3864,.7098,1.379,.6825,1.3726,.655,1.3653,.6277,1.3561,.6009,1.3464,.5744,1.3388,.5471,1.334,.5193,1.3311,.4912,1.3287,.463,1.3255,.4349,1.321,.407,1.315,.3793,1.308,.3519,1.3009,.3246,1.2943,.297,1.288,.2695,1.2807,.2422,1.2715,.2154,1.2601,.1895,1.2466,.1647,1.2313,.141,1.2142,.1184,1.1958,.0969,1.1762,.0765,1.1556,.0572,1.1339,.039,1.1111,.0223,1.0872,.0072,1.062,-.0056,1.0356,-.0157,1.0083,-.0228,.9804,-.0275,.9523,-.0313,.9246,-.0365,.9165,-.0568,.9368,-.0764,.9585,-.0945,.9799,-.113,1.0007,-.1322,1.0208,-.152,1.0404,-.1725,1.0593,-.1935,1.0777,-.215,1.0954,-.237,1.1122,-.2597,1.1282,-.2831,1.1429,-.3072,1.1558,-.3324,1.166,-.3587,1.1738,-.3859,1.1809,-.4133,1.1898,-.4401,1.2014,-.4659,1.2146,-.4909,1.2274,-.5161,1.2379,-.5424,1.2453,-.5697,1.2493,-.5976,1.2495,-.6259,1.245,-.6538,1.2352,-.6803,1.2213,-.7049,1.2077,-.7297,1.2006,-.7569,1.2,-.7852,1.2004,-.8134,1.1981,-.8416,1.1913,-.869,1.1796,-.8947,1.1641,-.9184,1.1472,-.941,1.1333,-.9656,1.1262,-.9929,1.1233,-1.021,1.1202,-1.0491,1.1146,-1.0768,1.1056,-1.1036,1.0932,-1.129,1.0781,-1.153,1.0619,-1.1761,1.0468,-1.2,1.0378,-1.2266,1.0407,-1.2545,1.0532,-1.2798,1.0699,-1.3027,1.0879,-1.3244,1.1064,-1.3458,1.1248,-1.3673,1.143,-1.389,1.1605,-1.4111,1.1774,-1.4338,1.1935,-1.4571,1.2088,-1.4809,1.223,-1.5053,1.2355,-1.5307,1.2453,-1.5572,1.2509,-1.5849,1.2515,-1.6131,1.2468,-1.641,1.2386,-1.668,1.2288,-1.6945,1.218,-1.7207,1.2045,-1.7455,1.1865,-1.7672,1.1636,-1.7837,1.1372,-1.7937,1.1092,-1.7965,1.0812,-1.7925,1.0547,-1.7828,1.0294,-1.7701,1.0044,-1.757,.9791,-1.7442,.9546,-1.7302,.9322,-1.7131,.9129,-1.6924,.8965,-1.6694,.8812,-1.6455,.8658,-1.6218,.8485,-1.5995,.8231,-1.5905,.7964,-1.5999,.7694,-1.6082,.7414,-1.6112,.7132,-1.6089,.6856,-1.6028,.6585,-1.5948,.6313,-1.5869,.6038,-1.5807,.5757,-1.577,.5475,-1.5757,.5192,-1.5753,.4909,-1.5741,.4629,-1.5706,.4354,-1.5641,.4088,-1.5545,.3836,-1.5418,.348,-1.517,.3168,-1.4869,.2897,-1.4531,.2649,-1.4175,.2382,-1.3833,.2097,-1.3506,.1837,-1.3159,.1615,-1.2786,.1441,-1.2389,.1333,-1.197,.1269,-1.1541,.1218,-1.111,.117,-1.0679,.1123,-1.0247,.1085,-.9815,.1057,-.9382,.1034,-.8949,.1012,-.8516,.099,-.8083,.0965,-.765,.0931,-.7217,.0888,-.6785,.0856,-.6353,.0845,-.5919,.0822,-.5486,.075,-.5059,.0643,-.4638,.0547,-.4215,.0472,-.3788,.0399,-.336,.0318,-.2934,.0234,-.2508,.015,-.2083,.0071,-.1656,3e-4,-.1228,-.0046,-.0797,-.0073,-.0364,-.0073,.007,-.0025,.0501],[-.0169,.0994,-.0086,.1264,4e-4,.1531,.0097,.1797,.019,.2063,.0283,.2329,.0377,.2596,.0471,.2861,.057,.3125,.0677,.3386,.0796,.3642,.0929,.389,.1074,.4132,.1229,.4368,.1389,.46,.1552,.483,.1716,.506,.188,.5289,.2046,.5517,.2212,.5744,.2381,.597,.2554,.6193,.2731,.6412,.2915,.6626,.3104,.6836,.3297,.7041,.3495,.7241,.3697,.7438,.3902,.7632,.4111,.7821,.4324,.8007,.454,.8188,.476,.8364,.4983,.8537,.5208,.8706,.5437,.8871,.5667,.9034,.5898,.9195,.6131,.9354,.6366,.9511,.6602,.9665,.6839,.9818,.7077,.9968,.7318,1.0116,.756,1.0261,.7803,1.0403,.8049,1.0541,.8296,1.0677,.8545,1.0808,.8796,1.0937,.905,1.1061,.9305,1.118,.9563,1.1294,.9824,1.14,1.0088,1.1499,1.0356,1.1589,1.0625,1.1671,1.0898,1.1744,1.1172,1.1809,1.1449,1.1865,1.1727,1.191,1.2007,1.1945,1.2288,1.1967,1.257,1.1974,1.2851,1.1965,1.3132,1.1937,1.341,1.189,1.3683,1.1819,1.3947,1.1722,1.4199,1.1596,1.4433,1.1439,1.4643,1.125,1.4821,1.1032,1.496,1.0788,1.5055,1.0522,1.51,1.0244,1.5096,.9963,1.5045,.9686,1.4956,.9418,1.4841,.9161,1.4715,.8909,1.4594,.8654,1.4491,.8391,1.4411,.8121,1.4344,.7847,1.4279,.7573,1.4208,.73,1.4134,.7028,1.406,.6756,1.3988,.6483,1.3911,.6212,1.3828,.5942,1.3745,.5673,1.3674,.54,1.362,.5123,1.3581,.4844,1.3547,.4564,1.351,.4285,1.3463,.4007,1.3406,.373,1.3342,.3456,1.3275,.3182,1.3208,.2908,1.3138,.2635,1.306,.2364,1.2967,.2098,1.2857,.1838,1.2727,.1588,1.258,.1348,1.2417,.1118,1.224,.0898,1.205,.0689,1.185,.0491,1.164,.0303,1.1419,.0127,1.1188,-.0034,1.0946,-.0178,1.0693,-.0303,1.0433,-.0411,1.0171,-.0516,.996,-.0691,1.0053,-.0948,1.0236,-.1162,1.0429,-.1367,1.0622,-.1573,1.081,-.1783,1.0992,-.1998,1.1167,-.2219,1.1335,-.2446,1.1493,-.2679,1.1638,-.2921,1.1767,-.3172,1.1877,-.3431,1.1969,-.3698,1.2054,-.3967,1.2146,-.4233,1.2252,-.4494,1.237,-.4751,1.2487,-.5007,1.2592,-.5269,1.2673,-.5539,1.2726,-.5815,1.2747,-.6096,1.2731,-.6378,1.2677,-.6654,1.2589,-.6922,1.2484,-.7184,1.2388,-.7449,1.2324,-.7723,1.2288,-.8003,1.2257,-.8283,1.2207,-.856,1.2125,-.883,1.2012,-.9088,1.1877,-.9336,1.1743,-.9584,1.163,-.9842,1.155,-1.0112,1.1491,-1.0388,1.1433,-1.0664,1.1359,-1.0936,1.1259,-1.1199,1.1134,-1.1452,1.0996,-1.1698,1.0862,-1.1946,1.077,-1.2212,1.0774,-1.2492,1.0878,-1.2753,1.1034,-1.2988,1.1208,-1.3209,1.1389,-1.3426,1.1569,-1.3643,1.1745,-1.3863,1.1916,-1.4087,1.2079,-1.4317,1.2235,-1.4552,1.238,-1.4794,1.2513,-1.5043,1.2625,-1.5301,1.2709,-1.557,1.2757,-1.5848,1.2762,-1.613,1.2727,-1.6409,1.266,-1.6683,1.257,-1.695,1.2463,-1.7211,1.2334,-1.7462,1.2175,-1.7694,1.1978,-1.7895,1.1745,-1.8053,1.1484,-1.8158,1.1206,-1.8205,1.0925,-1.8196,1.065,-1.8136,1.0385,-1.8039,1.0129,-1.792,.9878,-1.7791,.9631,-1.7655,.9393,-1.7504,.9172,-1.733,.8972,-1.7132,.8789,-1.6917,.8607,-1.6701,.8398,-1.6513,.8141,-1.6401,.7861,-1.6373,.7579,-1.6373,.7297,-1.6362,.7018,-1.6326,.6742,-1.6267,.6469,-1.6198,.6194,-1.6132,.5917,-1.608,.5637,-1.6048,.5356,-1.6029,.5074,-1.6012,.4794,-1.5986,.4516,-1.594,.4243,-1.5869,.3979,-1.5771,.3727,-1.5645,.336,-1.5397,.3034,-1.5099,.2745,-1.4763,.2478,-1.441,.2207,-1.406,.1928,-1.3716,.1663,-1.3362,.143,-1.2985,.1243,-1.2585,.1112,-1.2162,.1028,-1.1728,.0969,-1.1289,.0919,-1.0849,.0872,-1.0409,.0831,-.9968,.0798,-.9527,.0772,-.9085,.0749,-.8643,.0726,-.82,.07,-.7759,.0667,-.7317,.0629,-.6876,.0596,-.6435,.0574,-.5992,.0541,-.5551,.0474,-.5113,.0379,-.4681,.0285,-.4248,.0204,-.3813,.0125,-.3378,.0043,-.2943,-.0042,-.2508,-.0126,-.2074,-.0203,-.1638,-.0268,-.12,-.0314,-.0759,-.0337,-.0317,-.0328,.0125,-.0273,.0564]],bodyPurple:[{o:[[.101,.6237],[.102,.6184],[.1042,.6174],[.1106,.6256],[.1155,.6268],[.1187,.6248],[.1238,.6184],[.1282,.6169],[.1376,.6268],[.141,.6278],[.1453,.6246],[.1504,.6151],[.1557,.6124],[.1619,.6135],[.1728,.6214],[.1789,.624],[.1876,.6228],[.1973,.6151],[.1998,.6152],[.2008,.6178],[.1941,.6361],[.1871,.6501],[.1832,.6536],[.1799,.6529],[.1771,.6502],[.1642,.6265],[.1613,.6238],[.1577,.623],[.1543,.6246],[.1511,.6297],[.1506,.6457],[.1474,.6525],[.1446,.6526],[.1418,.6502],[.1327,.6352],[.1294,.6328],[.1257,.6324],[.1213,.6357],[.1137,.6514],[.1098,.6538],[.1068,.6502],[.1048,.6366]],h:[]},{o:[[-.0199,.6578],[-.0232,.6581],[-.0274,.6543],[-.0411,.628],[-.0427,.6222],[-.0416,.6199],[-.0375,.6211],[-.0293,.6282],[-.0232,.6297],[-.017,.6279],[-.0073,.6202],[-.0042,.6209],[-.0093,.6388],[-.0159,.6533]],h:[]},{o:[[.0646,.6617],[.0546,.6567],[.047,.6483],[.044,.6399],[.0451,.6309],[.0486,.6227],[.0569,.6152],[.0657,.6129],[.0775,.6135],[.0853,.6176],[.0923,.6266],[.0956,.6345],[.0948,.6408],[.0904,.6511],[.0841,.6576],[.0737,.662]],h:[[[.0654,.6542],[.072,.6542],[.0783,.6516],[.0833,.6471],[.0865,.6413],[.0868,.635],[.0844,.6288],[.0801,.6236],[.0742,.6204],[.0675,.6198],[.0611,.6217],[.056,.6259],[.0518,.6338],[.0517,.64],[.0546,.6459],[.0594,.651]]]},{o:[[.0146,.6626],[.011,.6605],[.0078,.655],[.0052,.621],[.0085,.6192],[.0185,.6241],[.0313,.6171],[.0327,.6204],[.0292,.6321],[.0306,.636],[.038,.6463],[.0373,.652],[.0334,.6574],[.0277,.661],[.0211,.6629]],h:[[[.0195,.6531],[.0231,.6536],[.0261,.6517],[.0267,.6466],[.0241,.6442],[.0204,.6439],[.0165,.6473],[.0168,.6507]]]},{o:[[-.098,.6656],[-.1063,.6621],[-.1142,.6539],[-.1182,.6458],[-.1183,.6366],[-.1136,.6264],[-.1052,.6185],[-.0966,.6155],[-.0873,.6159],[-.0771,.6205],[-.0714,.6273],[-.0681,.638],[-.0685,.6467],[-.0723,.6547],[-.0805,.6624],[-.0889,.6656]],h:[[[-.096,.658],[-.0894,.658],[-.0834,.655],[-.0779,.648],[-.076,.6416],[-.0768,.635],[-.0802,.6291],[-.0854,.6246],[-.0916,.6223],[-.0981,.6231],[-.1037,.6266],[-.1089,.6339],[-.1107,.6403],[-.1103,.6446],[-.1072,.6506],[-.1022,.6553]]]},{o:[[-.1502,.6648],[-.1548,.6606],[-.1568,.6545],[-.1557,.6249],[-.1526,.6227],[-.1461,.6282],[-.1427,.6284],[-.1331,.621],[-.1304,.6203],[-.1294,.6239],[-.133,.6356],[-.1318,.6395],[-.1253,.6478],[-.1246,.6515],[-.1255,.6556],[-.129,.661],[-.1345,.6643],[-.1436,.6658]],h:[[[-.144,.6565],[-.1405,.6573],[-.1364,.6543],[-.1363,.6509],[-.1386,.6482],[-.1439,.6478],[-.1463,.6503],[-.1464,.6537]]]},{o:[[-.1709,.6636],[-.1773,.6658],[-.1862,.6665],[-.1899,.6652],[-.1924,.6623],[-.1939,.6562],[-.1945,.628],[-.1924,.6232],[-.1891,.6242],[-.1852,.6339],[-.1825,.6373],[-.1705,.6433],[-.1645,.6497],[-.1636,.6537],[-.1646,.6576]],h:[[[-.1812,.6578],[-.1779,.6577],[-.1748,.6538],[-.1755,.6504],[-.1781,.6482],[-.1815,.6482],[-.1845,.6522],[-.1838,.6556]]]},{o:[[-.4703,1.2617],[-.4843,1.2624],[-.4975,1.2585],[-.5071,1.2522],[-.5143,1.243],[-.5203,1.2283],[-.5218,1.2146],[-.5172,1.1994],[-.5135,1.1936],[-.5079,1.1886],[-.5076,1.1899],[-.5168,1.2021],[-.5192,1.2085],[-.5197,1.2252],[-.5175,1.2341],[-.5081,1.2473],[-.4952,1.2572],[-.487,1.2604]],h:[]},{o:[[.5106,1.2702],[.4875,1.2716],[.4786,1.2697],[.4626,1.261],[.4558,1.2544],[.4491,1.245],[.4454,1.2367],[.4394,1.2172],[.4318,1.1739],[.4291,1.1456],[.4071,.9836],[.3989,.9406],[.3833,.8835],[.3691,.8429],[.3467,.7886],[.3254,.7436],[.2877,.6737],[.2837,.6684],[.2797,.6661],[.278,.668],[.278,.6739],[.2884,.716],[.2952,.7523],[.3021,.8106],[.3057,.8846],[.3042,.8906],[.3003,.8927],[.2977,.8909],[.2953,.8851],[.2716,.785],[.2402,.6708],[.2342,.6538],[.2319,.6506],[.2293,.6495],[.2263,.6528],[.2225,.6703],[.2165,.6761],[.2055,.6787],[.1536,.6832],[.0912,.6859],[-.097,.6892],[-.1668,.687],[-.2182,.6819],[-.2245,.6833],[-.2299,.6898],[-.2342,.7027],[-.2579,.7931],[-.2747,.8668],[-.2769,.8729],[-.2809,.8758],[-.2844,.8729],[-.2854,.8668],[-.2814,.7881],[-.2735,.7254],[-.2672,.6938],[-.2565,.6519],[-.2574,.6452],[-.2614,.6459],[-.2716,.6605],[-.3156,.745],[-.3385,.7966],[-.3615,.858],[-.3758,.9059],[-.3843,.9439],[-.3993,1.0428],[-.416,1.1753],[-.4241,1.216],[-.4318,1.2347],[-.4384,1.2442],[-.4509,1.2545],[-.4578,1.2563],[-.4428,1.243],[-.4344,1.2318],[-.4293,1.2217],[-.4225,1.1976],[-.4078,1.0815],[-.4045,1.0462],[-.3909,.9467],[-.3828,.9085],[-.3756,.8821],[-.3543,.8176],[-.3246,.7467],[-.2934,.6839],[-.2517,.6107],[-.2482,.5901],[-.2433,.5311],[-.2373,.492],[-.229,.4612],[-.2223,.4444],[-.213,.4262],[-.1979,.4032],[-.1931,.3831],[-.1883,.3705],[-.1633,.3319],[-.1501,.2977],[-.1457,.3508],[-.1432,.3595],[-.1393,.3642],[-.1355,.3657],[-.129,.3655],[-.0767,.3562],[-.0707,.3539],[-.0675,.349],[-.0681,.3402],[-.0713,.3269],[-.0806,.3038],[-.0859,.2865],[-.0986,.2649],[-.0997,.2586],[-.0939,.2368],[-.0931,.2103],[-.0908,.1917],[-.0838,.1701],[-.079,.1624],[-.0722,.1558],[-.0428,.1385],[-.038,.1311],[-.0377,.1272],[-.0393,.1238],[-.0425,.1216],[-.0488,.1213],[-.0574,.124],[-.0673,.1295],[-.0798,.1401],[-.1065,.1712],[-.0618,.0431],[-.056,-7e-4],[-.0647,-.0817],[-.0626,-.085],[-.0553,-.0851],[-.0516,-.0865],[-.0489,-.0895],[-.0478,-.0957],[-.0627,-.1455],[-.0665,-.1506],[-.0744,-.1554],[-.0761,-.1587],[-.1097,-.3524],[-.1183,-.4227],[-.1163,-.4245],[-.1156,-.4471],[-.1208,-.5305],[-.1227,-.5357],[-.1255,-.5354],[-.1274,-.5299],[-.129,-.5039],[-.1319,-.5284],[-.1277,-.6044],[-.1278,-.6287],[-.1295,-.6476],[-.1328,-.6658],[-.1365,-.6764],[-.1408,-.6815],[-.1493,-.685],[-.1506,-.6867],[-.1493,-.6889],[-.1461,-.69],[-.1326,-.6873],[-.1301,-.6894],[-.1289,-.6953],[-.1398,-.9008],[-.1388,-.915],[-.137,-.919],[-.1322,-.9236],[-.1109,-.9371],[-.0927,-.9461],[-.0648,-.9556],[-.0402,-.9612],[-.012,-.9638],[.0166,-.9625],[.0328,-.9602],[.0595,-.9539],[.0832,-.946],[.114,-.932],[.1298,-.9229],[.1347,-.9186],[.1375,-.913],[.1375,-.9016],[.1208,-.7033],[.1237,-.6925],[.1282,-.6879],[.1319,-.6868],[.1355,-.6879],[.139,-.6928],[.1421,-.7135],[.1484,-.7915],[.1513,-.8784],[.1601,-.9701],[.1639,-.9919],[.1673,-.9877],[.1695,-.9815],[.169,-.9604],[.1519,-.7279],[.144,-.6611],[.1428,-.6589],[.1336,-.6743],[.1275,-.6811],[.1217,-.6838],[.1177,-.6834],[.1127,-.6798],[.1093,-.6741],[.1059,-.6633],[.1037,-.6495],[.1022,-.5988],[.1068,-.5299],[.1068,-.4836],[.1023,-.4341],[.0855,-.3336],[.0864,-.3278],[.0883,-.3266],[.0912,-.33],[.0987,-.3486],[.1091,-.3853],[.1047,-.3513],[.1007,-.336],[.0996,-.3202],[.0667,-.1319],[.0655,-.1302],[.0638,-.1314],[.0554,-.1441],[.0491,-.1506],[.0434,-.1519],[.04,-.15],[.0364,-.1446],[.0235,-.1035],[.0226,-.0925],[.0255,-.0872],[.0309,-.0852],[.056,-.0928],[.0591,-.0927],[.0606,-.0906],[.0552,-.0408],[.0521,-.0377],[.0445,-.0378],[.0409,-.0364],[.0388,-.0333],[.0387,-.027],[.0518,.009],[.06,.0497],[.1524,.3143],[.1529,.3181],[.1502,.3298],[.1501,.3603],[.1574,.3867],[.1616,.4167],[.1758,.4402],[.1818,.4471],[.2269,.4738],[.2454,.4879],[.2595,.5012],[.2755,.5215],[.2863,.5439],[.29,.5643],[.288,.5828],[.2818,.5974],[.268,.616],[.2672,.6222],[.2706,.6304],[.2888,.6595],[.3098,.6973],[.3473,.7722],[.37,.8264],[.3908,.8862],[.4046,.9392],[.4116,.9778],[.4264,1.0915],[.4362,1.1828],[.4443,1.2234],[.4519,1.2423],[.4606,1.2534],[.4752,1.2651],[.4902,1.2701],[.5015,1.2703],[.5162,1.2645],[.5264,1.2547],[.5354,1.2413],[.5335,1.249],[.5274,1.2586],[.5186,1.2661]],h:[[[.0808,.1916],[.0853,.1885],[.0863,.1823],[.0839,.1763],[.0796,.1736],[.0759,.1768],[.0747,.1832],[.0763,.1893]],[[-.067,.313],[-.0616,.3134],[-.0548,.3079],[-.0016,.2492],[.0131,.2283],[.0229,.2055],[.027,.1778],[.0307,.1646],[.0462,.1298],[.0462,.1261],[.044,.1233],[.0402,.1218],[-.0036,.1215],[-.0215,.1231],[-.0266,.1269],[-.0338,.1408],[-.0382,.146],[-.0644,.1595],[-.0756,.1712],[-.0811,.1837],[-.0839,.1947],[-.086,.2135],[-.0865,.2377],[-.0904,.2579],[-.089,.2644],[-.0795,.2826],[-.0717,.3063]],[[.0952,.3634],[.0992,.3643],[.1032,.3634],[.1084,.357],[.1094,.3442],[.1084,.3402],[.1062,.3377],[.1029,.3378],[.0996,.3401],[.0915,.3513],[.0903,.3554],[.0909,.3593]],[[.1479,.409],[.1512,.4038],[.1516,.397],[.1489,.3835],[.1435,.3711],[.1388,.3666],[.1346,.3651],[.1231,.3645],[.1173,.3663],[.1149,.3692],[.1148,.3729],[.1242,.3841],[.132,.4026],[.1405,.4095],[.1443,.4103]],[[-.1851,.4089],[-.1817,.4105],[-.1777,.4101],[-.172,.4068],[-.1674,.4017],[-.1618,.3845],[-.1542,.371],[-.1557,.3664],[-.1616,.3648],[-.171,.3651],[-.1751,.3666],[-.1798,.371],[-.1846,.3812],[-.1877,.3946],[-.188,.4036]],[[.2017,.53],[.2025,.5247],[.2012,.5181],[.1878,.4796],[.1742,.4509],[.1583,.4259],[.1533,.4217],[.1384,.4164],[.1309,.4115],[.125,.4047],[.1172,.389],[.0981,.3734],[.0834,.368],[.077,.3689],[.0712,.3722],[.0668,.3792],[.07,.387],[.0932,.4071],[.1307,.4446],[.1702,.4919],[.1931,.5264],[.1977,.5306]],[[.2367,.596],[.2426,.5929],[.2495,.5867],[.2557,.5746],[.2568,.5632],[.2529,.5403],[.2445,.5241],[.2332,.5117],[.2162,.4993],[.2102,.4968],[.2064,.4971],[.204,.4995],[.2038,.5054],[.2121,.5363],[.2214,.5791],[.2276,.5934],[.2327,.5964]],[[.2439,.6207],[.2537,.6106],[.262,.6078],[.2678,.6042],[.2777,.5913],[.2809,.5828],[.2828,.5714],[.2823,.557],[.2799,.5457],[.2735,.5312],[.2647,.5177],[.2414,.4931],[.2091,.4704],[.1991,.4652],[.1935,.4646],[.1911,.4666],[.1907,.4701],[.195,.4775],[.2022,.4831],[.2241,.4955],[.2408,.5084],[.2514,.5211],[.2594,.5374],[.2641,.56],[.2637,.574],[.2577,.5886],[.2362,.6089],[.2352,.6129],[.2371,.6186],[.2403,.6207]],[[-.2417,.6672],[-.2371,.6672],[-.2335,.6625],[-.2083,.5801],[-.1965,.5507],[-.1766,.5125],[-.1503,.4721],[-.1226,.4371],[-.0935,.4051],[-.0584,.3727],[-.056,.3673],[-.0586,.3628],[-.0671,.3614],[-.0879,.3643],[-.1263,.3718],[-.1438,.3768],[-.1496,.3802],[-.1541,.3852],[-.16,.4023],[-.1668,.4114],[-.1788,.4173],[-.1968,.4185],[-.2019,.4222],[-.2071,.4296],[-.2193,.4539],[-.2272,.4775],[-.2317,.4977],[-.2366,.5299],[-.2406,.5768],[-.2387,.5827],[-.2317,.5899],[-.2306,.5955],[-.2442,.6409],[-.2447,.66]],[[-.2222,.666],[-.221,.67],[-.2183,.6732],[-.2078,.6769],[-.1655,.6809],[-.1221,.6823],[-.0414,.6823],[.0798,.6798],[.1423,.6773],[.204,.6727],[.2142,.6689],[.2168,.6655],[.2187,.6591],[.2194,.6398],[.2171,.6041],[.2139,.5908],[.2019,.5639],[.1852,.5342],[.1649,.5035],[.1304,.4615],[.0867,.4172],[.054,.3901],[.0461,.3855],[.006,.3821],[-.0295,.3735],[-.036,.3731],[-.0421,.3754],[-.0496,.381],[-.098,.427],[-.1376,.4741],[-.1608,.5085],[-.1811,.5441],[-.193,.571],[-.2085,.6159],[-.2215,.6594]],[[-.2671,.7759],[-.2636,.7731],[-.2605,.765],[-.2417,.692],[-.2413,.6833],[-.2432,.6798],[-.2465,.6779],[-.2518,.6792],[-.2554,.6842],[-.2643,.7221],[-.2699,.7662],[-.2696,.7727]],[[.2872,.7942],[.2891,.7926],[.29,.7887],[.2898,.7769],[.28,.7173],[.2594,.6401],[.2555,.6322],[.2524,.6296],[.2487,.629],[.2452,.6305],[.2429,.6337],[.2427,.6423],[.2652,.7211],[.2818,.7853],[.284,.7914]]]}],bodyRed:[{o:[[.1998,.5296],[.1972,.529],[.1943,.5263],[.1714,.4919],[.1335,.4463],[.0926,.4052],[.0711,.3868],[.0687,.3831],[.0681,.3791],[.0696,.3754],[.0726,.3724],[.0786,.3696],[.0829,.3693],[.0977,.3744],[.1167,.39],[.1244,.4058],[.1304,.4125],[.1381,.4174],[.1529,.4227],[.1579,.4269],[.1725,.45],[.1863,.4786],[.2003,.5194],[.2014,.5257]],h:[]},{o:[[.2433,.6195],[.2399,.6193],[.2373,.6167],[.2364,.6129],[.2374,.609],[.259,.5886],[.2649,.574],[.2653,.5599],[.2606,.5373],[.255,.5249],[.2453,.5117],[.2272,.4965],[.1978,.4788],[.1924,.4719],[.1919,.4683],[.1935,.466],[.1987,.4663],[.2088,.4713],[.2429,.4956],[.2656,.5206],[.273,.5323],[.2791,.5469],[.2812,.5583],[.2816,.5703],[.2799,.5819],[.2768,.5904],[.2673,.6034],[.253,.6096]],h:[]},{o:[[.0647,.6529],[.059,.6494],[.0547,.6442],[.0526,.6382],[.0536,.6321],[.0569,.6264],[.0619,.6224],[.0683,.6209],[.0748,.6219],[.0787,.6239],[.083,.6287],[.0855,.6347],[.0853,.6409],[.0824,.6466],[.0775,.6509],[.0713,.6532]],h:[]},{o:[[-.0945,.6571],[-.1008,.655],[-.106,.6505],[-.1091,.6446],[-.1094,.6402],[-.1076,.6338],[-.1039,.6282],[-.0985,.6245],[-.092,.6234],[-.0858,.6256],[-.0806,.6301],[-.0775,.6361],[-.0771,.6406],[-.0786,.6471],[-.0824,.6526],[-.0879,.6562]],h:[]},{o:[[-.2405,.6664],[-.2425,.6641],[-.2435,.66],[-.243,.6409],[-.2294,.5954],[-.2304,.5896],[-.2374,.5824],[-.2394,.5767],[-.2356,.5321],[-.2266,.4796],[-.2189,.4559],[-.207,.4314],[-.202,.4239],[-.1972,.42],[-.1793,.4187],[-.1671,.4129],[-.1598,.4042],[-.1528,.3852],[-.1442,.3782],[-.129,.3736],[-.0883,.3655],[-.0676,.3627],[-.0593,.3638],[-.0574,.3666],[-.059,.3718],[-.0957,.406],[-.1231,.4362],[-.1507,.4713],[-.1774,.5116],[-.2002,.556],[-.2115,.5855],[-.2336,.6595],[-.2365,.665]],h:[]},{o:[[-.221,.6659],[-.2202,.6594],[-.2073,.6158],[-.1918,.5709],[-.1798,.5441],[-.1595,.5085],[-.1363,.474],[-.0967,.4269],[-.05,.3825],[-.0426,.3769],[-.0365,.3744],[-.03,.3745],[.0078,.3836],[.0457,.3866],[.0536,.391],[.0863,.4182],[.1284,.4607],[.1644,.5045],[.1834,.5332],[.2001,.563],[.2123,.5898],[.2161,.6053],[.2182,.6411],[.2172,.6602],[.2136,.6679],[.2034,.6715],[.1417,.6761],[.0792,.6786],[-.0421,.6811],[-.1228,.6811],[-.1662,.6796],[-.2085,.6755],[-.2169,.6728],[-.2197,.6699]],h:[[[.1056,.6503],[.1087,.6548],[.1131,.6538],[.1221,.6366],[.1247,.6341],[.128,.6338],[.1327,.637],[.1419,.6519],[.145,.654],[.1481,.6536],[.1517,.6468],[.1528,.6287],[.1549,.6256],[.1582,.6243],[.1615,.6254],[.1641,.6284],[.1771,.6519],[.1802,.6544],[.1837,.6548],[.188,.6512],[.2016,.6205],[.2015,.6151],[.1976,.6137],[.1879,.6214],[.1794,.6228],[.1732,.6205],[.1624,.6125],[.1541,.6115],[.149,.615],[.144,.6244],[.1397,.6264],[.1288,.6156],[.1238,.6167],[.1174,.6244],[.1143,.6256],[.1114,.6245],[.1061,.6168],[.1032,.6161],[.1007,.618],[.0997,.6237],[.1035,.6366]],[[-.0245,.6589],[-.0192,.6588],[-.0141,.6522],[-.0032,.6248],[-.0027,.6212],[-.0041,.6189],[-.0085,.6196],[-.0167,.6265],[-.0227,.6285],[-.0288,.6272],[-.0386,.619],[-.0418,.6185],[-.0437,.6205],[-.0437,.624],[-.0404,.6322],[-.0287,.6544]],[[.0631,.6624],[.0722,.6634],[.083,.6597],[.0913,.6516],[.0959,.6412],[.0968,.6349],[.0936,.6269],[.0867,.6175],[.079,.6127],[.0672,.6116],[.0581,.6134],[.049,.6204],[.0446,.6282],[.0427,.6372],[.0446,.6461],[.0532,.6569]],[[.0132,.6633],[.0196,.6643],[.0282,.662],[.0355,.6566],[.0389,.6509],[.0389,.6452],[.0307,.633],[.0306,.629],[.0342,.6194],[.032,.6159],[.0287,.6163],[.019,.6229],[.0089,.6179],[.0057,.6182],[.0038,.6207],[.0066,.655],[.0097,.6608]],[[-.0995,.6664],[-.0904,.667],[-.0797,.6632],[-.0729,.657],[-.0674,.6471],[-.0668,.6384],[-.07,.6275],[-.0757,.6204],[-.0857,.615],[-.0974,.6144],[-.1059,.6178],[-.1145,.6259],[-.1194,.6362],[-.1195,.6454],[-.1169,.6517],[-.1095,.6608]],[[-.1496,.6662],[-.143,.6669],[-.1339,.6654],[-.1283,.662],[-.1246,.6565],[-.1237,.6485],[-.1317,.6365],[-.1316,.6326],[-.1281,.6228],[-.1298,.619],[-.1328,.6195],[-.1423,.627],[-.1454,.6269],[-.1522,.6214],[-.155,.6219],[-.1569,.6247],[-.1577,.6566],[-.1548,.6625]],[[-.1723,.6656],[-.1638,.6584],[-.1624,.6546],[-.1629,.6506],[-.1683,.6436],[-.182,.6363],[-.1884,.623],[-.1923,.6217],[-.1953,.6259],[-.1961,.6327],[-.1951,.6562],[-.1937,.6625],[-.1912,.6657],[-.1856,.6678]]]}],bodyYellow:[{o:[[-.1373,-.5709],[-.1495,-.6716],[-.147,-.6749],[-.1441,-.674],[-.1406,-.6691],[-.1365,-.6487],[-.1351,-.6297],[-.135,-.5977]],h:[]},{o:[[.1055,-.4031],[.1051,-.409],[.1088,-.4343],[.1143,-.4932],[.1142,-.525],[.1097,-.5745],[.1085,-.6277],[.1118,-.6606],[.1166,-.6729],[.1209,-.6758],[.1274,-.672],[.1334,-.6624],[.139,-.6476],[.1405,-.634],[.1152,-.4341],[.1098,-.4119]],h:[]},{o:[[.033,-.0931],[.0297,-.0964],[.0306,-.1049],[.0407,-.1376],[.0436,-.1426],[.0463,-.1433],[.052,-.1381],[.0613,-.1223],[.0634,-.1159],[.0627,-.107],[.0609,-.1034],[.0559,-.1001],[.0389,-.0939]],h:[]},{o:[[-.0586,-.0934],[-.0635,-.0944],[-.0666,-.0991],[-.0726,-.1379],[-.0724,-.1414],[-.071,-.1428],[-.0669,-.1378],[-.0563,-.1031],[-.0556,-.0969]],h:[]},{o:[[.0515,-.0122],[.0468,-.0235],[.0464,-.0272],[.048,-.0292],[.0518,-.0279],[.053,-.0246]],h:[]}],geo:{ethiopia:[[{o:[[-.2626,.3449],[-.2681,.3346],[-.274,.3034],[-.2864,.2775],[-.2935,.247],[-.2986,.2426],[-.3149,.2385],[-.323,.2338],[-.3468,.195],[-.3599,.1804],[-.3688,.1428],[-.3718,.1208],[-.375,.1147],[-.3805,.1117],[-.3938,.1143],[-.4006,.113],[-.4061,.1085],[-.4111,.1003],[-.4137,.0913],[-.4139,.07],[-.4229,.0479],[-.4284,.0269],[-.4264,-.0235],[-.4291,-.0379],[-.4353,-.0448],[-.4441,-.0482],[-.468,-.0457],[-.4842,-.0491],[-.4974,-.0813],[-.4964,-.0854],[-.4915,-.0896],[-.4588,-.0979],[-.4422,-.1077],[-.4353,-.1147],[-.4284,-.1274],[-.4189,-.1389],[-.3878,-.1671],[-.3811,-.1797],[-.3663,-.2227],[-.3578,-.2373],[-.3463,-.2498],[-.325,-.2536],[-.316,-.2607],[-.3144,-.2914],[-.3028,-.3098],[-.2974,-.3143],[-.288,-.3164],[-.2473,-.3181],[-.2356,-.3212],[-.1582,-.3715],[-.1282,-.3738],[-.0751,-.3829],[-.0678,-.3829],[-.0614,-.38],[-.0419,-.3575],[-.0341,-.3515],[.0095,-.3321],[.0211,-.3326],[.039,-.3457],[.0478,-.3494],[.0899,-.3464],[.1084,-.3349],[.1514,-.3263],[.1575,-.3225],[.1738,-.3047],[.2061,-.2893],[.2321,-.2832],[.2852,-.2853],[.299,-.2814],[.3726,-.2014],[.4885,-.0862],[.4901,-.0805],[.4861,-.0771],[.428,-.0743],[.244,-.0128],[.2333,-.0075],[.1981,.0196],[.1875,.033],[.1793,.0477],[.1585,.072],[.1537,.0803],[.1472,.1003],[.1545,.1174],[.1531,.1251],[.1474,.1288],[.1379,.1302],[.0971,.1239],[.0909,.1262],[.0881,.1297],[.0844,.159],[.0859,.1684],[.1186,.2144],[.1217,.2232],[.1207,.23],[.1125,.2419],[.0941,.258],[.0805,.2781],[.0492,.3016],[.0304,.3271],[.0171,.3384],[-5e-4,.3458],[-.0189,.3575],[-.0578,.3634],[-.0795,.3623],[-.0969,.368],[-.1167,.3607],[-.1358,.359],[-.1527,.3725],[-.1718,.3809],[-.1786,.3763],[-.1899,.3501],[-.196,.3445],[-.1999,.345],[-.21,.3545],[-.2163,.3571],[-.223,.3558],[-.2334,.3501],[-.2521,.35]],h:[]}],[{o:[[-.2121,.2661],[-.2211,.2527],[-.2316,.2209],[-.2402,.2065],[-.2562,.1917],[-.2822,.1765],[-.3038,.1502],[-.3116,.1328],[-.3244,.0864],[-.3322,.0741],[-.3505,.0549],[-.3564,.0455],[-.3663,.0192],[-.3708,-.0377],[-.3814,-.0787],[-.3801,-.087],[-.3757,-.0951],[-.3453,-.1283],[-.335,-.1422],[-.312,-.1913],[-.289,-.2104],[-.2763,-.2255],[-.2695,-.2382],[-.2632,-.2582],[-.2567,-.266],[-.2151,-.2818],[-.1768,-.308],[-.1478,-.3247],[-.1342,-.3279],[-.0906,-.3307],[-.0824,-.3275],[-.0448,-.3013],[-.0173,-.2864],[.0027,-.2785],[.0293,-.2741],[.0694,-.2764],[.1122,-.2633],[.1432,-.2456],[.1722,-.2345],[.2216,-.2225],[.2657,-.2169],[.2755,-.2103],[.3073,-.1779],[.3482,-.1315],[.3517,-.1233],[.3446,-.1167],[.2512,-.0873],[.2133,-.0726],[.1945,-.0619],[.1479,-.0255],[.0866,.051],[.0512,.0685],[.0261,.0884],[.0116,.1106],[.0012,.145],[-.0013,.1667],[.0014,.2086],[-3e-4,.2197],[-.0288,.2589],[-.0448,.2736],[-.0643,.2826],[-.103,.2868],[-.1438,.2831],[-.1729,.2738],[-.2036,.271]],h:[]}],[{o:[[-.3317,.0156],[-.3449,-.0666],[-.3451,-.0778],[-.3405,-.0878],[-.3089,-.1287],[-.2912,-.1675],[-.2601,-.2019],[-.2362,-.2415],[-.2023,-.2568],[-.1558,-.2881],[-.132,-.2994],[-.1101,-.302],[-.0962,-.3004],[-.0359,-.2654],[.0016,-.25],[.0226,-.2445],[.0672,-.241],[.081,-.2382],[.0966,-.2323],[.1276,-.2135],[.1517,-.2032],[.2474,-.1787],[.2586,-.1706],[.2782,-.1485],[.2817,-.1421],[.278,-.1365],[.2235,-.1156],[.1954,-.1023],[.1771,-.0902],[.1271,-.0492],[.0681,.0239],[.0231,.0507],[-.0071,.0766],[-.0186,.0949],[-.0295,.1266],[-.0339,.1557],[-.0326,.1929],[-.0351,.2066],[-.0537,.2318],[-.0612,.2377],[-.0721,.2424],[-.0935,.2464],[-.1104,.2462],[-.1707,.2361],[-.1826,.2308],[-.198,.2],[-.2087,.1863],[-.2267,.1688],[-.2582,.1461],[-.2698,.1338],[-.2773,.1189],[-.2926,.071],[-.3046,.0528],[-.3241,.0304]],h:[]}],[{o:[[-.0944,.2046],[-.1365,.2013],[-.1474,.1987],[-.1691,.1754],[-.2358,.1209],[-.2443,.1068],[-.2624,.0574],[-.3015,.0078],[-.3142,-.0614],[-.3117,-.0746],[-.2845,-.1148],[-.2682,-.1516],[-.2427,-.182],[-.2186,-.2174],[-.2116,-.2226],[-.186,-.2348],[-.1348,-.2674],[-.1239,-.2722],[-.1125,-.2744],[-.0992,-.2715],[-.0445,-.2416],[.0128,-.2175],[.0291,-.2132],[.0778,-.206],[.1295,-.1748],[.1496,-.1671],[.1979,-.1535],[.2061,-.1478],[.2024,-.144],[.1699,-.1256],[.1216,-.0861],[.102,-.0668],[.0521,-.0028],[-.0041,.0342],[-.0358,.0626],[-.0482,.0832],[-.0628,.1237],[-.0698,.1569],[-.0716,.1928],[-.0806,.2019]],h:[]}],[{o:[[-.115,.1607],[-.1566,.1383],[-.1996,.1114],[-.2103,.1021],[-.2172,.09],[-.2346,.0455],[-.2748,-.0045],[-.2788,-.0181],[-.2845,-.0538],[-.2813,-.067],[-.2603,-.1021],[-.2468,-.1353],[-.2048,-.1923],[-.1961,-.1997],[-.175,-.2103],[-.1298,-.2386],[-.1194,-.2436],[-.1111,-.2451],[-.0206,-.2054],[.0156,-.1867],[.0724,-.1741],[.1203,-.1424],[.1241,-.1359],[.1192,-.128],[.0855,-.0935],[.034,-.0276],[-.0255,.0138],[-.064,.05],[-.0765,.0732],[-.1071,.1531],[-.1111,.1593]],h:[]}],[{o:[[-.1282,.1115],[-.172,.0917],[-.1847,.0823],[-.2083,.031],[-.2474,-.0149],[-.2521,-.0284],[-.2549,-.0472],[-.2526,-.0583],[-.2363,-.0901],[-.2248,-.1216],[-.1905,-.1691],[-.182,-.1766],[-.1198,-.2121],[-.1113,-.2138],[-.0983,-.2106],[-.0366,-.1849],[.0158,-.1551],[.061,-.1459],[.0702,-.1396],[.0732,-.1309],[.07,-.1233],[.0467,-.0892],[.0173,-.0527],[-.0455,-.0062],[-.0877,.0343],[-.0978,.0508],[-.1189,.1038],[-.1236,.11]],h:[]}],[{o:[[-.1429,.068],[-.1504,.0652],[-.157,.0596],[-.179,.0177],[-.2153,-.0216],[-.2214,-.0343],[-.2221,-.0456],[-.2022,-.1066],[-.1755,-.1443],[-.167,-.1521],[-.1154,-.1812],[-.1071,-.1819],[-.0964,-.1787],[-.0532,-.1583],[-.008,-.1301],[.0235,-.1178],[.0263,-.1138],[.0198,-.1016],[-.0021,-.0752],[-.0656,-.0243],[-.1079,.0166],[-.1195,.0325],[-.1337,.0641],[-.1377,.0674]],h:[]}]],kenya:[[{o:[[-.3447,.4673],[-.3653,.4546],[-.391,.4294],[-.3969,.4215],[-.3978,.4126],[-.3915,.3895],[-.387,.381],[-.3787,.372],[-.3622,.3625],[-.3578,.3571],[-.3568,.3506],[-.36,.3344],[-.3554,.3132],[-.3393,.2838],[-.3252,.271],[-.311,.2434],[-.3098,.2226],[-.3033,.2022],[-.3002,.1802],[-.3002,.1599],[-.3028,.1507],[-.3156,.1301],[-.3221,.1123],[-.3436,.0976],[-.3503,.0909],[-.3606,.0695],[-.3866,.0404],[-.3945,.0179],[-.4091,-.0045],[-.4102,-.0139],[-.4065,-.0352],[-.4119,-.0843],[-.4088,-.1164],[-.402,-.1224],[-.3699,-.1384],[-.0322,-.3277],[-.0245,-.3364],[-.0217,-.348],[-.022,-.355],[-.0279,-.3679],[-.0282,-.3743],[-.0076,-.3976],[.1238,-.4922],[.135,-.4956],[.1537,-.4911],[.1609,-.4844],[.169,-.4723],[.1827,-.4366],[.1974,-.4143],[.2095,-.3753],[.2288,-.3505],[.2353,-.33],[.2359,-.308],[.2406,-.2945],[.2474,-.2879],[.2579,-.2821],[.282,-.2777],[.2903,-.2729],[.2971,-.2661],[.3034,-.2537],[.3111,-.2464],[.3145,-.2315],[.3244,-.2259],[.3536,-.2154],[.3644,-.2047],[.3732,-.1904],[.3737,-.1835],[.3711,-.1769],[.3208,-.1098],[.3182,-.1006],[.3165,-.0315],[.3166,.2631],[.3184,.2727],[.3222,.2789],[.3558,.3134],[.3983,.3733],[.4028,.3816],[.4021,.3877],[.3969,.3914],[.3897,.3925],[.3603,.389],[.3361,.3902],[.3277,.3949],[.3016,.4173],[.2907,.4198],[.2618,.4088],[.2057,.3822],[.1992,.3755],[.1909,.3609],[.1719,.3414],[.1614,.3379],[.1204,.3446],[.1001,.3455],[.0677,.3547],[.0484,.3535],[.0215,.3566],[-.0961,.4344],[-.1149,.4391],[-.1879,.4413],[-.1964,.4453],[-.2097,.4581],[-.2188,.4605],[-.2324,.4607],[-.2401,.469],[-.245,.4863],[-.2587,.495],[-.2846,.4907]],h:[]}],[{o:[[-.2942,.4305],[-.3158,.4167],[-.3192,.4119],[-.3195,.4067],[-.3051,.3782],[-.2978,.329],[-.2619,.2741],[-.255,.2589],[-.2482,.1982],[-.2472,.1482],[-.2508,.1266],[-.2596,.1044],[-.2682,.0744],[-.2765,.0629],[-.2971,.0438],[-.3202,.0126],[-.3272,-0],[-.335,-.027],[-.3361,-.0596],[-.3346,-.0675],[-.3259,-.0755],[-.2849,-.0941],[-.197,-.1253],[-.1573,-.148],[-.1285,-.171],[-.086,-.2137],[-.0284,-.2492],[-6e-4,-.2736],[.0119,-.2891],[.0202,-.3037],[.0332,-.3497],[.0416,-.3625],[.1086,-.3982],[.1168,-.4007],[.1246,-.3993],[.1404,-.3852],[.1582,-.3539],[.1817,-.3249],[.1933,-.2884],[.2027,-.2718],[.2235,-.2552],[.2642,-.2371],[.2703,-.2304],[.2863,-.2041],[.3124,-.1847],[.3163,-.1794],[.313,-.1688],[.286,-.1285],[.2799,-.1104],[.2752,-.0219],[.2601,.101],[.2622,.1335],[.2738,.2165],[.278,.2871],[.286,.307],[.3087,.3376],[.3086,.3456],[.3013,.3531],[.2896,.3605],[.2814,.3618],[.2706,.359],[.2381,.3448],[.1923,.3039],[.1816,.2987],[.1699,.296],[.1553,.2958],[.0943,.3018],[.0614,.3077],[.0157,.3103],[.0016,.3135],[-.0114,.3195],[-.0626,.3517],[-.1208,.3923],[-.1348,.3958],[-.2011,.4043],[-.2297,.415],[-.2555,.4201],[-.2801,.4329],[-.286,.4333]],h:[]}],[{o:[[-.2739,.3859],[-.2765,.3827],[-.2768,.3751],[-.2705,.3394],[-.232,.2856],[-.2241,.2656],[-.2123,.1775],[-.2112,.1448],[-.2141,.1124],[-.2316,.0576],[-.2447,.0347],[-.2714,.0084],[-.2886,-.0129],[-.2955,-.0331],[-.2936,-.0484],[-.2861,-.0563],[-.2674,-.0666],[-.1876,-.0924],[-.1619,-.1051],[-.1416,-.1186],[-.1148,-.1413],[-.0685,-.187],[-.0094,-.2245],[.0167,-.247],[.0323,-.2662],[.0434,-.2849],[.0502,-.3002],[.0595,-.3323],[.0669,-.3437],[.0763,-.3502],[.0978,-.3602],[.1079,-.3634],[.1131,-.3626],[.1187,-.3576],[.152,-.3127],[.1663,-.2721],[.1752,-.258],[.1859,-.2479],[.2001,-.2385],[.2472,-.2172],[.278,-.1718],[.2761,-.1621],[.2588,-.1334],[.2523,-.1102],[.249,-.0248],[.2304,.0941],[.2317,.132],[.2471,.2213],[.2508,.2895],[.256,.3187],[.249,.3148],[.2041,.2767],[.1912,.2705],[.1704,.2649],[.149,.2648],[.0587,.2766],[.0145,.2804],[-.0097,.2845],[-.023,.2897],[-.1311,.3586],[-.1937,.368],[-.2193,.3748],[-.248,.3857]],h:[]}],[{o:[[-.2296,.3359],[-.2055,.3043],[-.1982,.2892],[-.1858,.2219],[-.166,.1577],[-.1634,.1179],[-.166,.1009],[-.1705,.09],[-.1889,.0679],[-.2013,.042],[-.2166,.0174],[-.2536,-.0218],[-.2577,-.0293],[-.2572,-.0358],[-.2496,-.0419],[-.2364,-.0468],[-.1679,-.0624],[-.1505,-.0702],[-.1342,-.081],[-.0532,-.1634],[-.0313,-.1792],[.0127,-.2039],[.0356,-.2233],[.0551,-.2462],[.0712,-.2731],[.0774,-.2861],[.0883,-.3198],[.0953,-.3259],[.1018,-.3248],[.1235,-.3],[.1386,-.2598],[.148,-.2457],[.1749,-.2242],[.2279,-.1979],[.2382,-.1858],[.245,-.1714],[.2449,-.1631],[.2339,-.1375],[.2252,-.1049],[.2196,-.0244],[.201,.0919],[.2017,.1273],[.2151,.2148],[.2158,.2434],[.2098,.2451],[.1768,.2348],[.1579,.233],[.018,.2476],[-.021,.2534],[-.041,.2612],[-.1359,.3191],[-.1473,.3216],[-.1891,.3231]],h:[]}],[{o:[[-.1588,.2844],[-.1626,.2795],[-.1628,.2713],[-.1532,.2342],[-.1426,.2127],[-.1164,.1719],[-.1082,.152],[-.0987,.0991],[-.0973,.0664],[-.0992,.0543],[-.1032,.0458],[-.1241,.0231],[-.1346,.015],[-.1566,.0065],[-.1667,2e-4],[-.178,-.0116],[-.1801,-.0192],[-.1732,-.0228],[-.1356,-.0285],[-.1171,-.039],[-.1054,-.0518],[-.0678,-.106],[-.0487,-.129],[-.0217,-.1507],[.0184,-.1725],[.0402,-.1879],[.0711,-.2209],[.0957,-.256],[.1015,-.259],[.1142,-.2388],[.1264,-.2267],[.1546,-.2074],[.2056,-.1813],[.2139,-.174],[.2169,-.1665],[.2156,-.1559],[.2003,-.103],[.1944,-.0563],[.1693,.078],[.1688,.1082],[.1788,.1841],[.1778,.1981],[.1724,.2014],[.1152,.2088],[.0669,.2104],[.0195,.2081],[-.0471,.2149],[-.06,.221],[-.1393,.2793],[-.1496,.2843]],h:[]}],[{o:[[-.0608,.1498],[-.0678,.1454],[-.0712,.1386],[-.0674,.0851],[-.0678,.0544],[-.0716,.0352],[-.0828,.0091],[-.0834,4e-4],[-.0531,-.069],[-.037,-.0959],[-.0142,-.1183],[.0444,-.158],[.0831,-.1978],[.0923,-.2036],[.1004,-.2037],[.109,-.2007],[.1795,-.1655],[.1874,-.1561],[.187,-.1435],[.1764,-.1067],[.1682,-.0609],[.159,-.0259],[.1484,.0059],[.1328,.0434],[.1276,.0646],[.128,.0895],[.1426,.1532],[.1434,.1618],[.1417,.1669],[.1314,.172],[.1077,.1737],[.0686,.1689],[.0246,.1565],[-.0304,.1569]],h:[]}],[{o:[[-.0335,.1035],[-.0384,.1002],[-.0418,.0931],[-.0443,.0509],[-.0518,.0095],[-.0281,-.0521],[-.0153,-.0752],[.0012,-.0933],[.0438,-.1271],[.0869,-.1675],[.0951,-.1688],[.1358,-.1567],[.1503,-.1495],[.1556,-.1435],[.1566,-.1336],[.1398,-.0532],[.1256,-.0177],[.0943,.034],[.0846,.0585],[.0821,.0804],[.0875,.1106],[.0869,.1169],[.0835,.1191],[.0756,.119],[.031,.1087],[-.0173,.1067]],h:[]}]],colombia:[[{o:[[.0777,.4981],[.0521,.4857],[.0417,.4702],[.0345,.4637],[.0104,.4533],[-.022,.4316],[-.0364,.429],[-.0634,.4323],[-.0703,.4312],[-.0752,.4267],[-.0831,.4097],[-.0879,.4066],[-.0989,.4135],[-.1078,.4164],[-.1148,.4157],[-.1211,.4123],[-.1466,.3928],[-.1526,.3853],[-.1589,.3649],[-.16,.329],[-.162,.323],[-.1856,.313],[-.2036,.2903],[-.2307,.2701],[-.2324,.2643],[-.2295,.2508],[-.2315,.2452],[-.2383,.2458],[-.26,.2651],[-.2635,.2667],[-.2664,.2656],[-.2666,.2579],[-.2573,.2386],[-.2581,.2297],[-.2682,.2137],[-.2865,.2064],[-.2926,.1916],[-.291,.1848],[-.2805,.1659],[-.2677,.1505],[-.2653,.1438],[-.2679,.125],[-.2597,.1008],[-.2685,.0832],[-.2643,.0673],[-.2613,.035],[-.2662,-9e-4],[-.264,-.0073],[-.2555,-.0184],[-.2553,-.0248],[-.2741,-.053],[-.2914,-.0842],[-.3113,-.0905],[-.3254,-.0917],[-.333,-.0973],[-.3414,-.1119],[-.3404,-.1323],[-.3536,-.1402],[-.3575,-.1476],[-.3537,-.1558],[-.3394,-.1701],[-.3088,-.1899],[-.2823,-.2007],[-.2608,-.2229],[-.2354,-.23],[-.223,-.2312],[-.2133,-.2298],[-.2016,-.2224],[-.1949,-.2223],[-.1864,-.2266],[-.1708,-.2389],[-.1465,-.2488],[-.1305,-.2515],[-.1113,-.2612],[-.0906,-.2786],[-.0785,-.3016],[-.0455,-.3211],[-.0402,-.3262],[-.0303,-.3473],[-.0158,-.3581],[-.0112,-.3793],[-.0048,-.3859],[.0044,-.3886],[.0342,-.3908],[.0459,-.3884],[.0699,-.3779],[.0771,-.3783],[.0946,-.3853],[.1175,-.3804],[.1245,-.382],[.1564,-.3987],[.1653,-.4067],[.1665,-.4154],[.1403,-.4588],[.1371,-.4694],[.1428,-.4752],[.1582,-.4788],[.1683,-.4888],[.1741,-.4909],[.1797,-.4855],[.1855,-.4595],[.208,-.3344],[.2092,-.3194],[.208,-.3096],[.1962,-.2785],[.1765,-.2607],[.1726,-.2549],[.1709,-.2455],[.1722,-.2229],[.1745,-.2162],[.1796,-.2117],[.2,-.2051],[.2189,-.2058],[.2223,-.2039],[.2241,-.1979],[.2221,-.1913],[.2177,-.1863],[.2089,-.1831],[.1942,-.1812],[.1868,-.1761],[.1848,-.159],[.1876,-.1474],[.1928,-.143],[.1997,-.1412],[.2218,-.1432],[.2677,-.142],[.2863,-.1352],[.301,-.139],[.3196,-.1239],[.3281,-.1214],[.3357,-.1261],[.347,-.142],[.3497,-.1512],[.3506,-.1663],[.3536,-.1709],[.3576,-.169],[.3584,-.1626],[.3401,-.1031],[.3118,-.0727],[.3132,-.0665],[.3288,-.0505],[.3323,-.0421],[.3294,-.0334],[.3132,-.0091],[.3079,.0068],[.3041,.0284],[.3057,.0679],[.3251,.1114],[.326,.1182],[.3233,.1244],[.318,.1287],[.309,.1307],[.2583,.1233],[.2363,.1249],[.2149,.1221],[.2045,.1274],[.1756,.1616],[.1664,.1691],[.134,.1779],[.1078,.1732],[.0804,.1754],[.0634,.1738],[.0566,.1754],[.0286,.2062],[.0277,.2183],[.0332,.2389],[.0327,.248],[.0169,.2724],[.0083,.2947],[-.0024,.3038],[-.0161,.3071],[-.019,.3094],[-.0178,.3175],[-.0046,.3405],[.0033,.3811],[.0207,.4101],[.027,.4174],[.0425,.4284],[.0581,.4498],[.0915,.4625],[.104,.4738],[.1048,.4829],[.0999,.4909],[.0896,.4966]],h:[]}],[{o:[[-.0928,.3494],[-.0983,.3468],[-.1018,.3422],[-.108,.3079],[-.1166,.2909],[-.129,.2791],[-.1542,.2653],[-.1711,.2507],[-.1784,.2415],[-.1867,.2219],[-.1932,.2118],[-.2171,.1925],[-.2222,.1861],[-.2232,.1783],[-.2191,.1579],[-.2153,.1023],[-.2196,.0689],[-.2206,.0346],[-.2247,.0114],[-.2218,-.0117],[-.2232,-.0261],[-.2309,-.0435],[-.252,-.0704],[-.2711,-.1007],[-.2799,-.1084],[-.3011,-.1179],[-.3072,-.1229],[-.3109,-.1347],[-.3109,-.1497],[-.3015,-.1612],[-.2702,-.1786],[-.2407,-.2025],[-.2277,-.2052],[-.2032,-.1991],[-.1866,-.2003],[-.1529,-.2188],[-.1183,-.2288],[-.0969,-.2394],[-.0738,-.2575],[-.0533,-.2832],[-.0289,-.2976],[-.0194,-.3055],[.0172,-.3514],[.0234,-.3561],[.0361,-.3564],[.0581,-.3481],[.07,-.346],[.0986,-.3479],[.1273,-.3459],[.1508,-.3493],[.1582,-.3485],[.1633,-.3433],[.1663,-.335],[.1666,-.314],[.1612,-.2983],[.1426,-.2698],[.1375,-.2462],[.1378,-.2141],[.145,-.184],[.1451,-.1546],[.1472,-.1375],[.151,-.1261],[.1574,-.116],[.1757,-.1004],[.2004,-.0915],[.2433,-.086],[.249,-.0838],[.2527,-.0796],[.2622,-.0347],[.2541,.0177],[.255,.055],[.2534,.0656],[.2502,.0697],[.2451,.0718],[.2094,.0707],[.1835,.0766],[.166,.0896],[.1436,.1181],[.1322,.1252],[.1206,.1267],[.0911,.1258],[.0488,.1221],[.0325,.1259],[.0183,.1348],[-.0152,.1743],[-.0252,.1985],[-.0344,.2386],[-.0409,.2481],[-.0613,.2685],[-.0691,.2833],[-.0718,.3002],[-.0709,.3175],[-.0668,.3339],[-.0566,.3578],[-.0604,.3586]],h:[]}],[{o:[[-.1023,.2594],[-.135,.2418],[-.1444,.2347],[-.1518,.2257],[-.1649,.2004],[-.1888,.1735],[-.1911,.1649],[-.1919,.1375],[-.1896,.1004],[-.1922,.0381],[-.1958,.0148],[-.1974,-.0142],[-.2011,-.0308],[-.2114,-.0524],[-.2356,-.0811],[-.2543,-.1095],[-.2661,-.1216],[-.287,-.1349],[-.289,-.1428],[-.2824,-.1503],[-.2598,-.1632],[-.234,-.1832],[-.2259,-.1842],[-.1981,-.1794],[-.1813,-.1812],[-.1678,-.1862],[-.1428,-.2008],[-.1104,-.2098],[-.0929,-.2176],[-.0613,-.2409],[-.0376,-.268],[-.0054,-.2886],[.025,-.3212],[.0332,-.3277],[.0406,-.3287],[.0684,-.3241],[.1021,-.3263],[.1375,-.3228],[.1416,-.3199],[.1422,-.3134],[.1225,-.2786],[.1154,-.2453],[.1158,-.2122],[.1222,-.1766],[.1236,-.1441],[.1266,-.1247],[.1376,-.1008],[.1577,-.0789],[.19,-.0634],[.2197,-.0559],[.2257,-.0507],[.2289,-.0328],[.222,.0348],[.2154,.0406],[.1781,.048],[.1649,.0536],[.1494,.0653],[.13,.0896],[.1212,.0953],[.0949,.0967],[.0516,.0938],[.0281,.099],[.0132,.1066],[-.0073,.1246],[-.0382,.1635],[-.0458,.1784],[-.0606,.2212],[-.0652,.2292],[-.0927,.2582],[-.0972,.2603]],h:[]}],[{o:[[-.1091,.2191],[-.1222,.2104],[-.1367,.1889],[-.1592,.1659],[-.1644,.1558],[-.1676,.129],[-.1656,.0324],[-.1728,-.0188],[-.1825,-.0484],[-.1917,-.0653],[-.2159,-.0915],[-.2487,-.1335],[-.2511,-.1383],[-.2504,-.1429],[-.2397,-.1535],[-.2277,-.1602],[-.219,-.1609],[-.1931,-.1574],[-.1687,-.1601],[-.1575,-.1641],[-.1304,-.18],[-.1002,-.1882],[-.0871,-.1941],[-.0533,-.2185],[-.0226,-.2502],[.0071,-.2694],[.0408,-.3007],[.0514,-.303],[.1025,-.3028],[.1054,-.2973],[.0947,-.2573],[.0932,-.227],[.1074,-.1098],[.121,-.0818],[.1417,-.0571],[.1534,-.0485],[.1905,-.0328],[.1985,-.0269],[.2007,-.0151],[.1964,.0081],[.1877,.0166],[.1599,.0233],[.1449,.0306],[.1079,.06],[.0893,.0638],[.0511,.0666],[.0215,.0764],[.0046,.0854],[-.0201,.1062],[-.0585,.1515],[-.0674,.1659],[-.0906,.2147],[-.0991,.2201]],h:[]}],[{o:[[-.1085,.178],[-.1334,.1577],[-.1388,.15],[-.1428,.1389],[-.1445,.1241],[-.1443,.0762],[-.1402,.0302],[-.147,-.0185],[-.1602,-.0622],[-.1693,-.0791],[-.2003,-.1112],[-.2153,-.1294],[-.2175,-.1348],[-.2138,-.1366],[-.1817,-.1319],[-.1542,-.1341],[-.143,-.1384],[-.1184,-.1539],[-.0822,-.1664],[-.06,-.1814],[-.0295,-.2076],[-.0074,-.231],[.0226,-.2515],[.0477,-.275],[.0576,-.2785],[.0676,-.277],[.0717,-.2739],[.0733,-.269],[.0718,-.2201],[.0799,-.1642],[.085,-.1102],[.089,-.0938],[.1051,-.0616],[.1274,-.0323],[.1382,-.023],[.165,-.0112],[.1676,-.0081],[.1354,.0057],[.0927,.0322],[.0503,.0419],[.0127,.0573],[-.0021,.0655],[-.038,.0961],[-.0813,.1452],[-.1006,.1748],[-.1043,.178]],h:[]}],[{o:[[-.1136,.1432],[-.1194,.1344],[-.1218,.1178],[-.1219,.0752],[-.1163,.0342],[-.1201,-.0129],[-.1357,-.0763],[-.1493,-.1022],[-.1293,-.1091],[-.1047,-.1247],[-.0676,-.1413],[-.0125,-.1891],[.011,-.2138],[.0386,-.2324],[.0462,-.235],[.05,-.2268],[.066,-.0915],[.0826,-.0518],[.1017,-.016],[.1038,-.008],[.1027,-.0026],[.0973,.0035],[.0852,.0106],[.0457,.0214],[-.0086,.0465],[-.0453,.0762],[-.1095,.1428]],h:[]}],[{o:[[-.0951,.0937],[-.0982,.0876],[-.099,.0735],[-.0947,.0341],[-.0932,-.0164],[-.1051,-.0727],[-.1044,-.0854],[-.0937,-.0958],[-.0654,-.1081],[-.0532,-.1161],[.0234,-.1898],[.0301,-.1925],[.0334,-.1876],[.0359,-.1741],[.044,-.0804],[.0681,-.0184],[.0692,-.0083],[.0639,-.0048],[.0061,.0155],[-.0155,.0257],[-.0604,.0606],[-.0891,.0901]],h:[]}]],costarica:[[{o:[[-.4887,.3861],[-.489,.3809],[-.482,.3758],[-.4619,.3681],[-.4476,.3589],[-.4266,.3535],[-.4213,.349],[-.4174,.3404],[-.4164,.3282],[-.4209,.3099],[-.4156,.3003],[-.4157,.2968],[-.4313,.2816],[-.4543,.2702],[-.4566,.2639],[-.4546,.2524],[-.4557,.2458],[-.4705,.2302],[-.4746,.2194],[-.4698,.184],[-.4528,.1419],[-.4261,.1064],[-.4139,.0867],[-.3987,.0805],[-.366,.0721],[-.342,.07],[-.3155,.0593],[-.3079,.0535],[-.2909,.0332],[-.2596,-.0103],[-.2524,-.012],[-.2392,.012],[-.2261,.0228],[-.2187,.032],[-.2069,.0395],[-.1914,.0579],[-.1969,.0722],[-.1991,.0859],[-.2026,.0917],[-.2087,.0949],[-.2277,.099],[-.2628,.114],[-.2874,.1438],[-.2915,.16],[-.2898,.1662],[-.2866,.1678],[-.2529,.1636],[-.2462,.1612],[-.2256,.1484],[-.2049,.1298],[-.1724,.1084],[-.1512,.1037],[-.1436,.0984],[-.1357,.0785],[-.1154,.0483],[-.1157,.0393],[-.1241,.0222],[-.1243,.0127],[-.1189,.0021],[-.1042,-.0144],[-.0837,-.0269],[-.0518,-.0308],[-.0096,-.0414],[.0147,-.0511],[.0302,-.0691],[.0574,-.0781],[.0897,-.0937],[.119,-.1167],[.1338,-.1246],[.181,-.1738],[.1886,-.1886],[.1868,-.2071],[.1934,-.2317],[.184,-.248],[.1778,-.2712],[.1598,-.2867],[.1547,-.2948],[.1534,-.3016],[.1571,-.3097],[.1983,-.3497],[.2094,-.3537],[.2268,-.3529],[.2364,-.3546],[.2735,-.3709],[.2803,-.3708],[.2855,-.3666],[.2875,-.3525],[.2812,-.3268],[.2707,-.317],[.2494,-.306],[.2418,-.2963],[.2346,-.2815],[.2345,-.2774],[.2385,-.2728],[.2588,-.2666],[.2675,-.2698],[.2804,-.2864],[.3132,-.3002],[.318,-.3048],[.3286,-.3235],[.3396,-.3497],[.3389,-.3563],[.33,-.3704],[.3301,-.3769],[.3359,-.3845],[.3478,-.3929],[.3549,-.3941],[.3634,-.3818],[.3847,-.3649],[.404,-.3553],[.4114,-.3489],[.4158,-.3405],[.4178,-.3286],[.4154,-.3042],[.4103,-.2908],[.397,-.2705],[.3954,-.2617],[.4091,-.2368],[.4167,-.2314],[.4428,-.2195],[.4475,-.2146],[.449,-.2079],[.4473,-.2011],[.4416,-.1938],[.3947,-.1641],[.3888,-.1572],[.3864,-.1324],[.3871,-.0552],[.3936,-.0457],[.4097,-.0376],[.409,-.0157],[.4164,-.008],[.4257,-.0076],[.4345,-.0111],[.4655,-.0347],[.4742,-.0378],[.4786,-.0372],[.4837,-.0329],[.4937,-.0199],[.4937,-.0139],[.4866,-.0041],[.4791,.002],[.4506,.008],[.4358,.0157],[.4249,.0339],[.4075,.0467],[.3812,.0795],[.3608,.1121],[.3373,.1229],[.3024,.1626],[.2548,.2256],[.2326,.2629],[.2049,.329],[.1958,.3425],[.1948,.3633],[.1886,.3788],[.1826,.386],[.1768,.3871],[.1738,.3845],[.1722,.3608],[.167,.3535],[.1115,.3318],[.0973,.3303],[.0709,.3472],[.0473,.3454],[.0171,.3532],[.0125,.3579],[.0107,.3692],[.0075,.3753],[-.0168,.3905],[-.0322,.4071],[-.0387,.4065],[-.0496,.402],[-.0563,.402],[-.0852,.4194],[-.1281,.4331],[-.1434,.4272],[-.1863,.3996],[-.2003,.3974],[-.3598,.4551],[-.3751,.462],[-.3914,.4726],[-.398,.4744],[-.4046,.4729],[-.4103,.4686],[-.4219,.4504],[-.4242,.4437],[-.4245,.4279],[-.4347,.4189],[-.4304,.4067],[-.4333,.3988],[-.4394,.3958],[-.4558,.3931],[-.4733,.3968]],h:[]}],[{o:[[-.3752,.3973],[-.3773,.3924],[-.377,.384],[-.3682,.3622],[-.3639,.3407],[-.3616,.3017],[-.3628,.2872],[-.366,.2757],[-.3716,.2651],[-.4006,.2312],[-.4112,.21],[-.4137,.199],[-.4108,.1855],[-.4027,.1656],[-.3804,.1341],[-.3732,.1286],[-.3622,.1249],[-.3467,.1234],[-.3406,.1256],[-.3384,.1318],[-.3392,.165],[-.335,.1838],[-.3248,.2001],[-.3074,.2132],[-.2914,.2178],[-.2769,.2182],[-.2401,.2136],[-.2222,.2069],[-.1984,.1898],[-.1649,.1598],[-.1525,.1523],[-.126,.1414],[-.1096,.1271],[-.0751,.0666],[-.0716,.0479],[-.0732,.0252],[-.0691,.017],[-.0615,.0135],[.0062,-.0037],[.0308,-.0131],[.06,-.0334],[.0907,-.0459],[.1141,-.0579],[.1604,-.0899],[.1912,-.1193],[.223,-.1563],[.2311,-.1762],[.2345,-.2115],[.2391,-.2222],[.2457,-.2246],[.2689,-.2258],[.2826,-.23],[.2928,-.2364],[.3127,-.2541],[.3377,-.2677],[.3503,-.282],[.3695,-.319],[.3729,-.3216],[.3756,-.3208],[.3745,-.3089],[.3587,-.2795],[.3558,-.2608],[.36,-.2425],[.3762,-.2135],[.3783,-.2063],[.3754,-.1999],[.3591,-.1828],[.3523,-.1675],[.3492,-.1403],[.3476,-.0738],[.3515,-.0418],[.3564,-.0309],[.371,-.0091],[.3783,.0102],[.378,.0198],[.3371,.0711],[.2972,.1019],[.2668,.133],[.2311,.1751],[.2107,.2029],[.193,.2317],[.1637,.2946],[.1557,.2962],[.1258,.2838],[.0969,.2801],[.0802,.283],[.0535,.2934],[.0113,.3038],[-.0044,.3096],[-.0146,.3161],[-.038,.3432],[-.0452,.3488],[-.0769,.3591],[-.1017,.374],[-.1149,.379],[-.1239,.3796],[-.1325,.3771],[-.1607,.3583],[-.1737,.3522],[-.19,.3482],[-.2044,.3477],[-.2284,.3517],[-.3109,.3772],[-.3637,.3986],[-.3711,.3996]],h:[]}],[{o:[[-.334,.3515],[-.3341,.2971],[-.3401,.2687],[-.3491,.2518],[-.3764,.2202],[-.3841,.2035],[-.3836,.1879],[-.3739,.1695],[-.371,.1687],[-.3687,.1717],[-.3609,.1979],[-.3523,.2124],[-.3351,.2299],[-.3186,.2399],[-.2956,.2465],[-.2791,.2475],[-.2403,.2418],[-.2132,.2324],[-.1855,.2119],[-.1522,.1815],[-.1398,.1741],[-.1134,.163],[-.0928,.1457],[-.0811,.1299],[-.054,.0817],[-.0454,.0432],[-.0414,.0373],[-.0319,.033],[.0211,.0179],[.0456,.0083],[.0742,-.0101],[.1266,-.0334],[.1731,-.0648],[.2056,-.0957],[.2425,-.1397],[.2514,-.1566],[.2585,-.1869],[.2635,-.1957],[.2974,-.2098],[.3255,-.2318],[.332,-.2323],[.3377,-.2276],[.3434,-.2183],[.3444,-.2102],[.3313,-.1833],[.3268,-.1645],[.3233,-.1323],[.322,-.0607],[.324,-.0434],[.3285,-.0272],[.3475,.0035],[.3487,.0123],[.347,.0187],[.3212,.0513],[.2811,.0834],[.2486,.1158],[.2203,.1479],[.1831,.1971],[.1487,.2558],[.1402,.2589],[.1095,.2552],[.0898,.2565],[.0688,.2619],[.0421,.2725],[-.0091,.2862],[-.0319,.2997],[-.059,.3268],[-.0903,.3371],[-.1153,.3499],[-.1278,.3484],[-.1499,.334],[-.163,.3281],[-.1863,.3219],[-.2006,.3205],[-.2394,.3256],[-.3309,.3531]],h:[]}],[{o:[[-.3049,.3137],[-.3089,.2827],[-.3073,.2754],[-.2805,.2753],[-.2515,.2708],[-.2077,.258],[-.1798,.2379],[-.1389,.2011],[-.1041,.1854],[-.0822,.1699],[-.0687,.1555],[-.0575,.1395],[-.0471,.1179],[-.0317,.0933],[-.0238,.066],[-.0179,.0575],[-.0079,.0528],[.0291,.0425],[.0582,.0317],[.087,.0138],[.1369,-.0092],[.1976,-.0499],[.2262,-.0801],[.2625,-.127],[.2705,-.1418],[.2779,-.1669],[.2819,-.1746],[.2923,-.1812],[.3009,-.1806],[.3019,-.1744],[.2975,-.136],[.2955,-.0547],[.3024,-.0215],[.3171,.0053],[.3174,.015],[.3015,.0357],[.265,.0649],[.2059,.1266],[.1741,.1677],[.1328,.2289],[.1251,.232],[.1011,.2321],[.0867,.2345],[.059,.2425],[.0324,.2531],[-.0214,.2667],[-.0442,.2804],[-.0735,.3064],[-.1159,.3199],[-.1261,.3188],[-.1561,.305],[-.1864,.2969],[-.201,.295],[-.2455,.2992],[-.2956,.3143]],h:[]}],[{o:[[-.1768,.2737],[-.1782,.2703],[-.1746,.2646],[-.1288,.2228],[-.1187,.2165],[-.0899,.2047],[-.0678,.1895],[-.0569,.1796],[-.0362,.1521],[-.0253,.1308],[-.0093,.1063],[-.002,.0866],[.0027,.0798],[.0122,.0748],[.0424,.0669],[.0671,.0577],[.0979,.0384],[.1512,.0109],[.2176,-.0345],[.2415,-.06],[.2619,-.0865],[.2682,-.0907],[.2702,-.0465],[.2845,.0061],[.2832,.0157],[.2776,.0224],[.2509,.0442],[.1876,.111],[.1633,.1423],[.1219,.2042],[.1146,.2083],[.0891,.2124],[.0566,.2214],[.0229,.2337],[-.0338,.2469],[-.0564,.2611],[-.0828,.2835],[-.098,.2899],[-.1144,.2927],[-.1232,.2922]],h:[]}],[{o:[[-.1308,.2635],[-.1315,.2597],[-.1289,.2551],[-.1149,.242],[-.0779,.225],[-.0426,.1988],[-.0166,.1659],[-.0027,.1406],[.0257,.1004],[.059,.0895],[.0832,.0791],[.1115,.06],[.1558,.0357],[.2395,-.0224],[.2452,-.0244],[.2482,-.022],[.2537,-.0037],[.2509,.0083],[.161,.1063],[.1407,.1342],[.1138,.177],[.1077,.1835],[.0998,.1874],[.0417,.2031],[.0146,.2126],[-.0425,.2248],[-.0552,.2317],[-.0939,.262],[-.1043,.2675],[-.1184,.2685]],h:[]}]],taiwan:[[{o:[[.1443,.4991],[.1299,.4984],[.1167,.4927],[.1081,.4841],[.098,.4653],[.0906,.4598],[.0796,.455],[.0398,.445],[.0077,.4289],[-.0065,.4156],[-.028,.3806],[-.038,.3537],[-.0486,.3348],[-.0586,.3213],[-.0747,.3111],[-.0902,.2952],[-.1052,.2627],[-.1255,.2374],[-.1488,.185],[-.1628,.165],[-.1718,.1454],[-.1858,.128],[-.1992,.0973],[-.2275,.0522],[-.2392,.0156],[-.2435,-.0262],[-.2399,-.0627],[-.256,-.1102],[-.2599,-.1291],[-.2604,-.1588],[-.2381,-.173],[-.2323,-.2063],[-.2235,-.2388],[-.213,-.2629],[-.2114,-.2794],[-.1885,-.3163],[-.1798,-.3244],[-.1625,-.3325],[-.1442,-.3444],[-.1257,-.3618],[-.1119,-.3845],[-.0935,-.4311],[-.0935,-.4652],[-.0884,-.481],[-.084,-.4851],[-.0704,-.4852],[-.0577,-.4888],[-.0539,-.4854],[-.0419,-.4545],[-.0412,-.3731],[-.0199,-.3121],[5e-4,-.2766],[.0372,-.2431],[.0458,-.2208],[.0687,-.1922],[.0833,-.1569],[.0977,-.1344],[.103,-.1004],[.1169,-.0674],[.1317,.017],[.1546,.098],[.1595,.1243],[.158,.1387],[.1591,.1483],[.1706,.1746],[.196,.208],[.204,.2461],[.2145,.2617],[.221,.2797],[.2213,.2969],[.2122,.3164],[.21,.3513],[.2125,.3656],[.2187,.3785],[.2311,.3941],[.2559,.4151],[.254,.4198],[.24,.4269],[.2333,.4444],[.229,.4493],[.1834,.4634],[.1526,.4947]],h:[]}],[{o:[[.1436,.4269],[.1344,.4259],[.1033,.4098],[.056,.3991],[.0363,.3909],[.0258,.382],[.0131,.3617],[-2e-4,.331],[-.0129,.3105],[-.0268,.2932],[-.0493,.2752],[-.0567,.2664],[-.0686,.2406],[-.0876,.2123],[-.108,.1665],[-.1486,.1037],[-.1614,.0782],[-.1883,.0351],[-.1961,.0151],[-.2026,-.0257],[-.2021,-.0698],[-.2174,-.1175],[-.2183,-.1327],[-.2033,-.158],[-.1966,-.1914],[-.1884,-.2164],[-.1647,-.2712],[-.1515,-.2876],[-.1183,-.3111],[-.0814,-.3483],[-.0784,-.347],[-.0745,-.3407],[-.0562,-.2944],[-.037,-.261],[-.0248,-.2459],[.0035,-.2192],[.0149,-.1984],[.0365,-.1719],[.0656,-.1168],[.0718,-.0858],[.0817,-.0537],[.0899,.0308],[.1111,.115],[.1166,.1634],[.1282,.1922],[.1519,.2289],[.1607,.2614],[.1698,.2852],[.1632,.357],[.1677,.3833],[.1773,.409],[.1737,.4132]],h:[]}],[{o:[[.1381,.3971],[.1094,.3871],[.0696,.3772],[.0528,.3689],[.0444,.3611],[.0354,.3471],[.0227,.3188],[.0119,.3026],[-.007,.2795],[-.037,.2515],[-.0477,.2302],[-.0679,.1998],[-.0881,.1565],[-.1286,.0957],[-.1453,.0639],[-.1687,.027],[-.1752,.0116],[-.1816,-.0241],[-.1824,-.0712],[-.1955,-.1146],[-.1957,-.1271],[-.1842,-.152],[-.1778,-.183],[-.1686,-.2102],[-.1474,-.2583],[-.1348,-.2729],[-.0898,-.3061],[-.0839,-.3035],[-.0743,-.2808],[-.0516,-.2437],[-.0165,-.2094],[-.0027,-.1876],[.018,-.1632],[.0469,-.1106],[.0625,-.0472],[.0698,.0402],[.0882,.1179],[.0945,.166],[.1081,.2017],[.1319,.2409],[.144,.2872],[.1445,.2985],[.138,.3518],[.1423,.3897],[.1413,.3948]],h:[]}],[{o:[[.1089,.3609],[.1014,.3613],[.0879,.358],[.0749,.3522],[.0657,.3454],[.0586,.3362],[.0458,.3106],[.0349,.2944],[.0091,.264],[-.0173,.2398],[-.0477,.191],[-.0699,.1459],[-.111,.0854],[-.1254,.0578],[-.1498,.0188],[-.1556,.0057],[-.1613,-.0253],[-.162,-.0662],[-.1744,-.1122],[-.1744,-.123],[-.1661,-.1447],[-.1524,-.1959],[-.1317,-.2441],[-.1216,-.2569],[-.1024,-.2691],[-.0973,-.2697],[-.0913,-.2659],[-.0674,-.2304],[-.0338,-.1975],[-.0186,-.1761],[-6e-4,-.1557],[.0297,-.1012],[.0439,-.0399],[.0512,.0517],[.0674,.1223],[.0734,.1681],[.0876,.2087],[.1115,.2505],[.1194,.2883],[.12,.302],[.1122,.3579]],h:[]}],[{o:[[.0897,.3314],[.0857,.3308],[.0799,.3256],[.0636,.2968],[.047,.2753],[.0238,.2489],[-3e-4,.2253],[-.0309,.1787],[-.0516,.1356],[-.0937,.0755],[-.1363,1e-4],[-.1411,-.0238],[-.143,-.066],[-.1536,-.1102],[-.154,-.1188],[-.1319,-.1939],[-.1145,-.233],[-.1065,-.2412],[-.102,-.2408],[-.0978,-.2374],[-.0787,-.2128],[-.0502,-.1856],[-.0173,-.1455],[.0119,-.093],[.0259,-.0316],[.0328,.0586],[.0463,.1226],[.0495,.1515],[.0553,.18],[.0667,.2141],[.0883,.2517],[.0938,.2675],[.0969,.3017],[.0937,.3251]],h:[]}],[{o:[[.0716,.2697],[.0169,.212],[-.0115,.1698],[-.0325,.1268],[-.0773,.0653],[-.1177,-.0059],[-.1218,-.0248],[-.1238,-.0628],[-.1333,-.1026],[-.1342,-.1165],[-.1285,-.1417],[-.1162,-.1806],[-.1095,-.1956],[-.1021,-.2038],[-.095,-.2015],[-.0687,-.1766],[-.0367,-.1388],[-.0057,-.0845],[.0088,-.021],[.0152,.0686],[.0259,.121],[.0357,.1842],[.0473,.2207],[.0691,.2605]],h:[]}],[{o:[[.0097,.1624],[.0028,.1525],[-.0136,.1181],[-.06,.0569],[-.1009,-.0142],[-.1037,-.0282],[-.1057,-.063],[-.1143,-.0982],[-.1159,-.1124],[-.1139,-.1265],[-.1065,-.1519],[-.1006,-.1666],[-.096,-.1711],[-.0899,-.17],[-.083,-.1647],[-.0525,-.129],[-.0226,-.0741],[-.0084,-.0126],[-.003,.0733],[.0068,.126]],h:[]}]]},sea:[[{o:[[.1799,.642],[.1531,.6461],[.1303,.6461],[.0881,.6389],[.0603,.6312],[.0407,.6212],[-.0038,.5904],[-.0672,.5595],[-.0874,.5451],[-.1061,.5282],[-.1427,.4817],[-.177,.4245],[-.215,.3783],[-.2568,.3098],[-.2824,.2585],[-.3597,.1237],[-.3708,.095],[-.3797,.0606],[-.3872,.0184],[-.395,-.0498],[-.4071,-.1091],[-.411,-.1409],[-.4096,-.18],[-.3984,-.2254],[-.3695,-.2754],[-.3476,-.3425],[-.3312,-.3739],[-.2991,-.4176],[-.2564,-.456],[-.2456,-.47],[-.2392,-.4864],[-.2249,-.5448],[-.2077,-.5758],[-.1861,-.5995],[-.1606,-.6182],[-.1363,-.6286],[-.0933,-.6398],[-.0644,-.6448],[-.0439,-.6453],[-.0127,-.6405],[.0128,-.633],[.0321,-.6223],[.0516,-.6066],[.068,-.5877],[.0797,-.5687],[.0884,-.5438],[.1024,-.4828],[.1062,-.4558],[.1082,-.4114],[.1125,-.3918],[.1228,-.3722],[.153,-.3371],[.1724,-.3094],[.2025,-.2599],[.2314,-.2004],[.2547,-.1243],[.2712,-.0406],[.3044,.0909],[.3117,.1094],[.3325,.146],[.3562,.2077],[.3696,.2545],[.3797,.3147],[.3981,.3547],[.4048,.3781],[.4098,.4185],[.4035,.4608],[.3929,.4898],[.3718,.5192],[.3406,.5534],[.3157,.5732],[.2681,.5963],[.22,.6297],[.2037,.6363]],h:[]}],[{o:[[.1687,.5903],[.1485,.5929],[.128,.5923],[.1014,.5876],[.0805,.5807],[.0612,.5697],[.0268,.5435],[-.0411,.5118],[-.0724,.485],[-.1009,.4469],[-.1311,.3927],[-.1703,.3476],[-.2085,.2848],[-.235,.2315],[-.3104,.1007],[-.3211,.0742],[-.3297,.042],[-.3367,-.0052],[-.3411,-.0557],[-.3528,-.1057],[-.3572,-.1373],[-.3569,-.1719],[-.35,-.2001],[-.3216,-.2478],[-.2985,-.3193],[-.2795,-.3543],[-.2542,-.3864],[-.2095,-.4207],[-.1968,-.4357],[-.1906,-.4521],[-.1784,-.5137],[-.1654,-.5417],[-.1505,-.5586],[-.1323,-.5716],[-.1119,-.5799],[-.0775,-.589],[-.0437,-.5917],[-.0113,-.5841],[.0023,-.5767],[.0145,-.5665],[.0249,-.5545],[.0326,-.541],[.0502,-.4744],[.053,-.4494],[.054,-.4031],[.062,-.3707],[.0756,-.343],[.1135,-.2998],[.1461,-.249],[.1827,-.176],[.206,-.0999],[.2202,-.0247],[.2563,.1175],[.2629,.1339],[.2829,.1685],[.3068,.2301],[.32,.277],[.3238,.3332],[.3461,.3715],[.3539,.3944],[.356,.4237],[.3494,.4542],[.3375,.4755],[.3101,.507],[.2876,.5265],[.2397,.5488],[.1997,.5787],[.1858,.5855]],h:[]}],[{o:[[.1549,.5414],[.1281,.542],[.1006,.534],[.0874,.5257],[.056,.4994],[.0111,.4813],[-.0144,.4682],[-.0399,.4455],[-.0615,.414],[-.0866,.3649],[-.1251,.3232],[-.1648,.2587],[-.1893,.2093],[-.2646,.0785],[-.274,.0562],[-.2817,.0283],[-.2874,-.0121],[-.2903,-.06],[-.3066,-.1319],[-.3076,-.1572],[-.304,-.177],[-.277,-.22],[-.2532,-.2959],[-.2369,-.3272],[-.2136,-.3549],[-.1682,-.3877],[-.1519,-.4092],[-.1421,-.4338],[-.1342,-.4853],[-.1246,-.5097],[-.1164,-.5197],[-.1059,-.5273],[-.0682,-.5395],[-.0506,-.5412],[-.0357,-.5383],[-.023,-.5305],[-.0139,-.5186],[-.0072,-.5001],[.0018,-.4609],[.0046,-.3868],[.0193,-.3405],[.0363,-.3094],[.0676,-.2759],[.0796,-.2596],[.1089,-.2122],[.1359,-.1567],[.1593,-.0806],[.1726,-.0099],[.1988,.0913],[.2089,.1395],[.2148,.1537],[.2377,.1919],[.2686,.2768],[.2711,.301],[.2618,.3369],[.2624,.3513],[.2699,.3639],[.2957,.3887],[.3046,.4083],[.3049,.4235],[.2992,.44],[.2888,.4547],[.2683,.4766],[.2518,.4878],[.2134,.5045],[.1734,.5344]],h:[]}]],taichung:[-.1054,.1875],bodySkin:[{o:[[-.1683,.4033],[.165,.4033],[.1117,.1033],[-.0683,.1033]],h:[]}],text:{\u52C1:{w:1,p:[{o:[[.0675,.0897],[.0834,.091],[.1006,.0924],[.119,.094],[.1384,.0957],[.1587,.0976],[.1799,.0996],[.2019,.1018],[.2248,.1041],[.229,.1045],[.229,.273],[.056,.273],[.048,.301],[.229,.301],[.369,.301],[.392,.301],[.4382,.3614],[.4367,.3622],[.429,.367],[.4281,.3755],[.4267,.3844],[.4248,.3936],[.4223,.4032],[.4194,.4132],[.416,.4235],[.4121,.434],[.4079,.4444],[.4032,.4549],[.3982,.4653],[.3928,.4757],[.387,.486],[.3808,.4961],[.3741,.5058],[.367,.515],[.3594,.5238],[.3514,.5321],[.343,.54],[.3474,.5489],[.3519,.5583],[.3565,.5683],[.3612,.5787],[.3661,.5896],[.371,.601],[.3759,.6126],[.3808,.6241],[.3855,.6354],[.3901,.6466],[.3946,.6576],[.399,.6685],[.4031,.6789],[.4068,.6884],[.41,.6971],[.4128,.7049],[.4151,.7119],[.417,.718],[.561,.67],[.5582,.6649],[.5543,.661],[.5495,.6583],[.5437,.6567],[.5368,.6562],[.529,.657],[.5236,.6528],[.5174,.6481],[.5105,.6429],[.5028,.6372],[.4943,.6311],[.485,.6245],[.4753,.6176],[.4653,.6107],[.4552,.6036],[.445,.5965],[.4346,.5893],[.424,.582],[.4135,.5748],[.4033,.5679],[.3935,.5613],[.384,.5549],[.3748,.5488],[.366,.543],[.3882,.5372],[.4086,.5309],[.4274,.5244],[.4444,.5174],[.4598,.5102],[.4735,.5025],[.4857,.4946],[.4964,.4866],[.5059,.4785],[.5139,.4703],[.5207,.4619],[.526,.4535],[.5302,.4451],[.5333,.4368],[.5355,.4288],[.5367,.4208],[.5368,.4131],[.536,.4055],[.5343,.3982],[.5319,.3914],[.5289,.385],[.5251,.3791],[.5207,.3736],[.5155,.3685],[.5098,.364],[.5037,.3603],[.4973,.3573],[.4947,.3564],[.4998,.3524],[.5079,.3458],[.5165,.3388],[.5255,.3315],[.5345,.3241],[.5432,.3168],[.5516,.3096],[.5597,.3026],[.5675,.2957],[.575,.289],[.5731,.2841],[.5701,.2801],[.566,.277],[.5608,.2748],[.5544,.2734],[.547,.273],[.369,.273],[.369,.1189],[.3766,.1197],[.404,.1225],[.4317,.1254],[.4596,.1283],[.4875,.1314],[.5156,.1345],[.5437,.1377],[.5535,.1388],[.5624,.1644],[.5708,.1919],[.578,.22],[.5843,.2487],[.5898,.278],[.5945,.308],[.5984,.3387],[.6016,.37],[.604,.402],[.6058,.4347],[.6073,.4682],[.6084,.5024],[.6091,.5373],[.6093,.556],[.538,.556],[.529,.584],[.6095,.584],[.6095,.6095],[.6093,.6468],[.6092,.6849],[.6091,.7239],[.6091,.7637],[.609,.8044],[.609,.846],[.788,.83],[.7874,.8261],[.7864,.8226],[.785,.8193],[.7831,.8162],[.7808,.8135],[.778,.811],[.7748,.8088],[.771,.8068],[.7668,.805],[.762,.8034],[.7568,.8021],[.751,.801],[.7503,.7591],[.7497,.7181],[.7491,.6779],[.7486,.6386],[.748,.6001],[.7478,.584],[.792,.584],[.863,.655],[.979,.553],[.9772,.5507],[.9751,.5485],[.9726,.5464],[.9699,.5443],[.9668,.5424],[.9635,.5405],[.9598,.5387],[.9558,.5371],[.9514,.5356],[.9466,.5343],[.9415,.5331],[.936,.532],[.9353,.4815],[.9345,.4339],[.9336,.3892],[.9327,.3476],[.9316,.3088],[.9305,.273],[.9292,.2398],[.9277,.2088],[.926,.18],[.9241,.1534],[.9219,.1291],[.9195,.107],[.9168,.0868],[.9139,.0681],[.9106,.051],[.9071,.0354],[.9032,.0214],[.899,.009],[.8944,-.0022],[.8894,-.0127],[.884,-.0222],[.8781,-.031],[.8718,-.0389],[.865,-.046],[.8561,-.0543],[.8468,-.0617],[.8371,-.0684],[.827,-.0742],[.8165,-.0793],[.8055,-.0835],[.7941,-.087],[.7822,-.0899],[.7699,-.0921],[.7571,-.0937],[.7438,-.0947],[.73,-.095],[.7299,-.084],[.7297,-.0736],[.7294,-.0638],[.7289,-.0546],[.7283,-.046],[.7275,-.038],[.7265,-.0306],[.7251,-.0238],[.7234,-.0175],[.7213,-.0118],[.7188,-.0066],[.716,-.002],[.7125,.0029],[.7086,.0076],[.7044,.012],[.6998,.0162],[.6948,.0202],[.6895,.024],[.6837,.0276],[.6773,.0309],[.6704,.034],[.6628,.0369],[.6547,.0396],[.646,.042],[.646,.054],[.6504,.0537],[.655,.0533],[.6597,.053],[.6647,.0527],[.6697,.0523],[.675,.052],[.6803,.0517],[.6856,.0514],[.6909,.0511],[.6961,.0509],[.7013,.0507],[.7065,.0505],[.7115,.0503],[.7161,.0502],[.7204,.0501],[.7243,.0501],[.7278,.05],[.731,.05],[.7346,.0501],[.7379,.0503],[.741,.0508],[.7439,.0513],[.7466,.0521],[.749,.053],[.7513,.0541],[.7536,.0552],[.7558,.0565],[.7579,.0579],[.76,.0594],[.762,.061],[.7671,.0671],[.7718,.0756],[.776,.0862],[.7798,.0992],[.7831,.1145],[.786,.132],[.7886,.1522],[.7909,.1753],[.793,.2015],[.7949,.2307],[.7966,.2628],[.798,.298],[.7993,.3365],[.8004,.3787],[.8015,.4245],[.8024,.474],[.8033,.5272],[.8036,.556],[.7474,.556],[.7467,.5258],[.7452,.4899],[.7431,.4549],[.7404,.4207],[.737,.3874],[.733,.355],[.7281,.3234],[.7221,.2926],[.7149,.2625],[.7066,.2332],[.6971,.2047],[.6865,.177],[.6745,.1501],[.6608,.1239],[.6455,.0985],[.6285,.0739],[.6098,.0501],[.5895,.027],[.5672,.0047],[.5426,-.0169],[.5156,-.0377],[.4864,-.0579],[.4548,-.0773],[.421,-.096],[.411,-.082],[.4326,-.0594],[.4527,-.0364],[.4713,-.013],[.4883,.0109],[.5039,.0352],[.518,.06],[.5308,.0853],[.5424,.1111],[.5445,.1162],[.5232,.1062],[.4949,.0935],[.4643,.0802],[.4315,.0664],[.3965,.052],[.3588,.0369],[.318,.0211],[.2741,.0045],[.2272,-.0129],[.1771,-.0311],[.124,-.05],[.1201,-.0565],[.1157,-.062],[.1108,-.0665],[.1053,-.07],[.0994,-.0725],[.093,-.074],[.027,.087],[.0393,.0878],[.0528,.0887]],h:[]},{o:[[.2456,.6884],[.2482,.6971],[.2506,.7049],[.2525,.7119],[.254,.718],[.399,.673],[.3979,.6707],[.3964,.6686],[.3947,.6666],[.3928,.6648],[.3905,.6631],[.388,.6615],[.3852,.6602],[.382,.6592],[.3785,.6586],[.3747,.6584],[.3705,.6585],[.366,.659],[.3607,.6547],[.3546,.6499],[.3479,.6446],[.3404,.6388],[.3323,.6324],[.3235,.6255],[.3143,.6183],[.3049,.611],[.2954,.6036],[.2857,.5962],[.2759,.5886],[.266,.581],[.2561,.5735],[.2466,.5663],[.2372,.5595],[.2282,.553],[.2195,.5468],[.211,.541],[.2322,.5348],[.2517,.5283],[.2695,.5214],[.2857,.5141],[.3002,.5065],[.313,.4985],[.3243,.4903],[.3344,.482],[.3431,.4736],[.3506,.4652],[.3567,.4566],[.3615,.448],[.3652,.4394],[.3679,.4311],[.3696,.423],[.3704,.4151],[.3702,.4074],[.369,.4],[.367,.3929],[.3643,.3862],[.3609,.38],[.3568,.3742],[.352,.3689],[.3465,.364],[.3405,.3597],[.3343,.3561],[.3277,.3531],[.3209,.3509],[.3139,.3493],[.3065,.3485],[.299,.3485],[.2914,.3496],[.2839,.3516],[.2763,.3547],[.2687,.3588],[.261,.364],[.2605,.3725],[.2595,.3813],[.2581,.3905],[.2563,.4],[.2541,.4098],[.2515,.42],[.2485,.4304],[.2451,.4408],[.2412,.4512],[.2371,.4618],[.2325,.4724],[.2275,.483],[.2221,.4934],[.2163,.5034],[.2101,.513],[.2035,.5221],[.1965,.5308],[.189,.539],[.193,.5479],[.1972,.5574],[.2014,.5674],[.2057,.5779],[.21,.5889],[.2145,.6005],[.2189,.6123],[.2232,.6238],[.2274,.6352],[.2314,.6465],[.2353,.6576],[.239,.6685],[.2391,.6688],[.2353,.6649],[.2305,.662],[.2247,.6602],[.2178,.6596],[.21,.66],[.205,.6554],[.1992,.6504],[.1928,.6449],[.1856,.6389],[.1776,.6324],[.169,.6255],[.1599,.6183],[.1507,.611],[.1414,.6036],[.1319,.5962],[.1223,.5886],[.1125,.581],[.1028,.5735],[.0934,.5662],[.0844,.5593],[.0756,.5526],[.0672,.5461],[.059,.54],[.0798,.5335],[.099,.5266],[.1165,.5194],[.1323,.5118],[.1465,.5038],[.159,.4955],[.17,.487],[.1798,.4784],[.1883,.4699],[.1954,.4613],[.2014,.4527],[.206,.444],[.2095,.4354],[.2121,.4271],[.2136,.419],[.2142,.4111],[.2138,.4034],[.2125,.396],[.2103,.3889],[.2075,.3822],[.204,.376],[.1998,.3702],[.195,.3649],[.1895,.36],[.1835,.3557],[.1773,.3521],[.1708,.3491],[.1639,.3469],[.1569,.3453],[.1495,.3445],[.142,.3445],[.1346,.3456],[.1271,.3476],[.1197,.3507],[.1123,.3548],[.105,.36],[.1048,.3685],[.1041,.3774],[.103,.3867],[.1014,.3964],[.0994,.4065],[.097,.417],[.0942,.4277],[.0909,.4383],[.0874,.449],[.0834,.4597],[.0792,.4703],[.0745,.481],[.0695,.4914],[.064,.5014],[.0581,.511],[.0518,.5201],[.0451,.5288],[.038,.537],[.0417,.5462],[.0454,.5559],[.0493,.5661],[.0531,.5768],[.057,.5879],[.061,.5995],[.065,.6113],[.0688,.6229],[.0726,.6344],[.0763,.6457],[.08,.6569],[.0835,.668],[.0868,.6786],[.0897,.6882],[.0921,.697],[.0942,.7049],[.0958,.7119],[.097,.718],[.2409,.6743],[.2425,.6789]],h:[]},{o:[[.4674,.8469],[.4691,.8455],[.4716,.8436],[.4747,.8411],[.4785,.838],[.4829,.8345],[.4876,.8307],[.4928,.8266],[.4983,.8222],[.5042,.8175],[.5105,.8125],[.5171,.8073],[.5237,.8019],[.5305,.7964],[.5374,.7907],[.5444,.7849],[.5515,.779],[.5585,.7731],[.5653,.7673],[.5719,.7618],[.5782,.7563],[.5842,.7511],[.59,.746],[.5881,.7411],[.585,.7371],[.5807,.734],[.5753,.7318],[.5687,.7304],[.561,.73],[.043,.73],[.035,.758],[.397,.758],[.466,.848],[.4663,.8477]],h:[]}]},\u9999:{w:1,p:[{o:[[.351,-.047],[.3505,-.0494],[.349,-.0521],[.3465,-.055],[.343,-.0581],[.3385,-.0614],[.333,-.065],[.3267,-.0686],[.3199,-.0721],[.3126,-.0754],[.3048,-.0786],[.2964,-.0816],[.2875,-.0845],[.2783,-.0871],[.2689,-.0892],[.2594,-.0909],[.2497,-.0921],[.2399,-.0928],[.23,-.093],[.209,-.093],[.209,.317],[.209,.3532],[.1787,.3385],[.1313,.318],[.0821,.2992],[.031,.282],[.025,.292],[.0461,.3057],[.0666,.3202],[.0865,.3354],[.1059,.3513],[.1247,.368],[.143,.3855],[.1607,.4035],[.1777,.4218],[.1941,.4404],[.2099,.4593],[.225,.4785],[.2395,.498],[.2532,.5176],[.266,.537],[.2779,.5563],[.2888,.5753],[.294,.585],[.051,.585],[.043,.613],[.308,.613],[.433,.613],[.433,.7027],[.4236,.7021],[.3936,.7004],[.3635,.6989],[.3333,.6976],[.3029,.6964],[.2725,.6955],[.2422,.6948],[.2122,.6942],[.1826,.6939],[.1534,.6937],[.1245,.6938],[.096,.694],[.094,.709],[.1209,.7128],[.1481,.717],[.1757,.7215],[.2038,.7263],[.2322,.7315],[.261,.737],[.2899,.7428],[.3188,.7487],[.3475,.7549],[.3761,.7612],[.4046,.7678],[.433,.7745],[.461,.7813],[.4884,.7882],[.5152,.7951],[.5414,.8021],[.567,.809],[.592,.816],[.6161,.823],[.6389,.8299],[.6605,.8367],[.6809,.8436],[.7001,.8503],[.718,.857],[.842,.733],[.8385,.7309],[.8345,.7291],[.8301,.7278],[.8253,.7268],[.8201,.7262],[.8145,.726],[.8084,.7263],[.8019,.7271],[.7949,.7285],[.7874,.7304],[.7794,.7329],[.771,.736],[.7489,.7327],[.7258,.7296],[.7019,.7265],[.677,.7236],[.6512,.7207],[.6245,.718],[.5971,.7154],[.58,.7139],[.58,.613],[.77,.613],[.844,.711],[.8444,.7107],[.8456,.7098],[.8475,.7083],[.8502,.7061],[.8537,.7034],[.858,.7],[.8629,.6962],[.8681,.6921],[.8738,.6876],[.8798,.6829],[.8862,.6778],[.893,.6725],[.9001,.6669],[.9072,.6612],[.9145,.6554],[.9219,.6494],[.9294,.6433],[.937,.637],[.9446,.6307],[.9519,.6246],[.959,.6185],[.9659,.6126],[.9726,.6067],[.979,.601],[.9782,.5984],[.977,.5961],[.9755,.594],[.9737,.5921],[.9715,.5904],[.969,.589],[.9663,.5878],[.9633,.5868],[.9603,.586],[.957,.5854],[.9536,.5851],[.95,.585],[.58,.585],[.58,.5597],[.6127,.5592],[.6462,.5574],[.6777,.5543],[.7069,.55],[.734,.5445],[.7591,.538],[.7824,.5308],[.804,.523],[.8238,.5145],[.8418,.5053],[.858,.4955],[.8725,.4853],[.8855,.4748],[.8969,.4642],[.9067,.4535],[.9149,.4426],[.9215,.4315],[.9267,.4205],[.9306,.4097],[.9331,.3992],[.9344,.3891],[.9343,.3791],[.933,.3695],[.9305,.3604],[.9269,.3521],[.9223,.3445],[.9166,.3377],[.9098,.3317],[.902,.3265],[.8933,.3223],[.8839,.3194],[.8738,.3179],[.8629,.3176],[.8513,.3187],[.839,.321],[.8301,.3314],[.8206,.3418],[.8105,.3524],[.7999,.363],[.7887,.3737],[.777,.3845],[.7648,.3953],[.7523,.406],[.7395,.4166],[.7263,.4272],[.7128,.4376],[.699,.448],[.685,.4582],[.6709,.4682],[.6569,.4779],[.6428,.4873],[.6287,.4965],[.6145,.5055],[.6004,.5141],[.5866,.5222],[.58,.5259],[.58,.378],[.5796,.3768],[.5784,.3753],[.5764,.3735],[.5736,.3713],[.5699,.3688],[.5655,.366],[.5603,.363],[.5545,.3601],[.548,.3573],[.5408,.3544],[.533,.3517],[.5245,.349],[.5153,.3466],[.5056,.3446],[.4951,.343],[.4841,.3419],[.4723,.3412],[.46,.341],[.433,.341],[.433,.5122],[.4183,.4963],[.3854,.4659],[.3494,.4371],[.31,.41],[.2681,.3845],[.2325,.3651],[.359,.317],[.652,.317],[.715,.387],[.846,.288],[.8445,.286],[.8427,.2839],[.8406,.2819],[.8382,.2798],[.8355,.2777],[.8325,.2755],[.8292,.2734],[.8254,.2716],[.8214,.2699],[.8169,.2684],[.8122,.2671],[.807,.266],[.807,-.058],[.8064,-.0594],[.8047,-.0611],[.8019,-.063],[.7979,-.0651],[.7928,-.0674],[.7865,-.07],[.7795,-.0726],[.7721,-.0752],[.7642,-.0776],[.7561,-.08],[.7475,-.0823],[.7385,-.0845],[.7294,-.0865],[.7206,-.0881],[.7119,-.0894],[.7034,-.0903],[.6951,-.0908],[.687,-.091],[.662,-.091],[.662,-.02],[.351,-.02]],h:[[[.351,.164],[.662,.164],[.662,.289],[.351,.289]],[[.662,.008],[.662,.136],[.351,.136],[.351,.008]]]}]},ETHIOPIA:{w:3.357,p:[{o:[[.469,-.002],[.4532,-.0021],[.435,-.0022],[.4145,-.0025],[.3917,-.0029],[.3665,-.0034],[.339,-.004],[.208,-.005],[.1783,-.0048],[.1487,-.0043],[.119,-.0035],[.0893,-.0023],[.0597,-8e-4],[.03,.001],[.0302,.0168],[.0301,.0429],[.0297,.0793],[.0291,.1259],[.0282,.1828],[.027,.25],[.0261,.2894],[.0253,.3257],[.0248,.3588],[.0243,.3887],[.0241,.4154],[.024,.439],[.0242,.4841],[.0248,.5282],[.0257,.5713],[.0271,.6132],[.0289,.6541],[.031,.694],[.119,.697],[.1664,.6988],[.2099,.7003],[.2495,.7015],[.2852,.7023],[.3171,.7028],[.345,.703],[.3672,.7029],[.3892,.7024],[.411,.7017],[.4326,.7008],[.4539,.6995],[.475,.698],[.4762,.6908],[.4772,.6832],[.478,.6753],[.4786,.6669],[.4789,.6581],[.479,.649],[.4789,.6435],[.4788,.6369],[.4785,.6292],[.4781,.6206],[.4776,.6108],[.477,.6],[.4764,.5897],[.4759,.5802],[.4755,.5715],[.4752,.5636],[.4751,.5564],[.475,.55],[.4546,.546],[.4334,.5428],[.4115,.5403],[.3888,.5384],[.3653,.5374],[.341,.537],[.211,.536],[.2095,.5208],[.2082,.5064],[.2072,.493],[.2066,.4804],[.2061,.4688],[.206,.458],[.2062,.4502],[.2067,.4427],[.2075,.4355],[.2087,.4287],[.2102,.4222],[.212,.416],[.278,.424],[.2831,.4239],[.2889,.4238],[.2955,.4235],[.3029,.4231],[.3111,.4226],[.32,.422],[.333,.421],[.3345,.4109],[.3358,.4004],[.3367,.3897],[.3374,.3788],[.3379,.3675],[.338,.356],[.336,.276],[.3247,.2733],[.3122,.271],[.2985,.2692],[.2836,.268],[.2674,.2672],[.25,.267],[.224,.268],[.2218,.2679],[.2199,.2678],[.2182,.2675],[.2169,.2671],[.2158,.2666],[.215,.266],[.211,.214],[.2111,.2007],[.2114,.1882],[.212,.1765],[.2128,.1656],[.2138,.1554],[.215,.146],[.2323,.1459],[.2493,.1457],[.2662,.1452],[.283,.1447],[.2996,.1439],[.316,.143],[.3219,.1427],[.3282,.1423],[.335,.142],[.3422,.1417],[.3499,.1413],[.358,.141],[.3666,.1407],[.3757,.1404],[.3852,.1403],[.3953,.1401],[.4059,.14],[.417,.14],[.478,.142],[.4786,.1278],[.4791,.1157],[.4795,.1057],[.4798,.098],[.4799,.0924],[.48,.089],[.4797,.0723],[.4788,.0562],[.4773,.0408],[.4751,.0259],[.4724,.0116]],h:[]},{o:[[.93,.636],[.9298,.617],[.9292,.5987],[.9283,.581],[.9269,.564],[.9251,.5477],[.923,.532],[.9124,.5338],[.9026,.5353],[.8935,.5365],[.8852,.5373],[.8777,.5378],[.871,.538],[.824,.539],[.8161,.5389],[.8096,.5387],[.8045,.5383],[.8009,.5377],[.7987,.5369],[.798,.536],[.7974,.5305],[.7969,.5232],[.7965,.5142],[.7962,.5036],[.7961,.4911],[.796,.477],[.7962,.4394],[.7968,.3852],[.7977,.3145],[.7991,.2272],[.8009,.1234],[.803,.003],[.7931,.0015],[.7826,2e-4],[.7715,-8e-4],[.7599,-.0014],[.7477,-.0019],[.735,-.002],[.706,-.002],[.6896,-.0022],[.6736,-.0028],[.658,-.0037],[.6429,-.0051],[.6282,-.0069],[.614,-.009],[.613,-.007],[.6122,-.0045],[.6114,-.0014],[.6107,.0023],[.61,.0066],[.6095,.0115],[.6091,.0166],[.6088,.0216],[.6086,.0264],[.6086,.0311],[.6087,.0356],[.609,.04],[.609,.089],[.61,.179],[.6098,.2394],[.6091,.2993],[.608,.3588],[.6064,.4177],[.6044,.4761],[.602,.534],[.5981,.5355],[.5937,.5368],[.5887,.5377],[.5833,.5384],[.5774,.5389],[.571,.539],[.531,.538],[.5202,.5381],[.5104,.5386],[.5018,.5393],[.4941,.5402],[.4875,.5415],[.482,.543],[.481,.5456],[.4801,.5493],[.4793,.5543],[.4784,.5603],[.4777,.5676],[.477,.576],[.4764,.5852],[.4759,.5948],[.4755,.6048],[.4752,.6151],[.4751,.6259],[.475,.637],[.475,.6529],[.4751,.6672],[.4753,.68],[.4754,.6912],[.4757,.7009],[.476,.709],[.519,.709],[.558,.71],[.614,.71],[.672,.711],[.7201,.7107],[.7652,.7098],[.8073,.7083],[.8462,.7061],[.8821,.7034],[.915,.7],[.928,.7],[.9286,.6888],[.9291,.6778],[.9295,.667],[.9298,.6564],[.9299,.6461]],h:[]},{o:[[1.408,.003],[1.3936,9e-4],[1.3778,-9e-4],[1.3605,-.0022],[1.3418,-.0032],[1.3216,-.0038],[1.3,-.004],[1.2888,-.0041],[1.278,-.0042],[1.2675,-.0045],[1.2573,-.0049],[1.2475,-.0054],[1.238,-.006],[1.2361,.0102],[1.2343,.03],[1.2328,.0535],[1.2313,.0807],[1.2301,.1115],[1.229,.146],[1.2282,.1729],[1.2271,.1977],[1.2257,.2203],[1.2241,.2407],[1.2222,.2589],[1.22,.275],[1.182,.277],[1.1724,.2769],[1.1636,.2766],[1.1555,.276],[1.1482,.2752],[1.1417,.2742],[1.136,.273],[1.1351,.2634],[1.1343,.254],[1.1338,.2447],[1.1333,.2357],[1.1331,.2268],[1.133,.218],[1.133,.2036],[1.1331,.1906],[1.1333,.1787],[1.1334,.1682],[1.1337,.159],[1.134,.151],[1.134,.125],[1.135,.099],[1.1349,.0798],[1.1344,.0622],[1.1338,.0462],[1.1328,.0319],[1.1315,.0191],[1.13,.008],[1.1221,.004],[1.1136,8e-4],[1.1045,-.0018],[1.0949,-.0036],[1.0847,-.0046],[1.074,-.005],[1.0684,-.0049],[1.0624,-.0048],[1.056,-.0045],[1.0491,-.0041],[1.0418,-.0036],[1.034,-.003],[1.025,-.002],[1.0193,-.0014],[1.0143,-9e-4],[1.01,-5e-4],[1.0063,-2e-4],[1.0033,-1e-4],[1.001,0],[.969,-.002],[.9667,.0305],[.9643,.0681],[.962,.1108],[.9597,.1584],[.9573,.2112],[.955,.269],[.9529,.3282],[.9511,.3852],[.9497,.44],[.9488,.4926],[.9482,.5429],[.948,.591],[.948,.6163],[.9481,.639],[.9483,.659],[.9484,.6763],[.9487,.691],[.949,.703],[1.062,.705],[1.0705,.7048],[1.0788,.7042],[1.0868,.7033],[1.0944,.7019],[1.1019,.7001],[1.109,.698],[1.1106,.6833],[1.112,.6679],[1.1133,.6518],[1.1143,.6349],[1.1153,.6173],[1.116,.599],[1.117,.575],[1.1177,.5607],[1.1184,.5473],[1.1193,.5346],[1.1201,.5228],[1.121,.5117],[1.122,.5015],[1.1231,.4915],[1.1244,.4812],[1.126,.4706],[1.1278,.4597],[1.1298,.4485],[1.132,.437],[1.17,.433],[1.1733,.4331],[1.1766,.4332],[1.1799,.4335],[1.1831,.4339],[1.1863,.4344],[1.1895,.435],[1.1927,.4356],[1.1958,.4362],[1.1989,.4368],[1.2019,.4372],[1.205,.4376],[1.208,.438],[1.21,.438],[1.2121,.4632],[1.2139,.4881],[1.2152,.5128],[1.2162,.5371],[1.2168,.5612],[1.217,.585],[1.2169,.6026],[1.2167,.6206],[1.2163,.639],[1.2157,.6579],[1.2149,.6772],[1.214,.697],[1.2219,.6993],[1.2304,.7013],[1.2395,.7033],[1.2491,.705],[1.2593,.7066],[1.27,.708],[1.2809,.7092],[1.2918,.7102],[1.3025,.711],[1.3131,.7116],[1.3236,.7119],[1.334,.712],[1.3428,.7119],[1.3512,.7118],[1.3593,.7115],[1.3669,.7111],[1.3741,.7106],[1.381,.71]],h:[]},{o:[[1.66,.699],[1.6599,.6599],[1.6597,.6208],[1.6592,.5815],[1.6587,.5421],[1.6579,.5026],[1.657,.463],[1.6558,.4122],[1.6548,.3651],[1.654,.3217],[1.6534,.2821],[1.6531,.2462],[1.653,.214],[1.6532,.179],[1.6537,.1441],[1.6545,.1092],[1.6557,.0744],[1.6572,.0397],[1.659,.005],[1.6527,4e-4],[1.6437,-.0033],[1.632,-.0063],[1.6177,-.0083],[1.6007,-.0096],[1.581,-.01],[1.5695,-.01],[1.5591,-.0099],[1.5497,-.0097],[1.5414,-.0096],[1.5342,-.0093],[1.528,-.009],[1.516,-.008],[1.498,-.007],[1.491,-.0072],[1.4834,-.0079],[1.4752,-.009],[1.4664,-.0106],[1.457,-.0126],[1.447,-.015],[1.4488,.0143],[1.4503,.0442],[1.4515,.0747],[1.4523,.1059],[1.4528,.1376],[1.453,.17],[1.4529,.184],[1.4528,.2001],[1.4525,.2182],[1.4521,.2384],[1.4516,.2607],[1.451,.285],[1.45,.343],[1.4488,.3772],[1.4478,.4092],[1.447,.439],[1.4464,.4666],[1.4461,.4919],[1.446,.515],[1.4463,.5479],[1.447,.5807],[1.4483,.6132],[1.45,.6457],[1.4523,.6779],[1.455,.71],[1.4594,.7106],[1.4639,.7111],[1.4685,.7115],[1.4732,.7118],[1.4781,.7119],[1.483,.712],[1.4858,.712],[1.489,.7118],[1.4925,.7116],[1.4963,.7113],[1.5005,.711],[1.505,.7105],[1.5098,.7101],[1.5149,.7098],[1.5203,.7096],[1.5259,.7096],[1.5318,.7097],[1.538,.71],[1.5548,.7091],[1.5703,.7084],[1.5848,.708],[1.598,.7078],[1.6101,.7078],[1.621,.708],[1.66,.708]],h:[]},{o:[[2.153,.449],[2.153,.431],[2.1524,.4191],[2.1519,.4056],[2.1515,.3902],[2.1512,.3732],[2.1511,.3545],[2.151,.334],[2.1509,.3113],[2.1507,.2904],[2.1503,.2715],[2.1497,.2544],[2.1489,.2393],[2.148,.226],[2.145,.193],[2.1425,.1667],[2.1382,.1417],[2.1322,.118],[2.1246,.0957],[2.1151,.0747],[2.104,.055],[2.0986,.0481],[2.0923,.0416],[2.0852,.0352],[2.0773,.0292],[2.0686,.0235],[2.059,.018],[2.0488,.0128],[2.0383,.008],[2.0275,.0035],[2.0163,-7e-4],[2.0048,-.0045],[1.993,-.008],[1.9803,-.0114],[1.9669,-.0141],[1.9527,-.0163],[1.9379,-.0178],[1.9223,-.0187],[1.906,-.019],[1.8987,-.019],[1.8922,-.0189],[1.8865,-.0187],[1.8816,-.0186],[1.8774,-.0183],[1.874,-.018],[1.858,-.0163],[1.8425,-.0138],[1.8276,-.0106],[1.8133,-.0067],[1.7996,-.002],[1.7865,.0035],[1.7742,.0098],[1.7631,.017],[1.7531,.0251],[1.7443,.0342],[1.7366,.0441],[1.73,.055],[1.7226,.0706],[1.7164,.0876],[1.7115,.1057],[1.7078,.1252],[1.7053,.146],[1.704,.168],[1.702,.2],[1.7017,.2031],[1.7014,.2072],[1.7012,.2122],[1.7011,.2182],[1.701,.2251],[1.701,.233],[1.6995,.2601],[1.6982,.2869],[1.6972,.3132],[1.6966,.3392],[1.6961,.3648],[1.696,.39],[1.6961,.4053],[1.6963,.4207],[1.6967,.436],[1.6973,.4513],[1.6981,.4667],[1.699,.482],[1.7003,.4986],[1.7023,.5151],[1.7049,.5314],[1.7081,.5476],[1.712,.5636],[1.7165,.5795],[1.7218,.595],[1.7279,.6099],[1.7349,.6241],[1.7427,.6377],[1.7514,.6507],[1.761,.663],[1.783,.675],[1.8047,.6845],[1.827,.6922],[1.85,.6983],[1.8737,.7026],[1.898,.7051],[1.923,.706],[1.9388,.7057],[1.9544,.7046],[1.9696,.7029],[1.9846,.7004],[1.9992,.6973],[2.0135,.6935],[2.0274,.689],[2.0407,.6839],[2.0534,.6781],[2.0655,.6717],[2.077,.6647],[2.088,.657],[2.099,.6464],[2.1087,.6358],[2.117,.6252],[2.124,.6148],[2.1297,.6044],[2.134,.594],[2.1378,.5833],[2.1412,.5727],[2.1442,.562],[2.1469,.5513],[2.1491,.5407],[2.151,.53],[2.1519,.5196],[2.1527,.5092],[2.1532,.4988],[2.1537,.4882],[2.1539,.4776],[2.154,.467]],h:[[[1.992,.473],[1.9911,.4822],[1.9896,.4909],[1.9876,.4994],[1.9851,.5074],[1.9821,.5152],[1.9785,.5225],[1.9745,.5293],[1.9701,.5354],[1.9654,.5409],[1.9603,.5456],[1.9548,.5497],[1.949,.553],[1.9463,.5539],[1.9437,.5547],[1.941,.5553],[1.9383,.5557],[1.9357,.5559],[1.933,.556],[1.925,.5556],[1.9171,.5542],[1.9092,.552],[1.9014,.5489],[1.8937,.5449],[1.886,.54],[1.882,.5364],[1.8781,.5324],[1.8741,.5279],[1.8702,.5229],[1.8663,.5174],[1.8625,.5115],[1.8588,.5053],[1.8554,.4991],[1.8524,.4929],[1.8496,.4866],[1.8472,.4803],[1.845,.474],[1.8419,.4587],[1.8394,.442],[1.8375,.424],[1.8361,.4047],[1.8353,.384],[1.835,.362],[1.835,.3511],[1.8351,.3412],[1.8353,.3322],[1.8354,.3242],[1.8357,.3171],[1.836,.311],[1.836,.312],[1.8373,.305],[1.8384,.2972],[1.8395,.2888],[1.8404,.2796],[1.8413,.2696],[1.842,.259],[1.843,.245],[1.8444,.2291],[1.846,.2146],[1.8478,.2015],[1.8497,.1899],[1.8518,.1797],[1.854,.171],[1.854,.172],[1.8572,.1656],[1.8609,.1597],[1.8651,.1544],[1.8698,.1496],[1.8749,.1453],[1.8805,.1415],[1.8864,.1383],[1.8924,.1357],[1.8986,.1336],[1.9049,.1322],[1.9114,.1313],[1.918,.131],[1.9233,.1312],[1.9287,.1318],[1.9341,.1329],[1.9396,.1343],[1.945,.1362],[1.9505,.1385],[1.9559,.1412],[1.961,.1442],[1.9659,.1476],[1.9705,.1514],[1.9749,.1555],[1.979,.16],[1.9821,.1642],[1.9848,.1682],[1.9871,.172],[1.989,.1756],[1.9905,.1789],[1.9915,.182],[1.9923,.1853],[1.9929,.1891],[1.9934,.1935],[1.9937,.1984],[1.9939,.2039],[1.994,.21],[1.994,.2154],[1.9941,.2203],[1.9943,.2248],[1.9944,.2287],[1.9947,.2321],[1.995,.235],[1.996,.248],[1.997,.267],[1.997,.281],[1.998,.3],[1.998,.348],[1.996,.416],[1.996,.421]]]},{o:[[2.6608,.4443],[2.656,.426],[2.6495,.4083],[2.6413,.391],[2.6315,.3743],[2.62,.358],[2.6072,.3426],[2.5933,.3283],[2.5785,.3151],[2.5627,.3031],[2.5458,.2922],[2.528,.2825],[2.5095,.2741],[2.4907,.2672],[2.4715,.2619],[2.452,.2581],[2.4322,.2558],[2.412,.255],[2.4109,.255],[2.4098,.2549],[2.4085,.2549],[2.4071,.2548],[2.4056,.2547],[2.404,.2545],[2.4023,.2544],[2.4004,.2543],[2.3985,.2544],[2.3964,.2545],[2.3943,.2547],[2.392,.255],[2.3923,.251],[2.3925,.247],[2.3926,.243],[2.3927,.239],[2.3926,.235],[2.3925,.231],[2.3923,.2271],[2.3922,.2232],[2.3921,.2195],[2.3921,.2159],[2.392,.2124],[2.392,.209],[2.392,.006],[2.381,.005],[2.3709,.0026],[2.3586,6e-4],[2.344,-.001],[2.3272,-.0021],[2.3082,-.0028],[2.287,-.003],[2.2706,-.0029],[2.2546,-.0024],[2.239,-.0018],[2.2239,-8e-4],[2.2092,5e-4],[2.195,.002],[2.1938,.0383],[2.1928,.0826],[2.192,.1348],[2.1914,.1949],[2.1911,.263],[2.191,.339],[2.191,.46],[2.1909,.5119],[2.1907,.5588],[2.1902,.6008],[2.1897,.6378],[2.1889,.6699],[2.188,.697],[2.2139,.7037],[2.2401,.7092],[2.2668,.7135],[2.2938,.7166],[2.3212,.7184],[2.349,.719],[2.3909,.7175],[2.4307,.7129],[2.4684,.7054],[2.5039,.6948],[2.5373,.6812],[2.5685,.6645],[2.5963,.6445],[2.6194,.621],[2.6379,.5939],[2.6516,.5632],[2.6607,.5289],[2.665,.491],[2.665,.49],[2.665,.484],[2.6649,.4786],[2.6648,.4738],[2.6646,.4696],[2.6643,.466],[2.664,.463]],h:[[[2.3643,.5521],[2.3646,.5449],[2.3647,.5365],[2.3649,.5269],[2.365,.5161],[2.365,.504],[2.365,.495],[2.365,.4853],[2.3652,.4762],[2.3654,.4676],[2.3657,.4597],[2.366,.4523],[2.3665,.4455],[2.3671,.4391],[2.3679,.433],[2.3689,.4271],[2.3701,.4215],[2.3714,.4161],[2.373,.411],[2.387,.411],[2.3898,.411],[2.3934,.411],[2.3979,.411],[2.4032,.411],[2.4094,.411],[2.4165,.411],[2.4238,.4112],[2.4308,.4117],[2.4375,.4125],[2.4438,.4137],[2.4498,.4152],[2.4555,.417],[2.4608,.4192],[2.4657,.4219],[2.4701,.425],[2.4742,.4286],[2.4778,.4326],[2.481,.437],[2.4841,.4428],[2.4866,.4489],[2.4885,.4552],[2.4899,.4619],[2.4907,.4688],[2.491,.476],[2.4906,.4849],[2.4892,.4936],[2.487,.502],[2.4839,.5102],[2.4799,.5182],[2.475,.526],[2.467,.535],[2.4616,.5394],[2.456,.5432],[2.4503,.5465],[2.4443,.5492],[2.4383,.5514],[2.432,.553],[2.4257,.5542],[2.4193,.5553],[2.4129,.5561],[2.4064,.5568],[2.4,.5572],[2.3935,.5575],[2.3873,.5577],[2.3816,.5578],[2.3764,.5579],[2.3717,.5579],[2.3676,.558],[2.364,.558]]]},{o:[[2.9,.699],[2.8999,.6599],[2.8997,.6208],[2.8992,.5815],[2.8987,.5421],[2.8979,.5026],[2.897,.463],[2.8958,.4122],[2.8948,.3651],[2.894,.3217],[2.8934,.2821],[2.8931,.2462],[2.893,.214],[2.8932,.179],[2.8937,.1441],[2.8945,.1092],[2.8957,.0744],[2.8972,.0397],[2.899,.005],[2.8927,4e-4],[2.8837,-.0033],[2.872,-.0063],[2.8577,-.0083],[2.8407,-.0096],[2.821,-.01],[2.8095,-.01],[2.7991,-.0099],[2.7898,-.0097],[2.7814,-.0096],[2.7742,-.0093],[2.768,-.009],[2.756,-.008],[2.738,-.007],[2.731,-.0072],[2.7234,-.0079],[2.7153,-.009],[2.7064,-.0106],[2.697,-.0126],[2.687,-.015],[2.6888,.0143],[2.6903,.0442],[2.6915,.0747],[2.6923,.1059],[2.6928,.1376],[2.693,.17],[2.6929,.184],[2.6928,.2001],[2.6925,.2182],[2.6921,.2384],[2.6916,.2607],[2.691,.285],[2.69,.343],[2.6888,.3772],[2.6878,.4092],[2.687,.439],[2.6864,.4666],[2.6861,.4919],[2.686,.515],[2.6862,.5479],[2.687,.5807],[2.6883,.6132],[2.69,.6457],[2.6923,.6779],[2.695,.71],[2.6994,.7106],[2.7039,.7111],[2.7085,.7115],[2.7132,.7118],[2.7181,.7119],[2.723,.712],[2.7258,.712],[2.729,.7118],[2.7325,.7116],[2.7363,.7113],[2.7405,.711],[2.745,.7105],[2.7498,.7101],[2.7549,.7098],[2.7603,.7096],[2.7659,.7096],[2.7718,.7097],[2.778,.71],[2.7948,.7091],[2.8103,.7084],[2.8247,.708],[2.838,.7078],[2.8501,.7078],[2.861,.708],[2.9,.708]],h:[]},{o:[[3.2921,-.0097],[3.2768,-.0088],[3.261,-.0073],[3.2448,-.0051],[3.2281,-.0024],[3.211,.001],[3.2084,.0085],[3.2054,.0183],[3.202,.0305],[3.1981,.045],[3.1938,.0618],[3.189,.081],[3.1842,.1005],[3.1797,.1177],[3.1755,.1325],[3.1717,.145],[3.1682,.1552],[3.165,.163],[3.145,.164],[3.128,.163],[3.1265,.158],[3.1248,.1511],[3.1227,.1422],[3.1204,.1314],[3.1179,.1187],[3.115,.104],[3.1127,.0914],[3.1103,.0796],[3.108,.0686],[3.1057,.0584],[3.1033,.0491],[3.101,.0405],[3.0985,.0325],[3.0957,.0247],[3.0925,.0171],[3.089,.0098],[3.0852,.0028],[3.081,-.004],[3.0774,-.0046],[3.0732,-.0051],[3.0685,-.0055],[3.0632,-.0058],[3.0574,-.0059],[3.051,-.006],[3.0474,-.0059],[3.0427,-.0058],[3.0368,-.0055],[3.0297,-.0051],[3.0214,-.0046],[3.012,-.004],[2.9851,-.0028],[2.9626,-.0018],[2.9442,-.001],[2.9302,-4e-4],[2.9205,-1e-4],[2.915,0],[2.9151,.002],[2.9152,.0048],[2.9155,.0084],[2.9159,.0127],[2.9164,.0177],[2.917,.0235],[2.9177,.0298],[2.9186,.0363],[2.9195,.0431],[2.9206,.0502],[2.9217,.0575],[2.923,.065],[2.945,.191],[2.9536,.2416],[2.9621,.2899],[2.9704,.336],[2.9786,.3799],[2.9866,.4216],[2.9945,.461],[3.0027,.4997],[3.0118,.5391],[3.0216,.5793],[3.0323,.6201],[3.0437,.6617],[3.056,.704],[3.0609,.7046],[3.0664,.7051],[3.0725,.7055],[3.0791,.7058],[3.0863,.7059],[3.094,.706],[3.1,.706],[3.1216,.7061],[3.143,.7066],[3.1643,.7073],[3.1853,.7082],[3.2062,.7095],[3.227,.711],[3.2309,.6954],[3.2348,.6798],[3.2385,.6644],[3.2421,.649],[3.2456,.6337],[3.249,.6185],[3.2523,.6036],[3.2554,.5892],[3.2585,.5754],[3.2614,.5621],[3.2643,.5493],[3.267,.537],[3.2771,.4933],[3.286,.4547],[3.2938,.4213],[3.3003,.393],[3.3058,.3699],[3.31,.352],[3.376,-.003],[3.3652,-.0051],[3.3541,-.0069],[3.3428,-.0083],[3.3311,-.0092],[3.3192,-.0098],[3.307,-.01]],h:[[[3.145,.501],[3.1449,.5003],[3.1448,.4983],[3.1445,.495],[3.1441,.4903],[3.1436,.4843],[3.143,.477],[3.1419,.4529],[3.1407,.4304],[3.1393,.4098],[3.1377,.3908],[3.1359,.3735],[3.134,.358],[3.125,.291],[3.167,.291],[3.1603,.3521],[3.1549,.4021],[3.1507,.441],[3.1479,.4688],[3.1463,.4854],[3.146,.491]]]}]},KENYA:{w:2.307,p:[{o:[[.479,.002],[.4679,-4e-4],[.4564,-.0024],[.4447,-.004],[.4328,-.0051],[.4205,-.0058],[.408,-.006],[.4012,-.0059],[.3937,-.0058],[.3852,-.0055],[.376,-.0051],[.3659,-.0046],[.355,-.004],[.3508,-.0037],[.3456,-.0034],[.3392,-.0032],[.3319,-.0031],[.3235,-.003],[.314,-.003],[.3052,.0079],[.2967,.0192],[.2885,.0309],[.2807,.043],[.2732,.0555],[.266,.0685],[.2589,.0822],[.2514,.097],[.2437,.1129],[.2358,.1298],[.2275,.1479],[.219,.167],[.2174,.1704],[.2158,.1739],[.2144,.1776],[.213,.1814],[.2117,.1854],[.2105,.1895],[.2094,.1934],[.2086,.1967],[.2079,.1994],[.2074,.2015],[.2071,.203],[.207,.204],[.204,.216],[.2,.229],[.2001,.2113],[.2002,.1922],[.2005,.1718],[.2009,.1499],[.2014,.1266],[.202,.102],[.2026,.082],[.2031,.0634],[.2035,.0462],[.2038,.0304],[.2039,.016],[.204,.003],[.1917,-1e-4],[.1787,-.0026],[.165,-.0045],[.1507,-.0059],[.1357,-.0067],[.12,-.007],[.1038,-.0067],[.088,-.0059],[.0725,-.0045],[.0573,-.0026],[.0425,-1e-4],[.028,.003],[.0268,.0326],[.0258,.0636],[.025,.0958],[.0244,.1292],[.0241,.164],[.024,.2],[.0241,.2396],[.0243,.2792],[.0248,.3187],[.0253,.3582],[.0261,.3976],[.027,.437],[.0279,.4778],[.0287,.52],[.0293,.5637],[.0297,.609],[.0299,.6558],[.03,.704],[.0418,.7043],[.055,.7043],[.0698,.7043],[.086,.704],[.1037,.7036],[.123,.703],[.1303,.7027],[.1393,.7024],[.1502,.7023],[.163,.7021],[.1776,.702],[.194,.702],[.1943,.6863],[.1946,.6644],[.1948,.6365],[.1949,.6024],[.195,.5623],[.195,.516],[.195,.496],[.2057,.5134],[.2157,.5302],[.225,.5465],[.2337,.5622],[.2417,.5774],[.249,.592],[.2606,.6137],[.272,.6342],[.2833,.6535],[.2943,.6716],[.3053,.6884],[.316,.704],[.382,.703],[.3988,.7034],[.4153,.7033],[.4315,.7027],[.4473,.7017],[.4628,.7001],[.478,.698],[.4738,.684],[.469,.6701],[.4637,.6561],[.458,.6422],[.4517,.6283],[.445,.6145],[.4375,.6],[.4291,.5841],[.4198,.5669],[.4094,.5483],[.3982,.5283],[.386,.507],[.38,.497],[.3674,.4765],[.355,.455],[.3427,.4325],[.3307,.409],[.3187,.3845],[.307,.359]],h:[]},{o:[[.928,-.002],[.9122,-.0021],[.894,-.0022],[.8735,-.0025],[.8507,-.0029],[.8255,-.0034],[.798,-.004],[.667,-.005],[.6373,-.0048],[.6077,-.0043],[.578,-.0035],[.5483,-.0023],[.5187,-8e-4],[.489,.001],[.4892,.0168],[.4891,.0429],[.4888,.0793],[.4881,.1259],[.4872,.1828],[.486,.25],[.4851,.2894],[.4843,.3257],[.4838,.3588],[.4833,.3887],[.4831,.4154],[.483,.439],[.4832,.4841],[.4838,.5282],[.4848,.5713],[.4861,.6132],[.4879,.6541],[.49,.694],[.578,.697],[.6254,.6988],[.6689,.7003],[.7085,.7015],[.7442,.7023],[.7761,.7028],[.804,.703],[.8262,.7029],[.8482,.7024],[.87,.7017],[.8916,.7008],[.9129,.6995],[.934,.698],[.9352,.6908],[.9362,.6832],[.937,.6753],[.9376,.6669],[.9379,.6581],[.938,.649],[.9379,.6435],[.9378,.6369],[.9375,.6292],[.9371,.6206],[.9366,.6108],[.936,.6],[.9354,.5897],[.9349,.5802],[.9345,.5715],[.9342,.5636],[.9341,.5564],[.934,.55],[.9136,.546],[.8924,.5428],[.8705,.5403],[.8478,.5384],[.8243,.5374],[.8,.537],[.67,.536],[.6685,.5208],[.6672,.5064],[.6663,.493],[.6656,.4804],[.6651,.4688],[.665,.458],[.6652,.4502],[.6657,.4427],[.6665,.4355],[.6677,.4287],[.6692,.4222],[.671,.416],[.737,.424],[.7421,.4239],[.7479,.4238],[.7545,.4235],[.7619,.4231],[.7701,.4226],[.779,.422],[.792,.421],[.7935,.4109],[.7948,.4004],[.7957,.3897],[.7964,.3788],[.7969,.3675],[.797,.356],[.795,.276],[.7837,.2733],[.7712,.271],[.7575,.2692],[.7426,.268],[.7264,.2672],[.709,.267],[.683,.268],[.6808,.2679],[.6789,.2678],[.6773,.2675],[.6759,.2671],[.6748,.2666],[.674,.266],[.67,.214],[.6701,.2007],[.6704,.1882],[.671,.1765],[.6718,.1656],[.6728,.1554],[.674,.146],[.6913,.1459],[.7083,.1457],[.7252,.1452],[.742,.1447],[.7586,.1439],[.775,.143],[.7809,.1427],[.7872,.1423],[.794,.142],[.8012,.1417],[.8089,.1413],[.817,.141],[.8256,.1407],[.8347,.1404],[.8442,.1403],[.8543,.1401],[.8649,.14],[.876,.14],[.937,.142],[.9376,.1278],[.9381,.1157],[.9385,.1057],[.9388,.098],[.9389,.0924],[.939,.089],[.9387,.0723],[.9378,.0562],[.9363,.0408],[.9341,.0259],[.9314,.0116]],h:[]},{o:[[1.219,.084],[1.1992,.1276],[1.1818,.1666],[1.1667,.2008],[1.1541,.2302],[1.1439,.255],[1.136,.275],[1.136,.083],[1.136,.0634],[1.1361,.046],[1.1362,.0307],[1.1364,.0177],[1.1367,.0068],[1.137,-.002],[1.1279,-.0044],[1.1184,-.0064],[1.1087,-.008],[1.0988,-.0091],[1.0885,-.0098],[1.078,-.01],[1.0744,-.0099],[1.0702,-.0098],[1.0655,-.0095],[1.0602,-.0091],[1.0544,-.0086],[1.048,-.008],[1.041,-.0074],[1.0347,-.0069],[1.029,-.0065],[1.024,-.0062],[1.0197,-.0061],[1.016,-.006],[.967,-.004],[.967,.071],[.9669,.0938],[.9668,.1197],[.9665,.1485],[.9661,.1803],[.9656,.2152],[.965,.253],[.9647,.2744],[.9644,.2991],[.9643,.3272],[.9641,.3588],[.964,.3937],[.964,.432],[.9643,.4842],[.965,.5336],[.9663,.58],[.968,.6236],[.9702,.6642],[.973,.702],[.9822,.7041],[.9917,.7059],[1.0015,.7073],[1.0117,.7082],[1.0222,.7088],[1.033,.709],[1.0406,.7089],[1.0487,.7086],[1.0574,.708],[1.0666,.7072],[1.0763,.7062],[1.0865,.705],[1.0965,.7036],[1.1053,.7019],[1.1131,.7],[1.1198,.6979],[1.1255,.6956],[1.13,.693],[1.1348,.6838],[1.1401,.6734],[1.1456,.6619],[1.1516,.6492],[1.1578,.6354],[1.1645,.6205],[1.1713,.605],[1.178,.5896],[1.1846,.5741],[1.1912,.5587],[1.1976,.5433],[1.204,.528],[1.244,.436],[1.2434,.46],[1.2429,.4854],[1.2425,.5122],[1.2422,.5404],[1.2421,.57],[1.242,.601],[1.242,.6253],[1.2421,.647],[1.2423,.666],[1.2424,.6823],[1.2427,.696],[1.243,.707],[1.2568,.7094],[1.2709,.7114],[1.2853,.713],[1.2999,.7141],[1.3148,.7148],[1.33,.715],[1.3431,.7147],[1.3563,.714],[1.3698,.7127],[1.3833,.711],[1.3971,.7087],[1.411,.706],[1.411,-.003],[1.4098,-.0031],[1.4083,-.0033],[1.4065,-.0037],[1.4043,-.0043],[1.4018,-.0051],[1.399,-.006],[1.3953,-.0072],[1.3907,-.0082],[1.3853,-.009],[1.379,-.0096],[1.3719,-.0099],[1.364,-.01],[1.3611,-.0102],[1.3559,-.0101],[1.3482,-.0097],[1.3382,-.0091],[1.3258,-.0082],[1.311,-.007],[1.3068,-.0067],[1.3023,-.0063],[1.2974,-.006],[1.2921,-.0057],[1.2865,-.0053],[1.2805,-.005],[1.2748,-.0047],[1.2699,-.0046],[1.2659,-.0045],[1.2627,-.0046],[1.2604,-.0047],[1.259,-.005]],h:[]},{o:[[1.561,-.004],[1.5557,-.0041],[1.5498,-.0042],[1.5433,-.0045],[1.5361,-.0049],[1.5284,-.0054],[1.52,-.006],[1.478,-.007],[1.4712,-.0069],[1.464,-.0067],[1.4565,-.0063],[1.4487,-.0057],[1.4405,-.0049],[1.432,-.004],[1.4412,.0229],[1.4529,.0556],[1.467,.094],[1.4836,.1382],[1.5026,.1882],[1.524,.244],[1.565,.348],[1.5615,.3613],[1.5578,.3745],[1.5537,.3876],[1.5494,.4007],[1.5449,.4136],[1.54,.4265],[1.5348,.4397],[1.5291,.4538],[1.523,.4686],[1.5164,.4843],[1.5094,.5007],[1.502,.518],[1.4934,.5395],[1.4855,.5592],[1.4784,.5773],[1.472,.5936],[1.4664,.6081],[1.4615,.621],[1.4571,.6331],[1.4529,.6454],[1.4489,.658],[1.4451,.6708],[1.4414,.6838],[1.438,.697],[1.4449,.6968],[1.453,.6969],[1.4623,.6973],[1.4727,.6979],[1.4843,.6988],[1.497,.7],[1.5072,.7012],[1.5164,.7022],[1.5248,.703],[1.5321,.7036],[1.5385,.7039],[1.544,.704],[1.5553,.7036],[1.566,.7026],[1.576,.7007],[1.5853,.6982],[1.594,.695],[1.602,.691],[1.6053,.6782],[1.6091,.6643],[1.6134,.6495],[1.6182,.6337],[1.6236,.6168],[1.6295,.599],[1.6356,.581],[1.6417,.5637],[1.6476,.547],[1.6535,.531],[1.6593,.5157],[1.665,.501],[1.6673,.5063],[1.6708,.5156],[1.6755,.5288],[1.6814,.5459],[1.6886,.567],[1.697,.592],[1.7063,.6197],[1.7141,.6429],[1.7205,.6615],[1.7254,.6756],[1.7289,.6851],[1.731,.69],[1.7493,.6934],[1.7676,.6961],[1.7857,.6983],[1.8039,.6998],[1.822,.7007],[1.84,.701],[1.8508,.7009],[1.8611,.7006],[1.871,.7],[1.8804,.6992],[1.8894,.6982],[1.898,.697],[1.8897,.6672],[1.8808,.6377],[1.8713,.6086],[1.8611,.5799],[1.8504,.5515],[1.839,.5235],[1.8266,.4945],[1.8129,.4631],[1.7977,.4294],[1.7812,.3933],[1.7633,.3548],[1.744,.314],[1.7284,.282],[1.7138,.2514],[1.7,.2221],[1.6871,.1942],[1.6751,.1677],[1.664,.1425],[1.6535,.1179],[1.6434,.0932],[1.6338,.0684],[1.6244,.0434],[1.6155,.0183],[1.607,-.007],[1.5991,-.0061],[1.5912,-.0053],[1.5835,-.0047],[1.5759,-.0043],[1.5684,-.0041]],h:[]},{o:[[2.2421,-.0097],[2.2268,-.0088],[2.211,-.0073],[2.1948,-.0051],[2.1781,-.0024],[2.161,.001],[2.1584,.0085],[2.1554,.0183],[2.152,.0305],[2.1481,.045],[2.1438,.0618],[2.139,.081],[2.1342,.1005],[2.1297,.1177],[2.1255,.1325],[2.1217,.145],[2.1182,.1552],[2.115,.163],[2.095,.164],[2.078,.163],[2.0765,.158],[2.0748,.1511],[2.0728,.1422],[2.0704,.1314],[2.0679,.1187],[2.065,.104],[2.0627,.0914],[2.0603,.0796],[2.058,.0686],[2.0557,.0584],[2.0533,.0491],[2.051,.0405],[2.0485,.0325],[2.0457,.0247],[2.0425,.0171],[2.039,.0098],[2.0352,.0028],[2.031,-.004],[2.0274,-.0046],[2.0232,-.0051],[2.0185,-.0055],[2.0132,-.0058],[2.0074,-.0059],[2.001,-.006],[1.9974,-.0059],[1.9927,-.0058],[1.9868,-.0055],[1.9797,-.0051],[1.9714,-.0046],[1.962,-.004],[1.9351,-.0028],[1.9126,-.0018],[1.8942,-.001],[1.8802,-4e-4],[1.8705,-1e-4],[1.865,0],[1.8651,.002],[1.8652,.0048],[1.8655,.0084],[1.8659,.0127],[1.8664,.0177],[1.867,.0235],[1.8677,.0298],[1.8686,.0363],[1.8695,.0431],[1.8706,.0502],[1.8717,.0575],[1.873,.065],[1.895,.191],[1.9036,.2416],[1.9121,.2899],[1.9204,.336],[1.9286,.3799],[1.9366,.4216],[1.9445,.461],[1.9527,.4997],[1.9618,.5391],[1.9716,.5793],[1.9823,.6201],[1.9937,.6617],[2.006,.704],[2.0109,.7046],[2.0164,.7051],[2.0225,.7055],[2.0291,.7058],[2.0363,.7059],[2.044,.706],[2.05,.706],[2.0716,.7061],[2.093,.7066],[2.1143,.7073],[2.1353,.7082],[2.1562,.7095],[2.177,.711],[2.1809,.6954],[2.1848,.6798],[2.1885,.6644],[2.1921,.649],[2.1956,.6337],[2.199,.6185],[2.2023,.6036],[2.2054,.5892],[2.2085,.5754],[2.2114,.5621],[2.2143,.5493],[2.217,.537],[2.2271,.4933],[2.236,.4547],[2.2437,.4213],[2.2503,.393],[2.2557,.3699],[2.26,.352],[2.326,-.003],[2.3152,-.0051],[2.3041,-.0069],[2.2927,-.0083],[2.2811,-.0092],[2.2692,-.0098],[2.257,-.01]],h:[[[2.095,.501],[2.0949,.5003],[2.0948,.4983],[2.0945,.495],[2.0941,.4903],[2.0936,.4843],[2.093,.477],[2.0919,.4529],[2.0907,.4304],[2.0892,.4098],[2.0877,.3908],[2.0859,.3735],[2.084,.358],[2.075,.291],[2.117,.291],[2.1103,.3521],[2.1049,.4021],[2.1008,.441],[2.0979,.4688],[2.0963,.4854],[2.096,.491]]]}]},COLOMBIA:{w:3.587,p:[{o:[[.195,.348],[.1951,.3279],[.1953,.3089],[.1958,.291],[.1963,.2742],[.1971,.2586],[.198,.244],[.1993,.235],[.2011,.2262],[.2035,.2174],[.2064,.2087],[.2099,.2],[.214,.1915],[.2185,.1835],[.2232,.1763],[.2283,.1701],[.2336,.1648],[.2391,.1605],[.245,.157],[.2562,.1573],[.2664,.1597],[.2757,.164],[.2841,.1703],[.2915,.1787],[.298,.189],[.297,.189],[.2998,.1959],[.302,.2038],[.3038,.2127],[.305,.2228],[.3058,.2339],[.306,.246],[.3061,.2556],[.3064,.2646],[.307,.2727],[.3078,.2802],[.3088,.287],[.31,.293],[.3183,.2918],[.3264,.2908],[.3345,.29],[.3424,.2894],[.3503,.2891],[.358,.289],[.404,.29],[.4159,.2898],[.4276,.2891],[.439,.288],[.4502,.2864],[.4612,.2844],[.472,.282],[.4757,.2702],[.4787,.2583],[.481,.2462],[.4827,.234],[.4837,.2216],[.484,.209],[.4832,.1902],[.4808,.1717],[.4769,.1535],[.4713,.1357],[.4642,.1182],[.4555,.101],[.4454,.0845],[.4341,.0691],[.4216,.0548],[.4079,.0414],[.3931,.0292],[.377,.018],[.36,.0082],[.3424,0],[.3242,-.0065],[.3054,-.0113],[.286,-.0145],[.266,-.016],[.2598,-.0169],[.2533,-.0177],[.2465,-.0182],[.2393,-.0187],[.2318,-.0189],[.224,-.019],[.1985,-.018],[.1741,-.0151],[.1507,-.0103],[.1284,-.0034],[.1072,.0053],[.087,.016],[.0688,.0286],[.0534,.0432],[.041,.0597],[.0314,.0782],[.0248,.0986],[.021,.121],[.0195,.1548],[.0182,.1893],[.0173,.2248],[.0166,.261],[.0161,.2981],[.016,.336],[.016,.3667],[.0161,.3956],[.0163,.4225],[.0164,.4476],[.0167,.4707],[.017,.492],[.018,.537],[.0178,.5421],[.0178,.5475],[.0181,.5531],[.0187,.559],[.0195,.5651],[.0205,.5715],[.0217,.5779],[.0231,.584],[.0246,.5899],[.0263,.5955],[.0281,.6009],[.03,.606],[.0332,.6137],[.0366,.6213],[.0404,.629],[.0444,.6367],[.0488,.6443],[.0535,.652],[.0584,.6594],[.0633,.6664],[.0684,.673],[.0735,.6791],[.0787,.6848],[.084,.69],[.0916,.6955],[.1002,.7008],[.11,.7057],[.1209,.7104],[.1329,.7149],[.146,.719],[.1591,.7227],[.1723,.7257],[.1857,.728],[.1993,.7297],[.2131,.7307],[.227,.731],[.2494,.7301],[.2714,.7275],[.293,.7231],[.3141,.717],[.3348,.7091],[.355,.6995],[.3743,.6884],[.3923,.6759],[.409,.6623],[.4243,.6473],[.4383,.631],[.451,.6135],[.462,.5951],[.471,.5761],[.478,.5566],[.483,.5366],[.486,.5161],[.487,.495],[.4866,.4823],[.4854,.4697],[.4835,.457],[.4808,.4443],[.4773,.4317],[.473,.419],[.4594,.4163],[.4466,.414],[.4345,.4123],[.4232,.411],[.4127,.4103],[.403,.41],[.3895,.4104],[.3744,.4114],[.3578,.4133],[.3394,.4158],[.3195,.419],[.298,.423],[.295,.461],[.2941,.4757],[.2928,.4892],[.2911,.5014],[.289,.5123],[.2865,.522],[.2835,.5305],[.2797,.5377],[.2748,.5434],[.2686,.5479],[.2613,.5509],[.2527,.5527],[.243,.553],[.2427,.553],[.2423,.5529],[.2419,.5529],[.2414,.5528],[.241,.5527],[.2405,.5525],[.24,.5523],[.2393,.5522],[.2386,.5521],[.2378,.5521],[.237,.552],[.236,.552],[.237,.552],[.2274,.55],[.2194,.5474],[.213,.5443],[.2081,.5404],[.2048,.536],[.203,.531],[.2023,.5281],[.2016,.5222],[.2008,.5132],[.1999,.5012],[.199,.4861],[.198,.468],[.1971,.4483],[.1963,.4284],[.1958,.4085],[.1953,.3884],[.1951,.3683]],h:[]},{o:[[.958,.449],[.958,.431],[.9574,.4191],[.9569,.4056],[.9565,.3902],[.9562,.3732],[.9561,.3545],[.956,.334],[.9559,.3113],[.9557,.2904],[.9553,.2715],[.9547,.2544],[.9539,.2393],[.953,.226],[.95,.193],[.9475,.1667],[.9432,.1417],[.9373,.118],[.9296,.0957],[.9201,.0747],[.909,.055],[.9036,.0481],[.8973,.0416],[.8902,.0352],[.8823,.0292],[.8736,.0235],[.864,.018],[.8538,.0128],[.8433,.008],[.8325,.0035],[.8213,-7e-4],[.8098,-.0045],[.798,-.008],[.7853,-.0114],[.7719,-.0141],[.7578,-.0163],[.7429,-.0178],[.7273,-.0187],[.711,-.019],[.7037,-.019],[.6972,-.0189],[.6915,-.0187],[.6866,-.0186],[.6824,-.0183],[.679,-.018],[.663,-.0163],[.6475,-.0138],[.6326,-.0106],[.6183,-.0067],[.6046,-.002],[.5915,.0035],[.5792,.0098],[.5681,.017],[.5581,.0251],[.5493,.0342],[.5416,.0441],[.535,.055],[.5276,.0706],[.5214,.0876],[.5165,.1057],[.5128,.1252],[.5103,.146],[.509,.168],[.507,.2],[.5067,.2031],[.5064,.2072],[.5062,.2122],[.5061,.2182],[.506,.2251],[.506,.233],[.5045,.2601],[.5032,.2869],[.5022,.3132],[.5016,.3392],[.5011,.3648],[.501,.39],[.5011,.4053],[.5013,.4207],[.5018,.436],[.5023,.4513],[.5031,.4667],[.504,.482],[.5053,.4986],[.5073,.5151],[.5099,.5314],[.5131,.5476],[.517,.5636],[.5215,.5795],[.5268,.595],[.5329,.6099],[.5399,.6241],[.5477,.6377],[.5564,.6507],[.566,.663],[.588,.675],[.6097,.6845],[.632,.6922],[.655,.6983],[.6787,.7026],[.703,.7051],[.728,.706],[.7438,.7057],[.7594,.7046],[.7746,.7029],[.7896,.7004],[.8042,.6973],[.8185,.6935],[.8324,.689],[.8457,.6839],[.8584,.6781],[.8705,.6717],[.882,.6647],[.893,.657],[.904,.6464],[.9137,.6358],[.922,.6252],[.929,.6148],[.9347,.6044],[.939,.594],[.9428,.5833],[.9462,.5727],[.9493,.562],[.9519,.5513],[.9541,.5407],[.956,.53],[.9569,.5196],[.9577,.5092],[.9583,.4988],[.9587,.4882],[.9589,.4776],[.959,.467]],h:[[[.797,.473],[.7961,.4822],[.7946,.4909],[.7926,.4994],[.7901,.5074],[.7871,.5152],[.7835,.5225],[.7795,.5293],[.7751,.5354],[.7704,.5409],[.7653,.5456],[.7598,.5497],[.754,.553],[.7513,.5539],[.7487,.5547],[.746,.5553],[.7433,.5557],[.7407,.5559],[.738,.556],[.73,.5556],[.7221,.5542],[.7143,.552],[.7064,.5489],[.6987,.5449],[.691,.54],[.687,.5364],[.6831,.5324],[.6791,.5279],[.6752,.5229],[.6713,.5174],[.6675,.5115],[.6638,.5053],[.6604,.4991],[.6574,.4929],[.6546,.4866],[.6522,.4803],[.65,.474],[.6469,.4587],[.6444,.442],[.6425,.424],[.6411,.4047],[.6403,.384],[.64,.362],[.64,.3511],[.6401,.3412],[.6402,.3322],[.6404,.3242],[.6407,.3171],[.641,.311],[.641,.312],[.6423,.305],[.6434,.2972],[.6445,.2888],[.6454,.2796],[.6463,.2696],[.647,.259],[.648,.245],[.6494,.2291],[.651,.2146],[.6528,.2015],[.6547,.1899],[.6567,.1797],[.659,.171],[.659,.172],[.6622,.1656],[.6659,.1597],[.6701,.1544],[.6748,.1496],[.6799,.1453],[.6855,.1415],[.6914,.1383],[.6974,.1357],[.7036,.1336],[.7099,.1322],[.7164,.1313],[.723,.131],[.7283,.1312],[.7337,.1318],[.7391,.1329],[.7446,.1343],[.75,.1362],[.7555,.1385],[.7609,.1412],[.766,.1442],[.7709,.1476],[.7755,.1514],[.7799,.1555],[.784,.16],[.7871,.1642],[.7898,.1682],[.7921,.172],[.794,.1756],[.7955,.1789],[.7965,.182],[.7973,.1853],[.7979,.1891],[.7984,.1935],[.7987,.1984],[.7989,.2039],[.799,.21],[.799,.2154],[.7991,.2203],[.7993,.2248],[.7994,.2287],[.7997,.2321],[.8,.235],[.801,.248],[.802,.267],[.802,.281],[.803,.3],[.803,.348],[.801,.416],[.801,.421]]]},{o:[[1.445,.037],[1.4449,.0303],[1.4446,.0244],[1.4441,.0191],[1.4434,.0146],[1.4426,.0107],[1.4415,.0075],[1.4402,.0048],[1.4388,.0026],[1.4371,6e-4],[1.4353,-9e-4],[1.4332,-.0022],[1.431,-.003],[1.4284,-.0036],[1.4252,-.0041],[1.4215,-.0045],[1.4172,-.0048],[1.4124,-.0049],[1.407,-.005],[1.4,-.005],[1.384,-.004],[1.358,-.005],[1.3357,-.0056],[1.3101,-.0061],[1.2812,-.0065],[1.2491,-.0068],[1.2137,-.0069],[1.175,-.007],[1.138,-.007],[1.1036,-.0069],[1.0717,-.0067],[1.0426,-.0066],[1.016,-.0063],[.992,-.006],[.992,.017],[.9941,.0721],[.9959,.1272],[.9972,.1825],[.9982,.2379],[.9988,.2934],[.999,.349],[.9989,.3673],[.9988,.3896],[.9985,.4158],[.9981,.4459],[.9976,.48],[.997,.518],[.997,.542],[.997,.579],[.9967,.5854],[.9964,.5933],[.9962,.6028],[.9961,.6137],[.996,.6261],[.996,.64],[.995,.705],[1,.7066],[1.0056,.7082],[1.0117,.7096],[1.0186,.711],[1.026,.7123],[1.034,.7135],[1.0423,.7146],[1.0507,.7154],[1.059,.7161],[1.0673,.7166],[1.0757,.7169],[1.084,.717],[1.0933,.7169],[1.1027,.7166],[1.112,.716],[1.1213,.7152],[1.1307,.7142],[1.14,.713],[1.149,.7116],[1.1574,.71],[1.1652,.7083],[1.1724,.7063],[1.179,.7043],[1.185,.702],[1.1844,.6788],[1.1839,.6572],[1.1835,.6372],[1.1832,.6189],[1.1831,.6021],[1.183,.587],[1.1831,.5653],[1.1832,.5403],[1.1835,.512],[1.1839,.4803],[1.1844,.4453],[1.185,.407],[1.1853,.3854],[1.1856,.3607],[1.1858,.3327],[1.1859,.3017],[1.186,.2674],[1.186,.23],[1.186,.165],[1.1974,.1649],[1.2097,.1647],[1.2228,.1643],[1.2367,.1637],[1.2514,.1629],[1.267,.162],[1.32,.16],[1.3339,.1591],[1.3474,.1583],[1.3607,.1578],[1.3738,.1573],[1.3865,.1571],[1.399,.157],[1.4075,.1571],[1.4157,.1572],[1.4235,.1575],[1.431,.1579],[1.4382,.1584],[1.445,.159],[1.445,.1518],[1.4449,.1454],[1.4447,.14],[1.4446,.1354],[1.4443,.1318],[1.444,.129],[1.444,.13],[1.4434,.1214],[1.443,.1137],[1.4427,.1067],[1.4427,.1007],[1.4427,.0954],[1.443,.091],[1.444,.072],[1.4443,.0677],[1.4446,.0628],[1.4447,.0573],[1.4449,.0511],[1.445,.0444]],h:[]},{o:[[1.902,.449],[1.902,.431],[1.9014,.4191],[1.9009,.4056],[1.9005,.3902],[1.9002,.3732],[1.9001,.3545],[1.9,.334],[1.8999,.3113],[1.8997,.2904],[1.8993,.2715],[1.8987,.2544],[1.8979,.2393],[1.897,.226],[1.894,.193],[1.8915,.1667],[1.8872,.1417],[1.8813,.118],[1.8736,.0957],[1.8641,.0747],[1.853,.055],[1.8476,.0481],[1.8413,.0416],[1.8342,.0352],[1.8263,.0292],[1.8176,.0235],[1.808,.018],[1.7978,.0128],[1.7873,.008],[1.7765,.0035],[1.7653,-7e-4],[1.7538,-.0045],[1.742,-.008],[1.7293,-.0114],[1.7159,-.0141],[1.7018,-.0163],[1.6869,-.0178],[1.6713,-.0187],[1.655,-.019],[1.6477,-.019],[1.6412,-.0189],[1.6355,-.0187],[1.6306,-.0186],[1.6264,-.0183],[1.623,-.018],[1.607,-.0163],[1.5915,-.0138],[1.5766,-.0106],[1.5623,-.0067],[1.5486,-.002],[1.5355,.0035],[1.5232,.0098],[1.5121,.017],[1.5021,.0251],[1.4933,.0342],[1.4856,.0441],[1.479,.055],[1.4716,.0706],[1.4654,.0876],[1.4605,.1057],[1.4568,.1252],[1.4543,.146],[1.453,.168],[1.451,.2],[1.4507,.2031],[1.4504,.2072],[1.4503,.2122],[1.4501,.2182],[1.45,.2251],[1.45,.233],[1.4485,.2601],[1.4472,.2869],[1.4463,.3132],[1.4456,.3392],[1.4451,.3648],[1.445,.39],[1.4451,.4053],[1.4453,.4207],[1.4458,.436],[1.4463,.4513],[1.4471,.4667],[1.448,.482],[1.4493,.4986],[1.4513,.5151],[1.4539,.5314],[1.4571,.5476],[1.461,.5636],[1.4655,.5795],[1.4708,.595],[1.4769,.6099],[1.4839,.6241],[1.4917,.6377],[1.5004,.6507],[1.51,.663],[1.532,.675],[1.5537,.6845],[1.576,.6922],[1.599,.6983],[1.6227,.7026],[1.647,.7051],[1.672,.706],[1.6878,.7057],[1.7034,.7046],[1.7186,.7029],[1.7336,.7004],[1.7482,.6973],[1.7625,.6935],[1.7764,.689],[1.7897,.6839],[1.8024,.6781],[1.8145,.6717],[1.826,.6647],[1.837,.657],[1.848,.6464],[1.8577,.6358],[1.866,.6252],[1.873,.6148],[1.8787,.6044],[1.883,.594],[1.8868,.5833],[1.8902,.5727],[1.8933,.562],[1.8959,.5513],[1.8981,.5407],[1.9,.53],[1.9009,.5196],[1.9017,.5092],[1.9022,.4988],[1.9027,.4882],[1.9029,.4776],[1.903,.467]],h:[[[1.741,.473],[1.7401,.4822],[1.7386,.4909],[1.7366,.4994],[1.7341,.5074],[1.7311,.5152],[1.7275,.5225],[1.7235,.5293],[1.7191,.5354],[1.7144,.5409],[1.7093,.5456],[1.7038,.5497],[1.698,.553],[1.6953,.5539],[1.6927,.5547],[1.69,.5553],[1.6873,.5557],[1.6847,.5559],[1.682,.556],[1.674,.5556],[1.6661,.5542],[1.6583,.552],[1.6504,.5489],[1.6427,.5449],[1.635,.54],[1.631,.5364],[1.6271,.5324],[1.6231,.5279],[1.6192,.5229],[1.6153,.5174],[1.6115,.5115],[1.6078,.5053],[1.6044,.4991],[1.6014,.4929],[1.5986,.4866],[1.5962,.4803],[1.594,.474],[1.5909,.4587],[1.5884,.442],[1.5865,.424],[1.5851,.4047],[1.5843,.384],[1.584,.362],[1.584,.3511],[1.5841,.3412],[1.5842,.3322],[1.5844,.3242],[1.5847,.3171],[1.585,.311],[1.585,.312],[1.5863,.305],[1.5874,.2972],[1.5885,.2888],[1.5894,.2796],[1.5903,.2696],[1.591,.259],[1.592,.245],[1.5934,.2291],[1.595,.2146],[1.5967,.2015],[1.5987,.1899],[1.6007,.1797],[1.603,.171],[1.603,.172],[1.6062,.1656],[1.6099,.1597],[1.6141,.1544],[1.6188,.1496],[1.6239,.1453],[1.6295,.1415],[1.6354,.1383],[1.6414,.1357],[1.6476,.1336],[1.6539,.1322],[1.6604,.1313],[1.667,.131],[1.6723,.1312],[1.6777,.1318],[1.6831,.1329],[1.6886,.1343],[1.694,.1362],[1.6995,.1385],[1.7049,.1412],[1.71,.1442],[1.7149,.1476],[1.7195,.1514],[1.7239,.1555],[1.728,.16],[1.7311,.1642],[1.7338,.1682],[1.7361,.172],[1.738,.1756],[1.7395,.1789],[1.7405,.182],[1.7413,.1853],[1.7419,.1891],[1.7424,.1935],[1.7427,.1984],[1.7429,.2039],[1.743,.21],[1.743,.2154],[1.7431,.2203],[1.7432,.2248],[1.7434,.2287],[1.7437,.2321],[1.744,.235],[1.745,.248],[1.746,.267],[1.746,.281],[1.747,.3],[1.747,.348],[1.745,.416],[1.745,.421]]]},{o:[[2.317,-.003],[2.3154,-.003],[2.3131,-.0031],[2.3102,-.0031],[2.3068,-.0032],[2.3027,-.0033],[2.298,-.0035],[2.2918,-.0037],[2.2831,-.0039],[2.272,-.0041],[2.2584,-.0044],[2.2424,-.0047],[2.224,-.005],[2.2234,.0126],[2.2229,.0296],[2.2225,.0457],[2.2222,.0612],[2.2221,.076],[2.222,.09],[2.215,.31],[2.203,.287],[2.1982,.2784],[2.1937,.2708],[2.1896,.264],[2.1859,.2581],[2.1825,.2531],[2.1795,.249],[2.1766,.2456],[2.1737,.2429],[2.1706,.2407],[2.1675,.2392],[2.1643,.2383],[2.161,.238],[2.1534,.2403],[2.1454,.2464],[2.137,.2565],[2.1281,.2704],[2.1188,.2883],[2.109,.31],[2.1087,.3065],[2.1085,.3027],[2.1084,.2985],[2.1083,.294],[2.1084,.2892],[2.1085,.284],[2.1087,.2789],[2.1088,.2741],[2.1089,.2697],[2.1089,.2658],[2.109,.2622],[2.109,.259],[2.109,.234],[2.1092,.2006],[2.11,.1649],[2.1113,.127],[2.113,.0869],[2.1153,.0446],[2.118,0],[2.1036,-.0021],[2.0892,-.0039],[2.0747,-.0053],[2.0602,-.0062],[2.0456,-.0068],[2.031,-.007],[1.963,-.005],[1.949,-.005],[1.9481,-.005],[1.9472,-.0049],[1.9465,-.0049],[1.9459,-.0048],[1.9454,-.0047],[1.945,-.0045],[1.9447,-.0043],[1.9444,-.004],[1.9443,-.0036],[1.9441,-.0032],[1.944,-.0026],[1.944,-.002],[1.943,.009],[1.9424,.0239],[1.9419,.0432],[1.9415,.067],[1.9412,.0952],[1.9411,.1279],[1.941,.165],[1.9411,.2178],[1.9413,.2843],[1.9418,.3645],[1.9423,.4583],[1.9431,.5658],[1.944,.687],[1.949,.6886],[1.9542,.69],[1.9594,.6913],[1.9647,.6923],[1.97,.6933],[1.9755,.694],[1.9814,.6946],[1.9881,.6951],[1.9956,.6955],[2.0039,.6958],[2.0131,.6959],[2.023,.696],[2.072,.695],[2.079,.695],[2.0854,.6951],[2.0913,.6953],[2.0964,.6954],[2.101,.6957],[2.105,.696],[2.1092,.6908],[2.1133,.6851],[2.1172,.679],[2.121,.6724],[2.1246,.6654],[2.128,.658],[2.1318,.649],[2.1366,.6373],[2.1423,.623],[2.1489,.606],[2.1565,.5863],[2.165,.564],[2.1655,.5651],[2.1662,.5671],[2.1671,.57],[2.1683,.5738],[2.1698,.5784],[2.1715,.584],[2.1743,.5923],[2.1791,.605],[2.1859,.6222],[2.1946,.644],[2.2053,.6703],[2.218,.701],[2.2226,.7001],[2.2276,.6993],[2.233,.6987],[2.2389,.6983],[2.2452,.6981],[2.252,.698],[2.2579,.6981],[2.2651,.6982],[2.2735,.6985],[2.2831,.6989],[2.2939,.6994],[2.306,.7],[2.39,.702],[2.386,-.008],[2.3752,-.0065],[2.3641,-.0052],[2.3527,-.0043],[2.3411,-.0036],[2.3292,-.0031]],h:[]},{o:[[2.8969,.1752],[2.8967,.1693],[2.8963,.1633],[2.8957,.157],[2.8949,.1506],[2.894,.144],[2.8872,.1159],[2.8777,.0909],[2.8653,.0691],[2.85,.0504],[2.8319,.0349],[2.811,.0225],[2.7876,.0126],[2.7621,.0044],[2.7345,-.0019],[2.7048,-.0064],[2.6729,-.0091],[2.639,-.01],[2.625,-.0097],[2.6037,-.0087],[2.575,-.007],[2.539,-.0047],[2.4957,-.0017],[2.445,.002],[2.4441,.0295],[2.4433,.062],[2.4428,.0995],[2.4423,.142],[2.4421,.1895],[2.442,.242],[2.442,.3007],[2.4421,.3574],[2.4423,.4123],[2.4424,.4651],[2.4427,.516],[2.443,.565],[2.443,.695],[2.4721,.7026],[2.5009,.7089],[2.5293,.7137],[2.5572,.7172],[2.5848,.7193],[2.612,.72],[2.6485,.7186],[2.6828,.7145],[2.7149,.7076],[2.7447,.698],[2.7722,.6856],[2.7975,.6705],[2.8197,.6522],[2.8378,.6304],[2.8519,.6051],[2.8619,.5763],[2.868,.5439],[2.87,.508],[2.8686,.4833],[2.8643,.4579],[2.8573,.4318],[2.8473,.4049],[2.8346,.3773],[2.819,.349],[2.819,.35],[2.8184,.3487],[2.8179,.3476],[2.8175,.3465],[2.8172,.3456],[2.8171,.3447],[2.817,.344],[2.8172,.3429],[2.8177,.3417],[2.8185,.3402],[2.8197,.3387],[2.8212,.3369],[2.823,.335],[2.823,.334],[2.8351,.3185],[2.8461,.3038],[2.856,.2901],[2.8648,.2773],[2.8724,.2655],[2.879,.2545],[2.8845,.2437],[2.889,.2323],[2.8925,.2204],[2.895,.2078],[2.8965,.1947],[2.897,.181]],h:[[[2.706,.238],[2.706,.237],[2.7042,.2406],[2.7022,.2441],[2.7,.2475],[2.6976,.2508],[2.6949,.2539],[2.692,.257],[2.689,.2598],[2.686,.2622],[2.683,.2642],[2.68,.2659],[2.677,.2671],[2.674,.268],[2.6683,.2693],[2.6617,.2704],[2.6543,.2715],[2.646,.2724],[2.6369,.2733],[2.627,.274],[2.626,.274],[2.6249,.2739],[2.6239,.2739],[2.6228,.2738],[2.6217,.2737],[2.6205,.2735],[2.6193,.2734],[2.6181,.2733],[2.6169,.2734],[2.6156,.2735],[2.6143,.2737],[2.613,.274],[2.6099,.2603],[2.6074,.2472],[2.6055,.2347],[2.6041,.2229],[2.6033,.2116],[2.603,.201],[2.6033,.1894],[2.6042,.1788],[2.6058,.169],[2.6079,.1601],[2.6106,.1521],[2.614,.145],[2.6256,.1448],[2.6363,.1448],[2.6461,.1451],[2.6551,.1457],[2.6632,.1465],[2.6705,.1475],[2.6772,.149],[2.6834,.1513],[2.6894,.1544],[2.6949,.1582],[2.7002,.1627],[2.705,.168],[2.7071,.1717],[2.7089,.1761],[2.7102,.1812],[2.7112,.1871],[2.7118,.1937],[2.712,.201],[2.7118,.2068],[2.7113,.2127],[2.7105,.2188],[2.7093,.225],[2.7078,.2314]],[[2.674,.542],[2.6689,.5426],[2.6641,.5431],[2.6597,.5435],[2.6558,.5438],[2.6522,.5439],[2.649,.544],[2.6407,.5447],[2.6331,.5454],[2.6263,.5463],[2.6201,.5471],[2.6147,.548],[2.61,.549],[2.6109,.5428],[2.6117,.5357],[2.6122,.5275],[2.6127,.5183],[2.6129,.5082],[2.613,.497],[2.613,.461],[2.613,.453],[2.6131,.4456],[2.6132,.4387],[2.6134,.4326],[2.6137,.427],[2.614,.422],[2.643,.422],[2.6569,.4228],[2.6692,.4253],[2.68,.4295],[2.6892,.4353],[2.6969,.4428],[2.703,.452],[2.707,.4598],[2.7102,.467],[2.7128,.4738],[2.7146,.48],[2.7156,.4858],[2.716,.491],[2.7159,.494],[2.7156,.4969],[2.715,.4998],[2.7142,.5026],[2.7132,.5053],[2.712,.508],[2.7068,.5167],[2.7011,.5242],[2.695,.5305],[2.6884,.5356],[2.6814,.5394]]]},{o:[[3.13,.699],[3.1299,.6599],[3.1297,.6208],[3.1292,.5815],[3.1287,.5421],[3.1279,.5026],[3.127,.463],[3.1258,.4122],[3.1248,.3651],[3.124,.3217],[3.1234,.2821],[3.1231,.2462],[3.123,.214],[3.1232,.179],[3.1237,.1441],[3.1245,.1092],[3.1257,.0744],[3.1272,.0397],[3.129,.005],[3.1227,4e-4],[3.1137,-.0033],[3.102,-.0063],[3.0877,-.0083],[3.0707,-.0096],[3.051,-.01],[3.0395,-.01],[3.0291,-.0099],[3.0198,-.0097],[3.0114,-.0096],[3.0042,-.0093],[2.998,-.009],[2.986,-.008],[2.968,-.007],[2.961,-.0072],[2.9534,-.0079],[2.9453,-.009],[2.9364,-.0106],[2.927,-.0126],[2.917,-.015],[2.9188,.0143],[2.9203,.0442],[2.9215,.0747],[2.9223,.1059],[2.9228,.1376],[2.923,.17],[2.9229,.184],[2.9228,.2001],[2.9225,.2182],[2.9221,.2384],[2.9216,.2607],[2.921,.285],[2.92,.343],[2.9188,.3772],[2.9178,.4092],[2.917,.439],[2.9164,.4666],[2.9161,.4919],[2.916,.515],[2.9162,.5479],[2.917,.5807],[2.9183,.6132],[2.92,.6457],[2.9223,.6779],[2.925,.71],[2.9294,.7106],[2.9339,.7111],[2.9385,.7115],[2.9432,.7118],[2.9481,.7119],[2.953,.712],[2.9558,.712],[2.959,.7118],[2.9625,.7116],[2.9663,.7113],[2.9705,.711],[2.975,.7105],[2.9798,.7101],[2.9849,.7098],[2.9903,.7096],[2.9959,.7096],[3.0018,.7097],[3.008,.71],[3.0248,.7091],[3.0403,.7084],[3.0547,.708],[3.068,.7078],[3.0801,.7078],[3.091,.708],[3.13,.708]],h:[]},{o:[[3.5221,-.0097],[3.5068,-.0088],[3.491,-.0073],[3.4748,-.0051],[3.4581,-.0024],[3.441,.001],[3.4384,.0085],[3.4354,.0183],[3.432,.0305],[3.4281,.045],[3.4238,.0618],[3.419,.081],[3.4142,.1005],[3.4097,.1177],[3.4055,.1325],[3.4017,.145],[3.3982,.1552],[3.395,.163],[3.375,.164],[3.358,.163],[3.3565,.158],[3.3548,.1511],[3.3527,.1422],[3.3504,.1314],[3.3479,.1187],[3.345,.104],[3.3427,.0914],[3.3403,.0796],[3.338,.0686],[3.3357,.0584],[3.3333,.0491],[3.331,.0405],[3.3285,.0325],[3.3257,.0247],[3.3225,.0171],[3.319,.0098],[3.3152,.0028],[3.311,-.004],[3.3074,-.0046],[3.3032,-.0051],[3.2985,-.0055],[3.2932,-.0058],[3.2874,-.0059],[3.281,-.006],[3.2774,-.0059],[3.2727,-.0058],[3.2668,-.0055],[3.2597,-.0051],[3.2514,-.0046],[3.242,-.004],[3.2151,-.0028],[3.1926,-.0018],[3.1742,-.001],[3.1602,-4e-4],[3.1505,-1e-4],[3.145,0],[3.1451,.002],[3.1452,.0048],[3.1455,.0084],[3.1459,.0127],[3.1464,.0177],[3.147,.0235],[3.1477,.0298],[3.1486,.0363],[3.1495,.0431],[3.1506,.0502],[3.1517,.0575],[3.153,.065],[3.175,.191],[3.1836,.2416],[3.1921,.2899],[3.2004,.336],[3.2086,.3799],[3.2166,.4216],[3.2245,.461],[3.2327,.4997],[3.2418,.5391],[3.2516,.5793],[3.2623,.6201],[3.2737,.6617],[3.286,.704],[3.2909,.7046],[3.2964,.7051],[3.3025,.7055],[3.3091,.7058],[3.3163,.7059],[3.324,.706],[3.33,.706],[3.3516,.7061],[3.373,.7066],[3.3942,.7073],[3.4153,.7082],[3.4362,.7095],[3.457,.711],[3.4609,.6954],[3.4648,.6798],[3.4685,.6644],[3.4721,.649],[3.4756,.6337],[3.479,.6185],[3.4823,.6036],[3.4854,.5892],[3.4885,.5754],[3.4914,.5621],[3.4943,.5493],[3.497,.537],[3.5071,.4933],[3.516,.4547],[3.5238,.4213],[3.5303,.393],[3.5358,.3699],[3.54,.352],[3.606,-.003],[3.5952,-.0051],[3.5841,-.0069],[3.5728,-.0083],[3.5611,-.0092],[3.5492,-.0098],[3.537,-.01]],h:[[[3.375,.501],[3.3749,.5003],[3.3748,.4983],[3.3745,.495],[3.3741,.4903],[3.3736,.4843],[3.373,.477],[3.3719,.4529],[3.3707,.4304],[3.3693,.4098],[3.3677,.3908],[3.3659,.3735],[3.364,.358],[3.355,.291],[3.397,.291],[3.3903,.3521],[3.3849,.4021],[3.3807,.441],[3.3779,.4688],[3.3763,.4854],[3.376,.491]]]}]},"COSTA RICA":{w:4.233,p:[{o:[[.195,.348],[.1951,.3279],[.1953,.3089],[.1958,.291],[.1963,.2742],[.1971,.2586],[.198,.244],[.1993,.235],[.2011,.2262],[.2035,.2174],[.2064,.2087],[.2099,.2],[.214,.1915],[.2185,.1835],[.2232,.1763],[.2283,.1701],[.2336,.1648],[.2391,.1605],[.245,.157],[.2562,.1573],[.2664,.1597],[.2757,.164],[.2841,.1703],[.2915,.1787],[.298,.189],[.297,.189],[.2998,.1959],[.302,.2038],[.3038,.2127],[.305,.2228],[.3058,.2339],[.306,.246],[.3061,.2556],[.3064,.2646],[.307,.2727],[.3078,.2802],[.3088,.287],[.31,.293],[.3183,.2918],[.3264,.2908],[.3345,.29],[.3424,.2894],[.3503,.2891],[.358,.289],[.404,.29],[.4159,.2898],[.4276,.2891],[.439,.288],[.4502,.2864],[.4612,.2844],[.472,.282],[.4757,.2702],[.4787,.2583],[.481,.2462],[.4827,.234],[.4837,.2216],[.484,.209],[.4832,.1902],[.4808,.1717],[.4769,.1535],[.4713,.1357],[.4642,.1182],[.4555,.101],[.4454,.0845],[.4341,.0691],[.4216,.0548],[.4079,.0414],[.3931,.0292],[.377,.018],[.36,.0082],[.3424,0],[.3242,-.0065],[.3054,-.0113],[.286,-.0145],[.266,-.016],[.2598,-.0169],[.2533,-.0177],[.2465,-.0182],[.2393,-.0187],[.2318,-.0189],[.224,-.019],[.1985,-.018],[.1741,-.0151],[.1507,-.0103],[.1284,-.0034],[.1072,.0053],[.087,.016],[.0688,.0286],[.0534,.0432],[.041,.0597],[.0314,.0782],[.0248,.0986],[.021,.121],[.0195,.1548],[.0182,.1893],[.0173,.2248],[.0166,.261],[.0161,.2981],[.016,.336],[.016,.3667],[.0161,.3956],[.0163,.4225],[.0164,.4476],[.0167,.4707],[.017,.492],[.018,.537],[.0178,.5421],[.0178,.5475],[.0181,.5531],[.0187,.559],[.0195,.5651],[.0205,.5715],[.0217,.5779],[.0231,.584],[.0246,.5899],[.0263,.5955],[.0281,.6009],[.03,.606],[.0332,.6137],[.0366,.6213],[.0404,.629],[.0444,.6367],[.0488,.6443],[.0535,.652],[.0584,.6594],[.0633,.6664],[.0684,.673],[.0735,.6791],[.0787,.6848],[.084,.69],[.0916,.6955],[.1002,.7008],[.11,.7057],[.1209,.7104],[.1329,.7149],[.146,.719],[.1591,.7227],[.1723,.7257],[.1857,.728],[.1993,.7297],[.2131,.7307],[.227,.731],[.2494,.7301],[.2714,.7275],[.293,.7231],[.3141,.717],[.3348,.7091],[.355,.6995],[.3743,.6884],[.3923,.6759],[.409,.6623],[.4243,.6473],[.4383,.631],[.451,.6135],[.462,.5951],[.471,.5761],[.478,.5566],[.483,.5366],[.486,.5161],[.487,.495],[.4866,.4823],[.4854,.4697],[.4835,.457],[.4808,.4443],[.4773,.4317],[.473,.419],[.4594,.4163],[.4466,.414],[.4345,.4123],[.4232,.411],[.4127,.4103],[.403,.41],[.3895,.4104],[.3744,.4114],[.3578,.4133],[.3394,.4158],[.3195,.419],[.298,.423],[.295,.461],[.2941,.4757],[.2928,.4892],[.2911,.5014],[.289,.5123],[.2865,.522],[.2835,.5305],[.2797,.5377],[.2748,.5434],[.2686,.5479],[.2613,.5509],[.2527,.5527],[.243,.553],[.2427,.553],[.2423,.5529],[.2419,.5529],[.2414,.5528],[.241,.5527],[.2405,.5525],[.24,.5523],[.2393,.5522],[.2386,.5521],[.2378,.5521],[.237,.552],[.236,.552],[.237,.552],[.2274,.55],[.2194,.5474],[.213,.5443],[.2081,.5404],[.2048,.536],[.203,.531],[.2023,.5281],[.2016,.5222],[.2008,.5132],[.1999,.5012],[.199,.4861],[.198,.468],[.1971,.4483],[.1963,.4284],[.1958,.4085],[.1953,.3884],[.1951,.3683]],h:[]},{o:[[.958,.449],[.958,.431],[.9574,.4191],[.9569,.4056],[.9565,.3902],[.9562,.3732],[.9561,.3545],[.956,.334],[.9559,.3113],[.9557,.2904],[.9553,.2715],[.9547,.2544],[.9539,.2393],[.953,.226],[.95,.193],[.9475,.1667],[.9432,.1417],[.9373,.118],[.9296,.0957],[.9201,.0747],[.909,.055],[.9036,.0481],[.8973,.0416],[.8902,.0352],[.8823,.0292],[.8736,.0235],[.864,.018],[.8538,.0128],[.8433,.008],[.8325,.0035],[.8213,-7e-4],[.8098,-.0045],[.798,-.008],[.7853,-.0114],[.7719,-.0141],[.7578,-.0163],[.7429,-.0178],[.7273,-.0187],[.711,-.019],[.7037,-.019],[.6972,-.0189],[.6915,-.0187],[.6866,-.0186],[.6824,-.0183],[.679,-.018],[.663,-.0163],[.6475,-.0138],[.6326,-.0106],[.6183,-.0067],[.6046,-.002],[.5915,.0035],[.5792,.0098],[.5681,.017],[.5581,.0251],[.5493,.0342],[.5416,.0441],[.535,.055],[.5276,.0706],[.5214,.0876],[.5165,.1057],[.5128,.1252],[.5103,.146],[.509,.168],[.507,.2],[.5067,.2031],[.5064,.2072],[.5062,.2122],[.5061,.2182],[.506,.2251],[.506,.233],[.5045,.2601],[.5032,.2869],[.5022,.3132],[.5016,.3392],[.5011,.3648],[.501,.39],[.5011,.4053],[.5013,.4207],[.5018,.436],[.5023,.4513],[.5031,.4667],[.504,.482],[.5053,.4986],[.5073,.5151],[.5099,.5314],[.5131,.5476],[.517,.5636],[.5215,.5795],[.5268,.595],[.5329,.6099],[.5399,.6241],[.5477,.6377],[.5564,.6507],[.566,.663],[.588,.675],[.6097,.6845],[.632,.6922],[.655,.6983],[.6787,.7026],[.703,.7051],[.728,.706],[.7438,.7057],[.7594,.7046],[.7746,.7029],[.7896,.7004],[.8042,.6973],[.8185,.6935],[.8324,.689],[.8457,.6839],[.8584,.6781],[.8705,.6717],[.882,.6647],[.893,.657],[.904,.6464],[.9137,.6358],[.922,.6252],[.929,.6148],[.9347,.6044],[.939,.594],[.9428,.5833],[.9462,.5727],[.9493,.562],[.9519,.5513],[.9541,.5407],[.956,.53],[.9569,.5196],[.9577,.5092],[.9583,.4988],[.9587,.4882],[.9589,.4776],[.959,.467]],h:[[[.797,.473],[.7961,.4822],[.7946,.4909],[.7926,.4994],[.7901,.5074],[.7871,.5152],[.7835,.5225],[.7795,.5293],[.7751,.5354],[.7704,.5409],[.7653,.5456],[.7598,.5497],[.754,.553],[.7513,.5539],[.7487,.5547],[.746,.5553],[.7433,.5557],[.7407,.5559],[.738,.556],[.73,.5556],[.7221,.5542],[.7143,.552],[.7064,.5489],[.6987,.5449],[.691,.54],[.687,.5364],[.6831,.5324],[.6791,.5279],[.6752,.5229],[.6713,.5174],[.6675,.5115],[.6638,.5053],[.6604,.4991],[.6574,.4929],[.6546,.4866],[.6522,.4803],[.65,.474],[.6469,.4587],[.6444,.442],[.6425,.424],[.6411,.4047],[.6403,.384],[.64,.362],[.64,.3511],[.6401,.3412],[.6402,.3322],[.6404,.3242],[.6407,.3171],[.641,.311],[.641,.312],[.6423,.305],[.6434,.2972],[.6445,.2888],[.6454,.2796],[.6463,.2696],[.647,.259],[.648,.245],[.6494,.2291],[.651,.2146],[.6528,.2015],[.6547,.1899],[.6567,.1797],[.659,.171],[.659,.172],[.6622,.1656],[.6659,.1597],[.6701,.1544],[.6748,.1496],[.6799,.1453],[.6855,.1415],[.6914,.1383],[.6974,.1357],[.7036,.1336],[.7099,.1322],[.7164,.1313],[.723,.131],[.7283,.1312],[.7337,.1318],[.7391,.1329],[.7446,.1343],[.75,.1362],[.7555,.1385],[.7609,.1412],[.766,.1442],[.7709,.1476],[.7755,.1514],[.7799,.1555],[.784,.16],[.7871,.1642],[.7898,.1682],[.7921,.172],[.794,.1756],[.7955,.1789],[.7965,.182],[.7973,.1853],[.7979,.1891],[.7984,.1935],[.7987,.1984],[.7989,.2039],[.799,.21],[.799,.2154],[.7991,.2203],[.7993,.2248],[.7994,.2287],[.7997,.2321],[.8,.235],[.801,.248],[.802,.267],[.802,.281],[.803,.3],[.803,.348],[.801,.416],[.801,.421]]]},{o:[[1.353,.462],[1.337,.4623],[1.3217,.4632],[1.307,.4647],[1.293,.4669],[1.2797,.4696],[1.267,.473],[1.2676,.4762],[1.2681,.479],[1.2685,.4815],[1.2688,.4837],[1.2689,.4855],[1.269,.487],[1.2685,.4944],[1.2671,.5014],[1.2648,.508],[1.2614,.5141],[1.2572,.5198],[1.252,.525],[1.2462,.5296],[1.2402,.5333],[1.234,.5363],[1.2276,.5383],[1.2209,.5396],[1.214,.54],[1.2091,.5397],[1.2044,.5389],[1.1999,.5376],[1.1956,.5358],[1.1914,.5334],[1.1875,.5305],[1.1839,.5271],[1.1809,.5231],[1.1784,.5186],[1.1764,.5136],[1.1749,.5081],[1.174,.502],[1.1731,.4991],[1.1723,.4962],[1.1718,.4935],[1.1713,.4909],[1.1711,.4884],[1.171,.486],[1.172,.477],[1.172,.4764],[1.172,.4759],[1.172,.4755],[1.172,.4752],[1.172,.4751],[1.172,.475],[1.1745,.4684],[1.1774,.4624],[1.1806,.4572],[1.1842,.4528],[1.1882,.449],[1.1925,.446],[1.1972,.4435],[1.2021,.4412],[1.2074,.4392],[1.2129,.4376],[1.2188,.4361],[1.225,.435],[1.2417,.432],[1.2584,.4278],[1.2752,.4223],[1.2921,.4154],[1.309,.4074],[1.326,.398],[1.3424,.3877],[1.3578,.3769],[1.372,.3655],[1.3851,.3536],[1.3971,.3411],[1.408,.328],[1.4141,.3192],[1.4198,.3101],[1.425,.3006],[1.4298,.2909],[1.4341,.2808],[1.438,.2705],[1.4414,.26],[1.4441,.2497],[1.4463,.2394],[1.4478,.2292],[1.4487,.219],[1.449,.209],[1.4484,.1918],[1.4464,.1747],[1.4432,.1578],[1.4388,.141],[1.433,.1244],[1.426,.108],[1.4166,.09],[1.4056,.0734],[1.393,.0583],[1.3789,.0444],[1.3632,.032],[1.346,.021],[1.3277,.0115],[1.3089,.0038],[1.2895,-.0022],[1.2696,-.0066],[1.2491,-.0091],[1.228,-.01],[1.2064,-.0093],[1.1851,-.0072],[1.1639,-.0036],[1.1429,.0013],[1.1221,.0077],[1.1015,.0155],[1.0817,.0246],[1.0631,.035],[1.0459,.0466],[1.0299,.0595],[1.0153,.0736],[1.002,.089],[.9905,.1054],[.9813,.1227],[.9745,.1407],[.97,.1597],[.9678,.1794],[.968,.2],[.968,.209],[.9778,.2105],[.988,.2118],[.9985,.2127],[1.0093,.2134],[1.0205,.2139],[1.032,.214],[1.0417,.214],[1.051,.2139],[1.0597,.2137],[1.068,.2136],[1.0757,.2133],[1.083,.213],[1.0902,.2127],[1.099,.2124],[1.1095,.2122],[1.1217,.2121],[1.1355,.212],[1.151,.212],[1.1518,.2024],[1.1535,.1934],[1.1561,.1852],[1.1597,.1778],[1.1641,.171],[1.1695,.165],[1.1755,.1598],[1.1818,.1556],[1.1884,.1522],[1.1953,.1499],[1.2025,.1485],[1.21,.148],[1.2165,.1484],[1.2226,.1494],[1.2284,.1512],[1.2338,.1538],[1.2388,.157],[1.2435,.161],[1.2476,.1656],[1.251,.1709],[1.2536,.1767],[1.2555,.1832],[1.2566,.1903],[1.257,.198],[1.257,.2009],[1.2569,.2036],[1.2568,.206],[1.2566,.2082],[1.2563,.2102],[1.256,.212],[1.2536,.2237],[1.2499,.2342],[1.2448,.2435],[1.2382,.2516],[1.2303,.2584],[1.221,.264],[1.2104,.2689],[1.1987,.2734],[1.1858,.2777],[1.1717,.2818],[1.1564,.2855],[1.14,.289],[1.125,.292],[1.111,.2952],[1.0976,.2994],[1.0848,.3048],[1.0726,.3111],[1.061,.3185],[1.05,.327],[1.0385,.3388],[1.028,.3509],[1.0185,.3633],[1.01,.3759],[1.0025,.3888],[.996,.402],[.9905,.4153],[.986,.4287],[.9825,.442],[.98,.4553],[.9785,.4687],[.978,.482],[.9791,.5035],[.9824,.5245],[.9879,.5451],[.9956,.5653],[1.0054,.5851],[1.0175,.6045],[1.0313,.6228],[1.0464,.6393],[1.0629,.6541],[1.0806,.6672],[1.0997,.6785],[1.12,.688],[1.1335,.6929],[1.1481,.6969],[1.1638,.7],[1.1804,.7022],[1.1982,.7036],[1.217,.704],[1.2416,.7032],[1.2656,.7009],[1.2888,.697],[1.3112,.6916],[1.333,.6846],[1.354,.676],[1.3688,.6676],[1.3826,.6583],[1.3953,.6482],[1.4069,.6373],[1.4175,.6256],[1.427,.613],[1.4352,.5996],[1.442,.5854],[1.4472,.5705],[1.451,.5548],[1.4532,.5383],[1.454,.521],[1.4538,.514],[1.4533,.5063],[1.4525,.498],[1.4513,.489],[1.4498,.4793],[1.448,.469],[1.436,.469],[1.422,.4669],[1.4081,.4651],[1.3942,.4637],[1.3804,.4628],[1.3667,.4622]],h:[]},{o:[[1.905,.636],[1.9048,.617],[1.9042,.5987],[1.9033,.581],[1.9019,.564],[1.9001,.5477],[1.898,.532],[1.8874,.5338],[1.8776,.5353],[1.8685,.5365],[1.8602,.5373],[1.8527,.5378],[1.846,.538],[1.799,.539],[1.7911,.5389],[1.7846,.5387],[1.7795,.5383],[1.7759,.5377],[1.7737,.5369],[1.773,.536],[1.7724,.5305],[1.7719,.5232],[1.7715,.5142],[1.7712,.5036],[1.7711,.4911],[1.771,.477],[1.7712,.4394],[1.7718,.3852],[1.7728,.3145],[1.7741,.2272],[1.7759,.1234],[1.778,.003],[1.7681,.0015],[1.7576,2e-4],[1.7465,-8e-4],[1.7349,-.0014],[1.7227,-.0019],[1.71,-.002],[1.681,-.002],[1.6646,-.0022],[1.6486,-.0028],[1.633,-.0037],[1.6179,-.0051],[1.6032,-.0069],[1.589,-.009],[1.588,-.007],[1.5872,-.0045],[1.5864,-.0014],[1.5857,.0023],[1.585,.0066],[1.5845,.0115],[1.5841,.0166],[1.5838,.0216],[1.5836,.0264],[1.5836,.0311],[1.5837,.0356],[1.584,.04],[1.584,.089],[1.585,.179],[1.5848,.2394],[1.5841,.2993],[1.583,.3588],[1.5814,.4177],[1.5794,.4761],[1.577,.534],[1.5731,.5355],[1.5687,.5368],[1.5637,.5377],[1.5583,.5384],[1.5524,.5389],[1.546,.539],[1.506,.538],[1.4952,.5381],[1.4854,.5386],[1.4768,.5393],[1.4691,.5402],[1.4625,.5415],[1.457,.543],[1.456,.5456],[1.4551,.5493],[1.4543,.5543],[1.4534,.5603],[1.4527,.5676],[1.452,.576],[1.4514,.5852],[1.4509,.5948],[1.4505,.6048],[1.4502,.6151],[1.4501,.6259],[1.45,.637],[1.45,.6529],[1.4501,.6672],[1.4503,.68],[1.4504,.6912],[1.4507,.7009],[1.451,.709],[1.494,.709],[1.533,.71],[1.589,.71],[1.647,.711],[1.6951,.7107],[1.7402,.7098],[1.7822,.7083],[1.8212,.7061],[1.8571,.7034],[1.89,.7],[1.903,.7],[1.9036,.6888],[1.9041,.6778],[1.9045,.667],[1.9048,.6564],[1.9049,.6461]],h:[]},{o:[[2.2681,-.0097],[2.2528,-.0088],[2.237,-.0073],[2.2208,-.0051],[2.2041,-.0024],[2.187,.001],[2.1844,.0085],[2.1814,.0183],[2.178,.0305],[2.1741,.045],[2.1698,.0618],[2.165,.081],[2.1602,.1005],[2.1557,.1177],[2.1515,.1325],[2.1477,.145],[2.1442,.1552],[2.141,.163],[2.121,.164],[2.104,.163],[2.1025,.158],[2.1008,.1511],[2.0987,.1422],[2.0964,.1314],[2.0939,.1187],[2.091,.104],[2.0887,.0914],[2.0863,.0796],[2.084,.0686],[2.0817,.0584],[2.0793,.0491],[2.077,.0405],[2.0745,.0325],[2.0717,.0247],[2.0685,.0171],[2.065,.0098],[2.0612,.0028],[2.057,-.004],[2.0534,-.0046],[2.0492,-.0051],[2.0445,-.0055],[2.0392,-.0058],[2.0334,-.0059],[2.027,-.006],[2.0234,-.0059],[2.0187,-.0058],[2.0128,-.0055],[2.0057,-.0051],[1.9974,-.0046],[1.988,-.004],[1.9611,-.0028],[1.9386,-.0018],[1.9203,-.001],[1.9062,-4e-4],[1.8965,-1e-4],[1.891,0],[1.8911,.002],[1.8912,.0048],[1.8915,.0084],[1.8919,.0127],[1.8924,.0177],[1.893,.0235],[1.8937,.0298],[1.8946,.0363],[1.8955,.0431],[1.8966,.0502],[1.8977,.0575],[1.899,.065],[1.921,.191],[1.9296,.2416],[1.9381,.2899],[1.9464,.336],[1.9546,.3799],[1.9626,.4216],[1.9705,.461],[1.9787,.4997],[1.9878,.5391],[1.9976,.5793],[2.0083,.6201],[2.0197,.6617],[2.032,.704],[2.0369,.7046],[2.0424,.7051],[2.0485,.7055],[2.0551,.7058],[2.0623,.7059],[2.07,.706],[2.076,.706],[2.0976,.7061],[2.119,.7066],[2.1402,.7073],[2.1613,.7082],[2.1822,.7095],[2.203,.711],[2.2069,.6954],[2.2108,.6798],[2.2145,.6644],[2.2181,.649],[2.2216,.6337],[2.225,.6185],[2.2283,.6036],[2.2314,.5892],[2.2345,.5754],[2.2374,.5621],[2.2403,.5493],[2.243,.537],[2.2531,.4933],[2.262,.4547],[2.2698,.4213],[2.2763,.393],[2.2818,.3699],[2.286,.352],[2.352,-.003],[2.3412,-.0051],[2.3301,-.0069],[2.3188,-.0083],[2.3071,-.0092],[2.2952,-.0098],[2.283,-.01]],h:[[[2.121,.501],[2.1209,.5003],[2.1208,.4983],[2.1205,.495],[2.1201,.4903],[2.1196,.4843],[2.119,.477],[2.1179,.4529],[2.1167,.4304],[2.1153,.4098],[2.1137,.3908],[2.1119,.3735],[2.11,.358],[2.101,.291],[2.143,.291],[2.1363,.3521],[2.1309,.4021],[2.1267,.441],[2.1239,.4688],[2.1223,.4854],[2.122,.491]]]},{o:[[3.05,-.002],[3.0452,-.0021],[3.0387,-.0022],[3.0305,-.0025],[3.0207,-.0029],[3.0092,-.0034],[2.996,-.004],[2.9825,-.0046],[2.9699,-.0051],[2.9583,-.0055],[2.9476,-.0058],[2.9378,-.0059],[2.929,-.006],[2.9239,-.0059],[2.9181,-.0058],[2.9115,-.0055],[2.9041,-.0051],[2.8959,-.0046],[2.887,-.004],[2.87,-.003],[2.8487,.0443],[2.8282,.0874],[2.8085,.1265],[2.7896,.1614],[2.7714,.1923],[2.754,.219],[2.754,.193],[2.7542,.1713],[2.7548,.1477],[2.7557,.122],[2.7571,.0943],[2.7589,.0647],[2.761,.033],[2.761,.034],[2.7613,.0314],[2.7616,.0282],[2.7618,.0245],[2.7619,.0202],[2.762,.0154],[2.762,.01],[2.7494,.0051],[2.7344,.0011],[2.717,-.002],[2.6971,-.0042],[2.6748,-.0056],[2.65,-.006],[2.626,-.005],[2.573,-.005],[2.5696,0],[2.5669,.0151],[2.5648,.0403],[2.5632,.0754],[2.5623,.1207],[2.562,.176],[2.5619,.2307],[2.5617,.2854],[2.5612,.3401],[2.5607,.3949],[2.5599,.4497],[2.559,.5045],[2.5579,.5557],[2.5567,.5996],[2.5553,.6361],[2.5537,.6654],[2.5519,.6873],[2.55,.702],[2.577,.706],[2.5964,.7086],[2.6147,.7109],[2.6317,.713],[2.6477,.7149],[2.6624,.7166],[2.676,.718],[2.6891,.7192],[2.7022,.7202],[2.7155,.721],[2.7289,.7216],[2.7424,.7219],[2.756,.722],[2.7703,.7219],[2.7839,.7216],[2.7967,.721],[2.8089,.7202],[2.8203,.7192],[2.831,.718],[2.8501,.7149],[2.8688,.7104],[2.8871,.7045],[2.905,.6971],[2.9225,.6883],[2.9395,.678],[2.9558,.6666],[2.9709,.6543],[2.985,.6412],[2.9979,.6273],[3.0098,.6126],[3.0205,.597],[3.0298,.5809],[3.0374,.5647],[3.0434,.5483],[3.0476,.5317],[3.0502,.5149],[3.051,.498],[3.0501,.4814],[3.0474,.4643],[3.043,.4467],[3.0368,.4287],[3.0288,.4101],[3.019,.391],[3.012,.3793],[3.0042,.3683],[2.9958,.358],[2.9866,.3483],[2.9766,.3393],[2.966,.331],[2.9546,.3235],[2.9426,.3171],[2.9297,.3118],[2.9162,.3074],[2.902,.3042],[2.887,.302],[2.8963,.2859],[2.906,.2696],[2.9162,.253],[2.927,.2362],[2.9383,.2192],[2.95,.202],[2.9522,.1982],[2.9543,.1949],[2.9562,.192],[2.958,.1896],[2.9596,.1876],[2.961,.186],[2.9739,.1662],[2.9859,.1474],[2.9971,.1298],[3.0074,.1131],[3.0169,.0975],[3.0255,.083],[3.0334,.069],[3.0409,.0549],[3.0479,.0408],[3.0544,.0266],[3.0604,.0123],[3.066,-.002]],h:[[[2.8464,.5119],[2.8448,.5231],[2.842,.5327],[2.8381,.5408],[2.8331,.5472],[2.827,.552],[2.8227,.5545],[2.8183,.5567],[2.8139,.5585],[2.8094,.56],[2.805,.5612],[2.8005,.562],[2.7959,.5626],[2.7911,.5631],[2.7861,.5635],[2.7809,.5638],[2.7756,.5639],[2.77,.564],[2.727,.557],[2.7276,.5473],[2.7281,.538],[2.7285,.5292],[2.7288,.521],[2.7289,.5132],[2.729,.506],[2.7291,.4892],[2.7293,.4747],[2.7298,.4625],[2.7303,.4527],[2.7311,.4452],[2.732,.44],[2.7379,.4394],[2.7442,.4389],[2.751,.4385],[2.7582,.4382],[2.7659,.4381],[2.774,.438],[2.7816,.4381],[2.789,.4383],[2.7963,.4387],[2.8033,.4393],[2.8102,.4401],[2.817,.441],[2.8215,.4427],[2.8257,.445],[2.8295,.448],[2.833,.4517],[2.8362,.456],[2.839,.461],[2.8414,.4665],[2.8434,.4723],[2.845,.4785],[2.8461,.485],[2.8468,.4918],[2.847,.499]]]},{o:[[3.288,.699],[3.2879,.6599],[3.2877,.6208],[3.2872,.5815],[3.2867,.5421],[3.2859,.5026],[3.285,.463],[3.2838,.4122],[3.2828,.3651],[3.282,.3217],[3.2814,.2821],[3.2811,.2462],[3.281,.214],[3.2812,.179],[3.2817,.1441],[3.2825,.1092],[3.2837,.0744],[3.2852,.0397],[3.287,.005],[3.2807,4e-4],[3.2717,-.0033],[3.26,-.0063],[3.2457,-.0083],[3.2287,-.0096],[3.209,-.01],[3.1975,-.01],[3.1871,-.0099],[3.1778,-.0097],[3.1694,-.0096],[3.1622,-.0093],[3.156,-.009],[3.144,-.008],[3.126,-.007],[3.119,-.0072],[3.1114,-.0079],[3.1033,-.009],[3.0944,-.0106],[3.085,-.0126],[3.075,-.015],[3.0768,.0143],[3.0783,.0442],[3.0795,.0747],[3.0803,.1059],[3.0808,.1376],[3.081,.17],[3.0809,.184],[3.0808,.2001],[3.0805,.2182],[3.0801,.2384],[3.0796,.2607],[3.079,.285],[3.078,.343],[3.0768,.3772],[3.0758,.4092],[3.075,.439],[3.0744,.4666],[3.0741,.4919],[3.074,.515],[3.0743,.5479],[3.075,.5807],[3.0762,.6132],[3.078,.6457],[3.0802,.6779],[3.083,.71],[3.0874,.7106],[3.0919,.7111],[3.0965,.7115],[3.1012,.7118],[3.1061,.7119],[3.111,.712],[3.1138,.712],[3.117,.7118],[3.1205,.7116],[3.1243,.7113],[3.1285,.711],[3.133,.7105],[3.1378,.7101],[3.1429,.7098],[3.1482,.7096],[3.1539,.7096],[3.1598,.7097],[3.166,.71],[3.1827,.7091],[3.1983,.7084],[3.2128,.708],[3.226,.7078],[3.2381,.7078],[3.249,.708],[3.288,.708]],h:[]},{o:[[3.506,.348],[3.5061,.3279],[3.5063,.3089],[3.5067,.291],[3.5073,.2742],[3.5081,.2586],[3.509,.244],[3.5103,.235],[3.5121,.2262],[3.5145,.2174],[3.5174,.2087],[3.5209,.2],[3.525,.1915],[3.5295,.1835],[3.5342,.1763],[3.5393,.1701],[3.5446,.1648],[3.5501,.1605],[3.556,.157],[3.5672,.1573],[3.5774,.1597],[3.5867,.164],[3.5951,.1703],[3.6025,.1787],[3.609,.189],[3.608,.189],[3.6107,.1959],[3.613,.2038],[3.6147,.2127],[3.616,.2228],[3.6168,.2339],[3.617,.246],[3.6171,.2556],[3.6174,.2646],[3.618,.2727],[3.6188,.2802],[3.6198,.287],[3.621,.293],[3.6293,.2918],[3.6374,.2908],[3.6455,.29],[3.6534,.2894],[3.6613,.2891],[3.669,.289],[3.715,.29],[3.7269,.2898],[3.7386,.2891],[3.75,.288],[3.7612,.2864],[3.7722,.2844],[3.783,.282],[3.7867,.2702],[3.7897,.2583],[3.792,.2462],[3.7937,.234],[3.7947,.2216],[3.795,.209],[3.7942,.1902],[3.7918,.1717],[3.7879,.1535],[3.7823,.1357],[3.7752,.1182],[3.7665,.101],[3.7564,.0845],[3.7451,.0691],[3.7326,.0548],[3.7189,.0414],[3.7041,.0292],[3.688,.018],[3.671,.0082],[3.6534,0],[3.6353,-.0065],[3.6164,-.0113],[3.597,-.0145],[3.577,-.016],[3.5708,-.0169],[3.5643,-.0177],[3.5575,-.0182],[3.5503,-.0187],[3.5428,-.0189],[3.535,-.019],[3.5095,-.018],[3.4851,-.0151],[3.4617,-.0103],[3.4394,-.0034],[3.4182,.0053],[3.398,.016],[3.3798,.0286],[3.3644,.0432],[3.352,.0597],[3.3424,.0782],[3.3358,.0986],[3.332,.121],[3.3305,.1548],[3.3292,.1893],[3.3283,.2248],[3.3276,.261],[3.3271,.2981],[3.327,.336],[3.327,.3667],[3.3271,.3956],[3.3272,.4225],[3.3274,.4476],[3.3277,.4707],[3.328,.492],[3.329,.537],[3.3288,.5421],[3.3288,.5475],[3.3291,.5531],[3.3297,.559],[3.3305,.5651],[3.3315,.5715],[3.3327,.5779],[3.3341,.584],[3.3356,.5899],[3.3373,.5955],[3.3391,.6009],[3.341,.606],[3.3442,.6137],[3.3476,.6213],[3.3514,.629],[3.3554,.6367],[3.3598,.6443],[3.3645,.652],[3.3694,.6594],[3.3743,.6664],[3.3794,.673],[3.3845,.6791],[3.3897,.6848],[3.395,.69],[3.4026,.6955],[3.4112,.7008],[3.421,.7057],[3.4319,.7104],[3.4439,.7149],[3.457,.719],[3.4701,.7227],[3.4833,.7257],[3.4968,.728],[3.5103,.7297],[3.5241,.7307],[3.538,.731],[3.5604,.7301],[3.5824,.7275],[3.604,.7231],[3.6251,.717],[3.6458,.7091],[3.666,.6995],[3.6853,.6884],[3.7033,.6759],[3.72,.6623],[3.7353,.6473],[3.7493,.631],[3.762,.6135],[3.773,.5951],[3.782,.5761],[3.789,.5566],[3.794,.5366],[3.797,.5161],[3.798,.495],[3.7976,.4823],[3.7964,.4697],[3.7945,.457],[3.7918,.4443],[3.7883,.4317],[3.784,.419],[3.7704,.4163],[3.7576,.414],[3.7455,.4123],[3.7342,.411],[3.7237,.4103],[3.714,.41],[3.7005,.4104],[3.6854,.4114],[3.6688,.4133],[3.6504,.4158],[3.6305,.419],[3.609,.423],[3.606,.461],[3.6051,.4757],[3.6038,.4892],[3.6021,.5014],[3.6,.5123],[3.5975,.522],[3.5945,.5305],[3.5907,.5377],[3.5858,.5434],[3.5796,.5479],[3.5723,.5509],[3.5637,.5527],[3.554,.553],[3.5537,.553],[3.5533,.5529],[3.5529,.5529],[3.5524,.5528],[3.552,.5527],[3.5515,.5525],[3.551,.5523],[3.5503,.5522],[3.5496,.5521],[3.5488,.5521],[3.548,.552],[3.547,.552],[3.548,.552],[3.5384,.55],[3.5304,.5474],[3.524,.5443],[3.5191,.5404],[3.5158,.536],[3.514,.531],[3.5133,.5281],[3.5126,.5222],[3.5118,.5132],[3.5109,.5012],[3.51,.4861],[3.509,.468],[3.5081,.4483],[3.5073,.4284],[3.5067,.4085],[3.5063,.3884],[3.5061,.3683]],h:[]},{o:[[4.1681,-.0097],[4.1528,-.0088],[4.137,-.0073],[4.1208,-.0051],[4.1041,-.0024],[4.087,.001],[4.0844,.0085],[4.0814,.0183],[4.078,.0305],[4.0741,.045],[4.0698,.0618],[4.065,.081],[4.0602,.1005],[4.0557,.1177],[4.0515,.1325],[4.0477,.145],[4.0442,.1552],[4.041,.163],[4.021,.164],[4.004,.163],[4.0025,.158],[4.0008,.1511],[3.9987,.1422],[3.9964,.1314],[3.9939,.1187],[3.991,.104],[3.9887,.0914],[3.9863,.0796],[3.984,.0686],[3.9817,.0584],[3.9793,.0491],[3.977,.0405],[3.9745,.0325],[3.9717,.0247],[3.9685,.0171],[3.965,.0098],[3.9612,.0028],[3.957,-.004],[3.9534,-.0046],[3.9492,-.0051],[3.9445,-.0055],[3.9392,-.0058],[3.9334,-.0059],[3.927,-.006],[3.9234,-.0059],[3.9187,-.0058],[3.9127,-.0055],[3.9057,-.0051],[3.8974,-.0046],[3.888,-.004],[3.8611,-.0028],[3.8386,-.0018],[3.8203,-.001],[3.8062,-4e-4],[3.7965,-1e-4],[3.791,0],[3.7911,.002],[3.7912,.0048],[3.7915,.0084],[3.7919,.0127],[3.7924,.0177],[3.793,.0235],[3.7937,.0298],[3.7946,.0363],[3.7955,.0431],[3.7966,.0502],[3.7977,.0575],[3.799,.065],[3.821,.191],[3.8296,.2416],[3.8381,.2899],[3.8464,.336],[3.8546,.3799],[3.8626,.4216],[3.8705,.461],[3.8787,.4997],[3.8878,.5391],[3.8976,.5793],[3.9083,.6201],[3.9197,.6617],[3.932,.704],[3.9369,.7046],[3.9424,.7051],[3.9485,.7055],[3.9551,.7058],[3.9623,.7059],[3.97,.706],[3.976,.706],[3.9976,.7061],[4.019,.7066],[4.0403,.7073],[4.0613,.7082],[4.0823,.7095],[4.103,.711],[4.1069,.6954],[4.1108,.6798],[4.1145,.6644],[4.1181,.649],[4.1216,.6337],[4.125,.6185],[4.1283,.6036],[4.1314,.5892],[4.1345,.5754],[4.1374,.5621],[4.1403,.5493],[4.143,.537],[4.1531,.4933],[4.162,.4547],[4.1697,.4213],[4.1763,.393],[4.1818,.3699],[4.186,.352],[4.252,-.003],[4.2412,-.0051],[4.2301,-.0069],[4.2188,-.0083],[4.2071,-.0092],[4.1952,-.0098],[4.183,-.01]],h:[[[4.021,.501],[4.0209,.5003],[4.0208,.4983],[4.0205,.495],[4.0201,.4903],[4.0196,.4843],[4.019,.477],[4.0179,.4529],[4.0167,.4304],[4.0152,.4098],[4.0137,.3908],[4.0119,.3735],[4.01,.358],[4.001,.291],[4.043,.291],[4.0363,.3521],[4.0309,.4021],[4.0267,.441],[4.0239,.4688],[4.0223,.4854],[4.022,.491]]]}]},XLVI:{w:1.597,p:[{o:[[.4,.139],[.4075,.1144],[.4148,.0901],[.4218,.066],[.4284,.0421],[.4349,.0184],[.441,-.005],[.4334,-.0044],[.4264,-.0039],[.4203,-.0035],[.4148,-.0032],[.41,-.0031],[.406,-.003],[.344,-.004],[.3301,-.0038],[.3172,-.0031],[.3053,-.002],[.2942,-4e-4],[.2841,.0016],[.275,.004],[.2723,.0103],[.2696,.0172],[.2669,.0248],[.2641,.0329],[.2613,.0416],[.2585,.051],[.2556,.061],[.2527,.0718],[.2496,.0833],[.2465,.0954],[.2433,.1084],[.24,.122],[.2378,.1296],[.2352,.1389],[.2323,.15],[.2289,.1629],[.2251,.1776],[.221,.194],[.215,.174],[.2105,.1583],[.2056,.1417],[.2004,.1242],[.1948,.106],[.1888,.0869],[.1825,.067],[.1764,.0481],[.1711,.0322],[.1666,.0192],[.1629,.0092],[.1601,.0021],[.158,-.002],[.121,-.003],[.1163,-.0033],[.111,-.0036],[.105,-.0037],[.0983,-.0039],[.091,-.004],[.083,-.004],[.0664,-.0037],[.0504,-.0027],[.0352,-.001],[.0208,.0013],[.007,.0043],[-.006,.008],[.0016,.031],[.0103,.0578],[.0201,.0886],[.0311,.1233],[.0432,.162],[.0565,.2045],[.0692,.2455],[.0796,.2797],[.0876,.3069],[.0934,.3272],[.0968,.3405],[.098,.347],[.0851,.4019],[.0696,.4578],[.0515,.5148],[.0309,.5728],[.0077,.6319],[-.018,.692],[.0033,.6935],[.026,.6948],[.05,.6957],[.0753,.6964],[.102,.6969],[.13,.697],[.164,.697],[.1676,.6831],[.1717,.6673],[.1762,.6498],[.1813,.6303],[.1869,.6091],[.193,.586],[.1989,.5638],[.2041,.5451],[.2085,.53],[.2121,.5184],[.2149,.5104],[.217,.506],[.232,.557],[.237,.5757],[.2427,.5964],[.249,.6192],[.256,.6441],[.2637,.671],[.272,.7],[.2965,.7012],[.3233,.7022],[.3525,.703],[.384,.7036],[.4178,.7039],[.454,.704],[.346,.341],[.3492,.3261],[.3527,.3106],[.3565,.2945],[.3607,.2779],[.3652,.2607],[.37,.243],[.375,.2251],[.38,.2074],[.385,.19],[.39,.1728],[.395,.1558]],h:[]},{o:[[.91,.037],[.9099,.0303],[.9096,.0244],[.9091,.0191],[.9084,.0146],[.9076,.0107],[.9065,.0075],[.9052,.0048],[.9038,.0026],[.9021,6e-4],[.9003,-9e-4],[.8982,-.0022],[.896,-.003],[.8934,-.0036],[.8902,-.0041],[.8865,-.0045],[.8822,-.0048],[.8774,-.0049],[.872,-.005],[.865,-.005],[.849,-.004],[.823,-.005],[.8007,-.0056],[.7751,-.0061],[.7462,-.0065],[.7141,-.0068],[.6787,-.0069],[.64,-.007],[.603,-.007],[.5686,-.0069],[.5367,-.0067],[.5076,-.0066],[.481,-.0063],[.457,-.006],[.457,.017],[.4591,.0721],[.4609,.1272],[.4622,.1825],[.4632,.2379],[.4638,.2934],[.464,.349],[.4639,.3673],[.4638,.3896],[.4635,.4158],[.4631,.4459],[.4626,.48],[.462,.518],[.462,.542],[.462,.579],[.4617,.5854],[.4614,.5933],[.4612,.6028],[.4611,.6137],[.461,.6261],[.461,.64],[.46,.705],[.465,.7066],[.4706,.7082],[.4768,.7096],[.4836,.711],[.491,.7123],[.499,.7135],[.5073,.7146],[.5157,.7154],[.524,.7161],[.5323,.7166],[.5407,.7169],[.549,.717],[.5583,.7169],[.5677,.7166],[.577,.716],[.5863,.7152],[.5957,.7142],[.605,.713],[.614,.7116],[.6224,.71],[.6302,.7083],[.6374,.7063],[.644,.7043],[.65,.702],[.6494,.6788],[.6489,.6572],[.6485,.6372],[.6482,.6189],[.6481,.6021],[.648,.587],[.6481,.5653],[.6482,.5403],[.6485,.512],[.6489,.4803],[.6494,.4453],[.65,.407],[.6503,.3854],[.6506,.3607],[.6508,.3327],[.6509,.3017],[.651,.2674],[.651,.23],[.651,.165],[.6624,.1649],[.6747,.1647],[.6877,.1643],[.7017,.1637],[.7164,.1629],[.732,.162],[.785,.16],[.7989,.1591],[.8124,.1583],[.8257,.1578],[.8388,.1573],[.8515,.1571],[.864,.157],[.8725,.1571],[.8807,.1572],[.8885,.1575],[.896,.1579],[.9032,.1584],[.91,.159],[.91,.1518],[.9099,.1454],[.9097,.14],[.9096,.1354],[.9093,.1318],[.909,.129],[.909,.13],[.9084,.1214],[.908,.1137],[.9077,.1067],[.9077,.1007],[.9077,.0954],[.908,.091],[.909,.072],[.9093,.0677],[.9096,.0628],[.9097,.0573],[.9099,.0511],[.91,.0444]],h:[]},{o:[[1.19,-.004],[1.1831,-.004],[1.1769,-.0041],[1.1715,-.0043],[1.1669,-.0044],[1.1631,-.0047],[1.16,-.005],[1.15,-.006],[1.144,-.0066],[1.1379,-.0071],[1.1318,-.0075],[1.1256,-.0078],[1.1193,-.0079],[1.113,-.008],[1.0928,-.0077],[1.0741,-.0067],[1.057,-.005],[1.0414,-.0027],[1.0274,3e-4],[1.015,.004],[.9876,.1081],[.9633,.2157],[.9423,.3267],[.9243,.4413],[.9096,.5594],[.898,.681],[.9015,.6842],[.9061,.6871],[.9117,.6897],[.9184,.6921],[.9262,.6942],[.935,.696],[.9445,.6975],[.9543,.6988],[.9645,.6997],[.975,.7004],[.9858,.7009],[.997,.701],[1.0079,.7008],[1.0192,.7002],[1.031,.6993],[1.0432,.6979],[1.0559,.6961],[1.069,.694],[1.075,.605],[1.077,.5727],[1.0791,.5419],[1.0813,.5126],[1.0834,.4848],[1.0857,.4584],[1.088,.4335],[1.0905,.4094],[1.0933,.3853],[1.0965,.3614],[1.1,.3375],[1.1038,.3137],[1.108,.29],[1.1124,.3108],[1.1174,.3367],[1.1233,.3675],[1.1298,.4033],[1.137,.4442],[1.145,.49],[1.1544,.545],[1.1628,.5921],[1.17,.6312],[1.1761,.6624],[1.1811,.6857],[1.185,.701],[1.1983,.6986],[1.2122,.6966],[1.2268,.695],[1.2419,.6939],[1.2576,.6932],[1.274,.693],[1.2899,.6929],[1.3041,.6926],[1.3168,.692],[1.3278,.6912],[1.3372,.6902],[1.345,.689],[1.358,.689],[1.3474,.6342],[1.3364,.58],[1.325,.5262],[1.3131,.473],[1.3008,.4203],[1.288,.368],[1.2744,.3143],[1.2598,.2573],[1.244,.197],[1.2271,.1333],[1.2091,.0663]],h:[]},{o:[[1.574,.699],[1.5739,.6599],[1.5737,.6208],[1.5733,.5815],[1.5727,.5421],[1.5719,.5026],[1.571,.463],[1.5698,.4122],[1.5688,.3651],[1.568,.3217],[1.5674,.2821],[1.5671,.2462],[1.567,.214],[1.5672,.179],[1.5677,.1441],[1.5685,.1092],[1.5697,.0744],[1.5712,.0397],[1.573,.005],[1.5667,4e-4],[1.5577,-.0033],[1.546,-.0063],[1.5317,-.0083],[1.5147,-.0096],[1.495,-.01],[1.4835,-.01],[1.4731,-.0099],[1.4638,-.0097],[1.4554,-.0096],[1.4482,-.0093],[1.442,-.009],[1.43,-.008],[1.412,-.007],[1.405,-.0072],[1.3974,-.0079],[1.3893,-.009],[1.3804,-.0106],[1.371,-.0126],[1.361,-.015],[1.3628,.0143],[1.3643,.0442],[1.3655,.0747],[1.3663,.1059],[1.3668,.1376],[1.367,.17],[1.3669,.184],[1.3668,.2001],[1.3665,.2182],[1.3661,.2384],[1.3656,.2607],[1.365,.285],[1.364,.343],[1.3628,.3772],[1.3618,.4092],[1.361,.439],[1.3604,.4666],[1.3601,.4919],[1.36,.515],[1.3602,.5479],[1.361,.5807],[1.3622,.6132],[1.364,.6457],[1.3662,.6779],[1.369,.71],[1.3734,.7106],[1.3779,.7111],[1.3825,.7115],[1.3872,.7118],[1.3921,.7119],[1.397,.712],[1.3998,.712],[1.403,.7118],[1.4065,.7116],[1.4103,.7113],[1.4145,.711],[1.419,.7105],[1.4238,.7101],[1.4289,.7098],[1.4343,.7096],[1.4399,.7096],[1.4458,.7097],[1.452,.71],[1.4688,.7091],[1.4843,.7084],[1.4988,.708],[1.512,.7078],[1.5241,.7078],[1.535,.708],[1.574,.708]],h:[]}]}}};var Ee=(i,t=0,e=1)=>i<t?t:i>e?e:i,te=(i,t,e)=>i+(t-i)*e,Wt=(i,t,e)=>Ee((i-t)/(e-t)),Sn=i=>i*i*(3-2*i),Be=i=>i*i*i*(i*(i*6-15)+10),Ln=(i,t=1.4)=>(i-=1,i*i*((t+1)*i+t)+1),Q0=i=>1-Math.pow(1-i,3);function fn(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ye(i){let t=i.map(o=>o[0]),e=i.map(o=>o[1]),n=t.length,s=[],r=new Array(n);for(let o=0;o<n-1;o++)s[o]=(e[o+1]-e[o])/(t[o+1]-t[o]);r[0]=0,r[n-1]=0;for(let o=1;o<n-1;o++)r[o]=s[o-1]*s[o]<=0?0:(()=>{let a=t[o]-t[o-1],l=t[o+1]-t[o],c=2*l+a,h=l+2*a;return(c+h)/(c/s[o-1]+h/s[o])})();return o=>{if(o<=t[0])return e[0];if(o>=t[n-1])return e[n-1];let a=0;for(;o>t[a+1];)a++;let l=t[a+1]-t[a],c=(o-t[a])/l,h=c*c,u=h*c;return(2*u-3*h+1)*e[a]+(u-2*h+c)*l*r[a]+(-2*u+3*h)*e[a+1]+(u-h)*l*r[a+1]}}var cr,Sl;function p5(){let t=fn(4),e=()=>{let l=document.createElement("canvas");return l.width=l.height=512,l},n=e(),s=n.getContext("2d");s.fillStyle="#808080",s.fillRect(0,0,512,512);let r=s.getImageData(0,0,512,512);for(let l=0;l<r.data.length;l+=4){let c=128+(t()-.5)*46;r.data[l]=r.data[l+1]=r.data[l+2]=c}s.putImageData(r,0,0);for(let l=0;l<900;l++){let c=t()*512,h=t()*512,u=8+t()*26,d=t()*6.28;s.strokeStyle=t()<.5?"rgba(255,255,255,.16)":"rgba(0,0,0,.14)",s.lineWidth=.6+t()*.9;for(let f of[0,-512,512])for(let m of[0,-512,512])s.beginPath(),s.moveTo(c+f,h+m),s.quadraticCurveTo(c+f+Math.cos(d)*u*.5+(t()-.5)*8,h+m+Math.sin(d)*u*.5,c+f+Math.cos(d)*u,h+m+Math.sin(d)*u),s.stroke()}Sl=new Fn(n);let o=e(),a=o.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,512,512),a.globalAlpha=.07,a.drawImage(n,0,0),cr=new Fn(o),cr.colorSpace=Ce;for(let l of[cr,Sl])l.wrapS=l.wrapT=Ei,l.anisotropy=4}function o0(i,t={}){return cr||p5(),new tn({color:i,map:cr,bumpMap:Sl,bumpScale:t.bump??.9,...t.side?{side:t.side}:{}})}function hr(i,t=.32){return new tn({color:new It(i).lerp(new It("#fff"),t)})}var m5=(i,t)=>[o0(i),hr(i,t)];function Tn(i,t=1,e=0,n=0){return i.map(({o:s,h:r})=>{let o=new xe(s.map(a=>new it(a[0]*t+e,a[1]*t+n)));for(let a of r||[])o.holes.push(new ln(a.map(l=>new it(l[0]*t+e,l[1]*t+n))));return o})}function g5(i,t){let e=i.attributes.uv;for(let n=0;n<e.count;n++)e.setXY(n,e.getX(n)*t,e.getY(n)*t);return i}function j0(i,t=.05,e=.4,n=14){return g5(new Os(i,{depth:t,bevelEnabled:!1,curveSegments:n}),e)}function we(i,t,e=.05,n={}){let s=new ue(j0(i,e,n.uv??.4,n.seg),m5(t,n.edge));return s.castShadow=n.cast!==!1,s.receiveShadow=!0,s}function bl(i,t,e,n=-i/2,s=-t/2){let r=new xe;return r.moveTo(n+e,s),r.lineTo(n+i-e,s),r.absarc(n+i-e,s+e,e,-Math.PI/2,0),r.lineTo(n+i,s+t-e),r.absarc(n+i-e,s+t-e,e,0,Math.PI/2),r.lineTo(n+e,s+t),r.absarc(n+e,s+t-e,e,Math.PI/2,Math.PI),r.lineTo(n,s+e),r.absarc(n+e,s+e,e,Math.PI,1.5*Math.PI),r}function wa(i=.34,t=.5){let s=[],r=[],o=[],a=c=>{let h=Math.pow(Math.sin(Math.PI*Math.pow(c,.82)),.9)*.27;return Math.max(.004,h*(1-.55*Math.pow(c,6))+.012*Math.sin(c*34)*Math.sin(Math.PI*c))};for(let c of[-1,1]){let h=s.length/3;for(let u=0;u<=20;u++){let d=u/20;for(let f=0;f<=2;f++){let m=f/2,x=a(d)*m;s.push(c*x,d,x*i*1.2+-t*.35*d*d+.012*Math.sin(d*30)*m),r.push(.5+c*m*.5,d)}}for(let u=0;u<20;u++)for(let d=0;d<2;d++){let f=h+u*3+d,m=f+1,x=f+2+1,_=x+1;c>0?o.push(f,m,_,f,_,x):o.push(f,_,m,f,x,_)}}let l=new He;return l.setAttribute("position",new be(s,3)),l.setAttribute("uv",new be(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function fu(){let i=document.createElement("canvas");i.width=256,i.height=512;let t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,512);let e=fn(9);for(let s=0;s<5e3;s++)t.fillStyle=`rgba(0,0,0,${e()*.05})`,t.fillRect(e()*256,e()*512,2,2);t.strokeStyle="rgba(0,0,0,.30)",t.lineCap="round",t.lineWidth=5,t.beginPath(),t.moveTo(128,512),t.lineTo(128,0),t.stroke();for(let s=0;s<11;s++){let r=480-s*42;t.lineWidth=3.4-s*.12;for(let o of[-1,1])t.beginPath(),t.moveTo(128,r),t.quadraticCurveTo(128+o*66,r-16,128+o*122,r-66),t.stroke()}let n=new Fn(i);return n.colorSpace=Ce,n.anisotropy=4,n}function pu(i=16,t=12){let e=new Bs(1,i,t);e.rotateX(Math.PI/2);let n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=r-.16*Math.sin(o*2.2);a>0?a=a*.92-.42*Math.exp(-(l*l)/.022)*Math.sqrt(Math.max(0,1-o*o)):a*=.62,n.setXYZ(s,r*.68,o,a*.6)}return e.computeVertexNormals(),e}function Bi(i,t,e,n=!0){let s=new Ls(i,t,e);return s.castShadow=n,s.receiveShadow=!0,s.frustumCulled=!1,s}var a0=96,_5=1.02,El=1.44,mu=.5,gu=.66,wl=i=>.17*Math.sin(i*2.05)*Math.pow(Math.max(0,1-i/El*(i/El)),.35),La=36,_u=12,x5=4,l0=(i,t,e)=>i.map((n,s)=>te(n,t[s],e)),zi=i=>new It(i).toArray(),si={face:zi("#a6c47c"),pale:zi("#c6dc97"),rim:zi("#7c9f5b"),back:zi("#719455"),deep:zi("#566a3e"),slit:zi("#2c3519"),skin:zi("#dcc593"),cut:zi("#e6e6b4")};function v5(i){let t=[],e=[],n=[],s=[],r=[],o=[],a=Pe.wingRings[0],l=a.length/2,c=220,h=y=>{let p=Math.min(l-1,Math.floor(y)),b=Math.min(l-1,p+1),C=y-p;return[te(a[p*2],a[b*2],C),te(a[p*2+1],a[b*2+1],C)]},u=(y,p,b,C,A,I)=>{t.push(y,p,b),e.push(...C),n.push(A),s.push(...I),r.push(y*.42,p*.42)},d=(y,p)=>{let b=t.length/3;for(let C=0;C<=a0;C++)for(let A=0;A<=y;A++)p(C,A/y);for(let C=0;C<a0;C++)for(let A=0;A<y;A++){let I=b+C*(y+1)+A,z=I+1,N=I+y+1,F=N+1;o.push(I,N,z,z,N,F)}},f=y=>{let p=te(.012,Math.PI-.012,y/a0),b=El*Math.cos(p),C=_5*Math.pow(Math.sin(p),.88),A=h(y/a0*c),I=h(l-1-y/a0*(l-1-c));return{f:p,y:b,w:C,k:wl(b)*i,e:A,c:I,h:Math.pow(Math.sin(p),.72)}},m=(y,p,b,C)=>[te(y.c[0],y.e[0],p),te(y.c[1],y.e[1],p),b,C],x=(y,p)=>.5+.25*Math.sin(y*5.1+p*2.3+i)+.25*Math.sin(y*2.7-p*4.4+i*2),_=(y,p)=>p*(.3*Math.exp(-Math.pow(y/.034,1.6))+.13*Math.exp(-Math.pow(y/.12,2))),g=(y,p)=>.011*Math.sin(y*4.3+p*2.1+i*1.3)*Math.sin(p*3.7-y*1.9)+.0045*Math.sin(y*17+Math.sin(p*3)*1.6)*Math.sin(p*5.3+i);d(La,(y,p)=>{let b=f(y),C=p<.5?.24*Math.pow(p/.5,1.9):te(.24,1,Math.sin((p-.5)/.5*Math.PI/2)),A=Math.max(1e-4,b.w-b.k),I=b.k+A*C,z=Math.abs(I)/b.w,N=I-b.k,F=mu*b.h*Math.pow(Math.max(0,1-Math.pow(Ee(Math.abs(z)),2.5)),.56)-_(N,b.h)+(.03*Math.exp(-Math.pow((N-.2)/.1,2))+g(I*i,b.y))*b.h,G=Math.exp(-Math.pow(N/.026,2)),X=Math.exp(-Math.pow((N-.05)/.026,2)),k=Math.exp(-Math.pow(N/.12,2)),$=l0(si.face,si.pale,x(I*i,b.y)*.75);$=l0($,si.rim,Math.pow(Ee(z),3)*.8),$=l0($,si.deep,k*.42),$=l0($,si.skin,X*.5),$=l0($,si.slit,G),u(I,b.y,F,m(b,p,.028,1),p*.8,$)}),d(_u,(y,p)=>{let b=f(y),C=p*Math.PI/2,A=te(b.w,b.k,1-Math.cos(C)),I=Ee(Math.abs(A)/b.w),z=-gu*b.h*Math.sqrt(Math.max(0,1-I*I));u(A,b.y,z,m(b,1-p,0,-1),.8+p*.2,l0(si.rim,si.back,p))}),d(x5,(y,p)=>{let b=f(y),C=te(-gu*b.h,mu*b.h-_(0,b.h)+5e-4,p);u(b.k,b.y,C,[b.c[0],b.c[1],.028*p,1],0,l0(si.cut,si.skin,p*p))});let M=new He,E=(y,p)=>new be(y,p);M.setAttribute("position",E(t,3)),M.setAttribute("aWing",E(e,4)),M.setAttribute("aSw",E(n,1)),M.setAttribute("color",E(s,3)),M.setAttribute("uv",E(r,2)),M.setIndex(o),M.computeVertexNormals();let w=M.attributes.normal,T=(a0+1)*(La+1);for(let y=0;y<=a0;y++){let p=y*(La+1)+La,b=T+y*(_u+1),C=new U().fromBufferAttribute(w,p).add(new U().fromBufferAttribute(w,b)).normalize();w.setXYZ(p,C.x,C.y,C.z),w.setXYZ(b,C.x,C.y,C.z)}return M}var y5=`uniform float uCurl,uM;attribute vec4 aWing;attribute float aSw;varying float vM;float mv_(){float x=clamp(uM*1.38-aSw*.38,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
`;function xu(i,t,e){return i.side=qe,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uWing:{value:new It(e)}}),n.vertexShader=y5+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vM=mv_();transformed=mix(position,aWing.xyz,vM);transformed.z+=sin(vM*3.1416)*(.1+.2*aSw)*abs(transformed.x);
        transformed.z+=uCurl*(transformed.x*transformed.x*.32-abs(transformed.x)*.06)+uCurl*.05*sin(transformed.y*2.2)*abs(transformed.x);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal=normalize(mix(objectNormal,vec3(-uCurl*aWing.x*.64*aWing.w,0.,aWing.w),mv_()));`),n.fragmentShader=`uniform vec3 uWing;varying float vM;
`+n.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=mix(vColor.rgb,uWing,smoothstep(.3,.9,vM));").replace("#include <specularmap_fragment>","float specularStrength=1.-smoothstep(.1,.6,vM);")},i.customProgramCacheKey=()=>"bean",i}var Ta=class{constructor(t,e){this.uM={value:0};let n={uCurl:t.uCurl,uM:this.uM},s=o0("#fff"),r=xu(new Ai({vertexColors:!0,map:s.map,bumpMap:s.bumpMap,bumpScale:.8,specular:"#4d5340",shininess:16}),n,e),o=xu(new On({depthPacking:Ui}),n,e);this.half=[1,-1].map(a=>{let l=new ue(v5(a),r);return l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.customDepthMaterial=o,l})}};var Ll=["#fff3dc","#e2231a","#f6891f","#ffe01b","#6b1016"],ve=Pe.wingRings[0].length/2;function M5(i){let t=new Float32Array(ve*2),e=.8-.03*i,n=1.12-.04*i,s=.07,r=220;for(let o=0;o<ve;o++){let a,l;if(o<=r){let c=o/r*Math.PI;a=Math.max(s,Math.sin(c)*e),l=Math.cos(c)*n}else{let c=(o-r)/(ve-r);a=s+.03*Math.sin(c*Math.PI),l=te(-n,n,c)}t[o*2]=a,t[o*2+1]=l}return t}var Tl=class{constructor(t,e,n){this.k=t,this.side=n,this.A=M5(t),this.B=Float32Array.from(Pe.wingRings[4-t]),this.P=new Float32Array(ve*2);let s=this.geo=new He,r=ve*2+ve*4;s.setAttribute("position",new Fe(new Float32Array(r*3),3).setUsage(Z0)),s.setAttribute("normal",new Fe(new Float32Array(r*3),3).setUsage(Z0)),s.setAttribute("uv",new Fe(new Float32Array(r*2),2).setUsage(Z0)),this.idx=new Uint16Array((ve-2)*6+ve*6),s.setIndex(new Fe(this.idx,1).setUsage(Z0)),this.mat=[ts(o0(Ll[t]),e),ts(hr(Ll[t],.34),e)],this.mesh=new ue(s,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.customDepthMaterial=ts(new On({depthPacking:Ui}),e),this.tmp=[];for(let o=0;o<ve;o++)this.tmp.push(new it)}update(t){let e=this.k,n=Be(Ee(t*1.35-(4-e)*.0875)),s=this.P,r=this.A,o=this.B,a=.028,l=te(-.1,0,n)-(4-e)*.034,c=Math.sin(n*Math.PI);for(let M=0;M<ve;M++){let E=te(r[M*2],o[M*2],n),w=te(r[M*2+1],o[M*2+1],n);E+=this.side*wl(w)*(1-n),E+=c*.12*Math.sin(M/ve*Math.PI*6),s[M*2]=E,s[M*2+1]=w,this.tmp[M].set(E,w)}let h=this.geo.attributes.position.array,u=this.geo.attributes.normal.array,d=this.geo.attributes.uv.array;for(let M=0;M<ve;M++){let E=s[M*2],w=s[M*2+1],T=M*3,y=(ve+M)*3;h[T]=E,h[T+1]=w,h[T+2]=l+a,u[T]=0,u[T+1]=0,u[T+2]=1,d[M*2]=E*.4,d[M*2+1]=w*.4,h[y]=E,h[y+1]=w,h[y+2]=l,u[y]=0,u[y+1]=0,u[y+2]=-1,d[(ve+M)*2]=E*.4,d[(ve+M)*2+1]=w*.4;let p=(M+1)%ve,b=s[p*2],C=s[p*2+1],A=-(C-w),I=b-E,z=Math.hypot(A,I)||1;A/=z,I/=z;let N=ve*2+M*4;[[E,w,l+a],[b,C,l+a],[b,C,l],[E,w,l]].forEach((F,G)=>{let X=(N+G)*3;h[X]=F[0],h[X+1]=F[1],h[X+2]=F[2],u[X]=A,u[X+1]=I,u[X+2]=0})}let f=qn.triangulateShape(this.tmp,[]),m=this.idx,x=0,_=qn.area(this.tmp)>0;for(let[M,E,w]of f){if(x>=(ve-2)*6)break;m[x++]=M,m[x++]=E,m[x++]=w,m[x++]=ve+M,m[x++]=ve+w,m[x++]=ve+E}let g=x;for(let M=0;M<ve;M++){let E=ve*2+M*4;m[x++]=E,m[x++]=E+1,m[x++]=E+2,m[x++]=E,m[x++]=E+2,m[x++]=E+3}this.geo.clearGroups(),this.geo.addGroup(0,g,0),this.geo.addGroup(g,x-g,1);for(let M of["position","normal","uv"])this.geo.attributes[M].needsUpdate=!0;this.geo.index.needsUpdate=!0}};function ts(i,t,e=!1){return i.side=qe,i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=`uniform float uCurl;uniform float uReveal;
`+(e?`attribute vec4 aCell;
`:"")+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        ${e?`float r_=clamp(uReveal*1.7-aCell.w*1.0,0.,1.);r_=1.-pow(1.-r_,3.);float o_=r_*(1.+.35*(1.-r_)*sin(r_*6.));
        transformed.xy=mix(aCell.xy,transformed.xy,o_);transformed.z=mix(-.07,transformed.z,smoothstep(0.,.25,r_))+.25*sin(r_*3.1416)*(1.-r_);`:""}
        transformed.z+=uCurl*(transformed.x*transformed.x*.32-abs(transformed.x)*.06)+uCurl*.05*sin(transformed.y*2.2)*abs(transformed.x);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal=normalize(objectNormal+vec3(-uCurl*position.x*.64*objectNormal.z,0.,0.));`)},i.customProgramCacheKey=()=>"wing"+e,i}function vu(i,t,e,n,s){let r=Tn(i).map((l,c)=>{let h=j0([l],e),u=i[c].o,d=0,f=0;for(let g of u)d+=g[0],f+=g[1];d/=u.length,f/=u.length;let m=h.attributes.position.count,x=new Float32Array(m*4),_=Ee(Math.hypot(d,f)/1.75);for(let g=0;g<m;g++)x[g*4]=d,x[g*4+1]=f,x[g*4+3]=_*.7;return h.setAttribute("aCell",new Fe(x,4)),h.translate(0,0,t),h}),o=Ra(r),a=new ue(o,[ts(o0(n),s,!0),ts(hr(n),s,!0)]);return a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.customDepthMaterial=ts(new On({depthPacking:Ui}),s,!0),a}function Ra(i){let t=Object.keys(i[0].attributes),e=[[],[]];for(let o of i)for(let a of o.groups)e[a.materialIndex].push([o,a.start,a.count]);let n=new He,s=e.map(o=>o.reduce((a,l)=>a+l[2],0)),r=s[0]+s[1];for(let o of t){let a=i[0].attributes[o].itemSize,l=new Float32Array(r*a),c=0;for(let h of e)for(let[u,d,f]of h)l.set(u.attributes[o].array.subarray(d*a,(d+f)*a),c),c+=f*a;n.setAttribute(o,new Fe(l,a))}return n.addGroup(0,s[0],0),n.addGroup(s[0],s[1],1),n}var Aa=class{constructor(){this.group=new se,this.inner=new se,this.group.add(this.inner),this.uni={uCurl:{value:0},uReveal:{value:0}},this.u=-1,this.halves=[],this.bean=new Ta(this.uni,Ll[4]);let t=vu(Pe.wingRed,.03,.03,"#e5201b",this.uni),e=vu(Pe.wingYellow,.055,.03,"#ffe81a",this.uni);for(let r of[1,-1]){let o=new se,a=[];o.scale.x=r;for(let h=0;h<4;h++){let u=new Tl(h,this.uni,r);a.push(u),o.add(u.mesh)}o.add(this.bean.half[r>0?0:1]);let l=r>0?t:t.clone(),c=r>0?e:e.clone();o.add(l,c),this.inner.add(o),this.halves.push({h:o,sheets:a,cells:[l,c]})}let n=this.body=new se,s=(r,o,a,l=.04)=>{let c=new ue(Ra(Tn(r).map(h=>j0([h],l))),[o0(o),hr(o)]);return c.position.z=a,c.castShadow=c.receiveShadow=!0,n.add(c),c};s(Pe.bodySkin,"#e9c48c",.06),s(Pe.bodyRed,"#e5201b",.1,.05),s(Pe.bodyPurple,"#6b1016",.15,.05),s(Pe.bodyYellow,"#ffe81a",.19),this.inner.add(n),this.set(0)}set(t){if(t=Ee(t),Math.abs(t-this.u)<1e-4)return;this.u=t;let e=Wt(t,.06,.74);this.bean.uM.value=Ee(e*1.35);for(let{sheets:r}of this.halves)for(let o of r)o.mesh.visible=e>.02,e>.02&&o.update(e);let n=this.uni.uReveal.value=Wt(t,.34,.92);for(let{cells:r}of this.halves)r.forEach(o=>o.visible=n>.001);let s=Wt(t,.4,.76);this.body.visible=s>0,this.body.scale.set(Ln(s),Math.max(.001,Ln(s,1.1)),1)}pose(t,e){this.halves[0].h.rotation.y=-t,this.halves[1].h.rotation.y=t,this.uni.uCurl.value=e}flap(t,e=1,n=.25){let s=Math.sin(t),r=n+e*(.5+.5*s);this.pose(r,.35*Math.cos(t)*e+.12)}};var S5=[[-2.2,2.62,"#fff0d2",7],[-3.7,2.66,"#ffdf97",9],[-5.3,2.62,"#fbc54a",8],[-7,2.52,"#f59a2b",11],[-8.9,2.34,"#e8642a",9],[-11,2.06,"#c4321d",12],[-15,3.6,"#1c5a44",7],[-19,3.5,"#2a7850",8],[-23.5,3.5,"#5f9a4f",9],[-28,3.5,"#a9bf55",8],[-32.5,3.6,"#f4c83a",10]];function b5(i,t,e,n=.055){let s=[],r=t*18;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=i*(1+n*Math.pow(Math.abs(Math.sin(a*t/2+e)),.7)*1.6-n+.03*Math.sin(a*3+e*2));s.push(new it(Math.cos(a)*l,Math.sin(a)*l))}return new ln(s)}function Al(){let i=(t,e,n,s,r,o)=>{let a=new xe;a.absarc(e,n,t,0,Math.PI*2);let l=j0([a],r,.4,t>.9?10:t>.4?8:4);l.translate(0,0,s);let c=l.attributes.position.count,h=new Float32Array(c*3),u=new It(o);for(let d=0;d<c;d++)h.set([u.r,u.g,u.b],d*3);return l.setAttribute("color",new Fe(h,3)),l};return Ra([i(1,0,0,0,.16,"#7d0f1c"),i(.84,-.07,.08,.16,.12,"#c91c26"),i(.5,-.2,.24,.28,.1,"#ec4a3a"),i(.13,-.36,.44,.38,.05,"#fff1dc")])}var Ca=class{constructor(t,e){this.group=new se,this.layers=[];let n=fn(21);S5.forEach(([o,a,l,c],h)=>{let u=new xe([[-26,-20],[26,-20],[26,20],[-26,20]].map(f=>new it(...f)));u.holes.push(b5(a,c,h*1.3,h<6?.055:.09));let d=we([u],l,.1,{uv:.28,edge:.42});h&&h<6&&d.material.forEach(f=>{f.emissive=f.color.clone(),f.emissiveIntensity=.1+h*.05}),d.position.z=o,d.userData.spin=(h%2?1:-1)*(.12+h*.025),this.group.add(d),this.layers.push(d)}),this.char=["\u52C1","\u9999"].map((o,a)=>{let l=Pe.text[o],c=we(Tn(l.p,1,-l.w/2,-.38),"#c8171d",.09,{uv:.6,edge:.1});return this.group.add(c),c}),this.leaves=[];let s=150;for(let o=0;o<s;o++){let a=-10.5-n()*25,l=n()*Math.PI*2,c=2.9+n()*2.6;this.leaves.push({z:a,a:l,rad:c,s:1.5+n()*1.9,in:l+Math.PI+(n()-.5)*1.5,tx:(n()-.5)*1.1,ty:(n()-.5)*.9,p:n()*6.28})}this.leaf=Bi(wa(),t,s);let r=["#0f4636","#1b5f43","#2c7a4c","#4d8f4b","#7ba351","#14503f"].map(o=>new It(o));this.leaves.forEach((o,a)=>this.leaf.setColorAt(a,r[Math.floor(n()*r.length)])),this.group.add(this.leaf),this.ch=[];for(let o=0;o<26;o++){let a=-11-n()*23,l=n()*Math.PI*2,c=2.75+n()*1.1,h=3+Math.floor(n()*4);for(let u=0;u<h;u++)this.ch.push({z:a+u*.12,x:Math.cos(l)*c+(n()-.5)*.9,y:Math.sin(l)*c+(n()-.5)*.9,s:.2+n()*.13,p:n()*6.28})}this.cherry=Bi(Al(),e,this.ch.length),this.group.add(this.cherry),this.o=new Oe}update(t,e,n,s){if(this.group.visible=t<2.12,!this.group.visible)return;let r=Wt(t,.6,2);this.layers.forEach((h,u)=>{h.rotation.z=h.userData.spin*(r*3.2+t*.5)+Math.sin(e*.12+u)*.025,h.visible=h.position.z<n.position.z+.5});let o=Be(Wt(t,.16,.62)),a=Be(Wt(t,.6,.95));this.char.forEach((h,u)=>{let d=u?1:-1;h.visible=t<1;let f=s?1.55:2.95;h.scale.set(f,f,1),s?h.position.set(0,-d*(3+o*1.1+Be(Wt(t,.34,.64))*5.2),-1.95+o*.8):h.position.set(d*(4.4+o*.95+a*5),.42,-1.95+o*.5),h.rotation.z=d*-.06*o,h.rotation.y=s?0:-d*.35*o});let l=t>.5,c=this.o;this.leaf.visible=this.cherry.visible=l,l&&(this.leaves.forEach((h,u)=>{let d=Ln(Wt(n.position.z-h.z,17,10.5),1.1)*(n.position.z-h.z<-1?0:1);c.position.set(Math.cos(h.a)*h.rad*1.18,Math.sin(h.a)*h.rad*1.1,h.z),c.rotation.set(h.tx+Math.sin(e*.9+h.p)*.06,h.ty,h.in-Math.PI/2+Math.sin(e*.7+h.p)*.05),c.scale.setScalar(Math.max(1e-4,h.s*d)),c.updateMatrix(),this.leaf.setMatrixAt(u,c.matrix)}),this.leaf.instanceMatrix.needsUpdate=!0,this.ch.forEach((h,u)=>{let d=Ln(Wt(n.position.z-h.z,14,9),2);c.position.set(h.x,h.y+Math.sin(e+h.p)*.03,h.z),c.rotation.set(0,Math.sin(e*.8+h.p)*.2,0),c.scale.setScalar(Math.max(1e-4,h.s*d)),c.updateMatrix(),this.cherry.setMatrixAt(u,c.matrix)}),this.cherry.instanceMatrix.needsUpdate=!0)}};var Ia={ethiopia:{w:911,h:767,shape:[{o:[[-.6099,.0082],[-.6066,.0028],[-.5952,.0013],[-.0484,.0022],[-.0433,.0051],[-.0404,.0105],[-.0316,.051],[-.0313,.1229],[-.024,.1563],[-.018,.1669],[.0017,.1867],[.0154,.2042],[.0232,.2098],[.0323,.2121],[.0416,.2114],[.0525,.2067],[.0817,.1889],[.1246,.154],[.1692,.1293],[.1979,.1168],[.2755,.09],[.3177,.0785],[.44,.0525],[.4818,.0464],[.5528,.042],[.5674,.0444],[.5801,.0513],[.5952,.0705],[.6082,.1017],[.6106,.1163],[.6103,.1526],[.6078,.162],[.6018,.1725],[.5876,.1856],[.5699,.1933],[.4898,.2203],[.4545,.236],[.4424,.2444],[.3766,.3133],[.297,.3848],[.2616,.4325],[.2285,.4629],[.1947,.5141],[.1659,.5424],[.1348,.5921],[.1295,.6078],[.1318,.6194],[.1447,.6401],[.1541,.6832],[.1667,.7118],[.1666,.7216],[.159,.7598],[.172,.8064],[.1727,.8478],[.1704,.8652],[.1622,.8878],[.1483,.9108],[.1346,.926],[.0969,.9608],[.0689,.9814],[.0325,1.0005],[5e-4,1.0114],[-.0308,1.0177],[-.0641,1.0172],[-.1023,1.0086],[-.1218,.9992],[-.1401,.9865],[-.1666,.9587],[-.2117,.8887],[-.2288,.8488],[-.2349,.8122],[-.2336,.7896],[-.2247,.7753],[-.2074,.7613],[-.1947,.754],[-.1742,.747],[-.1665,.7411],[-.1613,.7331],[-.1595,.7262],[-.1621,.7123],[-.2041,.6628],[-.2451,.6301],[-.2824,.5915],[-.2938,.5755],[-.315,.5373],[-.3751,.4631],[-.403,.4173],[-.4149,.3935],[-.4614,.2745],[-.5205,.1398],[-.533,.1216],[-.5627,.0939],[-.572,.0826],[-.588,.0501],[-.6054,.0208]],h:[]}]},sidama:{w:363,h:412,shape:[{o:[[.0925,1.011],[.0568,1.0176],[.0207,1.0133],[-.0037,1.0017],[-.0393,.9722],[-.0578,.9462],[-.0702,.9124],[-.0856,.8216],[-.0805,.7572],[-.0925,.7284],[-.1121,.7077],[-.1308,.6943],[-.2809,.6229],[-.2965,.6064],[-.3323,.5537],[-.3861,.5201],[-.4105,.4978],[-.4394,.4612],[-.4539,.4332],[-.4597,.4015],[-.4584,.3488],[-.4514,.3274],[-.4326,.2965],[-.354,.2326],[-.3379,.2247],[-.291,.2135],[-.2766,.203],[-.2665,.1882],[-.2499,.1079],[-.2534,.0565],[-.2663,.0155],[-.2649,.0093],[-.257,.0041],[.152,.0046],[.158,.0082],[.1618,.0179],[.1582,.0484],[.1601,.0661],[.1778,.0915],[.2024,.1019],[.2677,.1085],[.3249,.1348],[.3434,.1477],[.3761,.1855],[.4275,.2127],[.4472,.2424],[.4546,.2828],[.4536,.3048],[.4448,.3301],[.4233,.3649],[.409,.4069],[.4004,.4151],[.3851,.4175],[.3458,.3976],[.3244,.394],[.3075,.3975],[.2926,.4072],[.2773,.4342],[.2673,.503],[.2546,.5366],[.2262,.5783],[.1733,.6328],[.1578,.6555],[.1536,.6726],[.1558,.6902],[.1729,.7414],[.1937,.7862],[.2009,.8172],[.201,.8354],[.1922,.8705],[.1883,.9078],[.1782,.9376],[.1598,.9637],[.1207,.997]],h:[]}]},kenya:{w:607,h:845,shape:[{o:[[-.1564,1.007],[-.1943,.9785],[-.2122,.9578],[-.2299,.9249],[-.2369,.8899],[-.2367,.8714],[-.2287,.8368],[-.227,.8115],[-.2168,.7731],[-.211,.7613],[-.1842,.725],[-.1801,.7126],[-.1807,.7016],[-.1842,.6936],[-.19,.6866],[-.2339,.6499],[-.2488,.6328],[-.258,.6153],[-.2732,.5766],[-.2779,.5597],[-.2777,.5509],[-.275,.5426],[-.2459,.4954],[-.2386,.4748],[-.2328,.444],[-.2324,.3803],[-.2306,.3598],[-.2321,.3465],[-.2368,.3318],[-.2533,.2984],[-.2665,.266],[-.2773,.235],[-.3075,.1836],[-.3173,.1616],[-.3256,.1508],[-.3572,.1196],[-.3698,.1011],[-.3743,.0888],[-.3756,.0775],[-.3755,.0445],[-.3722,.0317],[-.3651,.0229],[-.3352,.0039],[-.3221,.0013],[-.1706,.0013],[-.1287,.008],[-.1019,.0079],[-.0894,.0121],[-.0732,.0243],[-.0612,.0297],[-.0395,.0343],[-.0078,.0376],[.0078,.0354],[.0272,.0252],[.0569,.0169],[.0771,.0085],[.1146,.0017],[.3558,.0012],[.3705,.0031],[.3736,.0072],[.3745,.0724],[.3728,.0859],[.3654,.0961],[.3384,.116],[.3309,.1292],[.3308,.1379],[.3361,.1569],[.3366,.1802],[.3289,.2221],[.3271,.2544],[.3092,.2849],[.2914,.3297],[.2664,.369],[.2488,.3901],[.242,.4039],[.218,.5029],[.202,.6099],[.1952,.6331],[.1905,.6595],[.1707,.6808],[.1352,.7346],[.1165,.7544],[.0921,.7696],[.0524,.7824],[.0454,.7878],[.0386,.7967],[.0333,.8131],[.0403,.8643],[.0392,.8823],[.0293,.9114],[.0237,.9375],[.0146,.9527],[-.0016,.9718],[-.0196,.9849],[-.0569,1.0033],[-.0716,1.008],[-.1201,1.0162],[-.1357,1.0142]],h:[]}]},colombia:{w:555,h:726,shape:[{o:[[-.2014,1.0152],[-.2092,1.0089],[-.2165,.9984],[-.2448,.9413],[-.2846,.8952],[-.3076,.8524],[-.3346,.8112],[-.3379,.796],[-.3368,.7537],[-.3509,.7266],[-.3557,.6982],[-.3727,.6695],[-.375,.6541],[-.3727,.6414],[-.3599,.6136],[-.3564,.5544],[-.3475,.5252],[-.3465,.4935],[-.3384,.475],[-.323,.4618],[-.2989,.4536],[-.2804,.4522],[-.2275,.4562],[-.2104,.4522],[-.2009,.4438],[-.1949,.43],[-.1985,.3939],[-.2056,.3776],[-.2198,.3669],[-.2873,.3569],[-.3097,.3511],[-.3234,.3444],[-.3428,.3278],[-.3622,.2946],[-.3795,.2494],[-.3969,.1739],[-.3976,.1302],[-.4013,.1014],[-.4014,.0602],[-.399,.0447],[-.3893,.0184],[-.3836,.0103],[-.3776,.006],[-.3681,.0026],[-.3548,.0014],[.2981,.0014],[.3184,.004],[.3238,.011],[.3257,.0266],[.3255,.0567],[.3209,.0824],[.3197,.1067],[.308,.179],[.2888,.2509],[.2535,.33],[.2303,.37],[.216,.3888],[.2024,.4019],[.1607,.4265],[.1543,.4373],[.1533,.4473],[.1561,.4569],[.1622,.4652],[.1973,.4926],[.2273,.5261],[.2406,.5333],[.2528,.5335],[.2643,.5286],[.3073,.4848],[.3224,.4752],[.3324,.4734],[.3449,.4753],[.3554,.4818],[.3608,.4902],[.3634,.5078],[.3583,.5247],[.3392,.5471],[.2808,.6048],[.2744,.6159],[.2731,.6258],[.2758,.6354],[.2834,.6459],[.3246,.679],[.3476,.7047],[.3762,.748],[.392,.7855],[.3996,.8209],[.3997,.8784],[.3914,.9163],[.3737,.9585],[.3424,1.0086],[.3326,1.0158],[.3201,1.0187],[-.1917,1.0183]],h:[]}]},costarica:{w:1130,h:1092,shape:[{o:[[.1486,.9984],[.1318,1.0064],[.1133,1.0104],[.0861,1.0109],[.0615,1.0084],[.0499,1.0055],[.039,1.0008],[.003,.9773],[-.0042,.9698],[-.0143,.952],[-.0283,.934],[-.0439,.9002],[-.0517,.8937],[-.0781,.8821],[-.0919,.8713],[-.1003,.8602],[-.1118,.8338],[-.1237,.8186],[-.1258,.8121],[-.1255,.8035],[-.123,.7973],[-.1107,.7804],[-.1096,.7721],[-.1114,.7638],[-.1177,.7481],[-.1547,.6718],[-.1738,.6431],[-.1827,.6229],[-.1889,.6146],[-.1984,.607],[-.2077,.6029],[-.2302,.5996],[-.2931,.5834],[-.3151,.5791],[-.334,.5716],[-.4215,.5085],[-.4565,.478],[-.4976,.449],[-.515,.4384],[-.5197,.4337],[-.5231,.4261],[-.5246,.4176],[-.5247,.3187],[-.523,.2883],[-.5278,.2647],[-.5284,.014],[-.5276,.0056],[-.5253,.0024],[-.5193,.001],[-.4958,.0011],[-.4915,.0022],[-.4892,.0051],[-.4869,.0636],[-.4803,.1451],[-.4695,.1901],[-.4649,.1991],[-.4585,.2048],[-.4384,.2138],[-.4282,.22],[-.4209,.2276],[-.4106,.2434],[-.404,.2485],[-.3942,.2515],[-.3299,.2637],[-.3202,.2619],[-.3135,.2568],[-.3094,.2495],[-.3049,.233],[-.2934,.1425],[-.2861,.1052],[-.2823,.0647],[-.2813,.0303],[-.2779,.0064],[-.2759,.0028],[-.2734,.0016],[.2018,.0015],[.2075,.0043],[.211,.0097],[.2129,.0309],[.2167,.0476],[.2165,.0583],[.211,.0871],[.2114,.1068],[.2137,.1131],[.2181,.1183],[.2239,.1215],[.2304,.1224],[.2414,.1192],[.2812,.0914],[.2956,.0865],[.3056,.0854],[.3304,.0864],[.3628,.0917],[.3912,.0879],[.3991,.0849],[.405,.0789],[.4076,.0727],[.4082,.0475],[.4064,.0391],[.3964,.0249],[.3947,.0187],[.3975,.0113],[.4043,.0067],[.4188,.0019],[.4275,.001],[.5222,.0015],[.5257,.0035],[.5274,.0127],[.5274,.1135],[.5266,.1223],[.523,.1298],[.518,.1344],[.5091,.1393],[.4588,.1595],[.4207,.1692],[.3911,.1729],[.3704,.1805],[.3615,.1855],[.3441,.2009],[.3307,.2173],[.3101,.2619],[.2927,.2895],[.2903,.3142],[.2856,.3305],[.2752,.383],[.2746,.4285],[.2716,.4585],[.2641,.4846],[.254,.5116],[.2336,.5453],[.2246,.5873],[.2253,.5961],[.2306,.6177],[.2384,.6621],[.2391,.6947],[.2406,.7033],[.2439,.7092],[.249,.7137],[.2822,.7301],[.2874,.7386],[.2874,.7469],[.2817,.7573],[.2453,.7943],[.2334,.8114],[.231,.8214],[.2299,.8503],[.2108,.9211],[.196,.9553],[.1846,.9704],[.1635,.9857]],h:[]}]},machine:{w:760,h:736},machine2:{w:759,h:787}};var w5=[138,513],ze=17,me=-56,L5=[{k:"ethiopia",name:"ETHIOPIA",panels:["#2f9d92","#f2b92c","#e0697a"],ramp:["#7a2a26","#b8403a","#dd6a6c","#f0957a","#f8bd8c","#fbdca8","#fff3d6"],letter:"#b3201f",who:[["ethiopia",4.5,.35,-3.55,.4],["sidama",3.5,3.55,-3.2,-1.1]]},{k:"kenya",name:"KENYA",panels:["#b3201f","#ee5d38","#1a1512"],ramp:["#5d0f1b","#8d1a22","#c9341f","#ee6a2c","#f79b3a","#fbc65a","#ffe9a6"],letter:"#fff3dc",who:[["kenya",5,.9,-3.6,.4]]},{k:"colombia",name:"COLOMBIA",panels:["#f39a2b","#fff0d6","#e5463a"],ramp:["#17357e","#2450a8","#3b77c9","#f1c22e","#f6d65a","#fbe79a","#fff6d6"],letter:"#1d3f94",who:[["colombia",4.35,1.1,-3.5,.4]]},{k:"costarica",name:"COSTA RICA",panels:["#f2a02f","#1f8a60","#1c4fa3"],ramp:["#0e4636","#1d6a4b","#358a58","#6aab5c","#a7c86a","#e4e6a0"],letter:"#fff3dc",who:[["costarica",5,.75,-3.6,.4]]}],Pa=class{constructor(t,e,n){this.group=new se,this.sets=[];let s=fn(5);L5.forEach((l,c)=>{let h=new se;h.position.set(c*ze,0,me),this.group.add(h);let u={g:h,p:l,layers:[],who:[]};[[-9.4,60],[-3.4,60],[5,60]].forEach(([g,M],E)=>{let w=new xe([[g-5,-11],[g+M,-11],[g+M,11],[g+5,11]].map(y=>new it(...y))),T=we([w],l.panels[E],.08,{uv:.25,edge:.4});T.position.set(c*ze,0,me-5.2+(c*3+E)*.06),this.group.add(T)});let d=new se;d.position.set(1.7,.55,-4.25),Pe.geo[l.k].forEach((g,M)=>{let E=we(Tn(g,l.k==="costarica"?7.4:7),l.ramp[M],.07,{uv:.35});d.add(E),u.layers.push(E)}),h.add(d),u.map=d;let f=Pe.text[l.name],m=l.name.length>8?7.9:l.name.length<6?6.2:7.7,x=m/f.w,_=we(Tn(f.p,x,-m/2,0),l.letter,.12,{uv:.4,edge:.12});if(_.position.set(1,1.5,-2.6),l.k==="costarica"&&(_.position.y=1.7),h.add(_),u.letter=_,_.userData.y=_.position.y,l.who.forEach(([g,M,E,w,T])=>{let y=Ia[g],p=new se;p.position.set(E,w,T);let b=we(Tn(y.shape,M),"#fffaf0",.07,{edge:.1});p.add(b);let C=new ue(new Qn(M*y.w/y.h,M),new tn({map:t[g],alphaTest:.45}));if(C.position.set(0,M/2,.078),C.receiveShadow=!0,p.add(C),g==="colombia"){let[A,I]=w5,z=M/y.h,N=((A+I)/2-y.w/2)*z,F=(I-A)/2*z,G=new xe;G.absellipse(N,M-.03,F,F*.42,0,Math.PI);let X=we([G],"#17161c",.075,{edge:.05});X.position.z=.012;let k=new xe;k.absellipse(N,M-.05,F+14*z,F*.42+14*z,0,Math.PI),p.add(X,we([k],"#fffaf0",.07,{edge:.1}))}h.add(p),u.who.push(p)}),l.k==="colombia"){let g=["#d8232a","#1d3f94","#f7c81e"],M=new se;for(let E=0;E<17;E++){let w=-6.6+E*.86,T=new xe([[-.42,0],[.42,0],[0,-.92]].map(p=>new it(...p))),y=we([T],g[E%3],.035);y.position.set(w,3.62-Math.sin(E%8.5/8.5*Math.PI)*.75,1.55+.02*(E%2)),y.rotation.z=Math.cos(E%8.5/8.5*Math.PI)*-.26,M.add(y)}h.add(M),u.flags=M}this.sets.push(u)});let r=(l,c,h,u,d,f,m)=>{let x=new xe,_=-16,g=ze*3+16;x.moveTo(_,m);for(let E=_;E<=g;E+=.4)x.lineTo(E,l+c*Math.sin(E*h+u)+c*.45*Math.sin(E*h*2.3+u*2));x.lineTo(g,m);for(let E=g,w=0;E>_;E-=.8,w++)x.lineTo(E,m+(w%2?-.7:0));let M=we([x],f,.08,{uv:.25});return M.position.z=d,this.group.add(M),M};r(-2.7,.42,.42,1,me-1.7,"#2f7f52",-9),r(-2.95,.34,.5,3,me+1.1,"#1c5e44",-9.6),r(-3,.28,.62,.4,me+2.2,"#0f4334",-10.4);let o=130;this.lv=[];for(let l=0;l<o;l++){let c=s()<.5;this.lv.push({x:-8+s()*(ze*3+16),y:c?-3.15:-3.05,z:me+(c?2.35:1.3)+s()*.2,rz:(s()-.5)*2.1,rx:-.25+s()*.3,s:.9+s()*1.05,p:s()*6.28})}[[ze*3-1.75,2.7,.25],[ze*3-1.2,2.1,-.35],[ze*3-2.3,2.2,.6],[ze*3+3.6,2.3,-.3]].forEach(([l,c,h],u)=>Object.assign(this.lv[u],{x:l,y:-3.05,z:me+1.45+u*.05,s:c,rz:h,rx:-.12})),this.leaf=Bi(wa(),e,o);let a=["#1f6a4a","#2f8553","#5b9b50","#89ad55","#155240"].map(l=>new It(l));this.lv.forEach((l,c)=>this.leaf.setColorAt(c,a[c%5])),this.group.add(this.leaf),this.ch=[];for(let l=0;l<150;l++){let c=Math.floor(l/5),u=-7+fn(c+90)()*(ze*3+14);this.ch.push({x:u+(s()-.5)*1.1,y:-2.72-s()*.75,z:me+2.42+s()*.2,s:.13+s()*.09,p:s()*6})}this.cherry=Bi(Al(),n,150),this.group.add(this.cherry),this.o=new Oe}update(t,e,n){if(this.group.visible=t>.86&&t<3.2,!this.group.visible)return;let s=this.o;this.sets.forEach((r,o)=>{let a=o===0?Wt(t,1.72,2.04):Wt(t,2+o*.25-.115,2+o*.25+.035),l=1;r.g.visible=Math.abs(t-(2.06+o*.25))<.42||o===0&&t<2.4,r.layers.forEach((c,h)=>{c.position.z=h*te(.02,.2,Q0(a))+Math.sin(e*.8+h*.6)*.012*h}),r.map.rotation.set(.04,te(-.5,-.1,Be(a)),te(.12,0,a)),r.map.scale.setScalar((n?.8:1)*te(.7,1,Q0(a))),r.letter.position.y=r.letter.userData.y+(n?.5:0)-(1-Ln(Wt(a,.25,1),1))*2.6,r.letter.scale.setScalar(n?.74:1),r.letter.rotation.x=(1-Wt(a,.25,.9))*-.9,r.letter.position.x=n?.2:.95,r.who.forEach((c,h)=>{let u=Wt(a,.3+h*.12,.95+h*.05);c.rotation.x=(1-Ln(u,1.25))*-1.45,c.rotation.y=Math.sin(e*.5+o+h)*.03,c.scale.setScalar(n?.8:1),c.position.x=r.p.who[h][2]*(n?.55:1)}),r.flags&&r.flags.children.forEach((c,h)=>c.rotation.x=Math.sin(e*1.4+h*.5)*.16)}),this.lv.forEach((r,o)=>{s.position.set(r.x,r.y,r.z),s.rotation.set(r.rx,0,r.rz+Math.sin(e*.8+r.p)*.05),s.scale.setScalar(r.s),s.updateMatrix(),this.leaf.setMatrixAt(o,s.matrix)}),this.leaf.instanceMatrix.needsUpdate=!0,this.done||(this.ch.forEach((r,o)=>{s.position.set(r.x,r.y,r.z),s.rotation.set(0,0,r.p),s.scale.setScalar(r.s),s.updateMatrix(),this.cherry.setMatrixAt(o,s.matrix)}),this.cherry.instanceMatrix.needsUpdate=!0,this.done=1)}};var ur={w:1573,h:1215,d:"M430 998L426 999L421 1003L409 1025L403 1087L395 1114L388 1123L378 1128L343 1127L333 1130L330 1136L330 1143L334 1152L341 1158L357 1163L376 1164L403 1161L410 1158L414 1153L421 1123L426 1064L430 1047L432 1005ZM544 997L539 998L536 1006L536 1124L534 1138L529 1145L521 1148L493 1144L481 1145L476 1147L472 1154L471 1163L474 1170L479 1175L552 1183L564 1179L573 1168L574 1155L562 1094L560 1016L556 1006ZM831 955L828 954L824 957L819 971L818 994L819 1034L815 1073L810 1090L802 1109L783 1136L755 1157L729 1167L703 1173L670 1173L623 1157L617 1157L617 1161L621 1167L644 1188L663 1200L682 1207L707 1210L731 1208L759 1200L778 1192L801 1174L812 1161L832 1125L840 1091L844 1066L844 1013L838 979ZM702 874L693 876L688 881L685 890L683 907L678 1040L683 1066L686 1070L693 1072L703 1069L709 1056L710 1016L713 993L713 886L710 877ZM812 829L809 831L809 838L820 909L823 916L828 918L833 914L835 906L833 861L831 852L822 836L817 830ZM558 794L556 794L556 796L561 813L566 845L566 861L561 885L556 895L542 915L515 938L512 942L511 949L514 956L518 959L525 962L532 962L539 960L559 946L574 926L583 898L585 865L582 840L572 808L566 800ZM1132 785L1127 787L1121 791L1118 796L1118 801L1123 829L1129 888L1136 922L1147 1019L1152 1041L1159 1084L1162 1113L1159 1123L1148 1134L1136 1140L1114 1144L1109 1148L1107 1153L1110 1163L1119 1173L1130 1176L1144 1177L1166 1174L1183 1166L1193 1157L1196 1145L1192 1118L1188 1102L1179 1056L1176 1019L1168 966L1168 943L1162 896L1159 859L1150 802L1148 795L1144 789L1139 786ZM716 764L696 764L665 767L639 781L630 788L615 805L607 822L601 842L596 872L594 927L587 978L586 1030L583 1051L589 1088L596 1105L604 1118L622 1136L631 1142L659 1153L679 1158L695 1157L720 1151L742 1141L753 1134L765 1121L780 1101L790 1079L794 1059L798 992L798 903L795 878L782 814L778 805L767 790L756 779L738 769ZM693 842L707 845L720 856L728 871L730 890L729 963L731 1008L730 1056L727 1068L720 1077L707 1085L696 1088L678 1085L667 1078L662 1068L659 1045L659 947L665 873L670 859L676 850L683 844ZM1084 759L1066 755L1047 758L1024 766L1015 772L1004 785L999 795L996 812L997 841L995 846L991 848L983 845L975 832L958 785L952 776L945 770L932 767L904 772L880 773L870 777L864 785L861 798L861 840L864 861L864 895L868 954L871 1075L877 1123L882 1133L891 1139L909 1140L925 1135L935 1128L939 1117L940 1100L936 1035L930 990L926 911L928 906L934 906L941 912L951 932L955 947L957 980L955 1041L956 1128L952 1140L937 1153L925 1157L900 1160L892 1166L891 1172L896 1178L903 1184L913 1188L922 1191L936 1191L957 1190L982 1183L990 1173L991 1165L987 1099L980 1032L982 1028L986 1028L999 1044L1006 1049L1011 1049L1015 1044L1019 1030L1035 928L1040 906L1044 899L1047 900L1049 904L1052 941L1048 969L1029 1067L1028 1085L1030 1098L1033 1101L1035 1101L1041 1092L1047 1078L1052 1049L1057 1037L1062 1033L1064 1034L1066 1038L1068 1060L1072 1080L1073 1102L1076 1112L1079 1119L1086 1123L1096 1126L1119 1124L1131 1118L1140 1104L1142 1093L1141 1044L1131 1000L1108 840L1106 804L1099 773L1094 766ZM295 755L289 757L283 769L279 811L279 911L277 934L278 1029L277 1069L274 1088L269 1100L258 1107L243 1109L216 1103L207 1106L205 1113L205 1118L209 1125L222 1138L231 1142L259 1148L280 1148L290 1146L299 1141L303 1133L306 975L309 950L312 883L313 789L311 775L308 767L301 758ZM379 744L368 752L363 766L353 862L348 888L329 1010L323 1039L321 1082L322 1093L329 1102L344 1107L368 1106L375 1103L380 1097L387 1082L390 1051L406 968L413 957L419 954L425 954L433 957L441 963L448 974L450 983L452 1000L448 1061L450 1094L454 1107L461 1117L469 1123L485 1127L502 1126L510 1121L513 1114L519 1025L513 997L505 976L489 949L487 941L489 934L495 927L513 916L527 903L542 881L547 861L548 849L542 804L531 786L518 772L512 767L493 760L416 748L398 743ZM466 826L477 841L479 848L478 852L472 853L457 848L450 848L444 854L440 868L436 875L428 878L422 875L419 867L419 854L422 841L429 830L436 823L447 820L456 821ZM1342 743L1336 747L1333 752L1333 762L1345 783L1404 927L1415 951L1421 970L1449 1034L1455 1058L1453 1070L1443 1081L1432 1086L1410 1091L1404 1094L1402 1101L1403 1112L1410 1120L1424 1124L1438 1123L1470 1114L1490 1106L1499 1098L1502 1088L1498 1071L1443 944L1415 868L1389 806L1359 751L1350 743ZM1280 728L1235 731L1223 735L1207 747L1199 768L1197 787L1198 820L1197 871L1200 910L1200 1042L1202 1082L1206 1094L1215 1103L1228 1106L1244 1103L1257 1092L1261 1085L1263 1074L1263 1016L1267 1006L1276 998L1307 992L1324 993L1331 996L1338 1002L1343 1010L1344 1017L1341 1020L1322 1014L1305 1012L1296 1015L1290 1021L1285 1032L1283 1043L1281 1093L1278 1104L1272 1110L1261 1118L1249 1123L1230 1127L1225 1133L1226 1140L1235 1152L1243 1158L1252 1160L1272 1160L1283 1157L1297 1148L1309 1135L1313 1126L1316 1104L1314 1083L1316 1065L1325 1047L1339 1029L1344 1028L1349 1032L1356 1041L1369 1067L1373 1071L1380 1074L1403 1074L1418 1070L1428 1062L1433 1050L1431 1039L1403 981L1397 963L1384 933L1338 813L1328 782L1314 747L1309 740L1302 733ZM1263 834L1268 834L1274 838L1282 855L1284 866L1282 894L1284 899L1295 905L1297 909L1296 915L1288 919L1270 919L1264 916L1261 909L1258 894L1258 860L1260 839ZM242 715L196 707L181 707L167 712L159 718L145 738L118 820L112 842L49 1026L47 1035L48 1043L53 1050L63 1055L85 1058L97 1054L102 1049L111 1034L117 1015L125 995L134 984L141 979L155 979L167 982L181 992L184 996L184 1001L178 1005L153 1006L140 1012L134 1021L122 1056L117 1066L112 1071L96 1075L69 1073L59 1076L56 1082L56 1093L60 1099L68 1105L98 1114L119 1115L128 1112L137 1105L144 1096L164 1051L169 1045L175 1042L180 1043L182 1045L186 1062L190 1070L196 1077L205 1082L225 1086L238 1085L250 1080L258 1072L260 1059L256 1029L260 948L262 841L267 787L267 750L265 739L259 729L250 720ZM192 821L196 824L199 830L200 845L194 859L185 875L178 896L175 899L172 900L168 898L165 893L166 880L185 826L188 822ZM590 683L592 688L631 701L638 701L654 698L663 699L697 719L733 725L738 730L745 744L755 748L762 746L766 743L771 728L775 724L793 720L817 711L842 698L851 696L859 697L874 707L881 708L898 697L927 694L931 691L933 687L933 685L929 682L913 680L892 682L711 681L605 677L594 679ZM792 588L793 593L800 605L799 622L802 646L805 654L810 656L818 647L825 645L831 648L845 659L852 661L868 656L886 662L901 662L908 660L921 648L927 646L934 648L940 658L944 661L949 660L962 652L984 647L990 648L995 658L1001 661L1021 660L1039 663L1064 659L1072 654L1079 645L1082 637L1081 630L1077 620L1070 613L1047 610L1039 606L1038 602L1039 597L1043 594L1049 593L1071 596L1092 594L1100 598L1103 604L1099 620L1102 637L1102 652L1104 658L1111 661L1117 660L1120 656L1120 616L1122 602L1126 597L1132 594L1141 595L1146 600L1144 616L1146 633L1140 652L1142 659L1150 663L1190 662L1199 660L1217 652L1236 662L1262 661L1271 657L1285 643L1289 637L1290 629L1287 609L1277 591L1268 585L1243 577L1217 580L1192 577L1120 579L1057 577L1042 579L1032 585L1027 590L1024 601L1025 610L1034 621L1060 628L1063 631L1064 634L1061 638L1055 642L1041 646L1033 645L1024 634L1010 631L1002 625L997 616L987 586L984 581L979 579L974 579L969 584L958 601L949 623L945 629L940 631L938 631L935 627L929 603L924 593L916 583L907 579L898 578L887 579L865 594L860 596L854 594L843 582L825 578L802 578L795 582ZM840 624L848 621L854 623L858 631L857 640L852 641L842 636L838 630ZM977 611L983 614L985 623L982 629L974 631L970 629L968 623L972 613ZM1254 597L1261 600L1275 613L1278 618L1279 623L1274 633L1261 643L1254 645L1248 643L1245 635L1248 602L1250 598ZM828 594L836 597L840 604L833 615L826 619L821 615L819 607L822 596ZM1163 599L1166 595L1171 593L1186 597L1202 593L1209 593L1215 597L1222 606L1224 613L1224 618L1218 625L1205 632L1192 643L1181 645L1170 645L1164 639L1167 631L1173 628L1197 622L1201 619L1203 615L1201 612L1196 610L1168 608L1163 603ZM897 593L903 595L908 601L914 614L916 623L905 642L901 645L895 646L888 644L880 639L876 633L875 625L878 613L885 600L890 595ZM730 580L724 578L716 581L709 589L698 613L691 616L687 614L683 610L676 593L670 584L664 580L658 582L657 588L669 616L683 636L680 644L664 651L664 655L668 660L674 663L684 664L703 661L710 656L711 650L704 644L703 637L717 614L730 600L733 588ZM223 583L234 599L234 608L229 622L229 627L235 641L238 657L245 661L250 661L254 658L253 643L256 639L262 636L279 633L285 627L284 623L281 619L260 618L254 615L252 609L253 598L256 594L261 593L277 597L295 596L301 599L303 606L300 620L305 647L308 652L312 652L321 646L326 646L344 658L353 661L380 663L412 662L434 654L452 662L477 661L491 656L501 643L505 641L509 643L514 656L521 659L525 657L529 649L533 645L550 639L555 639L560 642L566 656L574 660L579 657L583 646L588 642L593 645L601 657L609 660L627 657L647 661L653 658L656 650L656 642L653 639L649 639L640 644L631 644L622 639L616 629L614 610L616 599L621 594L635 594L639 590L636 582L628 578L614 579L607 584L600 605L599 623L596 627L587 623L582 617L581 589L576 582L572 582L569 586L563 615L558 620L551 622L538 620L532 616L529 609L526 589L522 583L518 580L513 581L511 583L511 603L508 609L503 612L492 614L462 609L458 606L457 603L459 598L463 595L478 592L495 596L499 593L501 589L498 583L491 578L472 578L462 580L453 586L448 591L444 601L446 610L460 622L484 628L487 631L488 634L485 639L479 643L461 647L453 644L450 635L447 633L423 641L403 646L394 646L388 642L387 636L391 630L398 627L419 621L424 616L423 613L419 611L400 610L393 608L388 603L388 597L394 594L412 596L424 592L428 589L430 585L428 581L423 579L373 578L364 581L363 587L368 600L365 616L368 633L365 641L358 645L351 643L343 638L334 626L324 619L321 614L321 599L324 595L328 593L335 595L338 598L340 603L338 615L340 619L348 619L354 613L356 604L353 595L349 589L337 581L318 577L293 579L250 578L227 580ZM587 544L590 548L601 550L650 547L669 551L785 550L822 552L845 550L894 554L911 551L915 548L915 546L913 542L908 540L888 540L862 535L829 522L809 512L794 507L780 500L761 499L750 489L743 487L737 490L716 508L669 525L644 533L628 536L598 536L590 539ZM1566 322L1563 320L1558 322L1530 341L1500 365L1446 403L1341 470L1313 483L1304 483L1300 481L1297 476L1296 461L1294 454L1288 450L1279 450L1269 454L1260 464L1256 476L1258 486L1266 495L1282 505L1291 507L1302 508L1327 504L1358 482L1365 481L1372 484L1380 493L1381 504L1374 515L1355 536L1351 545L1350 552L1352 567L1370 602L1375 607L1389 617L1412 625L1437 626L1460 617L1471 610L1476 605L1500 558L1507 527L1508 499L1513 483L1522 473L1550 454L1552 448L1548 442L1539 436L1530 436L1516 442L1506 451L1499 460L1490 480L1485 512L1479 521L1471 524L1450 520L1437 520L1422 526L1411 538L1406 551L1407 566L1413 575L1423 579L1432 579L1439 574L1440 567L1439 551L1444 543L1451 540L1458 540L1464 543L1468 547L1471 559L1468 576L1460 589L1450 597L1436 603L1413 606L1404 603L1392 594L1387 586L1383 570L1383 554L1386 541L1402 508L1421 484L1458 444L1512 398L1544 365L1566 330ZM738 281L734 281L729 287L720 305L717 314L714 345L715 396L711 417L702 427L689 434L673 436L654 435L642 440L639 446L640 455L646 464L655 471L675 475L718 471L728 466L735 456L738 447L737 431L741 399L739 346L741 288ZM486 279L479 280L475 285L473 295L475 306L496 369L507 389L523 412L526 424L522 430L515 435L502 439L476 443L455 451L448 456L444 464L445 477L451 486L459 490L481 488L510 477L537 470L562 458L566 454L568 449L565 434L529 369L512 330L496 288L492 282ZM864 269L856 271L853 281L855 312L858 327L860 364L868 413L867 430L864 437L856 440L817 439L807 440L803 443L799 451L799 462L803 470L809 473L828 475L893 474L907 470L913 461L914 444L895 382L889 346L884 294L874 276ZM11 261L11 266L17 280L77 379L92 411L100 443L101 458L98 461L94 457L90 448L78 405L58 378L38 364L29 363L20 367L17 375L19 383L45 398L55 410L57 416L53 422L35 428L18 439L12 448L6 464L4 483L7 502L17 523L29 538L45 549L61 554L80 554L94 549L106 539L118 522L130 514L134 510L133 500L120 484L122 478L127 474L136 476L142 483L149 502L162 555L170 569L178 574L185 574L189 570L192 564L193 554L180 519L168 501L167 494L170 490L181 491L217 505L265 519L274 518L285 511L291 502L294 490L293 481L289 475L278 469L269 470L264 475L257 487L253 491L246 492L235 487L208 468L155 416L118 369L82 320L51 283L27 264L17 260ZM47 444L56 443L68 448L77 458L82 468L80 478L74 483L69 479L64 465L61 462L55 461L49 464L46 473L46 482L49 493L55 502L61 506L70 507L80 503L94 491L99 491L102 494L101 505L94 518L86 526L73 533L62 533L47 524L35 512L29 498L27 479L29 464L38 450ZM1209 257L1205 256L1200 260L1187 288L1180 308L1176 336L1159 381L1130 419L1112 434L1101 440L1066 452L1023 453L997 449L972 438L935 412L930 411L930 418L948 452L965 470L989 485L1001 490L1023 495L1059 498L1100 490L1110 486L1132 472L1158 446L1175 419L1193 380L1202 350L1210 309L1211 268ZM1098 140L1092 140L1085 141L1077 148L1061 191L1055 213L1027 295L1024 308L1024 334L1026 341L1032 345L1037 345L1044 344L1054 335L1060 313L1072 282L1076 258L1089 219L1093 199L1106 158L1105 148L1102 143ZM1223 123L1219 126L1215 141L1211 204L1213 219L1216 222L1219 223L1225 220L1228 214L1237 175L1237 153L1235 142L1229 128ZM854 40L852 42L853 48L864 70L869 85L873 112L873 128L867 152L859 168L841 193L825 206L821 212L820 219L822 226L827 231L835 233L844 233L851 230L879 207L884 199L892 176L896 151L896 126L892 102L883 77L878 67L866 50L860 43ZM451 24L406 31L353 49L326 61L307 66L300 72L297 79L300 90L319 120L337 165L358 236L389 313L406 374L409 393L410 431L415 440L423 444L456 437L493 421L499 414L499 407L497 398L478 362L456 295L451 283L450 274L455 264L483 241L505 214L522 187L532 163L537 147L539 132L536 106L531 88L524 73L509 52L484 32L470 27ZM439 97L447 98L453 102L465 116L473 133L475 150L470 163L458 177L445 184L430 187L420 183L411 174L396 140L394 125L399 114L411 103L422 98ZM502 23L499 25L501 29L541 71L558 107L562 130L559 149L553 166L535 203L537 210L542 212L547 212L561 207L567 203L575 194L583 178L590 153L593 136L589 107L584 87L576 71L559 50L535 32L512 24ZM1140 29L1111 21L1086 20L1047 30L1029 42L1009 65L1004 73L974 144L958 192L936 259L923 293L921 317L922 354L928 372L944 395L972 419L999 431L1019 436L1040 436L1068 430L1085 423L1119 398L1132 378L1142 357L1175 257L1184 219L1194 175L1196 110L1193 83L1183 61L1168 44ZM1099 106L1114 114L1120 124L1124 140L1123 158L1111 192L1107 222L1094 263L1090 287L1073 344L1068 352L1055 360L1046 363L1037 362L1013 352L1009 348L1005 342L1003 323L1009 293L1043 171L1063 123L1070 114L1078 107L1086 105ZM653 6L642 16L637 32L637 125L634 150L635 173L632 192L629 272L621 367L622 386L625 397L636 410L643 413L652 414L667 412L676 409L686 404L694 395L697 385L699 325L707 254L710 245L715 238L722 234L727 234L736 236L745 243L752 252L757 262L762 290L762 339L769 386L775 402L783 412L800 420L817 422L830 420L838 412L841 398L841 347L834 289L824 261L796 225L793 213L794 206L799 200L831 173L841 157L849 140L851 129L851 89L842 63L833 43L827 36L812 24L788 14L773 11L735 11L670 4ZM757 87L763 92L775 113L774 117L769 119L751 113L740 116L736 121L733 138L729 146L722 151L716 150L709 141L708 127L710 116L717 96L725 88L735 84L747 83Z"};var yu={series:[{u:"https://proaromacafe.com.tw/product-category/no07/",l:["\u9802\u898F\u6279\u6B21","\u897F\u9054\u6469","\u6591\u838E\u738B"],c:"#c83c3b"},{u:"https://proaromacafe.com.tw/product-category/no02/",l:["\u8863\u7D22\u6BD4\u4E9E","\u8FB2\u6C11\u5609\u5E74\u83EF"],c:"#ee8198"},{u:"https://proaromacafe.com.tw/product-category/no03/",l:["\u897F\u9054\u6469","\u5927\u6469\u50B3\u5947","\u5FAE\u6279\u6B21\u7CBE\u54C1"],c:"#f4a755"},{u:"https://proaromacafe.com.tw/product-category/no04/",l:["\u914D\u65B9\u8C46\u9996\u9078","\u5C0F\u8FB2\u5C08\u5340"],c:"#e2993b"},{u:"https://proaromacafe.com.tw/product-category/no05/",l:["\u73CD\u85CF\u897F\u9054\u6469","\u67CF\u5A1C\u7CFB\u5217"],c:"#ba3842"},{u:"https://proaromacafe.com.tw/product-category/no06/",l:["\u9650\u91CF\u7D05\u9B54\u5973","\u5FAE\u6279\u6B21\u7CFB\u5217"],c:"#c94d41"},{u:"https://proaromacafe.com.tw/product-category/no01/",l:["\u6975\u7DFB\u6162\u901F\u4E7E\u71E5","\u65E5\u66EC\u7CFB\u5217"],c:"#2897ce"},{u:"https://proaromacafe.com.tw/product-category/no08/",l:["\u80AF\u4E9E","\u9802\u7D1A\u7CFB\u5217"],c:"#d65832"},{u:"https://proaromacafe.com.tw/product-category/no09/",l:["\u54E5\u502B\u6BD4\u4E9E","\u9802\u7D1A","\u982D\u7B49\u8259\u7CFB\u5217"],c:"#b8604f"},{u:"https://proaromacafe.com.tw/product-category/no10/",l:["\u8863\u7D22\u6BD4\u4E9E","\u6D77\u5CF6\u5496\u5561"],c:"#32b596"},{u:"https://proaromacafe.com.tw/product-category/no11/",l:["TOP 40","\u8863\u7D22\u6BD4\u4E9E","\u7AF6\u8CFD\u8C46"],c:"#f5d822",t:"#c4161c"},{u:"https://proaromacafe.com.tw/product-category/no12/",l:["\u897F\u9054\u6469","\u5927\u6469\u69AE\u8000"],c:"#cc1859"},{u:"https://proaromacafe.com.tw/product-category/no13/",l:["\u54E5\u65AF\u5927\u9ECE\u52A0","\u7CBE\u54C1"],c:"#ce5f54"},{u:"https://proaromacafe.com.tw/product-category/no15/",l:["\u5384\u74DC\u591A","\u7CBE\u54C1"],c:"#22508e"},{u:"https://proaromacafe.com.tw/product-category/no19/",l:["\u5C3C\u52A0\u62C9\u74DC","\u7CBE\u54C1"],c:"#2c9e9f"},{u:"https://proaromacafe.com.tw/product-category/no18/",l:["\u74DC\u5730\u99AC\u62C9","\u7CBE\u54C1"],c:"#babd78"},{u:"https://proaromacafe.com.tw/product-category/no16/",l:["\u9802\u7D1A","\u5DF4\u62FF\u99AC\u5496\u5561"],c:"#c9838b"},{u:"https://proaromacafe.com.tw/product-category/no17/",l:["\u9802\u7D1A","\u7259\u8CB7\u52A0\u85CD\u5C71","No.1"],c:"#dbbc9f",t:"#2b2a33"},{u:"https://proaromacafe.com.tw/product-category/np18/",l:["\u9802\u7D1A","\u590F\u5A01\u5937"],c:"#cd2b74"}],shop:[{id:1746,n:"\u5229\u7A46\u85DD\u4F0E \u5FAE\u53AD\u6C27\u6C34\u6D17",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,850\u20131,900 m",pr:"\u5FAE\u53AD\u6C27\u6C34\u6D17",fl:"\u767D\u82B1\u3001\u8309\u8389\u3001\u4F5B\u624B\u67D1\u3001\u871C\u6843",p:"NT$4,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e4%be%9d%e7%b4%a2%e6%af%94%e4%ba%9e-%e5%88%a9%e7%a9%86%e8%97%9d%e4%bc%8e%e5%be%ae%e5%8e%ad%e6%b0%a7%e6%b0%b4%e6%b4%97-2026%e7%a9%ba%e9%81%8b%e6%89%b9%e6%ac%a15%e5%85%ac/"},{id:1750,n:"\u897F\u9054\u6469 \u6591\u838E\u963F\u6D1B",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"2,300\u20132,450 m",pr:"\u65E5\u66EC",fl:"\u85CD\u8393\u3001\u7D2B\u8461\u8404\u3001\u6C34\u871C\u6843",p:"NT$2,550",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e4%be%9d%e7%b4%a2%e6%af%94%e4%ba%9e-%e8%a5%bf%e9%81%94%e6%91%a9-%e6%96%91%e8%8e%8e%e9%98%bf%e6%b4%9b%e6%97%a5%e6%9b%ac5%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1762,n:"\u5409\u5B89\u5E03 \u7D05\u706B\u5C71",o:"\u80AF\u4E9E",alt:"1,700\u20132,000 m",pr:"\u65E5\u66EC\u6162\u4E7E",fl:"\u7D05\u918B\u6817\u3001\u8513\u8D8A\u8393\u3001\u7D05\u6AFB\u6843",p:"NT$3,000",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%82%af%e4%ba%9e-%e5%90%89%e5%ae%89%e5%b8%83-%e7%b4%85%e7%81%ab%e5%b1%b1-%e6%97%a5%e6%9b%ac-%e6%85%a2%e4%b9%be%e6%89%b9%e6%ac%a15%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1764,n:"Kii \u57FA\u91CC\u5C3C\u4E9E\u52A0",o:"\u80AF\u4E9E",alt:"1,600\u20131,900 m",pr:"\u6C34\u6D17",fl:"\u9ED1\u918B\u6817\u3001\u7C89\u7D05\u8461\u8404\u67DA\u3001\u7D05\u7CD6",p:"NT$2,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%82%af%e4%ba%9e-kii-%e5%9f%ba%e9%87%8c%e5%b0%bc%e4%ba%9e%e5%8a%a0-%e9%99%90%e9%87%8f%e9%a0%82%e7%b4%9a%e6%89%b9%e6%ac%a1%e6%b0%b4%e6%b4%975%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1740,n:"\u51B0\u6DC7\u6DCB\u8607\u6253",o:"\u54E5\u502B\u6BD4\u4E9E",alt:"1,600 m",pr:"\u5FAE\u53AD\u6C27\u65E5\u66EC",fl:"\u8349\u8393\u3001\u871C\u6843\u3001\u8607\u6253\u6C23\u6CE1\u611F",p:"NT$4,800",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e5%93%a5%e5%80%ab%e6%af%94%e4%ba%9e-%e5%86%b0%e6%b7%87%e6%b7%8b%e8%98%87%e6%89%93%e6%97%a5%e6%9b%ac5%e5%85%ac%e6%96%a4%e8%a3%9d/"},{id:1285,n:"\u97F3\u6A02\u5BB6 4 \u865F \u746A\u5C3C\u8AFE",o:"\u54E5\u65AF\u5927\u9ECE\u52A0",alt:"1,650\u20131,900 m",pr:"\u8461\u8404\u4E7E\u871C\u8655\u7406",fl:"\u73AB\u7470\u3001\u8461\u8404\u4E7E\u3001\u7D05\u9152\u5C3E\u97FB",p:"NT$3,350",q:"5 \u516C\u65A4",u:"https://proaromacafe.com.tw/product/%e5%93%a5%e6%96%af%e5%a4%a7%e9%bb%8e%e5%8a%a0%e9%9f%b3%e6%a8%82%e5%ae%b6%e7%b3%bb%e5%88%97%e8%91%a1%e8%90%84%e4%b9%be%e8%9c%9c%e8%99%95%e7%90%86top4/"},{id:818,n:"\u8036\u52A0\u9435\u4EBA",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,700\u20132,200 m",pr:"\u65E5\u66EC",fl:"\u5DE7\u514B\u529B\u3001\u8393\u679C\u3001\u5805\u679C",p:"NT$320",q:"\u8D77",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%a1%a3%e7%b4%a2%e6%af%94%e4%ba%9e-%e8%80%b6%e5%8a%a0%e9%90%b5%e4%ba%ba-%e7%94%9c%e7%be%8e%e6%97%a5%e6%9b%ac/"},{id:827,n:"\u6591\u838E \u767C\u8CA1\u8C46",o:"\u8863\u7D22\u6BD4\u4E9E",alt:"1,900\u20132,217 m",pr:"\u6C34\u6D17",fl:"\u67D1\u6A58\u3001\u6AFB\u6843\u3001\u8702\u871C",p:"NT$300",q:"\u8D77",u:"https://proaromacafe.com.tw/product/%e5%8b%81%e9%a6%99%e5%9c%98-%e8%a1%a3%e7%b4%a2%e6%af%94%e4%ba%9e-%e6%96%91%e8%8e%8e-%e7%99%bc%e8%b2%a1%e8%b1%86-%e6%b0%b4%e6%b4%97/"}]};var c0=yu.series;var dr=3.2,u0=3.15,Rl=4.5,Na=1.5,pn=7,bu=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Fn(n);return s.colorSpace=Ce,s.anisotropy=8,s};function R5(){return bu(1024,1024,i=>{let t=fn(31),e=["#a6c07c","#b8cd8f","#93ae6b","#c6d8a0","#87a261","#b0c487"];i.fillStyle="#4d5b36",i.fillRect(0,0,1024,1024);for(let n=0;n<1150;n++){let s=t()*1024,r=t()*1024,o=t()*6.28,a=37+t()*9,l=a*(.64+t()*.1),c=e[Math.floor(t()*e.length)],h=t();for(let u of[0,-1024,1024])for(let d of[0,-1024,1024]){let f=s+u,m=r+d;if(f<-60||f>1084||m<-60||m>1084)continue;i.save(),i.translate(f,m),i.fillStyle="rgba(34,44,18,.42)",i.beginPath(),i.ellipse(4,7,a+3,l+3,o,0,7),i.fill(),i.rotate(o),i.fillStyle=c,i.beginPath(),i.ellipse(0,0,a,l,0,0,7),i.fill(),i.save(),i.clip(),i.rotate(-o);let x=i.createRadialGradient(-a*.32,-a*.4,2,0,0,a*1.05);x.addColorStop(0,"rgba(255,255,235,.5)"),x.addColorStop(.45,"rgba(255,255,235,0)"),x.addColorStop(1,"rgba(40,56,20,.5)"),i.fillStyle=x,i.fillRect(-a,-a,a*2,a*2),i.restore(),h<.62&&(i.lineCap="round",i.strokeStyle="rgba(52,62,28,.8)",i.lineWidth=4.5,i.beginPath(),i.moveTo(-a*.9,l*.05),i.bezierCurveTo(-a*.3,-l*.42,a*.3,l*.42,a*.9,-l*.05),i.stroke(),i.strokeStyle="rgba(236,226,178,.55)",i.lineWidth=1.8,i.translate(1.5,3),i.stroke()),i.restore()}}})}var C5="#2c8a45",I5="#5da23c";function Da(i,t,e,n,s,r){i.save(),i.translate(t,e),i.rotate(s),i.fillStyle=r,i.beginPath(),i.moveTo(-n,0),i.quadraticCurveTo(-n*.2,-n*.95,n,0),i.quadraticCurveTo(-n*.2,n*.95,-n,0),i.fill(),i.strokeStyle="rgba(255,255,255,.5)",i.lineWidth=Math.max(1,n*.07),i.beginPath(),i.moveTo(-n*.8,0),i.lineTo(n*.7,0),i.stroke(),i.restore()}function P5(i,t,e,n){let s={e:[1.13,l=>{l.moveTo(.13,.52),l.lineTo(.93,.52),l.lineTo(.93,.46),l.arcTo(.93,.13,.55,.13,.33),l.arcTo(.13,.13,.13,.5,.35),l.arcTo(.13,.88,.5,.88,.35),l.lineTo(.94,.88)}],c:[1.06,l=>{l.moveTo(.94,.13),l.lineTo(.5,.13),l.arcTo(.13,.13,.13,.5,.35),l.arcTo(.13,.88,.5,.88,.35),l.lineTo(.94,.88)}],o:[1.14,l=>l.roundRect(.13,.13,.82,.75,.35)],t:[.86,l=>{l.moveTo(.3,-.34),l.lineTo(.3,.55),l.arcTo(.3,.88,.6,.88,.3),l.lineTo(.8,.88),l.moveTo(.06,.13),l.lineTo(.78,.13)}],a:[1.13,l=>{l.moveTo(.18,.13),l.lineTo(.58,.13),l.arcTo(.93,.13,.93,.5,.34),l.lineTo(.93,1),l.moveTo(.93,.5),l.lineTo(.36,.5),l.arcTo(.13,.5,.13,.69,.19),l.arcTo(.13,.88,.36,.88,.19),l.lineTo(.93,.88)}]},r="ecotact",o=[...r].reduce((l,c)=>l+s[c][0],0),a=n/o;i.save(),i.translate(t,e),i.scale(a,a*.95),i.lineWidth=.262,i.lineCap="butt",i.lineJoin="round";for(let l of r)i.beginPath(),s[l][1](i),i.stroke(),i.translate(s[l][0],0);return i.restore(),a}function Mu(i,t,e,n,s,r,o){let a=fn(r);for(let l=0;l<13;l++)Da(i,t*(.05+.92*((l*.381+a()*.05)%1)),e+o*(.02+a()*.2),t*(.018+a()*.016),a()*6.28,a()<.5?s:n);for(let l=0;l<8;l++)Da(i,t*(l%2?.945+a()*.03:.035+a()*.05),e+o*(.3+l*.085),t*(.019+a()*.014),a()*6.28,a()<.5?s:n);i.fillStyle=i.strokeStyle=n,i.textBaseline="alphabetic",i.textAlign="left",i.font=`700 ${t*.026}px "PA Sans"`,i.fillText("www.ecotactbags.com",t*.18,e+o*.325),P5(i,t*.18,e+o*.385,t*.65),i.save(),i.translate(t*.88,e+o*.6),i.rotate(-Math.PI/2),i.font=`700 ${t*.04}px "PA Sans"`,i.fillText("BAGS",0,0),i.restore(),i.fillRect(t*.2,e+o*.665,t*.6,2.5),Da(i,t*.462,e+o*.79,t*.04,.62,n),Da(i,t*.545,e+o*.765,t*.058,-.7,n)}function D5(){return bu(1024,1440,i=>{let n=1440*(1-u0/Rl),s=i.createLinearGradient(0,0,0,1440);s.addColorStop(0,"rgba(255,253,248,.72)"),s.addColorStop(.24,"rgba(250,248,242,.5)"),s.addColorStop(.33,"rgba(255,255,255,.2)"),s.addColorStop(1,"rgba(255,255,255,.1)"),i.fillStyle=s,i.fillRect(0,0,1024,1440),s=i.createLinearGradient(0,0,1024,0),s.addColorStop(0,"rgba(255,255,255,.5)"),s.addColorStop(.05,"rgba(255,255,255,0)"),s.addColorStop(.95,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(255,255,255,.35)"),i.fillStyle=s,i.fillRect(0,0,1024,1440);let r=fn(12);i.lineCap="round";let o=(a,l,c,h,u,d)=>{i.save(),i.translate(a,l),i.rotate(c);let f=i.createLinearGradient(-h,0,h,0);f.addColorStop(0,"rgba(255,255,255,0)"),f.addColorStop(.5,`rgba(255,255,255,${d})`),f.addColorStop(1,"rgba(255,255,255,0)"),i.strokeStyle=f,i.lineWidth=u,i.beginPath(),i.moveTo(-h,0),i.quadraticCurveTo(0,h*.12,h,0),i.stroke(),i.restore()};for(let a=0;a<16;a++)o(r()*1024,n*(.1+r()*.95),1.1+r()*1,50+r()*110,2+r()*9,.35+r()*.4);for(let a=0;a<7;a++)o(1024*(.04+r()*.16),n+r()*1440*.2,.7+r()*.5,60+r()*90,3+r()*8,.5),o(1024*(.8+r()*.16),n+r()*1440*.2,2+r()*.5,60+r()*90,3+r()*8,.5);o(1024*.075,n+1440*.33,1.57,330,16,.42),o(1024*.125,n+1440*.3,1.57,200,5,.4),o(1024*.93,n+1440*.36,1.57,300,9,.3),Mu(i,1024,1440*.015,C5,I5,5,1440*.36),Mu(i,1024,n+1440*.1,"#17512c","#2a6a2e",9,1440*.36),i.fillStyle="#123a22",i.textAlign="center",i.font=`700 ${1024*.066}px "PA Sans"`,i.fillText("STERILE 20",1024*.5,n+1440*.475),i.strokeStyle="#123a22",i.lineWidth=3,i.strokeRect(1024*.2,n+1440*.5,1024*.6,1440*.115)})}var N5=(i,t)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(i),pn)-Math.pow(Math.abs(t),pn)),1/pn),Cl=(i,t)=>1+.16*(1-i*i)*(1-t*t);function U5(){let i=new Ti(2,2,2,20,20,8),t=i.attributes.position,e=i.attributes.normal,n=i.attributes.uv,s=new U;for(let r=0;r<t.count;r++){let o=t.getX(r),a=t.getY(r),l=t.getZ(r),c=1/Math.pow(Math.abs(o)**pn+Math.abs(a)**pn+Math.abs(l)**pn,1/pn);o*=c,a*=c,l*=c,s.set(Math.sign(o)*Math.abs(o)**(pn-1)/dr+o*.05,Math.sign(a)*Math.abs(a)**(pn-1)/u0+a*.05,Math.sign(l)*Math.abs(l)**(pn-1)/Na).normalize(),e.setXYZ(r,s.x,s.y,s.z);let h=o*dr/2,u=(a+1)*u0/2,d=l*Na/2*Cl(o,a);t.setXYZ(r,h,u,d);let f=Na/2*Cl(o,a)*1-d;n.setXY(r,(h+Math.sign(o)*Math.abs(o)**pn*f)/dr+.5,(u+Math.sign(a)*Math.abs(a)**pn*f)/dr)}return i}function Su(i){let n=[],s=[],r=[];for(let a=0;a<=36;a++)for(let l=0;l<=28;l++){let c=l/28*2-1,h=a/36*Rl,u=Ee(h/u0*2-1,-1,.9),d=Ee((h-u0*.95)/(Rl-u0*.95)),f=Sn(Ee(d*1.5)),m=1-Math.abs(c)**8,x=Math.pow(1-Math.pow(Ee(-u,0,.995),pn),1/pn),_=(N5(c,u)*Cl(c,u)*Na/2+.05)*m,g=(.13+.05*Math.sin(c*6.5+d*2)*d+.03*Math.sin(c*15+d*5)*d)*m;n.push(c*x*(dr/2+.03)*(1+.11*Sn(d))+.03*Math.sin(h*5)*d*c,h+d*d*(.09*Math.sin(c*2.6+1)-.05*c),te(_,g,f)*(i?-1:1)),s.push(l/28,a/36)}for(let a=0;a<36;a++)for(let l=0;l<28;l++){let c=a*29+l,h=c+1,u=c+28+1,d=u+1;i?r.push(c,u,h,h,u,d):r.push(c,h,u,h,d,u)}let o=new He;return o.setAttribute("position",new be(n,3)),o.setAttribute("uv",new be(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var h0,Ua=class{constructor(){h0||=(()=>{let r=R5();r.wrapS=r.wrapT=Ei;let o=D5(),a=l=>new Ai({map:o,transparent:!0,depthWrite:!1,side:qe,specular:"#2e2e2c",shininess:60,...l});return{t:r,brick:U5(),front:Su(!1),back:Su(!0),fm:a({}),bm:a({opacity:.45})}})();let t=this.group=new se,e=this.tex=h0.t.clone();this.fill=new ue(h0.brick,new Ai({map:e,specular:"#3c4030",shininess:30})),this.fill.castShadow=this.fill.receiveShadow=!0;let n=new ue(h0.back,h0.bm),s=new ue(h0.front,h0.fm);n.renderOrder=1,s.renderOrder=2,s.receiveShadow=!0,t.add(n,this.fill,s)}level(t){return this.fill.scale.y=t,this.tex.repeat.y=t,u0*t}};var de=ze*3,Ie=[-17,-26,-35,-44],gi=-54,d0=-74,fr=-92,es=-108,f0=-125;function Eu(i){let t=(o,a,l,c,h=.5,u=.55,d=0)=>{let f=new xe,m=de-22,x=de+22;f.moveTo(m,a);for(let g=m;g<=x;g+=.35)f.lineTo(g,o+h*Math.sin(g*u+d)+h*.4*Math.sin(g*u*2.7+d));f.lineTo(x,a);let _=we([f],l,.09,{uv:.22,edge:.4});return _.position.z=c,e.add(_),_},e,n=i.userData.lay=[],s=me-5.4,r=(o,a,l,c)=>{i.add(e=new se),n.push(e),l.forEach((h,u)=>t(o-u*.85,a,h,s+=.1,.42,.5+u*.07,c+u*1.7))};r(-6,-76,["#8b5a2c","#e58a2b","#f7cf33"],0),r(-61.5,-94,["#e5533c","#1f7a55","#123d2f"],2),r(-81.5,-110,["#bf161c","#e5733c","#d2a66b"],4),r(-98,-130,["#8d2a1a","#4a2012","#1a120d"],1),r(-114.5,-140,["#e5533c","#fbc54a","#fff0d2"],3)}function wu(i,t,e){[[8,3.95,4.1],[4.5,4.92,5.07],[6,5.9,6.07],[9,6.42,6.6]].forEach(([n,s,r],o)=>i.userData.lay[o+1].position.y=e?-n*(1-Sn(Wt(t,s,r))):0)}function F5(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Fn(n);return s.colorSpace=Ce,s.anisotropy=8,s}function O5(i,t,e,n,s="#c4161c",r="#fff3dc",o=!0){s&&(i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,7),i.fill());let a=n*1.12/ur.w;i.save(),i.translate(t-ur.w*a/2,e-ur.h*a*(o?.72:.5)),i.scale(a,a),i.fillStyle=r,i.fill(new Path2D(ur.d),"evenodd"),i.restore(),o&&(i.fillStyle=r,i.font=`900 ${n*.3}px "PA Serif"`,i.textAlign="center",i.textBaseline="middle",i.fillText("\u52C1\u9999\u5718",t,e+n*.52))}var Fa=class{constructor(){let t=this.group=new se;t.position.set(de,0,me);let e=fn(77),n=["#1c4fa3","#e2231a","#16806f","#d8571f"],s=[.36,.29,.22,.165];this.sv=[];let r=new se;for(let h=0;h<9;h++)for(let u=-6;u<=6;u++){if((u+h)%2)continue;let d=1.05,f=new xe([[0,d],[d*.8,0],[0,-d],[-d*.8,0]].map(_=>new it(..._)));f.holes.push(new ln([[0,d*.62],[d*.5,0],[0,-d*.62],[-d*.5,0]].map(_=>new it(..._))));let m=new xe([[0,d*.34],[d*.27,0],[0,-d*.34],[-d*.27,0]].map(_=>new it(..._))),x=we([f,m],h%3===0?"#f2a52c":"#f9dc58",.06);x.position.set(u*1.75,-13-h*5.4,-4.95),r.add(x)}t.add(r),Ie.forEach((h,u)=>{let d=new se;d.position.y=h;let f=new xe;f.absarc(0,0,2.72,0,Math.PI*2);let m=new ln;m.absarc(0,0,2.52,0,Math.PI*2),f.holes.push(m);let x=we([f],n[u],.62,{edge:.06,seg:72});x.rotation.x=-Math.PI/2,x.position.y=-.12,d.add(x);let _=new xe;_.absarc(0,0,2.84,0,Math.PI*2);let g=new ln;g.absarc(0,0,2.5,0,Math.PI*2),_.holes.push(g);let M=we([_],"#fff3dc",.05,{seg:72});M.rotation.x=-Math.PI/2,M.position.y=.5,d.add(M);let E=new xe;E.absarc(0,0,2.53,0,Math.PI*2);let w=s[u],T=w*2.75;for(let p=-12;p<=12;p++)for(let b=-14;b<=14;b++){let C=p*T+(b%2?T/2:0),A=b*T*.87;if(Math.hypot(C,A)<2.4-w){let I=new ln;I.absarc(C,A,w,0,Math.PI*2,!0),E.holes.push(I)}}let y=we([E],"#fbe9c8",.05,{uv:.5});y.rotation.x=-Math.PI/2,d.add(y),t.add(d),this.sv.push(d)});let o=this.n=320;this.b=[];for(let h=0;h<o;h++){let u=e(),d=u<.1?0:u<.2?1:u<.3?2:u<.38?3:4,f=e()*6.28,m=[];for(let x=0;x<6;x++){let _=Math.sqrt(e())*1.95,g=e()*6.28;m.push([Math.cos(g)*_,Math.sin(g)*_])}this.b.push({fate:d,ph:h/o+e()*.004,a:f,pts:m,r1:e()*6,r2:e()*6,s:d===1?.12:.225+e()*.03})}this.beans=Bi(pu(12,8),new tn({color:"#fff"}),o);let a=["#8fa56c","#a7ba7d","#bccb91","#7c9560"],l=["#4a2517","#6d8a3f","#e9dcb4","#c9703a"];this.b.forEach((h,u)=>this.beans.setColorAt(u,new It(h.fate<4?l[h.fate]:a[u%4]))),t.add(this.beans),this.o=new Oe,this.bags=[[0,0,1,0],[-3.75,-1.7,.88,.1],[-7,-2.4,.82,.14],[3.55,-2.2,.74,-.12]].map(([h,u,d,f])=>{let m=new Ua,x=m.group;return x.position.set(h,gi-2.6,u),x.scale.setScalar(d),x.rotation.y=f,x.userData.bag=m,t.add(x),x});let c=we([bl(40,.5,.05,-20,-.5)],"#c07a2c",4.6,{edge:.12});c.position.set(0,gi-2.6,-3.4),t.add(c)}update(t,e){if(this.group.visible=t>2.93&&t<4.14,!this.group.visible)return;let n=this.o;this.sv.forEach((u,d)=>{u.rotation.y=Math.sin(e*2.6+d)*.05,u.position.x=Math.sin(e*5.2+d*2)*.07,u.rotation.z=Math.sin(e*2.6+d)*.012});let s=this.bags[0].userData.bag.level(te(.2,1,Be(Wt(t,3.79,3.935)))),r=.95,o=.85,a=r+o,l=a*4+r+.25,c=[Ie[0]+9,...Ie,gi-2.6+s];this.b.forEach((u,d)=>{let f=(u.ph+e/l)%1*l,m=Math.min(4,Math.floor(f/a)),x=f-m*a,_=u.s,g,M,E,w,T=u.pts[m],y=u.pts[m+1]||T;if(m>u.fate)_=0,g=M=E=0,w=0;else if(x<r||m===4){let p=Ee(x/r),b=p*p*.75+p*.25,C=m===4?.42:1;g=te(T[0]*(m?1:.35),T[0]*C,p),E=te(T[1]*(m?1:.35),T[1]*(m===4?.2:1),p),M=te(c[m]-(m?.35:0),c[m+1]+(m===4?-.15:.2),b),m===4&&(_*=te(1,.62,p)),w=x*5,m===4&&p>=1&&(_=0)}else{let p=(x-r)/o;if(w=r*5,m===u.fate){let b=Sn(p),C=Math.atan2(T[1],T[0]),A=Math.hypot(T[0],T[1]),I=te(A,4.6,b);g=Math.cos(C)*I,E=Math.sin(C)*I*.8+.3*b,M=Ie[m]+.2+Math.sin(Ee(p*1.5)*Math.PI)*1.15-Math.max(0,p-.55)*Math.max(0,p-.55)*26,_*=1-Wt(p,.85,1),w+=p*6}else g=te(T[0],y[0],Sn(p)),E=te(T[1],y[1],Sn(p)),M=Ie[m]+.2+Math.abs(Math.sin(p*Math.PI*3))*.22*(1-p)-Wt(p,.86,1)*.5;m!==u.fate&&(u.pts[m+1]=y)}n.position.set(g,M,E),n.rotation.set(u.r1+w,u.a,u.r2+w*.6),n.scale.setScalar(Math.max(_,1e-4)),n.updateMatrix(),this.beans.setMatrixAt(d,n.matrix)}),this.beans.instanceMatrix.needsUpdate=!0;let h=Wt(t,3.7,3.86);this.bags.forEach((u,d)=>{d&&(u.position.y=gi-2.6-(1-Ln(Wt(h,.1*d,.6+.1*d),1))*6)})}},Oa=class{constructor(){this.group=new se,this.group.position.set(de,d0,me),this.piv=new se,this.group.add(this.piv),this.cards=[],c0.forEach((n,s)=>{let a=new se,l=F5(524,740,u=>{u.fillStyle=n.c,u.fillRect(0,0,524,740),u.strokeStyle=n.t||"#fff",u.lineWidth=7,u.strokeRect(30,30,464,680),u.fillStyle=n.t||"#fff",u.textAlign="center",u.textBaseline="middle";let d=Math.max(...n.l.map(m=>[...m].reduce((x,_)=>x+(_.charCodeAt(0)<256?.56:1),0))),f=Math.min(84,400/d);u.font=`900 ${f}px "PA Serif"`,n.l.forEach((m,x)=>u.fillText(m,262,340+(x-(n.l.length-1)/2)*f*1.24)),O5(u,262,622,50,null,n.t||"#fff",!1)}),c=we([bl(2.62,3.7,.09)],n.c,.06,{edge:.5}),h=new ue(new Qn(2.62-.06,3.7-.06),new tn({map:l}));h.position.z=.064,h.receiveShadow=!0,a.add(c,h),a.userData.i=s,h.userData.i=s,this.piv.add(a),this.cards.push(a)});let t=new xe;t.absarc(0,0,.5,0,Math.PI*2);let e=we([t],"#ffe01b",.2);e.position.set(0,-5.4,1.4),this.group.add(e),this.active=0,this.f=0}update(t,e,n,s){if(this.group.visible=t>3.86&&t<5.16,!this.group.visible)return;let r=Be(Wt(t,3.97,4.14)),o=Be(Wt(t,4.95,5.08)),a=Wt(t,4.16,4.92)*(c0.length-1),l=a-Math.floor(a),c=Math.floor(a)+Be(Ee((l-.18)/.64));this.f=c,this.active=Math.round(a);let h=5.4,u=.268*r*(1-o);this.group.scale.setScalar(n?.7:1),this.group.position.y=d0+(n?1.1:0),this.cards.forEach((d,f)=>{let m=f-c,x=Ee(m*u+Math.sign(m)*Math.min(1,Math.abs(m))*.12*r,-2.6,2.6),_=Math.max(0,1-Math.abs(m)),g=Sn(_)*r,M=h+g*.42+(s===f?.18:0);d.position.set(Math.sin(x)*M,Math.cos(x)*M-5.4,-Math.abs(m)*.085*1-(m>0?.02:0)+g*.75),d.rotation.set(0,Math.sin(e*.7)*.05*g+(s===f?.06:0),-x),d.scale.setScalar(1+g*.13),d.visible=Math.abs(x)<2.2})}},Ba=class{constructor(t){let e=this.group=new se;e.position.set(de,0,me);let n=this.mach=new se;n.position.y=es,["#2e1710","#6b2416","#b3151b","#e2571f","#f7b52f"].forEach((l,c)=>{let h=new xe,u=4.3-c*.62;for(let f=0;f<=140;f++){let m=f/140*Math.PI*2,x=u*(1+.035*Math.sin(m*14+c*2));f?h.lineTo(Math.cos(m)*x,Math.sin(m)*x):h.moveTo(Math.cos(m)*x,Math.sin(m)*x)}let d=we([h],l,.07);d.position.z=-3+c*.3,n.add(d),d.userData.s=(c%2?1:-1)*.05}),this.discs=[...n.children];let s=5.1,r=Ia.machine,o=this.ph=new ue(new Qn(s*r.w/r.h,s),new tn({map:t.machine,transparent:!0,alphaTest:.02}));o.customDepthMaterial=new On({depthPacking:Ui,map:t.machine,alphaTest:.5}),o.castShadow=!0,o.position.set(0,-.1,.2),n.add(o),e.add(n);let a=this.tw=new se;a.position.set(0,f0,-1.6),this.k=6.3,this.lay=Pe.geo.taiwan.map((l,c)=>{let h=we(Tn(l,this.k),["#0f4334","#1c5e44","#2f7f52","#5f9a4f","#93b257","#cfd57f","#fff3dc"][c],.07);return a.add(h),h}),["#ffdf97","#fbc54a","#f59a2b"].forEach((l,c)=>{let h=we(Tn(Pe.sea[c],this.k),l,.06);h.position.z=-.66+c*.2,a.add(h)}),this.pin=new U(Pe.taichung[0]*this.k,Pe.taichung[1]*this.k,1.3),this.rip=[0,1,2].map(l=>{let c=new xe;c.absarc(0,0,1,0,Math.PI*2);let h=new ln;h.absarc(0,0,.86,0,Math.PI*2),c.holes.push(h);let u=we([c],l%2?"#ffe01b":"#fff3dc",.03,{cast:!1});return u.position.copy(this.pin),a.add(u),u}),e.add(a)}update(t,e,n){if(this.group.visible=t>5.75,!this.group.visible)return;let s=Wt(t,5.95,6.12);this.discs.forEach((a,l)=>{a.rotation.z=e*a.userData.s,a.scale.setScalar(Math.max(.001,Ln(Wt(s,l*.1,.55+l*.1),1)))}),this.mach.scale.setScalar(n?.72:1),this.ph.rotation.y=Math.sin(e*.5)*.07,this.ph.position.y=-.1-(1-Q0(Wt(s,.3,1)))*2;let r=Wt(t,6.42,6.66);this.lay.forEach((a,l)=>a.position.z=l*te(.02,.19,Q0(r))),this.tw.rotation.set(-.12,te(.5,n?0:-.16,Be(r)),0),this.tw.scale.setScalar(n?.72:1);let o=Wt(t,6.86,6.93);this.rip.forEach((a,l)=>{let c=(e*.45+l/3)%1;a.visible=o>0,a.scale.set(.16+c*.62*o,.16+c*.62*o,Math.max(.001,1-c))})}};var _r=(i,t=document)=>t.querySelector(i),Vi=(i,t=document)=>[...t.querySelectorAll(i)],Ga=matchMedia("(prefers-reduced-motion:reduce)").matches,B5=i=>window.__A&&window.__A[i]||`assets/${i}.webp`;Vi(".ch").forEach(i=>{let t=i.textContent;i.setAttribute("aria-label",t),i.innerHTML=[...t].map((e,n)=>`<i aria-hidden="true" style="--i:${n}">${e}</i>`).join("")});var z5=Vi(".p").map(i=>({e:i,a:+i.dataset.in,b:+i.dataset.out,on:null})),Ru=Vi("main>section"),k5=Vi("header nav a"),Va=_r("#rail"),Wa=Vi("#rail li"),Pl=_r("#pick"),Cu=Vi(".chips a");Vi(".shop img").forEach(i=>{let t=0,e=()=>{t++<3&&setTimeout(()=>{let n=i.getAttribute("src").split("?")[0];i.src=n.startsWith("data:")?n:n+"?r="+t},600*t)};i.addEventListener("error",e),i.complete&&!i.naturalWidth&&i.currentSrc&&e()});var xi=[],ri=innerHeight,An=innerWidth,Ze=!1,Iu=0,Pu=0;function H5(){ri=innerHeight,An=innerWidth,Ze=An/ri<1,Pu=Ze?Math.max(0,parseFloat(getComputedStyle(_r("header")).paddingTop)-8):0,xi=Ru.map(i=>i.offsetTop),xi.push(document.documentElement.scrollHeight-ri),Iu=Math.max(0,Va.scrollWidth-An+Va.offsetLeft*2)}function Fl(i){for(let t=Ru.length-1;t>=0;t--)if(i>=xi[t])return t+Ee((i-xi[t])/(xi[t+1]-xi[t]));return 0}var Xa=i=>{let t=Math.min(6,Math.floor(i));return xi[t]+(i-t)*(xi[t+1]-xi[t])},Gi;Ga||(Gi=new uu({lerp:.095,wheelMultiplier:.95,touchMultiplier:1.2}));var xr=(i,t={})=>Gi?Gi.scrollTo(Xa(i),{duration:Ee(Math.abs(i-un)*1.1,1.2,3.4),easing:Be,...t}):scrollTo(0,Xa(i));Vi("[data-t]").forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),xr(+i.dataset.t)}));_r(".skip").addEventListener("click",i=>{i.preventDefault(),xr(5.15),Wa[0].firstElementChild.focus({preventScroll:!0})});Wa.forEach((i,t)=>i.firstElementChild.addEventListener("focus",e=>{e.target.matches(":focus-visible")&&xr(5.12+.74*t/(Wa.length-1))}));var G5=Ye([[0,0],[2.16,0],[2.29,ze],[2.41,ze],[2.54,ze*2],[2.66,ze*2],[2.79,de],[8,de]]),V5=Ye([[0,9.8],[.14,9.6],[.45,8.9],[.66,8.6],[.8,8],[1,3.4],[1.35,-7],[1.7,-23],[1.95,-41.5],[2.06,-44.3],[2.16,-44.6],[2.225,-43],[2.29,-44.6],[2.41,-44.6],[2.475,-43],[2.54,-44.6],[2.66,-44.6],[2.725,-43],[2.79,-44.6],[4.93,-44.6],[5,-43.4],[5.08,-44.6],[8,-44.6]]),W5=Ye([[0,0],[2.9,0],[3.09,Ie[0]+3],[3.2,Ie[0]+3],[3.31,Ie[1]+3],[3.41,Ie[1]+3],[3.51,Ie[2]+3],[3.6,Ie[2]+3],[3.69,Ie[3]+3],[3.77,Ie[3]+3],[3.88,gi+1],[3.96,gi+1],[4.1,d0+.18],[4.94,d0+.18],[5.07,fr],[5.92,fr],[6.07,es],[6.42,es],[6.6,f0],[8,f0]]),X5=Ye([[2.94,0],[3.08,-3],[3.78,-3],[3.88,-1.3],[4.04,0]]),q5=Ye([[0,0],[1.9,0],[2.06,.15],[2.93,.15],[3.08,-.17],[3.96,-.17],[4.1,0],[4.93,0],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.2],[8,.2]]),Y5=Ye([[0,.06],[.9,.06],[1.1,.1],[1.9,.1],[2.05,.19],[2.93,.19],[3.08,.17],[3.96,.17],[4.1,.02],[4.93,.02],[5.05,0],[5.93,0],[6.07,.18],[6.42,.18],[6.6,.24],[8,.24]]),mn={x:Ye([[1.9,0],[2.06,-2.5],[2.16,-2.4],[2.29,ze-2.3],[2.41,ze-2.2],[2.54,ze*2-2.5],[2.66,ze*2-2.4],[2.79,de-2.9],[2.92,de-2.8],[3.06,de+1.6],[3.2,de+2.1],[3.31,de-2.2],[3.41,de-2.4],[3.51,de+1.6],[3.6,de+2.1],[3.69,de-2.2],[3.77,de-2.4],[3.88,de+1.9],[3.96,de+1.9],[4.12,de+1.3],[4.93,de+1.3],[5.08,de+.9],[5.9,de+.9],[6.08,de-2.5],[6.4,de-2.5],[6.58,de+.2],[8,de+.2]]),y:Ye([[1.9,.4],[2.06,.6],[2.16,.4],[2.225,1.9],[2.29,1],[2.41,.7],[2.475,2.1],[2.54,.5],[2.66,.3],[2.725,2],[2.79,1.5],[2.92,1.2],[3.06,Ie[0]+2.5],[3.2,Ie[0]+2.1],[3.31,Ie[1]+1.9],[3.41,Ie[1]+1.5],[3.51,Ie[2]+2.5],[3.6,Ie[2]+2.1],[3.69,Ie[3]+1.9],[3.77,Ie[3]+1.5],[3.88,gi+2.2],[3.96,gi+2.1],[4.12,d0+1.5],[4.93,d0+1.5],[5.08,fr+2.3],[5.9,fr+2.3],[6.08,es+2.3],[6.4,es+2.3],[6.58,f0+.6],[6.7,f0+.5],[8,f0+.5]]),z:Ye([[1.9,me+7],[2.06,me+2.2],[2.95,me+2.2],[3.08,me+2],[3.96,me+1.5],[4.12,me+1.6],[4.93,me+1.6],[5.08,me+1],[5.9,me+1],[6.08,me+1.2],[6.4,me+1.2],[6.58,me+1.6],[8,me+1.6]]),s:Ye([[0,1],[.12,1],[.7,1.12],[1,.92],[1.8,.62],[2.06,.5],[3,.5],[3.96,.46],[4.12,.34],[4.93,.34],[5.08,.42],[5.9,.42],[6.08,.4],[6.4,.42],[6.58,1.05],[6.8,.95],[6.92,.16],[8,.16]]),tilt:Ye([[.68,0],[.98,-1.02],[1.85,-.95],[2.06,-.28],[2.95,-.28],[3.1,-.5],[3.96,-.3],[4.12,-.3],[5.9,-.25],[6.08,-.35],[6.4,-.35],[6.6,-.06],[8,-.06]]),roll:Ye([[1.9,0],[2.06,-.55],[2.95,-.5],[3.06,-.4],[3.31,.4],[3.51,-.4],[3.69,.4],[3.9,.3],[4.12,-.5],[4.93,-.5],[5.08,-.45],[5.9,-.45],[6.08,.4],[6.4,.4],[6.6,0],[8,0]]),amp:Ye([[.6,0],[.72,.2],[.95,1],[1.9,1],[2.08,.5],[2.95,.55],[3.05,.8],[3.96,.6],[4.12,.42],[5.9,.42],[6.08,.4],[6.4,.6],[6.58,.3],[6.68,0],[8,0]]),spd:Ye([[.6,2],[.95,8.5],[1.9,8.5],[2.08,2.6],[2.95,3],[3.06,6],[3.96,5],[4.12,2.2],[6.4,2.2],[6.58,3],[8,2]]),u:Ye([[.1,0],[.25,.15],[.6,1],[6.66,1],[6.84,0],[8,0]]),open:Ye([[.08,0],[.22,-.5],[.27,-.5],[.42,.42],[.64,.1],[.8,.16],[6.66,.16],[6.74,.5],[6.79,-.3],[6.85,0],[8,0]])},bn,ki,hn,sn,Z5,Hi,mr,ka,Ha,ns,g0,un=0,Dl=0,Il=0,Nl=0,qa=null,nn={x:0,y:0,tx:0,ty:0},Lu=new qs,_i=-1,m0=0,Ul=1,p0=[[0,"#f8ae3c"],[1.3,"#f8c43c"],[1.9,"#f2b92c"],[2.9,"#1c4fa3"],[3.1,"#f7cf33"],[3.98,"#f7cf33"],[4.1,"#123d2f"],[4.95,"#123d2f"],[5.08,"#d2a66b"],[5.92,"#d2a66b"],[6.07,"#1a120d"],[6.45,"#1a120d"],[6.6,"#fff0d2"],[8,"#fff0d2"]].map(([i,t])=>[i,new It(t)]);async function gr(){try{bn=new Sa({canvas:_r("#gl"),antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat","ready");return}bn.shadowMap.enabled=!0,bn.shadowMap.type=ji,ki=new vs,ki.background=new It("#f8ae3c"),hn=new on(35,1,.1,90),sn=new Xs("#fff6e8",2.75),sn.castShadow=!0;let i=sn.shadow.camera;i.left=-13,i.right=13,i.top=12,i.bottom=-12,i.near=1,i.far=48,sn.shadow.bias=-6e-4,sn.shadow.normalBias=.03,sn.shadow.radius=4,sn.shadow.intensity=.66,ki.add(sn,sn.target,Z5=new Gs("#ffffff","#f6d9c2",1.4));let t=new ks,e={},n=c=>new Promise(h=>setTimeout(h,c)),s=(c,h=3)=>c().catch(u=>h>1?n(500*(4-h)).then(()=>s(c,h-1)):Promise.reject(u));await Promise.all([...["ethiopia","sidama","kenya","colombia","costarica","machine"].map(c=>s(()=>t.loadAsync(B5(c))).then(h=>{h.colorSpace=Ce,h.anisotropy=8,e[c]=h})),document.fonts.load('900 40px "PA Serif"',"\u52C1\u9999\u5718\u5341\u4E5D"),document.fonts.load('700 30px "PA Sans"',"\u6046\u6EAB")]);let r=new tn({map:fu(),side:qe}),o=[new tn({vertexColors:!0}),new tn({vertexColors:!0})];Hi=new Aa,mr=new Ca(r,o),ka=new Pa(e,r,o),Ha=new Fa,ns=new Oa,g0=new Ba(e);let a=new se;Eu(a),ki.add(Hi.group,mr.group,ka.group,Ha.group,ns.group,g0.group,a),gr.wall=a,Ol();let l=new URLSearchParams(location.search).get("t");l!==null&&scrollTo(0,Xa(+l)),un=Fl(scrollY),Object.values(e).forEach(c=>bn.initTexture(c)),[mr,ka,Ha,ns,g0].forEach(c=>c.group.visible=!0),Hi.set(1),bn.compile(ki,hn),requestAnimationFrame(c=>{Nl=c,Du(c),document.body.classList.add("ready")})}function Ol(){H5(),m0=bn?m0:0,Ul=Math.min(devicePixelRatio||1,1.75)*[1,.78,.6][m0],bn.setPixelRatio(Ul),bn.setSize(An,ri,!1);let i=m0||An<700?1024:1536;sn.shadow.mapSize.x!==i&&(sn.shadow.mapSize.set(i,i),sn.shadow.map?.dispose(),sn.shadow.map=null),hn.aspect=An/ri;let t=sr.degToRad(35),e=sr.degToRad(31);hn.fov=sr.radToDeg(Math.max(t,2*Math.atan(Math.tan(e/2)/(Ze?Math.min(hn.aspect,ri<720?.425:.46):hn.aspect)))),hn.updateProjectionMatrix()}var J5=[0,.7,1.3,1.7,2.08,2.35,2.6,2.85,3.14,3.36,3.56,3.73,3.92,4.2,5.2,6.2,7];function Du(i){requestAnimationFrame(Du);let t=(i-Nl)/1e3,e=Math.min(.05,t)||.016;Nl=i,Gi&&Gi.raf(i);let n=qa??Fl(scrollY);if(Ga){let s=0;for(let r of J5)n>=r-.06&&(s=r);(n>4.16&&n<4.93||n>5.14&&n<5.9)&&(s=n),n=s,un=n}else un+=(n-un)*(1-Math.exp(-e*11));Math.abs(n-un)<1e-5&&(un=n),n=un,Ga||(Dl+=e),Uu(n),Nu(n,Dl,e),$5(t)}var We={sum:0,n:0,skip:1,st:0,ref:0};function pr(i){m0!==i&&(m0=i,Ol()),We.skip=1}function $5(i){if(document.hidden||i>.6||qa!==null||(We.sum+=i,++We.n<45))return;let t=We.sum/We.n;if(We.sum=We.n=0,We.skip){We.skip=0;return}We.st===0?t>.0215&&(We.ref=t,We.st=1,pr(2)):We.st===1?t>We.ref*.88?(We.st=9,pr(0)):(We.st=2,pr(1)):We.st===2&&t>.0215&&(We.st=9,pr(2))}var K5=new U,za=new U,E8=new It;function Nu(i,t,e){nn.x+=(nn.tx-nn.x)*Math.min(1,e*4),nn.y+=(nn.ty-nn.y)*Math.min(1,e*4);let n=G5(i),s=W5(i),r=V5(i),o=X5(i),a=Ze?0:1,l=Sn(Wt(i,1,1.2))*(1-Sn(Wt(i,1.75,1.95)));hn.position.set(n+nn.x*.42*a+Math.sin(i*8)*.5*l,s+nn.y*.26*a+Math.cos(i*6.5)*.3*l,r),hn.lookAt(n+nn.x*.1*a,s+o,r-11.4),hn.rotateZ(Math.sin(i*7)*.07*l),hn.setViewOffset(An,ri,Ze?0:-q5(i)*An,Ze?Y5(i)*ri-Pu*.6:0,An,ri);let c=0;for(;c<p0.length-2&&i>p0[c+1][0];)c++;ki.background.copy(p0[c][1]).lerp(p0[c+1][1],Wt(i,p0[c][0],p0[c+1][0]));let h=K5.set(n,s+o*.6,r-10.5);sn.target.position.copy(h),sn.position.set(h.x-5.2,h.y+8.4,h.z+18);let u=mn.s(i)*(Ze?i<1?.74:.8:1),d=i>.98&&i<1.92,f=Hi.group;Il+=e*mn.spd(i);let m=Be(Wt(i,.72,1)),x=Be(Wt(i,1.84,2.02));if(i<2.02){let E=i<1?te(0,-3.0000000000000004,m):r-6.4;f.position.set(te(Math.sin(i*9)*1.05*m,mn.x(i)*(Ze?.5:1),x),te(Math.sin(t*.9)*.05+(Math.sin(i*7.5)*.45+.1)*m,mn.y(i),x),te(E,mn.z(i),x))}else{let E=Ze?Ee(mn.x(i)-n,-1.7,1.7)*(i>6.5?1:.95):mn.x(i)-n;f.position.set(n+E+Math.sin(t*.7)*.08,mn.y(i)-(Ze?.95*Wt(i,2.7,2.78)*(1-Wt(i,2.93,3.02)):0)+Math.sin(t*1.1)*.07,mn.z(i))}let _=Be(Wt(i,6.8,6.92));_>0&&(za.copy(g0.pin).applyMatrix4(g0.tw.matrixWorld),za.y+=.12+(1-_)*1.4+Math.sin(t*1.6)*.03,za.z+=.25,f.position.lerp(za,_)),f.scale.setScalar(u);let g=1-Sn(Wt(i,.1,.3));f.rotation.set(mn.tilt(i)+Math.sin(t*.8)*.07*g,Math.sin(t*.55)*.32*g+(d?Math.cos(i*9)*.3:0)+nn.x*.25*(i<.9?1:.3)+_*Math.sin(t)*.4,mn.roll(i)+Math.sin(t*.7)*.04+(d?-Math.cos(i*9)*.32:0)+.18*g),Hi.set(mn.u(i));let M=mn.amp(i);if(Hi.pose(mn.open(i)+M*(.5+.5*Math.sin(Il)),M*.4*Math.cos(Il)+.1*Math.min(1,Hi.u*2)),wu(gr.wall,i,Ze),mr.update(i,t,hn,Ze),ka.update(i,t,Ze),Ha.update(i,t),g0.update(i,t,Ze),gr.wall.visible=i>2.7,i>4&&i<5&&!Ze){Lu.setFromCamera(nn.n||Q5,hn);let E=Lu.intersectObjects(ns.cards.filter(w=>w.visible),!0)[0];_i=E?E.object.userData.i??E.object.parent.userData.i:-1,document.documentElement.style.cursor=_i>=0?"pointer":""}else _i>=0&&(_i=-1,document.documentElement.style.cursor="");ns.update(i,t,Ze,_i),bn.render(ki,hn)}var Q5=new it(9,9),Tu=-1,Au=-1;function Uu(i){for(let n of z5){let s=i>=n.a&&i<=n.b;s!==n.on&&(n.on=s,n.e.classList.toggle("on",s)),n.e.classList.toggle("past",i>n.b)}let t=i<.98?0:i<1.98?1:i<3.03?2:i<4.03?3:i<5.01?4:i<6?5:i<6.53?6:7;t!==Au&&(Au=t,document.body.dataset.s=t,k5.forEach((n,s)=>n.classList.toggle("cur",s===t-2)));let e=Math.round(Wt(i,4.16,4.92)*(c0.length-1));if(e!==Tu){Tu=e;let n=c0[e];Pl.href=n.u,Pl.setAttribute("aria-label","\u770B\u9019\u500B\u7CFB\u5217\uFF1A"+n.l.join("")),Cu.forEach((s,r)=>s.classList.toggle("cur",r===e))}if(i>4.9&&i<6.05){let n=j5(Wt(i,5.09,5.88)),s=-n*Iu;Va.style.transform=`translate3d(${s}px,0,0)`;let r=1-Be(Wt(i,5,5.12));Wa.forEach((o,a)=>{let l=o.offsetLeft+o.offsetWidth/2+s+Va.offsetLeft,c=Ee((l-An/2)/An,-1.2,1.2);o.style.transform=Ga?"":`translate3d(0,${(r*(260+a*70)+Math.abs(c)*18).toFixed(1)}px,${(-Math.abs(c)*190).toFixed(1)}px) rotateY(${(-c*34).toFixed(2)}deg) rotateZ(${(c*2.4+r*(a%2?9:-9)).toFixed(2)}deg)`})}}var j5=i=>i;addEventListener("resize",()=>{let i=un;Ol(),Gi&&(Gi.resize(),Math.abs(Fl(scrollY)-i)>.05&&Gi.scrollTo(Xa(i),{immediate:!0}))});addEventListener("pointermove",i=>{i.pointerType!=="touch"&&(nn.tx=i.clientX/An*2-1,nn.ty=-(i.clientY/ri*2-1),(nn.n||=new it).set(nn.tx,nn.ty))},{passive:!0});addEventListener("click",i=>{Ze||un<4||un>5||_i<0||i.target.closest("a,button")||(_i===ns.active?Pl.click():xr(4.16+.76*_i/(c0.length-1),{duration:.9}))});Cu.forEach((i,t)=>i.addEventListener("mouseenter",()=>{_i=t}));window.__pa={go:xr,dbg:()=>({renderer:bn,sun:sn,setQ:pr,ql:We,forest:mr,finale:g0,bf:Hi,BG:p0,wall:gr.wall}),set:i=>{qa=i,i!=null&&(un=i)},get T(){return un},info:()=>({T:un,q:m0,PR:Ul,calls:bn.info.render.calls,tris:bn.info.render.triangles}),shot(i,t=2){qa=i,un=i,Dl=t,Uu(i),Nu(i,t,.016),bn.render(ki,hn)}};gr();})();
