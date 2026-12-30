/* tunes-face.js: what one sees of NizBot Tunes. The sound is made in tunes-engine.js and played in tunes-page.js; both know nothing of this file.
   Read from there: cur (the tune at hand: w sentence, s number, on, at, n), ac (the clock of the sound), tune() (words and notes). */
import { folds } from './folds.js';
import { world } from './worlds.js'; import { stars } from './stars.js';
const read = $('read'), guide = $('guide'), key = $('key'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let cloth = null, seen = '', T = 0, was = -1, sounding = false;
const home = (() => { try { return window.frameElement; } catch (e) { return null; } })();          // the window we sit in on the Labs page; alone: null
if (home) document.documentElement.classList.add('inside');                                          // the page around us already says the name
let idle = '';                                                          // before the first tune: the first six seconds of what stands in the field, silent
try { cloth = folds($('cloth'), []); } catch (e) { cloth = null; }           // no graphics: the words and the sound are there all the same
// a scene that has a place of its own: the cloth becomes it as soon as the tune plays. Too slow for it: fewer points, and then the plain folds again
const SAYS = { sea: ['Each thread of light is one note.', ' The dark wave far out is the drop.'], deep: ['Each thread of light is one note.', ' Something is under the cloth.'], rain: ['Each falling drop is one note.', ''], stars: ['Each sinking star is one note.', ' The sky opens at the drop.'],
  snow: ['Each glowing flake is one note.', ' The street lamps come on at the drop.'], campfire: ['Each firefly is one note.', ' The fire stands up at the drop.'], robots: ['Each robot sings one note.', ' They all wake at the drop.'], party: ['Each ray of light is one note.', ' The lamp comes on at the drop.'] }, LINE = key.textContent;
const OFF = ['rain', 'deep', 'campfire', 'robots', 'party'];      // drawn, but not out yet: take a word away and it is
const APART = ['snow', 'campfire', 'robots', 'party'];      // not with the page: with the first tune
let place = null, sharp = 1, tired = false, settled = false, pace = [], first = 0, lastT = 0;
const NAMED = { sea: /\b(sea|ocean|pirates?)\b/, rain: /\b(rain|rainy|raining|drizzle)\b/, deep: /\bboss\b/, stars: /\b(stars?|outer space|night sky|milky way)\b/, snow: /\b(snow|snowy|snowfall|winter|blizzard)\b/, campfire: /\bcampfires?\b/, robots: /\brobots?\b/, party: /\bparty\b/ }, where = ({ settings: s, sentence }) => { const hits = settings(sentence).R.hits, said = (k, no) => hits.some(h => (h.not || /^no /.test(h.key)) === no && NAMED[k].test(h.key)); return [...s.places, ...['snow', 'campfire', 'deep', 'stars', 'robots', 'party'].filter(k => said(k, false))].find(k => SAYS[k] && !OFF.includes(k) && !said(k, true)) || null; };      // the place the SOUND went to; "no rain" is no rain
function leave() { place?.end(); place = null; key.textContent = LINE; document.querySelector('#place')?.remove(); document.body.classList.remove('placed'); was = -1; }
function settle(x) {
  if (!still && cloth) for (const f of APART) if (!OFF.includes(f)) import(`./${f}.js`).catch(() => {});      // all of them at the first tune, whatever was typed: what somebody writes must not show in what we fetch
  leave(); const k = still || tired || !cloth ? null : where(x); if (!k) return;
  if (!APART.includes(k)) return enter(x, k, k === 'stars' ? stars : (c, n, o) => world(c, k, n, o));
  const id = show.id; import(`./${k}.js`).then(m => { if (id === show.id && !place) enter(x, k, m[k]); }, () => {});      // does not come: the cloth stays
}
function enter(x, k, make) {
  const e = document.createElement('canvas'); e.id = 'place'; $('cloth').after(e); try { place = make(e, x.notes, { drop: x.settings.dropAt || null, scale: sharp }); } catch { e.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext(); tired = true; leave(); return; }      // cannot: given back, and not tried again
  e.addEventListener('webglcontextlost', () => { if (e.isConnected) leave(); }); pace = []; key.textContent = SAYS[k][0] + (x.settings.dropAt ? SAYS[k][1] : '');
}
function keepUp(now) {                                                   // 40 pictures in a row, or three seconds of them; the middle one counts
  const d = now - lastT; lastT = now; if (d < 2000) pace.push(d); if (pace.length < 40 && (pace.length < 6 || pace.reduce((a, b) => a + b) < 3000)) return; const m = pace.sort((a, b) => a - b)[pace.length >> 1]; pace = []; if (m < 30 || (settled && m < 45)) return; if (settled) { settled = false; first = 0; } first ||= m;
  if (sharp > .5 || (sharp > .36 && m < first * .85)) return place.setScale(sharp *= .7);
  if (m > first * .85 && m < 45) { settled = true; return place.setScale(sharp = 1); }          // fewer points changed nothing: a battery saver holds the pace, not we. Sharp again, and stay
  if (m < 45) settled = true; else { tired = true; leave(); }
}
function show(c) {
  const x = tune(c.w, c.s); T = x.seconds; cloth?.set(x.notes); if (show.id !== c.s + ' ' + c.w) { show.id = c.s + ' ' + c.w; settle(x); } read.textContent = ''; let at = 0;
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
  const base = ui.go.closest('main').getBoundingClientRect().bottom; if (cloth && (t !== was || base !== frame.b || innerWidth !== frame.w || innerHeight !== frame.h)) { frame.w = innerWidth; frame.h = innerHeight; frame.b = base; document.body.classList.toggle('tight', key.getBoundingClientRect().top - base < 70); const top = (base + 6) / innerHeight, end = (key.getBoundingClientRect().top - 2) / innerHeight; was = t; let there = false; try { there = !!(place && c?.on && place.ready()); } catch { tired = true; leave(); } if (there) { place.draw(t, top); document.body.classList.add('placed'); keepUp(performance.now()); } else if (!place || c?.on) cloth.draw(t, top, Math.max(end, top + .06)); }          // nothing moves: nothing is drawn
}

frame.q = -1e3; ui.wish.addEventListener('input', () => { frame.q = performance.now(); marks(); });
frame();
