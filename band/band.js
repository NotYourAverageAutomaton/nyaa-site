/* Drop a word: its letters fly in, melt, and the figure lands exactly on the next beat. Tap the figure and it turns back into its word.
   The picture follows the clock of the sound card, so nobody moves beside the beat. Nothing leaves this page. */
import { figures } from "./band-figures.js";
const $ = (q, e = document) => e.querySelector(q), stage = $(".stage"), cv = $("canvas"), live = $(".live"), calm = matchMedia("(prefers-reduced-motion:reduce)");
const BEAT = .6, LEN = 9.6, NAME = { toaster: "The grumpy toaster plays bass.", moon: "The sleepy moon hums.", popcorn: "The popcorn plays drums." }, HOME = { toaster: .24, moon: .5, popcorn: .78 };
let guest = null; const word = w => $(`.words [data-who=${w}]`), band = new Map(), part = {};
word("popcorn").firstElementChild.replaceChildren(..."popcorn".split("").map(c => Object.assign(document.createElement("i"), { textContent: c }))); word("popcorn").firstElementChild.setAttribute("aria-hidden", "true");

/* the sound: three loops, computed once, all started on one clock */
let ac = null, t0 = 0, out = null; const engine = new Worker(new URL("./band-sound.js", import.meta.url)); engine.onmessage = e => { part[e.data.k] = e.data; for (const f of band.values()) if (f.who === e.data.k) start(f); }; engine.postMessage(1);
function wakeSound() { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; ac = new A({ latencyHint: "interactive" }); out = ac.createDynamicsCompressor(); out.threshold.value = -8; out.ratio.value = 6; out.attack.value = .004; out.release.value = .18; out.connect(ac.destination); t0 = ac.currentTime + .05; } if (ac.state !== "running") ac.resume(); }
let lag = 0;      // no sound on this device, or not yet: the figures go on by themselves
const now = () => ac ? Math.max(0, ac.currentTime - t0 - (ac.outputLatency || ac.baseLatency || 0)) + lag : performance.now() / 1000;      // what is heard right now
const nextBeat = min => { const t = ac.currentTime - t0 + lag; return Math.ceil((t + min) / BEAT - 1e-6) * BEAT; };
function start(f) {
  const p = part[f.who]; if (!p || !ac || f.src) return; const b = p.buf || (p.buf = ac.createBuffer(2, p.l.length, p.rate)); if (!p.in) { b.copyToChannel(p.l, 0); b.copyToChannel(p.r, 1); p.in = true; }
  const at = Math.max(f.land, nextBeat(.03)), s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.connect(g); g.connect(out); g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(1, t0 + at + .012); s.start(t0 + at, at % LEN); f.src = s; f.gain = g;
}
function hush(f) { if (!f.src) return; const t = ac.currentTime; f.gain.gain.cancelScheduledValues(t); f.gain.gain.setValueAtTime(f.gain.gain.value, t); f.gain.gain.linearRampToValueAtTime(0, t + .16); f.src.stop(t + .2); f.src = null; }

/* what the music does to a body: the last note and how long ago it was */
function feel(f, t) {
  const p = part[f.who]; if (!p || t < f.land) return { age: 9, v: 0, in: 0 }; const u = t % LEN, N = p.notes; let k = N.length - 1; for (let i = 0; i < N.length; i++) if (N[i][0] > u) { k = i - 1; break; } const n = N[(k + N.length) % N.length], age = k < 0 ? u + LEN - n[0] : u - n[0]; let m = N[(k + 1 + N.length) % N.length]; if (f.who === "popcorn") for (let j = 1; j < N.length && !m[3]; j++) m = N[(k + 1 + j + N.length) % N.length]; let to = m[0] - u; if (to < 0) to += LEN; return { age, v: n[2], in: age < n[1] ? age / n[1] : 1, n, k, pre: Math.max(0, 1 - to / .11) };      // pre: the squat just before the next hit, so the top of the jump sits on the beat's heels
}
const bump = x => x <= 0 || x >= 1 ? 0 : 4 * x * (1 - x), spring = (t, f = 3.1, d = 5.5) => Math.exp(-d * t) * Math.cos(2 * Math.PI * f * t);
function pose(f, t, dt) {
  const q = feel(f, t), soft = calm.matches ? .25 : 1, s = t - f.land, o = { who: f.who, x: f.x, y: 0, size: f.size, grow: 1, t, loud: 0, hop: 0, sq: 0, look: 0, lean: 0, wake: 0, lit: 1, kern: null };
  // the way down: it grows out of the letters and lands on the beat
  if (s < 0) { const k = Math.max(0, 1 + s / f.fall); o.grow = .15 + .85 * k * k * (3 - 2 * k); o.air = (1 - k * k) * .62; o.sq = -.35 * (1 - k); o.loud = .2; } else { o.sq = (s < .9 ? .8 * spring(s, 2.6, 5) : 0) * soft; }
  let want = 0;
  if (f.who === "toaster") { want = s < 0 ? .1 : q.age < (q.n ? q.n[1] : 0) ? q.v * (.62 + .38 * Math.abs(Math.sin(q.age * 15))) : .03; if (s > .2) { o.hop = bump(q.age / .17) * .075 * q.v * soft; o.sq += (q.age < .5 ? .30 * spring(q.age, 3.4, 9) * q.v : 0) * soft; } if (s > .2 && q.pre) o.sq += .17 * q.pre * q.pre * soft; o.lean = Math.sin(t / BEAT * Math.PI / 2) * .35 * soft; o.look = Math.sin(t * .7) > .55 ? 1 : Math.sin(t * .7) < -.7 ? -1 : 0; }
  if (f.who === "moon") { const e = q.n ? Math.min(1, q.age / .25) * Math.min(1, Math.max(0, (q.n[1] - q.age) / .25) + .25) : 0; want = s < 0 ? .1 : .2 + .8 * e; o.lean = Math.sin(t / BEAT * Math.PI / 4) * .7 * soft; o.hop = s > 0 ? .05 * Math.sin(t / BEAT * Math.PI / 2) * soft : o.hop; const u = (t % (LEN * 2)) / (LEN * 2); o.wake = s > 2 && u > .47 && u < .545 ? .35 : 0; }
  if (f.who === "popcorn") { want = Math.exp(-q.age * 9) * q.v; if (s > .2) { const big = q.n && q.n[3]; o.hop = (big ? bump(q.age / .26) * .20 * q.v : bump(q.age / .12) * .035) * soft; o.sq += (q.age < .4 ? (big ? .5 : .18) * spring(q.age, 4, 10) * q.v : 0) * soft; } if (s > .2 && q.pre) o.sq += .24 * q.pre * q.pre * soft; o.lean = .5 * Math.sin(t / BEAT * Math.PI) * soft; o.look = Math.sin(t * 2.1);
    // each pop throws a small one
    if (s > 0 && q.n && q.k !== f.last) { f.last = q.k; if (!calm.matches) { const i = f.turn = ((f.turn || 0) + 1) % 6, r = Math.sin(q.k * 12.9 + Math.floor(t / LEN)) * 43758.5, a = r - Math.floor(r); f.bits[i] = { x: (a - .5) * .5, y: .75, vx: (a - .5) * 2.2, vy: 1.9 + .9 * q.v, s: .7 + .5 * a }; } } }
  if (guest && guest.who !== f.who && t > guest.land - .25 && t < guest.land + 1.1 && s > 0) { o.look = Math.sign(guest.x - f.x) * 1.15; if (f.who === "moon") o.wake = 1; }      // the others look over: that makes them a band
  f.loud += (want - f.loud) * (1 - Math.exp(-dt * (want > f.loud ? 38 : 15))); o.loud = f.loud;
  if (f.bits) { const K = f.kern; f.bits.forEach((b, i) => { if (!b) return; b.vy -= 5.4 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y < .06) { b.s -= dt * 2.5; b.y = .06; b.vy *= -.35; b.vx *= .6; } K[i * 3] = b.x; K[i * 3 + 1] = b.y; K[i * 3 + 2] = Math.max(0, b.s); if (b.s <= 0) f.bits[i] = null; }); o.kern = K; }
  if (f.gone !== undefined) { const k = Math.min(1, (t - f.gone) / .32); o.grow *= 1 - k * k; o.air = k * .45; o.sq -= .3 * k; }
  return o;
}

/* the stage */
let fixed = false, W = 0, H = 0, floor = 0, res = 1, draw = null, raf = 0, last = 0, slow = 0; try { const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" }); if (gl) draw = figures(gl); cv.addEventListener("webglcontextlost", e => { e.preventDefault(); draw = null; }); cv.addEventListener("webglcontextrestored", () => { draw = figures(gl); }); } catch (x) { console.warn(x); } $(".sorry").hidden = !!draw;
const top_ = () => Math.min(2, devicePixelRatio || 1) * (devicePixelRatio > 1.4 ? .85 : 1.25);
function fit() { W = stage.clientWidth; H = stage.clientHeight; floor = H * (W < H * 1.05 ? .09 : .15); const k = top_() * res; cv.width = Math.max(1, Math.round(W * k)); cv.height = Math.max(1, Math.round(H * k)); for (const f of band.values()) f.size = size(); settle(); go(); }
const tall = () => W < H * 1.05, size = () => tall() ? Math.min(W * .82, H * .54) : Math.min(H * .84, W * .38, 620), lift = who => who === "moon" ? size() * (tall() ? .50 : .10) : 0;      // on a phone the moon hangs above the other two
// they make room for each other
function settle() {
  const all = [...band.values()].filter(f => f.gone === undefined), S = size(), wide = { toaster: .28, moon: .30, popcorn: .315 }, keep = f => { const e = Math.min(W / 2, S * wide[f.who]); f.to = Math.max(e, Math.min(W - e, f.to)); }, lo = S * .28, hi = W - S * .315; for (const f of all) { f.size = S; keep(f); }
  for (const a of tall() ? [all.filter(f => f.who !== "moon")] : [all]) { a.sort((x, y) => x.to - y.to); const gap = Math.min(S * .55, (hi - lo) / Math.max(1, a.length - 1)); for (let r = 0; r < 20; r++) { for (let i = 1; i < a.length; i++) { const d = gap - (a[i].to - a[i - 1].to); if (d > 0) { a[i].to += d / 2; a[i - 1].to -= d / 2; } } a.forEach(keep); } }
}
function frame(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; raf = 0; if (ac) { if (ac.state === "running") lag = 0; else lag += dt; } const t = now(), list = []; for (const f of band.values()) { f.x += (f.to - f.x) * (1 - Math.exp(-dt * 7)); const o = pose(f, t, dt); f.up += (lift(f.who) - f.up) * (1 - Math.exp(-dt * 7)); o.y = floor + f.up + (o.air || 0) * f.size; list.push(o); if (f.gone !== undefined && t - f.gone > .33) band.delete(f.who); }
  list.sort((a, b) => b.y - a.y); if (draw) draw(list); stage.style.setProperty("--n", list.length + .5 * list.reduce((a, o) => a + o.loud, 0) / 3);
  // a machine without a fast graphics chip gets fewer points, never a stuttering band
  if (list.length && !fixed) { slow = slow * .9 + dt * .1; if (slow > .024 && res > .3) { res = Math.max(.3, res * .8); slow = .016; fit(); } } if (band.size) go();
}
const go = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }; addEventListener("resize", fit); document.addEventListener("visibilitychange", () => { if (document.hidden) { if (ac) ac.suspend(); } else { if (ac && band.size) ac.resume(); last = 0; go(); } });

/* in and out */
function enter(who, x, from) {
  if (band.has(who)) return; wakeSound(); const fall = calm.matches ? .05 : .42, land = nextBeat(fall), f = { who, x, to: x, up: lift(who), size: size(), land, fall, loud: 0, last: -1 }; if (who === "popcorn") { f.bits = Array(6).fill(null); f.kern = new Float32Array(18); }
  band.set(who, f); guest = f; settle(); word(who).setAttribute("aria-pressed", "true"); document.body.classList.add("on"); live.textContent = NAME[who]; start(f); fly(who, from, f); go();
}
function leave(who) { const f = band.get(who); if (!f || f.gone !== undefined) return; hush(f); f.gone = now(); settle(); word(who).setAttribute("aria-pressed", "false"); live.textContent = ""; if (![...band.values()].some(g => g.gone === undefined)) document.body.classList.remove("on"); go(); }
// the letters go ahead and melt where the figure is born
function ghost(who) { const w = word(who), g = document.createElement("p"), c = getComputedStyle(w); g.className = "fly words-like"; g.innerHTML = w.innerHTML; g.querySelectorAll("[aria-hidden]").forEach(e => e.removeAttribute("aria-hidden")); g.style.font = c.font; g.setAttribute("aria-hidden", "true"); [...g.children].forEach((e, i) => { const s = getComputedStyle(w.children[i]); e.style.fontWeight = s.fontWeight; e.style.letterSpacing = s.letterSpacing; if (!e.children.length) e.replaceChildren(...e.textContent.split("").map(ch => Object.assign(document.createElement("i"), { textContent: ch }))); }); document.body.append(g); return g; }
function fly(who, from, f) {
  if (calm.matches || !from) { from?.g?.remove(); return; } const g = from.g || ghost(who), r = stage.getBoundingClientRect(), X = f.to, Y = r.bottom - floor - f.up - f.size * .5, ms = Math.max(120, (f.land - f.fall - now()) * 1000 + 120);
  const a = g.getBoundingClientRect(); g.querySelectorAll("i").forEach((e, i) => { const b = e.getBoundingClientRect(), dx = X - (b.x + b.width / 2), dy = Y - (b.y + b.height / 2), sw = (i % 2 ? 1 : -1) * 30; e.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${dx * .5 + sw}px,${dy * .7 - 30}px) rotate(${sw * 2}deg)`, opacity: 1, offset: .6 }, { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0 }], { duration: ms + i * 18, easing: "cubic-bezier(.3,.1,.3,1)", fill: "forwards" }); }); setTimeout(() => g.remove(), ms + 500);
}
// drag a word, or just tap it
for (const w of document.querySelectorAll(".words button")) {
  const who = w.dataset.who; let d = null;
  w.addEventListener("pointerdown", e => { if (e.button) return; w.setPointerCapture(e.pointerId); const b = w.getBoundingClientRect(); d = { x: e.clientX, y: e.clientY, bx: b.x + b.width / 2, by: b.y + b.height / 2, g: null }; });
  w.addEventListener("pointermove", e => { if (!d || band.has(who)) return; if (!d.g && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 7) { d.g = ghost(who); w.classList.add("held"); } if (d.g) d.g.style.transform = `translate(${e.clientX}px,${e.clientY - 26}px) translate(-50%,-50%) scale(1.12)`; });
  const up = e => { if (!d) return; const g = d.g, from = d; d = null; w.classList.remove("held"); if (e.type === "pointercancel") { g?.remove(); return; } from.done = true; w.dataset.by = "finger"; setTimeout(() => delete w.dataset.by, 400);
    if (band.has(who) && band.get(who).gone === undefined) { leave(who); return; } if (g) { const r = stage.getBoundingClientRect(); if (e.clientY < r.bottom + 20) enter(who, e.clientX - r.x, { g }); else g.remove(); } else tapIn(who); };
  w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up); w.addEventListener("click", () => { if (w.dataset.by) return; band.has(who) ? leave(who) : tapIn(who); });      // the click of a keyboard or a screen reader
}
function tapIn(who) { const g = calm.matches ? null : ghost(who), b = word(who).getBoundingClientRect(); if (g) { g.style.transform = `translate(${b.x + b.width / 2}px,${b.y + b.height / 2}px) translate(-50%,-50%)`; } enter(who, W * HOME[who], g ? { g } : null); }
// on the stage: take one and move it, or tap it and it goes
let hold = null; const at = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.x, y = r.bottom - floor - e.clientY; return [...band.values()].filter(f => f.gone === undefined && Math.abs(f.x - x) < f.size * .26 && y - f.up > -f.size * .08 && y - f.up < f.size * .66).sort((a, b) => a.up - b.up)[0]; };
cv.addEventListener("pointerdown", e => { const f = at(e); if (!f) return; cv.setPointerCapture(e.pointerId); hold = { f, x: e.clientX, moved: false }; }); cv.addEventListener("pointermove", e => { if (hold) { if (Math.abs(e.clientX - hold.x) > 8) hold.moved = true; if (hold.moved) { hold.f.to = e.clientX - cv.getBoundingClientRect().x; settle(); } } else cv.style.cursor = at(e) ? "pointer" : ""; }); cv.addEventListener("pointerup", () => { if (hold && !hold.moved) leave(hold.f.who); hold = null; }); cv.addEventListener("pointercancel", () => { hold = null; });
fit(); window.band = { band, part, now, get ac() { return ac; }, get res() { return res; }, set res(v) { res = v; fixed = true; fit(); } };
