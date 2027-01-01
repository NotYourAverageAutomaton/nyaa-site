// the line at the top hands its words to the guide's own field; nothing is sent, that takes the visitor's own click (and a key)
document.addEventListener('lab-ask',e=>{try{sessionStorage.setItem('nyaa-question',e.detail)}catch(x){}const i=document.querySelector('#ns-input');if(i&&!i.closest('[data-turn-active="true"]')){i.value=e.detail;i.focus()}});
