/* robots.js. A dark hall, a choir of robots asleep. Everyone sings one note and opens the eyes while it sounds; the tune sits in front. Before the drop they all close them; at the drop the light goes on behind them and the whole hall is awake.
   robots(canvas, notes, { drop, scale }) -> the same hands as stars() */
const HOR = .27, ROWS = [[.38, 5], [.262, 9], [.178, 13]], N0 = 13;                       // how far apart, how many at most
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const F = `#version 300 es
precision highp float;uniform vec2 uS,uAt,uLook;uniform float uT,uBack,uE[39];out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float under(float w,float x){return 1.-smoothstep(0.,w,x);}
float box(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
const vec3 EYE=vec3(.60,.93,1.),SKY=vec3(.42,.62,1.);
// light on a rounded thing: from the lamps behind and above, and a little from the front
vec3 metal(vec3 n,float back,float grain){float rim=pow(max(1.-n.z,0.),2.5);return vec3(.017,.020,.026)*(.10+.90*max(n.y*.95+n.z*.10,0.))*(.30+back*1.1)*grain+SKY*rim*max(n.y+.25,0.)*back*.85+vec3(.9,.95,1.)*pow(max(dot(n,normalize(vec3(-.25,.72,.62))),0.),38.)*(.020+.16*back);}
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;float px=1.5/uAt.y;
 float bm=(q.y-.44)*5.2,beam=exp(-bm*bm);
 vec3 c=vec3(.0010,.0013,.0020)+SKY*uBack*(.034*beam+.012*exp(-abs(q.y-.44)*3.5))*(.75+.25*n2(vec2(q.x*2.+uT*.05,q.y*3.)));
 {float y=q.y-.475;c+=vec3(.85,.93,1.)*(exp(-y*y*9e4)*1.4+exp(-abs(y)*60.)*.10)*uBack*(.25+.75*exp(-q.x*q.x*.9));}                                // the one lamp behind them
 for(int l=2;l>=0;l--){float f=float(l),gap=l==0?.38:l==1?.262:.178,z=l==0?.128:l==1?.086:.057,y0=l==0?.015:l==1?.225:.372,sh=l==1?.5:0.;
  float g=q.x/gap+sh,i=floor(g+.5);if(abs(i-sh)>(l==0?2.6:l==1?4.6:6.6))continue;float r1=h1(vec2(i+20.,f+3.)),r2=h1(vec2(i+31.,f+7.)),e=uE[l*13+int(i)+6];
  float air=l==0?1.:l==1?.72:.48,nod=.045*min(e,1.)*sin(min(e,1.)*3.14)+.03*min(e,1.);vec2 p=(vec2((g-i)*gap,q.y-y0)-vec2((r1-.5)*.12*z,(r2-.5)*.35*z))/z;p.y-=nod;float P=px/z;vec3 m=vec3(0.);float a=0.;
  vec2 H=vec2(.86+.16*r1,.74+.16*r2),b=p-vec2(0.,-1.92);
  {vec2 s=vec2(1.42,1.02);vec2 v=vec2(abs(b.x),max(b.y,0.))/s;float d=pow(max(v.x*v.x*v.x+v.y*v.y*v.y,0.),1./3.)-1.;float A=under(P,d);vec3 n=normalize(vec3(b.x/s.x*.8,max(b.y,0.)/s.y,.22+max(-d,0.)*1.5));
   float seam=under(.02+P,abs(length(vec2(b.x,b.y-.05))-.62))*.5,gr=.85+.3*n2(b*vec2(60.,8.)+i);vec3 k=metal(n,uBack*air,gr*(1.-seam));k*=1.-.75*under(1.1,-(b.y-.95));k+=EYE*e*air*.030*exp(-dot(p-vec2(0.,-.85),p-vec2(0.,-.85))*1.6)*max(n.y+.3,0.);m=mix(m,k,A);a=max(a,A);}
  {float d=box(p-vec2(0.,-.86),vec2(.30,.24),.06),A=under(P,d);vec3 k=vec3(.004,.005,.006)*(1.+.8*sin(p.y*60.))*(.4+uBack*air)+EYE*e*air*.007;m=mix(m,k,A);a=max(a,A);}                                         // the neck
  {float s=sign(p.x);vec2 k=p-vec2(s*(H.x+.02),.0);float d=box(k,vec2(.10,.24+.08*r2),.08),A=under(P,d);vec3 n=normalize(vec3(k.x*5.,k.y*2.2,.7));m=mix(m,metal(n,uBack*air,1.),A);a=max(a,A);}
  if(r1>.62){float d=box(p-vec2(.0,H.y+.14),vec2(.022,.18),.02),A=under(P,d),D=length(p-vec2(0.,H.y+.36))-.062;m=mix(m,vec3(.010)*(.3+uBack*air),A);m=mix(m,metal(normalize(vec3((p-vec2(0.,H.y+.36))*12.,.6)),uBack*air,1.)+EYE*e*air*.10,under(P,D));a=max(a,max(A,under(P,D)));}
  {float d=box(p,H,.42),A=under(P,d);vec2 t=p/H;float e4=t.x*t.x*t.x*t.x+t.y*t.y*t.y*t.y;vec3 n=normalize(vec3(t.x*abs(t.x)*abs(t.x),t.y*abs(t.y)*abs(t.y),.30+.75*max(1.-e4,0.)));
   vec3 k=metal(n,uBack*air,.9+.2*n2(p*vec2(8.,70.)+i*7.));k*=1.-.5*under(.014+P,abs(p.y-H.y*.60));
   vec2 vp=p-vec2(0.,-.04),vb=vec2(H.x*.80,.36+.06*r2);float vd=box(vp,vb,.26),VA=under(P,vd);
   k+=EYE*e*air*.035*exp(-max(vd,0.)*7.);k=mix(k,vec3(.0012,.0015,.0020),under(P*1.5,vd-.035));
   vec3 G=vec3(.0010,.0013,.0018)+SKY*.012*uBack*air*smoothstep(.0,.9,vp.y/vb.y+.25*vp.x)*(1.-smoothstep(.75,1.,vp.y/vb.y));                               // black glass
   float bl=fract(uT*.21+r1*7.),op=clamp(e*1.6,0.,1.)*(1.-.92*step(.5,e)*under(.012,abs(bl-.5)));vec2 ep=vp-uLook*vec2(.10,.05)*op;ep.x=abs(ep.x)-.34;float eh=mix(.012,.17+.05*r2,op),ew=mix(.13,.105,op);
   float ed=box(ep,vec2(ew,max(eh,.014)),min(ew,max(eh,.014))),lit=.045+e*1.05;G+=EYE*air*(under(P*1.2,ed)*lit*(1.-.25*smoothstep(.0,.12,-ed))+exp(-max(ed,0.)*9.)*.16*e+exp(-max(ed,0.)*3.)*.035*e);
   k=mix(k,G,VA);m=mix(m,k,A);a=max(a,A);}
  m*=mix(vec3(1.),vec3(.80,.92,1.2),1.-air);c=mix(c*(1.-.35*under(.5,length(p*vec2(.6,.5)))*(1.-a)),m,a);{float wx=(g-i)*2.;c+=EYE*e*air*.012*z/.128*exp(-dot(p,p)*.55)*(1.-wx*wx)*(1.-wx*wx);}}
 float roof=1.-uAt.x/uAt.y;c=mix(c,c*min(1.,.0040/max(max(c.r,max(c.g,c.b)),1e-5)),smoothstep(roof-.14,roof+.08,q.y)*step(1.,uS.y-uAt.y));
 o=vec4(pow(1.-exp(-c*2.6),vec3(1./2.2))+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
export function robots(canvas, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false }); if (!gl) throw Error('no graphics'); const beside = gl.getExtension('KHR_parallel_shader_compile');
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const S = make(V, F), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), part = [pit.filter(n => n.melody), pit.filter(n => !n.melody && n.pitch < 55), pit.filter(n => !n.melody && n.pitch >= 55)];
  gl.bindVertexArray(gl.createVertexArray()); const E = new Float32Array(39), seat = part.map(p => { const all = [...new Set(p.map(n => n.pitch))].sort((a, b) => a - b); return n => all.length < 2 ? .5 : all.indexOf(n.pitch) / (all.length - 1); });
  let up = false; const ready = () => { if (up) return true; if (beside && !gl.getProgramParameter(S.p, beside.COMPLETION_STATUS_KHR)) return false; if (!gl.getProgramParameter(S.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(S.p) + [...gl.getAttachedShaders(S.p)].map(h => gl.getShaderInfoLog(h)).join(' ')); return up = true; };
  return { kind: 'robots', ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const a = h * (1 - top), shore = top ? Math.min(.50 * a, 64 * scale + .30 * a) : a * HOR, to = drop === null ? 1e3 : drop - t, half = .5 * w / a;
    const awake = drop === null ? .16 : to > 0 ? 0 : 1 - Math.exp(to * 7), hush = to > 0 ? Math.min(1, Math.max(0, (to - .15) / 1.2)) : 1;      // the last second before the drop: all eyes shut
    E.fill(0); ROWS.forEach(([gap, most], l) => { const sh = l === 1 ? .5 : 0, m = Math.max(1, Math.min((most - 1) / 2, Math.floor(half / gap + sh - .25))), first = l === 1 ? 1 - m : -m, last = m;
      for (let i = -6; i <= 6; i++) E[l * N0 + i + 6] = awake * (.42 + .10 * Math.sin(t * 1.3 + i * 2.1 + l));
      for (const n of part[l]) { const d = t - n.start; if (d < -.12) break; if (d > n.length + 1.2) continue; const i = first + Math.round(seat[l](n) * (last - first)), v = (.55 + .45 * Math.sqrt(Math.min(1, n.loudness))) * (d < 0 ? 1 + d / .12 : d < n.length ? 1 - .25 * Math.min(1, d) : .75 * Math.exp((n.length - d) * 5)); E[l * N0 + i + 6] = Math.max(E[l * N0 + i + 6], v); } });
    for (let i = 0; i < 39; i++) E[i] *= hush;
    const back = drop === null ? .35 : to > 0 ? .10 + .06 * hush : .10 + (.80 + .5 * Math.exp(to * 1.6)) * (1 - Math.exp(to * 9)), beat = Math.floor(t / 1.7), gx = Math.sin(beat * 2.4) * awake, gy = Math.cos(beat * 1.7) * awake;
    gl.viewport(0, 0, w, h); gl.useProgram(S.p); gl.uniform2f(S.u('uS'), w, h); gl.uniform2f(S.u('uAt'), shore, a); gl.uniform2f(S.u('uLook'), gx, gy); gl.uniform1f(S.u('uT'), t); gl.uniform1f(S.u('uBack'), back); gl.uniform1fv(S.u('uE'), E); gl.drawArrays(gl.TRIANGLES, 0, 3);
  } };
}
