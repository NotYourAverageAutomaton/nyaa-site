/* snow.js. One street lamp in a snowy night. Every note is a flake; it sounds when it lies down, and glows there for a while. Before the drop the snow stands still in the air; at the drop the lamps come on, one after the other, all the way down the road.
   snow(canvas, notes, { drop, scale }) -> the same hands as stars() */
const AHEAD = 7, HOR = .34;
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const F = `#version 300 es
precision highp float;uniform vec2 uS,uAt;uniform float uT,uSince,uAir,uGust,uFine,uSide;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float under(float w,float x){return 1.-smoothstep(0.,w,x);}
const float H=.15,TALL=.56;const vec3 WARM=vec3(1.,.66,.30);
float Z(int i){return 1.+float(i)*.78;}
float mid(float z){return .16*uSide*(z-1.)-.030*uSide*(z-1.)*(z-1.)-.10;}                         // the middle of the road; it bends away
float X(int i){return mid(Z(i))+(i%2==0?1.:-1.)*uSide;}
float on(int i){if(i==0)return 1.;float a=uSince-float(i)*.11;return a<0.?0.:(1.-exp(-max(a,0.)*12.))*(1.+1.4*exp(-max(a,0.)*2.6));}
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;vec3 c=vec3(.0016,.0024,.0046)+vec3(.007,.011,.020)*exp(-max(q.y,0.)*3.5);
 float wood=.035+.055*n2(vec2(q.x*7.+3.,1.))*n2(vec2(q.x*31.,2.))+.03*n2(vec2(q.x*2.3,5.)),lit=0.;
 for(int i=0;i<10;i++){vec2 L=vec2(X(i),TALL-H)/Z(i);float r=length(q-L)*Z(i);lit+=on(i)*exp(-r*3.2)/(1.+.25*float(i));}
 if(q.y<wood)c=mix(vec3(.0012,.0017,.0030),vec3(.0030,.0042,.0070),smoothstep(wood-.02,wood,q.y));
 float bank=-.006+.010*(n2(vec2(q.x*2.1+7.,3.))-.5);
 if(q.y<bank){float d=bank-q.y+.004,z=H/d,x=q.x*z;float b=n2(vec2(x*1.7,z*2.3))*.6+n2(vec2(x*5.,z*7.))*.3,g=n2(vec2(x*5.+.12,z*7.+.2))*.3-n2(vec2(x*5.,z*7.))*.3;
  vec3 s=vec3(.0065,.0095,.0170)*(.75+.5*b);for(int i=0;i<10;i++){vec2 e=vec2(x-X(i)+.02,(z-Z(i))*.9);float f=dot(e,e);s+=WARM*on(i)*(.030/(.055+f*1.9))*exp(-f*.75)*(.45+.7*b+g*2.6);}
  float m=abs(x-mid(z)),rut=exp(-(m-.13*(uSide/.42))*(m-.13*(uSide/.42))*1275.);s*=1.-.30*(1.-smoothstep(uSide*.62,uSide*.74,m))-.34*rut*exp(-z*.12);s+=(vec3(.010,.013,.02)+s*.35)*exp(-(m-uSide*.76)*(m-uSide*.76)*400.)*exp(-z*.15);c=mix(s,vec3(.0050,.0072,.0125),1.-exp(-z*.035));}
 for(int i=9;i>=0;i--){float z=Z(i);vec2 p=q*z-vec2(X(i),-H);float w=1.4*z/uAt.y;                      // post, arm, hood with a little snow on it
  float y=p.y-TALL,post=under(w,abs(p.x)+step(p.y,.05)*-.004-.0042)*step(0.,p.y)*step(p.y,TALL),hood=under(w,max(abs(p.x)-(.043-y*.95),abs(y-.016)-.016)),cap=under(w,length(vec2(p.x*.62,max(0.,y-.030)*1.5))-.0165)*step(.026,y);
  c=mix(c,vec3(.0010,.0011,.0015)+WARM*.012*on(i)*exp(min(y,1.)*7.),max(post,hood));c=mix(c,vec3(.020,.027,.044)+WARM*.012*on(i),cap);
  float r=length((p-vec2(0.,TALL-.010))*vec2(1.,1.5)),k=on(i);c+=WARM*k*(exp(-r*r*5200.)*2.2+.034*exp(-r*10.)+.010*exp(-r*2.8));
  float down=max(-y,0.),e=p.x/(.04+down*.50);c+=WARM*k*.034*smoothstep(0.,.05,down)*exp(-e*e*2.4)*exp(-down*2.)*smoothstep(-.03,.03,p.y);}
 for(int l=0;l<5;l++){float f=float(l),K=26./(1.+f*.62),v=.055+.030*f;                                  // the snow in the air, far to near
  vec2 p=q*K+vec2(uAir*v*K*(-.25)-uGust*K*(.20+.12*f)+sin(uAir*.5+f*2.+q.y*3.)*.25,uAir*v*K)+f*17.3;vec2 i=floor(p),u=fract(p)-.5;float a=h1(i+f);if(a>.56){
   vec2 m=(vec2(h1(i+3.1),h1(i+8.7))-.5)*.62;float S=(.55+.55*f*.6)*(.6+.8*h1(i+1.3)),dd=length(u-m)/K*uAt.y/uFine,G=S*S*max(1.,uAt.y/uFine/620.),e=max(G,.28/(uFine*uFine));
   c+=(vec3(.013,.018,.029)+WARM*lit*.50)*exp(-dd*dd/e)*max(G/e,.3)*(.5+.16*f);}}
 c*=.52+.62*smoothstep(0.,.075,dot(c,vec3(.3,.5,.2)));                                        // deeper darks, so that the light means something
 float roof=1.-uAt.x/uAt.y;c=mix(c,min(c,vec3(.0040)),smoothstep(roof-.14,roof+.08,q.y)*step(1.,uS.y-uAt.y));
 o=vec4(pow(1.-exp(-c*2.6),vec3(1./2.2))+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
// one square per flake (uMode 0) and the glow it leaves where it lies (1)
const SV = `#version 300 es
layout(location=0) in vec4 aN;layout(location=1) in vec4 aM;uniform vec2 uS,uAt;uniform float uT,uWide;uniform highp int uMode;out vec2 vP;out float vL,vA;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float a=aN.x-uT,L=aN.w,g=-.105-.035*sin(aN.z*19.+aN.x);vec2 p=vec2((aN.z-.5)*uWide+.030*sin(a*1.9+aN.x*3.)*min(a,1.)*step(0.,a),g+max(a,0.)*(.105+.012*sin(aN.x*5.)));
 vA=a;vP=c;float see=(1.-smoothstep(AHEAD_-2.,AHEAD_,a));vL=L*(a>0.?see*(.34+.66*exp(-max(a,0.)*1.2)):exp(min(a,0.)*mix(1.5,.55,clamp(aN.y,0.,1.))));
 if(uMode==0)p+=c*(a>0.?.030:.030+.055*exp(min(a,0.)*6.))*(.7+.5*L);else{vL*=(1.-smoothstep(-.02,.35,a));p+=c*vec2(.13,.034)*(.55+.45*L)*(a>0.?.5:1.+.5*(1.-exp(min(a,0.)*2.)));}
 if(vL<.004||a>AHEAD_||a<-6.)p=vec2(9.);gl_Position=vec4(vec2(p.x*uAt.y/(.5*uS.x),(p.y*uAt.y+uAt.x)/uS.y*2.-1.),0.,1.);}`.replaceAll('AHEAD_', AHEAD.toFixed(1));
const SF = `#version 300 es
precision highp float;in vec2 vP;in float vL,vA;uniform highp int uMode;out vec4 o;
void main(){float r=length(vP),g=uMode==0?exp(-r*r*46.)*1.35+exp(-r*r*7.)*.13*max(1.-r,0.):exp(-r*r*3.4)*max(1.-r,0.)*.34;o=vec4(mix(vec3(1.,.80,.52),vec3(.86,.92,1.),clamp(vA*.5,0.,1.))*g*vL,1.);}`;
export function snow(canvas, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false }); if (!gl) throw Error('no graphics'); const beside = gl.getExtension('KHR_parallel_shader_compile');
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const S = make(V, F), N = make(SV, SF), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), ps = pit.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps.at(-1), lo + 12);
  const pack = n => [n.start, n.length, .04 + .92 * (n.pitch - lo) / (hi - lo), .3 + .7 * Math.sqrt(Math.min(1, n.loudness))], next = new Map(), tune = pit.filter(n => n.melody); tune.forEach((n, i) => tune[i + 1] && next.set(n, tune[i + 1]));      // only the tune itself is joined into a figure
  const data = new Float32Array(pit.flatMap(n => [...pack(n), ...(next.has(n) ? pack(next.get(n)) : [0, -1, 0, 0])])); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, 16 * i); gl.vertexAttribDivisor(i, 1); }
  let up = false; const ready = () => { if (up) return true; if (beside && ![N, S].every(x => gl.getProgramParameter(x.p, beside.COMPLETION_STATUS_KHR))) return false; for (const x of [N, S]) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(x.p) + [...gl.getAttachedShaders(x.p)].map(h => gl.getShaderInfoLog(h)).join(' ')); return up = true; };
  return { kind: 'snow', ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const a = h * (1 - top), shore = top ? Math.min(.50 * a, 64 * scale + .30 * a) : a * HOR, to = drop === null ? 1e3 : drop - t, wide = Math.min(1.75, w / a * .88);
    // the air has its own clock: it slows down to nothing in the last two seconds before the drop, and is pushed at the drop
    const still = 2, slow = x => { const u = Math.min(1, Math.max(0, x / still)); return still * (u - u * u / 2); }, air = drop === null || to > still ? t : to > 0 ? drop - still + slow(still - to) : drop - still / 2 - to, gust = to > 0 ? 0 : 1 - Math.exp(to * .9);
    gl.viewport(0, 0, w, h); for (const x of [S, N]) { gl.useProgram(x.p); gl.uniform2f(x.u('uS'), w, h); gl.uniform2f(x.u('uAt'), shore, a); gl.uniform1f(x.u('uT'), t); }
    gl.useProgram(S.p); gl.uniform1f(S.u('uSince'), drop === null ? -1 : -to); gl.uniform1f(S.u('uAir'), air); gl.uniform1f(S.u('uGust'), gust); gl.uniform1f(S.u('uSide'), Math.min(.42, w / a * .27)); gl.uniform1f(S.u('uFine'), scale); gl.disableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(N.p); gl.uniform1f(N.u('uWide'), wide); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); for (const m of [1, 0]) { gl.uniform1i(N.u('uMode'), m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pit.length); } gl.disable(gl.BLEND);
  } };
}
