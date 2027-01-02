/* The drawing program: one for all creatures. Warm lamp from the upper left, a cool edge from behind, a dark room. */
import { ORDER } from "./body.js?v=d29944"; import { FIGS } from "./figs.js?v=346803";
const V = `#version 300 es
in vec2 q; out vec2 uv; uniform vec4 box; void main(){uv=q;gl_Position=vec4(box.xy+q*box.zw,0.,1.);}`;
const F = `#version 300 es
precision highp float; in vec2 uv; out vec4 C;
uniform int body,stand,top,eyes,mouth,made,pat,mood; uniform vec3 sz,c1,c2,M; uniform vec4 E[3],vr; uniform int ne; uniform bool across,arms,own; uniform float pluck,hold; uniform vec3 mz; uniform int vrZero; uniform float cy,low,up,side,er,back,t,loud,hop,sq,look,lean,lid,bend,lit;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;} float sx(float a,float b,float k){return -sm(-a,-b,k);}
float rb(vec3 p,vec3 b,float r){vec3 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r0,float r1){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r0,r1,h);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);} vec3 pick(vec3 a,vec3 b){return a.x<b.x?a:b;}
float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float shp(vec3 p){float x=p.x,y=p.y,z=p.z;
 if(body==0)return length(p)-.38; if(body==1)return rb(p,vec3(.40,.34,.28),.12); if(body==2)return sm(length(p+vec3(0,.12,0))-.33,length(p-vec3(0,.23,0))-.21,.22); if(body==3){float k=1.+.35*max(y,0.);return (length(p*vec3(k,.80,k))-.34)*.85;}
 if(body==4)return cap(p,vec3(-.28,0,0),vec3(.28,.04,0),.21,.25);
 if(body==5){float d=length(p)-.24;d=sm(d,length(p-vec3(.23,.09,0))-.17,.04);d=sm(d,length(p-vec3(-.24,.07,0))-.17,.04);d=sm(d,length(p-vec3(.09,.25,0))-.16,.04);d=sm(d,length(p-vec3(-.12,.25,-.02))-.16,.04);d=sm(d,length(p-vec3(.20,-.14,.04))-.16,.04);d=sm(d,length(p-vec3(-.20,-.14,.03))-.16,.04);d=sm(d,length(p-vec3(0,-.02,-.22))-.18,.04);return d;}
 if(body==6)return cap(p,vec3(0,-.27,0),vec3(0,.30,0),.21,.19); if(body==7)return length(vec2(length(p.xy)-.28,z))-.135; if(body==8)return cap(p,vec3(0,-.20,0),vec3(0,.40,0),.30,.05)*.9;
 if(body==9){vec2 d=vec2(length(p.xy)-.36,abs(z)-.04);return length(max(d,0.))+min(max(d.x,d.y),0.)-.06;}
 if(body==10){float d=length(p*vec3(1,1.08,1))-.335;if(d>.07)return d-.045; float a=(sin(x*6.1+1.9*sin(y*5.3+1.))+sin(y*5.7+2.1*sin(z*4.1))+sin(z*6.3+1.5*sin(x*4.9)))*1.5+y*3.,b=(sin(x*5.3+2.1*sin(z*5.1+2.))+sin(y*6.7+1.7*sin(x*4.7)))*1.9+x*4.;float u=abs(fract(a)-.5)*2.,w=abs(fract(b)-.5)*2.;return (d-.045*max(sqrt(max(1.-u*u,0.)),.9*sqrt(max(1.-w*w,0.))))*.62;}
 if(body==11){float a=atan(x,y),s=6.28318/5.;a=abs(mod(a+s*.5,s)-s*.5);float r=length(p.xy);return cap(vec3(r*sin(a),r*cos(a),z),vec3(0,.02,0),vec3(0,.40,0),.215,.07)*.85;}
 if(body==12){float r=length(p.xz),R=.28+.09*clamp((y+.3)/.6,0.,1.),o=length(max(vec2(r-R+.05,abs(y)-.27),0.))-.05;return max(o,-max(r-R+.055,-y-.10));}
 if(body==13)return (length(p*vec3(1.25+.9*max(y,0.),.80,2.6))-.33)*.5;
 if(body==14)return sm(cap(p,vec3(0,-.28,0),vec3(0,.05,0),.17,.13),max(length(vec3(x,(y-.06)*1.15,z))-.40,.04-y)-.02,.05);
 if(body==18)return sm(length((p-vec3(0,.07,0))*vec3(.80,1.05,1.05))-.315,length(p+vec3(0,.24,0))-.215,.20)*.85;
 if(body==24)return 9.; if(body==23){float b=cap(p,vec3(-.28,-.10,0),vec3(.12,-.09,0),.175,.170); b=sm(b,cap(p,vec3(.14,-.02,.01),vec3(.24,.22,.04),.115,.095),.07); return sm(b,cap(p,vec3(.24,.26,.06),vec3(.36,.15,.17),.125,.085),.05);}
 if(body==19)return rb(p,vec3(.37,.39,.055),.022);
 // a net and a spider web: real holes, solid only behind the face
 if(body==20){vec2 g=vec2(x+y,x-y)*5.2,u=abs(fract(g)-.5); float h=min((.37-max(u.x,u.y))/7.4,length(p.xy-vec2(0,.02))-.185); return max(rb(p,vec3(.40,.40,.034),.016),min(h,min(.368-abs(x),.368-abs(y))))*.75;}
 if(body==21){float r=length(p.xy),s=.5236,a=atan(x,y),c=abs(mod(a+s*.5,s)-s*.5),k=r*cos(c),h=min(min(r*sin(s*.5-c),1.),min((.36-abs(fract(k*8.)-.5))/8.,1.)); h=min(h-.008,r-.175); return max(max(r-.44*mix(1.,.92,c/(s*.5)),abs(z)-.030)-.008,h)*.7;}
 if(body==22){float h=max((length(vec3(x*(.78-.10*clamp(y*2.,-1.,1.)),(y-.12)*1.02,z*1.35))-.40)*.8,y-.16)-.012; return max(h,-max((length(vec3(x*.80,(y-.16)*1.3,z*1.45))-.345)*.7,.06-y));}
 if(body==17)return cap(vec3(x-.085*sin(y*8.5),y,z),vec3(0,-.34,0),vec3(0,.36,0),.115,.115)*.78;
 if(body==16)return cap(vec3(x-1.15*y*y+.085,y,z),vec3(0,-.33,0),vec3(0,.36,0),.150,.105)*.72;
 float r=length(p.xz),k=clamp((.05-y)/.35,0.,1.),R=.25+.15*k*k;return max(y>.1?length(p-vec3(0,.1,0))-.25:r-R+.012*sin(atan(x,z)*7.+t*2.)*k,-.33-y)*.8;}
vec3 B(vec3 p){return vec3(p.x/sz.x,p.y/sz.y,p.z/sqrt(sz.x));}
// what it is made of also changes the skin a little
float skin(vec3 p){ if(made==10){vec2 g=vec2(atan(p.x,p.z)*5.,p.y*17.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;return -.016*smoothstep(.5,.0,length(f*vec2(1.,.9)));}
 float f=made==3?26.:made==2?11.:made==4?6.:made==6?3.:made==9?7.:0.; if(f==0.)return 0.; float n=noise(p*f)*(top==30?.45:1.); return made==3?-.018*n-.006*(top==30?.3:1.)*sin(p.x*9.)*sin(p.y*11.)*sin(p.z*10.):made==2?-.013*n:made==4?-.014*n:made==6?-.004*sin(p.x*60.+6.*n):-.012*n;}
// the solids of the figures in figs.js
float el(vec3 p,vec3 r){float a=length(p/r);return a*(a-1.)/max(length(p/(r*r)),1e-4);} float fr(vec3 p,float h,float a,float b){float l=length(p.xz),k=clamp((p.y+h)/(2.*h),0.,1.);vec2 d=vec2((l-mix(a,b,k))*2.*h/length(vec2(2.*h,a-b)),abs(p.y)-h);return length(max(d,0.))+min(max(d.x,d.y),0.);}
float tr(vec3 p,float R,float a,float s){return (length(vec2(length(vec2(p.x,p.z/s))-R,p.y))-a)*.8;} float pr(vec3 p,vec3 b){return max(max((abs(p.x)*2.*b.y+(p.y-b.y)*b.x)/length(vec2(b.x,2.*b.y)),-p.y-b.y),abs(p.z)-b.z);}
vec3 tl(vec3 q,float ax,float az){float c=cos(az),s=sin(az);q.xy=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);c=cos(ax);s=sin(ax);q.yz=vec2(c*q.y+s*q.z,-s*q.y+c*q.z);return q;}
float dc(vec3 p,vec3 a,vec3 b,float r){vec3 k=b-a,q=p-a;float l=length(k),h=dot(q,k)/l;return length(max(vec2(length(q-k*h/l)-r,abs(h-l*.5)-l*.5),0.))+min(max(length(q-k*h/l)-r,abs(h-l*.5)-l*.5),0.);}
vec3 rx(vec3 p,vec3 k,float a){float c=cos(a);return p*c+cross(k,p)*sin(a)+k*dot(k,p)*(1.-c);}
//PAL
vec3 map(vec3 p){
 p.y-=hop*.55; float gy=p.y; p.y/=1.-sq*.30; p.xz/=1.+sq*.17; p.xy*=rot(lean*.16); vec3 w=p; p.y-=cy; p.x-=bend*.10*(p.y+.3)*(p.y+.3)*4.;
 float d=(shp(B(p))+skin(p))*min(sz.x,sz.y)*.96; vec3 r=vec3(d,1.,0.); float top_=up;
 // a sheet of wood, metal or glass has a frame in the second color
 if(body==19&&(made==1||made==5||made==6)){vec3 s=B(p); float a=max(rb(s,vec3(.405,.425,.085),.018),-rb(s,vec3(.325,.345,.30),.010)); r=pick(r,vec3(a*min(sz.x,sz.y)*.90,4.,0.));}
 // legs
 float walk=sin(t*5.2)*.03;
 if(stand==0||stand==1){float n=stand==0?1.:2.; for(float i=-1.;i<2.;i+=2.)for(float j=0.;j<n;j++){float X=body==23?(i*.185-.085+.030*j)*sz.x:(stand==0?.115:.19-.045*j)*i*sz.x, Z=stand==0?.0:(j<.5?.11:-.11); vec3 a=vec3(X,cy+low+.10,Z),b=vec3(X*1.08,.055,Z+.02); r=pick(r,vec3(cap(w,a,b,.050,.042),2.,0.)); r=pick(r,vec3(length((w-b-vec3(0,-.012,.035))*vec3(1.,1.45,.78))-.066,2.,1.));}}
 else if(stand==2){r=pick(r,vec3(cap(w,vec3(0,cy+low+.08,0),vec3(0,.05,0),.055,.05),2.,0.)); r=pick(r,vec3(length((w-vec3(0,.035,.02))*vec3(.75,1.6,.9))-.085,2.,1.));}
 else if(stand==3){for(float i=0.;i<6.;i++){float a=(i+.5)/6.*6.28,R=.20*sz.x; vec3 q=vec3(sin(a)*R,0.,cos(a)*R*.8); float wv=.03*sin(t*6.+i*2.); r=pick(r,vec3(cap(w,q+vec3(0,cy+low+.10,0),q*1.55+vec3(wv,.035,0),.055,.030),2.,0.));}}
 else if(stand==4){for(float i=-1.;i<2.;i+=2.){vec3 q=w-vec3(.20*i*sz.x,.085,.13); q.xy*=rot(t*4.); float h=max(length(q.xy)-.085,abs(q.z)-.035)-.012; r=pick(r,vec3(h,2.,length(q.xy)<.048?3.:2.));}}
 else if(stand==8){r=pick(r,vec3(cap(w,vec3(0,cy+low+.05,0),vec3(0,.03,0),.026,.026),2.,0.));}      // a long stick
 else if(stand==7){r=pick(r,vec3(cap(w,vec3(0,cy+up*.9,0),vec3(.02*sin(t),2.2,0),.008,.008),2.,3.));}
 // arms, unless the body is a ring or hangs as a sheet
 if(body!=7&&body!=13&&stand!=1&&top!=21&&top!=60&&top!=67&&body<23&&top!=75&&(top<26||top==28||top>30)&&arms){float A=.25+1.5*clamp(hop*3.,0.,1.)+.35*loud; for(float i=-1.;i<2.;i+=2.){vec3 s=vec3((side-.03)*i,M.y-.02,.03),h=s+vec3(.17*i*cos(A-.75),.17*sin(A-.75),.05); r=pick(r,vec3(cap(p,s,h,.030,.024),2.,0.)); r=pick(r,vec3(length(p-h)-.045,2.,1.));}}
 // the one thing that sticks out
 if(top>0){vec3 q=p-vec3(0,up,0); vec3 m=vec3(abs(p.x),p.yz); float sw=.10*sin(t*2.3)+.12*loud; float W=.17*sz.x;
  if(top==1){vec3 e=m-vec3(W+.05,up*.80+.06,-.02); r=pick(r,vec3(length(e*vec3(1,1,1.9))-.105,3.,0.));r=pick(r,vec3(length((e-vec3(0,-.005,.045))*vec3(1,1,2.5))-.066,4.,0.));}
  if(top==2){vec3 a=vec3(W,up*.82,-.01),b=vec3(W+(mouth==5?.07:.10),up*.82+(mouth==5?.165:.24)+.03*loud,-.01); r=pick(r,vec3(cap(m,a,b,.085,.012)*.9,3.,0.)); if(mouth==5){vec3 k=vec3(abs(p.x-M.x),p.y-M.y-.03,p.z-M.z-.06); float wh=9.; for(float i=-1.;i<2.;i++)wh=min(wh,cap(k,vec3(.05,.01*i,0),vec3(.23,.055*i+.01*sin(t*3.),-.02),.0095,.006)); r=pick(r,vec3(wh,10.,0.)); vec3 A=vec3(side*.7,low*.45,-.12),B2=A+vec3(.17,.03,-.03),C2=B2+vec3(.11+sw*.9,.38,0.); r=pick(r,vec3(sm(cap(p,A,B2,.050,.045),cap(p,B2,C2,.045,.030),.05),3.,0.));}}
  if(top==3){vec3 a=vec3(W*.6,up*.88,-.02),b=vec3(W*.6+.05+.05*loud,up+.24,-.03),c=b+vec3(.05+sw*.3,.12-.1*abs(sw),.03); float e=min(cap(m,a,b,.050,.062),cap(m,b,c,.062,.045)); r=pick(r,vec3(e,3.,0.));}
  if(top==4){vec3 a=vec3(W,up*.84,0),b=vec3(W+.12,up*.84+.10,0),c=vec3(W+.10,up*.84+.24,.02); float h=sm(cap(m,a,b,.055,.040),cap(m,b,c,.040,.008),.04); r=pick(r,vec3(h*.9,5.,0.));}
  if(top==5){vec3 a=vec3(M.x,M.y+.05,M.z-.02),b=a+vec3(.03,-.10,.17),c=b+vec3(.05+sw*.4,-.06+.20*loud,.09); if(made<2){a=vec3(side*.75,M.y-.16,.04);b=a+vec3(.16,.03,.02);c=b+vec3(.07,.15,0.);} float h=sm(cap(p,a,b,.075,.055),cap(p,b,c,.055,.042),.06); r=pick(r,vec3(h,3.,0.)); if(made<2){vec3 k=p+vec3(side*.95,.03,0); r=pick(r,vec3(length(vec2(length(k.xy*vec2(1.15,.85))-.14,k.z))-.030,3.,0.));}}
  if(top==6){vec3 a=vec3(back-side*.75*(back==0.?1.:0.),low*.45,-.10),b=a+vec3(-.16,.06,-.06),c=b+vec3(-.06+sw*.8,.20,0.); float h=sm(cap(p,a,b,.055,.045),cap(p,b,c,.045,.028),.05); r=pick(r,vec3(h,3.,0.));}
  if(top==7){vec3 h=p-vec3(0,up*.55,-.06); float a=atan(h.x,h.y); float R=.36*sz.x+.055*abs(sin(a*7.+1.5*sin(t*3.)))+.05*loud; float e=length(vec2(length(h.xy)-R*.72,h.z*1.4))-.10; e=max(e,-(h.y+.16)); r=pick(r,vec3((e-.012-.008*sin(p.x*40.)*sin(p.y*43.))*.6,4.,0.));}
  if(top==8){r=pick(r,vec3(cap(q,vec3(0,-.04,0),vec3(.02,.09,0),.022,.016),6.,0.)); for(float i=-1.;i<2.;i+=2.){vec3 l=q-vec3(.02,.08,0); l.xy*=rot(i*(1.0+sw)); l.y-=.12; r=pick(r,vec3((length(l*vec3(2.0,.85,4.))-.105)*.35,6.,0.));}}
  if(top==9){vec3 k=p-vec3(side*.95,.02,0); r=pick(r,vec3(length(vec2(length(k.xy*vec2(1.15,.85))-.15,k.z))-.035,3.,0.));}
  if(top==10){r=pick(r,vec3(max(length(q*vec3(1.,1.25,1.))-.19,-q.y-.02)-.01,4.,0.)); r=pick(r,vec3(rb(q-vec3(0,-.02,.05),vec3(.20,.018,.24),.016),4.,0.)); r=pick(r,vec3(length(q-vec3(0,.155,0))-.032,3.,0.));}
  if(top==11){vec3 b=vec3(.05+sw*.5,.24,0); r=pick(r,vec3(cap(q,vec3(0,-.03,0),b,.014,.010),5.,0.)); r=pick(r,vec3(length(q-b)-.045,7.,0.));}
  if(top==12){vec3 a=m-vec3(side*.74,M.y+.06,-.12); a.xz*=rot(.25+.55*sin(t*7.)*(.35+loud)); float u1=length((a-vec3(.20,.13,0))*vec3(1.,.88,5.))-.185,u2=length((a-vec3(.15,-.12,0))*vec3(1.,1.,5.))-.125; r=pick(r,vec3(min(u1,u2)*.24,made!=10&&made!=3&&(length(a.xy-vec2(.22,.15))<.085||length(a.xy-vec2(.16,-.12))<.05)?3.:4.,0.));}
  if(top==16){vec3 a=m-vec3(side*.90,up*.30,-.07); a.xz*=rot(.35+.30*sin(t*2.1)+.35*loud); a.x-=.17; float e1=(length(a*vec3(1.,.84,4.6))-.215)*.26,e2=(length((a-vec3(-.01,-.01,.022))*vec3(1.,.84,4.6))-.150)*.26; r=pick(r,vec3(e1,3.,0.)); r=pick(r,vec3(e2,4.,0.)); if(mouth==9){vec3 T0=vec3(M.x,M.y+.05,M.z-.03),T1=T0+vec3(.02,-.15,.11),T2=T1+vec3(.09+sw*.5,-.03+.16*loud,.07); r=pick(r,vec3(sm(cap(p,T0,T1,.072,.052),cap(p,T1,T2,.052,.040),.05),3.,0.));}}
  if(top==17){vec3 a=p-vec3(-side*.62,up*.55,-.16); r=pick(r,vec3((length(a*vec3(1.,1.,1.5))-.285)*.7,18.,atan(a.y,a.x)));}
  if(top==18){vec3 a=q-vec3(0,.045,0); float an=atan(a.x,a.z),hh=.045+.055*abs(fract(an*.79577+.25)-.5)*2.; r=pick(r,vec3(max(abs(length(a.xz)-.155-.10*a.y)-.013,max(a.y-hh,-.07-a.y))*.6,17.,0.));}
  if(top==19){vec3 a=q-vec3(.035*sin(q.y*16.-t*2.5),.14,0); float st=cap(a,vec3(0,-.13,0),vec3(0,.13,0),.030,.012),s2=cap(a-vec3(.085,-.03,0),vec3(0,-.08,0),vec3(0,.10,0),.024,.010),s3=cap(a+vec3(.085,.03,0),vec3(0,-.08,0),vec3(0,.10,0),.024,.010); r=pick(r,vec3(min(st,min(s2,s3))*.75,19.,0.));}
  // one clear sign each: fridge door, chair back, puzzle knob, soap bubbles, crown points, flamingo neck, scissors, bicycle
  if(top==20){float g=max(abs(p.y-up*.50)-.010,-(r.x+.030)); r.x=max(r.x,-g); float X=side*.66; r=pick(r,vec3(min(cap(p,vec3(X,up*.62,M.z+.045),vec3(X,up*.88,M.z+.045),.018,.018),cap(p,vec3(X,-.02,M.z+.045),vec3(X,up*.38,M.z+.045),.018,.018)),16.,0.));}
  if(top==21){vec3 a=p-vec3(0,up+.24,-.17); float s=rb(a,vec3(side*.94,.32,.035),.03); s=max(s,-rb(a-vec3(0,.05,0),vec3(side*.60,.045,.2),.02)); s=max(s,-rb(a-vec3(0,-.10,0),vec3(side*.60,.045,.2),.02)); r=pick(r,vec3(s,3.,0.));}
  if(top==22){r.x=sm(r.x,length(p-vec3(0,up+.075,0))-.095,.02); r.x=sx(r.x,-(length(p-vec3(side+.01,up*.52,.05))-.095),.012);}
  if(top==23){for(float i=0.;i<3.;i++){vec3 c=vec3(.15*(i-1.)+.02*sin(t*1.3+i*2.),.13+.10*mod(i*2.,3.)*.6+.02*sin(t*1.7+i),.02); r=pick(r,vec3(length(q-c)-(.085-.018*i),20.,0.));}}
  if(top==24){float a=atan(p.x,p.z),s5=6.28318/5.;a=mod(a+s5*.5,s5)-s5*.5;float R=length(p.xz);vec3 v=vec3(R*sin(a),p.y,R*cos(a));float W2=side*.86; r=pick(r,vec3(cap(v,vec3(0,up-.04,W2),vec3(0,up+.17,W2+.04),.085,.018)*.85,1.,0.)); r=pick(r,vec3(length(v-vec3(0,up+.20,W2+.045))-.036,4.,0.));}
  if(top==25){vec3 A=vec3(-side*.55,up*.45,.0),B2=A+vec3(-.17+sw*.2,.20,.03),C2=B2+vec3(.13,.24,.02),D2=C2+vec3(.13,.05,.04); r=pick(r,vec3(sm(sm(cap(p,A,B2,.085,.070),cap(p,B2,C2,.070,.064),.05),cap(p,C2,D2,.070,.112),.05),3.,0.)); vec3 K=D2+vec3(.09,-.01,.03),T3=K+vec3(.11,-.04,.02); r=pick(r,vec3(cap(p,K,T3,.056,.044),10.,0.)); r=pick(r,vec3(cap(p,T3,T3+vec3(.02,-.10,.0),.044,.014),9.,0.)); r=pick(r,vec3(length(p-D2-vec3(.03,.045,.10))-.022,9.,0.));}
  if(top==26){float o=.17+.12*loud+.03*sin(t*3.); for(float i=-1.;i<2.;i+=2.){vec3 k=vec3(p.x*i,p.y,(p.z+.055+.02*i)*2.4),A=vec3(o+.15,up+.60,0),B2=vec3(-.21,low-.05,0); r=pick(r,vec3(cap(k,vec3(0),A,.105,.014)*.45,16.,0.)); r=pick(r,vec3(cap(k,vec3(0),B2,.075,.060)*.45,4.,0.)); vec2 c=vec2(-.27,low-.15); r=pick(r,vec3(length(vec2(length(k.xy-c)-.115,p.z+.055))-.034,4.,0.));}}
  if(top==27){vec3 k=vec3(abs(w.x),w.yz)-vec3(.40,.175,.02); float an=atan(k.y,k.x)+t*4.; r=pick(r,vec3(length(vec2(length(k.xy)-.145,k.z))-.026,2.,2.)); r=pick(r,vec3(max(length(k.xy)-.13,max(abs(k.z)-.006,abs(sin(an*3.))*length(k.xy)-.008))*.7,16.,0.)); r=pick(r,vec3(cap(vec3(abs(w.x),w.yz),vec3(.40,.175,.02),vec3(side*.55,cy,.02),.022,.030),3.,0.)); vec3 H=vec3(side*.62,up*.4,.05),I=H+vec3(.05,.24,.0); r=pick(r,vec3(min(cap(p,H,I,.022,.020),cap(p,I-vec3(.10,0,0),I+vec3(.10,.0,.03),.024,.024)),16.,0.));}
  if(top==28){r=pick(r,vec3(length(p-vec3(side+.035,.10-.16*loud*loud,.02))-.032,9.,0.)); for(float i=-1.;i<2.;i+=2.){vec3 a=q-vec3(.05*i,.0,-.075*i); r=pick(r,vec3(rb(a-vec3(0,.002,0),vec3(.20,.014,.042),.010),9.,0.)); a.y-=.055+.20*loud*loud*(i>0.?1.:.72); a.xy*=rot(.10*i*loud); vec3 h2=a; h2.y+=.05; float s=min(rb(h2,vec3(.145,.125,.024),.022),length((a-vec3(0,.075,0))*vec3(.62,1.,3.2))-.085); r=pick(r,vec3(s*.7,21.,length(a.xy-vec2(0,-.01))));}}
  if(top==29){for(float i=-1.;i<2.;i+=2.){float y0=i>0.?.06:-.06; vec3 A=vec3(i*side*.7,y0,0),B2=vec3(i*(side+.13),y0-.02,0),C2=vec3(i*(side+.15),y0+.17+.05*loud,0); r=pick(r,vec3(sm(cap(p,A,B2,.060,.062),cap(p,B2,C2,.062,.052),.05),1.,0.));}}
  // gorilla: one heavy ridge over both eyes, a small crest, small ears at the side, a bare face, arms down to the ground
  if(top==30){float ey=E[0].y,ez=E[0].z,er0=E[0].w; r.x=sm(r.x,length((p-vec3(0,up-.02,-.03))*vec3(1.,.85,1.))-.120,.12); r=pick(r,vec3(length((m-vec3(side*.90,ey,-.03))*vec3(1.5,1.,1.4))-.050,3.,0.));
   // one flat bare patch: an 8 lying on its side round the eyes, a wide oval below. It follows the body, which bulges under the eyes
   vec3 f=vec3(abs(p.x),p.y-ey,p.z-ez+.092); float zm=M.z-ez+.092; float a=sm(length((f-vec3(.078,0,0))*vec3(1.,1.,.95))-.112,length((f-vec3(0,-.180,zm-.085))*vec3(.76,.98,.95))-.122,.09); r=pick(r,vec3(a*.9,22.,0.));
   r=pick(r,vec3(length((f-vec3(.032,-.135,zm+.036))*vec3(.85,1.25,.9))-.020,9.,0.));                                  // two flat nostrils, no button
   float o=.007+.040*loud; r=pick(r,vec3(rb(f-vec3(0,-.226-.25*f.x*f.x,zm+.018-1.2*f.x*f.x),vec3(.085,o,.018),min(o,.014)),loud>.25?12.:9.,0.));      // a wide closed mouth, far down
   r=pick(r,vec3(sm(cap(f,vec3(0,er0*1.02,.118),vec3(.085,er0*1.08,.116),.030,.032),cap(f,vec3(.085,er0*1.08,.116),vec3(.165,er0*.72,.070),.032,.024),.02),2.,0.));      // the bar right on the upper edge of both eyes
   if(arms){r=pick(r,vec3(cap(m,vec3(side*.86,.08,.02),vec3(side*1.16,-cy+.10,.10),.085,.062),3.,0.)); r=pick(r,vec3(length((m-vec3(side*1.17,-cy+.075,.12))*vec3(1.,1.1,1.))-.082,4.,0.));}}
  if(top>31){      // one question instead of ten for everybody who has none of these
  // grandma and grandpa: round glasses
  if(top==32){float er0=.085; for(int i=0;i<2;i++){vec3 e=p-E[i].xyz-vec3(0,.012,.030); r=pick(r,vec3(length(vec2(length(e.xy)-er0,e.z))-.010,17.,0.));} vec3 c=(E[0].xyz+E[1].xyz)*.5+vec3(0,.02,.055); r=pick(r,vec3(cap(vec3(abs(p.x-c.x),p.yz),vec3(0,c.y,c.z),vec3(abs(E[1].x-c.x)-er0,c.y-.004,c.z-.02),.009,.009),17.,0.));}
  // one sign each for the family: a bun, a mustache, a bow, a cap with its peak to the side, a curl and a pacifier, a scarf
  if(top==33){r=pick(r,vec3(length(q-vec3(0,.055,-.03))-.095,19.,0.)); r=pick(r,vec3(length(vec2(length(q.xz-vec2(0,-.03))-.072,q.y+.010))-.018,4.,0.));}
  if(top==34){vec3 k=vec3(abs(p.x-M.x),p.y-M.y-.066,p.z-M.z-.034); r=pick(r,vec3(cap(k,vec3(.006,.006,.012),vec3(.112,-.020,-.016),.032,.010),9.,0.));}
  if(top==35){vec3 k=p-vec3(side*.62,up*.80,.10); k.xy*=rot(.55); vec3 w2=vec3(abs(k.x),k.yz); r=pick(r,vec3((length((w2-vec3(.085,0,0))*vec3(.95,1.15-3.2*(w2.x-.085),2.2))-.066)*.5,23.,0.)); r=pick(r,vec3(length(k)-.034,23.,0.));}
  if(top==36){r=pick(r,vec3(max(length((q-vec3(0,-.10,0))*vec3(.92,1.,.92))-.235,-q.y-.045)-.006,23.,0.)); vec3 k=q-vec3(.25,-.045,.03); k.xy*=rot(.16); r=pick(r,vec3(rb(k,vec3(.125,.012,.115),.010),23.,0.));}
  if(top==37){for(float i=0.;i<4.;i++){float a=i*1.35; r=pick(r,vec3(cap(q,vec3(.045*sin(a)*(1.-i*.15),.01+i*.032,.045*cos(a)*(1.-i*.15)),vec3(.045*sin(a+1.35)*(.85-i*.15),.042+i*.032,.045*cos(a+1.35)*(.85-i*.15)),.017,.014),11.,0.));}}      // a baby's curl, and no pacifier: on a brown face it was a white mouth with red in it
  if(top==38){float yy=M.y-.125; vec3 k=p-vec3(0,yy,0); float R=side*.97; r=pick(r,vec3((length(vec2(length(k.xz)-R*.93,k.y+.03*sin(atan(k.x,k.z)*3.)))-.050)*.8,23.,0.)); r=pick(r,vec3(cap(p,vec3(.10,yy-.01,R*.92),vec3(.15+.02*sin(t*2.),yy-.21,R*.95),.048,.040),23.,0.));}
  // a pointed roof with a ball on its tip (church, barn), and four mill sails turning behind the head
  if(top==39){float W2=side*1.07,hh=.24+min(W2,.34)*.45; vec3 k=q+vec3(0,.07,0); float d=max((max(abs(k.x),abs(k.z)*1.55)*hh+(k.y-hh)*W2)/length(vec2(hh,W2)),-k.y); r=pick(r,vec3(d*.85-.008,4.,0.)); r=pick(r,vec3(length(k-vec3(0,hh+.02,0))-.030,17.,0.));}
  if(top==40){vec3 k=p-vec3(M.x,max(up*.94,E[0].y+.19),M.z+.10); k.xy*=rot(pluck); vec2 f=abs(k.x)>abs(k.y)?vec2(-k.y*sign(k.x),abs(k.x)):vec2(k.x*sign(k.y),abs(k.y)); r=pick(r,vec3(rb(vec3(f.x-.066,f.y-.38,k.z),vec3(.058,.190,.008),.008)*.8,4.,0.)); r=pick(r,vec3(cap(vec3(f,k.z),vec3(0),vec3(0,.58,0),.018,.012),16.,0.)); r=pick(r,vec3(length(k)-.040,17.,0.));}
  // a book: the pages on one long side, a round spine on the other
  if(top==42){r=pick(r,vec3(rb(p-vec3(side+.012,0,0),vec3(.030,up*.93,.042),.006),4.,0.)); r=pick(r,vec3(cap(p,vec3(-side,-up*.93,0),vec3(-side,up*.93,0),.062,.062),3.,0.));}
  // a domed roof; with 43 a slim round tower at one side (mosque), with 44 alone (synagogue)
  if(top==43||top==44){float R=side*.70; vec3 k=q+vec3(0,.045,0); r=pick(r,vec3(max(length(k*vec3(1.,.92,1.15))-R,-k.y)*.85,4.,0.)); r=pick(r,vec3(cap(k,vec3(0,R*1.02,0),vec3(0,R*1.02+.09,0),.030,.008),4.,0.)); r=pick(r,vec3(length(k-vec3(0,R*1.02+.11,0))-.026,17.,0.)); r=pick(r,vec3(rb(k,vec3(side*1.04,.022,side*.74),.010),4.,0.));
   if(top==43){vec3 h=p-vec3(side*1.02,0,-.06); r=pick(r,vec3(cap(h,vec3(0,low+.04,0),vec3(0,up+.34,0),.062,.050),1.,0.)); r=pick(r,vec3(length(vec2(length(h.xz)-.052,h.y-up-.22))-.022,4.,0.)); r=pick(r,vec3(cap(h,vec3(0,up+.37,0),vec3(0,up+.50,0),.062,.006),4.,0.));}}
  // a low roof with a small open bell tower in the middle (school), the bell swings
  if(top==47){float W2=side*1.08,hh=.17; vec3 k=q+vec3(0,.05,0); r=pick(r,vec3(max(max((abs(k.x)*hh+(k.y-hh)*W2)/length(vec2(hh,W2)),-k.y),abs(k.z)-side*.66)*.9-.006,4.,0.)); vec3 h=k-vec3(0,hh-.02,0); r=pick(r,vec3(rb(h,vec3(.115,.035,.115),.008),1.,0.)); r=pick(r,vec3(cap(vec3(abs(h.x)-.090,h.y,abs(h.z)-.090),vec3(0),vec3(0,.20,0),.015,.015),1.,0.)); vec3 a=h-vec3(0,.20,0); r=pick(r,vec3(max((max(abs(a.x),abs(a.z))*.13+(a.y-.13)*.145)/.195,-a.y)*.85-.005,4.,0.)); vec3 b=a; b.xy*=rot(sw*3.); r=pick(r,vec3(max(length((b+vec3(0,.10,0))*vec3(1.,.85,1.))-.062,-b.y-.125)*.9,17.,0.)); r=pick(r,vec3(length(a-vec3(0,.145,0))-.020,17.,0.));}
  // two funnels with a stripe, and steam (ship)
  if(top==49){for(float i=-1.;i<2.;i+=2.){vec3 k=q-vec3(.15*i,.0,0); k.xy*=rot(.10); float H=.24+.05*i*-1.; r=pick(r,vec3(cap(k,vec3(0,-.10,0),vec3(0,H,0),.072,.066),4.,0.)); r=pick(r,vec3(max(length(k.xz)-.075,abs(k.y-H*.62)-.030),23.,0.)); float u1=fract(t*.45+i*.25); r=pick(r,vec3((length(k-vec3(-.10*u1,H+.10+.20*u1,0))-.060*(1.-.5*u1))*.9,19.,0.));} r=pick(r,vec3(rb(q-vec3(.0,.035,0),vec3(side*.62,.045,side*.30),.014),4.,0.));}
  // one thing to wear says the job. Santa: a floppy hat with a white rim, and a beard
  if(top==51){r=pick(r,vec3(min(cap(q,vec3(0,-.02,0),vec3(.05,.20,0),.165,.060),cap(q,vec3(.05,.20,0),vec3(.19,.15+.03*sin(t*2.),0),.060,.034))*.9,1.,0.)); r=pick(r,vec3(length(vec2(length(q.xz)-.155,q.y+.030))-.042,4.,0.)); r=pick(r,vec3(length(q-vec3(.205,.125+.03*sin(t*2.),0))-.050,4.,0.)); vec3 k=p-vec3(M.x,M.y-.125,M.z-.035); float b=(length(k*vec3(.86,.82,1.5))-.165)*.8-.010*sin(k.x*46.)*sin(k.y*38.); b=max(b,-(length((p-M-vec3(0,.005,.04))*vec3(.70,1.15,.8))-.072)); r=pick(r,vec3(b,4.,0.));}
  // firefighter: a red helmet with a brim, a ridge and a badge
  if(top==52){vec3 k=q+vec3(0,.085,0); r=pick(r,vec3(max(length(k*vec3(1.,1.,.92))-.225,-k.y-.01),23.,0.)); r=pick(r,vec3(max(length((k-vec3(0,0,-.035))*vec3(1.,1.,.80))-.285,abs(k.y+.004)-.014)*.85,23.,0.)); r=pick(r,vec3(cap(k,vec3(0,.205,.11),vec3(0,.205,-.12),.030,.030),23.,0.)); vec3 b=k-vec3(0,.095,.225); r=pick(r,vec3(max(length(b.xy*vec2(1.,.85))-.060,abs(b.z)-.020),17.,0.));}
  // bride: a veil that falls from the head down the back, and a small crown of beads
  if(top==53){vec3 k=p-vec3(0,up*.30,-.03); float y1=clamp((up-p.y)/(up-low),0.,1.),w1=side*(.62+.95*sqrt(y1)); float v=max(max(abs(length(vec2(p.x,(p.z+.02)*1.15))-w1)-.010,p.z+.015+.05*sin(p.x*22.)*y1),max(p.y-up-.01,low*.92-p.y)); r=pick(r,vec3(v*.55,19.,0.)); for(float i=-2.;i<3.;i++){float a=i*.40; r=pick(r,vec3(length(q-vec3(.19*sin(a),-.030+.02*cos(a*2.),.19*cos(a)))-.030,17.,0.));}}
  // police, pilot, captain: a flat cap with a dark peak and a badge
  if(top==54){vec3 k=q+vec3(0,.030,0); float l=length(k.xz); r=pick(r,vec3(max(l-.185,abs(k.y-.015)-.045)-.006,4.,0.)); r=pick(r,vec3(max(l-.245-.05*k.z,abs(k.y-.085)-.022)*.9-.012,4.,0.)); vec3 v=k-vec3(0,-.035,.155); v.yz*=rot(-.30); r=pick(r,vec3(max(length(v.xz*vec2(.80,1.))-.130,abs(v.y)-.010)*.85,9.,0.)); vec3 b=k-vec3(0,.030,.190); r=pick(r,vec3(max(length(b.xy)-.040,abs(b.z)-.016),17.,0.));}
  // doctor, nurse, dentist: a round mirror on the forehead, on a dark band. Nothing that could look like a second mouth
  if(top==55){float B0=abs(r.x),yb=mix(E[0].y+E[0].w,up,.45); vec2 k=p.xy-vec2(M.x+.02,yb+.005); r=pick(r,vec3(max(abs(p.y-yb)-.015,B0-.012)*.8,9.,0.)); r=pick(r,vec3(max(max(length(k)-.066,B0-.040),-p.z)*.8,16.,0.)); r=pick(r,vec3(max(max(length(k)-.018,B0-.046),-p.z)*.8,9.,0.));}
  // boss, lawyer, president: a red tie
  if(top==56){vec3 k=p-vec3(M.x,M.y-.120,M.z+.025); r=pick(r,vec3(rb(k,vec3(.030,.024,.022),.010),23.,0.)); float u1=clamp(-k.y/.24,0.,1.),w1=.022+.034*u1; r=pick(r,vec3(max(max(abs(k.x)-w1,abs(k.z)-.014),max(k.y,-k.y-.25+abs(k.x)*.9))*.8,23.,0.));}
  // a bow tie under the mouth (waiter)
  if(top==50){vec3 k=p-vec3(M.x,M.y-.155,M.z+.015); vec3 a=vec3(abs(k.x),k.yz); r=pick(r,vec3((length((a-vec3(.070,0,0))*vec3(1.,1.25-4.*(a.x-.07),2.4))-.058)*.45,9.,0.)); r=pick(r,vec3(length(k)-.024,9.,0.));}
  // toilet: a tank behind with a lever, the lid up against it, a tilted seat with water in it, a wide foot
  if(top==57){vec3 k=p-vec3(0,up*1.02,0); vec3 e=k; e.yz*=rot(-.38-.10*loud); r.x=max(r.x,e.y);      // the bowl is open on top
   r=pick(r,vec3(rb(k-vec3(0,.34,-.30),vec3(side*.98,.25,.10),.035),1.,0.)); r=pick(r,vec3(rb(k-vec3(0,.61,-.29),vec3(side*1.08,.036,.13),.022),1.,0.)); r=pick(r,vec3(min(cap(k,vec3(-side*.76,.50,-.18),vec3(-side*.76,.50,-.13),.030,.030),cap(k,vec3(-side*.76,.50,-.13),vec3(-side*.36,.47,-.13),.022,.026)),16.,0.));
   vec3 l=k-vec3(0,.25,-.165); l.yz*=rot(.08); r=pick(r,vec3(max(length(l.xy*vec2(1.,.98))-side*.74,abs(l.z)-.016)*.9-.008,4.,0.));
   float R=length(e.xz*vec2(1.,.98)); r=pick(r,vec3(length(vec2(R-side*.80,(e.y-.012)*1.3))*.9-.056,4.,0.)); r=pick(r,vec3(max(R-side*.78,abs(e.y+.030)-.010)*.9,24.,0.));
   float y1=clamp((p.y+cy)/(cy+low*.45),0.,1.); r.x=sm(r.x,max(length(p.xz*vec2(1.,.9))-side*mix(.66,.50,smoothstep(0.,.55,y1)),max(p.y-low*.35,-p.y-cy))*.8-.010,.06);}
  // dog: hanging ears at the head, a long snout with a big nose, a patch round one eye, a tongue, a tail that wags
  if(top==58){float B0=r.x; r=pick(r,vec3(max(B0-.007,length((p-E[1].xyz)*vec3(1.,.86,.8))-.150),4.,0.));
   vec3 A=vec3(side*.50,up*.86,.0),B2=vec3(side*1.02,up*.80,.03),C2=vec3(side*1.20+.05*loud+.02*sin(t*2.3),-up*.18,.09); vec3 k=vec3(m.x,m.y,m.z*1.5); A.z*=1.5;B2.z*=1.5;C2.z*=1.5; r=pick(r,vec3(sm(cap(k,A,B2,.060,.090),cap(k,B2,C2,.080,.125),.06)*.62,4.,0.));
   vec3 S=vec3(M.x,M.y+.020,M.z-.03),T=S+vec3(0,-.030,.20); r=pick(r,vec3(sm(cap(p,S,T,.125,.098),length((m-vec3(.055,T.y-.025,T.z-.01))*vec3(1.,1.,1.))-.070,.04),25.,0.)); r=pick(r,vec3(length((p-T-vec3(0,.060,.075))*vec3(.80,1.10,1.))-.050,9.,0.));
   float o=.018+.10*loud; vec3 J=T+vec3(0,-.095-o*.5,-.045); r=pick(r,vec3(length((p-J-vec3(0,.02,0))*vec3(.9,1.2,.9))-.062-o*.3,12.,0.)); r=pick(r,vec3(cap(vec3(p.x*.62,p.y,p.z),J+vec3(0,.02,.055),J+vec3(0,-.075-o*.4,.070),.030,.034)*.8,13.,0.));
   float wg=.30*sin(t*7.)*(.4+loud); vec3 a=vec3(-side*.72,low*.45,-.16),b=a+vec3(-.14,.10,-.02),c=b+vec3(-.06+wg*.35,.20,0.); r=pick(r,vec3(sm(cap(p,a,b,.055,.045),cap(p,b,c,.045,.026),.05),1.,0.));}
  // house: a pointed roof over the edge, a chimney with smoke, a door with a knob, two lit windows
  if(top==59){float W2=side*1.28,hh=.34; vec3 k=q+vec3(0,.05,0); r=pick(r,vec3(max(max((abs(k.x)*hh+(k.y-hh)*W2)/length(vec2(hh,W2)),-k.y),abs(k.z)-.36)*.9-.010,4.,0.)); vec3 c=k-vec3(side*.68,.24,-.04); r=pick(r,vec3(rb(c,vec3(.065,.15,.065),.008),23.,0.)); r=pick(r,vec3(rb(c-vec3(0,.15,0),vec3(.080,.022,.080),.008),4.,0.));
   for(float i=0.;i<2.;i++){float u1=fract(t*.35+i*.5); r=pick(r,vec3((length(c-vec3(.10*u1,.22+.20*u1,0))-.030-.035*u1)*.9,19.,0.));}
   float Z=M.z; vec3 d1=p-vec3(0,low+.02,Z); float dh=clamp(M.y-.105-low,.08,.20); r=pick(r,vec3(max(rb(d1-vec3(0,dh*.5,0),vec3(.078,dh*.5,.024),.010),-d1.y-.02),26.,0.)); r=pick(r,vec3(length(d1-vec3(.048,dh*.45,.032))-.014,17.,0.)); vec3 w2=vec3(abs(p.x)-side*.68,p.y-low-.16,p.z-Z); r=pick(r,vec3(rb(w2,vec3(.085,.085,.018),.008),4.,0.)); r=pick(r,vec3(max(rb(w2,vec3(.066,.066,.030),.004),-min(abs(w2.x),abs(w2.y))+.007),27.,0.));}
  // table: a flat top on four legs
  if(top==60){r=pick(r,vec3(rb(q-vec3(0,.020,0),vec3(side*1.62,.040,.40),.018),1.,0.)); vec3 k=vec3(abs(p.x)-side*1.38,p.y,abs(p.z)-.28); float y1=clamp((up-p.y)/(up+cy),0.,1.); r=pick(r,vec3(max(max(abs(k.x),abs(k.z))-mix(.052,.034,y1),max(p.y-up,-p.y-cy))*.9,1.,0.));}
  // sink: an open basin with a rim, an arched tap with a drop, a hot and a cold knob, a slim column
  if(top==61){vec3 k=p-vec3(0,up*1.02,-.02),e=k; e.yz*=rot(-.40); r.x=max(r.x,e.y); float R=rb(vec3(e.x,0.,e.z),vec3(side*1.16,1.,.36),.10); r=pick(r,vec3(length(max(vec2(abs(R+.045)-.045,abs(e.y)-.028),0.))+min(max(abs(R+.045)-.045,abs(e.y)-.028),0.)-.010,1.,0.)); r=pick(r,vec3(max(R+.07,abs(e.y+.035)-.008),24.,0.));
   vec3 T0=vec3(0,.06,-.24),T1=vec3(0,.40,-.24),T2=vec3(0,.47,-.10),T3=vec3(0,.42,.05),T4=vec3(0,.30,.06); r=pick(r,vec3(min(min(cap(k,T0,T1,.046,.040),cap(k,T1,T2,.040,.040)),min(cap(k,T2,T3,.040,.038),cap(k,T3,T4,.038,.044))),16.,0.)); float u1=fract(t*.8); r=pick(r,vec3(length((k-T4-vec3(0,-.06-.20*u1*u1,0))*vec3(1.2,.85,1.2))-.030*(1.-u1*.3),24.,0.));
   vec3 h=vec3(abs(k.x)-side*.72,k.y-.17,k.z+.24); r=pick(r,vec3(cap(h,vec3(0,-.10,0),vec3(0,0,0),.024,.024),16.,0.)); r=pick(r,vec3(min(rb(h,vec3(.085,.020,.022),.014),rb(h,vec3(.022,.020,.085),.014)),k.x<0.?23.:24.,0.));
   r.x=sm(r.x,max(length(p.xz)-mix(.19,.12,smoothstep(0.,.35,(p.y+cy)/(cy+low*.5))),max(p.y-low*.5,-p.y-cy))*.8,.05);}
  // ice cream: the scoop has the face, a waffle cone below, a second scoop and a cherry
  if(top==62){r=pick(r,vec3(max(cap(p,vec3(0,low*.45,0),vec3(0,-cy+.03,0),side*.84,.020)*.95,p.y-low*.35),28.,0.)); float a1=atan(p.x,p.z); r.x=sm(r.x,length(vec2(length(p.xz)-side*.84,p.y-low*.42+.045*sin(a1*5.)))-.055,.04); r=pick(r,vec3(length(q-vec3(0,.10,0))-side*.70-.008*sin(p.x*30.)*sin(p.y*31.),4.,0.)); vec3 c=q-vec3(.02,.13+side*.70,0); r=pick(r,vec3(length(c)-.066,23.,0.)); r=pick(r,vec3(cap(c,vec3(0,.05,0),vec3(.05+sw*.3,.17,0),.011,.009),26.,0.));}
  // bus: long, a row of windows, a dark line, two big wheels, a lamp in front
  if(top==63){float X=side*1.62; float Z=M.z; r.x=min(r.x,rb(p-vec3(0,(up+low)*.5,0),vec3(X,(up-low)*.5,Z),.05)); r.x=min(r.x,rb(q-vec3(0,.10,0),vec3(X*.97,.15,Z-.02),.06)); float id=clamp(floor(p.x/(X*.36)+.5),-2.,2.); vec3 w2=q-vec3(id*X*.36,.105,Z-.02); r=pick(r,vec3(rb(w2,vec3(X*.145,.085,.020),.012),24.,0.)); r=pick(r,vec3(rb(p-vec3(0,low+.085,0),vec3(X+.004,.016,Z+.006),.004),9.,0.));
   vec3 h=vec3(abs(p.x)-X*.60,p.y-low-.005,p.z-Z+.02); r=pick(r,vec3(max(length(h.xy)-.125,abs(h.z)-.055)-.012,9.,0.)); r=pick(r,vec3(max(length(h.xy)-.055,abs(h.z)-.075),16.,0.)); r=pick(r,vec3(length(p-vec3(X-.02,low+.17,Z-.06))-.050,27.,0.));}
  // burger: bun with seeds, lettuce, tomato, cheese with hanging corners, meat, bun
  if(top==64){float y0=M.y-.095,R=side*1.02; r.x=max(r.x,y0-p.y); float l=length(p.xz),a1=atan(p.x,p.z); r=pick(r,vec3((length(max(vec2(l-R*1.06-.030*sin(a1*11.),abs(p.y-y0+.012+.016*sin(a1*11.+1.5))-.006),0.))-.012)*.6,29.,0.)); r=pick(r,vec3(max(l-R*.98,abs(p.y-y0+.052)-.016)-.008,23.,0.)); float sq2=max(abs(p.x+p.z),abs(p.x-p.z))*.7071; float yc=y0-.082-.55*max(l-R*.96,0.); r=pick(r,vec3(max(sq2-R*.92,abs(p.y-yc)-.009)*.75-.004,30.,0.)); r=pick(r,vec3((max(l-R*.97,abs(p.y-y0+.130)-.026)-.016-.007*sin(p.x*37.)*sin(p.z*31.))*.85,26.,0.)); vec2 b=vec2(l-R*.90,abs(p.y-y0+.215)-.022); r=pick(r,vec3(length(max(b,0.))+min(max(b.x,b.y),0.)-.040,1.,0.));
   for(float i=0.;i<9.;i++){float a=i*2.4,h=.30+.52*fract(i*.381); vec3 o=normalize(vec3(sin(a)*h,.80,cos(a)*h*.9+.25)); vec3 c=vec3(o.x*side*.98,o.y*up*.99,o.z*side*.92); vec3 k=p-c; k.xz*=rot(a); r=pick(r,vec3(length(k*vec3(1.,1.3,2.))-.026,10.,0.));}}
  // television: a big dark screen in a frame, two knobs, an antenna like a V, short legs
  if(top==65){float X=side*1.22; r.x=min(r.x,rb(p-vec3(side*.18,0,0),vec3(X+.03,up*1.04,.26),.05)); float Z=max(M.z,.26); vec3 k=p-vec3(0,0,Z); float f1=rb(k,vec3(side*.95,up*.90,.020),.016); r=pick(r,vec3(f1,4.,0.)); r=pick(r,vec3(rb(k,vec3(side*.86,up*.78,.026),.012),31.,0.)); for(float i=0.;i<2.;i++){vec3 c=p-vec3(side*1.17,up*(.55-.50*i),Z); r=pick(r,vec3(max(length(c.xy)-.058,abs(c.z)-.040)-.006,17.,0.));} for(float i=0.;i<3.;i++)r=pick(r,vec3(rb(p-vec3(side*1.17,-up*(.42+.17*i),Z),vec3(.060,.010,.012),.004),9.,0.));
   r=pick(r,vec3(max(length(q)-.085,-q.y),9.,0.)); r=pick(r,vec3(min(cap(m-vec3(0,up,0),vec3(0,.04,0),vec3(.27+sw*.3,.40,0),.013,.009),length(m-vec3(.27+sw*.3,up+.40,0))-.026),16.,0.));}
  // computer: a flat screen on a stand, a keyboard with keys and a mouse in front
  if(top==66){float X=side*1.30,Z=M.z; r.x=max(rb(p-vec3(0,.02,Z-.05),vec3(X,up*1.12,.05),.03),-9.); r=pick(r,vec3(rb(p-vec3(0,.045,Z),vec3(X-.045,up*1.12-.075,.012),.008),31.,0.)); r=pick(r,vec3(cap(p,vec3(0,low*.8,Z-.10),vec3(0,-cy+.05,Z-.12),.060,.060),1.,0.)); r=pick(r,vec3(max(length((p-vec3(0,-cy+.02,Z-.10)).xz*vec2(.8,1.1))-.20,abs(p.y+cy-.02)-.012)*.8-.006,1.,0.));
   vec3 k=p-vec3(-.06,-cy+.075,Z+.20); k.yz*=rot(-.62); r=pick(r,vec3(rb(k,vec3(X*.86,.016,.125),.010),4.,0.)); vec2 g=vec2(clamp(floor(k.x/.066+.5),-5.,5.),clamp(floor(k.z/.066+.5),-1.,1.)); r=pick(r,vec3(rb(k-vec3(g.x*.066,.024,g.y*.066),vec3(.024,.014,.024),.006),10.,0.)); vec3 h=p-vec3(X*.98,-cy+.045,Z+.20); r=pick(r,vec3(length(h*vec3(1.25,1.3,.85))-.062,4.,0.));}
  // frog: eyes on top of the head, a very wide mouth, a light belly, folded legs with long toes
  if(top==67){for(int i=0;i<2;i++)r.x=sm(r.x,length(p-E[i].xyz+vec3(0,.018,.070))-E[i].w*1.18,.05); float B0=r.x; r=pick(r,vec3(max(B0-.006,length((p-vec3(0,low*.72,.30))*vec3(.80,1.,.6))-.215),4.,0.)); float o=.008+.050*loud; vec3 k=p-vec3(0,M.y+.02,0); k.y-=.55*k.x*k.x-.03; r=pick(r,vec3(max(max(abs(k.y)-o,abs(k.x)-side*.78)*.75,max(B0-.007,-p.z)),loud>.3?12.:9.,0.)); r=pick(r,vec3(length(m-vec3(.030,M.y+.095,M.z+.004))-.010,9.,0.));
   vec3 a=m-vec3(side*.98,-cy+.155,-.02); a.xy*=rot(-.35); r=pick(r,vec3(length(a*vec3(1.25,.80,.80))-.125,1.,0.)); for(float i=-1.;i<2.;i++)r=pick(r,vec3(cap(m,vec3(side*.92,-cy+.045,.10),vec3(side*.92+.10*i+.05,-cy+.025,.27-.03*abs(i)),.030,.028),1.,0.));}
  // lamp: a shade, wide below, a bulb under it, a pole on a round foot, a chain to pull
  if(top==68){float l=length(p.xz),y1=clamp((up-p.y)/(up-low),0.,1.),R=mix(side*.56,side*1.12,y1); r.x=max((l-R)*.90,max(p.y-up,low-p.y))-.006; r=pick(r,vec3(max((abs(l-R-.008)-.012)*.9,min(abs(p.y-up+.02),abs(p.y-low-.02))-.018),4.,0.)); r=pick(r,vec3(length(p-vec3(0,low-.02,0))-.105,27.,0.)); r=pick(r,vec3(cap(p,vec3(0,low,0),vec3(0,-cy,0),.028,.028),17.,0.)); r=pick(r,vec3(max(length(p.xz)-.20,abs(p.y+cy-.022)-.018)-.008,17.,0.)); vec3 c=p-vec3(side*.55+sw*.3,low-.14,.12); r=pick(r,vec3(min(cap(c,vec3(0,.14,0),vec3(0),.006,.006),length(c)-.022),17.,0.));}
  // apple: a dent on top with a brown stem and ONE leaf
  if(top==69){r.x=sx(r.x,-(length((p-vec3(0,up+.055,0))*vec3(1.,.90,1.))-.115),.14); float l=length(p.xz); r.x=sm(r.x,length(vec2(l-side*.42,p.y-up*.60))-side*.42,.10); vec3 k=p-vec3(0,up-.045,0); r=pick(r,vec3(sm(cap(k,vec3(0,-.03,0),vec3(.02,.10,0),.020,.018),cap(k,vec3(.02,.10,0),vec3(.065,.20,0),.018,.024),.02),26.,0.)); vec3 a=k-vec3(.03,.10,0); a.xy*=rot(1.05+sw*.4); a.y-=.130; r=pick(r,vec3((length(a*vec3(2.0,.90,4.))-.120)*.35,6.,0.));}
  // the animals from the side (body 23). HD: middle of the head, NO: tip of the nose, TL: where the tail begins
  if(top>69&&top<75){vec3 HD=vec3(.24*sz.x,.26*sz.y,.06),NO=vec3(.37*sz.x,.14*sz.y,.19),TL=vec3(-.43*sz.x,-.03*sz.y,0.); vec3 e=p-HD; vec3 ea=vec3(abs(e.x+.01)-.075,e.y-.085,e.z+.02); float wg=sin(t*3.)*(.03+.05*loud);
   // horse: a dark mane down the neck, a long tail, upright ears, a light nose
   if(top==70){for(float i=0.;i<6.;i++){float u1=i/5.; r=pick(r,vec3(length(p-mix(HD+vec3(-.045,.125,-.02),vec3(.02*sz.x,.06*sz.y,-.01),u1)-vec3(-.055*sin(u1*3.1),.02*sin(t*3.+i),0))-.060,4.,0.));} r=pick(r,vec3(sm(cap(p,TL,TL+vec3(-.10+wg,-.06,0),.040,.055),cap(p,TL+vec3(-.10+wg,-.06,0),TL+vec3(-.14+wg*2.,-.34*sz.y,0),.055,.025),.04),4.,0.)); r=pick(r,vec3(cap(ea,vec3(0),vec3(.012,.115,0),.036,.008)*.9,1.,0.)); r=pick(r,vec3(length((p-NO)*vec3(1.,1.,1.1))-.088,25.,0.)); vec3 n2=p-NO-vec3(.0,.02,.075); r=pick(r,vec3(length(vec3(abs(n2.x)-.030,n2.yz))-.012,9.,0.));}
   // cow: horns, ears to the side, a wide pink nose, an udder, a tail with a tuft
   if(top==71){r=pick(r,vec3(cap(ea,vec3(-.01,.0,0),vec3(.045,.115,0),.030,.008)*.9,5.,0.)); vec3 k=vec3(abs(e.x+.01)-.165,e.y-.055,e.z+.02); k.xy*=rot(.35); r=pick(r,vec3((length(k*vec3(.75,1.5,1.5))-.060)*.7,4.,0.)); r=pick(r,vec3(length((p-NO)*vec3(.80,1.05,1.1))-.098,32.,0.)); vec3 n2=p-NO-vec3(0,.015,.085); r=pick(r,vec3(length(vec3(abs(n2.x)-.042,n2.yz))-.016,9.,0.)); r=pick(r,vec3(length(p-vec3(-.10*sz.x,-.29*sz.y,.03))-.070,32.,0.)); r=pick(r,vec3(cap(p,TL,TL+vec3(-.09+wg,-.30,0),.018,.014),1.,0.)); r=pick(r,vec3(length((p-TL-vec3(-.095+wg,-.33,0))*vec3(1.2,.8,1.2))-.045,4.,0.));}
   // pig: a flat round snout with two holes, bent ears, a curly tail
   if(top==72){vec3 ax=normalize(NO-HD+vec3(0,.05,.10)),k=p-NO; float h=dot(k,ax),l=length(k-ax*h); r=pick(r,vec3(max(l-.085,abs(h-.02)-.055)*.9-.012,32.,0.)); r.x=sm(r.x,length((p-vec3(-.09*sz.x,-.11*sz.y,.01))*vec3(.72,1.,1.))-.215,.08); vec3 n2=k-ax*.085; r=pick(r,vec3(length(vec3(abs(n2.x)-.032,n2.y,n2.z))-.020,9.,0.)); vec3 f1=ea-vec3(.01,.02,0); f1.xy*=rot(-.5); r=pick(r,vec3((length(f1*vec3(1.1,.75,2.4))-.066)*.45,32.,0.)); for(float i=0.;i<5.;i++){float a1=i*1.5,a2=a1+1.5; r=pick(r,vec3(cap(p-TL,vec3(-.02-.022*i,.045*sin(a1),.045*cos(a1)),vec3(-.042-.022*i,.045*sin(a2),.045*cos(a2)),.018,.017),32.,0.));}}
   // fox and wolf: big pointed ears, a narrow light nose, a bushy tail with a light tip
   if(top==73){r=pick(r,vec3(cap(ea,vec3(0,-.02,0),vec3(.025,.165,0),.060,.008)*.85,1.,0.)); r=pick(r,vec3(cap(p,NO-vec3(.05,-.02,.07),NO+vec3(.03,-.01,.05),.082,.040),4.,0.)); r=pick(r,vec3(length(p-NO-vec3(.035,.012,.085))-.034,9.,0.)); vec3 A=TL+vec3(-.10,.04,-.02),B2=TL+vec3(-.20+wg*2.,.24,-.02); float tl=sm(cap(p,TL,A,.045,.085),cap(p,A,B2,.095,.040),.05); r=pick(r,vec3(tl,p.y>TL.y+.19?4.:1.,0.)); r=pick(r,vec3(max(r.x-.006,length((p-vec3(.20*sz.x,-.06*sz.y,.14))*vec3(1.,.75,1.))-.110),4.,0.));}
   // sheep: wool all over, a dark face, ears to the side
   if(top==74){float w1=9.; w1=cap(p,vec3(-.28*sz.x,-.08*sz.y,0),vec3(.12*sz.x,-.07*sz.y,0),.205,.200); for(float i=0.;i<5.;i++)for(float j=0.;j<3.;j++)w1=sm(w1,length(p-vec3((-.36+.13*i+.05*mod(j,2.))*sz.x,(.07-.13*j)*sz.y,.13-.05*abs(j-1.)))-.092,.02); w1=min(w1,length(e-vec3(-.02,.11,-.03))-.085); r=pick(r,vec3(w1-.012*noise(p*26.),33.,0.)); vec3 k=vec3(abs(e.x+.01)-.155,e.y-.02,e.z+.01); k.xy*=rot(.55); r=pick(r,vec3((length(k*vec3(.75,1.6,1.6))-.060)*.7,1.,0.));}
  }
  // couch: a back with the face, two thick arms, two cushions, short feet
  if(top==75){float X=side*1.34; r.x=min(r.x,rb(p-vec3(0,.04,-.02),vec3(X,up*.96,M.z+.01),.08)); r=pick(r,vec3(rb(p-vec3(0,low+.03,.24),vec3(X,.080,.24),.05),1.,0.)); r=pick(r,vec3(rb(vec3(abs(p.x)-X*.50,p.y-low-.130,p.z-M.z-.16),vec3(X*.47,.045,.19),.040),4.,0.)); vec3 k=vec3(abs(p.x)-X-.03,p.y-low-.16,p.z-.22); r=pick(r,vec3(min(rb(k,vec3(.085,.17,.27),.05),cap(k,vec3(0,.16,-.20),vec3(0,.16,.20),.095,.095)),1.,0.)); r=pick(r,vec3(cap(vec3(abs(p.x)-X*.92,p.y,abs(p.z-.20)-.18),vec3(0,low,0),vec3(0,-cy+.01,0),.032,.026),26.,0.));}
  // a mast with two sails; they fill and sway a little
  if(top==48){vec3 k=q-vec3(-.02,0,0); k.xy*=rot(sw*.35); r=pick(r,vec3(cap(k,vec3(0,-.12,0),vec3(0,.66,0),.020,.014),2.,0.)); k.z-=.05*sin(clamp(k.y,0.,.6)*5.)*(1.+.4*sin(t*1.7)); vec2 a=vec2(k.x-.030,k.y-.06); float m1=max(max(-a.x,-a.y),(a.x*.54+a.y*.38-.54*.38)/.660); vec2 b=vec2(-k.x-.030,k.y-.06); float m2=max(max(-b.x,-b.y),(b.x*.42+b.y*.24-.42*.24)/.484); float S=max(min(m1,m2),abs(k.z)-.010)-.006; r=pick(r,vec3(S*.75,4.,0.)); r=pick(r,vec3(max(abs(q.y-.64)-.035,max(abs(q.x-.075)-.07,abs(q.z)-.008))*.8,23.,0.));}
  // a wide front with a round gable and a round window (synagogue)
  if(top==45){float R=side*.80; vec3 k=q+vec3(0,.05,0); float l=length(k.xy); r=pick(r,vec3(max(max(l-R,abs(k.z)-side*.56),-k.y),1.,0.)); r=pick(r,vec3(max(max(abs(l-R)-.024,abs(k.z)-side*.64),-k.y)*.9,4.,0.)); r=pick(r,vec3(rb(k,vec3(side*1.06,.024,side*.78),.010),4.,0.)); vec3 o=k-vec3(0,R*.50,side*.56); r=pick(r,vec3(max(length(o.xy)-R*.26,abs(o.z)-.014),4.,0.)); r=pick(r,vec3(length(vec2(length(o.xy)-R*.27,o.z))-.014,17.,0.)); r=pick(r,vec3(length(k-vec3(0,R+.045,0))-.028,17.,0.));}
  // a low gable on four pillars, two steps below (temple)
  if(top==46){float W2=side*1.16,hh=.19,Z=M.z+.025; vec3 k=q+vec3(0,.03,0); r=pick(r,vec3(max(max((abs(k.x)*hh+(k.y-hh)*W2)/length(vec2(hh,W2)),-k.y),abs(k.z)-Z+.03)*.9-.006,4.,0.)); r=pick(r,vec3(rb(k,vec3(side*1.16,.026,Z-.01),.008),1.,0.)); vec3 c=vec3(abs(abs(p.x)-side*.79)-side*.19,p.y,p.z-Z); r=pick(r,vec3(max(length(c.xz)-.046+.004*sin(atan(c.x,c.z)*9.),max(p.y-up+.01,low+.05-p.y))*.85,4.,0.)); r=pick(r,vec3(rb(p-vec3(0,low+.075,.02),vec3(side*1.14,.030,Z+.07),.008),1.,0.)); r=pick(r,vec3(rb(p-vec3(0,low+.025,.02),vec3(side*1.26,.030,Z+.13),.008),1.,0.)); r=pick(r,vec3(length(k-vec3(0,hh+.03,0))-.028,17.,0.));}
  // a low gabled house with a slim pointed tower at one side (church, castle, school)
  if(top==41){float W2=side*1.08,hh=.20; vec3 k=q+vec3(0,.05,0); r=pick(r,vec3(max(max((abs(k.x)*hh+(k.y-hh)*W2)/length(vec2(hh,W2)),-k.y),abs(k.z)-side*.66)*.9-.006,4.,0.)); vec3 h=q-vec3(side*.66,.12,0); r=pick(r,vec3(rb(h,vec3(.100,.23,.100),.012),1.,0.)); h.y-=.22; r=pick(r,vec3(max((max(abs(h.x),abs(h.z))*.30+(h.y-.30)*.135)/.329,-h.y)*.85-.005,4.,0.)); r=pick(r,vec3(length(h-vec3(0,.32,0))-.026,17.,0.));}
  }
  // whale: a tail fin up at the back, one spout, a light belly
  if(top==31){vec3 A=vec3(-side*.80,.02,-.02),B2=vec3(-side-.10-pluck,.20+pluck*.3,-.04); r.x=sm(r.x,cap(p,A,B2,.130,.045),.08); vec3 a=p-B2-vec3(-.01,.045,0); for(float i=-1.;i<2.;i+=2.){vec3 k=a; k.xy*=rot(i*(.95+.10*sin(t*2.5))); k.y-=.10; r=pick(r,vec3((length(k*vec3(1.9,1.,3.6))-.125)*.4,1.,0.));} r=pick(r,vec3(max(cap(p,vec3(-.24,-.012,.0),vec3(.27,.028,.0),.205,.245)-.006,p.y+.075),4.,0.)); float hh=.17+.10*loud; vec3 k=q-vec3(-.05,0,0); r=pick(r,vec3(min(cap(k,vec3(0,-.03,0),vec3(0,hh,0),.020,.030),min(cap(k,vec3(0,hh,0),vec3(.085,hh+.03,0),.034,.022),cap(k,vec3(0,hh,0),vec3(-.085,hh+.03,0),.034,.022)))*.9,20.,0.));}
  if(top==13){for(float i=0.;i<5.;i++){float k=i/4.; vec3 a=vec3(mix(.16,-.16,k)*(back==0.?0.:2.2),back==0.?up*(1.-.05*i)+.0:up*.92,-.08-.085*i*(back==0.?1.:0.)); a.y-=back==0.?.05*i*i*.35:0.; r=pick(r,vec3(cap(p,a,a+vec3(0,.13-.018*abs(i-1.5),back==0.?-.05:0.),.055,.004)*.85,4.,0.));}}
  if(top==14){vec3 a=q-vec3(0,.02,-.04); a.yz*=rot(-.3); r=pick(r,vec3((length(a*vec3(5.,.95+1.4*max(a.z,0.),1.))-.17)*.3,3.,0.));}
  if(top==15){float fl=.5+.25*(sin(q.x*9.+t*3.)+sin(q.y*13.-t*9.)); vec3 a=q-vec3(.03*sin(t*7.)*q.y*6.,.06,0); r=pick(r,vec3((length(a*vec3(1.35+1.6*max(a.y,0.),.72,1.35+1.6*max(a.y,0.)))-.085-.03*fl-.03*loud)*.6,8.,0.));}
 }
 {float h;
//FIG
 }
 // eyes
 for(int i=0;i<3;i++){if(i>=ne)break; vec3 e=p-E[i].xyz,eb=e; float R=E[i].w; if(length(e)>R*3.6){continue;}
//EYE
  float s=sign(E[i].x-M.x);
  if(eyes==3){r=pick(r,vec3(length(e)-R,9.,0.));}
  else if(body==24&&(eyes==5||lid>.95)){float y1=eb.y+R*.15-.55/R*eb.x*eb.x*.5; r=pick(r,vec3(max(max(max(abs(y1)-R*.13,abs(eb.x)-R*.95)*.7,abs(eb.z)-.12),r.x-.006),9.,0.));}
  else if(eyes==5||lid>.95){float ud=eyes==5&&mood==1?-1.:1.; float a=abs(length(vec2(e.x,e.y*ud)-vec2(0,.025))-R*.85)-.010; a=max(a,e.y*ud-.004); r=pick(r,vec3(max(length(vec2(max(a,0.),max(abs(e.z)-.03,0.)))-.006,-e.z-.03),9.,0.));}
  else{vec3 o=e+vec3(0,0,R*.35); r=pick(r,vec3(length(o)-R,10.,0.)); float pr=mood==7?.34:mood==4?.60:.50; vec3 dr=normalize(vec3(look*.42+(mood==6?s*-.25:0.),(mood==5?-.30:.04)+.3*hop,1.)); r=pick(r,vec3(max(length(o-dr*R)-R*pr,length(o)-R-.005),9.,0.));
   if(lid>.02){vec3 l=o; float cut=mix(R*1.1,-R*.1,lid); r=pick(r,vec3(max(length(l)-R-.010,cut-l.y-.25*l.z*lid),1.,0.));}}
  if(mood==2||mood==7||mood==8||mood==9){vec3 b=eb-(ne==1?vec3(0,R*.90,R*.42):vec3(0,R*1.25+.012,.02)); float an=mood==2?-s*(.45+.2*loud):mood==9||mood==7?s*.40:-s*.12; if(ne==1)an=0.; b.xy*=rot(an); r=pick(r,vec3(rb(b,vec3(R*1.1,.017,.03),.016),11.,0.));}
 }
 // mouth: it opens with the sound
 float op=.010+.055*loud; vec3 m=p-M; float ms=1.;
//TURN
 r.x/=ms;
 if(body==24){ if(mouth<9){float B0=r.x,o1=(.014+.120*loud)*mix(1.,1.45,smoothstep(.75,.55,ms)*loud),w1=.080,k1=mouth==2?-3.6:mix(7.6,4.2,smoothstep(.02,.35,loud)),yc=k1*(m.x*m.x-.0032)+(mouth==2?.0:-.004),x1=m.x/w1,lo=yc-o1*(1.-x1*x1),d2=max(max(m.y-yc-.011,lo-m.y-.004)*.75,abs(m.x)-w1); d2=max(d2,abs(m.z)-.13); 
//LIP
 r=pick(r,vec3(max(B0-.005,d2),34.,0.)); if(loud>.02)r=pick(r,vec3(max(B0-.008,max(d2+.010,m.y-mix(lo,yc,.42)-.3*m.x*m.x)),35.,0.));}}
 else if(mouth==0){r.x=sx(r.x,-(length(m*vec3(1.,1./(1.+.5*loud),.8))-.026-.035*loud),.02); r=pick(r,vec3(length(m+vec3(0,0,.075))-.05,12.,0.));}
 else if(mouth==1){vec3 k=m; k.y-=.02; float e=max(length(k*vec3(1.,.9/(.35+loud),1.))-.088,k.y); float line=max(abs(length(k.xy*vec2(1.,1.2))-.082)-.008,k.y); r.x=sx(r.x,-max(e,-k.z-.07),.010); r=pick(r,vec3(max(length(vec2(max(line,0.),max(abs(k.z)-.022,0.)))-.004,-.1),9.,0.)); r=pick(r,vec3(length((m+vec3(0,.0,.085))*vec3(.8,1.,1.))-.06,12.,0.)); r=pick(r,vec3(length((m-vec3(0,-.045-.02*loud,-.02))*vec3(1.,1.7,1.))-.030,13.,0.));}
 else if(mouth==2){vec3 k=m; k.y+=k.x*k.x*3.2-.008; float e=rb(k,vec3(.085,op,.08),min(op,.03)); r.x=sx(r.x,-e,.010); r=pick(r,vec3(length((m+vec3(0,.0,.085))*vec3(.8,1.,1.))-.06,12.,0.));}
 else if(mouth==3){float o3=.022+.05*loud; vec3 k=m; k.y+=k.x*k.x*(mood==2?2.4:-1.2); float e=rb(k,vec3(.115,o3,.09),min(o3,.03)); r.x=sx(r.x,-e,.010); r=pick(r,vec3(length((m+vec3(0,.0,.10))*vec3(.6,1.,1.))-.065,12.,0.)); float X=k.x/.038; float id=floor(X+.5); if(abs(id)<2.6){vec3 z=k; z.x-=id*.038; float T=.030; r=pick(r,vec3(max(cap(z,vec3(0,o3+.004,-.012),vec3(0,o3-T,-.008),.017,.004),-.1)*.9,10.,1.)); r=pick(r,vec3(cap(z-vec3(.019,0,0),vec3(0,-o3-.004,-.012),vec3(0,-o3+T*.8,-.008),.015,.004)*.9,10.,1.));}}
 else if(mouth==4){for(float i=-1.;i<2.;i+=2.){vec3 k=m; k.yz*=rot(i*(.10+.42*loud)); k.y-=i*.014; r=pick(r,vec3(max(cap(k*vec3(.8,1.3,1.),vec3(0,0,-.03),vec3(0,-.01,.14),.060,.010),-i*k.y)*.75,14.,0.));}}
 else if(mouth==5){float s5=length((m-vec3(0,.02,.02))*vec3(1.,1.15,.85))-.095; r.x=sm(r.x,s5,.04); r=pick(r,vec3(length((m-vec3(0,.055,.125))*vec3(.85,1.1,1.))-.034,9.,0.)); float o5=.006+.046*loud; vec3 q5=m-vec3(0,-.050-.020*loud,.09); q5.y-=q5.x*q5.x*3.; float e=rb(q5,vec3(.060,o5,.055),min(o5,.046)); r.x=sx(r.x,-e,.006); float h5=o5+.006; r=pick(r,vec3((length((q5+vec3(0,0,.050))*vec3(1.,.060/h5,2.4))-.060)*min(h5/.060,.42),12.,0.)); if(loud>.02)r=pick(r,vec3(max(length((q5-vec3(0,-o5*.55,-.036))*vec3(1.,1.6,1.))-.032,-q5.y-o5),13.,0.));}
 else if(mouth==6||mouth==8){float o6=mouth==6?.040+.035*loud:.012+.06*loud; float e=rb(m,vec3(.13,o6,.09),.025); r.x=sx(r.x,-e,.012); r=pick(r,vec3(rb(m+vec3(0,0,.055),vec3(.135,o6+.01,.02),.01),mouth==6?15.:12.,0.));}
 else if(mouth==7){vec3 k=m; float z=abs(fract(k.x/.022)-.5); r=pick(r,vec3(rb(k,vec3(.11,.012+.010*step(.25,z),.018),.006),16.,0.));}
 r.x*=ms;
 return r;}
// in a loop, so the body is built into the program once and not four times: it gets ready much faster
vec3 nor(vec3 p){vec3 n=vec3(0);for(int i=min(vrZero,0);i<4;i++){vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=e*map(p+.0016*e).x;}return normalize(n);}
vec3 room(vec3 d){float w=smoothstep(.62,.9,dot(d,normalize(vec3(-.55,.75,.5))));float c=smoothstep(.75,.97,dot(d,normalize(vec3(.8,.25,-.55))));float f=smoothstep(.1,-.5,d.y);return vec3(.018,.018,.02)+w*vec3(1.35,1.1,.82)+c*vec3(.30,.42,.62)+f*vec3(.05,.042,.035)+.06*smoothstep(-.2,.9,d.y);}
void main(){
 vec2 s=vec2(uv.x*2.-1.,uv.y*2.)*1.02; vec3 ro=vec3(0,.72,4.4),f=normalize(vec3(0,.62,0)-ro),ri=normalize(cross(f,vec3(0,1,0))),u=cross(ri,f); vec3 rd=normalize(f*4.4+ri*s.x*.98+u*(s.y*.98-.98)); ro/=sz.z; 
 float d=(ro.z-1.15/sz.z>0.?ro.z-1.25:2.); vec3 h=vec3(0); bool hit=false; vec3 ce=vec3(0,.60+hop*.5,0)-ro; float along=dot(ce,rd); d=max(along-1.15,0.); bool may=length(ce-rd*along)<1.02;
 if(may)for(int i=0;i<84;i++){vec3 p=ro+rd*d;h=map(p);if(h.x<.0009*d*.5){hit=true;break;}d+=h.x*.86;if(d>along+1.2)break;}
 vec3 L=normalize(vec3(-.55,.80,.62)); vec4 o=vec4(0);
 if(hit){vec3 p=ro+rd*d,n=nor(p),r=reflect(rd,n);float m=h.y;
  float ao=1.;for(int i=min(vrZero,0);i<3;i++){float l=i==0?.05:i==1?.13:.28;ao-=(i==0?1.9:i==1?1.1:.5)*(l-map(p+n*l).x);}ao=clamp(ao,0.,1.);
  float sh=1.,k=.03;for(int i=0;i<12;i++){float q=map(p+n*.01+L*k).x;sh=min(sh,9.*q/k);k+=clamp(q,.025,.15);if(sh<.01||k>1.2)break;}sh=clamp(sh,0.,1.);sh=sh*sh*(3.-2.*sh);
  float df=max(dot(n,L),0.)*sh,sky=.5+.5*n.y,rim=pow(1.-max(dot(n,-rd),0.),3.),bk=max(dot(n,normalize(vec3(.8,.3,-.6))),0.),sp=max(dot(r,L),0.); vec3 key=vec3(1.5,1.27,.98),cool=vec3(.34,.46,.66),c;
  #define LIT(A) ((A)*(key*df+vec3(.10,.10,.115)*sky*ao+cool*bk*.35*ao+vec3(.09,.065,.045)*max(-n.y,0.)*ao))
  // the place on the body, without the movement
  vec3 b=p; b.y-=hop*.55; b.y/=1.-sq*.30; b.xz/=1.+sq*.17; b.xy*=rot(lean*.16); b.y-=cy;
  vec3 a=c1; if(m<1.5&&pat>0){float q=0.,X=across?b.y:b.x,Y=across?b.x:b.y; vec3 w=vec3(b.xy,b.z*.8);
   if(pat==1)q=smoothstep(-.18,.18,sin(Y*21.+.9*sin(X*7.)));                     // few and wide, and they only move with the body
   else if(pat==2)q=smoothstep(-.18,.18,across?sin(b.y*24.):sin(atan(b.x,b.z+.06)*6.5));
   else if(pat==3||pat==6||pat==7){float f=pat==3?7.:pat==6?15.:10.; vec3 g=w*f+vr.xyz*9.,i=floor(g),j=fract(g)-.5; float rn=hash(i); vec3 o=.25*(fract(rn*vec3(7.,31.,113.))-.5); vec3 e=(j-o)*(pat==7?vec3(1.6,.8,1.):vec3(1.)); q=rn>(pat==3?.40:pat==6?.55:.45)?smoothstep(.42,.33,length(e)):0.;}
   else if(pat==4)q=smoothstep(.43,.49,noise(w*4.6+vr.xyz*9.)+.04*sin(b.x*31.)*sin(b.y*27.));
   else if(pat==5){float k5=sin(b.x*19.)*sin(b.y*19.);q=smoothstep(-.12,.12,k5);}
   else if(pat==8)q=smoothstep(.05,-.02,length((b-vec3(M.x,M.y-.10,.25))*vec3(1.2,1.,.6))-.20);
   else if(pat==10){vec2 g=(b.xy-vec2(M.x,M.y-.215))/.092; float n2=dot(g,g)-1.,h2=n2*n2*n2-g.x*g.x*g.y*g.y*g.y; q=b.z>0.?smoothstep(.06,-.06,h2):0.;}      // one big heart under the mouth
   else if(pat==9)q=smoothstep(-.03,.03,b.y-up*.45+.03*sin(atan(b.x,b.z)*6.));
   if(ne>0&&pat!=8&&pat!=10)q*=mix(pat==1||pat==2?.55:.0,1.,smoothstep(.09,.19,length(b.xy-vec2(M.x,mix(M.y,E[0].y,.5))))); a=mix(c1,pat==8?mz:c2,q);}
  else if(m<2.5){a=h.z<.5?c1*.85:h.z<1.5?(own?c1:c2):h.z<2.5?vec3(.055,.055,.06):vec3(.55);} else if(m<3.5)a=c1; else if(m<4.5)a=c2; else if(m<5.5)a=mix(vec3(.75,.66,.48),c2,.25); else if(m<6.5)a=vec3(.12,.36,.07);
  float nz=noise(b*(made==2?9.:made==3?42.:made==4?6.:made==10?30.:3.));
  if(m<6.5){bool bodyish=m<5.5; 
   if(!bodyish){c=LIT(a)+vec3(.3,.5,.1)*rim*.15;}
   else if(made==0){c=LIT(a)+room(r)*(.06+.5*rim)*ao*(.4+.6*sh)+pow(sp,70.)*sh*.9;}
   else if(made==1){c=room(r)*mix(vec3(.95),a*1.9,.75)*(.25+.75*ao)+LIT(a)*.25;}
   else if(made==2){a*=.72+.5*nz;c=LIT(a)+cool*rim*.10;}
   else if(made==3){a*=.72+.5*nz;c=LIT(a*1.15)+(a*.6+.1)*rim*.55*(.4+.6*sky);}
   else if(made==4){float cr=clamp((1.-ao)*1.3+nz*.5-.15,0.,1.);c=LIT(mix(a,a*vec3(.72,.42,.20),cr*.7))+a*vec3(1.,.7,.4)*.07*ao;}
   else if(made==5){float th=pow(max(dot(rd,-n),0.),1.2);c=LIT(a*.55)+a*(.16+.55*(1.-th)*.6)*vec3(1.)+a*key*.30*pow(max(dot(rd,L*.3-vec3(0,0,.9)),0.),2.)+room(r)*(.10+.7*rim)*ao+pow(sp,110.)*1.2*sh;}
   else if(made==6){float g=.5+.5*sin(b.x*52.+7.*nz+b.z*20.);a*=mix(.66,1.12,g);c=LIT(a)+pow(sp,24.)*.14*sh;}
   else if(made==8){float g=.5+.25*(sin(b.x*190.)+sin(b.y*190.));c=LIT(a*(.8+.3*g))+a*rim*.25;}
   else if(made==9){c=LIT(a*.5+.10)+vec3(.35,.55,.75)*(.10+.5*rim)*ao+room(r)*(.14+.6*rim)*ao+pow(sp,90.)*1.1*sh;}
   else if(made==10){c=LIT(a*(.85+.3*nz))+a*rim*.5;}
   else if(made==11){float g=smoothstep(.06,.0,abs(fract(b.y*9.+abs(b.x)*7.)-.5)-.02);c=LIT(a*(1.-.25*g))+vec3(.4,.6,.15)*rim*.18+pow(sp,30.)*.18*sh;}
   else if(made==12){c=LIT(a*.4)+a*(.55+.75*loud)*(.55+.45*ao)+a*rim*.5;}
   else{c=LIT(a)+a*rim*.25+pow(sp,18.)*.07*sh;}}
  else if(m<7.5)c=mix(c2,vec3(1.,.8,.5),.4)*(.5+1.3*loud);
  else if(m<8.5)c=mix(vec3(1.5,.35,.04),vec3(1.7,1.1,.35),clamp(.7-(p.y-cy-up)*3.,0.,1.))*(.8+.4*loud);
  else if(m<9.5)c=vec3(.006)+room(r)*.10+pow(max(dot(r,normalize(vec3(-.45,.7,.75))),0.),90.)*1.4;
  else if(m<10.5)c=LIT(vec3(.76,.73,.66))+room(r)*(.04+.3*rim)*ao+pow(sp,120.)*sh;
  else if(m<11.5)c=LIT(min(c1,c2)*.25+.01)+room(r)*.03;
  else if(m<12.5)c=vec3(.026,.004,.006)+vec3(.030,.005,.006)*loud;
  else if(m<13.5)c=LIT(vec3(.66,.16,.13))+pow(sp,40.)*.2*sh;
  else if(m<14.5)c=LIT(vec3(.86,.42,.06))+room(r)*.08*ao+pow(sp,50.)*.3*sh;
  else if(m<15.5){float g=.55+.45*sin((p.y-cy)*120.);float q=.30+1.5*loud;c=mix(vec3(.25,.03,.005),vec3(1.6,.52,.10),g*min(q,1.2))*q;}
  else if(m<16.5)c=room(r)*vec3(.9,.85,.7)*(.3+.7*ao);
  else if(m<17.5)c=LIT(vec3(.85,.52,.08))*.6+room(r)*vec3(1.5,1.0,.35)*(.3+.7*ao);
  else if(m<18.5){vec3 a=b-vec3(-side*.62,up*.55,0);float rr=length(a.xy);c=LIT(mix(c2,c2*.35,smoothstep(.25,.75,.5+.5*sin(h.z-rr*44.))))+pow(sp,40.)*.3*sh+a.x*0.;}
  else if(m<19.5)c=LIT(vec3(.55))+vec3(.16)*(1.+loud);
  //MAT
  // brown wood, a lit window, waffle, lettuce, cheese, a dark screen that glows with the sound
  else if(m>35.5&&m<39.)c=LIT(mix(c1,vec3(.95,.74,.58),.55));      // a light line round a mouth on a dark or red face
  else if(m>34.5&&m<39.)c=max(LIT(vec3(0.701,0.190,0.267)),vec3(.52,.13,.19)*min(1.,.35+loud))+pow(sp,40.)*.15*sh;      // never lost in the shadow: one has to see who sings
  else if(m>33.5&&m<39.)c=vec3(0.019,0.001,0.003)+room(r)*.02;
  else if(m>32.5)c=LIT(vec3(.84,.81,.74)*(.72+.5*nz))+rim*.20;
  else if(m>31.5)c=LIT(vec3(.86,.42,.42))+pow(sp,30.)*.2*sh;
  else if(m>30.5){float ln=.85+.15*sin(p.y*150.);c=(vec3(.020,.050,.075)+vec3(.03,.16,.20)*(.35+1.1*loud))*ln+room(r)*.10+pow(sp,90.)*.5;}
  else if(m>29.5)c=LIT(vec3(.92,.56,.06));
  else if(m>28.5)c=LIT(vec3(.20,.50,.08))+vec3(.1,.2,.02)*rim*.3;
  else if(m>27.5){float a1=atan(b.x,b.z)*2.2;float g=min(abs(fract(a1+b.y*5.5)-.5),abs(fract(a1-b.y*5.5)-.5));c=LIT(vec3(.66,.36,.11)*mix(.50,1.05,smoothstep(.03,.11,g)));}
  else if(m>26.5)c=vec3(1.25,.82,.30)*(.72+.5*loud)+pow(sp,60.)*.3;
  else if(m>25.5)c=LIT(vec3(.26,.11,.045)*(.8+.4*noise(b*vec3(9.,30.,9.))));
  else if(m>24.5)c=LIT(vec3(.80,.66,.46)*(.80+.35*noise(b*42.)));
  else if(m>23.5)c=LIT(vec3(.62,.78,.86))+pow(sp,50.)*.5*sh;
  else if(m>22.5)c=LIT(vec3(.60,.07,.07)*(.86+.2*sin(p.x*70.)*sin(p.y*70.)))+a*rim*.2;
  else if(m>21.5)c=LIT(vec3(.36,.33,.34))+pow(sp,18.)*.06*sh;
  else if(m>20.5){float cr=smoothstep(.085,.125,h.z);c=LIT(mix(vec3(.86,.62,.30),vec3(.42,.18,.05),cr)*(.85+.25*noise(p*40.)));}
  else c=vec3(.10,.15,.20)+room(r)*(.30+.9*rim)+vec3(.35,.5,.65)*rim*.6+pow(sp,90.)*1.4;
  c*=lit; c=c/(1.+.42*c); c=pow(c,vec3(.4545)); o=vec4(c,1.);}
 else if(rd.y<0.){float q=-ro.y/rd.y;vec3 p=ro+rd*q;float R=length(p.xz),away=stand==6?.35:stand==7?.9:hop*.9,w=.40*max(sz.x,.9)+away*.35;float a=exp(-pow(R/w,2.)*2.2)*(.84-.5*clamp(away,0.,1.));vec3 g=(made==12?c1:top==15?vec3(1.,.4,.1):mouth==6?vec3(1.,.36,.08):vec3(0.))*(.06+.25*loud)*exp(-R*R*1.7);float ed=smoothstep(0.,.22,uv.x)*smoothstep(1.,.78,uv.x)*smoothstep(0.,.10,uv.y);o=vec4(g*.55,a*.9)*ed;}
//BACK
 C=o;}`;
const IX = { stand: "241mwsfh", top: "0eplhstmfkcawznq", eyes: "12bs3c", mouth: "osftbngdz0", made: "emswdjokpiflg", mood: "chgsxylfpd" };
export function painter(gl, force) {      // force: only for the measuring page
  const B = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  /* One small program per creature, with only the shapes it has, and no big one for all: the page starts about seven times sooner, and more shapes cost nobody anything (measured). It is made in the background. Whoever isn't ready waits above the stage. If a program can't be made, a plain round figure comes: something always comes */
  const KP = gl.getExtension("KHR_parallel_shader_compile"), FIX = ["body", "stand", "top", "eyes", "mouth", "made", "pat", "mood"], own = new Map(), PLAIN = [0, 0, 0, 1, 1, 0, 0, 0]; let busy = null, now = null;
  // a mouth of its own size that lies flat on the face, whichever way the face looks there
  const frame = z => { const l = Math.hypot(z[2], z[0]) || 1, x = [z[2] / l, 0, -z[0] / l], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]]; return [x, y, z].map(a => `vec3(${a.map(n => n.toFixed(4))})`); };
  const turned = g => `ms=${Math.min(1, Math.max(.35, g.w / .078)).toFixed(3)};m=vec3(${frame(g.o).map(a => `dot(m,${a})`).join()})/ms;`;
  const make = (v, g) => { const x = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram(), a = x(gl.VERTEX_SHADER, V), b = x(gl.FRAGMENT_SHADER, F.replace("uniform int body,stand,top,eyes,mouth,made,pat,mood;", FIX.map((n, i) => `const int ${n}=${v[i]};`).join("")).replace("//PAL", g && g.p.length ? `const vec3 PAL[${g.p.length}]=vec3[${g.p.length}](${g.p.map(c => `vec3(${c.map(x => x.toFixed(3))})`)});` : "").replace("//FIG", g ? g.g : "").replace("//TURN", g && g.o ? turned(g) : "").replace("//LIP", g && g.lip ? "r=pick(r,vec3(max(B0-.0030,d2-.013),36.,0.));" : "").replace("//EYE", g && g.eo ? g.eo.map((z, i) => `if(i==${i})eb=vec3(${frame(z).map(a => `dot(e,${a})`).join()});`).join("") : "").replace("//BACK", g && g.back || "").replace("//MAT", g && g.p.length ? (g.mt || "") + "else if(m>39.5){vec3 q=PAL[int(m-39.5)];c=LIT(q)+room(r)*(.03+.25*rim)*ao+pow(sp,60.)*.35*sh;}" : "")); gl.attachShader(p, a); gl.attachShader(p, b); gl.bindAttribLocation(p, 0, "q"); gl.linkProgram(p); if (!force) { gl.deleteShader(a); gl.deleteShader(b); } return { p, U: {}, ok: false, bad: false, of: [v, g] }; };
  // a program can fail without a reason of its own (the graphics part starts anew, or is short of room for a moment): then once more, and only after that the plain figure
  const done = () => { if (!busy || KP && !force && !gl.getProgramParameter(busy.p, KP.COMPLETION_STATUS_KHR)) return; const e = busy; busy = null; e.ok = !!gl.getProgramParameter(e.p, gl.LINK_STATUS); if (e.ok) return;
    const lost = gl.isContextLost(), why = lost ? "context lost" : gl.getProgramInfoLog(e.p) || (gl.getAttachedShaders(e.p) || []).map(x => gl.getShaderInfoLog(x)).join("") || "error " + gl.getError(); paint.fails.push(why); if (lost) own.clear(); else if (!e.again) { const n = make(...e.of); n.again = true; Object.assign(e, n); busy = e; if (force) done(); } else { e.bad = true; console.warn(why); } };
  const pickP = (v, g) => { const key = v.join() + (g ? g.n : ""); done(); let e = own.get(key);
    if (!e && !busy) { if (own.size > 23) { const [k0, e0] = own.entries().next().value; gl.deleteProgram(e0.p); own.delete(k0); } own.set(key, e = busy = make(v, g)); if (force) done(); } else if (e) { own.delete(key); own.set(key, e); }
    return !e ? null : e.ok ? e : e.bad && v !== PLAIN ? pickP(PLAIN) : null; };
  const which = k => pickP([k.body, ST[k.stand] ?? 0, TO[k.top] ?? 0, EY[k.eyes] ?? 1, MO[k.mouth] ?? 1, IX.made.indexOf(k.made), k.pat, IX.mood.indexOf(k.temper)], k.fig);
  const u = n => now.U[n] === undefined ? now.U[n] = gl.getUniformLocation(now.p, n) : now.U[n], f1 = (n, v) => gl.uniform1f(u(n), v), i1 = (n, v) => gl.uniform1i(u(n), v), MO = { o: 0, s: 1, f: 2, t: 3, b: 4, n: 5, g: 6, z: 7, d: 8, 0: 9 }, TO = Object.fromEntries([..."0eplhstmfkcawznqoruvdbjigyx23456789ABCDEFGHIJKLMNOPQRSTUVαβγδεζηθικλμνξοπρστ"].map((c, i) => [c, i])), EY = { 1: 0, 2: 1, b: 2, s: 3, 3: 4, c: 5 }, ST = { 2: 0, 4: 1, 1: 2, m: 3, w: 4, s: 5, f: 6, h: 7, t: 8 };
  const paint = (list, after) => {
    const c = gl.canvas, W = c.clientWidth, H = c.clientHeight; gl.viewport(0, 0, c.width, c.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const f of list) { const k = f.k, S = f.size * f.grow; if (S < 2) continue; now = which(k); if (!now) continue; gl.useProgram(now.p); const box = [(f.x - S / 2) / W * 2 - 1, (f.y - S * .14) / H * 2 - 1, S / W * 2, S / H * 2]; gl.uniform4fv(u("box"), box);
      i1("body", k.body); i1("stand", ST[k.stand] ?? 0); i1("top", TO[k.top] ?? 0); i1("eyes", EY[k.eyes] ?? 1); i1("mouth", MO[k.mouth] ?? 1); i1("made", IX.made.indexOf(k.made)); i1("pat", k.pat); i1("across", k.across); i1("own", k.own ? 1 : 0); i1("vrZero", 0); f1("pluck", f.k.top === "F" ? f.turn ?? f.t * .8 : f.rig && f.rig.pluck || 0); i1("arms", k.arms && !f.rig ? 1 : 0); f1("hold", f.rig ? 1 : 0); gl.uniform3fv(u("mz"), k.muzzle); i1("mood", IX.mood.indexOf(k.temper)); i1("ne", k.fig && k.fig.face ? 0 : k.E.length);
      gl.uniform3f(u("sz"), k.wide, k.high, k.big); gl.uniform3fv(u("c1"), k.c1); gl.uniform3fv(u("c2"), k.c2); gl.uniform3fv(u("M"), k.M); gl.uniform4fv(u("vr"), k.v); const e = new Float32Array(12); k.E.forEach((v, i) => e.set(v, i * 4)); gl.uniform4fv(u("E"), e);
      for (const n of ["cy", "low", "up", "side", "er", "back"]) f1(n, k[n]); for (const n of ["t", "loud", "hop", "sq", "look", "lean", "lid", "bend"]) f1(n, f[n] || 0); f1("lit", f.lit ?? 1); if (after && f.rig && f.rig.back) { after(f, box); gl.useProgram(now.p); } gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (after && f.rig && !f.rig.back) after(f, box); }
  };
  paint.fails = [];
  // "ready" isn't drawn: a program does its real work at its first picture. So that one is drawn here, tiny and wiped away at once, before anybody falls
  const warm = k => { const e = which(k); if (!e) return false; if (e.warm) return true; e.warm = true; gl.useProgram(e.p); gl.uniform4f(gl.getUniformLocation(e.p, "box"), -1, -1, .004, .004); gl.uniform3f(gl.getUniformLocation(e.p, "sz"), 1, 1, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return false; };
  paint.ready = k => { const a = warm(k), b = !k.sit || warm(k.sit); return a && b; };
  paint.own = () => [...own.values()].filter(e => e.ok).length; return paint;
}
