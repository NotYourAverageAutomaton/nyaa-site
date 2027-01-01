// Toy 4: pick word after word out of what the AI would say, then it writes the rest by itself. Tree and odds: DERON, SmolLM2-360M, computed ahead. Words: DERON 38184, 38206, 38222. Movement: LENS
const NOTE = "It picks among the words you see, the likely ones more often.", STUCK = "It got stuck. Small AIs do that.", MOON = "It also says things that aren’t true. The moon isn’t made of cheese.";
const STARTS = ["dog", "robot", "moon", "cat", "breakfast"];      // one file each in /dojo/trees/ (DERON 2361569a), loaded when it is picked
const FIRST = "An AI writes one word at a time. Here are four words it likes here. You pick.", WHY = "It writes one word at a time. Each word changes what can come next.";
const root = document.getElementById("fin"), $ = q => root.querySelector(q), calm = matchMedia("(prefers-reduced-motion: reduce)"), wait = ms => new Promise(f => setTimeout(f, calm.matches ? 0 : ms));
let tree, path = [], busy = true, at = 0;
const pct = x => x < .005 ? "under 1%" : x > .995 ? "over 99%" : Math.round(x * 100) + "%", part = x => x < .005 ? 0 : x > .995 ? 99 : Math.round(x * 100), here = () => path.length ? path.at(-1).c : tree, glue = w => /^[.,!?;:’']/.test(w) ? "" : " ", show = w => w === "." ? "End the sentence" : w;
function words() { const m = $(".mine"); m.replaceChildren(); path.forEach((x, i) => { m.append(glue(x.w)); const b = document.createElement("button"); b.type = "button"; b.textContent = x.w; b.setAttribute("aria-label", `${x.w}, change this word`); b.onclick = () => { if (busy) return; path.length = i; $(".ai").replaceChildren(); if (root.classList.contains("done")) note(""); root.classList.remove("done"); words(); rows(); say("Pick another one. The next words change with it."); $(".row").focus({ preventScroll: true }); }; m.append(b); }); }
const last = c => { c.sort((a, b) => (a.w === ".") - (b.w === ".")); c.forEach(x => x.c && last(x.c)); };      // ending the sentence is no word: it stands below the words, a little apart
const note = t => { $(".note").hidden = !t; $(".note").textContent = t; };
const say = t => { $(".line").textContent = t; };
function rows() {
  const c = here(), box = $(".rows"); box.replaceChildren(); c.forEach((x, i) => { const b = document.createElement("button"); b.type = "button"; b.className = x.w === "." ? "row end" : "row"; b.innerHTML = `<span class="m" style="--d:${Math.max(7, Math.round(50 * Math.sqrt(x.p)))}px"></span><b></b><small></small>`; b.querySelector("b").textContent = show(x.w); b.querySelector("small").textContent = pct(x.p); b.onclick = () => pick(i); box.append(b);
    if (!calm.matches) { b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: i * 70, fill: "backwards" }); b.firstChild.animate([{ transform: "translateX(-70px)" }, { transform: "translateX(5px)", offset: .75 }, { transform: "none" }], { duration: 480, delay: i * 70, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" }); } });
  const o = c.reduce((a, x) => a - part(x.p), 100), none = 1 - c.reduce((a, x) => a + x.p, 0) < .005 || o < 1;      // the rest of 100, so that the numbers add up (DERON 38261, PLUMB 38259)
  $(".rest").replaceChildren(Object.assign(document.createElement("span"), { textContent: "all other words together" }), Object.assign(document.createElement("small"), { textContent: none ? "under 1%" : o + "%" })); $(".act").textContent = "Let the AI pick"; busy = false; root.classList.remove("busy");
}
async function pick(i) {
  if (busy) return; busy = true; root.classList.add("busy"); root.classList.remove("fresh"); const x = here()[i], all = [...root.querySelectorAll(".row")], from = all[i].querySelector("b").getBoundingClientRect(), kb = document.activeElement === all[i] && all[i].matches(":focus-visible"); all[i].classList.add("on");
  path.push(x); words(); const b = $(".mine").lastElementChild, to = b.getBoundingClientRect();
  if (!calm.matches) { all.forEach((r, j) => { if (j !== i) r.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(26px)" }], { duration: 240, fill: "forwards", easing: "ease-in" }); }); all[i].querySelector("b").style.visibility = "hidden"; await b.animate([{ transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.height / to.height})`, transformOrigin: "0 0", color: "#f6b956" }, { transform: "none", transformOrigin: "0 0", color: "#f1ece4" }], { duration: 430, easing: "cubic-bezier(.25,.9,.3,1.06)" }).finished; }
  if (x.c) { rows(); say(path.length === 5 ? "One more word, then the AI finishes it." : WHY); if (kb) $(".row").focus({ preventScroll: true }); return; }
  $(".rows").replaceChildren(); $(".rest").textContent = ""; const t = x.t || ""; root.classList.add("done");
  if (t && t !== "." && t !== "...") { root.classList.remove("done"); say("The AI finishes it:"); await wait(500); for (const w of (/[.!?]$/.test(t) ? t : t + " …").split(" ")) { const e = document.createElement("span"); e.textContent = w; $(".ai").append(glue(w), e); await wait(170); } root.classList.add("done"); } else if (t) $(".ai").textContent = t === "." ? "." : " …";
  say(x.w === "." || t === "." ? "Tap a word to change it." : "The AI finished it. Tap a word to change it."); if (x.loop || STARTS[at] === "moon") note([x.loop && STUCK, STARTS[at] === "moon" && MOON].filter(Boolean).join(" ")); $(".act").textContent = "Same start again"; busy = false; root.classList.remove("busy"); if (kb) $(".act").focus({ preventScroll: true });
}
async function act() {
  if (busy) return; if (root.classList.contains("done")) { path = []; $(".ai").replaceChildren(); root.classList.remove("done"); note(""); words(); rows(); say(FIRST); return; }
  note(NOTE); const c = here(), all = [...root.querySelectorAll(".row")]; let u = Math.random() * c.reduce((a, x) => a + x.p, 0), hit = 0; while (hit < c.length - 1 && (u -= c[hit].p) >= 0) hit++;     // it picks among the words shown, by their odds
  if (!calm.matches && c.length > 1) { busy = true; const N = c.length + hit + 1; for (let s = 0; s < N; s++) { all.forEach((r, j) => r.classList.toggle("on", j === s % c.length)); await wait(60 + 150 * (s / N) ** 2); } busy = false; }
  pick(hit);
}
$(".act").addEventListener("click", act);
async function load(i) { busy = true; at = i % STARTS.length; const d = await (await fetch(`/dojo/trees/${STARTS[at]}.json`)).json(); tree = d.tree; last(tree); path = []; $(".ai").replaceChildren(); root.classList.remove("done"); note(""); $(".start").textContent = d.start; words(); rows(); say(FIRST); }
$(".more").hidden = STARTS.length < 2; $(".more").addEventListener("click", () => { if (!busy) load(at + 1); });
load(0);
