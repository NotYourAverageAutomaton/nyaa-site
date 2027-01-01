// every dot is one target a body reached; one row is one run. dots.bin: 120 counts, then the game ticks, row by row (16 bit)
// 4 groups of 30 rows: two networks and a simple corrector with the new method, a wide gap, the liquid network with the old. The dots come on from left to right, once, when the picture is in view
export function read(buf,rows=120){const v=new DataView(buf),n=[];let o=0,sum=0;for(let i=0;i<rows;i++,o+=2){n.push(v.getUint16(o,true));sum+=n[i]}if(buf.byteLength!==2*(rows+sum))throw Error('dots.bin: '+buf.byteLength+' bytes for '+sum+' dots');
  return n.map(k=>{const r=[];for(let j=0;j<k;j++,o+=2)r.push(v.getUint16(o,true));return r})}
export const TOP=.36,LOW=.43,ROW=TOP/90,RL=LOW/30;                                        // parts of the height
export const rowY=(i,h)=>i<90?h*ROW*(i+.5):h*(1-LOW+RL*(i-90+.5));
export function clock(s){return s<.8?s/.8*1000:s<1.3?1000+(s-.8)/.5*12000:Math.min(60000,13000+(s-1.3)/5*47000)}   // only how fast the dots appear, never where: the first 50 seconds of the game in .8 s, the ten minutes in which almost nothing comes in .5 s, the rest in 5 s
export async function start(cv,url='dots.bin'){const runs=read(await(await fetch(url)).arrayBuffer()),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)');let w,h,z,at=[],done=-1,t0=0;
  const size=()=>{z=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*z;cv.height=h*z;g.setTransform(z,0,0,z,0,0);g.globalCompositeOperation='lighter';at=runs.map(()=>0);g.fillStyle='rgba(243,239,232,.10)';for(let i=0;i<runs.length;i++)g.fillRect(10,Math.round(rowY(i,h)*z)/z,w-20,1/z);paint(done)};   // a faint line for every run, or nobody sees the 90 in the dark
  const paint=to=>{for(let i=0;i<runs.length;i++){const r=i<90?1.5:Math.max(.8,Math.min(h*RL*.24,2.6));const y=rowY(i,h),q=runs[i],few=i<90;for(let k=at[i];k<q.length&&q[k]<=to;k++){const x=q[k]/60000*(w-20)+10;
      if(few){g.fillStyle='rgba(255,226,184,.16)';g.beginPath();g.arc(x,y,r*3.2,0,7);g.fill()}   // the few in the upper part get a glow, or nobody finds them; their number and place are the data's
      g.globalCompositeOperation=few?'lighter':'source-over';g.fillStyle=few?'#fff0d8':'rgba(255,170,84,.85)';g.beginPath();g.arc(x,y,few?r*1.15:r,0,7);g.fill();at[i]=k+1}}done=Math.max(done,to)};
  const frame=n=>{t0=t0||n;const to=clock((n-t0)/1000);paint(to);if(to<60000)requestAnimationFrame(frame)};
  size();addEventListener('resize',()=>{if(cv.clientWidth!==w||cv.clientHeight!==h)size()});
  if(calm.matches){paint(60000);return}new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();requestAnimationFrame(frame)}},{threshold:.45}).observe(cv)}
