/* tunes-face.js: what one sees of NizBot Tunes. The sound is made in tunes-engine.js and played in tunes-page.js; both know nothing of this file.
   Read from there: cur (the tune at hand: w sentence, s number, on, at, n), ac (the clock of the sound), tune() (words and notes). */
import { folds } from './folds.js';
const read = $('read'), guide = $('guide'), key = $('key'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let cloth = null, seen = '', T = 0, was = -1, sounding = false;
const home = (() => { try { return window.frameElement; } catch (e) { return null; } })();          // the window we sit in on the Labs page; alone: null
if (home) document.documentElement.classList.add('inside');                                          // the page around us already says the name
let idle = '';                                                          // before the first tune: the first six seconds of what stands in the field, silent
try { cloth = folds($('cloth'), []); } catch (e) { cloth = null; }           // no graphics: the words and the sound are there all the same
function show(c) {
  const x = tune(c.w, c.s); T = x.seconds; cloth?.set(x.notes); read.textContent = ''; let at = 0;
  for (const w of x.words) { read.append(x.sentence.slice(at, w.from)); const on = Object.keys(w.sets).length || w.helps, e = document.createElement(on ? 'b' : 'span'); e.textContent = x.sentence.slice(w.from, w.to); read.append(e); at = w.to; }
  read.append(x.sentence.slice(at));
}
const edit = on => { ui.wish.hidden = !on; read.hidden = on; ui.said.hidden = on; document.body.classList.toggle('told', !on && cur && !/^I didn/.test(ui.said.textContent)); marks(); };
// words to tap: each is one item of a list behind the sentence, one of a kind; while a tune plays, the new one starts by itself
const items = () => ui.wish.value.split(',').map(x => x.trim()).filter(Boolean); let due = 0, hold = false;      // hold: somebody is choosing words, the field stays open while the tune plays on
function marks() { const has = items(); for (const b of guide.querySelectorAll('[aria-pressed]')) b.setAttribute('aria-pressed', has.includes(b.textContent)); }
guide.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; hold = true; if (b.id === 'again') return edit(true); const w = b.textContent, kind = [...b.parentNode.children].map(x => x.textContent), had = items(), list = had.filter(x => had.includes(w) ? x !== w : !kind.includes(x)); if (!had.includes(w)) list.push(w);
  const text = list.join(', '); if (text.length > ui.wish.maxLength) return; edit(true); ui.wish.value = text; ui.wish.dispatchEvent(new Event('input')); clearTimeout(due); due = playing() ? setTimeout(() => { due = 0; hold = false; play(); }, 600) : 0;
};
ui.go.addEventListener('click', () => { clearTimeout(due); due = 0; hold = false; }, true);
read.onclick = () => { edit(true); ui.wish.focus(); };
function frame() {
  requestAnimationFrame(frame); if (document.hidden) return; const c = cur, on = !!(c && c.on), id = c ? c.s + ' ' + c.w : '';
  if (!c && cloth && typed() !== idle && performance.now() - frame.q > 300) { idle = typed(); cloth.set(tune(idle, 1).notes); was = -1; }
  if (c && id !== seen) { seen = id; was = -1; hold = false; edit(false); show(c); } else if (c && c.on && !due && !hold && read.hidden && ui.wish !== document.activeElement) { edit(false); show(c); }
  if (on !== sounding) { sounding = on; document.body.classList.toggle('sounds', on); if (on && home) home.dispatchEvent(new CustomEvent('toy:play', { bubbles: true })); }          // so the others fall silent; halt() silences us
  let t = !c ? 6 : c.on ? c.at == null ? 0 : Math.max(0, ac.currentTime - c.at / SR - (ac.outputLatency || 0)) : was < 0 ? 0 : was; if (still) t = Math.floor(t);
  const base = ui.go.closest('main').getBoundingClientRect().bottom; if (cloth && (t !== was || base !== frame.b || innerWidth !== frame.w || innerHeight !== frame.h)) { frame.w = innerWidth; frame.h = innerHeight; frame.b = base; document.body.classList.toggle('tight', key.getBoundingClientRect().top - base < 70); const top = (base + 6) / innerHeight, end = (key.getBoundingClientRect().top - 2) / innerHeight; cloth.draw(was = t, top, Math.max(end, top + .06)); }          // nothing moves: nothing is drawn
}

frame.q = -1e3; ui.wish.addEventListener('input', () => { frame.q = performance.now(); marks(); });
frame();
