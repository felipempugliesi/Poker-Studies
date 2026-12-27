/* Poker Academy — ICM (Malmuth–Harville), bubble factor, risk premium. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {};
  /* Exato por programação dinâmica sobre subconjuntos: f[S] = P(o conjunto S ocupa os |S| primeiros lugares).
     Complexidade O(2^n · n): exato e instantâneo até ~16 jogadores. */
  function equity(stacks, payouts, wantDist) {
    const idx = []; stacks.forEach((s, i) => { if (s > 0) idx.push(i); });
    const n = idx.length, st = idx.map(i => stacks[i]), T = st.reduce((a, b) => a + b, 0), pay = payouts.slice(0, n);
    const eq = new Array(stacks.length).fill(0), dist = wantDist ? stacks.map(() => new Array(stacks.length).fill(0)) : null;
    if (!n) return wantDist ? { eq, dist } : eq;
    if (n > 18) throw new Error('ICM exato limitado a 18 jogadores com fichas');
    let depth = pay.length; if (wantDist) depth = n; else while (depth && !pay[depth - 1]) depth--;
    const F = new Float64Array(1 << n), used = new Float64Array(1 << n); F[0] = 1;
    for (let S = 0; S < 1 << n; S++) {
      const p = F[S]; let k = 0; for (let x = S; x; x &= x - 1) k++;
      if (S) { const lb = S & -S; used[S] = used[S ^ lb] + st[31 - Math.clz32(lb)]; }
      if (!p || k >= depth) continue;
      const left = T - used[S];
      for (let i = 0; i < n; i++) if (!(S >> i & 1)) { const q = p * st[i] / left; F[S | 1 << i] += q; eq[idx[i]] += q * (pay[k] || 0); if (dist) dist[idx[i]][k] += q; }
    }
    /* eliminados (stack 0) recebem os prêmios das colocações restantes, divididos igualmente */
    const out = stacks.length - n;
    if (out) { let s = 0; for (let k = n; k < stacks.length; k++) s += payouts[k] || 0; stacks.forEach((x, i) => { if (!(x > 0)) { eq[i] = s / out; if (dist) for (let k = n; k < stacks.length; k++) dist[i][k] = 1 / out; } }); }
    return wantDist ? { eq, dist } : eq;
  }
  /* Bubble factor de i contra j num all-in pelo stack efetivo: $ perdido / $ ganho */
  function bubbleFactor(stacks, payouts, i, j) {
    const e = Math.min(stacks[i], stacks[j]), base = equity(stacks, payouts)[i];
    const w = stacks.slice(), l = stacks.slice(); w[i] += e; w[j] -= e; l[i] -= e; l[j] += e;
    const gain = equity(w, payouts)[i] - base, loss = base - equity(l, payouts)[i];
    const bf = loss / gain;
    return { base, gain, loss, bf, reqEq: bf / (1 + bf), rp: bf / (1 + bf) - 0.5 };
  }
  /* Equity necessária num call com pot odds e utilidade ICM: valores $ após fold, vitória, empate e derrota */
  const reqEquity = (fold, win, lose) => (fold - lose) / (win - lose);
  function chipChop(stacks, payouts) { const T = stacks.reduce((a, b) => a + b, 0), n = stacks.length, min = payouts[n - 1] || 0, pool = payouts.slice(0, n).reduce((a, b) => a + b, 0); return stacks.map(s => min + (pool - min * n) * s / T); }
  PA.icm = { equity, bubbleFactor, reqEquity, chipChop };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
