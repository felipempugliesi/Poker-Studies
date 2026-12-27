/* Poker Academy — solver didático de river (CFR+): range x range, um sizing por jogador, raise all-in opcional.
   É um solver REAL do jogo abstrato descrito, mas não substitui um solver comercial de árvore completa. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {}, C = PA.cards;
  /* o: { oop, ip (ranges 169), board[5], pot, stack, betO, betI (fração do pote), raise:boolean, iters } */
  function solve(o) {
    const H = [C.expand(o.oop, o.board), C.expand(o.ip, o.board)], n = H[0].length, m = H[1].length;
    if (!n || !m) throw new Error('Um dos ranges ficou vazio neste board');
    const v = H.map(L => L.map(h => C.evalCards([...o.board, h[0], h[1]])));
    const S = new Float32Array(n * m), V = new Uint8Array(n * m);   /* S: +1 OOP ganha, -1 perde, 0 empata */
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = H[0][i], b = H[1][j]; if (a[0] !== b[0] && a[0] !== b[1] && a[1] !== b[0] && a[1] !== b[1]) { V[i * m + j] = 1; S[i * m + j] = Math.sign(v[0][i] - v[1][j]); } }
    const pot = o.pot, bO = Math.min(o.stack, o.betO * pot), bI = Math.min(o.stack, o.betI * pot), rs = o.raise && o.stack > Math.max(bO, bI) + 1e-9;
    const wO = Float64Array.from(H[0], h => h[2]), wI = Float64Array.from(H[1], h => h[2]);
    const node = (len, acts) => ({ acts, R: acts.map(() => new Float64Array(len)), A: acts.map(() => new Float64Array(len)), len });
    /* nós: O0 (check/bet) · I_x (após check: check/bet) · O_c (paga aposta do IP?) · I_b (após bet) · O_r · I_r */
    const T = { O0: node(n, ['check', 'bet']), Ix: node(m, ['check', 'bet']), Oc: node(n, rs ? ['fold', 'call', 'raise'] : ['fold', 'call']), Ib: node(m, rs ? ['fold', 'call', 'raise'] : ['fold', 'call']) };
    if (rs) { T.Or = node(n, ['fold', 'call']); T.Ir = node(m, ['fold', 'call']); }
    const strat = nd => { const k = nd.acts.length, out = nd.acts.map(() => new Float64Array(nd.len)); for (let i = 0; i < nd.len; i++) { let s = 0; for (let a = 0; a < k; a++) s += Math.max(0, nd.R[a][i]); for (let a = 0; a < k; a++) out[a][i] = s > 0 ? Math.max(0, nd.R[a][i]) / s : 1 / k; } return out; };
    const avg = nd => { const k = nd.acts.length, out = nd.acts.map(() => new Float64Array(nd.len)); for (let i = 0; i < nd.len; i++) { let s = 0; for (let a = 0; a < k; a++) s += nd.A[a][i]; for (let a = 0; a < k; a++) out[a][i] = s > 0 ? nd.A[a][i] / s : 1 / k; } return out; };
    /* Pagamentos relativos ao início do river: quem ganha leva pot + aposta do outro; quem perde, -aposta própria */
    const sdO = (rI, bet) => { const u = new Float64Array(n); for (let i = 0; i < n; i++) { let x = 0; const k = i * m; for (let j = 0; j < m; j++) if (rI[j] && V[k + j]) { const s = S[k + j]; x += rI[j] * (s > 0 ? pot + bet : s < 0 ? -bet : pot / 2); } u[i] = x; } return u; };
    const sdI = (rO, bet) => { const u = new Float64Array(m); for (let i = 0; i < n; i++) { const r = rO[i]; if (!r) continue; const k = i * m; for (let j = 0; j < m; j++) if (V[k + j]) { const s = S[k + j]; u[j] += r * (s < 0 ? pot + bet : s > 0 ? -bet : pot / 2); } } return u; };
    const cO = (rI, val) => { const u = new Float64Array(n); if (val) for (let i = 0; i < n; i++) { let x = 0; const k = i * m; for (let j = 0; j < m; j++) if (V[k + j]) x += rI[j]; u[i] = x * val; } return u; };
    const cI = (rO, val) => { const u = new Float64Array(m); if (val) for (let i = 0; i < n; i++) { const r = rO[i]; if (r) { const k = i * m; for (let j = 0; j < m; j++) if (V[k + j]) u[j] += r; } } for (let j = 0; j < m; j++) u[j] *= val; return u; };
    const mul = (a, b) => { const r = new Float64Array(a.length); for (let i = 0; i < a.length; i++) r[i] = a[i] * b[i]; return r; };
    /* Valor contrafactual por mão de OOP/IP dadas as estratégias; max=true → melhor resposta */
    function valO(sg, upd, max) {
      const rx = mul(wI, sg.Ix[0]), rb = mul(wI, sg.Ix[1]), rf = mul(wI, sg.Ib[0]), rc = mul(wI, sg.Ib[1]);
      const comb = (nd, st, us) => { const u = new Float64Array(n); for (let i = 0; i < n; i++) { if (max) { let b = -Infinity; for (const x of us) b = Math.max(b, x[i]); u[i] = b; } else for (let a = 0; a < us.length; a++) u[i] += st[a][i] * us[a][i]; } if (upd) for (let a = 0; a < us.length; a++) for (let i = 0; i < n; i++) nd.R[a][i] = Math.max(0, nd.R[a][i] + us[a][i] - u[i]); return u; };
      const uc = [new Float64Array(n), sdO(rb, bI)]; if (rs) { const f = mul(rb, sg.Ir[0]), c = mul(rb, sg.Ir[1]), a = cO(f, pot + bI), b = sdO(c, o.stack); uc.push(a.map((x, i) => x + b[i])); }
      const uC = comb(T.Oc, sg.Oc, uc), x0 = sdO(rx, 0), uCheck = x0.map((x, i) => x + uC[i]);
      let uBet = cO(rf, pot); const s1 = sdO(rc, bO); uBet = uBet.map((x, i) => x + s1[i]);
      if (rs) { const rr = mul(wI, sg.Ib[2]), us = [cO(rr, -bO), sdO(rr, o.stack)], u = comb(T.Or, sg.Or, us); uBet = uBet.map((x, i) => x + u[i]); }
      return comb(T.O0, sg.O0, [uCheck, uBet]);
    }
    function valI(sg, upd, max) {
      const rx = mul(wO, sg.O0[0]), rb = mul(wO, sg.O0[1]), rf = mul(rx, sg.Oc[0]), rc = mul(rx, sg.Oc[1]);
      const comb = (nd, st, us) => { const u = new Float64Array(m); for (let i = 0; i < m; i++) { if (max) { let b = -Infinity; for (const x of us) b = Math.max(b, x[i]); u[i] = b; } else for (let a = 0; a < us.length; a++) u[i] += st[a][i] * us[a][i]; } if (upd) for (let a = 0; a < us.length; a++) for (let i = 0; i < m; i++) nd.R[a][i] = Math.max(0, nd.R[a][i] + us[a][i] - u[i]); return u; };
      const x0 = sdI(rx, 0); let xb = cI(rf, pot); const y = sdI(rc, bI); xb = xb.map((x, i) => x + y[i]);
      if (rs) { const rr = mul(rx, sg.Oc[2]), u = comb(T.Ir, sg.Ir, [cI(rr, -bI), sdI(rr, o.stack)]); xb = xb.map((x, i) => x + u[i]); }
      const a = comb(T.Ix, sg.Ix, [x0, xb]);
      const us = [new Float64Array(m), sdI(rb, bO)]; if (rs) { const f = mul(rb, sg.Or[0]), c = mul(rb, sg.Or[1]), p = cI(f, pot + bO), q = sdI(c, o.stack); us.push(p.map((x, i) => x + q[i])); }
      const b = comb(T.Ib, sg.Ib, us); return a.map((x, i) => x + b[i]);
    }
    const all = f => { const r = {}; for (const k in T) r[k] = f(T[k]); return r; };
    const it = o.iters || 300;
    for (let t = 1; t <= it; t++) {
      for (const who of [0, 1]) {
        const sg = all(strat); who ? valI(sg, true) : valO(sg, true);
        const s2 = all(strat);
        const add = (k, r) => T[k].A.forEach((A, a) => { for (let i = 0; i < A.length; i++) A[i] += t * (r ? r[i] : 1) * s2[k][a][i]; });
        if (who === 0) { add('O0'); add('Oc', s2.O0[0]); if (rs) add('Or', s2.O0[1]); }
        else { add('Ix'); add('Ib'); if (rs) add('Ir', s2.Ix[1]); }
      }
    }
    const A = all(avg); let mass = 0; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (V[i * m + j]) mass += wO[i] * wI[j];
    const tot = (u, w) => { let s = 0; for (let i = 0; i < u.length; i++) s += u[i] * w[i]; return s / mass; };
    const evO = tot(valO(A), wO), evI = tot(valI(A), wI), brO = tot(valO(A, false, true), wO), brI = tot(valI(A, false, true), wI);
    const sum = (k, w) => { const W = w.reduce((x, y) => x + y, 0); return T[k].acts.map((a, x) => { let s = 0; for (let i = 0; i < w.length; i++) s += w[i] * A[k][x][i]; return W ? s / W : 0; }); };
    const freq = { O0: sum('O0', wO), Ix: sum('Ix', wI), Oc: sum('Oc', mul(wO, A.O0[0])), Ib: sum('Ib', wI) };
    return { hands: H, values: v, strat: A, nodes: Object.fromEntries(Object.entries(T).map(([k, x]) => [k, x.acts])), freq, evO, evI, exploit: (brO - evO + brI - evI) / 2, pot, bO, bI };
  }
  PA.river = { solve };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
