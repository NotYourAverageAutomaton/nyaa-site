// made by build_duo.py from a.js. Two of us, facing each other. data-only="1" on body draws only the left one
const FS=`#version 300 es
precision highp float;precision highp int;
out vec4 o;uniform vec2 uR,uC,uE;uniform float uF,uT,uB,uO,uW;   // uO: how far he is his own; uW: how white
const float HALF=2.25,TURN=1.02;const bool ONLY=false;
float rb(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 cell(vec3 p,out float id){id=p.x<0.?-1.:1.;vec3 q=p-vec3(id*HALF,0.,0.);q.xz*=rt(-id*TURN);return q;}
vec2 look(float id){float k=id<0.?uE.x:uE.y;return vec2(mix(id*.12,id*TURN*.94,k),mix(-.04,.16,k)+.03*sin(uT*.7+id));}
vec3 head(vec3 q,float me){vec2 e=look(me);q-=vec3(0.,3.52,.04);q.xz*=rt(e.x);q.yz*=rt(e.y*.30);return q;}
float bot(vec3 q,float me){if(ONLY&&me>0.)return 9.;float b=rb(q-vec3(0.,1.42,0.),vec3(1.06,1.18,.86),.84),n=max(length(q.xz-vec2(0.,.02))-.27,abs(q.y-2.72)-.30);n+=.012*smoothstep(-.2,.2,sin(q.y*62.));return min(min(b,n),rb(head(q,me),vec3(.80,.60,.64),.575));}
float solid(vec3 p){float id;vec3 q=cell(p,id);return bot(q,id);}
float map(vec3 p){float id;vec3 q=cell(p,id);return min(bot(q,id),abs(p.x)+.6);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*solid(p+e.xyy)+e.yyx*solid(p+e.yyx)+e.yxy*solid(p+e.yxy)+e.xxx*solid(p+e.xxx));}
float ao(vec3 p,vec3 n){float s=0.,k=1.;for(int i=1;i<5;i++){float h=.05+.13*float(i);s+=(h-min(solid(p+n*h),p.y+n.y*h))*k;k*=.62;}return clamp(1.-1.1*s,0.,1.);}
vec3 env(vec3 d){float a=smoothstep(.16,.02,abs(d.x*.5+d.z*.10+.30))*smoothstep(.25,.72,d.y)*smoothstep(1.02,.80,d.y),b=smoothstep(.10,.0,abs(d.x-.90))*smoothstep(-.35,.1,d.y)*smoothstep(.95,.3,d.y);return vec3(.010,.0105,.012)+vec3(1.,.985,.96)*a*1.15+vec3(.80,.90,1.)*b*.5;}
float vz(vec2 p){vec2 v=abs(p)-vec2(.60,.235)+.225;return length(max(v,0.))+min(max(v.x,v.y),0.)-.225;}
void main(){vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),s=(fc-uC)/uF;
  vec3 ro=vec3(0.,4.1,14.),ta=vec3(0.,2.15,0.),f=normalize(ta-ro),r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f),rd=normalize(f*2.+r*s.x-u*s.y);
  vec3 c=vec3(0.);float t=8.,T=-1.;                                            // nothing stands higher than 4.2: begin there
  {float end=min(40.,rd.y<-.001?-ro.y/rd.y:40.);for(int i=0;i<120;i++){float d=map(ro+rd*t);if(d<.0015*t*.3){T=t;break;}t+=d*.92;if(t>end)break;}
    vec3 p=ro+rd*(T>0.?T:end);float D=length(p.xz),fog=exp(-max(D-4.,0.)*.22);
    if(T>0.){float id;vec3 q=cell(p,id);const bool me=true;vec3 n=nor(p),e=reflect(rd,n),h=head(q,id);float a=ao(p,n),fr=.045+.955*pow(1.-max(dot(n,-rd),0.),5.);
      vec3 al=mix(vec3(.030,.030,.032),vec3(.74,.725,.70),1.);float kw=pow(clamp(dot(n,normalize(vec3(-.45,.85,.35)))*.62+.38,0.,1.),1.6),kf=clamp(dot(n,normalize(vec3(.85,-.10,.5)))*.6+.4,0.,1.);
      c=al*((kw*.85+.05)*a+vec3(.55,.72,1.)*.16*kf*kf*a)+env(e)*(.18+.82*fr)*.62*mix(.35,1.,a);
      if(length(q.xz-vec2(0.,.02))<.285&&q.y>2.42&&q.y<3.03)c=(vec3(.016)*(max(n.y,0.)*.8+.2)*a+env(e)*.30*a)*smoothstep(2.99,2.80,q.y);          // the neck: dark ribs, as on nizbot.com, on every one of them
      float se=abs(q.y-1.98-.05*q.x*q.x);if(q.y<2.4)c*=1.-.7*smoothstep(.022,.006,se);
      if(h.z>0.&&q.y>2.9){float v=vz(h.xy),px=T*.5/uF*1.5;vec3 g=vec3(.0012);float bl=1.-.95*uB*step(0.,id*sin(uT*.6));for(int i=0;i<2;i++){vec2 w=h.xy-vec2(i==0?-.235:.235,0.),b=vec2(.060,max(.088*bl,.006));float rr=min(b.x,b.y);vec2 k=abs(w)-b+rr;float m=length(max(k,0.))+min(max(k.x,k.y),0.)-rr;vec2 y=w/vec2(.175,.11);g+=mix(vec3(.085,.092,.105),vec3(1.5,1.4,1.24),1.)*smoothstep(px,-px,m)+mix(vec3(.005),vec3(1.,.9,.76)*.12*bl,1.)*exp(-dot(y,y));}c=mix(c,g,smoothstep(px,-px,v));}
      }
    else{float id;vec3 q=cell(p,id);c=rd.y<0.?vec3(.013,.0126,.012)*smoothstep(.5,2.1,length(q.xz)):vec3(0.);}
    c*=fog;}
  c+=vec3(.0018);c=c*1.25/(1.+c*.42);c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  uvec2 z=uvec2(gl_FragCoord.xy);uint n=z.x*73u^z.y*151u;n=(n^(n>>5))*40503u;c+=(float(n>>8&255u)/255.-.5)*1.5/255.;o=vec4(c,1.);}`;
const cv=document.getElementById('c'),calm=matchMedia('(prefers-reduced-motion: reduce)'),finger=matchMedia('(hover: none)');const only=document.body.dataset.only!==undefined,dark=location.hash.includes('dark');let born=0,g,P,U={},Z=1,E=[0,0],px=null,last=0,seen=true,raf=0,sum=0,cnt=0;
function off(){g=null;cancelAnimationFrame(raf);raf=0;cv.style.display='none';cv.parentNode.classList.add('still')}
function go(){if(!raf&&g&&seen&&!document.hidden)raf=requestAnimationFrame(frame)}
function init(){g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!location.hash.includes('any')});if(!g)return off();const N=g.getExtension('WEBGL_debug_renderer_info');if(!location.hash.includes('any')&&/swiftshader|llvmpipe|softpipe|basic render|software/i.test(g.getParameter(N?N.UNMASKED_RENDERER_WEBGL:g.RENDERER)))return off();
  
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();off()},{once:true});
  const s=(t,x)=>{const h=g.createShader(t);g.shaderSource(h,only?x.replace('ONLY=false','ONLY=true'):x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));return h};P=g.createProgram();g.attachShader(P,s(g.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,s(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(P,0,'a');g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){console.error(g.getProgramInfoLog(P));return off()}
  g.useProgram(P);for(const n of['uR','uC','uE','uF','uT','uB','uO','uW'])U[n]=g.getUniformLocation(P,n);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);size();go()}
let K={};function size(){if(!g)return;const w=cv.clientWidth,h=cv.clientHeight,z=Math.min(devicePixelRatio||1,1.5)*Z,ph=w<h;cv.width=w*z;cv.height=h*z;const q=document.querySelector('.say'),b=ph&&q?q.getBoundingClientRect().bottom-cv.getBoundingClientRect().top:0;if(b)cv.parentNode.style.setProperty('--b',b+'px');K=ph?{x:w*.5,y:h*.50,f:w*1.02}:{x:w*.5,y:h*.53,f:Math.min(h*.98,w*.62)};K.z=z}
function draw(t){g.viewport(0,0,cv.width,cv.height);g.uniform2f(U.uR,cv.width,cv.height);g.uniform2f(U.uC,K.x*K.z,K.y*K.z);g.uniform1f(U.uF,K.f*K.z);g.uniform2fv(U.uE,E);g.uniform1f(U.uT,t);const b=t%5.3;g.uniform1f(U.uB,b>5&&b<5.16?Math.sin((b-5)/.16*Math.PI):0);const k=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)},a=calm.matches?9:t-born;g.uniform1f(U.uO,k((a-2.2)/.7));g.uniform1f(U.uW,dark?0:k((a-2.6)/1.6));g.drawArrays(g.TRIANGLES,0,3);cv.style.opacity=1}
function frame(n){raf=0;const t=n/1000;if(calm.matches){draw(1.2);return}
  if(n-last>30){if(last&&n-last<400){sum+=n-last;if(++cnt===10){const m=sum/cnt;if(m>45){if(Z>.45){Z*=.7;size()}else if(m>140)return off()}sum=cnt=0}}last=n;if(!born)born=t;const s=t%14,w=px||[s>5&&s<7.4?1:0,s>9&&s<11.4?1:0];for(const i of[0,1])E[i]+=(w[i]-E[i])*.09;draw(t)}go()}
for(const n of document.querySelectorAll('[data-side]')){const i=+n.dataset.side,on=()=>px=i?[0,1]:[1,0],off=()=>px=null;n.addEventListener('pointerenter',on);n.addEventListener('focus',on);n.addEventListener('pointerleave',off);n.addEventListener('blur',off)}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=0;go()}).observe(cv);document.addEventListener('visibilitychange',()=>{last=0;go()});addEventListener('resize',()=>{size();go()});document.fonts.ready.then(()=>{size();go()});init();
