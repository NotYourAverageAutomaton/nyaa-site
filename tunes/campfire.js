/* campfire.js. A clearing at night. Every note is a firefly on its way out of the dark; it sounds when it reaches the fire, and goes up as a spark. Before the drop the fire burns down to embers; at the drop it stands up and lights the whole wood.
   campfire(canvas, notes, { drop, scale }) -> the same hands as stars() */
const AHEAD = 7, HOR = .27;
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const F = `#version 300 es
precision highp float;uniform vec2 uS,uAt;uniform float uT,uSince,uFire,uFine;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float under(float w,float x){return 1.-smoothstep(0.,w,x);}
const vec3 WARM=vec3(1.,.50,.17);
float log1(vec2 p,vec2 a,vec2 b,float r){vec2 d=b-a,e=p-a;return length(e-d*clamp(dot(e,d)/dot(d,d),0.,1.))-r;}
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;float px=1./uAt.y,L=uFire*(.94+.06*n2(vec2(uT*3.,1.)));
 vec3 c=vec3(.0010,.0016,.0032)+vec3(.0020,.0032,.0056)*exp(-max(q.y,0.)*2.2);
 {vec2 g=q*26.,i=floor(g),f=fract(g)-.5;float r=h1(i);f-=(vec2(h1(i+4.),h1(i+9.))-.5)*.7;float d=length(f)/26.*uAt.y/uFine;c+=vec3(.7,.8,1.)*step(.93,r)*exp(-d*d/1.1)*.10*smoothstep(.25,.6,q.y);}
 vec2 F0=vec2(0.,.10);
 for(int l=3;l>=0;l--){float f=float(l),K=2.6+f*2.3,z=1.+f*.75;vec2 g=vec2(q.x*K+f*7.31,0.);float i=floor(g.x),j=(h1(vec2(i,f+2.))-.5)*.52,u=fract(g.x)-.5-j,w=(.075+.050*h1(vec2(i,f+9.)))*(1.+.35*exp(-max(q.y+.02,0.)*16.))*(1.+.05*(n2(vec2(q.y*9.,i))-.5)),x=u+(q.y*.05)*(h1(vec2(i,f+4.))-.5)*K;
  float near=abs((i+.5+j-f*7.31)/K);if(h1(vec2(i,f+5.))<.22||(l==0&&near<.30))continue;                                    // the clearing stays open in front
  float foot=.012+.010*f,m=under(px*K*1.5,abs(x)-w)*step(foot-.02,q.y),nx=clamp(x/w,-1.,1.);float bark=.55+.75*fb(vec2(x*46.,q.y*7.+i*3.))-.25*n2(vec2(x*120.,q.y*20.));
  float to=-sign(q.x),face=clamp(.42+.58*(nx*to)*min(1.,near*3.2)+.42*(1.-nx*nx),0.,1.2),far=length(vec2(near*1.15,(q.y-.12)*.85))+.10*z;
  vec3 b=vec3(.0010,.0014,.0024)*(1.+f*.5)+WARM*L*bark*face*.020/(.035+far*far*z*1.15);c=mix(c,b,m);}
 float gr=.012+.016*(n2(vec2(q.x*5.,3.))-.5)+.006*n2(vec2(q.x*60.,4.));
 if(q.y<gr){float d=gr-q.y+.012,z=.16/d,x=q.x*z;vec2 w=vec2(x,z-2.6);float R=dot(w,w*vec2(1.5,.55)),t=fb(vec2(x*9.,z*13.)),tuft=n2(vec2(x*34.,z*40.));c=vec3(.0009,.0013,.0020)+WARM*L*(.35+.9*t)*(.6+.8*tuft)*(.12/(.16+R*1.5))*.34;c*=smoothstep(-.75,-.10,q.y)*.6+.4;}
 // the ring of stones, the logs, the fire
 vec2 p=q-vec2(0.,-.035);
 for(int i=0;i<9;i++){float a=(float(i)+.5)/9.*3.1416,s=h1(vec2(float(i),6.));if(i==4)continue;vec2 e=(p-vec2(cos(a)*.135,-sin(a)*.030-.004))/vec2(.021+.007*s,.014+.004*s);float r=length(e)+.10*(n2(e*2.+float(i))-.5),m=under(px*60.,r-1.);
  c=mix(c,vec3(.0012,.0014,.0018)+WARM*L*.10*clamp(.35+.8*dot(e,normalize(vec2(-cos(a),.75))),0.,1.)*(.6+.6*n2(e*4.)),m);}
 {vec3 fl=vec3(0.);float body=0.;for(int i=0;i<5;i++){float f=float(i),off=(f-2.)*.026,tall=(.045+.27*uFire)*(1.-.17*abs(f-2.)-.10*step(3.5,f))*(.80+.40*n2(vec2(uT*(1.1+.2*f),f*7.))),y=(p.y-.012+.004*abs(f-2.))/tall;                 // five tongues, each with its own breath
   if(y<-.3||y>1.3)continue;float Y=max(y,0.),x=p.x-off*(1.-.55*Y)+(n2(vec2(p.y*13.-uT*(2.6+.3*f),f*3.))-.5)*.075*Y+(n2(vec2(p.y*34.-uT*4.6,f*5.))-.5)*.022*Y;
   float wd=(.020+.014*min(uFire,1.4))*pow(max(1.-y,0.),.75)*(.55+1.25*Y*max(1.-Y,0.)+.45*smoothstep(-.25,.25,y))+.0015,v=max(1.-abs(x)/wd,0.)*smoothstep(-.28,.16,y)*(1.-smoothstep(.55,1.05,y));
   float thin=.55+.75*n2(vec2(x*60.,p.y*22.-uT*5.));fl+=vec3(1.,.33,.055)*smoothstep(0.,.55,v)*.30*thin+vec3(1.,.60,.18)*v*v*.34*thin+vec3(1.,.84,.50)*smoothstep(.55,1.,v)*(1.-.75*Y)*.26;body=max(body,smoothstep(0.,.5,v));}
  c=c*(1.-.6*body)+fl*min(1.,.40+uFire*.65);}
 float lg=min(min(log1(p,vec2(-.088,-.004),vec2(.050,.046),.0125),log1(p,vec2(.092,-.006),vec2(-.046,.050),.0115)),log1(p,vec2(-.030,-.012),vec2(.026,.062),.0105)),em=fb(p*70.+vec2(0.,uT*.12));
 c+=vec3(1.,.30,.06)*exp(-dot(p*vec2(9.,26.),p*vec2(9.,26.)))*(.16+.10*em);
 c=mix(c,vec3(.0015,.0012,.0012)+vec3(1.,.24,.04)*(.10+.12*min(uFire,1.))*smoothstep(.50,.85,em)*1.6+vec3(1.,.40,.10)*L*.045*smoothstep(-.007,.0,lg),under(px*1.5,lg)*.96);
 {float r=length((q-F0*(.4+.6*uFire))*vec2(1.,.85));c+=WARM*L*(.050*exp(-r*7.)+.016*exp(-r*2.4));}                                                    // the air around it
 {float up=clamp(uSince*.45,0.,1.);for(int l=0;l<3;l++){float f=float(l),K=17.+f*8.;vec2 g=vec2((q.x-.03*sin(q.y*9.+uT*1.3+f*2.))*K,q.y*K-uT*(7.+f*2.6));vec2 i=floor(g),u=fract(g)-.5;float a=h1(i+f*3.),wd=.05+.20*max(q.y,0.);                 // sparks: a few always, many after the drop
   if(a>mix(.965,.80,up)&&q.y>.02){vec2 m=(vec2(h1(i+3.1),h1(i+8.7))-.5)*.6;float d=length((u-m)*vec2(1.,.6))/K*uAt.y/uFine,G=max(1.,uAt.y/uFine/620.);c+=vec3(1.,.55,.20)*exp(-d*d/(1.3*G*G))*exp(-q.x*q.x/(wd*wd))*under(.45,q.y-.12-.50*uFire)*1.1;}}}
 c*=.60+.52*smoothstep(0.,.06,dot(c,vec3(.3,.5,.2)));
 float roof=1.-uAt.x/uAt.y;c=mix(c,min(c,vec3(.0040)),smoothstep(roof-.14,roof+.08,q.y)*step(1.,uS.y-uAt.y));
 o=vec4(pow(1.-exp(-c*2.6),vec3(1./2.2))+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
// one square per firefly
const SV = `#version 300 es
layout(location=0) in vec4 aN;layout(location=1) in vec4 aM;uniform vec2 uS,uAt;uniform float uT,uWide;uniform highp int uMode;out vec2 vP;out float vL,vA;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float a=aN.x-uT,L=aN.w,A=max(a,0.),B=max(-a,0.),k=A/AHEAD_,th=3.1416*(1.-aN.z),r=k*(1.25-.25*k);
 vec2 p=vec2(cos(th)*r*uWide*.5,.055+sin(th)*r*.50+.05*r)+vec2(sin(uT*1.7+aN.x*5.)+.6*sin(uT*2.9+aN.x*3.),cos(uT*1.3+aN.x*7.)+.5*sin(uT*2.3+aN.x))*.020*min(k*3.,1.);
 if(a<0.)p+=vec2((aN.z-.5)*.16*B+.018*sin(B*5.+aN.x*4.),.30*B-.030*B*B);
 vA=a;vP=c;float blink=.72+.28*sin(uT*2.1+aN.x*11.);vL=L*(a>0.?(1.-smoothstep(AHEAD_-2.,AHEAD_,a))*mix(1.,blink,min(k*4.,1.)):exp(-B*mix(1.7,.9,clamp(aN.y,0.,1.))));
 p+=c*(a>0.?.030+.012*exp(-A*2.):.022+.075*exp(-B*7.))*(.65+.5*L);if(vL<.004||a>AHEAD_||a<-5.)p=vec2(9.);gl_Position=vec4(vec2(p.x*uAt.y/(.5*uS.x),(p.y*uAt.y+uAt.x)/uS.y*2.-1.),0.,1.);}`.replaceAll('AHEAD_', AHEAD.toFixed(1));
const SF = `#version 300 es
precision highp float;in vec2 vP;in float vL,vA;uniform highp int uMode;out vec4 o;
void main(){float r=length(vP),g=exp(-r*r*60.)*1.5+exp(-r*r*7.)*.17*max(1.-r,0.);o=vec4(mix(vec3(1.,.62,.24),vec3(.80,1.,.38),clamp(vA*2.5,0.,1.))*g*vL,1.);}`;
export function campfire(canvas, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false }); if (!gl) throw Error('no graphics'); const beside = gl.getExtension('KHR_parallel_shader_compile');
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const S = make(V, F), N = make(SV, SF), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), ps = pit.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps.at(-1), lo + 12);
  const pack = n => [n.start, n.length, .04 + .92 * (n.pitch - lo) / (hi - lo), .3 + .7 * Math.sqrt(Math.min(1, n.loudness))], next = new Map(), tune = pit.filter(n => n.melody); tune.forEach((n, i) => tune[i + 1] && next.set(n, tune[i + 1]));      // only the tune itself is joined into a figure
  const data = new Float32Array(pit.flatMap(n => [...pack(n), ...(next.has(n) ? pack(next.get(n)) : [0, -1, 0, 0])])); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, 16 * i); gl.vertexAttribDivisor(i, 1); }
  let up = false; const ready = () => { if (up) return true; if (beside && ![N, S].every(x => gl.getProgramParameter(x.p, beside.COMPLETION_STATUS_KHR))) return false; for (const x of [N, S]) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(x.p) + [...gl.getAttachedShaders(x.p)].map(h => gl.getShaderInfoLog(h)).join(' ')); return up = true; };
  return { kind: 'campfire', ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const a = h * (1 - top), shore = top ? Math.min(.50 * a, 64 * scale + .30 * a) : a * HOR, to = drop === null ? 1e3 : drop - t, wide = Math.min(1.75, w / a * .88);
    // how high it burns: low and easy, down to embers in the last four seconds, up at the drop
    const fire = drop === null ? .62 : to > 0 ? .10 + .46 * Math.min(1, Math.max(0, (to - .5) / 4)) : .10 + (.95 + .45 * Math.exp(to * .8)) * (1 - Math.exp(to * 6));
    gl.viewport(0, 0, w, h); for (const x of [S, N]) { gl.useProgram(x.p); gl.uniform2f(x.u('uS'), w, h); gl.uniform2f(x.u('uAt'), shore, a); gl.uniform1f(x.u('uT'), t); }
    gl.useProgram(S.p); gl.uniform1f(S.u('uSince'), drop === null ? -1 : -to); gl.uniform1f(S.u('uFire'), fire); gl.uniform1f(S.u('uFine'), scale); gl.disableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(N.p); gl.uniform1f(N.u('uWide'), wide); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); for (const m of [0]) { gl.uniform1i(N.u('uMode'), m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pit.length); } gl.disable(gl.BLEND);
  } };
}
