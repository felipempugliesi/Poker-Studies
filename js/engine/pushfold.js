/* Poker Academy — equilíbrio push/fold por jogo fictício, em cEV, ICM ou PKO.
   Hipóteses (exibidas ao usuário): 1) quem abre só pode dar all-in ou fold; 2) no máximo UM jogador paga
   (sem overcalls); 3) remoção de cartas exata entre agressor e pagador, ignorada para quem já foldou;
   4) empates contam como meia vitória + meia derrota. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {}, P = PA.preflop;
  const N = 169;
  let Wt = null, WE = null, WS = null;
  function prep() { if (Wt) return; P.init(); const W = P.W, E = P.EQ; Wt = W; WE = new Float64Array(N * N); WS = new Float64Array(N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { WE[i * N + j] = W[i * N + j] * E[i * N + j]; WS[i] += W[i * N + j]; } }

  /* cfg: { stacks:[primeiro a agir … SB, BB] (em BB), sb=0.5, bb=1, ante=0 (total), anteType:'bb'|'each',
            util: fn(stacks)->vetor (padrão = fichas), bounty:[valor em unidades de utilidade], iters } */
  function solve(cfg) {
    prep();
    const n = cfg.stacks.length, sb = cfg.sb === undefined ? 0.5 : cfg.sb, bb = cfg.bb === undefined ? 1 : cfg.bb, ante = cfg.ante || 0;
    const util = cfg.util || (s => s.slice()), bty = cfg.bounty || new Array(n).fill(0), iters = cfg.iters || 240;
    const s0 = cfg.stacks.slice(); let dead = 0;
    if (cfg.anteType === 'each') for (let i = 0; i < n; i++) { const a = Math.min(s0[i], ante / n); s0[i] -= a; dead += a; }
    else { const a = Math.min(Math.max(0, s0[n - 1] - 0), ante); s0[n - 1] -= a; dead += a; }
    const post = s0.map((s, i) => Math.min(s, i === n - 1 ? bb : i === n - 2 ? sb : 0));
    const res = { open: [], call: [], value: [], pctOpen: [], dead, s0, post };
    /* BB ganha walk se todos foldam */
    const walk = s0.map((s, i) => s - post[i]); walk[n - 1] += post.reduce((a, b) => a + b, 0) + dead;
    let cont = util(walk);
    for (let p = n - 2; p >= 0; p--) {
      const take = s0.map((s, i) => s - post[i]); take[p] += post.reduce((a, b) => a + b, 0) + dead; const uT = util(take);
      const Q = []; for (let q = p + 1; q < n; q++) {
        const eff = Math.min(s0[p], s0[q]); let pot = 2 * eff + dead; const base = s0.map((s, i) => i === p || i === q ? s - eff : s - post[i]);
        for (let r = 0; r < n; r++) if (r !== p && r !== q) pot += post[r];
        const w = base.slice(); w[p] += pot; const l = base.slice(); l[q] += pot;
        const uW = util(w).slice(), uL = util(l).slice();
        if (s0[p] >= s0[q]) uW[p] += bty[q]; if (s0[q] >= s0[p]) uL[q] += bty[p];
        Q.push({ q, uW, uL, c: new Float64Array(N).fill(0.3) });
      }
      const s = new Float64Array(N).fill(0.5), uF = cont[p], evS = new Float64Array(N);
      const callEV = Q.map(() => new Float64Array(N));
      const shoverEV = () => { for (let i = 0; i < N; i++) { let surv = 1, e = 0; for (const o of Q) { const c = o.A[i] / WS[i]; if (c > 0) { const eq = o.B[i] / o.A[i]; e += surv * c * (eq * o.uW[p] + (1 - eq) * o.uL[p]); } surv *= 1 - c; } evS[i] = e + surv * uT[p]; } };
      const mulCall = o => { o.A = o.A || new Float64Array(N); o.B = o.B || new Float64Array(N); for (let i = 0; i < N; i++) { let a = 0, b = 0; const k = i * N; for (let j = 0; j < N; j++) { const c = o.c[j]; if (c) { a += Wt[k + j] * c; b += WE[k + j] * c; } } o.A[i] = a; o.B[i] = b; } };
      const sA = new Float64Array(N), sB = new Float64Array(N); let foldV = Q.map(() => 0);
      const callersEV = () => {
        for (let j = 0; j < N; j++) { let a = 0, b = 0; const k = j * N; for (let i = 0; i < N; i++) { const x = s[i]; if (x) { a += Wt[k + i] * x; b += WE[k + i] * x; } } sA[j] = a; sB[j] = b; }
        /* valor de foldar para q: todos os seguintes foldam (uT) ou alguém paga — médias sobre o range de shove */
        const pc = [], eqc = []; for (let x = 0; x < Q.length; x++) { let num = 0, den = 0, e = 0; for (let i = 0; i < N; i++) if (s[i]) { const w = s[i]; num += w * Q[x].A[i]; e += w * Q[x].B[i]; den += w * WS[i]; } pc[x] = den ? num / den : 0; eqc[x] = num ? e / num : 0.5; }
        for (let x = Q.length - 1; x >= 0; x--) { const q = Q[x].q; let surv = 1, v = 0; for (let y = x + 1; y < Q.length; y++) { v += surv * pc[y] * (eqc[y] * Q[y].uW[q] + (1 - eqc[y]) * Q[y].uL[q]); surv *= 1 - pc[y]; } foldV[x] = v + surv * uT[q]; }
        for (let x = 0; x < Q.length; x++) { const o = Q[x], e = callEV[x]; for (let j = 0; j < N; j++) { const eq = sA[j] ? sB[j] / sA[j] : 0; e[j] = eq * o.uL[o.q] + (1 - eq) * o.uW[o.q]; } }
        return { pc, eqc };
      };
      for (let t = 0; t < iters; t++) {
        const a = 2 / (t + 3);
        for (const o of Q) mulCall(o); shoverEV();
        for (let i = 0; i < N; i++) s[i] += a * ((evS[i] > uF ? 1 : 0) - s[i]);
        callersEV();
        for (let x = 0; x < Q.length; x++) for (let j = 0; j < N; j++) Q[x].c[j] += a * ((callEV[x][j] > foldV[x] ? 1 : 0) - Q[x].c[j]);
      }
      for (const o of Q) mulCall(o); shoverEV(); const st = callersEV();
      const clean = v => v < 0.02 ? 0 : v > 0.98 ? 1 : v;
      const open = Float64Array.from(s, clean), call = {}, cev = {}; Q.forEach((o, x) => { call[o.q] = Float64Array.from(o.c, clean); cev[o.q] = Float64Array.from(callEV[x], v => v - foldV[x]); });
      res.open[p] = open; res.call[p] = call; res.value[p] = { shove: Float64Array.from(evS, v => v - uF), call: cev }; res.pctOpen[p] = PA.cards.rangePct(open);
      /* valor de continuação para quem age antes de p */
      const ps = PA.cards.rangeCombos(s) / 1326; let surv = 1; const V = cont.map((v, i) => (1 - ps) * v);
      for (let x = 0; x < Q.length; x++) { const w = ps * surv * st.pc[x]; for (let i = 0; i < n; i++) V[i] += w * (st.eqc[x] * Q[x].uW[i] + (1 - st.eqc[x]) * Q[x].uL[i]); surv *= 1 - st.pc[x]; }
      for (let i = 0; i < n; i++) V[i] += ps * surv * uT[i];
      cont = V;
    }
    res.gameValue = cont;
    return res;
  }

  /* EV (em BB) de um all-in da mão i contra um único range de call. pot = fichas já no pote; risk = quanto ainda arrisco;
     effCall = quanto o vilão acrescenta ao pagar. */
  function shoveEV(i, callRange, o) {
    prep(); let a = 0, b = 0; const k = i * N, open = o.openRange;
    let tot = 0; for (let j = 0; j < N; j++) { const w = Wt[k + j] * (open ? open[j] : 1); tot += w; const c = w * callRange[j]; a += c; b += c * P.EQ[k + j]; }
    const pc = tot ? a / tot : 0, eq = a ? b / a : 0;
    const evCalled = eq * (o.pot + o.effCall) - (1 - eq) * o.risk;
    return { ev: (1 - pc) * o.pot + pc * evCalled, pCall: pc, eq, evCalled };
  }
  /* Range de call ótimo contra um range de shove: paga se equity >= preço */
  function bestCall(shoveRange, price) { const r = new Float64Array(N); for (let j = 0; j < N; j++) if (P.vsRange(j, shoveRange) >= price) r[j] = 1; return r; }

  const cache = {};
  /* Atalho cEV com stacks iguais. seats = nº de jogadores da posição do agressor (inclusive) até o BB */
  function equal(seats, stack, ante, anteType) { const k = [seats, stack, ante, anteType].join('|'); return cache[k] || (cache[k] = solve({ stacks: new Array(seats).fill(stack), ante: ante, anteType: anteType || 'bb' })); }
  PA.pushfold = { solve, shoveEV, bestCall, equal };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
