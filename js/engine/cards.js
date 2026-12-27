/* Poker Academy — cartas, avaliador de mãos e ranges.
   Carta = rank*4+naipe; rank 0='2' … 12='A'; naipes: s h d c. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {};
  const RANKS = '23456789TJQKA', SUITS = 'shdc', RD = 'AKQJT98765432';

  const parseCard = s => {
    const r = RANKS.indexOf(s[0].toUpperCase()), u = SUITS.indexOf((s[1] || '').toLowerCase());
    if (r < 0 || u < 0 || s.length !== 2) throw new Error('Carta inválida: "' + s + '"');
    return r * 4 + u;
  };
  const cardStr = c => RANKS[c >> 2] + SUITS[c & 3];
  function parseCards(str) {
    const t = String(str || '').replace(/10/g, 'T').replace(/[\s,]+/g, '');
    if (t.length % 2) throw new Error('Cartas incompletas: "' + str + '"');
    const out = [];
    for (let i = 0; i < t.length; i += 2) out.push(parseCard(t.substr(i, 2)));
    if (new Set(out).size !== out.length) throw new Error('Há cartas repetidas em "' + str + '"');
    return out;
  }

  /* ---------- Avaliador 5 a 7 cartas por máscaras de bits ---------- */
  const N = 8192, sTop = new Int8Array(N), pop = new Uint8Array(N);
  const top = [null, new Uint16Array(N), new Uint16Array(N), new Uint16Array(N), null, new Uint16Array(N)];
  for (let m = 0; m < N; m++) {
    let p = 0; for (let i = 0; i < 13; i++) p += m >> i & 1; pop[m] = p;
    let s = -1; for (let t = 12; t >= 4; t--) { const k = 31 << (t - 4); if ((m & k) === k) { s = t; break; } }
    if (s < 0 && (m & 0x100F) === 0x100F) s = 3;
    sTop[m] = s;
    for (const n of [1, 2, 3, 5]) { let r = 0, q = n; for (let i = 12; i >= 0 && q; i--) if (m >> i & 1) { r |= 1 << i; q--; } top[n][m] = r; }
  }
  /* valor inteiro comparável: categoria(4b) | principal(13b) | kickers(13b) */
  function evalMask(a, b, c, d) {
    let f = 0;
    if (pop[a] > 4) f = a; else if (pop[b] > 4) f = b; else if (pop[c] > 4) f = c; else if (pop[d] > 4) f = d;
    if (f && sTop[f] >= 0) return (8 << 26) | (sTop[f] << 13);
    const all = a | b | c | d, q = a & b & c & d;
    if (q) { const h = top[1][q]; return (7 << 26) | (h << 13) | top[1][all & ~h]; }
    const c3 = (a & b & (c | d)) | (c & d & (a | b)), c2 = (a & b) | (c & d) | ((a | b) & (c | d));
    if (c3) { const h = top[1][c3], r = c2 & ~h; if (r) return (6 << 26) | (h << 13) | top[1][r]; }
    if (f) return (5 << 26) | (top[5][f] << 13);
    if (sTop[all] >= 0) return (4 << 26) | (sTop[all] << 13);
    if (c3) return (3 << 26) | (c3 << 13) | top[2][all & ~c3];
    if (c2) {
      if (pop[c2] > 1) { const h = top[2][c2]; return (2 << 26) | (h << 13) | top[1][all & ~h]; }
      return (1 << 26) | (c2 << 13) | top[3][all & ~c2];
    }
    return top[5][all] << 13;
  }
  const _m = new Int32Array(4);
  function evalCards(cs) {
    _m[0] = _m[1] = _m[2] = _m[3] = 0;
    for (let i = 0; i < cs.length; i++) _m[cs[i] & 3] |= 1 << (cs[i] >> 2);
    return evalMask(_m[0], _m[1], _m[2], _m[3]);
  }
  const CAT = ['Carta alta', 'Um par', 'Dois pares', 'Trinca', 'Sequência', 'Flush', 'Full house', 'Quadra', 'Straight flush'];
  const category = v => v >> 26;
  const NM = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  function describe(v) {
    const c = v >> 26, m = v >> 13 & 8191, k = v & 8191;
    const bits = x => { const o = []; for (let i = 12; i >= 0; i--) if (x >> i & 1) o.push(NM[i]); return o; };
    switch (c) {
      case 8: return m === 12 ? 'Royal flush' : 'Straight flush até ' + NM[m];
      case 7: return 'Quadra de ' + bits(m)[0] + ' (kicker ' + bits(k)[0] + ')';
      case 6: return 'Full house: ' + bits(m)[0] + ' cheio de ' + bits(k)[0];
      case 5: return 'Flush ' + bits(m).join('-');
      case 4: return 'Sequência até ' + NM[m];
      case 3: return 'Trinca de ' + bits(m)[0] + ' (kickers ' + bits(k).join(', ') + ')';
      case 2: return 'Dois pares: ' + bits(m).join(' e ') + ' (kicker ' + bits(k)[0] + ')';
      case 1: return 'Par de ' + bits(m)[0] + ' (kickers ' + bits(k).join(', ') + ')';
      default: return 'Carta alta ' + bits(m).join('-');
    }
  }

  /* ---------- 169 classes ---------- */
  const classes = [], classIdx = {}, classCombos = [];
  for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
    const n = i === j ? RD[i] + RD[i] : i < j ? RD[i] + RD[j] + 's' : RD[j] + RD[i] + 'o';
    classIdx[n] = classes.length; classes.push(n); classCombos.push(i === j ? 6 : i < j ? 4 : 12);
  }
  function classOf(a, b) {
    let ra = a >> 2, rb = b >> 2; if (ra < rb) { const t = ra; ra = rb; rb = t; }
    const i = 12 - ra, j = 12 - rb;
    return ra === rb ? i * 14 : (a & 3) === (b & 3) ? i * 13 + j : j * 13 + i;
  }
  const combosOf = Array.from({ length: 169 }, () => []);
  const allCombos = [];
  for (let a = 51; a >= 0; a--) for (let b = a - 1; b >= 0; b--) { combosOf[classOf(a, b)].push([a, b]); allCombos.push([a, b]); }

  /* ---------- Ranges ---------- */
  /* Range = Float64Array(169) com frequências 0..1. Notação: 22+, A2s+, KTo+, 77-44, A5s-A2s, AKs:0.5, AK (s+o), 100% */
  function parseRange(str) {
    const r = new Float64Array(169);
    const set = (n, w) => { if (!(n in classIdx)) throw new Error('Mão inválida no range: "' + n + '"'); r[classIdx[n]] = w; };
    for (let tok of String(str || '').split(/[,;\s]+/)) {
      if (!tok) continue;
      let w = 1; const mw = tok.match(/^(.*):([\d.]+)$/); if (mw) { tok = mw[1]; w = Math.min(1, Math.max(0, +mw[2])); }
      if (/^(random|100%|any|atc)$/i.test(tok)) { r.fill(w); continue; }
      const pc = tok.match(/^top([\d.]+)%?$/i) || tok.match(/^([\d.]+)%$/);
      if (pc) { const t = topRange(+pc[1]); for (let i = 0; i < 169; i++) if (t[i]) r[i] = t[i] * w; continue; }
      const norm = x => { x = x.toUpperCase().replace(/10/g, 'T').replace(/S$/, 's').replace(/O$/, 'o'); const a = RD.indexOf(x[0]), b = RD.indexOf(x[1]); if (a < 0 || b < 0 || !/^[so]?$/.test(x.slice(2))) throw new Error('Não entendi "' + tok + '" no range'); return a <= b ? x : x[1] + x[0] + x.slice(2); };
      const plus = tok.endsWith('+'); if (plus) tok = tok.slice(0, -1);
      const parts = tok.split('-').map(norm), h = parts[0], i0 = RD.indexOf(h[0]), i1 = RD.indexOf(h[1]);
      const suits = h[2] ? [h[2]] : ['s', 'o'];
      if (parts.length === 2) {
        const k = parts[1], a = Math.min(i1, RD.indexOf(k[1])), b = Math.max(i1, RD.indexOf(k[1]));
        if (h[0] === h[1]) for (let x = a; x <= b; x++) set(RD[x] + RD[x], w);
        else if (h[0] === k[0]) for (let x = a; x <= b; x++) for (const s of suits) set(h[0] + RD[x] + s, w);
        else { /* conectores: T9s-65s */
          const gap = i1 - i0; if (RD.indexOf(k[1]) - RD.indexOf(k[0]) !== gap) throw new Error('Intervalo inválido: "' + tok + '"');
          const lo = Math.min(i0, RD.indexOf(k[0])), hi = Math.max(i0, RD.indexOf(k[0]));
          for (let x = lo; x <= hi; x++) for (const s of suits) set(RD[x] + RD[x + gap] + s, w);
        }
      } else if (h[0] === h[1]) { for (let x = plus ? 0 : i0; x <= i0; x++) set(RD[x] + RD[x], w); }
      else for (let x = plus ? i0 + 1 : i1; x <= i1; x++) for (const s of suits) set(h[0] + RD[x] + s, w);
    }
    return r;
  }
  const rangeCombos = r => { let t = 0; for (let i = 0; i < 169; i++) t += r[i] * classCombos[i]; return t; };
  const rangePct = r => rangeCombos(r) / 13.26;
  function rangeStr(r, eps) {
    eps = eps || 0.5; const on = n => r[classIdx[n]] >= eps, out = [];
    const run = (names) => { /* names do melhor ao pior */
      let i = 0; while (i < names.length) { if (!on(names[i])) { i++; continue; } let j = i; while (j + 1 < names.length && on(names[j + 1])) j++;
        out.push(i === j ? names[i] + (i === 0 && names.length > 1 && j === 0 ? '' : '') : i === 0 ? names[j] + '+' : names[i] + '-' + names[j]); i = j + 1; } };
    run([...RD].map(x => x + x));
    for (const s of ['s', 'o']) for (let i = 0; i < 12; i++) run([...RD].slice(i + 1).map(x => RD[i] + x + s));
    return out.join(', ');
  }
  let _order = null;
  /* Ordem de força: definida por PA.preflop (Sklansky–Chubukov recalculado); fallback: equity vs. aleatória */
  function setOrder(o) { _order = o; }
  function topRange(pct) {
    if (!_order) { if (PA.preflop) PA.preflop.init(); }
    const r = new Float64Array(169); let left = Math.max(0, Math.min(100, pct)) * 13.26;
    for (const c of _order) { if (left <= 1e-9) break; const f = Math.min(1, left / classCombos[c]); r[c] = f; left -= f * classCombos[c]; }
    return r;
  }
  function expand(range, dead) {
    const d = new Set(dead || []), out = [];
    for (let i = 0; i < 169; i++) if (range[i] > 0) for (const [a, b] of combosOf[i]) if (!d.has(a) && !d.has(b)) out.push([a, b, range[i]]);
    return out;
  }
  /* Lista de combos a partir de texto que mistura classes (AQs, 77+) e combos específicos (AhTh, 9s7s:0.5) */
  function comboList(str, dead) {
    const d = new Set(dead || []), spec = [], rest = [];
    for (const t of String(str || '').split(/[,;\s]+/)) { const m = t.match(/^([2-9TJQKA][shdc])([2-9TJQKA][shdc])(?::([\d.]+))?$/); if (m) spec.push([parseCard(m[1]), parseCard(m[2]), m[3] ? +m[3] : 1]); else if (t) rest.push(t); }
    const L = expand(parseRange(rest.join(',')), dead), key = h => Math.max(h[0], h[1]) * 52 + Math.min(h[0], h[1]), have = new Set(L.map(key));
    for (const h of spec) if (!d.has(h[0]) && !d.has(h[1]) && !have.has(key(h))) { have.add(key(h)); L.push(h); }
    return L;
  }
  function deck(dead) { const d = new Set(dead || []), o = []; for (let i = 0; i < 52; i++) if (!d.has(i)) o.push(i); return o; }
  function shuffle(a, rnd) { rnd = rnd || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  PA.cards = { RANKS, SUITS, RD, CAT, parseCard, parseCards, cardStr, evalCards, evalMask, category, describe, classes, classIdx, classCombos, combosOf, allCombos, classOf, parseRange, rangeCombos, rangePct, rangeStr, topRange, setOrder, expand, comboList, deck, shuffle };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
