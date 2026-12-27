/* Poker Academy — modelo de resultados de torneios (sintético e didático). */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {};
  /* Estrutura de premiação ILUSTRATIVA: paga `paidPct` do field, min-cash = minCash buy-ins, topo em lei de potência */
  function payouts(field, prizePool, paidPct, minCash, beta) {
    const n = Math.max(1, Math.round(field * paidPct)); beta = beta || 0.85; if (n === 1) return [prizePool];
    let mc = Math.min((minCash || 1.8) * prizePool / field, prizePool / n * 0.95); const rest = prizePool - mc * n; let w = 0; const a = [];
    for (let k = 1; k <= n; k++) { const x = Math.pow(k, -beta) - Math.pow(n + 1, -beta); a.push(x); w += x; }
    return a.map(x => mc + rest * x / w);
  }
  /* Distribuição de colocação: P(k) ∝ (k/N)^(θ-1); θ=1 → jogador médio; θ<1 → chega longe mais vezes.
     θ é calibrado por bisseção para o ROI alvo. */
  function finishDist(field, pay, buyin, roi) {
    const target = (1 + roi) * buyin;
    const build = th => { const p = new Float64Array(field); let s = 0; for (let k = 0; k < field; k++) { const v = Math.pow((k + 1) / field, th) - Math.pow(k / field, th); p[k] = v; s += v; } for (let k = 0; k < field; k++) p[k] /= s; return p; };
    const ev = p => { let e = 0; for (let k = 0; k < pay.length; k++) e += p[k] * pay[k]; return e; };
    let lo = 0.05, hi = 6; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; ev(build(m)) > target ? lo = m : hi = m; }
    const th = (lo + hi) / 2, p = build(th); let mu = -buyin, v = 0, itm = 0; for (let k = 0; k < field; k++) { const x = pay[k] || 0; mu += p[k] * x; v += p[k] * x * x; if (k < pay.length) itm += p[k]; }
    const mean = mu + buyin; return { p, theta: th, mu, sd: Math.sqrt(v - mean * mean), itm, roi: mu / buyin };
  }
  function sampler(p, rnd) { const c = new Float64Array(p.length); let s = 0; for (let i = 0; i < p.length; i++) c[i] = s += p[i]; return () => { const x = rnd() * s; let lo = 0, hi = c.length - 1; while (lo < hi) { const m = lo + hi >> 1; c[m] > x ? hi = m : lo = m + 1; } return lo; }; }
  /* paths trajetórias de `volume` torneios. bankroll opcional → contagem de ruína */
  function simulate(o) {
    const net = o.field * o.buyin * (1 - o.rake), pay = payouts(o.field, net, o.paidPct, o.minCash), d = finishDist(o.field, pay, o.buyin, o.roi), rnd = o.rnd || Math.random, pick = sampler(d.p, rnd);
    const finals = [], dds = [], curves = [], step = Math.max(1, Math.ceil(o.volume / 200)); let ruined = 0, longest = 0; const streaks = [];
    for (let t = 0; t < o.paths; t++) {
      let x = 0, peak = 0, dd = 0, ps = 0, ms = 0, bust = false; const cv = t < (o.keep || 20) ? [0] : null;
      for (let i = 1; i <= o.volume; i++) { const k = pick(), r = (pay[k] || 0) - o.buyin; x += r; if (x > peak) { peak = x; } dd = Math.max(dd, peak - x); if (k >= pay.length) { ps++; if (ps > ms) ms = ps; } else ps = 0; if (o.bankroll && x <= -o.bankroll) bust = true; if (cv && i % step === 0) cv.push(x); }
      finals.push(x); dds.push(dd); streaks.push(ms); if (bust) ruined++; if (cv) curves.push(cv);
    }
    const q = (a, f) => { const b = a.slice().sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(f * b.length))]; };
    return { pay, dist: d, finals, curves, step, ruin: ruined / o.paths, pLoss: finals.filter(x => x < 0).length / o.paths, q: f => q(finals, f), dd: f => q(dds, f), streak: f => q(streaks, f), ev: d.mu * o.volume, sd: d.sd * Math.sqrt(o.volume) };
  }
  PA.tourney = { payouts, finishDist, simulate };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
