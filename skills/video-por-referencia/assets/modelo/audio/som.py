# -*- coding: utf-8 -*-
# trilha completa (voz + música + efeitos) a partir de um arquivo de eventos:  python som.py eventos.json
# {"voz":"audio/voz.wav","saida":"audio/mix.wav","duracao":45.0,"semente":1,
#  "cortes":[3.1,8.2], "efeitos":[["pop",5.0,0.2,0.0],["sino:587",9.0,0.12]], "coro":[[10.0,5.0,0.12]]}
import json, sys, wave, subprocess
import numpy as np
from scipy import signal

SR = 48000
EV = json.load(open(sys.argv[1]))
END = float(EV["duracao"])
N = int(round(END * SR))
BASE = EV["saida"].rsplit(".", 1)[0]
rng = np.random.default_rng(EV.get("semente", 1))
def buf(): return np.zeros((N, 2))
def put(dst, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    if i < 0: x, i = x[-i:], 0
    x = x[: N - i]
    dst[i:i + len(x), 0] += x * g * np.sqrt((1 - pan) / 2) * 1.414
    dst[i:i + len(x), 1] += x * g * np.sqrt((1 + pan) / 2) * 1.414
def tt(d): return np.arange(int(d * SR)) / SR
def filt(x, kind, f): return signal.sosfilt(signal.butter(2, f, kind, fs=SR, output="sos"), x)
def noise(d): return rng.standard_normal(int(d * SR))
def env(x, a=0.01, r=0.05):
    n = len(x); e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] *= np.linspace(0, 1, min(na, n))[: min(na, n)]
    e[-nr:] *= np.linspace(1, 0, nr)[-min(nr, n):]
    return x * e

def whoosh(d=0.5):
    x = noise(d); y = np.zeros_like(x); n = len(x); step = n // 10
    for i in range(10):
        f = 300 + 2600 * np.sin(np.pi * (i + 0.5) / 10)
        y[i * step:(i + 1) * step] = filt(x[i * step:(i + 1) * step], "band", [f * 0.6, f * 1.4])
    return y * np.sin(np.pi * tt(d)[:n] / d) ** 2
def thud(f=95):
    x = tt(0.35); return np.sin(2 * np.pi * (f * x - 60 * x * x)) * np.exp(-x * 16) + filt(noise(0.35), "low", 700) * np.exp(-x * 30) * 0.5
def pop():
    x = tt(0.14); return np.sin(2 * np.pi * (260 * x + 2400 * x * x)) * np.exp(-x * 26)
def rustle(d=0.55):
    x = tt(d); g = filt((rng.random(len(x)) > 0.992).astype(float) * rng.standard_normal(len(x)), "high", 1500) * 3
    return (g + filt(noise(d), "band", [2500, 7000]) * 0.25) * np.sin(np.pi * x / d)
def bell(f, d=2.6):
    x = tt(d); y = 0
    for m, a, dc in [(1, 1, 1.5), (2.0, 0.6, 2.2), (2.76, 0.4, 3), (5.4, 0.25, 5)]:
        y = y + a * np.sin(2 * np.pi * f * m * x) * np.exp(-x * dc)
    return env(y, 0.003, 0.1)
def sparkle():
    out = np.zeros(int(1.4 * SR))
    for i, f in enumerate([1175, 1480, 1760, 2349, 2960]):
        b = bell(f, 1.0); j = int(i * 0.07 * SR); out[j:j + len(b)] += b * 0.35
    return out
amb, sfx = buf(), buf()
def passo(): x = tt(0.09); return filt(noise(0.09), "low", 900) * np.exp(-x * 55)
def estalo(): return filt(noise(0.28), "band", [900, 5200]) * np.exp(-tt(0.28) * 26) * 4
FEITOS = {"pop": pop, "whoosh": whoosh, "baque": thud, "papel": rustle, "brilho": sparkle, "passo": passo, "tapa": estalo}
put(sfx, bell(392), 0.02, 0.1)
for t in EV.get("cortes", []): put(sfx, rustle(0.45), t - 0.2, 0.2); put(sfx, thud(80), t, 0.12)
for e in EV.get("efeitos", []):
    nome, t, g = e[0], e[1], e[2] if len(e) > 2 else 0.2
    som = bell(float(nome.split(":")[1]), 2.5) if nome.startswith("sino") else FEITOS[nome]()
    put(sfx, som, t, g, e[3] if len(e) > 3 else 0.0)

# ---------------- música (ré dórico, 3/4 lento): bordão, alaúde (Karplus-Strong), coro
mus = buf()
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def alaude(f, d=1.4):
    p = int(SR / f); n = int(d * SR); y = np.zeros(n)
    ex = np.zeros(n); ex[:p] = filt(rng.uniform(-1, 1, p), "low", 3500)
    a = np.zeros(p + 2); a[0] = 1; a[p] = -0.4975; a[p + 1] = -0.4975
    y = signal.lfilter([1], a, ex)
    return env(y, 0.002, 0.15)
def coro(notas, d):
    x = tt(d); y = 0
    for m in notas:
        for det in (-0.09, 0.0, 0.08):
            f = hz(m + det) * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * x + det * 40))
            src = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)
            y = y + filt(src, "band", [520, 860]) + 0.5 * filt(src, "band", [950, 1300])
    return env(y / len(notas), 0.5, 0.6)
beat = 0.5
bord = lambda m, d: env(sum(np.sin(2 * np.pi * hz(m) * k * tt(d)) / k ** 1.6 for k in (1, 2, 3, 4)), 0.6, 0.8)
put(mus, bord(38, END), 0, 0.045); put(mus, bord(45, END), 0, 0.028)
frases_mel = [[62, 65, 67, 69, 67, 65], [64, 65, 64, 62, 60, 62], [69, 72, 71, 69, 67, 69], [65, 67, 65, 64, 62, 62]]
t, i = 0.1, 0
while t < END - 2.4:
    for m in frases_mel[i % 4]:
        if t >= END - 2.4: break
        put(mus, alaude(hz(m)), t, 0.16, -0.15)
        t += beat
    put(mus, alaude(hz([50, 48, 53, 50][i % 4])), t - 6 * beat, 0.14, 0.2)
    i += 1
for m, g in [(50, 0.2), (57, 0.17), (62, 0.2), (66, 0.14), (74, 0.1)]: put(mus, alaude(hz(m), 2.4), END - 2.4, g)
for t0, d, g in EV.get("coro", []): put(mus, coro([62, 66, 69, 74], d), t0, g)

# ---------------- voz e mixagem
w = wave.open(EV["voz"]); v = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768; w.close()
v *= 0.13 / np.sqrt(np.mean(v[np.abs(v) > 0.02] ** 2))
vz = buf(); put(vz, v, 0)
lvl = np.sqrt(np.maximum(filt(np.abs(vz[:, 0]) ** 2, "low", 4), 0))
duck = 1 - 0.55 * np.clip(lvl / 0.07, 0, 1)
def reverb(x, d=1.1, mix=0.18):
    ir = noise(d) * np.exp(-tt(d) * 5); ir = filt(ir, "low", 4000); ir /= np.sqrt(np.sum(ir ** 2))
    return x + mix * np.stack([signal.fftconvolve(x[:, c], ir)[:N] for c in range(2)], 1)
mus = reverb(mus, 1.6, 0.35) * duck[:, None]
sfx = reverb(sfx, 0.9, 0.15) * (0.4 + 0.6 * duck)[:, None]
amb = amb * (0.6 + 0.4 * duck)[:, None]
mix = vz + 0.75 * mus + 0.8 * sfx + 0.8 * amb
fade = np.ones(N); k = int(0.5 * SR); fade[-k:] = np.linspace(1, 0, k)
mix *= fade[:, None]

def write(name, x):
    w = wave.open(name, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
write(BASE + "_bruto.wav", mix / max(1, np.abs(mix).max()))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", BASE + "_bruto.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", EV["saida"]], check=True)
print("ok", EV["saida"], "duracao", round(END, 2))
