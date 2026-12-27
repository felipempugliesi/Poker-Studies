/* Poker Academy — equity: tabela pré-flop exata, enumeração exata e Monte Carlo. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {}, C = PA.cards;
  let EQ = null, W = null, SC = null;
  function dec64(s) { if (typeof atob === 'function') { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; } return new Uint8Array(Buffer.from(s, 'base64')); }
  function init() {
    if (EQ) return;
    const u = dec64(PA.EQ169_B64); EQ = new Float64Array(169 * 169); let k = 0;
    for (let i = 0; i < 169; i++) { EQ[i * 170] = 0.5; for (let j = i + 1; j < 169; j++) { const v = (u[k] | u[k + 1] << 8) / 65535; k += 2; EQ[i * 169 + j] = v; EQ[j * 169 + i] = 1 - v; } }
    /* W[i][j] = nº de pares de combos (i,j) sem carta em comum — efeito de remoção exato */
    W = new Float64Array(169 * 169);
    const A = C.allCombos, cl = A.map(x => C.classOf(x[0], x[1]));
    for (let x = 0; x < 1326; x++) { const a = A[x][0], b = A[x][1], ci = cl[x] * 169; for (let y = 0; y < 1326; y++) { const c = A[y][0], d = A[y][1]; if (a !== c && a !== d && b !== c && b !== d) W[ci + cl[y]]++; } }
    /* Sklansky–Chubukov: maior stack (em BB) em que o SB pode ir all-in com a mão ABERTA contra BB perfeito */
    SC = new Float64Array(169);
    const ev = (i, S) => { let n = 0, e = 0; for (let j = 0; j < 169; j++) { const w = W[i * 169 + j]; n += w; const q = EQ[i * 169 + j]; e += (1 - q) * 2 * S - S > -1 ? w * (q * 2 * S - S) : w; } return e / n + 0.5; };
    for (let i = 0; i < 169; i++) { let lo = 1, hi = 4096; if (ev(i, hi) > 0) { SC[i] = Infinity; continue; } for (let t = 0; t < 40; t++) { const m = (lo + hi) / 2; ev(i, m) > 0 ? lo = m : hi = m; } SC[i] = lo; }
    const vsR = i => vsRange(i, new Float64Array(169).fill(1));
    const rnd = Array.from({ length: 169 }, (_, i) => vsR(i));
    C.setOrder(Array.from({ length: 169 }, (_, i) => i).sort((a, b) => (SC[b] === SC[a] ? rnd[b] - rnd[a] : SC[b] - SC[a])));
  }
  const eq = (i, j) => { init(); return EQ[i * 169 + j]; };
  function vsRange(i, r) { init(); let n = 0, e = 0; for (let j = 0; j < 169; j++) if (r[j]) { const w = r[j] * W[i * 169 + j]; n += w; e += w * EQ[i * 169 + j]; } return n ? e / n : NaN; }
  function rangeVsRange(a, b) { init(); let n = 0, e = 0; for (let i = 0; i < 169; i++) if (a[i]) for (let j = 0; j < 169; j++) if (b[j]) { const w = a[i] * b[j] * W[i * 169 + j]; n += w; e += w * EQ[i * 169 + j]; } return n ? e / n : NaN; }
  PA.preflop = { init, eq, vsRange, rangeVsRange, get W() { init(); return W; }, get EQ() { init(); return EQ; }, get SC() { init(); return SC; } };

  /* Equity pós-flop. A,B: listas [c1,c2,peso]; board: 0..5 cartas; dead: cartas mortas.
     Exata quando o trabalho cabe em maxWork avaliações; senão Monte Carlo (com erro-padrão). */
  function mask(cs, m) { for (const c of cs) m[c & 3] |= 1 << (c >> 2); return m; }
  function calc(A, B, board, opt) {
    opt = opt || {}; const dead = new Set([...(board), ...(opt.dead || [])]);
    A = A.filter(h => !dead.has(h[0]) && !dead.has(h[1])); B = B.filter(h => !dead.has(h[0]) && !dead.has(h[1]));
    if (!A.length || !B.length) return null;
    const need = 5 - board.length, free = 52 - dead.size, runs = PA.math.choose(free - 4, need);
    const bm = mask(board, [0, 0, 0, 0]);
    let win = 0, tie = 0, tot = 0, sq = 0;
    if (A.length * B.length * runs * 2 <= (opt.maxWork || 6e6)) {
      /* enumeração: para cada runout, avalia todas as mãos dos dois lados */
      const dk = []; for (let c = 0; c < 52; c++) if (!dead.has(c)) dk.push(c);
      const va = new Int32Array(A.length), vb = new Int32Array(B.length);
      const run = (extra, m) => {
        for (let i = 0; i < A.length; i++) { const h = A[i]; if (extra.includes(h[0]) || extra.includes(h[1])) { va[i] = -1; continue; } va[i] = ev2(h, m); }
        for (let i = 0; i < B.length; i++) { const h = B[i]; if (extra.includes(h[0]) || extra.includes(h[1])) { vb[i] = -1; continue; } vb[i] = ev2(h, m); }
        for (let i = 0; i < A.length; i++) if (va[i] >= 0) { const a = A[i]; for (let j = 0; j < B.length; j++) if (vb[j] >= 0) { const b = B[j]; if (a[0] === b[0] || a[0] === b[1] || a[1] === b[0] || a[1] === b[1]) continue; const w = a[2] * b[2]; tot += w; if (va[i] > vb[j]) win += w; else if (va[i] === vb[j]) tie += w; } }
      };
      const rec = (start, left, extra, m) => { if (!left) return run(extra, m); for (let k = start; k <= dk.length - left; k++) { const c = dk[k], n = m.slice(); n[c & 3] |= 1 << (c >> 2); rec(k + 1, left - 1, extra.concat(c), n); } };
      rec(0, need, [], bm);
      if (!tot) return null;
      return { eq: (win + tie / 2) / tot, win: win / tot, tie: tie / tot, exact: true, n: tot, se: 0 };
    }
    const rnd = opt.rnd || Math.random, iters = opt.iters || 60000;
    const cum = L => { let s = 0; const o = new Float64Array(L.length); L.forEach((h, i) => o[i] = s += h[2]); return o; };
    const ca = cum(A), cb = cum(B), pick = (L, c) => { const x = rnd() * c[c.length - 1]; let lo = 0, hi = c.length - 1; while (lo < hi) { const m = lo + hi >> 1; c[m] > x ? hi = m : lo = m + 1; } return L[lo]; };
    const used = new Uint8Array(52); dead.forEach(c => used[c] = 1);
    for (let t = 0; t < iters; t++) {
      const a = pick(A, ca), b = pick(B, cb);
      if (a[0] === b[0] || a[0] === b[1] || a[1] === b[0] || a[1] === b[1]) continue;
      used[a[0]] = used[a[1]] = used[b[0]] = used[b[1]] = 1;
      let m0 = bm[0], m1 = bm[1], m2 = bm[2], m3 = bm[3]; const dr = [];
      while (dr.length < need) { const c = rnd() * 52 | 0; if (used[c]) continue; used[c] = 1; dr.push(c); const bit = 1 << (c >> 2); switch (c & 3) { case 0: m0 |= bit; break; case 1: m1 |= bit; break; case 2: m2 |= bit; break; default: m3 |= bit; } }
      const m = [m0, m1, m2, m3], x = ev2(a, m), y = ev2(b, m), s = x > y ? 1 : x === y ? 0.5 : 0;
      tot++; if (s === 1) win++; else if (s) tie++; sq += s * s;
      used[a[0]] = used[a[1]] = used[b[0]] = used[b[1]] = 0; for (const c of dr) used[c] = 0;
    }
    if (!tot) return null;
    const e = (win + tie / 2) / tot;
    return { eq: e, win: win / tot, tie: tie / tot, exact: false, n: tot, se: Math.sqrt(Math.max(0, sq / tot - e * e) / tot) };
  }
  const T = new Int32Array(4);
  function ev2(h, m) { T[0] = m[0]; T[1] = m[1]; T[2] = m[2]; T[3] = m[3]; T[h[0] & 3] |= 1 << (h[0] >> 2); T[h[1] & 3] |= 1 << (h[1] >> 2); return C.evalMask(T[0], T[1], T[2], T[3]); }

  /* Vários jogadores com mãos conhecidas (exato se pós-flop; MC pré-flop) */
  function multi(hands, board, opt) {
    opt = opt || {}; const n = hands.length, dead = [...board, ...hands.flat()], dk = C.deck(dead), need = 5 - board.length;
    const share = new Float64Array(n); let tot = 0; const runs = PA.math.choose(dk.length, need);
    const v = new Int32Array(n);
    const one = m => { let best = -1, cnt = 0; for (let i = 0; i < n; i++) { v[i] = ev2(hands[i], m); if (v[i] > best) { best = v[i]; cnt = 1; } else if (v[i] === best) cnt++; } for (let i = 0; i < n; i++) if (v[i] === best) share[i] += 1 / cnt; tot++; };
    const bm = mask(board, [0, 0, 0, 0]);
    if (runs * n < (opt.maxWork || 4e6)) { const rec = (s, l, m) => { if (!l) return one(m); for (let k = s; k <= dk.length - l; k++) { const c = dk[k], q = m.slice(); q[c & 3] |= 1 << (c >> 2); rec(k + 1, l - 1, q); } }; rec(0, need, bm); return { eq: [...share].map(x => x / tot), exact: true, n: tot }; }
    const rnd = opt.rnd || Math.random, it = opt.iters || 60000;
    for (let t = 0; t < it; t++) { const m = bm.slice(); for (let i = 0; i < need; i++) { const j = i + (rnd() * (dk.length - i) | 0), c = dk[j]; dk[j] = dk[i]; dk[i] = c; m[c & 3] |= 1 << (c >> 2); } one(m); }
    return { eq: [...share].map(x => x / tot), exact: false, n: tot };
  }
  PA.equity = { calc, multi, rangeCalc: (ra, rb, board, opt) => calc(C.expand(ra, board), C.expand(rb, board), board, opt) };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
