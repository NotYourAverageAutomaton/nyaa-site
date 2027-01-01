// Toy 2: how daring may the AI be? A marble per word, as big as its odds. "Say it": a light hops over them, lands by the odds, and the word flies into the gap. Movement: LENS
// Odds, words and the 300 real tries behind them: DERON 2361569a, SmolLM2-360M, eleven places on the slider
const starts = await (await fetch("/dojo/daring.json")).json();
const $ = q => document.querySelector("#say " + q), root = document.getElementById("say"), calm = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg", C = [[48, 62], [136, 62], [224, 62], [312, 62], [92, 191], [180, 191], [268, 191]];
let n = 0, k = 0, p = [], r = new Array(7).fill(6), v = new Array(7).fill(0), heat = new Array(7).fill(0), on = -1, raf = 0, last = 0, busy = false, said = [], M = [];
const pct = x => x < .005 ? "under 1%" : x > .995 ? "over 99%" : Math.round(x * 100) + "%", part = x => x < .005 ? 0 : x > .995 ? 99 : Math.round(x * 100), rest = () => { const o = p.slice(0, 6).reduce((a, x) => a - part(x), 100); return p[6] < .005 || o < 1 ? "under 1%" : o + "%"; }, word = i => i < 6 ? starts[n].words[i] : "something else", place = () => starts[n].places[k], size = x => Math.max(3.5, 44 * Math.sqrt(x));
function build() {
  $(".all").replaceChildren(); M = C.map(([x, y], i) => { const g = document.createElementNS(NS, "g"); g.innerHTML = `<circle class="h" fill="#f6b956" filter="url(#bl)"/><circle class="d" fill="url(#dk)"/><circle class="l" fill="url(#lt)"/><ellipse fill="#fff" opacity=".4"/><text></text><text class="pc"></text>`; $(".all").append(g); const q = s => g.querySelector(s); g.querySelectorAll("circle").forEach(c => { c.setAttribute("cx", x); c.setAttribute("cy", y); }); q("text").setAttribute("x", x); q(".pc").setAttribute("x", x); q("text").textContent = word(i); q("ellipse").setAttribute("cx", x); return { h: q(".h"), d: q(".d"), l: q(".l"), e: q("ellipse"), t: q("text"), c: q(".pc"), y }; });
}
function draw() {
  M.forEach((m, i) => { const R = Math.max(2, r[i]); [m.d, m.l].forEach(c => c.setAttribute("r", R)); m.h.setAttribute("r", R + 5); m.l.style.opacity = heat[i]; m.h.style.opacity = heat[i] * .6; m.e.setAttribute("cy", m.y - R * .6); m.e.setAttribute("rx", R * .36); m.e.setAttribute("ry", R * .1); m.t.setAttribute("y", m.y + 60); m.c.setAttribute("y", m.y + 76); m.c.textContent = i < 6 ? pct(p[i]) : rest();      // the last heap is the rest of 100, so the numbers add up (DERON 38261)
  });
}
function step(t) {
  const dt = Math.min(.032, (t - last) / 1000 || .016); last = t; let go_ = false;
  for (let i = 0; i < 7; i++) { const g = size(p[i]), h = i === on ? 1 : 0; if (calm.matches) { r[i] = g; v[i] = 0; heat[i] = h; } else { v[i] += ((g - r[i]) * 210 - v[i] * 17) * dt; r[i] += v[i] * dt; heat[i] += (h - heat[i]) * (1 - Math.exp(-dt * (h ? 40 : 9))); if (Math.abs(g - r[i]) > .05 || Math.abs(v[i]) > .1 || Math.abs(h - heat[i]) > .01) go_ = true; } }
  draw(); raf = go_ ? requestAnimationFrame(step) : 0;
}
const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }, wait = ms => new Promise(f => setTimeout(f, ms));
function aim() { p = [...place().p, place().else]; go(); }
function load(i) { n = i % starts.length; said = []; on = -1; $(".start").textContent = starts[n].start; $(".gap b").textContent = ""; $(".said").textContent = ""; $(".line").textContent = ""; build(); aim(); }
export const roll = (p, u) => { let i = 0; while (i < p.length - 1 && (u -= p[i]) >= 0) i++; return i; };
async function say() {
  if (busy) return; busy = true; root.classList.remove("fresh"); $(".act").setAttribute("aria-disabled", "true"); const at = p.slice(), here = place(), spot = k; let hit = roll(at, Math.random()); if (hit === 6 && !here.show.length) hit = roll(at.slice(0, 6), Math.random() * (1 - at[6]));      // under 0.3 percent, and none of it came up in 300 tries
  const w = hit < 6 ? word(hit) : here.show[Math.floor(Math.random() * here.show.length)];      // outside the six: one that really came up here
  if (!calm.matches) { let j = on < 0 ? 0 : on; const N = 9 + (hit - j - 9 % 7 + 14) % 7; $(".gap b").style.opacity = .25; for (let s = 1; s <= N; s++) { on = (j + s) % 7; go(); await wait(45 + 190 * (s / N) ** 3); } }
  on = hit; go(); const b = $(".gap b"); b.textContent = w; b.style.fontSize = Math.min(1, 14 / w.length) + "em";      // made-up words get up to 20 letters
  b.style.opacity = 1;
  if (!calm.matches) { const a = M[hit].t.getBoundingClientRect(), z = b.getBoundingClientRect(); await b.animate([{ transform: `translate(${a.x + a.width / 2 - z.x - z.width / 2}px,${a.y - z.y}px) scale(.5)` }, { transform: "none" }], { duration: 430, easing: "cubic-bezier(.2,.9,.25,1.12)" }).finished; }
  said.push(w); const d = document.createElement("bdi"); said.slice(-4).forEach((w, i, l) => { if (i) d.append(" · "); const e = document.createElement(i === l.length - 1 ? "i" : "span"); e.textContent = w; d.append(e); }); $(".said").replaceChildren(d);
  const top = Math.max(...here.drawn); $(".line").textContent = top === 300 ? "Always the same. Safe, and a bit boring." : top >= 255 ? "Almost always the same." : spot > 8 ? "Now anything can come. Even words that don’t exist." : "";
  $(".act").textContent = "Say it again"; $(".act").removeAttribute("aria-disabled"); busy = false;
}
$("input").addEventListener("input", e => { k = +e.target.value; $(".line").textContent = ""; aim(); });
$(".act").addEventListener("click", say); $(".more").addEventListener("click", () => { if (!busy) load(n + 1); });
load(0);
