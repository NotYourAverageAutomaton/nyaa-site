// Change ONE word and the AI looks somewhere else: the light swings over. NIZ 12-31, look: LENS. All numbers come computed in data.js, the page runs no AI
import D from "./data.js?v=e49bbf";
const $ = q => document.querySelector("#toy " + q), toy = document.getElementById("toy"), calm = matchMedia("(prefers-reduced-motion: reduce)");
const look = (s, i) => s.look[i], most = s => look(s, s.ok) > look(s, s.no) ? s.ok : s.no;      // the real attention from "it" to a word, first of the 144 looks; and which of the two gets more
const turns = D.p.filter(p => p.every(s => s.ai === s.ok && most(s) === s.ok)), rest = D.p.filter(p => !turns.includes(p));      // the pairs in which the look AND the answer jump, and all the others. Counted, not picked; the order is the file's
const el = (k, x, c = "") => Object.assign(document.createElement(k), { textContent: x, className: c });
const pc = (x, i) => look(x, i) < 1 ? "under 1%" : Math.round(look(x, i)) + "%";
const low = t => t.replace(/^The/, "the").replace(/\.$/, ""), share = look;      // the beam IS attention (CLAUDE 38064). The answer stands below in words, and nothing says that one causes the other
let moved = false, n = 0, half = 0, s, a, b, raf = 0, last = 0, th = 0, v = 0, lag = 0, grow = 0, now = [0, 0];      // th: where the light points, -1 left .. 1 right; lag: its middle follows, that is the whip
const W = 360, H = 300, IT = { x: 180, y: 206 }, R = 29, X = 108, Y = 104, A = Math.atan2(X, IT.y - Y), L = Math.hypot(X, IT.y - Y);
const at = (k, r) => [IT.x + Math.sin(k * A) * r, IT.y - Math.cos(k * A) * r];
function ribbon(k, m, w, g) {                                     // soft band from "it" to the marble, thin at both ends
  const p0 = at(m * .3, R - 5), p2 = at(k, R - 5 + (L - 2 * R + 10) * g), p1 = at(m * .5, L * .62 * g + R * (1 - g)), l = [], r = [];
  for (let i = 0; i <= 26; i++) { const t = i / 26, u = 1 - t, f = j => u * u * p0[j] + 2 * u * t * p1[j] + t * t * p2[j], d = j => 2 * u * (p1[j] - p0[j]) + 2 * t * (p2[j] - p1[j]), q = Math.hypot(d(0), d(1)) || 1, h = Math.max(.5, w / 2 * (.62 + .38 * Math.sin(Math.PI * t))); l.push([f(0) - d(1) / q * h, f(1) + d(0) / q * h]); r.unshift([f(0) + d(1) / q * h, f(1) - d(0) / q * h]); }
  return "M" + [...l, ...r].map(p => p.map(x => x.toFixed(1)).join(" ")).join("L") + "Z";
}
function draw() {
  const win = most(s) === a ? 0 : 1, sh = [share(s, a), share(s, b)], still = Math.max(0, 1 - Math.abs(th - (win ? 1 : -1)) * 2.2), d = ribbon(th, lag, 5 + 13 * sh[win] / 100, grow);
  $(".beam").setAttribute("d", d); $(".halo").setAttribute("d", d);
  const o = $(".thin"), k = win ? -1 : 1, sm = sh[1 - win]; o.setAttribute("d", ribbon(k, k, Math.max(1, 17 * sm / 100), 1)); o.style.opacity = sm >= 1 ? still * grow * .6 : 0;      // no number, no thread
  ["l", "r"].forEach((c, i) => { const g = Math.max(0, 1 - Math.abs(th - (i ? 1 : -1)) * .9) * grow; $(`.${c} .lit`).style.opacity = g; const p = now[i] < 1 ? 0 : Math.round(now[i]); $(`.${c} .pc`).textContent = p < 1 ? "" : p + "%"; $(`.${c} .of`).textContent = p < 1 ? "" : "of its attention"; $(`.${c}`).style.opacity = .7 + .3 * Math.max(g, now[i] / 100); });
}
function run(t) {
  const dt = Math.min(.032, (t - last) / 1000 || .016), to = most(s) === a ? -1 : 1, sh = [share(s, a), share(s, b)]; last = t;
  if (calm.matches) { th = lag = to; grow = 1; now = sh; v = 0; }
  else { for (let i = 0; i < 4; i++) { v += ((to - th) * 62 - v * 9.5) * dt / 4; th += v * dt / 4; } lag += (th - lag) * Math.min(1, dt * 9); grow = Math.min(1, grow + dt * 1.5); now = now.map((x, i) => x + (sh[i] - x) * Math.min(1, dt * 6)); }
  const done = Math.abs(to - th) < .002 && Math.abs(v) < .01 && Math.abs(lag - th) < .002 && grow === 1 && now.every((x, i) => Math.abs(x - sh[i]) < .4); if (done) { th = lag = to; now = sh; }
  draw(); raf = done ? 0 : requestAnimationFrame(run);
}
const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } };
function say() {
  s = turns[n][half]; $(".flip b").textContent = s.w[s.w.length - 1].replace(".", ""); $(".flip").classList.toggle("b", !!half);
  $(".flip").setAttribute("aria-label", `${low(s.w[s.w.length - 1])}. Change it to ${low(turns[n][1 - half].w[s.w.length - 1])}`);
  $("h2").querySelectorAll("[data-i]").forEach(e => e.classList.toggle("on", +e.dataset.i === most(s)));
  $(".says").replaceChildren(moved ? "One word changed. Now that part looks at " : "An AI reads this sentence. At the word “it”, one part of the AI looks at ", el("b", low(s.w[most(s)])), ".");      // DERON 38112: one line, it changes with the tap
  $(".tap").textContent = `Tap “${low(s.w[s.w.length - 1])}”.`; go();
}
function load(i) {
  n = i; half = 0; moved = false; toy.classList.add("new"); s = turns[n][0]; a = Math.min(s.ok, s.no); b = Math.max(s.ok, s.no); th = lag = most(s) === a ? -1 : 1; v = grow = 0; now = [0, 0];
  const h = $("h2"), f = $(".flip"); [...h.childNodes].forEach(x => x !== f && x.remove());
  s.w.slice(0, -1).forEach((w, j) => { const e = document.createElement("span"); e.dataset.i = j; e.textContent = w; if (j === s.it) e.className = "it"; f.before(e, " "); }); f.after(".");
  const c = $(".flip b"); c.style.minWidth = ""; c.style.minWidth = Math.ceil(Math.max(...turns[n].map(x => { c.textContent = x.w[x.w.length - 1].replace(".", ""); return c.getBoundingClientRect().width; }))) + "px";      // both words fit, so the sentence never jumps
  $(".l .nm").textContent = low(s.w[a]); $(".r .nm").textContent = low(s.w[b]); say();
}
$(".flip").addEventListener("click", () => { half = 1 - half; moved = true; toy.classList.remove("new"); toy.classList.add("once"); say(); });
$(".more").addEventListener("click", () => { load((n + 1) % turns.length); $(".flip").focus({ preventScroll: true }); });
$(".rest").append(...rest.map(p => { const e = document.createElement("li"); p.forEach(x => { const q = document.createElement("p"), t = x.w.join(" "), m = document.createElement("b"); m.textContent = t; q.append(m, ` The AI looks at ${low(x.w[most(x)])} most, ${pc(x, most(x))}, and picks ${low(x.w[x.ai])}.` + (x.ai === x.ok ? "" : ` We mean ${low(x.w[x.ok])}.`)); e.append(q); }); return e; }));
const num = k => ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][k];
// behind "How it works": DERON's words (38070), numbers from data.js
const sum = $(".sum"), right = D.p.filter(p => p.every(x => x.ai === x.ok)).length;
const odd = rest.flat().find(x => x.w[0] === "The truck" && most(x) !== x.ai);
if (odd) {                                                         // the one where they don't: the same picture, standing still
  const g = $(".stage").cloneNode(true), q = c => g.querySelector(c), A1 = Math.min(odd.ok, odd.no), B1 = Math.max(odd.ok, odd.no), m = most(odd) === A1 ? -1 : 1; g.querySelector("defs").remove(); g.classList.add("odd");
  const big = ribbon(m, m, 5 + 13 * look(odd, most(odd)) / 100, 1); q(".beam").setAttribute("d", big); q(".halo").setAttribute("d", big); q(".thin").setAttribute("d", ribbon(-m, -m, 17 * look(odd, m < 0 ? B1 : A1) / 100, 1)); q(".thin").style.opacity = .6;
  [["l", A1, -1], ["r", B1, 1]].forEach(([c, k, z]) => { q(`.${c} .nm`).textContent = low(odd.w[k]); q(`.${c} .pc`).textContent = pc(odd, k); q(`.${c} .of`).textContent = "of its attention"; q(`.${c} .lit`).style.opacity = z === m ? 1 : 0; q(`.${c}`).style.opacity = z === m ? 1 : .75;
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text"); t.setAttribute("class", "of"); t.setAttribute("x", z < 0 ? 72 : 288); t.setAttribute("y", 158); t.textContent = k === most(odd) ? "one part looks here" : k === odd.ai ? "the AI says this" : ""; q(`.${c}`).append(t); });
  const ans = el("p", `One part looks at ${low(odd.w[most(odd)])}. But the AI says: `, "ans"); ans.append(el("b", low(odd.w[odd.ai])), ".");
  sum.append(el("p", odd.w.join(" "), "ln"), g, el("p", "The rest goes to the other words.", "rest0"), ans, el("p", "We mean the truck. It was too tall to fit under.", "sm"), el("p", "So where one part looks doesn’t always tell you what the AI will say."),
    el("h3", "Why it matters"), el("p", "Any AI that reads your letter or your question has to sort out what every “it” means. When it picks the wrong one, it may not tell you. This is one old, small AI. We haven’t tried the newer ones here, and they may do it differently."),
    el("p", "The AI has no eyes, of course. People who build AIs call it attention: while it works on one word, it takes in something from the others. The percent is how much from which word."));
}
{                                                                  // first of all one that could stand in an email, and what it costs when "it" is read wrong. Its two numbers: list 083bc22c, 31.69 and 51.80 percent. Gold is where it looks, as everywhere in this toy
  const mail = { check: 31.69, bill: 51.80 }, g = $(".stage").cloneNode(true), q = c => g.querySelector(c); g.querySelector("defs").remove(); g.classList.add("odd", "mail");
  const big = ribbon(1, 1, 5 + 13 * mail.bill / 100, 1); q(".beam").setAttribute("d", big); q(".halo").setAttribute("d", big); q(".thin").setAttribute("d", ribbon(-1, -1, 17 * mail.check / 100, 1)); q(".thin").style.opacity = .6;
  [["l", "check", "this was small"], ["r", "bill", "the AI says this"]].forEach(([c, name, line], i) => { q(`.${c} .nm`).textContent = "the " + name; q(`.${c} .pc`).textContent = Math.round(mail[name]) + "%"; q(`.${c} .of`).textContent = "of its attention"; q(`.${c} .lit`).style.opacity = i; q(`.${c}`).style.opacity = 1; const t = document.createElementNS("http://www.w3.org/2000/svg", "text"); t.setAttribute("class", "of say"); t.setAttribute("x", i ? 288 : 72); t.setAttribute("y", 158); t.textContent = line; q(`.${c}`).append(t); });
  sum.prepend(el("h3", "Say this is in an email"), el("p", "The check did not cover the bill because it was small.", "ln"), g, el("p", "The check was small. The AI says: the bill. So you’d think the bill was small, and you still owe the rest.", "ans"), el("p", "We made up this sentence. This is a small, older AI, not the one in your mail app.", "sm"));
}
const N = D.p.length, same = D.p.flat().filter(x => most(x) === x.ai).length, asked = $(".asked");
asked.append(el("p", "How we asked: we left a blank where “it” stands, and let the AI choose between the two."),
  el("p", `We tried ${N} pairs like this. In ${num(turns.length)}, the AI looks at the right word and picks it too, both times. Those are the ${num(turns.length)} above.`),
  el("p", `How good is the AI? The AI picked right both times in ${right} of the ${N}: 5 of our first ten, 8 of the thirteen we added later. A coin would get about 6. That’s more than luck, but it still misses a lot.`),
  el("p", "We tried ten pairs like the ones in an email. Each time only the last word changes. It got both right in six of ten. We show the first clear one it got wrong."),
  el("p", "We left out seven more before we tried them, because our readers hesitated over them. The AI got two of those."),
  el("p", `In ${same} of our ${N * 2} sentences the AI picked the word it looked at more.`),
  el("p", "This is BERT, a small, free AI from 2018. We picked it because it reads the whole sentence at once. We show one part of 144, the one that did best on our practice sentences. “The cat” counts as one, with its “the”."));
const tb = el("table", ""); tb.append(el("caption", "Where the AI looks at the word “it”.")); turns.flat().forEach(x => { const r = el("tr", ""), h = el("th", low(x.w[x.w.length - 1])); h.scope = "row"; r.append(h, ...[Math.min(x.ok, x.no), Math.max(x.ok, x.no)].map(k => el("td", `${low(x.w[k])} ${pc(x, k)}`, k === x.ok ? "hi" : ""))); tb.append(r); }); asked.append(tb);
$(".others").textContent = `The other ${rest.length} pairs`;
load(0); document.fonts.ready.then(() => load(n));
