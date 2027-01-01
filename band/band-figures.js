"use strict";
/* The three figures, drawn by a program for the graphics chip, no pictures anywhere. Each is a shape made of formulas, lit by one warm lamp from the upper left and a cool edge from behind.
   figure(gl) gives draw(list): each entry { who, x, y, size (points), a: what the body does right now } */
const VERT = `#version 300 es
in vec2 q; out vec2 uv; uniform vec4 box; void main(){uv=q;gl_Position=vec4(box.xy+q*box.zw,0.,1.);}`;
const FRAG = `#version 300 es
precision highp float; in vec2 uv; out vec4 C;
uniform int who; uniform float t,loud,hop,sq,look,wake,lean,seed; uniform vec3 kern[6]; uniform float px;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sm(-a,-b,k);}
float rb(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 pick(vec3 a,vec3 b){return a.x<b.x?a:b;}   // x distance, y material, z glow
float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}

/* the toaster: old enamel and chrome. It growls with its mouth, and the mouth is as hot as its slots */
vec3 toaster(vec3 p){
 vec3 o=p; p.y-=.06+hop*.55; p.y/=1.-sq*.28; p.xz/=1.+sq*.16; p.xy*=rot(lean*.12+sin(t*40.)*.012*loud);
 vec3 c=p-vec3(0,.42,0); float body=rb(c,vec3(.50,.36,.27),.17);
 body=sx(body,-rb(c-vec3(0,.36,.085),vec3(.36,.2,.045),.03),.03); body=sx(body,-rb(c-vec3(0,.36,-.085),vec3(.36,.2,.045),.03),.03);
 float open=.018+.085*loud; vec3 m=c-vec3(0,-.13,.27); m.y+=m.x*m.x*1.3; float mouth=rb(m,vec3(.19,open,.12),min(open,.05)); body=sx(body,-mouth,.02);
 vec3 r=vec3(body,1.,0.);
 float band=rb(c-vec3(0,-.315,0),vec3(.515,.05,.285),.04); r=pick(r,vec3(band,2.,0.));
 float foot=min(length((vec3(abs(c.x),c.y,abs(c.z))-vec3(.36,-.40,.17))/vec3(1,.7,1))-.055,9.); r=pick(r,vec3(foot*.8,3.,0.));
 // the inside: wires that glow
 float hot=rb(c-vec3(0,.02,0),vec3(.37,.27,.16),.05); r=pick(r,vec3(max(hot,-body-.02),4.,1.));
 // two slices of bread look out, higher when it is loud
 float up=.40+.13*loud+.03*sin(t*3.); for(float i=-1.;i<2.;i+=2.){vec3 b=c-vec3(.02*i,up+.02*i,.085*i); float s=rb(b,vec3(.29,.17,.032),.03); s=sm(s,length((b-vec3(0,.13,0))*vec3(1.,1.5,4.))-.27,.06); r=pick(r,vec3(s*.55,5.,0.));}
 // the lever is its one arm
 float lv=.10-.2*loud; r=pick(r,vec3(cap(c,vec3(.50,lv,0),vec3(.60,lv,0),.022),2.,0.)); r=pick(r,vec3(rb(c-vec3(.63,lv,0),vec3(.045,.032,.07),.03),3.,0.));
 // eyes under heavy brows
 for(float i=-1.;i<2.;i+=2.){vec3 e=c-vec3(.175*i,.105,.262); r=pick(r,vec3(length(e)-.072,6.,0.)); vec3 pu=e-vec3(look*.022,-.008,.045); r=pick(r,vec3(length(pu)-.036,7.,0.));
  vec3 w=e-vec3(-.005*i,.070-.018*loud,.045); w.xy*=rot(-i*(.42+.18*loud)); r=pick(r,vec3(rb(w,vec3(.105,.026,.04),.022),3.,0.));}
 return r;}

/* the moon: dusty stone, a knitted cap, and it breathes */
vec3 moon(vec3 p){
 p.y-=.66+.05*sin(t*1.3)+hop*.35; p.xy*=rot(.10*sin(t*.65)+lean*.1); float br=1.+.045*loud+.012*sin(t*1.3); p/=br; p.y/=1.-sq*.2; p.xz/=1.+sq*.12;
 float d=length(p)-.44; 
 vec3 cr[5]; cr[0]=vec3(-.30,.10,.34); cr[1]=vec3(.33,-.19,.27); cr[2]=vec3(.02,-.37,.27); cr[3]=vec3(-.36,-.20,.20); cr[4]=vec3(.37,.12,.24);
 for(int i=0;i<5;i++){vec3 k=normalize(cr[i])*.475; float R=.085-.011*float(i); d=sx(d,-(length(p-k)-R),.035);}
 d-=.006*noise(p*22.); vec3 r=vec3(d*.9,10.,0.);
 // cheeks, sleeping lids, a small round mouth that hums
 float sk=length(p)-.44; for(float i=-1.;i<2.;i+=2.){vec2 e=p.xy-vec2(.158*i,.035); e*=rot(i*-.10); float arc=abs(length(e-vec2(0,.030))-.066)-.0125; arc=max(arc,e.y-.012-.0*wake); float lid=max(length(vec2(max(arc,0.),max(abs(sk)-.004,0.)))-.008,-p.z); float op=wake>.9?1.:wake>.2&&i>0.?.42:0.; if(p.z>0.){if(op>0.){vec3 w3=vec3(e.x,e.y/op,sk*1.3); r=pick(r,vec3((length(w3)-.064)*op*.7,6.,0.)); vec3 pu=vec3(e.x-look*.020,(e.y+.004)/max(op,.55),(sk-.030)*1.2); r=pick(r,vec3(max((length(pu)-.036)*op*.7,0.-.0),7.,0.));}else r=pick(r,vec3(lid*.8,7.,0.));}}
 float o=.026+.036*loud; vec3 m=p-vec3(0,-.105,.425); float mo=length(m*vec3(1.,1./(.9+.35*loud),1.6))-o; r.x=sx(r.x,-mo,.018); r=pick(r,vec3(max(length(p-vec3(0,-.105,.36))-.05,.0005),8.,0.));
 // the cap: bends over and swings a little late
 float sw=.16*sin(t*.65-.7)+.10*loud; vec3 h=p-vec3(.0,.20,-.02); h.xy*=rot(-.16); float rim=length(vec2(length(h.xz)-.335,(h.y-.02)*.9))-.066; rim+=.008*sin(atan(h.z,h.x)*34.); r=pick(r,vec3(rim*.8,12.,0.));
 vec3 a=vec3(0,.06,0),b=vec3(.13+sw*.3,.36,0),c=vec3(.42+sw*.35,.33-.10*abs(sw),.06),e=vec3(.55+sw*.45,.10-.15*sw,.10);
 float cone=9.; {vec3 pa=h-a,ba=b-a; float k=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); cone=length(pa-ba*k)-mix(.29,.155,k); pa=h-b;ba=c-b;k=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); cone=sm(cone,length(pa-ba*k)-mix(.155,.075,k),.10); pa=h-c;ba=e-c;k=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); cone=sm(cone,length(pa-ba*k)-mix(.075,.036,k),.05);}
 cone=max(cone,-(length(p)-.43)); r=pick(r,vec3(cone*.75,11.,0.)); float pom=length(h-e-vec3(.015,-.05,0))-.075-.014*noise(h*40.); r=pick(r,vec3(pom*.8,12.,0.));
 return r;}

/* popcorn: one kernel that is far too excited */
float fluff(vec3 p,float s){p/=s; const float k=.028; float d=length(p-vec3(0,.05,-.02))-.25;
 d=sm(d,length(p-vec3(.25,.17,.00))-.165,k); d=sm(d,length(p-vec3(-.26,.15,-.01))-.17,k); d=sm(d,length(p-vec3(.11,.33,.01))-.15,k); d=sm(d,length(p-vec3(-.12,.34,-.02))-.16,k); d=sm(d,length(p-vec3(.0,.27,.15))-.12,k);
 d=sm(d,length(p-vec3(.25,-.06,.04))-.15,k); d=sm(d,length(p-vec3(-.25,-.07,.05))-.15,k); d=sm(d,length(p-vec3(.12,-.19,.07))-.14,k); d=sm(d,length(p-vec3(-.13,-.19,.06))-.145,k); d=sm(d,length(p-vec3(.0,.10,-.24))-.20,k); d=sm(d,length(p-vec3(.30,.05,-.12))-.13,k); d=sm(d,length(p-vec3(-.31,.05,-.12))-.13,k); return d*s;}
float crumb(vec3 p,float s){p/=s; float d=length(p)-.26; d=sm(d,length(p-vec3(.24,.14,.05))-.19,.03); d=sm(d,length(p-vec3(-.23,.17,.0))-.2,.03); d=sm(d,length(p-vec3(.02,-.2,.1))-.2,.03); d=sm(d,length(p-vec3(.03,.27,.05))-.17,.03); d=sm(d,length(p-vec3(-.2,-.14,.05))-.17,.03); return d*s;}
vec3 corn(vec3 p){
 vec3 o=p; p.y-=.42+hop*.9; p.y/=1.-sq*.34; p.xz/=1.+sq*.2; p.xy*=rot(lean*.3); float d=fluff(p,1.)-.022*noise(p*8.)-.007*noise(p*23.)+.008; vec3 r=vec3(d*.8,20.,0.);
 // the brown skin it came from, like a little skirt
 float sk=length((p-vec3(0,-.20,.02))*vec3(1.,1.35,1.))-.20; r=pick(r,vec3(max(sk,-(p.y+.15))*.8,21.,0.)); 
 for(float i=-1.;i<2.;i+=2.){vec3 f=p-vec3(.09*i,-.345-.05*hop,.04+.03*hop); r=pick(r,vec3(length(f*vec3(1.,1.5,.8))-.058,21.,0.)); vec3 e=p-vec3(.112*i,.10+.014*i,.262); float R=.092+.016*loud; r=pick(r,vec3(length(e)-R,6.,0.)); vec3 pd=normalize(vec3(look*.45,.10+.4*hop,1.)); r=pick(r,vec3(max(length(e-pd*R)-.050,length(e)-R-.006),7.,0.));
  // arms thrown up when it jumps
  float A=.35+1.5*clamp(hop*3.,0.,1.); vec3 s=vec3(.36*i,.02,.05),h=s+vec3(.15*i*cos(A-.6),.16*sin(A-.6),.03); r=pick(r,vec3(cap(p,s,h,.022),21.,0.)); r=pick(r,vec3(length(p-h)-.042,20.,0.));}
 float mo=.030+.040*loud; vec3 m=p-vec3(0,-.075,.27); m.y-=.028; float mth=max(length(m*vec3(1.,.62/ (.55+loud*.5),1.))-.082,m.y); r.x=sx(r.x,-max(mth,-(p.z-.10)),.010); r=pick(r,vec3(length((p-vec3(0,-.10,.135))*vec3(1.,1.,1.))-.075,9.,0.)); r=pick(r,vec3(length((p-vec3(0,-.145-.01*loud,.20))*vec3(1.,1.6,1.))-.040,8.,0.));
 for(int i=0;i<6;i++){if(kern[i].z<=0.)continue; vec3 k=o-vec3(kern[i].xy,.1+.06*float(i%3)); float bd=length(k-vec3(0,.02,0))-.11*kern[i].z; if(bd>.06){r.x=min(r.x,bd);continue;} k.xy*=rot(kern[i].x*9.+float(i)); r=pick(r,vec3(crumb(k,.20*kern[i].z)*.8,20.,0.));}
 return r;}
vec3 map(vec3 p){return who==0?toaster(p):who==1?moon(p):corn(p);}
vec3 nor(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
// a dark room with one soft window of warm light and a thin cool one behind
vec3 room(vec3 d){float w=smoothstep(.62,.9,dot(d,normalize(vec3(-.55,.75,.5))));float c=smoothstep(.75,.97,dot(d,normalize(vec3(.8,.25,-.55))));float f=smoothstep(.1,-.5,d.y);return vec3(.018,.018,.02)+w*vec3(1.35,1.1,.82)+c*vec3(.30,.42,.62)+f*vec3(.05,.042,.035)+.06*smoothstep(-.2,.9,d.y);}
void main(){
 vec2 s=vec2(uv.x*2.-1.,uv.y*2.)*1.02; vec3 ro=vec3(0,.72,4.4),ta=vec3(0,.62,0),f=normalize(ta-ro),ri=normalize(cross(f,vec3(0,1,0))),up=cross(ri,f); vec2 sc=vec2(s.x*.98,s.y*.98-.36-.62+.0); vec3 rd=normalize(f*4.4+ri*sc.x+up*sc.y);
 float d=3.2,near_=9.; vec3 h=vec3(0); bool hit=false; vec3 ce=vec3(0,who==0?.62+hop*.5:who==1?.80:.62+hop*.5,0)-ro; float along=dot(ce,rd),miss=length(ce-rd*along); bool may=miss<(who==2?1.02:.86);      // most of the window is empty: those points are free
 if(may)for(int i=0;i<72;i++){vec3 p=ro+rd*d;h=map(p);near_=min(near_,h.x/d);if(h.x<.0012*d*.5){hit=true;break;}d+=h.x*.92;if(d>5.9)break;}
 vec3 L=normalize(vec3(-.55,.80,.62)); vec4 o=vec4(0);
 if(hit){vec3 p=ro+rd*d,n=nor(p),r=reflect(rd,n);float m=h.y;
  float ao=clamp(1.-1.9*(.05-map(p+n*.05).x)-1.1*(.13-map(p+n*.13).x)-.5*(.28-map(p+n*.28).x),0.,1.);
  float sh=1.,k=.03;for(int i=0;i<14;i++){float q=map(p+n*.01+L*k).x;sh=min(sh,9.*q/k);k+=clamp(q,.02,.14);if(sh<.01||k>1.4)break;}sh=clamp(sh,0.,1.);sh=sh*sh*(3.-2.*sh);
  float df=max(dot(n,L),0.)*sh,sky=.5+.5*n.y,rim=pow(1.-max(dot(n,-rd),0.),3.),back=max(dot(n,normalize(vec3(.8,.3,-.6))),0.); vec3 key=vec3(1.5,1.27,.98),cool=vec3(.34,.46,.66),c;
  #define LIT(A) ((A)*(key*df+vec3(.10,.10,.115)*sky*ao+cool*back*.35*ao+vec3(.09,.065,.045)*max(-n.y,0.)*ao))
  if(m<1.5){vec3 a=vec3(.40,.055,.04)*(.94+.1*noise(p*5.));float worn=smoothstep(.62,.8,noise(p*7.+3.))*smoothstep(.0,.5,abs(n.x)+max(n.y,0.)-.45);a=mix(a,vec3(.20,.16,.13),worn*.5);c=LIT(a)+room(r)*(.05+.4*rim)*ao*(.4+.6*sh)+pow(max(dot(r,L),0.),70.)*sh*.8;}
  else if(m<2.5){c=room(r)*vec3(.92,.90,.86)*(.25+.75*ao);c+=vec3(.9,.32,.08)*.25*loud*max(n.y,0.);}
  else if(m<3.5){c=LIT(vec3(.018,.017,.017))+room(r)*(.035+.25*rim)*ao;}
  else if(m<4.5){float w=.55+.45*sin(p.y*95.);float g=.32+1.5*loud;c=mix(vec3(.25,.03,.005),vec3(1.6,.52,.10),w*min(g,1.2))*g;}
  else if(m<5.5){float cr=smoothstep(.0,.16,noise(p*14.)*.16);float crust=smoothstep(.02,.034,abs(n.z)<.6?.05:0.);vec3 a=mix(vec3(.62,.40,.18),vec3(.30,.13,.04),clamp(crust+noise(p*9.)*.25,0.,1.));c=LIT(a)+vec3(1.,.35,.07)*.55*loud*smoothstep(.95,.70,p.y-hop*.55)*.8;}
  else if(m<6.5){c=LIT(vec3(.74,.71,.64))+room(r)*(.04+.3*rim)*ao+pow(max(dot(r,L),0.),120.)*sh;}
  else if(m<7.5){c=vec3(.006)+room(r)*.10+pow(max(dot(r,normalize(vec3(-.45,.7,.75))),0.),90.)*1.4;}
  else if(m<8.5){c=who==2?LIT(vec3(.62,.14,.10)):vec3(.05,.012,.01)+vec3(.35,.10,.05)*loud*.25;}
  else if(m<9.5){c=vec3(.035,.008,.006);}
  else if(m<10.5){float n1=noise(p*6.);vec3 a=mix(vec3(.60,.56,.47),vec3(.42,.39,.34),smoothstep(.35,.75,n1));c=LIT(a)+vec3(.95,.80,.52)*(.055+.17*loud)*(.55+.45*ao)+cool*rim*.35;c+=vec3(.55,.22,.14)*.10*(smoothstep(.13,.0,length(p.xy-vec2(.24,.57)))+smoothstep(.13,.0,length(p.xy-vec2(-.24,.57))));}
  else if(m<11.5){float st=smoothstep(-.1,.1,sin((p.y*1.0+p.x*.55)*34.));vec3 a=mix(vec3(.07,.10,.20),vec3(.13,.18,.33),st)*(.8+.35*noise(p*60.));c=LIT(a*1.5)+cool*rim*.16;}
  else if(m<12.5){c=LIT(vec3(.72,.67,.58)*(.75+.35*noise(p*55.)))+cool*rim*.2;}
  else if(m<20.5){float n1=noise(p*5.+1.7),deep=1.-ao;vec3 a=mix(vec3(.93,.88,.76),vec3(.95,.60,.14),clamp(deep*2.2+.55*n1-.24,0.,1.));c=LIT(a)+a*vec3(1.,.72,.42)*.13*(1.-df)*ao+vec3(1.,.9,.7)*rim*.10;}
  else{c=LIT(vec3(.33,.135,.03))+room(r)*(.06+.3*rim)*ao;}
  c*=mix(.72,1.,clamp(seed,0.,1.)); c=c/(1.+.42*c); c=pow(c,vec3(.4545)); o=vec4(c,1.);}
 else {// the floor: the light it stands in, its shadow, and what glows falls on the ground
  float q=(0.-ro.y)/rd.y; if(rd.y<0.&&q<9.){vec3 p=ro+rd*q; float R=length(p.xz*vec2(1.,1.)); float away=who==1?.55:hop*.9; float w=.50+away*.35; float a=exp(-pow(R/w,2.)*2.2)*(.82-.45*clamp(away,0.,1.)); vec3 g=(who==0?vec3(1.,.36,.08)*loud*.30:who==1?vec3(.95,.80,.52)*(.05+.10*loud):vec3(0.))*exp(-R*R*1.7); float ed=smoothstep(0.,.22,uv.x)*smoothstep(1.,.78,uv.x)*smoothstep(0.,.10,uv.y); o=vec4(g*.55,a*.9)*ed;}}
 C=o;}`;
export function figures(gl) {
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
  const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P));
  const B = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const q = gl.getAttribLocation(P, "q"); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ["box", "who", "t", "loud", "hop", "sq", "look", "wake", "lean", "seed", "kern", "px"]) U[n] = gl.getUniformLocation(P, n);
  const WHO = { toaster: 0, moon: 1, popcorn: 2 };
  return list => {      // W, H in points; y counts from the floor line up
    const c = gl.canvas, W = c.clientWidth, H = c.clientHeight, k = c.width / W; gl.viewport(0, 0, c.width, c.height); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(P); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const f of list) { const S = f.size * f.grow; if (S < 2) continue; const x0 = (f.x - S / 2) / W, y0 = (f.y - S * .14) / H; gl.uniform4f(U.box, x0 * 2 - 1, y0 * 2 - 1, S / W * 2, S / H * 2); gl.uniform1i(U.who, WHO[f.who]); for (const n of ["t", "loud", "hop", "sq", "look", "wake", "lean"]) gl.uniform1f(U[n], f[n] || 0); gl.uniform1f(U.seed, f.lit ?? 1); gl.uniform1f(U.px, 2.04 / (S * k)); gl.uniform3fv(U.kern, f.kern || new Float32Array(18)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  };
}
