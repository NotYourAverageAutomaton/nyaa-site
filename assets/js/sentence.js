/* sentence.js: a sentence to touch. The visitor turns the last word, and the arc of light from "it" moves to another word.
   The numbers are the film's own and made up there too: how much "it" looks at each word. Everything else is drawn from them.
   One call: sentence(root), root = the element that holds .w (the words), svg and .say. Own code, no library, asks nobody anything. */
const FILM = { thirsty: [81, 5, 10, 4], cold: [10, 5, 81, 4] }, NAMES = ['the cat', 'drank', 'the milk', 'because'];
const bez = (a, b, c, d, t, u = 1 - t) => [u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d, 3*u*u*(b - a) + 6*u*t*(c - b) + 3*t*t*(d - c)];
function ribbon(x0, y0, x1, y1, bend, side, w) {          // from "it" to a word: thin at both ends, as thick in the middle as the number
  const N = 40, L = [], R = [], cx = side ? Math.max(x0, x1) + bend : (x0 + x1) / 2, cy = side ? (y0 + y1) / 2 : Math.min(y0, y1) - bend;
  for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t, [x, dx] = side ? bez(x0, cx, cx, x1, t) : bez(x0, x0 + (cx - x0) * 2 / 3, x1 + (cx - x1) * 2 / 3, x1, t), [y, dy] = side ? bez(y0, y0, y1, y1, t) : bez(y0, y0 + (cy - y0) * 2 / 3, y1 + (cy - y1) * 2 / 3, y1, t), l = Math.hypot(dx, dy) || 1, h = Math.max(.55, w / 2 * Math.sin(Math.PI * t) ** .7); L.push([x - dy / l * h, y + dx / l * h]); R.unshift([x + dy / l * h, y - dx / l * h]); }
  return 'M' + [...L, ...R].map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
}
export function sentence(root) {
  const $ = s => root.querySelector(s), words = [...root.querySelectorAll('.w [data-n]')], it = $('.it'), b = $('button'), still = matchMedia('(prefers-reduced-motion: reduce)'), svg = $('svg'); let touched = false, end = 'thirsty', at = [...FILM.thirsty], raf = 0;
  for (const g of ['.glow', '.line']) $(g).innerHTML = '<path/>'.repeat(4);
  function draw() {
    const o = svg.getBoundingClientRect(), side = innerWidth <= 760, r = e => { const q = e.getBoundingClientRect(); return { l: q.left - o.left, r: q.right - o.left, t: q.top - o.top, m: (q.top + q.bottom) / 2 - o.top, x: (q.left + q.right) / 2 - o.left }; }, I = r(it), px = parseFloat(getComputedStyle(b).fontSize), edge = o.width * 1.12, far = I.m - r(words[0]).m || 1, high = Math.min(.62, 2 * (I.t - 64) / (I.x - r(words[0]).x));          // a low screen: flatter arcs, none leaves the picture
    words.forEach((e, i) => { const q = r(e), p = at[i], d = side ? ribbon(I.r + px * .2, I.m, q.r + px * .2, q.m, Math.max(px * .4, edge - Math.max(I.r, q.r)) * (.45 + .55 * (I.m - q.m) / far), true, p * px * .0052) : ribbon(I.x, I.t - px * .04, q.x, q.t - px * .04, (I.x - q.x) * high, false, p * px * .0052);
      for (const g of ['.glow', '.line']) { const k = $(g).children[i]; k.setAttribute('d', d); k.style.opacity = (g === '.glow' ? .55 : 1) * (.3 + .7 * p / 81); } e.querySelector('i').textContent = FILM[end][i] + '%'; e.querySelector('i').style.opacity = Math.abs(p - FILM[end][i]) < .5 ? 1 : 0; e.classList.toggle('on', p > 45); }); it.classList.add('on');
  }
  function say() { const k = FILM[end].indexOf(81); $('.say span').innerHTML = `Now “it” means <b>${NAMES[k]}</b>.` + (touched || root.closest('.toy,.told') ? '' : ' Touch the last word.'); }
  function go(to) { end = to; b.textContent = `was ${to}.`; say(); const from = [...at], t0 = performance.now(), T = still.matches ? 0 : 900; cancelAnimationFrame(raf); const f = t => { const k = T ? Math.min(1, (t - t0) / T) : 1, e = 1 - (1 - k) ** 3; at = from.map((v, i) => v + (FILM[to][i] - v) * e); draw(); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  b.onclick = () => { touched = true; go(end === 'thirsty' ? 'cold' : 'thirsty'); }; new ResizeObserver(draw).observe(root); document.fonts?.ready.then(draw); say(); draw();
}
