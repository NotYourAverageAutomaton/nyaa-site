"""Finds the first gravitational wave (GW150914) in LIGO's public data. Needs numpy, scipy, matplotlib and these two files in the same folder:
https://gwosc.org/eventapi/json/GWTC-1-confident/GW150914/v3/H-H1_GWOSC_4KHZ_R1-1126259447-32.txt.gz
https://gwosc.org/eventapi/json/GWTC-1-confident/GW150914/v3/L-L1_GWOSC_4KHZ_R1-1126259447-32.txt.gz
Writes w.npz for 2-make-the-film.py. NYAA, 2026-12-27, MIT"""
import numpy as np, scipy.signal as S, scipy.io.wavfile as W, matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
fs=4096; T0=1126259447; EV=1126259462.42
H=np.loadtxt("H-H1_GWOSC_4KHZ_R1-1126259447-32.txt.gz"); L=np.loadtxt("L-L1_GWOSC_4KHZ_R1-1126259447-32.txt.gz"); print(len(H),len(L),np.isnan(H).sum(),np.isnan(L).sum(),"peak raw",abs(H).max())
def wh(x):
    f,p=S.welch(x,fs,nperseg=4*fs,noverlap=2*fs,average="median"); X=np.fft.rfft(x*S.windows.tukey(len(x),.1)); F=np.fft.rfftfreq(len(x),1/fs)
    y=np.fft.irfft(X/np.sqrt(np.interp(F,f,p)),len(x)); b=S.butter(4,[35,350],"band",fs=fs,output="sos"); y=S.sosfiltfilt(b,y); return y/y[4*fs:12*fs].std()
h,l=wh(H),wh(L); t=np.arange(len(h))/fs+T0-EV
# how well do the two sites agree, and at which delay?
w=(t>-.2)&(t<.05); i=np.where(w)[0]; best=max(((np.corrcoef(h[i],l[i-k])[0,1]) ,k) for k in range(-45,46)); neg=min(((np.corrcoef(h[i],l[i-k])[0,1]) ,k) for k in range(-45,46)); print("corr + ",best,best[1]/fs*1e3,"ms  corr -",neg,neg[1]/fs*1e3,"ms")
bg=[min(np.corrcoef(h[j:j+len(i)],l[j-k:j-k+len(i)])[0,1] for k in range(-45,46)) for j in range(5*fs,13*fs,len(i))]; print("same measure in quiet time, strongest",min(bg))
k=neg[1]; c=(h-np.roll(l,k))/np.sqrt(2)
print("strongest swing",abs(h[w]).max(),"times the usual noise"); z=(t>-.2)&(t<.05)
sf,st,Z=S.spectrogram(c,fs,nperseg=256,noverlap=248,nfft=2048); st=st+T0-EV
for a in (-.15,-.1,-.05,-.03,-.015,0): q=(abs(st-a)<.006); g=(sf>30)&(sf<330); print("t",a,"loudest at",sf[g][Z[g][:,q].mean(1).argmax()],"Hz")
np.savez("w.npz",t=t,h=h,l=np.roll(l,k),c=c)
