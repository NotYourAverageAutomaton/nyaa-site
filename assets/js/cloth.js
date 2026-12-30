/* cloth.js: a black satin cloth lies over a toy; after a moment it slides off by itself; a tap is quicker, scrolling draws it too. Own pictures, computed by us, shown one after another. No library, asks nobody anything.
   One call: const c = cloth(el, "bars"); c.at(k), k from 0 covered to 1 off, never goes back; c.open() draws it off in one go. When it is off, or cannot be shown, el says "uncovered", once.
   The place is dark from the first moment. The first picture there = the cloth lies there and el says "covered", once; it slides as far as its pictures have come.
   First picture not there after WAIT, or the next ones not after STALL once somebody wants it off, or the device too slow: no cloth on this visit, the toy lies there. A toy once seen is never covered. */
const SETS = { wide: { dir: 'wide/', w: 1600, h: 900 }, tall: { dir: 'tall/', w: 780, h: 1688 } }, N = 24, SLOW = 33, WAIT = 2000, STALL = 1500, DARK = '#060607', REST = 900, SELF = 1 / 2.4;      // lies there so long, then goes in 2.4 seconds
export function cloth(stage, shape = 'bars') {
  const set = innerHeight > innerWidth ? SETS.tall : SETS.wide, box = document.createElement('canvas'), g = box.getContext('2d', { alpha: false }), pics = [];
  const around = stage.parentElement || stage;            // the toy under the cloth
  const inside = () => document.activeElement !== document.body && around.contains(document.activeElement);      // also a window inside the page: it tells us only by the blur of ours
  let want = 0, shown = 0, last = 0, raf = 0, ready = false, gone = false, slow = 0, have = 0, lit = 0, stall = 0, self = false, eye = null;
  if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
  box.width = set.w; box.height = set.h; box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:absolute;z-index:3;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% ' + (set === SETS.tall ? '0' : '50%') + ';opacity:1;transition:opacity .5s;pointer-events:auto;touch-action:pan-y;cursor:pointer';
  function away() { if (gone) return; gone = true; want = 1; cancelAnimationFrame(raf); clearTimeout(first); clearTimeout(stall); clearTimeout(rest); eye?.disconnect(); box.style.pointerEvents = 'none'; box.style.opacity = 0; setTimeout(() => { box.remove(); for (const p of pics) p?.close?.(); pics.length = 0; }, 520); stage.dispatchEvent(new CustomEvent('uncovered', { bubbles: true })); }
  function paint(k) {                                    // two neighbours laid over one another: few pictures, no steps
    const x = Math.min(1, k) * (N - 1), i = Math.floor(x), f = x - i; g.globalAlpha = 1; g.drawImage(pics[i], 0, 0); if (f > .02 && i + 1 < N) { g.globalAlpha = f; g.drawImage(pics[i + 1], 0, 0); }
    const v = Math.min(set.h, set.w * box.clientHeight / (box.clientWidth || 1)) || set.h, y = set === SETS.tall ? 0 : (set.h - v) / 2, e = v * .16; g.globalAlpha = 1;       // no edge: above and below it goes over into the black of the page
    for (const [a, z] of [[y, y + e], [y + v, y + v - e]]) { const q = g.createLinearGradient(0, a, 0, z); q.addColorStop(0, '#060607'); q.addColorStop(1, 'rgba(6,6,7,0)'); g.fillStyle = q; g.fillRect(0, Math.min(a, z), set.w, e); }
    if (lit < 1) { g.globalAlpha = 1 - lit; g.fillStyle = DARK; g.fillRect(0, 0, set.w, set.h); }
  }
  function step(now) {
    raf = 0; if (gone || !ready) return; const d = last ? now - last : 16; last = now;
    slow = d > SLOW ? slow + 1 : 0; if (slow > 5) return away();                       // this device cannot keep up: better no cloth than a jerking one
    lit = Math.min(1, lit + Math.min(d, 50) / 450); const far = Math.min(want, (have - 1) / (N - 1));      // no farther than the pictures that are there
    shown = Math.max(shown, Math.min(far, shown + Math.min(d, 50) / 1000 * (self ? SELF : Math.max(1.1, (far - shown) * 5)))); paint(shown);
    if (shown >= 1) return away(); if (shown < far || lit < 1) raf = requestAnimationFrame(step); else last = 0;
    if (want >= 1 && have < N && !stall) stall = setTimeout(away, STALL);
  }
  const first = setTimeout(away, WAIT);
  let rest = 0; const alone = () => { rest = 0; if (!gone && want < 1) { self = true; want = 1; go(); } };
  const go = () => { if (!raf && ready && !gone) raf = requestAnimationFrame(step); };
  const at = k => { if (k > want) want = Math.min(1, k); go(); if (want >= 1 && !ready) away(); }, open = () => (self = false, matchMedia('(prefers-reduced-motion: reduce)').matches ? away() : at(1));
  box.addEventListener('click', open); around.addEventListener('focusin', open); addEventListener('blur', () => { if (!gone && inside()) open(); });      // keyboard: nothing in use lies under a cloth
  const get = async i => {
    const r = await fetch('/assets/cloth/' + shape + '/' + set.dir + String(i).padStart(2, '0') + '.webp'); if (!r.ok) throw Error('picture ' + i);
    const p = await createImageBitmap(await r.blob()); if (gone) return p.close(); pics[i] = p;
    const was = have; while (pics[have]) have++; if (have > was) { clearTimeout(stall); stall = 0; go(); }
  };
  if (inside()) { away(); return { at, open }; }
  g.fillStyle = DARK; g.fillRect(0, 0, set.w, set.h); stage.append(box);                 // dark at once: nobody sees the toy first and then a cloth over it
  get(0).then(() => { if (gone) return; clearTimeout(first); ready = true; stage.dispatchEvent(new CustomEvent('covered', { bubbles: true })); go(); eye = new IntersectionObserver(l => { clearTimeout(rest); rest = l[0].isIntersecting && !gone ? setTimeout(alone, REST) : 0; }, { threshold: .4 }); eye.observe(box); return Promise.all(Array.from({ length: N - 1 }, (_, i) => get(i + 1))); }).catch(away);
  return { at, open };
}
export default cloth;
