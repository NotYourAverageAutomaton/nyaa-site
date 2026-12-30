/* labs.js: the frame of the Labs page. A toy is one <section class="toy" data-toy="/its/file.js"> with a .stage inside.
   Its file is fetched when one comes near, not before, and gives ONE function, start(stage) or default(stage); it may return { stop() }.
   A toy that begins to make a sound says so: stage.dispatchEvent(new CustomEvent("toy:play", { bubbles: true })); then every other one is stopped.
   A cloth (data-cloth="/its/file.js" data-shape="bars" on the .stage, optional) lies over the toy: cloth(stage, shape) returns { at(0..1), open() }.
   0 covered, 1 off; scrolling is the pull. Once open it stays open.
   A toy that fails leaves its words and its link standing and never takes another one along. */
const still = matchMedia("(prefers-reduced-motion: reduce)"), live = new Map();
async function wake(toy) {
  if (live.has(toy)) return; live.set(toy, null); const stage = toy.querySelector(".stage"), src = still.matches ? "" : stage.dataset.cloth;
  if (src) try {                                                                       // the cloth first: nobody sees the toy flash up before it
    const f = await import(src), cloth = (f.cloth || f.default)(stage, stage.dataset.shape); let far = 0;
    // it comes off while the toy comes up; when name, words and toy fill the window, it is gone. High on the page it begins a third off
    const pull = () => { const y = stage.getBoundingClientRect().top, head = y - toy.getBoundingClientRect().top, k = Math.min(1, Math.max(0, (innerHeight - y) / (innerHeight - head))); if (k > far) cloth.at(far = k); if (far >= 1) removeEventListener("scroll", pull); };
    addEventListener("scroll", pull, { passive: true }); pull();
  } catch (e) { /* no cloth: the thing simply lies there */ }
  try {
    const m = await import(toy.dataset.toy), go = m.default || m.start || Object.values(m).find(f => typeof f === "function"); live.set(toy, go(stage) || {}); toy.dataset.state = "ready";
  } catch (e) { toy.dataset.state = "failed"; }
}
const near = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { near.unobserve(e.target); wake(e.target); } }, { rootMargin: "60% 0px" });
const fit = () => { for (const h of document.querySelectorAll(".toy .head")) h.parentElement.style.setProperty("--head", Math.ceil(h.getBoundingClientRect().height + parseFloat(getComputedStyle(h.parentElement).paddingTop)) + "px"); };          // toy = the window less its name and words
fit(); document.fonts?.ready.then(fit); new ResizeObserver(fit).observe(document.documentElement);
for (const t of document.querySelectorAll(".toy[data-toy]")) near.observe(t);
addEventListener("toy:play", e => { const me = e.target.closest(".toy"); for (const [t, h] of live) if (t !== me) { try { h?.stop?.(); } catch (x) { /* its own trouble */ } } });
