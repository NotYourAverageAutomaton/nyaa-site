/* worlds.js, a study. The tune as a place: 'sea' (pirates), 'rain', 'deep' (boss fight). What is still to come is there to see before it sounds.
   world(canvas, kind, notes, { drop }) -> { draw(t) }. Every picture comes from notes and time alone. */
const DROPS = 14, AHEAD = 7, SPEED = 3.2, NOW = 1.75, TW = 1024, TH = 512;
const V = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const NV = `#version 300 es
layout(location=0) in vec4 aN;uniform float uT;out vec3 vP;out float vL,vW;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1);float a=aN.x-uT+${(NOW / SPEED).toFixed(4)},b=a+max(aN.y,.12),w=mix(.016,.008,aN.z),pad=.10;float z=mix(a-pad,b+pad,c.y);
 vP=vec3((c.x*2.-1.)*2.6,(z-a)/pad,(b-z)/pad);vL=aN.w;vW=w;gl_Position=vec4((aN.z+(c.x*2.-1.)*w*2.6)*2.-1.,(z+1.)/${(AHEAD + 1).toFixed(1)}*2.-1.,0.,1.);}`;
const NF = `#version 300 es
precision highp float;in vec3 vP;in float vL,vW;uniform float uThin;out vec4 o;void main(){float e=smoothstep(-1.,1.,vP.y)*smoothstep(-1.,1.,vP.z),d=vP.x*vW/uThin;o=vec4(exp(-vP.x*vP.x)*e*vL,0.,0.,exp(-d*d)*e*vL);}`;
const F = kind => `#version 300 es
#define KIND ${({ sea: 0, rain: 1, deep: 2 })[kind]}
precision highp float;uniform vec2 uS;uniform float uWide;uniform vec2 uAt;uniform float uT,uDrop,uHit,uSince,uCalm;uniform sampler2D uN;uniform vec4 uD[${DROPS}];uniform vec3 uBig;out vec4 o;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec2 note2(vec2 p){float v=(p.y/${SPEED.toFixed(1)}+1.)/${(AHEAD + 1).toFixed(1)},u=p.x/uWide+.5;if(u<0.||u>1.||v>1.||v<0.)return vec2(0.);return texture(uN,vec2(u,v)).ra;}
float note(vec2 p){return note2(p).x;}

#if KIND==0
float wall(vec2 p){float z=uDrop-p.y+.5*sin(p.x*.45+1.)+.22*sin(p.x*1.3);return exp(-z*z*(z>0.?.75:.10))*(2.05+.25*sin(p.x*.7+uT))*step(-90.,uDrop);}
float hgt(vec2 p){float y=p.y+uT*${SPEED.toFixed(1)};                       // the sea moves toward us with the music
 return (.17*sin(y*.62+.5*sin(p.x*.33)+uT*.2)+.10*sin(y*1.13-p.x*.41+1.7)+.055*sin(y*1.9+p.x*.83+uT*.5)+.026*sin(y*3.7-p.x*1.7+uT*.9)+.013*sin(y*6.1+p.x*3.1))*uCalm+note(p)*.13*(1.+.6*exp(-p.y*.5))+wall(p);}
#elif KIND==1
float wall(vec2 p){return 0.;}
float hgt(vec2 p){vec2 u=vec2(p.x/10.+.5,(p.y+.6)/10.);vec2 e=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(1.),vec2(.94),u);return .006*sin(p.x*1.3+uT*.5)*sin(p.y*.9-uT*.4)+.003*sin(p.x*3.1-p.y*2.3+uT*.8)+texture(uN,u).r*e.x*e.y;}        // black water, nearly still; the rings lie in the sheet
#else
float wall(vec2 p){return 0.;}
float hgt(vec2 p){float y=p.y+uT*.5;                                          // a cloth over something large: uBig = where it is (x, z) and how far it has risen
 vec2 d=p-uBig.xy;float u=uBig.z,b=0.;float body=exp(-(d.x*d.x*.16/(1.+u*.5)+d.y*d.y*.30/(1.+u*.5)));
 b=body*(.55+1.75*u)+u*1.55*exp(-(d.x*d.x*1.5+d.y*d.y*.9));float sp=exp(-d.x*d.x*2.2)*body;b+=sp*(.16+.10*u)*(.6+.4*sin(d.y*3.4+1.));                                                       // a back with a spine
 b+=u*.55*(exp(-dot((d-vec2(-1.9,.3))*vec2(1.5,.8),(d-vec2(-1.9,.3))*vec2(1.5,.8)))+exp(-dot((d-vec2(1.9,.3))*vec2(1.5,.8),(d-vec2(1.9,.3))*vec2(1.5,.8))));   // shoulders
 float far=1./(1.+p.y*p.y*.02);float f=far*.030*sin(p.x*2.1+sin(y*1.1)*1.3+y*.6)+far*.018*sin(p.x*4.3-y*1.7+sin(p.x))+far*far*.010*sin(p.x*8.3+y*2.9);return b+f*(1.-.55*u)+note(p)*.10;}
#endif
void main(){vec2 q=vec2(gl_FragCoord.x-.5*uS.x,gl_FragCoord.y-uAt.x)/uAt.y;float tall=step(uS.x,uAt.y);float shake=uHit*.004;vec3 ro=vec3(0.,1.32+.10*sin(uT*.7),-.6);float dip=.13;
#if KIND==1
 ro=vec3(.05*sin(uT*.21),1.25,-.4);dip=.30;
#elif KIND==2
 ro=vec3(.12*sin(uT*.17),1.75,-1.2);dip=.24-.20*uBig.z;
#endif
 vec3 rd=normalize(vec3(q.x,q.y-dip+shake,mix(.92,1.0,tall)));
 float up=max(wall(ro.xz+vec2(0.,.9)),wall(ro.xz));ro.y+=up*1.12;rd.y-=.10*up;rd=normalize(rd);       // we are lifted over it
 float t=.35,pt=t,hit=-1.;vec3 p;for(int i=0;i<72;i++){p=ro+rd*t;float d=p.y-hgt(p.xz);if(d<.002*t){float a=pt,b=t;for(int k=0;k<5;k++){float m=.5*(a+b);vec3 e=ro+rd*m;if(e.y<hgt(e.xz))b=m;else a=m;}hit=b;break;}pt=t;t+=max(.03,d*.42)+t*.006;if(t>42.||p.y>3.2&&rd.y>0.)break;}
 if(hit<0.&&rd.y<-.004&&p.y<2.6)hit=min(ro.y/-rd.y,90.);                       // out of steps: the calm plain far away
 vec3 L=normalize(vec3(.16,.115,1.)),sky=vec3(.0008,.0009,.0013)+vec3(.0045,.0062,.0115)*exp(-max(rd.y,0.)*11.),fog=sky;
 float m=dot(rd,L);
#if KIND==0
 float moon=smoothstep(.99958,.99976,m);sky+=vec3(1.,.90,.74)*(moon*.62*(.72+.28*h1(floor(q*0.))*0.+.28*smoothstep(-.02,.02,rd.y-L.y+.004))+.045*pow(max(m,0.),1400.)+.014*pow(max(m,0.),160.)+.0022*pow(max(m,0.),14.));fog+=vec3(1.,.90,.74)*.0022*pow(max(m,0.),14.);
#elif KIND==1
 sky=fog=vec3(.0008,.0009,.0013)+vec3(.0035,.0045,.0080)*exp(-max(rd.y,0.)*7.);sky+=vec3(1.,.82,.56)*(.9*smoothstep(.99985,.99995,m)+.05*pow(max(m,0.),1800.)+.008*pow(max(m,0.),120.));
#else
 sky=fog=vec3(.0007,.0008,.0011)+vec3(.0030,.0036,.0060)*exp(-max(rd.y,0.)*6.);
#endif
 vec3 c=sky;
 if(hit>0.){p=ro+rd*hit;float e=.012+.004*hit;float h=hgt(p.xz);vec3 n=normalize(vec3(h-hgt(p.xz+vec2(e,0.)),e,h-hgt(p.xz+vec2(0.,e))));
  vec3 r=reflect(rd,n);float fr=.03+.97*pow(max(1.-max(dot(n,-rd),0.),0.),5.),s=max(dot(r,L),0.),nt=note(p.xz),th=note2(p.xz).y;
  vec3 env=vec3(.008,.011,.019)*exp(-max(r.y,0.)*5.)+vec3(.0012);
  c=env*fr*1.6+vec3(1.,.95,.87)*(pow(s,14.)*.10+pow(s,90.)*.75+pow(s,700.)*3.)*(.25+.75*fr);
#if KIND==1
  for(int i=0;i<${DROPS};i++){vec4 d=uD[i];if(d.z<=0.)continue;float r=distance(p.xz,d.xy),w=r-d.z*1.55;c+=vec3(1.,.80,.50)*d.w*(exp(-r*r*70.)*exp(-d.z*7.)*2.2+exp(-w*w*900.)*exp(-d.z*1.7)*.22);}      // the light where it lands, and a bright ring
  if(uSince>0.){float w=distance(p.xz,vec2(.4,5.))-uSince*5.5;c+=vec3(1.,.84,.58)*exp(-w*w*60.)*exp(-uSince*.9)*.55;}
#endif
#if KIND==2
  c+=vec3(1.,.95,.87)*pow(max(dot(n,normalize(vec3(-.55,.35,.55))),0.),9.)*.10*(.4+.6*uBig.z)+env*.5;      // one lamp from behind left: only the edge of it shows
  {vec2 g=p.xz-uBig.xy;float a=smoothstep(.62,.98,uBig.z),x=abs(g.x)-.36,y=(h-2.72)-x*.42;c+=vec3(1.,.66,.26)*exp(-x*x*70.)*exp(-y*y*900.)*step(g.y,.1)*a*5.;c+=vec3(1.,.66,.26)*exp(-x*x*14.)*exp(-y*y*30.)*step(g.y,.1)*a*.10;}       // and then it opens its eyes
#endif
#if KIND!=1
  float dz=p.z-${NOW.toFixed(2)},near=dz>0.?exp(-dz*dz*2.2):exp(dz*.75);c+=vec3(1.,.80,.50)*(th*th*(near*2.6+.05)+nt*nt*near*.05);       // a note is a thread of light; it burns where it sounds and trails toward us
#endif
  c+=mix(vec3(.05,.30,.75),vec3(.45,.12,.80),smoothstep(-4.,4.,p.x))*pow(max(1.-abs(dot(n,rd)),0.),3.)*.035*smoothstep(.25,1.6,h);      // a breath of color in the high water
  c=mix(c,fog,1.-exp(-hit*.028-pow(hit/26.,4.)));}
#if KIND==1
 for(int i=0;i<${DROPS};i++){vec4 d=uD[i];if(d.z>0.||d.z<-3.)continue;vec3 w=vec3(d.x,min(-d.z*4.6,2.35+.25*sin(d.x*9.)),d.y),v=w-ro;float z=dot(v,rd);vec3 e=v-rd*z;float hang=step(2.3,-d.z*4.6);if(z>0.&&(hit<0.||z<hit)){float side=length(e.xz)*uAt.y/z,up=abs(e.y)*uAt.y/z;c+=vec3(1.,.86,.62)*d.w*mix(exp(-side*side*.55)*exp(-up*.035),exp(-(side*side*.16+up*up*.030))+.10*exp(-(side*side+up*up)*.004),hang)*.9;}}
#endif
 c+=vec3(1.,.93,.82)*exp(-max(uSince,0.)*2.6)*step(0.,uSince)*.0025*(1.-.5*length(q));       // the drop: one wave of light, not a flicker
 o=vec4(pow(1.-exp(-c*2.4),vec3(1./2.2))+(h1(gl_FragCoord.xy)-.5)/255.,1.);}`;
const RF = `#version 300 es
precision highp float;uniform float uSince;uniform vec4 uD[${DROPS}];out vec4 o;
void main(){vec2 p=vec2(gl_FragCoord.x/${TW}.*10.-5.,gl_FragCoord.y/${TH}.*10.-.6);float h=0.;
 for(int i=0;i<${DROPS};i++){vec4 d=uD[i];if(d.z<=0.)continue;float r=distance(p,d.xy),w=r-d.z*1.55;h+=d.w*.020*cos(w*24.)*exp(-w*w*16.)*exp(-d.z*.85)/(.45+r*.5);}
 if(uSince>0.){float r=distance(p,vec2(.4,5.)),w=r-uSince*5.5;h+=.15*exp(-w*w*2.4)*exp(-uSince*.55);h+=.022*cos(w*12.)*exp(-w*w*.7)*exp(-uSince*.6);}
 o=vec4(h,0.,0.,1.);}`;
export function world(canvas, kind, notes, { drop = null, scale = 1 } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false, }); if (!gl) throw Error('no graphics'); gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('EXT_color_buffer_float'); const beside = gl.getExtension('KHR_parallel_shader_compile');      // translate the programs beside the sound, never in front of it
  const make = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); const u = {}; return { p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n)) }; };
  const N = kind === 'rain' ? make(V, RF) : make(NV, NF), S = make(V, F(kind)), pit = notes.filter(n => n.pitch !== null).sort((a, b) => a.start - b.start), drums = notes.filter(n => n.pitch === null), ps = pit.map(n => n.pitch).sort((a, b) => a - b), lo = ps[0], hi = Math.max(ps.at(-1), lo + 12);
  const data = new Float32Array(pit.flatMap(n => [n.start, n.length, .08 + .84 * (n.pitch - lo) / (hi - lo), .3 + .7 * Math.sqrt(Math.min(1, n.loudness))])), buf = gl.createBuffer(); gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(0, 1);
  const tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, TW, TH, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  // rain: every note is a drop. It lands when it sounds (z = seconds since, negative = still falling); right before the big one all of them hang still
  const at = (n, i) => [((n.pitch - lo) / (hi - lo) - .5) * 4.6, 1.5 + ((i * .618034) % 1) * 4.2];
  function rain(t) { const o = new Float32Array(DROPS * 4); let k = 0; for (let i = pit.length - 1; i >= 0 && k < DROPS; i--) { const n = pit[i], since = t - n.start; if (since < -.5 || since > 3.2) continue; if (n.loudness < .10 && since > 1) continue; const [x, z] = at(n, i); let s = since; if (drop !== null && n.start >= drop && t < drop) s = Math.min(since, -.0001); o.set([x, z, s || -.0001, .35 + .65 * Math.sqrt(Math.min(1, n.loudness))], 4 * k++); } return o; }
  // deep: it circles under the cloth, comes closer with the climb, and rises at the drop
  function deep(t) { const to = drop === null ? 1e3 : drop - t, near = drop === null ? .25 : to > 0 ? Math.exp(-Math.max(0, to - .5) * .16) : 1, up = drop === null ? .12 + .08 * Math.sin(t * .3) : to > 0 ? .10 * near : 1 - Math.exp(to * 3.4) * (1 + 1.2 * -to); return [Math.sin(t * .45) * 3.4 * (1 - near), 4.2 + (1 - near) * 4.2 + Math.cos(t * .3) * (1 - near), Math.max(0, up) * (to > 0 ? 1 : .86 + .14 * Math.exp(to * .2))]; }
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('no sheet for the notes');
  let up = false; const ready = () => { if (up) return true; if (beside && ![N, S].every(x => gl.getProgramParameter(x.p, beside.COMPLETION_STATUS_KHR))) return false; for (const x of [N, S]) if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) throw Error('a program did not link: ' + gl.getProgramInfoLog(x.p)); return up = true; };
  return { kind, ready, setScale(s) { scale = s; }, end() { gl.getExtension('WEBGL_lose_context')?.loseContext(); }, draw(t, top = 0) {
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, TW, TH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(N.p); if (kind === 'rain') { gl.uniform1f(N.u('uSince'), drop === null ? -1 : t - drop); gl.uniform4fv(N.u('uD'), rain(t)); gl.drawArrays(gl.TRIANGLES, 0, 3); } else { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.blendEquationSeparate(gl.FUNC_ADD, gl.MAX); gl.uniform1f(N.u('uT'), t); gl.uniform1f(N.u('uThin'), w < h ? .0022 : .0016); gl.enableVertexAttribArray(0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, pit.length); gl.disable(gl.BLEND); gl.disableVertexAttribArray(0); }
    let hit = 0; for (const d of drums) { const a = t - d.start; if (a >= 0 && a < .6) hit += d.loudness * Math.exp(-a * 11); }
    const to = drop === null ? 1e3 : drop - t, calm = drop === null ? 1 : to > 0 ? .35 + .65 * Math.min(1, Math.max(0, (to - 1) / 5)) : 1 + .9 * Math.exp(to * .25);                      // the sea holds its breath before the drop, and is higher after it
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.useProgram(S.p); gl.uniform2f(S.u('uS'), w, h); { const a = h * (1 - top); gl.uniform2f(S.u('uAt'), a * .5, a); } gl.uniform1f(S.u('uWide'), w < h ? 6.5 : 11); gl.uniform1f(S.u('uT'), t); gl.uniform1f(S.u('uDrop'), drop === null ? -99 : to * SPEED); gl.uniform1f(S.u('uSince'), drop === null ? -1 : -to); gl.uniform1f(S.u('uHit'), Math.min(1, hit)); gl.uniform1f(S.u('uCalm'), calm); if (kind === 'rain') gl.uniform4fv(S.u('uD'), rain(t)); if (kind === 'deep') gl.uniform3fv(S.u('uBig'), deep(t)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  } };
}
