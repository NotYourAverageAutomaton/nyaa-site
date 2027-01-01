"use strict";
/* The band's music: three loops of four bars, one key (A minor), one beat (100 a minute), written here and played by the voices of our Tunes engine.
   Nothing is recorded. Runs in a worker; each part comes back as two channels plus the list of its notes, so the figures can move with them. */
importScripts(new URLSearchParams(location.search).get("engine") || "/tunes/tunes-engine.js");
const BPM = 100, STEP = 15 / BPM, LOOP = Math.round(64 * STEP * SR), ROOT = [33, 29, 36, 31];      // Am F C G, a sixteenth is .15 s
NS = rng("band");
const wrap = () => [F(LOOP), F(LOOP), F(LOOP), F(LOOP)];      // dry left and right, room left and right; what rings over the end rings on at the start
function put(o, b, step, g, pan, room, shift = 0) {
  const s = Math.round((step * STEP + shift) * SR), l = g * Math.cos((pan + 1) * Math.PI / 4) * 1.41, r = g * Math.sin((pan + 1) * Math.PI / 4) * 1.41;
  for (let i = 0; i < b.length; i++) { const k = (s + i) % LOOP, a = i < 90 ? i / 90 : 1; o[0][k] += b[i] * l * a; o[1][k] += b[i] * r * a; o[2][k] += b[i] * l * room * a; o[3][k] += b[i] * r * room * a; }
}
const db = x => Math.pow(10, x / 20);
// a held voice out of a loop of the engine: soft in, soft out
function held(kind, m, sec, a, rel) { const q = Math.round(m / 3) * 3, src = padLoop(kind, q), rate = Math.pow(2, (m - q) / 12), n = Math.round((sec + rel) * SR), b = F(n), off = NS() * src.length; for (let i = 0; i < n; i++) { const x = off + i * rate, j = Math.floor(x), f = x - j, t = i / SR; let g = Math.min(1, t / a); g *= g * (3 - 2 * g); if (t > sec) { const z = 1 - (t - sec) / rel; g *= z * z; } b[i] = (src[j % src.length] * (1 - f) + src[(j + 1) % src.length] * f) * g; } return b; }

/* GRUMPY TOASTER: the bass grumbles. One short thought, said three times, and the fourth time it answers back */
function toaster() {
  const o = wrap(), notes = [], say = [[0, 3, 0, "a"], [3, 2, 0, "c"], [6, 4, 0, "b"], [11, 1.6, 7, "c"], [13, 3, 10, "a"]], back = [[0, 2, 0, "c"], [2, 2, 0, "c"], [4, 4, 12, "d"], [8, 2, 7, "c"], [10, 2, 5, "c"], [12, 4, 0, "b"]];
  for (let bar = 0; bar < 4; bar++) for (const [s, d, up, k] of bar < 3 ? say : back) {
    const m = ROOT[bar] + up, at = bar * 16 + s, sec = d * STEP * .94; put(o, growl(m > 40 ? m - 12 : m, sec, k, 60 / BPM, true), at, db(-9), -.05, .05); put(o, HV.sub(m > 40 ? m - 12 : m, sec, {}), at, db(-11), 0, 0);
    notes.push([at * STEP, sec, k === "c" ? .75 : 1]);
  }
  return [o, notes];
}
/* SLEEPY MOON: it hums. The same small figure four times, a little lower, then home */
function moon() {
  const o = wrap(), notes = [], tune = [[0, 6, 76], [6, 2, 74], [8, 8, 72], [16, 6, 69], [22, 2, 72], [24, 8, 69], [32, 6, 67], [38, 2, 69], [40, 8, 72], [48, 6, 74], [54, 2, 72], [56, 8, 71]], chord = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]];
  for (const [s, d, m] of tune) { const sec = d * STEP; put(o, held("hum", m, sec * .96, .09, .3), s, db(-7), .05, .45); put(o, held("hum", m - 12, sec * .96, .12, .3), s, db(-13), .05, .3); notes.push([s * STEP, sec, 1, m]); }
  chord.forEach((c, bar) => c.forEach((m, i) => put(o, held("choir", m, 16 * STEP * .97, .5, .6), bar * 16, db(-21), (i - 1) * .5, .6)));
  return [o, notes];
}
/* POPCORN: every beat is something popping. In the last bar the pan gets hot */
function pop(m) { const f = hz(m), b = F(.09 * SR); let p = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; p += f * (.55 + .75 * Math.min(1, t / .018)) / SR; b[i] = Math.sin(TAU * p) * Math.exp(-t / .016); } return tail(add2(b, svf(nz(.03, .003), 3400, .9, "b"), .8), 200); }
function popcorn() {
  const o = wrap(), notes = [], hit = (s, v, big) => notes.push([s * STEP, .1, v, big ? 1 : 0]), kick = tail(norm(DR.kick()), 200), snap = [tail(norm(DR.clap()), 200), tail(norm(DR.hhigh()), 200)], hat = tail(norm(DR.shaker()), 100), P = [81, 84, 86, 88, 91];
  for (let bar = 0; bar < 4; bar++) {
    const B = bar * 16; for (const [s, v] of [[0, 1], [7, .6], [10, .9]]) { put(o, kick, B + s, db(-6) * v, 0, .03); hit(B + s, v, true); }
    for (const s of [4, 12]) { put(o, snap[0], B + s, db(-15), .1, .25); put(o, snap[1], B + s, db(-13), -.1, .2); hit(B + s, .9, true); }
    for (let s = 0; s < 16; s++) put(o, hat, B + s, db(s % 4 === 2 ? -19 : -25), -.25, .05);
    const pops = bar < 3 ? [[2, 0], [3, 2], [6, 1], [9, 3], [11, 0], [14, 2], [15, 4]] : [[1, 0], [2, 1], [3, 2], [5, 1], [6, 3], [7, 2], [8, 4], [9, 3], [10, 1], [10.67, 2], [11.33, 3], [12, 4], [12.67, 2], [13.33, 3], [14, 4], [14.5, 3], [15, 4], [15.5, 2]];
    pops.forEach(([s, n], i) => { put(o, pop(P[n]), B + s, db(-10) * (.7 + .3 * (i % 2)), ((i * 7) % 9 - 4) / 7, .2); hit(B + s, .55 + .2 * (i % 2)); });
  }
  return [o, notes.sort((a, b) => a[0] - b[0])];
}
// the room, run twice so that its tail is already there when the loop begins; then one loudness for each part
function finish([o, notes], want) {
  const rm = makeRoom(1.5, 4800), L = F(LOOP * 2), R = F(LOOP * 2), two = a => { const b = F(LOOP * 2); b.set(a); b.set(a, LOOP); return b; }; L.set(two(o[0])); R.set(two(o[1])); rm(two(o[2]), two(o[3]), L, R, .55);
  const l = L.slice(LOOP), r = R.slice(LOOP), k = kMeter(), q = []; for (let i = 0; i + 4410 <= LOOP; i += 4410) q.push(k(l, r, i, 4410)); const mean = q.reduce((a, b) => a + b, 0) / q.length, g = db(want - lufs(mean)); let top = 0; for (let i = 0; i < LOOP; i++) { l[i] *= g; r[i] *= g; top = Math.max(top, Math.abs(l[i]), Math.abs(r[i])); }
  return { l, r, notes, top, want };
}
const PARTS = { popcorn: [popcorn, -19], moon: [moon, -20.5], toaster: [toaster, -18.5] };
onmessage = () => { for (const k in PARTS) { const t = performance.now(), p = finish(PARTS[k][0](), PARTS[k][1]); postMessage({ k, ...p, rate: SR, ms: Math.round(performance.now() - t) }, [p.l.buffer, p.r.buffer]); } };
