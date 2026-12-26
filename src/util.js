export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const seg=(t,a,b)=>clamp((t-a)/(b-a));
export const smooth=t=>t*t*(3-2*t);
export const smoother=t=>t*t*t*(t*(t*6-15)+10);
export const outBack=(t,s=1.4)=>{t-=1;return t*t*((s+1)*t+s)+1};
export const outCubic=t=>1-Math.pow(1-t,3);
export const inCubic=t=>t*t*t;
/* 固定亂數：每次開頁構圖一致 */
export function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* 單調三次內插（Fritsch–Carlson）：鏡頭軌道滑順、不過衝，相同數值之間自然停住 */
export function track(keys){
  const x=keys.map(k=>k[0]),y=keys.map(k=>k[1]),n=x.length,d=[],m=new Array(n);
  for(let i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);
  m[0]=0;m[n-1]=0;
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(()=>{const h0=x[i]-x[i-1],h1=x[i+1]-x[i],w1=2*h1+h0,w2=h1+2*h0;return(w1+w2)/(w1/d[i-1]+w2/d[i])})();
  return t=>{
    if(t<=x[0])return y[0]; if(t>=x[n-1])return y[n-1];
    let i=0;while(t>x[i+1])i++;
    const h=x[i+1]-x[i],s=(t-x[i])/h,s2=s*s,s3=s2*s;
    return(2*s3-3*s2+1)*y[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*y[i+1]+(s3-s2)*h*m[i+1];
  };
}
