// Toy 3: the rope knows the yellow dots by heart, then new ones fall. Movement: LENS. The sum: DERON, dots.js
import { fit, miss, at, sets, N } from "./sum.js";
const $ = q => document.querySelector("#rope " + q), root = document.getElementById("rope"), calm = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg";
const W = 360, H = 250, P = 14, X = x => P + x * (W - 2 * P), Y = y => H - P - y * (H - 2 * P), pct = m => m > 1 ? "over 100%" : Math.round(m * 100) + "%";
let n = -1, yellow = [], blue = [], own = 0, k = 0, best = 0, bestAt = 0, left = 0, road = null, goal = new Float64Array(N), pos = new Float64Array(N).fill(.5), vel = new Float64Array(N), balls = [], raf = 0, last = 0, pulled = false;
const spot = (d, c) => { const g = document.createElementNS(NS, "g"); g.innerHTML = `<circle r="7.5" fill="url(#${c})"/><ellipse cx="-.5" cy="-4" rx="3" ry="1" fill="#fff" opacity=".55"/>`; $(".dots").append(g); return { d, g, blue: c === "bd", y: c === "bd" ? 1.25 + Math.random() * .1 : d.y, v: 0, wait: 0, down: c !== "bd" }; };
// Every sentence, in one place (DERON writes them). They all lie unseen in one spot, so the longest keeps the room and the picture never jumps, at any width
const SAY = {
  first: ["Picture an AI learning the weather. Every ", ["yellow dot", "b"], " is how warm it was once. The rope is its guess, and it goes through every one."],
  missed: ["It knew the old ones by heart. The ", ["new ones", "i"], ", it misses. Like learning the answers for a test, and then the questions are new."],
  easy: ["This time it gets the ", ["new ones", "i"], ", too."], none: ["No rope gets these. They don’t go with the old ones."],      // with your own dots that can happen
  good: ["Not perfect on the old ones any more. But better on the ", ["new ones", "i"], ": it found the pattern."], simple: ["Sometimes simple is all it takes."], over: ["Too simple. Now it misses the big bends."], pull: ["Pull. The ", ["blue lines", "i"], " show how far off it is. Where are they shortest?"], quiet: [""],
  own1: ["Tap at least four ", ["yellow dots", "b"], "."], own2: ["Now tap where the ", ["new ones", "i"], " land."] };
function line(x) { $("p.line").replaceChildren(...x.map(t => Array.isArray(t) ? Object.assign(document.createElement(t[1]), { textContent: t[0] }) : t)); }
function aim() {
  goal = yellow.length > 1 ? fit(yellow, k) : new Float64Array(N).fill(yellow[0]?.y ?? .5); const m = blue.length ? miss(goal, blue) : 0;
  if (blue.length) $(".off b").textContent = pct(m); $(".old b").textContent = yellow.length ? pct(miss(goal, yellow)) : "0%"; go(); return m;
}
function draw() {
  const d = "M" + Array.from(pos, (y, i) => X(i / (N - 1)).toFixed(1) + " " + Y(y).toFixed(1)).join("L"); $(".cord").setAttribute("d", d); $(".glow").setAttribute("d", d);
  let g = ""; for (const b of balls) { if (b.blue) b.g.style.opacity = Math.max(0, Math.min(1, (1.16 - b.y) / .12)); b.g.setAttribute("transform", `translate(${X(b.d.x).toFixed(1)} ${Y(b.y).toFixed(1)})`); if (b.blue && b.down) { const a = Y(b.y), c = Y(at(pos, b.d.x)); if (Math.abs(a - c) > 8) g += `M${X(b.d.x).toFixed(1)} ${(a + Math.sign(c - a) * 8).toFixed(1)}L${X(b.d.x).toFixed(1)} ${c.toFixed(1)}`; } } $(".gap").setAttribute("d", g || "M0 0");
}
function step(t) {
  const dt = Math.min(.032, (t - last) / 1000 || .016); last = t; let busy = false;
  if (calm.matches) { pos.set(goal); vel.fill(0); balls.forEach(b => { b.y = b.d.y; b.down = true; }); }
  else {
    for (let r = 0; r < 3; r++) for (let i = 0, h = dt / 3; i < N; i++) { const pullN = ((pos[i - 1] ?? pos[i]) + (pos[i + 1] ?? pos[i]) - 2 * pos[i] - ((goal[i - 1] ?? goal[i]) + (goal[i + 1] ?? goal[i]) - 2 * goal[i])) * 900; vel[i] += ((goal[i] - pos[i]) * 190 + pullN - vel[i] * 13) * h; pos[i] += vel[i] * h; if (Math.abs(vel[i]) > .002 || Math.abs(goal[i] - pos[i]) > .0008) busy = true; }
    for (const b of balls) if (!b.down || b.v) { busy = true; if ((b.wait -= dt) > 0) continue; b.v -= 5.2 * dt; b.y += b.v * dt; if (b.y <= b.d.y && b.v < 0) { b.y = b.d.y; b.down = true; b.v = -b.v * .32; if (b.v < .12) b.v = 0; } }      // fall, two small bounces at their own place
  }
  draw(); raf = busy ? requestAnimationFrame(step) : 0;
}
const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
function show(what) { $(".act").hidden = what !== "act"; $(".pull").hidden = what !== "pull"; $(".two").hidden = what === "act" && !own; }
function start(i) {
  n = (i + sets.length) % sets.length; own = 0; $(".box").classList.remove("own"); yellow = sets[n].yellow; blue = []; balls = []; $(".dots").replaceChildren(); yellow.forEach(d => balls.push(spot(d, "yd"))); k = 0; $("input").value = 0; pulled = false; pos.fill(yellow.reduce((a, d) => a + d.y, 0) / yellow.length); vel.fill(0);
  line(SAY.first); $(".act").textContent = "Now show it new ones"; $(".act").disabled = false; show("act"); aim();
}
function plan() {      // where the new dots are missed least, and a slider on which every bit of the way moves the rope the same amount
  best = Infinity; road = [0]; let a = fit(yellow, 0);
  for (let j = 0; j <= 100; j++) { const c = fit(yellow, j / 100), m = miss(c, blue); if (m < best - 1e-9) { best = m; bestAt = j / 100; } if (j) road.push(road[j - 1] + .002 + Math.sqrt(c.reduce((s, y, i) => s + (y - a[i]) ** 2, 0) / N)); a = c; }
}
function way(s) { if (!road) return s; const w = s * road[100]; let j = 1; while (j < 100 && road[j] < w) j++; return (j - 1 + (w - road[j - 1]) / (road[j] - road[j - 1])) / 100; }
const same = (a, b) => Math.round(a * 100) <= Math.round(b * 100);      // the same number on the page gets the same answer
function fall(list) {
  blue = list; list.forEach((d, i) => { const b = spot(d, "bd"); b.wait = i * .045; balls.push(b); }); plan();
  show("pull"); root.classList.remove("fresh"); root.classList.add("tug");
  const m = aim(); left = m; line(best > .12 ? SAY.none : m < .005 ? SAY.easy : SAY.missed);
}
function talk() {
  const m = aim(); pulled = true; root.classList.remove("tug");
  const good = same(m, best), better = Math.round(best * 100) < Math.round(left * 100);      // the smallest rounded number, and smaller than all the way left (DERON 38365)
  line(best > .12 ? SAY.none : left < .005 && good ? (k ? SAY.quiet : SAY.easy) : good && k >= 1 ? SAY.simple : good && better ? SAY.good : k > bestAt && !good ? SAY.over : SAY.pull);
}
$("input").addEventListener("input", e => { k = way(e.target.value / 100); talk(); });
$(".act").addEventListener("click", () => {
  if (!own) return fall(sets[n].blue);
  if (own === 1) { own = 2; line(SAY.own2); $(".act").textContent = "Done"; $(".act").disabled = true; }
  else { own = 3; $(".box").classList.remove("own"); const l = blue; balls = balls.filter(b => !b.blue || (b.g.remove(), false)); fall(l); }
});
$(".other").addEventListener("click", () => start(n + 1));
$(".mine").addEventListener("click", () => { own = 1; k = 0; $("input").value = 0; yellow = []; blue = []; balls = []; $(".dots").replaceChildren(); $(".box").classList.add("own"); line(SAY.own1); $(".act").textContent = "Now the new ones"; $(".act").disabled = true; show("act"); aim(); });
$("svg").addEventListener("pointerup", e => {
  if (own !== 1 && own !== 2) return; const r = $("svg"), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(r.getScreenCTM().inverse()), d = { x: Math.min(1, Math.max(0, (q.x - P) / (W - 2 * P))), y: Math.min(1, Math.max(0, (H - P - q.y) / (H - 2 * P))) };
  if (own === 1) { if (yellow.length > 29) return; yellow.push(d); balls.push(spot(d, "yd")); $(".act").disabled = yellow.length < 4; aim(); }
  else { if (blue.length > 29) return; blue.push(d); const b = spot(d, "bd"); b.y = d.y; b.down = true; balls.push(b); $(".act").disabled = false; go(); }
});
$(".room").replaceChildren(...Object.values(SAY).map(x => Object.assign(document.createElement("span"), { textContent: x.map(t => Array.isArray(t) ? t[0] : t).join("") })));
start(1);
