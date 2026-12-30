/* folds.js: a tune plays the cloth from beneath. Every note lifts one fold: height = pitch, length = how long it is held, light = how loud.
   One call: const f = folds(canvas, notes); f.set(notes) takes another tune; f.draw(t, top, bottom) paints second t between two heights (parts of the picture, 0..1) of the tune, from the notes and t alone, so a clip comes out the same every time.
   notes = [{ start, length, pitch (null = drum), loudness 0..1 }]. Returns null where the graphics are missing: then the page stands without folds. Own code, no library, asks nobody anything. */
const VIEW = 8.5, SEG = 28;                                                    // seconds to be seen; pieces a fold is bent in
const HEAD = `#version 300 es
precision highp float;uniform vec2 uSize;uniform float uT,uNow,uSec,uPx;uniform vec2 uA;
// the slow waves of the cloth the folds lie in; stiff at the line of now, looser the longer ago
float bend(float x,float y){float o=clamp((uNow-x)/uNow,0.,1.),q=pow(o,.8),p=x/uSize.y*4.6-uT*.10;return (q*(.055*sin(p+.4)+.030*sin(p*2.1+y*3.4))+pow(o,1.6)*(y-.5)*.30*sin(p*.62+1.))*uSize.y;}
`;
const NOTE_V = HEAD + `layout(location=0) in vec4 aN;out vec3 vP;out float vL;
void main(){float u=float(gl_VertexID>>1)/${SEG}.,s=float(gl_VertexID&1)*2.-1.,a=aN.x,b=min(aN.x+aN.y,uT);
 if(b<=a||uT-b>${VIEW.toFixed(1)}){gl_Position=vec4(2.,2.,0.,1.);return;}
 float xa=uNow-(uT-a)*uSec,xb=uNow-(uT-b)*uSec,pad=11.*uPx,x=mix(xa-pad,xb+pad,u),old=clamp((uNow-x)/uNow,0.,1.),w=(5.5+6.*old)*uPx,y=mix(uA.y,uA.x,aN.z)*uSize.y,h=y+bend(x,aN.z)+s*w*3.2;
 vP=vec3(s*3.2,(x-xa)/pad,(xb-x)/pad);vL=aN.w*pow(1.-old,1.25);gl_Position=vec4(x/uSize.x*2.-1.,1.-h/uSize.y*2.,0.,1.);}`;
const NOTE_F = HEAD + `in vec3 vP;in float vL;out vec4 o;
void main(){float v=vP.x,e=smoothstep(-1.,1.6,vP.y)*smoothstep(-1.,1.6,vP.z),g=exp(-v*v*.5);o=vec4(g*e*vL,g*e*vL*vL,0.,1.);}`;      // r = how high the cloth is lifted, g = how loud, for the light
const FULL_V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const CLOTH_F = HEAD + `uniform sampler2D uS;uniform float uHit,uK;out vec4 o;float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float hgt(vec2 p){vec2 q=p/uSize.y;float t=uT*.05,a=q.x*1.1+q.y*2.6+.55*sin(q.x*1.7-t)+.35*sin(q.y*2.3+q.x*.9+t*.7),b=q.x*.7-q.y*1.9+.4*sin(q.y*3.1+t);
 float n=texture(uS,vec2(p.x,uSize.y-p.y)/uSize).r;return (1.-exp(-n*.9))*uK*uPx+uSize.y*(.046*pow(max(.5+.5*sin(a*2.2),0.),1.6)+.010*sin(b*3.3+1.));}      // the slow lie of the cloth, and on it the notes
void main(){vec2 p=vec2(gl_FragCoord.x,uSize.y-gl_FragCoord.y),q=p/uSize.y;float e=1.*uPx,hx=(hgt(p+vec2(e,0.))-hgt(p-vec2(e,0.)))/(2.*e),hy=(hgt(p+vec2(0.,e))-hgt(p-vec2(0.,e)))/(2.*e);
 vec3 n=normalize(vec3(-hx,-hy,1.));vec2 m=texture(uS,vec2(p.x,uSize.y-p.y)/uSize).rg;
 // satin under one low light from above: flat cloth stays nearly black, only what is lifted catches it; the far side holds a breath of color
 float d0=clamp(dot(n,vec3(-.177,-.975,.130)),0.,1.),s=pow(d0,4.)*.50+pow(d0,18.)*1.3,bk=pow(clamp(-(n.x*-.178+n.y*-.984)*.95+n.z*.05,0.,1.),6.),near=exp(-(p.x-uNow)*(p.x-uNow)/(uSize.x*uSize.x*.1089)),lit=.34+.95*near,loud=mix(1.,.45+.9*m.y/max(m.x,.02),smoothstep(.02,.2,m.x));
 vec3 c=(vec3(1.,.965,.92)*s*(1.2+2.2*smoothstep(.05,.4,m.x))+mix(vec3(.10,.42,.95),vec3(.62,.18,.92),near)*bk*.62)*lit*loud+vec3(.0002);
 float d=abs(p.x-uNow)/uPx,v=smoothstep(uA.x,uA.x+.07,q.y)*(1.-smoothstep(uA.y-.07,uA.y,q.y));c+=(exp(-d*d/1.2)*1.5+exp(-d/9.)*(.012+.10*uHit)+exp(-d/60.)*(.0012+.02*uHit))*v*vec3(1.,.90,.72);
 c*=smoothstep(0.,.10,p.x/uSize.x);o=vec4(pow(1.-exp(-c*2.1),vec3(1./2.2))*(1.)+(h1(p)-.5)/255.,1.);}`;

export function folds(canvas, notes) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' }); if (!gl || !gl.getExtension('EXT_color_buffer_half_float') && !gl.getExtension('EXT_color_buffer_float')) return null;
  let pitched, drums, data, longest;
  function take(notes) {
    const by = (a, b) => a.start - b.start; pitched = notes.filter(n => n.pitch !== null && n.length > 0).sort(by); drums = notes.filter(n => n.pitch === null).sort(by);
    const ps = pitched.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps[ps.length - 1], lo + 12); longest = pitched.reduce((m, n) => Math.max(m, n.length), 0);
    data = new Float32Array(pitched.flatMap(n => [n.start, n.length, .09 + .80 * (n.pitch - lo) / (hi - lo), .25 + .75 * Math.sqrt(Math.min(1, n.loudness))]));   // the quietest still leaves a fold
  }
  let P, buf, tex, fb, W = 0, H = 0;
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p)); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  function build() { P = { note: make(NOTE_V, NOTE_F), cloth: make(FULL_V, CLOTH_F) }; gl.bindVertexArray(gl.createVertexArray()); buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.vertexAttribDivisor(0, 1); gl.disable(gl.DEPTH_TEST); tex = gl.createTexture(); fb = gl.createFramebuffer(); W = 0; }
  const first = t => { let a = 0, b = pitched.length; while (a < b) { const m = a + b >> 1; if (pitched[m].start < t) a = m + 1; else b = m; } return a; };
  function draw(t, top = .1, bottom = .97) {
    if (gl.isContextLost()) return; const f = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * f), h = Math.round(canvas.clientHeight * f); if (!w || !h) return;
    if (w !== W || h !== H) { canvas.width = W = w; canvas.height = H = h; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); } gl.viewport(0, 0, W, H);
    const now = W * (W > H ? .70 : .74), px = Math.max(1, H / 900 * (W > H ? 1 : .8)); let hit = 0; for (let i = 0; i < drums.length && drums[i].start <= t; i++) { const a = t - drums[i].start; if (a < .6) hit += drums[i].loudness * Math.exp(-a * 11); }
    const set = p => { gl.useProgram(p.p); gl.uniform2f(p.u('uSize'), W, H); gl.uniform1f(p.u('uT'), t); gl.uniform1f(p.u('uNow'), now); gl.uniform1f(p.u('uSec'), now / VIEW); gl.uniform1f(p.u('uPx'), px); gl.uniform2f(p.u('uA'), top, bottom); };
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    const a = first(t - VIEW - longest), b = first(t); if (b > a) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); set(P.note); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, a * 16); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, b - a); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND); gl.disableVertexAttribArray(0); set(P.cloth); gl.uniform1f(P.cloth.u('uHit'), Math.min(1, hit)); gl.uniform1f(P.cloth.u('uK'), 16); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', build); take(notes); build();
  return { draw, set(notes) { take(notes); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); } };
}
