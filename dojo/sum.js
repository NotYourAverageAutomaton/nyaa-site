// The bridge: DERON's dots.js (647a125b, unchanged) and his three sets, for the rope. LENS
import "./dots.js";
export const N = 121, sets = (await (await fetch("/dojo/sets.json")).json()).map(s => Object.fromEntries(["yellow", "blue"].map(c => [c, s[c].map(([x, y]) => ({ x, y }))])));
const pair = d => d.map(p => [p.x, p.y]);
export const fit = (d, k) => { const f = window.dots.fit(pair(d), k); return Float64Array.from({ length: N }, (_, i) => f(i / (N - 1))); };
export const at = (c, x) => { const u = Math.min(N - 1.0001, Math.max(0, x * (N - 1))), i = Math.floor(u); return c[i] + (c[i + 1] - c[i]) * (u - i); };
export const miss = (c, d) => d.length ? window.dots.miss(x => at(c, x), pair(d)) : 0;
