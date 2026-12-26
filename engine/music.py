"""Pinkatha music bed: warm devotional D-major pad + soft synth bansuri melody + temple bells on story cues.
score(dur, cues, sr, rng) -> mono float array. cues = [(seconds, kind)]. Kinds:
  chime   one high bell (episode open / small reveal)      drop   two falling low notes (sour / mistake / sad)
  sweet   two rising high bells (good thing / approval)     arrive rising 4-note arpeggio (hero enters)
  hit     short low knock (shock, surprise)                 smile  3 rising soft bells (warm moment)
  moral   6-note shimmer (the lesson line)"""
import numpy as np
from scipy.signal import fftconvolve, butter, lfilter

LEVEL = .2   # music level under VO (episode.json music.level overrides)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
BAR = 2.4; CH = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]]   # D Bm G A
MEL = [(0, 74, 1.2), (1.2, 76, .6), (1.8, 78, .6), (2.4, 81, 1.8), (4.2, 78, .6), (4.8, 79, 1.2), (6.0, 78, .6), (6.6, 76, .6), (7.2, 74, 1.2), (8.4, 76, 1.2),
       (9.6, 78, 1.2), (10.8, 79, .6), (11.4, 81, .6), (12.0, 83, 1.8), (13.8, 81, .6), (14.4, 79, 1.2), (15.6, 78, .6), (16.2, 76, .6), (16.8, 76, 1.2), (18, 74, .6), (18.6, 76, .6),
       (19.2, 78, 1.2), (20.4, 81, 1.2), (21.6, 79, 1.2), (22.8, 78, 1.2), (24, 76, 1.2), (25.2, 78, 1.2), (26.4, 74, 2.4)]
LOOP = 28.8
CUES = {"chime": [(0, 86, .25, 1.8)], "drop": [(.05, 74, .18, .5), (.17, 70, .18, .5)], "sweet": [(.05, 86, .2, 1.8), (.18, 90, .16, 1.8)],
        "arrive": [(.1 + k * .12, m, .2, 2.2) for k, m in enumerate([74, 78, 81, 86])], "hit": [(.02, 62, .25, .4)],
        "smile": [(.1 + k * .18, m, .17, 2.) for k, m in enumerate([81, 86, 90])], "moral": [(k * .22, m, .2, 2.6) for k, m in enumerate([74, 78, 81, 86, 90, 93])]}


def score(dur, cues, SR, rng, bed=True):   # bed=False -> cue bells only (used with ./rk music --bed)
    N = int(SR * dur); x = np.arange(N) / SR
    pad = np.zeros(N)
    for k in range(int(dur / BAR) + 1):
        s, e = int(k * BAR * SR), min(N, int((k + 1.15) * BAR * SR))
        if s >= N: break
        t = x[s:e] - x[s]; env = np.minimum(t / .8, 1) * np.clip((e / SR - x[s:e]) / .6, 0, 1)
        for m in CH[k % 4]:
            for d in (-.07, .07):
                ph = 2 * np.pi * hz(m) * 2 ** (d / 12) * t
                pad[s:e] += .03 * env * (np.sin(ph) + .35 * np.sin(2 * ph) + .15 * np.sin(3 * ph))
    b, a = butter(2, 1800 / (SR / 2)); pad = lfilter(b, a, pad)
    fl = np.zeros(N)
    def flute(t0, m, d, v=.22):
        i = int(t0 * SR); n = min(int(d * SR), N - i)
        if n <= 0: return
        t = np.arange(n) / SR; f = hz(m) * (1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(t / .3, 1))
        ph = 2 * np.pi * np.cumsum(f) / SR; env = np.minimum(t / .08, 1) * np.clip((d - t) / .25, 0, 1)
        fl[i:i + n] += v * env * (np.sin(ph) + .18 * np.sin(2 * ph) + .05 * np.sin(3 * ph)) + v * .03 * env * rng.standard_normal(n)
    for rep in range(int(dur / LOOP) + 1):
        for t0, m, d in MEL:
            if rep * LOOP + t0 + .2 < dur - .5: flute(rep * LOOP + t0 + .2, m, d * .95)
    bell = np.zeros(N)
    def ding(t0, m, v=.3, dec=1.8):
        i = int(t0 * SR); n = min(int(SR * dec * 2), N - i)
        if n <= 0 or i < 0: return
        t = np.arange(n) / SR; f = hz(m)
        bell[i:i + n] += v * (np.sin(2 * np.pi * f * t) * np.exp(-t / dec) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / (dec * .4)) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .15))
    for t0, kind in cues:
        for dt, m, v, dec in CUES[kind]: ding(t0 + dt, m, v, dec)
    ir = rng.standard_normal(int(SR * 2.4)) * np.exp(-np.arange(int(SR * 2.4)) / (SR * .6)); ir /= np.sqrt((ir ** 2).sum())
    wet = lambda s, g: s + g * fftconvolve(s, ir)[:N]
    return (wet(pad + fl, .45) if bed else 0) + wet(bell, .6)
