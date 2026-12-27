/* Poker Academy — persistência local (localStorage) com exportação/importação. */
(function (g) {
  'use strict';
  const PA = g.PA, KEY = 'pokerAcademy.v1';
  const blank = () => ({ v: 1, done: {}, q: {}, exams: [], time: {}, chT: {}, notes: {}, hands: [], log: [], last: null, name: '', side: null, ranges: {}, tr: {} });
  let mem = null, ok = true, d;
  try { const s = g.localStorage.getItem(KEY); d = s ? Object.assign(blank(), JSON.parse(s)) : blank(); g.localStorage.setItem(KEY + '.t', '1'); g.localStorage.removeItem(KEY + '.t'); } catch (e) { ok = false; d = mem || blank(); }
  let tm = 0;
  const flush = () => { clearTimeout(tm); tm = 0; if (ok) try { g.localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { ok = false; } };
  const save = () => { if (!tm) tm = setTimeout(flush, 250); };
  const day = t => { const x = new Date(t || Date.now()); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const log = (type, id, x) => { d.log.unshift(Object.assign({ t: Date.now(), y: type, i: id }, x || {})); if (d.log.length > 400) d.log.length = 400; save(); };
  const GAP = [0, 1, 3, 7, 16, 35]; /* dias até a próxima revisão por caixa de Leitner */
  const S = {
    get d() { return d; }, get ok() { return ok; }, save, flush, day, log,
    done: (id, v) => { if (v) { d.done[id] = Date.now(); log('cap', id); } else delete d.done[id]; save(); },
    answer: (q, right) => { const r = d.q[q.id] || (d.q[q.id] = { n: 0, k: 0, b: 0 }); r.n++; if (right) { r.k++; r.b = Math.min(5, r.b + 1); } else r.b = 0; r.l = right ? 1 : 0; r.t = Date.now(); log('q', q.id, { r: right ? 1 : 0 }); save(); },
    due: () => Object.keys(d.q).filter(id => PA.questions[id]).filter(id => { const r = d.q[id]; return r.l === 0 || (r.b < 5 && Date.now() - r.t > GAP[r.b] * 864e5); }).sort((a, b) => d.q[a].l - d.q[b].l || d.q[a].t - d.q[b].t),
    modAcc: mid => { let n = 0, k = 0; for (const id in d.q) { const q = PA.questions[id]; if (q && q.m === mid) { n += d.q[id].n; k += d.q[id].k; } } return { n, k, p: n ? k / n : null }; },
    concepts: () => { const m = {}; for (const id in d.q) { const q = PA.questions[id]; if (!q) continue; const c = m[q.c] || (m[q.c] = { c: q.c, n: 0, k: 0, ch: q.ch, m: q.m }); c.n += d.q[id].n; c.k += d.q[id].k; if (q.ch) c.ch = q.ch; } return Object.values(m); },
    modProg: m => { const t = m.chapters.length; return { t, k: m.chapters.filter(c => d.done[c]).length }; },
    export: () => JSON.stringify(d, null, 1), import: s => { const x = JSON.parse(s); if (!x || x.v !== 1 || typeof x.done !== 'object') throw new Error('Arquivo de progresso inválido.'); d = Object.assign(blank(), x); flush(); }, reset: () => { d = blank(); flush(); }
  };
  /* tempo de estudo: conta só com a aba visível e interação nos últimos 2 min */
  let act = Date.now(); if (g.document) { ['pointerdown', 'keydown', 'scroll', 'pointermove'].forEach(e => g.addEventListener(e, () => act = Date.now(), { passive: true })); setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - act < 12e4) { const k = day(); d.time[k] = (d.time[k] || 0) + 15; const m = location.hash.match(/^#\/c\/(.+)$/); if (m) d.chT[m[1]] = (d.chT[m[1]] || 0) + 15; save(); } }, 15000); g.addEventListener('pagehide', flush); }
  PA.store = S;
})(typeof globalThis !== 'undefined' ? globalThis : this);
