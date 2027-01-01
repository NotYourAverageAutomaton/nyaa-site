// what stands below the first screen fades in as it comes up; the arrow goes as the first of it comes. No script, or less motion asked for: everything simply stands there
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const parts=[...document.querySelectorAll('.work>a')],arrow=document.querySelector('.down');let raf=0;
  const show=()=>{raf=0;const h=innerHeight,tops=parts.map(a=>a.getBoundingClientRect().top);
    tops.forEach((y,i)=>{const p=Math.max(0,Math.min(1,(h*.94-y)/(h*.34)));parts[i].style.opacity=p;if(!i)arrow.style.opacity=1-p})};
  const ask=()=>{raf||(raf=requestAnimationFrame(show))};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
  addEventListener('focusin',e=>{const a=e.target.closest('.work>a');if(a)a.scrollIntoView({block:'nearest'})});
  addEventListener('beforeprint',()=>parts.forEach(a=>a.style.opacity=1));show()}
