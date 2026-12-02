
/* Mapa topográfico (identidade Atto Tático): curvas de nível desenhadas uma vez em canvas */
function topoMap(w, h, minor, major){
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d");
  let s = 7919; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const N = 64, grid = new Float32Array(N * N); for (let i = 0; i < N * N; i++) grid[i] = rnd();
  const sm = t => t * t * (3 - 2 * t);
  const at = (i, j) => grid[(((j % N) + N) % N) * N + (((i % N) + N) % N)];
  const vn = (u, v) => { const i = Math.floor(u), j = Math.floor(v), fu = sm(u - i), fv = sm(v - j);
    const a = at(i, j) + (at(i + 1, j) - at(i, j)) * fu, b = at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * fu; return a + (b - a) * fv; };
  const field = (x, y) => { let v = 0, amp = 1, fr = 1 / 240, tot = 0;
    for (let o = 0; o < 3; o++){ v += amp * vn(x * fr + o * 7.3, y * fr + o * 3.1); tot += amp; amp *= .5; fr *= 2; } return v / tot; };
  const st = 5, cols = Math.ceil(w / st) + 1, rows = Math.ceil(h / st) + 1, F = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) F[j * cols + i] = field(i * st, j * st);
  const SEG = {1:[[3,2]],2:[[2,1]],3:[[3,1]],4:[[0,1]],5:[[3,0],[2,1]],6:[[0,2]],7:[[3,0]],8:[[3,0]],9:[[0,2]],10:[[3,2],[0,1]],11:[[0,1]],12:[[3,1]],13:[[2,1]],14:[[3,2]]};
  const step = 0.03; g.lineJoin = "round"; g.lineCap = "round";
  for (let k = 1; k * step < 1; k++){
    const lv = k * step, isMajor = k % 5 === 0;
    g.beginPath();
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++){
      const a = F[j * cols + i], b = F[j * cols + i + 1], c = F[(j + 1) * cols + i + 1], d = F[(j + 1) * cols + i];
      const idx = (a > lv) << 3 | (b > lv) << 2 | (c > lv) << 1 | (d > lv);
      if (idx === 0 || idx === 15) continue;
      const x0 = i * st, y0 = j * st;
      const P = e => e === 0 ? [x0 + st * (lv - a) / (b - a), y0] : e === 1 ? [x0 + st, y0 + st * (lv - b) / (c - b)]
                    : e === 2 ? [x0 + st * (lv - d) / (c - d), y0 + st] : [x0, y0 + st * (lv - a) / (d - a)];
      for (const [e1, e2] of SEG[idx]){ const p = P(e1), q = P(e2); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
    }
    g.strokeStyle = isMajor ? major : minor;
    g.lineWidth = isMajor ? 1.3 : 0.9;
    g.stroke();
  }
  return cv.toDataURL("image/png");
}
(function(){
  const go = () => { try {
    const root = document.documentElement.style;
    root.setProperty("--topo", 'url("' + topoMap(1600, 1100, "rgba(140,156,96,.08)", "rgba(200,185,142,.13)") + '")');
  } catch(e){} };
  if (window.requestIdleCallback) window.requestIdleCallback(go); else setTimeout(go, 0);
})();
