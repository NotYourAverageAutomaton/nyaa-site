"use strict";
importScripts(new URLSearchParams(location.search).get("engine") || "/tunes/tunes-engine.js");
// real notes (VSCO 2 Community Edition and FreePats, both CC0): name -> [{m, x}], trimmed, tuned to the cent, equally loud
const BANK={},PITCH=Object.fromEntries("bass-C1:35.93 bass-E2:52.01 bass-G0:31.01 bells-C5:84.12 bells-C6:96.15 clarinet-D3:62.03 clarinet-D4:74.04 flute-A4:81.00 flute-C4:71.97 flute-E5:88.06 guitar-A2:45.03 guitar-A4:69.04 guitar-B3:59.14 guitar-D3:50.05 guitar-E2:39.99 guitar-E4:64.00 guitar-G3:55.05 harp-B3:58.87 harp-C3:47.97 harp-C5:71.89 harp-D2:37.93 harp-D4:61.87 marimba-C2:48.02 marimba-C4:72.04 marimba-G2:54.99 marimba-G4:78.98 rockguitar-A2:45.03 rockguitar-B3:59.00 rockguitar-C5:71.99 rockguitar-E2:40.01 rockguitar-E3:52.03 rockguitar-E4:63.99 strings-D3:61.93 strings-G4:79.02 trumpet-C5:84.09 trumpet-D4:74.03 trumpet-F3:65.00 trumpet-long-D4:74.08 tuba-As2:57.99 tuba-D2:49.95 tuba-F1:41.15".split(" ").map(s=>{const[k,v]=s.split(":");return[k,+v]}));
function bankAdd(name,x,hz0){let pk=0;for(const v of x)pk=Math.max(pk,Math.abs(v));let s=0;while(s<x.length&&Math.abs(x[s])<pk*.03)s++;s=Math.max(0,s-60);x=x.slice(s);let hz=hz0;
 if(hz0&&!PITCH[name]){const N=Math.min(32768,x.length-1500),o=1500;let b=-1;for(let c=-30;c<=30;c+=1){const f=hz0*2**(c/1200);let e=0;for(const h of[1,2,3,4]){if(f*h>9000)break;const w=TAU*f*h/SR,k=2*Math.cos(w);let p=0,q=0;for(let i=0;i<N;i++){const t=x[o+i]*(.5-.5*Math.cos(TAU*i/N))+k*p-q;q=p;p=t}e+=Math.sqrt(Math.max(0,p*p+q*q-k*p*q))/h}if(e>b){b=e;hz=f}}}
 norm(x);const g=name.replace(/-[A-G]s?\d$/,"");(BANK[g]??=[]).push({m:PITCH[name]??(hz0?69+12*Math.log2(hz/440):0),x});return hz0?1200*Math.log2(hz/hz0):0}
function real(g,m,sec,v){const a=BANK[g];let z=a[0];for(const q of a)if(Math.abs(q.m-m)<Math.abs(z.m-m))z=q;const r=m?2**((m-z.m)/12):1,rel=.16,n=Math.min(Math.floor((z.x.length-2)/r),Math.round((sec+rel)*SR)),b=F(n),R=Math.min(n,Math.round(rel*SR));for(let i=0;i<n;i++){const p=i*r,j=Math.floor(p),f=p-j,e=n-i;b[i]=(z.x[j]*(1-f)+z.x[j+1]*f)*(e<R?(e/R)**1.5:1)}
 return v<.6&&m?lp1(b,2500+6000*v):b}
/* THE FIRST ONE IN LEADS. Its word decides tempo, groove, key, chords and one short tune. Everybody after it plays FROM that tune.
   Needs tunes-engine.js in front (rng, PROG, bestTune, voice, TV, HV, DR, makeRoom). Same words, same order, same song. */
const DBV=x=>Math.pow(10,x/20);
// four feels, written by hand. 16 steps a bar, 12 in the lullaby. k kick, s snare, h hat, x extra; digits = how hard
const FEEL={
 porch:{M:16,bpm:[98,112],mode:["maj","maj","min"],dens:1,swing:.16,room:[1.1,5000],bass:["ubass",[[0,3,0],[6,2,0],[8,3,7],[14,2,"n"]],[[0,4,0],[8,4,7],[12,2,12],[14,2,"n"]]],
  drum:{lkick:"8.....5.7.......",brush:"....7.......8...",shaker:"5.3.6.3.5.3.6.35",hhigh:"..........3..4.."},pluck:"roll",lead:"nylonR",tg:70},
 disco:{M:16,bpm:[114,121],mode:["min","min","maj"],dens:1,swing:.04,room:[1.2,5600],bass:["ubass",[[0,1.6,0],[2,1.6,12],[4,1.6,0],[6,1.6,12],[8,1.6,0],[10,1.6,12],[12,1.6,0],[14,1.6,12]],[[0,2,0],[3,1,0],[4,2,12],[7,1,7],[8,2,0],[11,1,0],[12,2,12],[14,2,"n"]]],
  drum:{kick:"9...9...9...9...",clap:"....8.......8...",hat:"4.8.4.8.4.8.4.84",hlow:"...4......5....."},pluck:"chop",lead:"pianoR",tg:72},
 lullaby:{M:12,bpm:[78,90],mode:["maj","maj","min"],dens:0,swing:0,room:[2.2,4200],bass:["ubass",[[0,10,0]],[[0,6,0],[8,4,7]]],
  drum:{skick:"6...........",brush:"....3...4...",shaker:"..2...2...2."},pluck:"waltz",lead:"hum",tg:69},
 stomp:{M:16,bpm:[126,140],mode:["min"],dens:1,swing:.03,room:[1.5,5000],bass:["growl",[[0,3,0],[3,2,0],[6,4,0],[11,1.6,0],[13,3,7]],[[0,2,0],[2,2,0],[4,4,12],[10,2,7],[12,4,0]]],
  drum:{taiko:"9.....6.8.......",gsnare:"....9.......9...",tom:"..........4.5.67",hlow:"5.3.5.3.5.3.5.3."},pluck:"drive",lead:"horn",tg:66}};
const FEEL_OF={sleepy:"lullaby",sad:"lullaby",ghost:"lullaby",frozen:"lullaby",tiny:"porch",happy:"porch",silly:"porch",shy:"porch",golden:"disco",disco:"disco",dancing:"disco",flaming:"stomp",angry:"stomp",giant:"stomp",scared:"stomp"};
function song(word,hint){
 const w=word.toLowerCase().trim().split(/\s+/),r=rng("leader "+w.join(" ")),name=w.map(x=>FEEL_OF[x]).find(Boolean)||FEEL_OF[hint]||r.p(["porch","disco","porch","stomp","lullaby"]),f=FEEL[name],mode=r.p(f.mode),M=f.M;
 const bpm=r.i(...f.bpm),key=r.i(-4,5),pool=PROG[mode],[o,c]=r.p(name=="stomp"?pool.A.concat(pool.dark):pool.A.concat(pool.dor)).split("|").map(P).map(a=>a.map(n=>chordOf(mode,n,name=="lullaby"||name=="disco"?1:0)));
 let T=bestTune(r,M,mode,o,c,f.dens,r.p([0,2,4]));const ch=[...o,...c],K=48+key,all=[...T.a,...T.b],mean=all.reduce((s,n)=>s+n.p,0)/all.length+K,sh=12*Math.round((f.tg-mean)/12);
 const tune=[...T.a,...T.b.map(n=>({...n,t:n.t+4*M,b:n.b+4}))].map((n,i,a)=>({t:n.t,d:Math.min(n.d,(a[i+1]?a[i+1].t:8*M)-n.t),p:K+sh+n.p,b:n.b,strong:n.strong}));
 // the breath: in the last bar everybody lets go a quarter early
 const end=8*M-2;for(const n of tune)n.d=Math.min(n.d,end-n.t);
 return{word,name,f,mode,bpm,M,key:K,ch,tune:tune.filter(n=>n.d>.5),step:60/bpm/4,bars:8,r,names:ch.map(x=>x.name).join(" ")}}
// ---- what each place makes out of the leader's tune: [step, length, pitch or drum, loud, instrument, pan]
// where the leader lets go for four steps or more: [from, to, the note before]
const breaks=S=>S.tune.map((n,k)=>[n.t+n.d,S.tune[k+1]?.t??8*S.M-2,n]).filter(z=>z[1]-z[0]>=4);
const PLACE={
 tune:(S,i)=>S.tune.map(n=>[n.t,n.d,n.p,.72+.14*(n.t%S.M==0)+.06*!!n.strong,i||S.f.lead,0]),
 // the second voice sings along under it and answers in the gaps
 second:(S,i)=>{const o=[];for(const[k,n]of S.tune.entries()){const c=S.ch[n.b],pcs=c.pcs.map(x=>mod(x+S.key,12));if(n.d>=3||n.strong){let p=n.p-3;while(!pcs.includes(mod(p,12)))p--;o.push([n.t,n.d,p,.5,i,.35])}const e=n.t+n.d,nx=S.tune[k+1]?.t??8*S.M-2;if(nx-e>=4){const m=S.tune.slice(0,3);let t=e+1;for(const q of m){const d=Math.min(q.d,2);if(t+d>nx)break;const c2=S.ch[Math.min(7,Math.floor(t/S.M))],pc=c2.pcs.map(x=>mod(x+S.key,12));let p=q.p+3;while(!pc.includes(mod(p,12)))p++;o.push([t,d,p,.62,i,.35]);t+=d}}}return o},
 bass:(S,i)=>{const o=[],[def,A,Z]=S.f.bass;for(let b=0;b<8;b++){const c=S.ch[b],nx=S.ch[(b+1)%8],root=near(S.key+c.r,33),to=near(S.key+nx.r,33);for(const[x,d,u]of b%4==3?Z:A){if(b==7&&x>=S.M-4)continue;let p=u==="n"?(Math.abs(to-root)<=2?root:to>root?to-2:to+2):root+(u==7?c.q[2]:u);if(u==="n"){const sc=scaleFor(S.mode,c).map(z=>mod(z+S.key,12));while(!sc.includes(mod(p,12)))p+=to>root?1:-1}o.push([b*S.M+x,d,p>45?p-12:p,x?.8:1,i||def,0])}}return o},
 drum:(S)=>{const o=[];for(let b=0;b<8;b++){for(const[k,pat]of Object.entries(S.f.drum))for(let x=0;x<S.M;x++){const v=pat[x];if(v<"1"||v>"9")continue;if(b==7&&x>=S.M-4)continue;o.push([b*S.M+x,1,k,v/9,"dr",{hat:.25,shaker:-.3,brush:.12,hhigh:.3,hlow:-.25,tom:-.3}[k]||0])}
   if(b==3)for(const[j,x]of[S.M-4,S.M-3,S.M-2,S.M-1].entries())o.push([b*S.M+x,1,S.name=="lullaby"?"brush":"tom",(S.name=="lullaby"?.2:.35)+.12*j,"dr",.3-.2*j])}
  for(const n of S.tune)if(n.strong&&n.b%4==0)o.push([n.t,1,S.name=="lullaby"?"shaker":"hhigh",.45,"dr",.3]);return o},          // it marks the tune's own accents
 pluck:(S,i)=>{const o=[];let pv=null;for(let b=0;b<8;b++){const c=S.ch[b];pv=voice(S.key,c,50,pv,3,1);const v=pv,top=v.length-1,put=(x,d,p,g,pan=.3)=>{if(b==7&&x>=S.M-4)return;o.push([b*S.M+x,d,p,g,i||"nylon",pan])};
   if(S.f.pluck=="roll")[[0,0],[2,1],[3,2],[6,1],[8,0],[10,2],[11,1],[14,2]].forEach(([x,k])=>put(x,4,v[Math.min(k,top)],x%8?.55:.8));
   if(S.f.pluck=="waltz")[[0,0],[4,1],[6,2],[8,1],[10,2]].forEach(([x,k])=>put(x,6,v[Math.min(k,top)],x?.45:.7));
   if(S.f.pluck=="chop")[[2,.7],[6,.6],[9,.5],[10,.75],[14,.65]].forEach(([x,g])=>v.forEach((p,k)=>put(x+.07*k,1.3,p+(p<57?12:0),g*.8)));
   if(S.f.pluck=="drive")for(let x=0;x<S.M;x+=2)v.slice(0,2).forEach((p,k)=>put(x+.05*k,1.6,p-(p>58?12:0),x%6?.5:.85))}return o},
 hum:(S,i)=>{const o=[];let pv=null;for(let b=0;b<8;b++){pv=voice(S.key,S.ch[b],52,pv,3,1);pv.forEach((p,k)=>o.push([b*S.M,S.M-(b%4==3?3:.6),p,.6,i||"choir",(k-1)*.5]))}return o},
 bell:(S,i)=>{const o=[];for(const n of S.tune){if(n.d<4)continue;const c=S.ch[n.b],pcs=c.pcs.map(x=>mod(x+S.key,12));let p=n.p+5;for(const k of[2,4]){if(k>=n.d)break;while(!pcs.includes(mod(p,12)))p++;o.push([n.t+k,4,p,.5-.06*k,i||"vibes",.4]);p+=3}}for(const[t,e,n]of breaks(S)){const pcs=S.ch[Math.min(7,Math.floor((t+1)/S.M))].pcs.map(x=>mod(x+S.key,12));let p=n.p+4;while(!pcs.includes(mod(p,12)))p++;o.push([t+1,Math.min(4,e-t-1),p,.55,i||"vibes",.4])}return o.sort((x,y)=>x[0]-y[0])},
 // an electric guitar doesn't pluck chords apart: two strings, root and fifth, pushed along with the beat
 rock:(S,i)=>{const o=[],lull=S.name=="lullaby";for(let b=0;b<8;b++){const c=S.ch[b],r=near(S.key+c.r,40),P=lull?[[0,10,.7]]:b%4==3?[[0,3,.9],[3,3,.7],[6,6,.95]]:[[0,2,.9],[2,1.4,.55],[4,1.4,.6],[6,2,.85],[8,1.4,.55],[10,3.5,.9],[14,1.6,.6]];for(const[x,d,g]of P){if(b==7&&x>=S.M-4)continue;o.push([b*S.M+x,d,r,g,i,.25],[b*S.M+x+.04,d,r+c.q[2],g*.8,i,.25])}}return o}};
// ---- instruments
function held(kind,m,sec,a,rel){const q=Math.round(m/3)*3,keep=NS;NS=rng("pad"+kind+q);const src=padLoop(kind,q);NS=keep;const rate=2**((m-q)/12),n=Math.round((sec+rel)*SR),b=F(n),off=NS()*src.length;for(let i=0;i<n;i++){const x=off+i*rate,j=Math.floor(x),f=x-j,t=i/SR;let g=Math.min(1,t/a);g*=g*(3-2*g);if(t>sec){const z=1-(t-sec)/rel;g*=z*z}b[i]=(src[j%src.length]*(1-f)+src[(j+1)%src.length]*f)*g}return norm(b)}
const LIFT=(b,i,m)=>b;
// real recorded notes wherever we have them (bank.js), without the bank the engine's own strings and wood play
const REAL={ubass:"bass",nylon:"harp",nylonR:"harp",horn:"trumpet",brass:"tuba",kal:"marimba",vibes:"bells",glass:"bells"};
const RDRUM={lkick:["kick",-4],skick:["kick",-9],taiko:["kick",0],kick:0,snare:["snare",-8],gsnare:["snare",-7],hhigh:["claves",-17],hlow:["conga",-11],shaker:["shaker",-16],tom:["conga",-9,-5],brush:["snare",-19]};
const have=i=>typeof BANK!="undefined"&&BANK[i];
function sound(i,m,sec,v,beat){
 {const g=have(i)?i:have(REAL[i])?REAL[i]:0;if(g){if(g=="bells")while(m<80)m+=12;if(g=="flute")while(m<70)m+=12;if(g=="tuba")while(m>62)m-=12;if(/guitar/.test(g)){while(m>75)m-=12;while(m<38)m+=12}return real(g=="trumpet"&&sec>.55&&Math.abs(m-74)<8?"trumpet-long":g,m,sec,v)}}
 if(i=="hum")return held("hum",m,sec,.07,.25);if(i=="choir"||i=="strings")return held(i,m,sec,.35,.5);
 if(i=="growl")return add2(norm(growl(m,sec,"abc"[Math.floor(NS()*3)],beat,true)),norm(HV.sub(m,sec,{})),.6);
 if(i=="ubass")return add2(norm(TV.ubass(m)).slice(0,Math.round((sec+.12)*SR)),norm(HV.sub(m,sec,{})).slice(0,Math.round(sec*SR)),.35);
 if(i=="piano"||i=="pianoR"){const b=piano(m,v,i=="piano"?.85:1.15).slice(0,Math.round((sec+.18)*SR));return tail(norm(b),Math.min(b.length,6000))}
 if(i=="felt")return tail(norm(piano(m,.35,.5)).slice(0,Math.round((sec+.4)*SR)),9000);
 if(TV[i]){const b=norm(TV[i](m,v)).slice(0,Math.round((sec+.35)*SR));return tail(b,Math.min(b.length,7000))}
 return norm(HV[i](m,sec,{vib:1,a:.04}))}
// a mood bends the wave of whoever wears it
const BEND={angry:b=>{const x=b.map(y=>Math.tanh(y*7)*.16);return add2(lp1(Float32Array.from(x),4200),b,.5)},sleepy:b=>{const n=Math.min(b.length,2600);for(let i=0;i<n;i++)b[i]*=i/n;return lp1(b,1500)},frozen:(b,m)=>add2(b,norm(TV.glass(Math.min(96,m+12))),.3),
 golden:(b,m)=>add2(b,norm(TV.vibes(Math.min(96,m+12))),.35),ghost:b=>{for(let i=0;i<b.length;i++)b[i]*=.65+.35*Math.sin(TAU*4.5*i/SR);return lp1(b,2200)},flaming:b=>add2(b,hp1(b.map(y=>y*wn()*1.4),1500),1)};
const OCT={tiny:12,giant:-12};
// one player's loop, its tail already ringing at the start; loudness set after the bending
const WET={tune:.34,second:.38,bass:.04,drum:.12,pluck:.26,rock:.14,hum:.55,bell:.5};
const WANT={tune:-18.5,second:-22.5,bass:-20,drum:-19.5,pluck:-22.5,rock:-21.5,hum:-26,bell:-26};
// nobody leans a half step against a long note of the leader
const kind=(S,place,ev)=>/drum|tune|bass/.test(place)?ev:ev.filter(e=>!S.tune.some(n=>[1,13].includes(Math.abs(n.p-e[2]))&&n.d>=2&&Math.min(n.t+n.d,e[0]+e[1])-Math.max(n.t,e[0])>=1));
function player(S,p){
 NS=rng(p.word+p.place);const mood=(p.word||"").toLowerCase().split(" "),L=Math.round(S.bars*S.M*S.step*SR),o=[F(L),F(L),F(L),F(L)],r=rng("hands"+p.word+p.place),oct=mood.reduce((a,m)=>a+(OCT[m]||0),0);
 const place=p.place,ev=kind(S,place,p.way?way(PLACE[place](S,p.inst),place,p.way,S):PLACE[place](S,p.inst));let n=0;const at=[];const wet=WET[place];
 for(let[x,d,m,v,i,pan]of ev){const odd=Math.floor(x)%2==1?S.f.swing:0,t=(x+odd)*S.step+(/bass/.test(place)?0:(r()-.5)*.011),sec=Math.max(.06,d*S.step*(place=="bass"?.9:.97));v*=1+(r()-.5)*.14;let b;
  if(i=="dr"){const R=RDRUM[m],rr=R&&have(R[0]);b=rr?real(R[0],R[2]?R[2]:0,2,1):tail(norm(DR[m]()),200);const g=rr?R[1]:{kick:0,lkick:-3,skick:-7,taiko:-1,snare:-7,gsnare:-7,clap:-10,brush:-12,hat:-19,shaker:-17,tom:-8,hlow:-12,hhigh:-14}[m];v=DBV(g)*v*v*1.1}
  else{let q=m+oct;if(place=="bass"&&q<28)q+=12;b=Float32Array.from(sound(i,q,sec,v,60/S.bpm));for(const k of mood)if(BEND[k]&&!(i=="rockguitar"&&k=="angry"))b=BEND[k](b,q);v=v*v*1.3}
  at.push([t,sec]);const s=Math.round(t*SR),gl=v*Math.cos((pan+1)*Math.PI/4)*1.41,gr=v*Math.sin((pan+1)*Math.PI/4)*1.41;for(let k=0;k<b.length;k++){const j=((s+k)%L+L)%L,y=b[k]*(k<60?k/60:1);o[0][j]+=y*gl;o[1][j]+=y*gr;o[2][j]+=y*gl*wet;o[3][j]+=y*gr*wet}n++}
 const two=a=>{const b=F(L*2);b.set(a);b.set(a,L);return b},A=two(o[0]),B=two(o[1]);makeRoom(...S.f.room)(two(o[2]),two(o[3]),A,B,.6);const l=A.slice(L),q=B.slice(L),k=kMeter(),E=[];for(let i=0;i+4410<=L;i+=4410)E.push(k(l,q,i,4410));
 let g=DBV((WANT[place])-lufs(E.reduce((a,b)=>a+b,0)/E.length));for(let i=0;i<L;i++){l[i]*=g;q[i]*=g}return{l,r:q,n,ev,at,L}}
// ---- the connector. First, once, when the notes are loaded: {bank:{name:{x:Float32Array at 44100, hz}}}. Without it the computed strings play.
// In: {id, part, seed, made, size, temper, lead:{seed, made, size, temper, part}, plays?}. Out: {id, l, r, rate, beat, len, plays, notes}
// plays, going in: what the sentence asks for ("guitar", "drums", "trumpet" ...), it wins over what the song would have given. Coming out: what really sounds, so the hands hold the right thing.
// notes: [start as it really sounds, length, loudness 0 to 1, pitch, 1 for a big drum, what is hit (drums only), seconds to the next one (for how far the hand swings out)]
// The leader always carries the tune, on the instrument of its own place. Everybody else plays from it.
const SOUND={m:{e:"pianoR",m:"horn",g:"pianoR",j:"vibes",w:"hum",k:"hum",d:"kal",o:"kal",s:"horn",i:"glass",p:"nylonR",f:"hum",l:"nylonR"},
 b:{e:"growl",m:"growl",s:"growl",g:"growl"},k:{e:"pianoR",m:"nylonR",g:"pianoR",j:"kal",d:"kal",o:"kal",s:"kal",i:"vibes",l:"nylonR"},g:{o:"kal",d:"kal",l:"kal",k:"kal",i:"glass"},h:{m:"strings",s:"strings",w:"hum",f:"hum",k:"hum"}};
const ROLE={b:"bass",d:"drum",h:"hum",m:"second",k:"pluck",g:"bell"},ELSE={m:"nylonR",b:"ubass",k:"nylon",g:"vibes",h:"choir"};
const tags=c=>{const s=String(c.size??"").toLowerCase(),n=+c.size;return[/tiny|small|little/.test(s)||n<0?"tiny":/giant|huge|big/.test(s)||n>1?"giant":"",String(c.temper??"").toLowerCase()].filter(x=>x&&x!="none")};
const nameOf=c=>[...tags(c),c.seed,c.made,c.part].join(" ");
PLACE.leadbass=(S,i)=>[...S.tune.map(n=>[n.t,n.d,n.p-(n.p>62?24:12),.9,i,0]),...PLACE.drum(S).filter(e=>/kick|taiko/.test(e[2])).map(e=>[e[0],1,e[2],e[3]*.5,"dr",0])];
PLACE.leaddrum=(S,i)=>[...PLACE.drum(S),...S.tune.map(n=>[n.t,n.d,n.p,.6,"kal",.1])];
Object.assign(WANT,{leadbass:-18.5,leaddrum:-18.5});Object.assign(WET,{leadbass:.08,leaddrum:.16});
// two of one kind never play the same: the seed picks one of three ways
function way(ev,place,k,S){if(!k||place=="drum"&&k==2)return ev;if(k==1){const B=breaks(S);return ev.filter((e,j)=>e[0]%4==0||j%3!=1||B.some(z=>e[0]>=z[0]&&e[0]<z[1]))}if(place=="rock")return ev;return ev.map(e=>place=="bass"?(e[0]%8==4&&e[2]<34?[e[0],e[1],e[2]+12,...e.slice(3)]:e):[e[0],e[1],e[2]+(e[2]<66?12:-12),...e.slice(3)])}
const hash=s=>{let h=7;for(const c of s)h=Math.imul(h,31)+c.charCodeAt(0)|0;return h};
const songs=new Map();
const WISH={drums:"d",drum:"d",bongos:"d",tambourine:"d",bass:"b",tuba:"b",guitar:"k",harp:"k",piano:"k",banjo:"k",marimba:"k",xylophone:"k",trumpet:"m",horn:"m",trombone:"m",clarinet:"m",saxophone:"m",flute:"m",violin:"m",bells:"g",voice:"h"};
const MEANT={xylophone:"marimba",banjo:"guitar",horn:"trumpet",trombone:"tuba",saxophone:"clarinet",violin:"strings",piano:"pianoR",voice:"hum"};
const SEEN={ubass:"bass",pianoR:"piano",piano:"piano",hum:"voice",choir:"voice",strings:"violins",growl:"electric bass",rockguitar:"electric guitar",nylon:"harp",nylonR:"harp"},HIT={lkick:"kick",skick:"kick",taiko:"kick",gsnare:"snare",brush:"snare",hhigh:"claves",hlow:"conga",tom:"conga",lhat:"hat",chat:"hat"};
const sounds=i=>!i?null:have(i)||!["guitar","rockguitar","harp","trumpet","tuba","clarinet","flute","bells","marimba","bass","strings"].includes(i)?i:i=="strings"?"strings":null;
/* who plays what: clarinet for a lullaby, trumpet for a stomp, marimba for disco. Nobody after the leader takes the leader's instrument. What the sentence asks for ("with a guitar") wins */
const LEADS={lullaby:c=>"wfp".includes(c.made)?"flute":"clarinet",stomp:()=>"trumpet",disco:()=>"marimba",porch:c=>({m:"trumpet",e:"trumpet",o:"marimba",d:"marimba",s:"marimba",f:"flute",w:"clarinet"})[c.made]||["harp","clarinet","flute"][Math.abs(hash(String(c.seed)))%3]};
const PLAIN={clarinet:"hum",flute:"hum",trumpet:"horn",marimba:"kal",harp:"nylonR",strings:"nylon",tuba:"brass"};      // until the real notes are there
const real1=i=>have(i)?i:PLAIN[i]||i;
function answer(q){const L=q.lead||q,key=L.word||nameOf(L);let S=songs.get(key);if(!S){if(songs.size>7)songs.clear();songs.set(key,S=song(key,L.temper))}
 const first=L.id==q.id,h=Math.abs(hash(String(q.seed))),mood=(q.word||"").toLowerCase().split(" "),wild=/angry|flaming/.test([q.temper,...mood].join(" "));
 const asked=c=>WISH[c.plays]&&(WISH[c.plays]=="d"||sounds(MEANT[c.plays]||c.plays))?c.plays:null,want=asked(q),part=want?WISH[want]:q.part,wish=want=="guitar"||want=="banjo"?(wild&&have("rockguitar")?"rockguitar":"guitar"):want?MEANT[want]||want:null,lead=MEANT[asked(L)]||asked(L)||LEADS[S.name](L);
 const place=first?(part=="d"?"leaddrum":"tune"):wish=="rockguitar"?"rock":ROLE[part]||"pluck";
 const inst=part=="d"?undefined:wish?wish:place=="tune"?real1(lead):part=="b"?(SOUND.b[q.made]||"ubass"):part=="m"?real1((S.name=="stomp"?["tuba","strings","harp"]:["strings","flute","clarinet","marimba","harp"]).filter(x=>x!=lead)[h%(S.name=="stomp"?3:4)]):part=="k"?(h%3==1&&have("guitar")&&lead!="guitar"?"guitar":lead=="harp"?real1("strings"):"nylon"):part=="g"?"vibes":h%3?"choir":"hum";
 const p=player(S,{word:[...mood,mood.includes(q.temper)?"":q.temper||""].filter(Boolean).join(" ")||"x",place,inst,way:first?0:h%3});
 const real=i=>have(i)?i:have(REAL[i])?REAL[i]:SEEN[i]||i,drum=part=="d",shown=drum?"drums":SEEN[real(inst)]||real(inst),LEN=p.L/SR;
 const notes=p.ev.map((e,k)=>{const d=e[4]=="dr";return[(p.at[k][0]+LEN)%LEN,d?.1:p.at[k][1],Math.min(1,e[3]),typeof e[2]=="number"?e[2]:60,d&&/kick|taiko/.test(e[2])?1:0,d?HIT[e[2]]||e[2]:drum?"marimba":""]}).sort((a,b)=>a[0]-b[0]);
 notes.forEach((n,k)=>{let j=k+1;while(j<notes.length&&notes[j][0]-n[0]<.03)j++;n.push((j<notes.length?notes[j][0]:notes[0][0]+LEN)-n[0])});
 return{id:q.id,lead:L.id,l:p.l,r:p.r,rate:SR,beat:60/S.bpm,len:LEN,bars:S.bars,notes,feel:S.name,plays:shown}}
if(typeof importScripts=="function")onmessage=e=>{if(e.data.bank){for(const k in e.data.bank){const q=e.data.bank[k];bankAdd(k,q.x,q.hz)}songs.clear();postMessage({bank:Object.keys(BANK).length});return}try{const a=answer(e.data);postMessage(a,[a.l.buffer,a.r.buffer])}catch(x){postMessage({id:e.data&&e.data.id,bad:String(x&&x.stack||x)})}};
