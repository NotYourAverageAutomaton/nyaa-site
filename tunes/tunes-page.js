"use strict";
const $=i=>document.getElementById(i),ui={wish:$("wish"),go:$("go"),more:$("more"),save:$("save"),said:$("said")};
// recordings of real instruments, one small file a note, fetched only after Play and only those the song needs
const NOTES=document.documentElement.dataset.notes||"notes/";let dec;
async function note(n){for(let k=0;;k++)try{const q=await fetch(NOTES+n+".mp3");if(!q.ok)throw 0;dec??=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,SR);const b=await q.arrayBuffer();return(await new Promise((ok,no)=>{const p=dec.decodeAudioData(b,ok,no);p&&p.catch(no)})).getChannelData(0).slice()}catch(e){if(k>1)throw e;await new Promise(f=>setTimeout(f,400<<k))}}
async function fetchNotes(c,need){if(c==cur)ui.said.textContent="The musicians are getting ready.";const got_={};try{await Promise.all(need.map(async n=>{got_[n]=await note(n)}))}catch(e){if(c==cur){cur=null;halt();ui.go.textContent="Play";ui.said.textContent="The instruments didn\u2019t load. Check your connection and press Play again."}else if(c==pre)pre=null;return}tell("notes",got_)}
let ac,cur=null,pre=null,job=0,worker,srcs=[],timer;
// The worker writes the piece half a second at a time (src/writer.js); if there is no worker, the page does the same in small steps.
// SWITCH: <html data-worker="tunes-worker.js"> starts that file, which lies beside the page; without the attribute the page makes its worker out of its own text (blob:).
const own=writer(m=>got(m)),local=(...a)=>a.length?setTimeout(()=>own(...a),30):own(),FILE=document.documentElement.dataset.worker;
const tell=(...a)=>{if(worker===undefined)warm();worker?worker.postMessage(a):local(...a)};
function warm(){try{worker=new Worker(FILE||URL.createObjectURL(new Blob([$("engine").textContent+";work()"],{type:"text/javascript"})));worker.onmessage=e=>got(e.data);worker.onerror=e=>{e.preventDefault();worker=null;pre=null;if(cur&&!cur.c.length)local(cur.j,cur.w,cur.s,1e9)}}catch(e){worker=null}}
const fresh=(w,s,cap)=>{const c={j:++job,w,s,c:[],n:0,on:false,next:0,at:null,gaps:0};tell(c.j,w,s,cap);return c},typed=()=>ui.wish.value.trim()||ui.wish.placeholder,full=c=>c&&c.n&&c.c.length==c.n;
// while nothing else is being written: the opening of the tune that is likely to be asked for next
function ahead(){if(!cur||!full(cur))return;const w=typed(),s=cur&&w==cur.w?cur.s+1:1;if(pre&&pre.w==w&&pre.s==s)return;pre=fresh(w,s,10)}
const NAME={guitM:"guitar",clar:"clarinet",flut:"flute",harpM:"harp",pianoM:"piano",viol:"violin",trum:"trumpet",rockM:"electric guitar",mariM:"marimba",pizzM:"plucked violins",glocM:"bells"};
const who=p=>{const a=[...new Set(p.secs.flatMap(s=>s.who||[]))].map(k=>NAME[k]).filter(Boolean);return a.length?" The tune goes from "+a.join(" to ")+".":""};
// what it heard, as the person wrote it
const ABSENT=/\b(saxophones?|sax|accordions?|banjos?|ukuleles?|cellos?|oboes?|trombones?|harmonicas?|bagpipes?|organs?|synthesi[sz]ers?|synths?|violas?|sitars?|mandolins?)\b/i;
// it listens to these as well, but it doesn't say them back: grief, violence, drugs, faiths, peoples, and two words that only look like "rap" and "bone"
const HUSH=/\b(african|agony|alzheimer|alzheimers|american|anguish|anxiety|anxious|artillery|ashes|assault|asylum|autopsies|autopsy|axe|bankrupt|battlefield|beer|beggar|bereaved|bleed|bleeding|blood|blooded|bloody|bomb|bomber|bombing|boner|buddha|buddhism|buddhist|bullet|bullied|bully|bullying|burial|butcher|butchered|cancer|cannibal|captive|carnage|cathedral|cemeteries|cemetery|chapel|church|churches|cigarette|coffin|coma|concentration|corpse|crack|dagger|dead|deadliest|deadly|death|deathbed|dementia|depressed|depressing|depression|die|died|dies|divorce|divorced|dwarf|dying|ecstasies|ecstasy|eulogy|evicted|execution|executioner|famine|foreigner|funeral|gallows|gallowses|grave|graveyard|grenade|grief|grieving|guillotine|gun|hanging|hearse|heartbroken|hell|help|homeless|hospice|hostage|hunger|illness|imam|infected|infection|insane|insanity|invasion|irish|kidnap|kidnapped|kill|killed|killer|killing|knife|knives|landmine|massacre|minstrel|missile|monk|morgue|mosque|mourning|murder|murderer|noose|nuke|nun|obituary|orphan|pain|painful|pandemic|pastor|plague|poison|pope|poverty|priest|prison|prisoner|psycho|rabbi|ransom|rapes|raping|refugee|requiem|riot|savage|sexy|shooting|shrine|slaughter|slave|sniper|starving|stillborn|suffering|surgery|swinger|sword|temple|terror|terrorist|tomb|torture|tragedies|tragedy|tumor|ugly|vicar|victim|virus|war|warfare|weapon|whiskey|whisky|widow|wine|wounded)(s|es|ed|ing|er|ers)?\b/i;
const list=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
// and they don't shine in the sentence either. A phrase goes dark as a whole. The music stays the same
{const plain=tune;tune=(...a)=>{const x=plain(...a);if(x)x.words.reduceRight((after,w)=>{const q=HUSH.test(w.phrase?x.sentence.slice(...w.phrase):w.text)||after&&w.helps;if(q)w.sets={},w.helps=null;return q},false);return x}}
// a color beside an animal that isn't its own color, a color of people, or a people or a faith in the sentence: the tune plays, and nothing is said back
const HUES="(?:black|white|brown|yellow|red|tan|dark|colou?red)",BEAST="(?:monkey|ape|gorilla|chimp|chimpanzee|orangutan|baboon|pig|hog|swine|dog|cat|rat|mouse|mice|cow|goat|sheep|donkey|mule|horse|bear|snake|worm|bug|insect|roach|cockroach|animal|beast|bird|crow|chicken|frog|fish|lion|tiger|wolf|wolves|fox|elephant|hippo|whale|rabbit|bunny|duck|spider|lizard|dinosaur|dragon|monster)(?:s|es)?";
const MUTE=t=>{t=t.toLowerCase().replace(/[^a-z]+/g," ");const own=t.replace(new RegExp("\\b(?:"+HUES+" (?:and )?)+(?:(?:little|big|old|small) )?(?=(?:"+BEAST+"|forest|woods|roof|night|road|street|car|truck|train|boat|sky|sea|ocean|river|lake|room|house|barn|castle|cave|rain|snow|clouds?|moon|sun|sunset|hat|noise|hole|submarine|flowers?|leaves|balloon|guitar|piano)\\b)","g"),"");
 return/\b(blacks|whites|browns|yellows|reds|tans|darkies|coloreds|blackz|blaks)\b/.test(t)||new RegExp("\\b"+HUES+"\\b").test(own)&&new RegExp("\\b"+BEAST+"\\b").test(t)||new RegExp("\\b"+HUES+" (?:[a-z]+ )?(?:people|person|folks?|m[ae]n|wom[ae]n|boys?|girls?|guys?|kids?|child|children|skin|skinned|race|lad(?:y|ies)|faces?|lips|ones?)\\b").test(t)||/\b(jew|jewish|muslim|moslem|islamic|christian|catholic|protestant|mormon|hindu|sikh|buddhist|atheist|african|asian|arab|arabic|arabian|mexican|chinese|japanese|korean|vietnamese|indian|pakistani|american|latino|latina|hispanic|gyps(?:y|ie)|romani|eskimo|turk|turkish|russian|polish|german|french|italian|irish|jamaican|haitian|nigerian|israeli|palestinian|iranian|iraqi|syrian|afghan|somali)s?\b/.test(t)};
function heard(p){const t=p.wish;if(MUTE(t))return[];return[...new Set(p.s.R.why.map(k=>{const no=k.startsWith("not "),q=no?k.slice(4):k,m=t.match(new RegExp("(^|[^a-z0-9])("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"[a-z]{0,3})(?![a-z0-9])","i"));return(no?named("no "+q).no.size?"no ":"not ":"")+(m?m[2].toLowerCase():q)}))].filter(k=>!ABSENT.test(k)&&!HUSH.test(k.replace(/^(no|not) /,"")))}
function words(p){const s=p.s,h=heard(p),x=p.wish.match(ABSENT),o=[{slow:"A slow tune",middle:"A tune at medium speed",fast:"A fast tune"}[p.tempo]];if(p.drop!="none"&&!named(p.wish).no.has("kick"))o.push(p.drop=="early"?"the beat comes in early":"the beat comes in late");if(p.shape=="swelling")o.push("it grows");if(p.length!="normal")o.push(p.length);
 return(h.length?"I heard: "+list(h)+". ":s.bpm||s.sec||s.R.why.length?"":"I didn\u2019t know these words, so this is a guess. ")+o.join(", ")+"."+(x?" There\u2019s no "+x[0].toLowerCase().replace(/^sax$/,"saxophone").replace(/s$/,"")+" here yet, somebody else plays.":"")}
const playing=()=>!!(cur&&cur.on);
function halt(){for(const s of srcs)try{s.onended=null;s.stop()}catch(e){}srcs=[];if(cur)cur.on=false;ui.go.textContent=cur?"Play again":"Play"}
// each half second starts exactly where the last one ends, on the clock of the sound card
function put(ctx,c,i,at){const b=ctx.createBuffer(2,HALF,SR);b.copyToChannel(c.c[i][0],0);b.copyToChannel(c.c[i][1],1);const s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start((at+i*HALF)/SR);return s}
function feed(){const c=cur;if(!c||!c.on||!c.c.length)return;if(c.at==null){c.at=Math.ceil((ac.currentTime+.06)*SR);c.first=performance.now()}
 for(;c.next<c.c.length;c.next++){const due=(c.at+c.next*HALF)/SR,late=ac.currentTime+.01-due;if(late>0){c.at+=Math.ceil((late+.25)*SR);c.gaps++}const s=put(ac,c,c.next,c.at);srcs.push(s);if(c.next==c.n-1)s.onended=()=>{if(cur==c){srcs=[];c.on=false;ui.go.textContent="Play again"}}}}
function start(){halt();Object.assign(cur,{on:true,next:0,at:null,gaps:0});ui.go.textContent="Stop";feed()}
function got(m){const c=cur&&m.j==cur.j?cur:pre&&m.j==pre.j?pre:null;if(!c)return;if(m.bad){if(c==pre){pre=null;return}cur=null;ui.go.textContent="Play";ui.said.textContent="That did not work on this device: "+m.bad;return}
 if(m.need){fetchNotes(c,m.need);return}if(m.p){Object.assign(c,{p:m.p,n:m.n,notes:m.notes,players:m.players})}if(c==cur&&!c.told&&c.p){c.told=1;ui.said.textContent=words(c.p)+(c.p.secs.flatMap(s=>s.who||[]).every((x,i,a)=>x==a[0])?"":who(c.p))}c.c.push(m.x);if(c==cur){feed();if(full(c)){ui.save.disabled=false;ahead()}}}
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
