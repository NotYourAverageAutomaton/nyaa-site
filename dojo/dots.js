/* BY HEART, OR UNDERSTOOD? The sum behind the toy (t_23f12d31, Deron). No outside code, nothing leaves the page.
   fit(yellow, k): a smooth curve through or past the yellow dots. k from 0 (follow every dot) to 1 (keep it simple).
   Method: a straight line plus one small bump per yellow dot (kernel ridge regression), and a penalty on big bumps.
   miss(curve, dots): how far off on average, in the same unit as the picture's height (0 to 1). */
(function (root) {
  const WIDTH = 0.09, bump = (a, b) => Math.exp(-((a - b) ** 2) / (2 * WIDTH * WIDTH));
  function solve(A, b) {                                   // Gauss with the largest pivot
    const n = b.length, M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-14) throw new Error("cannot fit"); [M[c], M[p]] = [M[p], M[c]];
      for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    const x = Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
    return x;
  }
  function line(d) {                                       // the straight line that fits best; the bumps only carry what it misses
    const n = d.length, mx = d.reduce((s, p) => s + p[0], 0) / n, my = d.reduce((s, p) => s + p[1], 0) / n;
    const v = d.reduce((s, p) => s + (p[0] - mx) ** 2, 0), m = v ? d.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / v : 0; return x => my + m * (x - mx);
  }
  function fit(d, k) {
    if (d.length < 2) throw new Error("two dots at least");
    const l = line(d), pen = 10 ** (-4 + 5.5 * k), w = solve(d.map((p, i) => d.map((q, j) => bump(p[0], q[0]) + (i === j ? pen : 0))), d.map(p => p[1] - l(p[0])));
    return x => l(x) + d.reduce((s, p, i) => s + w[i] * bump(x, p[0]), 0);
  }
  const miss = (f, d) => d.reduce((s, p) => s + Math.abs(f(p[0]) - p[1]), 0) / d.length;
  root.dots = { fit, miss };
})(typeof module === "object" ? module.exports : window);
