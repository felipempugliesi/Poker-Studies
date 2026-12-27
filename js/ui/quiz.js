/* Poker Academy — motor de exercícios e avaliações.
   Tipos: mc (múltipla escolha; '*' marca a correta; 'texto || explicação'), tf, num, ms (marcar várias — ranges). */
(function (g) {
  'use strict';
  const PA = g.PA, { h, md, mdi, nf } = PA.ui;
  const TN = { mc: 'Múltipla escolha', tf: 'Verdadeiro ou falso', num: 'Cálculo', ms: 'Identificação de range' };
  const parse = s => { const ok = s[0] === '*'; if (ok) s = s.slice(1); const [t, e] = s.split(' || '); return { ok, t: t.trim(), e: (e || '').trim() }; };
  const shuf = (a, r) => PA.cards.shuffle(a.slice(), r);
  /* render(q,{exam:bool,n,on(right)}) → {el, get answered, check()} ; exam=true → só corrige ao final */
  function render(q, o) {
    o = o || {}; const body = h('div'), fbx = h('div', { 'aria-live': 'polite' }), el = h('div.qz', { id: 'q-' + q.id });
    let get, mark, answered = false, done = false;
    el.append(h('div.qmeta', o.n && h('b', 'Questão ' + o.n), h('span', TN[q.t]), h('span', q.c), q.lv && h('span', 'Nível ' + q.lv)), h('div.q', { html: md(q.q) }), body, fbx);
    PA.ui.hydrate(el);
    const sub = h('button.btn.sm', { type: 'button', disabled: true, onclick: () => check() }, 'Verificar resposta');
    const ready = () => { answered = true; if (!o.exam) sub.disabled = false; if (o.onanswer) o.onanswer(); };
    if (q.t === 'mc' || q.t === 'tf') {
      const ops = q.t === 'tf' ? [{ t: 'Verdadeiro', ok: q.a === true }, { t: 'Falso', ok: q.a === false }] : shuf(q.o.map(parse)); let sel = -1;
      const bs = ops.map((x, i) => h('button.opt', { type: 'button', onclick: () => { if (done) return; sel = i; bs.forEach((b, j) => { b.classList.toggle('sel', j === i); b.setAttribute('aria-pressed', j === i); }); ready(); if (!o.exam) check(); } }, h('span.k', 'ABCDEF'[i]), h('span', { html: mdi(x.t) })));
      body.append(...bs); get = () => sel >= 0 && ops[sel].ok;
      mark = () => { bs.forEach((b, i) => { b.disabled = true; if (ops[i].ok) b.classList.add('good'); else if (i === sel) b.classList.add('bad'); if (ops[i].e) b.lastChild.append(h('div.ex', { html: (ops[i].ok ? 'Correta. ' : 'Incorreta. ') + mdi(ops[i].e) })); }); return ops.find(x => x.ok).t; };
    } else if (q.t === 'num') {
      const inp = h('input', { type: 'text', inputMode: 'decimal', style: 'max-width:180px', 'aria-label': 'Sua resposta', oninput: ready, onkeydown: e => { if (e.key === 'Enter' && !o.exam) check(); } });
      body.append(h('div.row', inp, h('span.muted', q.u || ''), !o.exam && sub)); const tol = q.tol === undefined ? Math.abs(q.a) * .02 : q.tol;
      get = () => Math.abs(PA.ui.num(inp.value) - q.a) <= tol + 1e-9; mark = () => { inp.disabled = true; sub.disabled = true; return nf(q.a, 3) + ' ' + (q.u || '') + (tol ? ' (tolerância ±' + nf(tol, 3) + ')' : ''); };
    } else if (q.t === 'ms') {
      const ops = q.o.map(parse), on = new Set(); const bs = ops.map((x, i) => h('button.opt', { type: 'button', style: 'width:auto', onclick: () => { if (done) return; on.has(i) ? on.delete(i) : on.add(i); bs[i].classList.toggle('sel', on.has(i)); bs[i].setAttribute('aria-pressed', on.has(i)); ready(); } }, h('span', { html: mdi(x.t) })));
      body.append(h('p.muted.sm', 'Marque todas as que se aplicam e depois verifique.'), h('div.row', bs), h('div', { style: 'margin-top:8px' }, !o.exam && sub)); get = () => ops.every((x, i) => x.ok === on.has(i));
      mark = () => { sub.disabled = true; bs.forEach((b, i) => { b.disabled = true; b.classList.add(ops[i].ok ? 'good' : on.has(i) ? 'bad' : 'x'); }); body.append(h('ul.sm', ops.filter(x => x.e).map(x => h('li', { html: '<b>' + mdi(x.t) + '</b>: ' + mdi(x.e) })))); return ops.filter(x => x.ok).map(x => x.t).join(', '); };
    }
    function check(silent) {
      if (done) return; done = true; const r = !!get(), a = mark(); if (!q.gen) PA.store.answer(q, r); else PA.store.log('g', q.c, { r: r ? 1 : 0 });
      fbx.replaceChildren(h('div.fb', { cls: r ? 'g' : 'b' }, h('div.r', r ? 'Resposta correta' : answered ? 'Resposta incorreta' : 'Não respondida'), h('dl', { style: 'margin:0' }, h('dt', 'Gabarito'), h('dd', { html: mdi(a) }), h('dt', 'Justificativa'), h('dd', { html: md(q.w) }), q.x && [h('dt', q.t === 'tf' ? 'Por que a outra opção está errada' : 'Alternativas incorretas'), h('dd', { html: md(q.x) })], q.f && [h('dt', 'Fundamentação matemática'), h('dd', { html: md(q.f) })], h('dt', 'Conceito avaliado'), h('dd', q.c, q.ch && !o.inch && [' · ', h('a', { href: '#/c/' + q.ch }, 'rever: ' + PA.chapters[q.ch].title)]))));
      if (o.on) o.on(r); return r;
    }
    return { el, check, get answered() { return answered; }, get done() { return done; } };
  }
  /* Lista com placar */
  function list(qs, o) { const sc = h('span.muted.sm'), box = h('div'); let k = 0, n = 0; const up = () => sc.textContent = n ? `${k} de ${n} corretas` : `${qs.length} exercícios`; up(); qs.forEach((q, i) => box.append(render(q, Object.assign({ n: i + 1, on: r => { n++; if (r) k++; up(); if (n === qs.length && o && o.onall) o.onall(k, n); } }, o)).el)); return h('div', sc, box); }
  /* Prova: responde tudo, corrige no fim, registra nota */
  function exam(el, cfg) {
    const start = Date.now(), its = cfg.qs.map((q, i) => null), box = h('div'), bar = h('i'), st = h('span.muted.sm'); let fin = false;
    const upd = () => { const a = its.filter(x => x.answered).length; bar.style.width = 100 * a / its.length + '%'; st.textContent = a + ' de ' + its.length + ' respondidas'; };
    cfg.qs.forEach((q, i) => { its[i] = render(q, { exam: true, n: i + 1, onanswer: () => upd() }); box.append(its[i].el); });
    const res = h('div'), go = h('button.btn.pri', { type: 'button', onclick: () => { if (fin) return; const miss = its.filter(x => !x.answered).length; if (miss && !go.dataset.c) { go.dataset.c = 1; go.textContent = 'Há ' + miss + ' em branco. Entregar mesmo assim'; return; } fin = true; go.disabled = true;
      const rs = its.map(x => x.check()), k = rs.filter(Boolean).length, p = k / rs.length, by = {}; cfg.qs.forEach((q, i) => { const b = by[q.m] || (by[q.m] = [0, 0]); b[1]++; if (rs[i]) b[0]++; });
      const rec = { id: cfg.id, t: Date.now(), k, n: rs.length, s: Math.round((Date.now() - start) / 1000), by }; PA.store.d.exams.unshift(rec); PA.store.log('ex', cfg.id, { k, n: rs.length }); PA.store.save();
      const pass = p >= cfg.pass; res.replaceChildren(h('div.card', h('h2', pass ? 'Aprovado' : 'Ainda não'), h('div.out', h('div', h('b', nf(100 * p, 0) + '%'), h('span', k + ' de ' + rs.length + ' corretas')), h('div', h('b', nf(cfg.pass * 100, 0) + '%'), h('span', 'nota de corte')), h('div', h('b', nf(rec.s / 60, 0) + ' min'), h('span', 'tempo'))), Object.keys(by).length > 1 && h('div.tw', h('table', h('thead', h('tr', h('th', 'Módulo'), h('th', 'Acertos'))), h('tbody', Object.entries(by).map(([m, b]) => h('tr', h('td', h('a', { href: '#/m/' + m }, (PA.mod(m) || { title: 'Cálculo aplicado' }).title)), h('td', b[0] + '/' + b[1])))))), h('p.muted', pass ? 'Revise abaixo o que errou: cada questão agora mostra a correção completa.' : 'As questões erradas entraram na sua fila de revisão. Leia as correções abaixo e refaça quando estiver pronto.'), cfg.after && cfg.after(rec, pass))); res.scrollIntoView({ block: 'center' }); } }, 'Entregar avaliação');
    el.append(h('div.row', { style: 'position:sticky;top:54px;background:var(--bg);padding:10px 0;z-index:5' }, h('div.bar', { style: 'flex:1' }, bar), st), res, box, h('div.row', { style: 'margin-top:18px' }, go)); upd();
  }
  PA.quiz = { render, list, exam, TN, shuf };
})(typeof globalThis !== 'undefined' ? globalThis : this);
