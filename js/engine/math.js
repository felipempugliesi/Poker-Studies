/* Poker Academy — fórmulas fundamentais, probabilidade, estatística e bankroll. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {};
  const M = {};
  M.choose = (n, k) => { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  /* Hipergeométrica: P(X=k) com K sucessos em N cartas e n retiradas */
  M.hyper = (N, K, n, k) => M.choose(K, k) * M.choose(N - K, n - k) / M.choose(N, n);

  /* ---- apostas: P = pote antes da aposta, B = aposta ---- */
  M.potOdds = (call, potBeforeCall) => call / (potBeforeCall + call);
  M.evCall = (eq, pot, call) => eq * pot - (1 - eq) * call;               /* pot já inclui a aposta do vilão */
  M.alpha = (B, P) => B / (P + B);                                         /* folds necessários para blefe puro */
  M.mdf = (B, P) => P / (P + B);
  M.bluffRatio = (B, P) => B / (P + B);                                    /* blefes por aposta de valor */
  M.bluffShare = (B, P) => B / (P + 2 * B);                                /* fração de blefes no range de aposta */
  M.evBluff = (f, P, B, eqCalled) => { const e = eqCalled || 0; return f * P + (1 - f) * (e * (P + B) - (1 - e) * B); };
  M.breakEvenFold = (P, B, eqCalled) => { const x = (eqCalled || 0) * (P + B) - (1 - (eqCalled || 0)) * B; return x >= 0 ? 0 : -x / (P - x); };
  M.impliedNeeded = (call, eq, potBeforeCall) => Math.max(0, call / eq - (potBeforeCall + call));
  M.reqEquityRake = (call, pot, rakePct, cap) => { const r = Math.min((pot + call) * rakePct, cap === undefined ? Infinity : cap); return call / (pot + call - r); };
  M.geometricSize = (pot, stack, streets) => (Math.pow((pot + 2 * stack) / pot, 1 / streets) - 1) / 2; /* fração do pote por street */

  /* ---- draws ---- */
  M.drawOne = (outs, unseen) => outs / unseen;
  M.drawTwo = (outs) => 1 - (47 - outs) * (46 - outs) / (47 * 46);
  M.backdoor = (s) => s * (s - 1) / (47 * 46);                            /* s cartas úteis, precisa de duas */
  M.gordon = outs => outs <= 8 ? 4 * outs : 3 * outs + 8;                  /* correção usual da regra do 4 (Solomon) em % */

  /* ---- stack ---- */
  M.harringtonM = (stack, sb, bb, antes) => stack / (sb + bb + antes);
  M.effM = (m, players) => m * players / 10;
  M.spr = (stack, pot) => stack / pot;

  /* ---- estatística ---- */
  M.mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  M.sd = a => { const m = M.mean(a); return a.length < 2 ? 0 : Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); };
  M.erf = x => { const t = 1 / (1 + 0.5 * Math.abs(x)); const r = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : -r; };
  M.phi = z => 0.5 * (1 + M.erf(z / Math.SQRT2));
  M.wilson = (k, n, z) => { z = z || 1.96; if (!n) return [0, 1]; const p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [Math.max(0, c - h), Math.min(1, c + h)]; };
  /* risco de ruína (aprox. por movimento browniano): mu e sd por evento, B = banca, nas mesmas unidades */
  M.riskOfRuin = (mu, sd, B) => mu <= 0 ? 1 : Math.min(1, Math.exp(-2 * mu * B / (sd * sd)));
  M.bankrollFor = (mu, sd, risk) => mu <= 0 ? Infinity : -Math.log(risk) * sd * sd / (2 * mu);
  M.kelly = (p, b) => p - (1 - p) / b;                                     /* b = ganho por unidade arriscada */
  M.rng = seed => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

  /* Side pots: contribs[i] = fichas colocadas; folded[i] = desistiu */
  M.sidePots = (contribs, folded) => {
    const c = contribs.slice(), pots = [];
    for (;;) {
      const live = c.map((x, i) => i).filter(i => c[i] > 0); if (!live.length) break;
      const act = live.filter(i => !folded[i]); const lvl = Math.min(...(act.length ? act : live).map(i => c[i]));
      let amt = 0; for (const i of live) { const t = Math.min(c[i], lvl); amt += t; c[i] -= t; }
      if (act.length === 0 && pots.length) { pots[pots.length - 1].amount += amt; continue; }
      const last = pots[pots.length - 1];
      if (last && last.players.join() === act.join()) last.amount += amt; else pots.push({ amount: amt, players: act });
    }
    return pots;
  };
  PA.math = M;
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
