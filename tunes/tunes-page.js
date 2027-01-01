"use strict";
const $=i=>document.getElementById(i),ui={wish:$("wish"),go:$("go"),more:$("more"),save:$("save"),said:$("said")};
let ac,cur=null,pre=null,job=0,worker,srcs=[],timer;
// The worker writes the piece half a second at a time (src/writer.js); if there is no worker, the page does the same in small steps.
// SWITCH: <html data-worker="tunes-worker.js"> starts that file, which lies beside the page; without the attribute the page makes its worker out of its own text (blob:).
const own=writer(m=>got(m)),local=(...a)=>a.length?setTimeout(()=>own(...a),30):own(),FILE=document.documentElement.dataset.worker;
const tell=(...a)=>{if(worker===undefined)warm();worker?worker.postMessage(a):local(...a)};
function warm(){try{worker=new Worker(FILE||URL.createObjectURL(new Blob([$("engine").textContent+";work()"],{type:"text/javascript"})));worker.onmessage=e=>got(e.data);worker.onerror=e=>{e.preventDefault();worker=null;pre=null;if(cur&&!cur.c.length)local(cur.j,cur.w,cur.s,1e9)}}catch(e){worker=null}}
const fresh=(w,s,cap)=>{const c={j:++job,w,s,c:[],n:0,on:false,next:0,at:null,gaps:0};tell(c.j,w,s,cap);return c},typed=()=>ui.wish.value.trim()||ui.wish.placeholder,full=c=>c&&c.n&&c.c.length==c.n;
// while nothing else is being written: the opening of the tune that is likely to be asked for next
function ahead(){if(cur&&!full(cur))return;const w=typed(),s=cur&&w==cur.w?cur.s+1:1;if(pre&&pre.w==w&&pre.s==s)return;pre=fresh(w,s,10)}
const NAME={felt:"a felt piano",drift:"slow pads and glass",chip:"an old game console",growl:"a heavy bass",pluck:"plucked strings and a thumb piano",neon:"synths and drums",lofi:"an electric piano and brushes",epic:"strings, horns and big drums"};
function words(p){const s=p.s,o=[{slow:"slow",middle:"medium speed",fast:"fast"}[p.tempo]];if(p.drop!="none")o.push(p.drop=="early"?"the beat comes in early":"the beat comes in late");if(p.shape=="swelling")o.push("it grows");if(p.length!="normal")o.push(p.length);o.push(NAME[p.world]);
 return s.R.why.length||s.bpm||s.sec?"The bright words set the mood: "+o.join(", ")+". The rest is partly chance: press \u201cTry another\u201d for a new tune.":"I didn\u2019t know these words, so this one is a guess: "+o.join(", ")+". Pick a few words to steer it."}
const playing=()=>!!(cur&&cur.on);
function halt(){for(const s of srcs)try{s.onended=null;s.stop()}catch(e){}srcs=[];if(cur)cur.on=false;ui.go.textContent=cur?"Play again":"Play"}
// each half second starts exactly where the last one ends, on the clock of the sound card
function put(ctx,c,i,at){const b=ctx.createBuffer(2,HALF,SR);b.copyToChannel(c.c[i][0],0);b.copyToChannel(c.c[i][1],1);const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start((at+i*HALF)/SR);return s}
function feed(){const c=cur;if(!c||!c.on||!c.c.length)return;if(c.at==null){c.at=Math.ceil((ac.currentTime+.06)*SR);c.first=performance.now()}
 for(;c.next<c.c.length;c.next++){const due=(c.at+c.next*HALF)/SR,late=ac.currentTime+.01-due;if(late>0){c.at+=Math.ceil((late+.25)*SR);c.gaps++}const s=put(ac,c,c.next,c.at);srcs.push(s);if(c.next==c.n-1)s.onended=()=>{if(cur==c){srcs=[];c.on=false;ui.go.textContent="Play again"}}}}
function start(){halt();Object.assign(cur,{on:true,next:0,at:null,gaps:0});ui.go.textContent="Stop";feed()}
function got(m){const c=cur&&m.j==cur.j?cur:pre&&m.j==pre.j?pre:null;if(!c)return;if(m.bad){if(c==pre){pre=null;return}cur=null;ui.go.textContent="Play";ui.said.textContent="That did not work on this device: "+m.bad;return}
 if(m.p)Object.assign(c,{p:m.p,n:m.n,notes:m.notes});c.c.push(m.x);if(c==cur){feed();if(full(c)){ui.save.disabled=false;ahead()}}}
function play(next){
 const w=typed();if(!ui.wish.value.trim())ui.wish.value=w;
 if(!ac){const A=window.AudioContext||window.webkitAudioContext;try{ac=new A({sampleRate:SR})}catch(e){ac=new A()}}ac.resume();
 if(cur&&w==cur.w&&!next){start();return}
 const s=cur&&w==cur.w?cur.s+1:1;halt();ui.wish.blur();
 if(pre&&pre.w==w&&pre.s==s){cur=pre;tell()}else cur=fresh(w,s,1e9);
 pre=null;cur.tap=performance.now();ui.more.disabled=false;ui.save.disabled=true;ui.said.textContent=words(plan(w,s));start()}
ui.go.onclick=()=>playing()?halt():play();
ui.more.onclick=()=>play(true);
ui.wish.oninput=()=>{if(ui.wish.value.includes("\n"))ui.wish.value=ui.wish.value.replace(/\n/g," ");if(!playing())ui.go.textContent=cur&&typed()==cur.w?"Play again":"Play";clearTimeout(timer);timer=setTimeout(ahead,350)};
ui.wish.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();play()}};
ui.save.onclick=()=>{if(!cur||cur.c.length<cur.n)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([wav(join(cur.c))],{type:"audio/wav"}));const d=new Date(),z=n=>String(n).padStart(2,"0");a.download=`NizBot-Tune-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.wav`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
setTimeout(ahead,50);
try{const h=decodeURIComponent(location.hash.slice(1)).slice(0,200).trim();if(h){ui.wish.value=h;ui.wish.dispatchEvent(new Event("input",{bubbles:true}))}}catch(e){}
