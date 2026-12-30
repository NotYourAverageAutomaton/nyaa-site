/* stars.js, a study. A clear night over a still lake. Every note is a star that sinks; it sounds when it touches the water. What is still to come stands in the sky.
   stars(canvas, notes, { drop, scale }) -> the same four hands as world(): ready, setScale, end, draw(t, top). Notes and time alone make the picture. */
const AHEAD = 8, HOR = .20;                                                    // seconds one sees ahead; where the shore lies (part of the free height)
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const F = `#version 300 es
precision highp float;uniform vec2 uS;uniform vec2 uAt;uniform float uT,uSince,uCalm,uHit,uFine;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 dust(vec2 p,float k,float size){vec2 g=p*k,i=floor(g),f=fract(g)-.5;float r=h1(i+k),s=step(.86,r);vec2 c=(vec2(h1(i+7.1),h1(i+3.7))-.5)*.7;float d=length(f-c)/k*uAt.y,fine=size*uFine*uFine,z=max(fine,.28);return max(fine/z,.30)*mix(   // a picture made small and stretched: finer and fainter, never thick
 vec3(.72,.82,1.),vec3(1.,.86,.70),h1(i+1.9))*s*exp(-d*d/z)*(.25+.75*pow(h1(i+5.5),4.))*(.8+.2*sin(uT*(1.+3.*h1(i+2.2))+r*40.));}
// the sky at height y over the shore; after the drop the Milky Way stands in it
vec3 sky(vec2 p){float open=uSince<0.?0.:1.-exp(-max(uSince,0.)*1.1);vec3 c=vec3(.0010,.0013,.0024)+vec3(.010,.016,.032)*exp(-p.y*5.5);
 float px=max(1.,uAt.y/uFine/620.);vec2 r=mat2(.9986,.0523,-.0523,.9986)*p;c+=dust(r+uT*.0006,34.,.55*px*px)*.55+dust(r+uT*.0006,15.,1.1*px*px)*.75;
 vec2 b=mat2(.52,.854,-.854,.52)*(p-vec2(.05,.33));float w=exp(-b.y*b.y*26.);if(w>.01){float n=fb(b*vec2(5.2,7.)+3.),lane=smoothstep(.34,.60,fb(b*vec2(4.2,8.)+vec2(9.,uT*.002)+n*.6));c+=w*(n*n*mix(vec3(.24,.36,.72),vec3(.66,.44,.50),smoothstep(-.45,.45,b.x))*(lane*.46+.06)+n*n*n*exp(-b.y*b.y*120.)*lane*vec3(.95,.80,.62)*.55)*(.035+open*(1.+.9*exp(-max(uSince,0.)*.8)));c+=w*open*(dust(r,60.,.5*px*px)*1.3+dust(r+3.,96.,.30*px*px)*.9);}
 return c;}
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;vec3 c;
 float hill=.018*n2(vec2(q.x*3.1+4.,1.))+.030*pow(n2(vec2(q.x*1.3+8.,2.)),2.)+.004*n2(vec2(q.x*26.,3.));        // a dark shore far away
 if(q.y>hill)c=sky(q);
 else if(q.y>0.)c=vec3(.0010,.0012,.0018);
 else{float d=-q.y,z=.10/(d+.012);                                              // the water: flat, a little wind, none before the drop
  float wv=(n2(vec2(q.x*z*9.,z*22.+uT*.6))-.5)*uCalm+(n2(vec2(q.x*z*23.,z*51.-uT*.9))-.5)*.5*uCalm;vec2 m=vec2(q.x+wv*.010,d*1.25+wv*(.020+d*.16));
  if(uSince>0.){vec2 g=vec2(q.x*(.35+z*.65),z*.55-1.);float w=(length(g)-uSince*1.5)/(.05+.05*z),a=exp(-w*w)*exp(-uSince*.75)*smoothstep(0.,.03,d);m.y+=a*.03;c+=vec3(1.,.90,.74)*a*.09;}
  c+=m.y<hill?vec3(.0010,.0012,.0018):sky(m)*mix(.62,.34,smoothstep(0.,.3,d));c*=smoothstep(-.55,-.05,q.y)*.75+.25;}
 c+=vec3(1.,.93,.82)*exp(-max(uSince,0.)*2.6)*step(0.,uSince)*.0025;
 float roof=1.-uAt.x/uAt.y;c=mix(c,min(c,vec3(.0035)),smoothstep(roof-.14,roof+.08,q.y)*step(1.,uS.y-uAt.y));                 // words stand up there: quiet
 o=vec4(pow(1.-exp(-c*2.6),vec3(1./2.2))+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
// one square per star (uMode 0), per light on the water (1), per line to the next star of the tune (2)
const SV = `#version 300 es
layout(location=0) in vec4 aN;layout(location=1) in vec4 aM;uniform vec2 uS,uAt;uniform float uT,uWide,uCalm;uniform highp int uMode;out vec2 vP;out float vL,vA,vY;out vec3 vC;
vec2 at(vec4 n){float a=max(n.x-uT,0.);float x=(n.z-.5)*uWide;return vec2(x+.030*sin(n.x*2.4)*a*.35,a*(.088+.024*cos(x*2.1+n.x*1.7)+.010*sin(x*9.+n.x*3.))+.0009*a*a)*vec2(1.,1.25*(1.-uAt.x/uAt.y));}
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.,p=at(aN);float a=aN.x-uT,px=1./uAt.y,L=aN.w;vA=-a;vP=c;vC=mix(vec3(1.,.80,.52),vec3(.70,.84,1.),clamp(a/4.,0.,1.));
 float see=(1.-smoothstep(${(AHEAD - 2.5).toFixed(1)},${AHEAD.toFixed(1)},a)),life=a>0.?see*(.30+.70*exp(-max(a,0.)*.7)):exp(min(a,0.)*mix(2.4,.9,clamp(aN.y,0.,1.)));vL=L*life;
 if(uMode==0){float r=a>0.?.030+.022*exp(-max(a,0.)*1.6):.050+.10*exp(min(a,0.)*7.);p+=c*r*(.55+.6*L);}
 else if(uMode==1){float len=.055+.17*exp(-abs(a)*1.4);vec2 m=vec2(p.x+.004*sin(uT*3.+aN.x*9.)*uCalm*exp(-abs(a)),-p.y*1.02-(a>0.?0.:len*.55));p=m+c*vec2(.009+.014*exp(-abs(a)),len);vL*=a>0.?.30:.95;}
 else{vec2 b=at(aM),d=b-p,n=normalize(vec2(-d.y,d.x)+1e-6);float g=(1.-smoothstep(.5,1.3,aM.x-aN.x));vL=min(L,aM.w)*g*see*(a>0.?.8:exp(min(a,0.)*3.))*step(0.,aM.y);p=mix(p,b,c.x*.5+.5)+n*c.y*px*1.6;}
 if(vL<.004||a>${AHEAD.toFixed(1)}||a<-5.)p=vec2(9.);
 vY=p.y;gl_Position=vec4(vec2(p.x*uAt.y/(.5*uS.x),(p.y*uAt.y+uAt.x)/uS.y*2.-1.),0.,1.);}`;
const SF = `#version 300 es
precision highp float;in vec2 vP;in float vL,vA,vY;in vec3 vC;uniform highp int uMode;uniform float uT,uCalm;out vec4 o;
void main(){float g;if(uMode==0){float r=length(vP);g=exp(-r*r*70.)*1.6+exp(-r*r*9.)*.12*(1.-r)+(exp(-abs(vP.x)*38.)*exp(-abs(vP.y)*3.6)+exp(-abs(vP.y)*38.)*exp(-abs(vP.x)*3.6))*.22*(1.-r);g=max(g,0.);
 float w=length(vP*vec2(1.,3.6))-vA*1.6;g+=step(0.,vA)*exp(-w*w*240.)*exp(-max(vA,0.)*4.)*.35*step(vP.y,.05);}
 else if(uMode==1){float y=vP.y;g=exp(-vP.x*vP.x*5.)*(1.-y*y)*(.72+.28*sin(y*26.+uT*7.*uCalm)*min(uCalm,1.))*.42*(1.-smoothstep(-.012,.002,vY));}
 else g=(1.-vP.y*vP.y)*.13;
 o=vec4(vC*g*vL,1.);}`;
export function stars(canvas, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false }); if (!gl) throw Error('no graphics'); const beside = gl.getExtension('KHR_parallel_shader_compile');
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const S = make(V, F), N = make(SV, SF), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), drums = notes.filter(n => n.pitch === null), ps = pit.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps.at(-1), lo + 12);
  const pack = n => [n.start, n.length, .04 + .92 * (n.pitch - lo) / (hi - lo), .3 + .7 * Math.sqrt(Math.min(1, n.loudness))], next = new Map(), tune = pit.filter(n => n.melody); tune.forEach((n, i) => tune[i + 1] && next.set(n, tune[i + 1]));      // only the tune itself is joined into a figure
  const data = new Float32Array(pit.flatMap(n => [...pack(n), ...(next.has(n) ? pack(next.get(n)) : [0, -1, 0, 0])])); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const i of [0, 1]) { gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, 16 * i); gl.vertexAttribDivisor(i, 1); }
  let up = false; const ready = () => { if (up) return true; if (beside && ![N, S].every(x => gl.getProgramParameter(x.p, beside.COMPLETION_STATUS_KHR))) return false; for (const x of [N, S]) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(x.p) + [...gl.getAttachedShaders(x.p)].map(h => gl.getShaderInfoLog(h)).join(' ')); return up = true; };
  return { kind: 'stars', ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const a = h * (1 - top), shore = top ? Math.min(.45 * a, 64 * scale + .24 * a) : a * HOR,     // on the page the lowest strip belongs to the small print: the shore stands higher
      to = drop === null ? 1e3 : drop - t, calm = to > 0 ? Math.min(1, Math.max(0, (to - .6) / 4)) : 1 + .8 * Math.exp(to * .5), wide = Math.min(1.75, w / a * .88); let hit = 0; for (const d of drums) { const q = t - d.start; if (q >= 0 && q < .6) hit += d.loudness * Math.exp(-q * 11); }
    gl.viewport(0, 0, w, h); for (const x of [S, N]) { gl.useProgram(x.p); gl.uniform2f(x.u('uS'), w, h); gl.uniform2f(x.u('uAt'), shore, a); gl.uniform1f(x.u('uT'), t); gl.uniform1f(x.u('uCalm'), calm); }
    gl.useProgram(S.p); gl.uniform1f(S.u('uSince'), drop === null ? -1 : -to); gl.uniform1f(S.u('uHit'), Math.min(1, hit)); gl.uniform1f(S.u('uFine'), scale); gl.disableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(N.p); gl.uniform1f(N.u('uWide'), wide); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); for (const m of [2, 1, 0]) { gl.uniform1i(N.u('uMode'), m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pit.length); } gl.disable(gl.BLEND);
  } };
}
