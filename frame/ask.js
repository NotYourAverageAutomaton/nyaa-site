(()=>{const D=[...document.querySelectorAll('.ask-try')],calm=matchMedia('(prefers-reduced-motion: reduce)').matches,to=e=>e.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
const open=i=>{D.forEach((d,k)=>d.open=k===i);to(D[i]);D[i].querySelector('summary').focus({preventScroll:true})};
document.getElementById('four').addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();open(+a.dataset.n)}});
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const s=document.getElementById('q').value.trim();if(!s)return;const same=D.findIndex(d=>d.querySelector('summary').textContent.trim().toLowerCase()===s.toLowerCase());if(same>=0)return open(same);
/* PLEX: hand the words to the guide here, the way its data-ask buttons do. Nothing is sent before a key is set */ document.dispatchEvent(new CustomEvent('lab-ask',{detail:s}));to(document.getElementById('assistant'))})})()
