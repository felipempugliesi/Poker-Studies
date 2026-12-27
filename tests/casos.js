/* Poker Academy — casos de teste com resultados conhecidos. Rodam no Node (tests/run.js) e no navegador (página Validação). */
(function (g) {
  'use strict';
  const PA = g.PA;
  PA.runTests = () => {
    const C = PA.cards, M = PA.math, I = PA.icm, F = PA.pushfold, out = []; const f = (x, d) => (+x).toFixed(d === undefined ? 4 : d);
    const T = (n, got, exp, tol, s, d) => out.push({ n, ok: Math.abs(got - exp) <= tol, g: f(got, d), e: f(exp, d) + (tol ? ' ± ' + tol : ''), s }); const Q = (n, ok, g2, e, s) => out.push({ n, ok, g: String(g2), e: String(e), s });
    const x = n => C.classIdx[n];
    /* avaliador: enumeração exata das 2.598.960 mãos de 5 cartas */
    const cnt = Array(9).fill(0), m = [0, 0, 0, 0]; let royal = 0; const put = c => m[c & 3] |= 1 << (c >> 2), rem = c => m[c & 3] &= ~(1 << (c >> 2));
    for (let a = 0; a < 48; a++) { put(a); for (let b = a + 1; b < 49; b++) { put(b); for (let c = b + 1; c < 50; c++) { put(c); for (let d = c + 1; d < 51; d++) { put(d); for (let e = d + 1; e < 52; e++) { put(e); const v = C.evalMask(m[0], m[1], m[2], m[3]); cnt[v >> 26]++; if (v >> 26 === 8 && (v >> 13 & 8191) === 12) royal++; rem(e); } rem(d); } rem(c); } rem(b); } rem(a); }
    [['Carta alta', 1302540], ['Um par', 1098240], ['Dois pares', 123552], ['Trinca', 54912], ['Sequência', 10200], ['Flush', 5108], ['Full house', 3744], ['Quadra', 624], ['Straight flush com royal', 40]].forEach(([n, e], i) => T('Mãos de 5 cartas: ' + n, cnt[i], e, 0, 'Combinatória clássica', 0)); T('Royal flush', royal, 4, 0, 'Combinatória clássica', 0);
    Q('Desempate por kicker: AK vence AQ em A-7-5-3-2', C.evalCards(C.parseCards('Ah Kd As 7c 5h 3d 2s')) > C.evalCards(C.parseCards('Ad Qd As 7c 5h 3d 2s')), 'AK', 'AK', 'Regras do jogo');
    Q('Roda (A-5) perde para sequência até 6', C.evalCards(C.parseCards('Ah 2d 3s 4c 5h Kd Ks')) < C.evalCards(C.parseCards('2h 3d 4s 5c 6h Kd Ks')), 'sim', 'sim', 'Regras do jogo');
    Q('Split: board joga', C.evalCards(C.parseCards('2h 3d As Ks Qs Js Ts')) === C.evalCards(C.parseCards('4h 5d As Ks Qs Js Ts')), 'empate', 'empate', 'Regras do jogo');
    /* equity */
    [['AA', 'KK', .819], ['AA', 'AKo', .932], ['AA', '65s', .775], ['QQ', 'AJs', .68], ['AKo', 'AQs', .701], ['AKs', '22', .499], ['A2o', 'T9s', .516], ['A5o', 'A2o', .562], ['KK', 'K2o', .946]].forEach(([a, b, e]) => T(`Equity ${a} × ${b}`, PA.preflop.eq(x(a), x(b)), e, .001, 'MIT 15.S50 (2016), aula 3'));
    T('96o contra 22+, Ax, broadways', PA.preflop.vsRange(x('96o'), C.parseRange('22+, A2+, KT+, QT+, JT')), .3426, .002, 'MIT 15.S50 (2015), aula 4');
    T('55 em 5-3-2 contra JJ+: trinca segura', 1 - PA.equity.rangeCalc(C.parseRange('JJ+'), C.parseRange('22'), C.parseCards('5c 3c 2h')).eq, .85, .006, 'MIT 15.S50 (2016), aula 1');
    T('Enumeração do river bate com a do turn (AhKh × 9s9d em 7h2hTs3c)', PA.equity.calc([[...C.parseCards('Ah Kh'), 1]], [[...C.parseCards('9s 9d'), 1]], C.parseCards('7h 2h Ts 3c')).eq, 15 / 44, 1e-9, 'Contagem manual: 9 copas + 6 ases/reis = 15 outs em 44');
    T('Sklansky–Chubukov de KK (em small blinds)', PA.preflop.SC[x('KK')] * 2, 954, 2, 'Tabela de Chubukov', 0);
    /* fórmulas */
    T('Flush draw do flop ao river', M.drawTwo(9), .3497, .0001, 'C(47,2)'); T('Duas pontas do flop ao river', M.drawTwo(8), .3145, .0001, 'C(47,2)'); T('Trinca ou quadra no flop com par', 1 - M.choose(48, 3) / M.choose(50, 3), .1176, .0001, 'Hipergeométrica');
    T('Pot odds: 370 em pote de 380', M.potOdds(370, 750), .3304, .0001, 'MIT 15.S50 (2015), aula 3'); T('Blefe 150 em 350', M.alpha(150, 350), .3, 1e-9, 'MIT 15.S50 (2015), aula 3'); T('Semi-blefe 450 em 775, 16% e 20% de folds', M.evBluff(.2, 775, 450, .16), 9.4, .01, 'MIT 15.S50 (2015), aula 3', 2); T('Implied odds: 180 em 300 com 18%', M.impliedNeeded(180, .18, 480), 340, .01, 'MIT 15.S50 (2015), aula 3', 1); T('MDF contra 1,6 : 1', M.mdf(1, 1.625), .619, .001, 'MIT 15.S50 (2016), aula 1 (aprox. 61,5%)'); T('Kelly 60/40', M.kelly(.6, 1), .2, 1e-9, 'MIT 15.S50 (2015), aula 5');
    const sp = M.sidePots([50, 100, 100], [false, false, false]); Q('Side pots: 50/100/100', sp.length === 2 && sp[0].amount === 150 && sp[1].amount === 100, sp.map(p => p.amount).join(' + '), '150 + 100', 'Guia Poker Ninja Grind'); const s2 = M.sidePots([20, 60, 100, 100], [false, false, true, false]); Q('Side pots com fold: soma preservada', s2.reduce((a, p) => a + p.amount, 0) === 280, s2.map(p => p.amount).join(' + '), 'soma 280', 'Conservação de fichas');
    /* ICM */
    T('ICM 5000/3000/2000, prêmios 5-3-2: jogador C', I.equity([5000, 3000, 2000], [5, 3, 2])[2], 2.8857, .0001, 'MIT 15.S50 (2016), aula 6 (2,89)'); T('ICM: quatro stacks iguais, 1000-600-400', I.equity([2500, 2500, 2500, 2500], [1000, 600, 400])[0], 500, 1e-6, 'MIT 15.S50 (2015), aula 5', 2); T('ICM após dobrar: 5000/2500/2500', I.equity([5000, 2500, 2500], [1000, 600, 400])[0], 766.67, .01, 'MIT 15.S50 (2015), aula 5 (766)', 2);
    const r9 = I.equity([50, 40, 33, 28, 21, 17, 12, 8, 5], [30, 20, 14, 10, 8, 6, 5, 4, 3]); T('ICM: soma dos valores = prêmios (9 jogadores)', r9.reduce((a, b) => a + b, 0), 100, 1e-9, 'Identidade contábil', 6); T('ICM winner-take-all = fração de fichas', I.equity([70, 20, 10], [100])[0], 70, 1e-9, 'Caso-limite', 4); T('Satélite: KK contra qualquer mão, EV do call', PA.preflop.vsRange(x('KK'), C.parseRange('100%')) * 10000 - 9000, -776, 30, 'MIT 15.S50 (2015), aula 5 (−800 com 82%)', 0);
    /* equilíbrios */
    const h = F.equal(2, 10, 0); T('Nash SB × BB, 10 BB sem ante: all-in (%)', h.pctOpen[0], 58.3, .4, 'Tabelas públicas de Nash heads-up', 1); T('Nash SB × BB, 10 BB sem ante: call (%)', C.rangePct(h.call[0][1]), 37.4, .5, 'Tabelas públicas de Nash heads-up', 1);
    const a1 = F.equal(3, 10, 1.125, 'each'); T('Nash BTN, 10 BB com antes: all-in (%)', a1.pctOpen[0], 43.9, 2, 'MIT 15.S50 (2016), aula 3', 1); const a2 = F.equal(6, 10, 1.125, 'each'); T('Nash LJ, 10 BB com antes: all-in (%)', a2.pctOpen[0], 23.4, 2, 'MIT 15.S50 (2016), aula 3', 1); T('Nash HJ, 5 BB com antes: all-in (%)', F.equal(5, 5, 1.125, 'each').pctOpen[0], 50.4, 2, 'MIT 15.S50 (2016), aula 3', 1);
    T('Scenario A: all-in de 96o', .724 * 425 + .276 * (.3426 * 1250 - .6574 * 950), 253.5, .5, 'MIT 15.S50 (2015), aula 4', 1);
    const rv = PA.river.solve({ oop: C.parseRange('AA, QJs, T9s, 87s'), ip: C.parseRange('KK, QQ, JJ, AKs'), board: C.parseCards('As 8d 5c 3h 2c'), pot: 10, stack: 10, betO: 1, betI: 1, iters: 300 }); T('Solver de river: defensor folda 50% contra aposta do pote', rv.freq.Ib[0], .5, .01, 'MDF teórico'); T('Solver de river: exploitability (fração do pote)', rv.exploit / 10, 0, .002, 'Convergência'); T('Solver de river: soma dos EVs = pote', rv.evO + rv.evI, 10, .001, 'Jogo de soma constante', 3);
    const ty = PA.tourney.payouts(1000, 10000, .15, 1.8); T('Premiação sintética soma o prize pool', ty.reduce((a, b) => a + b, 0), 10000, 1e-6, 'Identidade contábil', 2); T('ROI do modelo calibrado para 20%', PA.tourney.finishDist(1000, ty, 11, .2).roi, .2, .0005, 'Calibração por bisseção');
    return out;
  };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
