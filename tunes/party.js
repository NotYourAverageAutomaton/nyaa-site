/* party.js. An empty room at night and a mirror ball. Every note is one ray: it leaves the ball when it sounds and wanders over the wall while it lasts. Before the drop the lamp goes out; at the drop it hits the ball and the room is full of lights.
   party(canvas, notes, { drop, scale }) -> the same hands as stars() */
const HOR = .27, TURN = .22;                                                               // how fast the ball turns, radians a second
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const F = `#version 300 es
precision highp float;uniform vec2 uS,uAt;uniform float uT,uLamp,uMany,uSum;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float under(float w,float x){return 1.-smoothstep(0.,w,x);}
const vec3 GOLD=vec3(1.,.66,.30),ROSE=vec3(1.,.24,.40),SPOT=vec3(1.,.52,.15),PINK=vec3(1.,.11,.25);const vec2 B=vec2(0.,.335);const float R=.118;
// which little mirror sends its light in the direction d, and how much of it
vec3 lights(vec3 d,float soft){float la=asin(clamp(d.y,-1.,1.))/3.14159*34.,row=floor(la),n=max(6.,floor(58.*cos((row+.5)*3.14159/34.))),lo=(atan(d.x,d.z)+uT*${TURN.toFixed(2)})/6.28318*n,col=mod(floor(lo),n);vec2 u=vec2(fract(lo)-.5,fract(la)-.5);
 float r=h1(vec2(col,row+40.)),on=smoothstep(1.-uMany,1.-uMany+.10,r+.06*uMany),k=h1(vec2(col+7.,row+90.));u-=(vec2(k,h1(vec2(col+3.,row+17.)))-.5)*.34;vec2 e=abs(u*vec2(1.,1.05));float s=max(e.x,e.y)*.55+length(e)*.45;
 return mix(SPOT,PINK,step(.74,h1(vec2(col+21.,row+5.)))*.85)*on*(under(.15+soft,s-(.10+.06*k))*(.45+.75*exp(-s*s*60.))+.05*exp(-s*s*14.)*(1.-smoothstep(.3,.5,s)))*(.22+1.3*k*k);}
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;float px=1.5/uAt.y;vec3 c;float roof=1.-uAt.x/uAt.y,open=1.-smoothstep(roof-.16,roof,q.y)*step(1.,uS.y-uAt.y);const float EDGE=-.02,EYE=.14,DEEP=2.;
 float glow=uLamp+.35*uSum;
 if(q.y>EDGE){vec3 w=vec3(q-B,.95);float D=dot(w,w);c=vec3(.0011,.0008,.0016)*(.8+.4*n2(q*vec2(3.,5.)))+vec3(.017,.0070,.0130)*glow*.42/D*(.85+.15*n2(q*vec2(90.,90.)))+open*lights(normalize(w),.0)*uLamp*.40/(D*D)*(.90+.10*n2(q*140.));
  c*=.55+.45*smoothstep(0.,.10,q.y-EDGE);}
 else{float z=DEEP*(EYE-EDGE)/(EYE-q.y),x=q.x*z/DEEP;vec3 w=vec3(x,-.48,z-1.05);float D=dot(w,w);vec2 g=vec2(x*5.5,z*5.5);float grain=n2(vec2(x*150.,z*7.));
  vec2 m=vec2(q.x+(n2(vec2(q.x*60.,q.y*220.))-.5)*.010,2.*EDGE-q.y);vec3 t=vec3(m-B,.95);float T=dot(t,t),fres=.16+.34*smoothstep(-.26,EDGE,q.y);                              // waxed boards: the wall stands in them, upside down
  float board=floor(x*9.),tone=.8+.4*h1(vec2(board,3.)),gap=under(.03+px*30.*z,abs(fract(x*9.)-.5)*-1.+.5);
  c=vec3(.0010,.0007,.0010)*tone+vec3(.015,.0066,.0085)*glow*.30/D*tone*(.8+.4*grain)+lights(normalize(w),.03)*uLamp*.13/(D*D)*(.7+.5*grain)*tone;c*=1.-.55*gap;
  c+=fres*(vec3(.017,.0070,.0130)*glow*.42/T+lights(normalize(t),.10)*uLamp*.30/(T*T));
  vec2 b=(q-vec2(0.,2.*EDGE-B.y-.10))*vec2(1.,.55);c+=GOLD*(.10*uLamp+.02*uSum)*exp(-dot(b,b)*42.)*fres;}
 // the string and the ball
 c=mix(c,vec3(.010,.007,.007)*(.3+uLamp)*(.2+.8*open),under(px,abs(q.x-B.x)-.0012)*step(B.y+R,q.y));
 {vec2 p=(q-B)/R;float r=length(p),A=under(px/R,r-1.);if(r<1.03){float z=sqrt(max(1.-min(r*r,1.),0.));vec3 n=vec3(p,z);float la=asin(clamp(n.y,-1.,1.))/3.14159*26.,row=floor(la),ph=(row+.5)*3.14159/26.,N=max(6.,floor(44.*cos(ph))),lo=(atan(n.x,n.z)+uT*${TURN.toFixed(2)})/6.28318*N,col=floor(lo),th=(col+.5)/N*6.28318-uT*${TURN.toFixed(2)};
  float a=h1(vec2(mod(col,N),row+40.)),b=h1(vec2(mod(col,N)+7.,row+90.));vec3 m=normalize(vec3(sin(th)*cos(ph),sin(ph),cos(th)*cos(ph))+(vec3(a,b,h1(vec2(a,b)))-.5)*.10),v=reflect(vec3(0.,0.,-1.),m);
  float up=v.y*.5+.5,sp=max(dot(v,normalize(vec3(-.55,.62,.56))),0.),s2=max(dot(v,normalize(vec3(.75,.10,.60))),0.);sp*=sp;sp*=sp;s2*=s2;s2*=s2;
  vec3 k=vec3(.006,.005,.008)*(.4+1.4*up*up)+vec3(.060,.040,.052)*glow*(.25+up*up)*(.5+a)+GOLD*(sp*.10+sp*sp*sp*sp*2.6)*(uLamp+.05)+ROSE*s2*s2*.30*(uLamp+.04)+GOLD*step(.965,h1(vec2(mod(col,N),row+floor(uT*1.6+b*9.))))*.5*uLamp;
  vec2 u=abs(vec2(fract(lo),fract(la))-.5);float gp=max(under(.09,.5-u.x),under(.09,.5-u.y));k*=1.-.85*gp;k*=.35+.65*z;c=mix(c,k,A);}
  c+=GOLD*(uLamp*.030+uSum*.006)*exp(-max(r-1.,0.)*1.7)*(r>1.?1.:.35);}
 // the lamp: one soft cone from the upper left
 {vec2 a=vec2(-.62,.98),d=normalize(B-a),e=q-a;float s=dot(e,d),y=abs(dot(e,vec2(-d.y,d.x))),L=length(B-a),w=.012+.085*s/L;c+=open*GOLD*uLamp*.022*exp(-y*y/(w*w)*1.6)*smoothstep(0.,.10,s)*(1.-smoothstep(L-.10,L+.02,s))*(.8+.4*n2(vec2(s*6.-uT*.2,y*30.)));}
 c=mix(c,c*min(1.,.0040/max(max(c.r,max(c.g,c.b)),1e-5)),smoothstep(roof-.14,roof+.08,q.y)*step(1.,uS.y-uAt.y));
 o=vec4(pow(1.-exp(-max(c,0.)*2.6),vec3(1./2.2))+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
// one ray and one spot for every note
const SV = `#version 300 es
layout(location=0) in vec4 aN;uniform vec2 uS,uAt;uniform float uT,uWide;uniform highp int uMode;out vec2 vP;out float vL,vK;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float a=uT-aN.x,k=fract(aN.x*7.31+aN.z*3.7),off=max(a-aN.y,0.);const vec2 B=vec2(0.,.335);
 float th=(aN.z-.5)*uWide+clamp(a,0.,6.)*-${TURN.toFixed(2)}*.8,ph=-.20+.62*k;vec2 to=B+vec2(tan(clamp(th,-1.25,1.25))*.95,ph*.85-.06);
 vL=aN.w*(a<0.?0.:smoothstep(0.,.05,a)*exp(-off*3.2)*mix(1.,.72,clamp(a,0.,1.)));vP=c;vK=k;vec2 p;
 if(uMode==0){vec2 d=to-B,n=normalize(vec2(-d.y,d.x)+1e-5);float s=c.y*.5+.5,w=mix(.004,.030,s);p=mix(B+normalize(d+1e-5)*.10,to,s)+n*c.x*w;}
 else {p=to+c*.088*vec2(1.+abs(th)*.5,1.);vL*=smoothstep(.125,.17,length(to-B));}
 if(vL<.004||a<0.||off>2.)p=vec2(9.);gl_Position=vec4(vec2(p.x*uAt.y/(.5*uS.x),(p.y*uAt.y+uAt.x)/uS.y*2.-1.),0.,1.);}`;
const SF = `#version 300 es
precision highp float;in vec2 vP;in float vL,vK;uniform highp int uMode;out vec4 o;
void main(){vec3 k=mix(vec3(1.,.62,.24),vec3(1.,.15,.30),step(.72,vK)*.8);float g;
 if(uMode==0){float s=vP.y*.5+.5;g=exp(-vP.x*vP.x*3.6)*(1.-vP.x*vP.x)*mix(.22,.075,sqrt(max(s,0.)));}
 else{vec2 e=abs(vP);float r=length(vP),s=max(e.x,e.y)*.55+r*.45;g=(1.-smoothstep(.13,.24,s))*1.25+exp(-r*r*6.)*.16*max(1.-r,0.);}
 o=vec4(k*g*vL,1.);}`;
export function party(canvas, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false }); if (!gl) throw Error('no graphics'); const beside = gl.getExtension('KHR_parallel_shader_compile');
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const S = make(V, F), N = make(SV, SF), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), ps = pit.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps.at(-1), lo + 12);
  const data = new Float32Array(pit.flatMap(n => [n.start, n.length, .04 + .92 * (n.pitch - lo) / (hi - lo), (n.melody ? .55 : .22) + .45 * Math.sqrt(Math.min(1, n.loudness))])); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(0, 1);
  let up = false; const ready = () => { if (up) return true; if (beside && ![N, S].every(x => gl.getProgramParameter(x.p, beside.COMPLETION_STATUS_KHR))) return false; for (const x of [N, S]) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(x.p) + [...gl.getAttachedShaders(x.p)].map(h => gl.getShaderInfoLog(h)).join(' ')); return up = true; };
  return { kind: 'party', ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const a = h * (1 - top), shore = top ? Math.min(.50 * a, 64 * scale + .30 * a) : a * HOR, to = drop === null ? 1e3 : drop - t;
    const lamp = drop === null ? .30 : to > 0 ? .13 * Math.min(1, Math.max(0, (to - .2) / 1.3)) : (.72 + .38 * Math.exp(to * 1.1)) * (1 - Math.exp(to * 9)), many = drop === null ? .30 : to > 0 ? .16 : .62;
    let sum = 0; for (const n of pit) { const d = t - n.start; if (d < 0) break; if (d < n.length + 1) sum += .12 * (d < n.length ? 1 : Math.exp((n.length - d) * 3.2)); } sum = Math.min(1, sum);
    gl.viewport(0, 0, w, h); for (const x of [S, N]) { gl.useProgram(x.p); gl.uniform2f(x.u('uS'), w, h); gl.uniform2f(x.u('uAt'), shore, a); gl.uniform1f(x.u('uT'), t); }
    gl.useProgram(S.p); gl.uniform1f(S.u('uLamp'), lamp); gl.uniform1f(S.u('uMany'), many); gl.uniform1f(S.u('uSum'), sum); gl.disableVertexAttribArray(0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(N.p); gl.uniform1f(N.u('uWide'), 2 * Math.atan(Math.min(.95, .5 * w / a * .92) / .95)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enableVertexAttribArray(0); for (const m of [0, 1]) { gl.uniform1i(N.u('uMode'), m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pit.length); } gl.disable(gl.BLEND);
  } };
}
