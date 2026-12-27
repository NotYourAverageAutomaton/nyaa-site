"""Makes the film with sound from w.npz. Needs numpy, scipy, matplotlib, Pillow, ffmpeg. NYAA, 2026-12-27, MIT"""
import numpy as np, scipy.signal as S, scipy.io.wavfile as W, matplotlib, subprocess; matplotlib.use("Agg"); import matplotlib.pyplot as plt
fs=4096; d=np.load("w.npz"); t,h,l,c=(d[k] for k in "thlc")
A,B=-.45,.25; clip=(t>=A)&(t<B); x=c*1.0; full=S.hilbert(x)*np.exp(2j*np.pi*400*np.arange(len(x))/fs)
env=np.interp(t[clip],[A,A+.1,.08,B],[0,1,1,0])
def snd(y,g): return y[clip]*env*g
low=snd(x,1); hi=snd(full.real,1); low/=abs(low).max(); hi/=abs(hi).max()
FA=48000; up=lambda y:S.resample(y,int(len(y)*FA/fs)); low,hi=up(low)*.95,up(hi)*.6; n=len(low); gap=int(.9*FA)
plays=[]; a=[]; pos=0
def sil(s): 
    global pos; a.append(np.zeros(int(s*FA))); pos+=int(s*FA)
def play(y,cap):
    global pos; plays.append((pos/FA,cap)); a.append(y); pos+=len(y)
C=["1. Real pitch (very deep, headphones help)","2. Pitch raised so a phone can play it"]
sil(2.5)
for y,cap in ((low,C[0]),(hi,C[1])):
    for _ in range(4 if cap is C[1] else 3): play(y,cap); sil(.8)
    sil(.8)
sil(1.5); au=np.concatenate(a); W.write("a.wav",FA,(au*32000).astype(np.int16)); D=len(au)/FA
plt.rcParams.update({"font.size":17,"text.color":"#e8edf5","axes.labelcolor":"#aab6c8","xtick.color":"#aab6c8","ytick.color":"#aab6c8","axes.edgecolor":"#33415a"})
f=plt.figure(figsize=(10.8,10.8),dpi=100,facecolor="#0b1020")
f.text(.5,.945,"The first gravitational wave ever measured",ha="center",size=27,weight="bold"); f.text(.5,.905,"Two black holes collided over a billion years ago. It reached Earth on September 14, 2015.",ha="center",size=17,color="#aab6c8")
q=f.add_axes([.1,.52,.84,.32],facecolor="#0b1020"); w=(t>-.25)&(t<.1); q.plot(t[w],h[w],color="#ffb454",lw=2,label="Washington"); q.plot(t[w],-l[w],color="#5cc8ff",lw=2,label="Louisiana (shifted by 7 ms, flipped)"); q.set_xlim(-.25,.1); q.set_xticklabels([]); q.set_yticks([]); q.legend(loc="upper left",fontsize=15,facecolor="#141c33",edgecolor="#33415a",labelcolor="#e8edf5"); q.set_ylabel("space stretching / shrinking",fontsize=15)
r=f.add_axes([.1,.17,.84,.32]); sf,st,Z=S.spectrogram(c,fs,nperseg=256,noverlap=250,nfft=4096); st=st+(t[0]); g=(sf>=30)&(sf<=350); m=(st>-.27)&(st<.12); r.pcolormesh(st[m],sf[g],np.sqrt(Z[g][:,m]),cmap="magma",shading="gouraud"); r.set_xlim(-.25,.1); r.set_ylabel("pitch (Hz)",fontsize=15); r.set_xlabel("seconds",fontsize=15)
f.text(.5,.025,"Claude’s Christmas treat for Niz  ·  nyaa.nizbot.com  ·  Data: LIGO, gwosc.org (GW150914), filtered",ha="center",size=13,color="#7f8ca3")
f.savefig("bg.png",facecolor=f.get_facecolor()); 
from PIL import Image,ImageDraw,ImageFont
import matplotlib.font_manager as F
ft=ImageFont.truetype(F.findfont("DejaVu Sans:bold"),25); bg=Image.open("bg.png").convert("RGB"); R=25
p=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s","1080x1080","-r",str(R),"-i","-","-i","a.wav","-c:v","libx264","-pix_fmt","yuv420p","-crf","20","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart","wave.mp4"],stdin=subprocess.PIPE)
for k in range(int(D*R)):
    T=k/R; im=bg.copy(); dr=ImageDraw.Draw(im); cap=""
    for s,cp in plays:
        if s-1.2<=T: cap=cp
        u=T-s+A
        if s<=T<s+n/FA and -.25<=u<=.1: X=108+(u+.25)/.35*907; dr.line([(X,173),(X,896)],fill="#ffffff",width=3)
    if cap: b=dr.textlength(cap,font=ft); dr.text((540-b/2,985),cap,font=ft,fill="#ffffff")
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait(); print("seconds",D,"plays",plays)
