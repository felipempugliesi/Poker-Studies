/* Poker Academy — registro de conteúdo, utilitários de DOM, renderizador de texto, cartas, matriz e gráficos. */
(function (g) {
  'use strict';
  const PA = g.PA = g.PA || {};
  /* ---------- registro ---------- */
  PA.modules = []; PA.chapters = {}; PA.tools = {}; PA.questions = {}; PA.charts = {}; PA.handLib = []; PA.library = []; PA.glossary = [];
  PA.module = m => { m.chapters = []; PA.modules.push(m); PA.modules.sort((a, b) => a.n - b.n); return m; };
  PA.mod = id => PA.modules.find(m => m.id === id);
  PA.chapter = c => { const m = PA.mod(c.m); c.quiz = (c.quiz || []).map((q, i) => reg(q, c.id + '.' + (i + 1), c.m, c.id)); m.chapters.push(c.id); PA.chapters[c.id] = c; };
  PA.exam = (mid, qs) => { const m = PA.mod(mid); m.examQ = (m.examQ || []).concat(qs.map((q, i) => reg(q, mid + '.x' + (i + 1), mid, null))); };
  function reg(q, id, m, ch) { q.id = id; q.m = m; q.ch = ch; PA.questions[id] = q; return q; }
  PA.tool = t => { PA.tools[t.id] = t; };

  /* ---------- DOM ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function h(tag, at, ...kids) {
    const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
    if (at && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { kids.unshift(at); at = null; }
    for (const k in at || {}) { const v = at[k]; if (v === null || v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else if (k === 'cls') e.className += ' ' + v; else if (k === 'style') e.style.cssText = v; else if (k in e && k !== 'list' && k !== 'form') e[k] = v; else e.setAttribute(k, v); }
    for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : String(c));
    return e;
  }
  const nf = (x, d) => { if (x === Infinity) return '∞'; if (x === -Infinity) return '−∞'; if (x === null || x === undefined || isNaN(x)) return '—'; d = d === undefined ? 2 : d; const r = Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x; return r.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: d }).replace('-', '−'); };
  const pct = (x, d) => nf(100 * x, d === undefined ? 1 : d) + '%';
  const sgn = (x, d) => (x > 0 ? '+' : '') + nf(x, d);

  /* ---------- cartas ---------- */
  const SY = { s: '♠', h: '♥', d: '♦', c: '♣' }, SN = { s: 'espadas', h: 'copas', d: 'ouros', c: 'paus' };
  const cardHTML = s => s === 'xx' ? '<span class="pc x" aria-label="carta oculta">?</span>' : `<span class="pc ${s[1]}" role="img" aria-label="${s[0] === 'T' ? '10' : s[0]} de ${SN[s[1]]}">${s[0] === 'T' ? '10' : s[0]}<i>${SY[s[1]]}</i></span>`;
  const cardsHTML = str => '<span class="nw">' + String(str).trim().split(/\s+/).map(cardHTML).join('') + '</span>';
  const cardsOf = arr => cardsHTML(arr.map(c => c < 0 ? 'xx' : PA.cards.cardStr(c)).join(' '));

  /* ---------- texto → HTML ----------
     $..$ e $$..$$ = matemática (\$ = cifrão literal) · [Ah Kd] = cartas · [[id|texto]] = link interno
     **negrito** *itálico* · ::: tipo Título … ::: caixas · @tool id · @range id · @chart id · tabelas | listas */
  let slot = [], errs = PA.mathErrors = [];
  function tex(src, disp) { try { return g.katex ? g.katex.renderToString(src, { displayMode: disp, throwOnError: true, strict: false }) : esc(src); } catch (e) { errs.push(src + ' → ' + e.message); return '<code>' + esc(src) + '</code>'; } }
  const hold = x => { slot.push(x); return '\u0001' + (slot.length - 1) + '\u0002'; };
  function inline(s) {
    s = s.replace(/\\\$/g, '\u0003');
    s = s.replace(/\$([^$]+?)\$/g, (_, m) => hold(tex(m.replace(/\u0003/g, '\\$'), false)));
    s = s.replace(/`([^`]+)`/g, (_, m) => hold('<code>' + esc(m) + '</code>'));
    s = s.replace(/\[((?:[2-9TJQKA][shdc]|xx)(?: (?:[2-9TJQKA][shdc]|xx))*)\]/g, (_, m) => hold(cardsHTML(m)));
    s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, id, t) => hold(`<a href="${PA.href(id)}">${esc(t)}</a>`)).replace(/\[\[([^\]|]+)\]\]/g, (_, id) => hold(`<a href="${PA.href(id)}">${esc(PA.titleOf(id))}</a>`));
    s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, t, u) => hold(`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`));
    s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0003/g, '$');
  }
  const unhold = s => { let p; do { p = s; s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => slot[+i]); } while (s !== p); return s; };
  PA.href = id => PA.chapters[id] ? '#/c/' + id : PA.tools[id] ? '#/t/' + id : PA.mod(id) ? '#/m/' + id : id.startsWith('hand:') ? '#/hands/' + id.slice(5) : '#/' + id;
  PA.titleOf = id => (PA.chapters[id] || {}).title || (PA.tools[id] || {}).name || (PA.mod(id) || {}).title || id;
  const BX = { def: ['Definição', 'D'], math: ['Fundamentação matemática', '∑'], ex: ['Exemplo', 'E'], err: ['Erro comum', '!'], warn: ['Atenção', '!'], tip: ['Na prática', '→'], int: ['Intuição', 'i'], ok: ['Decisão correta', '✓'], no: ['Decisão incorreta', '×'], src: ['Fonte e premissas', 'F'], ill: ['Exemplo didático', 'E'], gto: ['Equilíbrio (teoria)', 'G'], exp: ['Ajuste exploratório', 'X'] };
  let hid = 0;
  function blocks(lines) {
    const out = []; let i = 0;
    const isB = l => /^(#{2,4} |[-*] |\d+\. |\||:::|@\w|\$\$)/.test(l);
    while (i < lines.length) {
      let l = lines[i];
      if (!l.trim()) { i++; continue; }
      let m;
      if ((m = l.match(/^:::\s*(\w+)\s*(.*)$/))) {
        const body = []; let d = 1; i++; while (i < lines.length) { if (/^:::\s*\w+/.test(lines[i])) d++; else if (/^:::\s*$/.test(lines[i]) && --d === 0) break; body.push(lines[i++]); } i++;
        const [k, ttl] = [m[1], m[2]];
        if (k === 'solved' || k === 'more') out.push(`<details class="box"><summary>${inline(ttl || 'Exercício resolvido')}</summary>${blocks(body)}</details>`);
        else { const b = BX[k] || ['', '•']; const c = { no: 'err', tip: 'ex', int: 'ex', ill: 'ex', gto: 'math', exp: 'warn' }[k] || k; out.push(`<div class="box b-${c}"><div class="bt" data-i="${b[1]}">${inline(ttl || b[0])}</div>${blocks(body)}</div>`); }
        continue;
      }
      if ((m = l.match(/^@(\w+)\s+(\S+)\s*(.*)$/))) { out.push(`<div data-emb="${m[1]}" data-id="${esc(m[2])}" data-arg="${esc(m[3])}"></div>`); i++; continue; }
      if ((m = l.match(/^(#{2,4}) (.+)$/))) { const n = m[1].length; out.push(`<h${n} id="s${++hid}">${inline(m[2])}</h${n}>`); i++; continue; }
      if (l.startsWith('$$')) { let s = l.slice(2); while (!s.trimEnd().endsWith('$$') && i + 1 < lines.length) s += '\n' + lines[++i]; i++; out.push(hold(tex(s.trimEnd().replace(/\$\$$/, ''), true))); continue; }
      if (l.startsWith('|')) {
        const rows = []; while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++].trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim()));
        const hd = rows[1] && rows[1].every(x => /^:?-+:?$/.test(x)); const bd = hd ? rows.slice(2) : rows;
        out.push('<div class="tw"><table>' + (hd ? '<thead><tr>' + rows[0].map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead>' : '') + '<tbody>' + bd.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'); continue;
      }
      if ((m = l.match(/^(?:[-*]|\d+\.) /))) {
        const ol = /^\d/.test(l), it = []; while (i < lines.length && (/^(?:[-*]|\d+\.) /.test(lines[i]) || /^ {2,}\S/.test(lines[i]))) { if (/^ {2,}/.test(lines[i])) it[it.length - 1].push(lines[i].trim()); else it.push([lines[i].replace(/^(?:[-*]|\d+\.) /, '')]); i++; }
        out.push((ol ? '<ol>' : '<ul>') + it.map(x => { const sub = x.slice(1); return '<li>' + inline(x[0]) + (sub.length ? (/^(?:[-*]|\d+\.) /.test(sub[0]) ? blocks(sub) : ' ' + inline(sub.join(' '))) : '') + '</li>'; }).join('') + (ol ? '</ol>' : '</ul>')); continue;
      }
      const p = [l]; i++; while (i < lines.length && lines[i].trim() && !isB(lines[i])) p.push(lines[i++]);
      out.push('<p>' + inline(p.join(' ')) + '</p>');
    }
    return out.join('\n');
  }
  function md(src) { const keep = slot; slot = []; const r = unhold(blocks(String(src).replace(/\r/g, '').split('\n'))); slot = keep; return r; }
  const mdi = src => { const keep = slot; slot = []; const r = unhold(inline(String(src))); slot = keep; return r; };
  const plain = src => String(src).replace(/^@.*$/gm, ' ').replace(/^:::\s*\w*/gm, ' ').replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/\\(?:frac|text|cdot|times|sum|left|right|quad|approx|begin|end|binom|sqrt)\b/g, ' ').replace(/[$*#|{}\\`_^]/g, ' ').replace(/\s+/g, ' ');
  /* ativa blocos embutidos */
  function hydrate(root) {
    root.querySelectorAll('[data-emb]').forEach(e => { const { emb, id, arg } = e.dataset; e.removeAttribute('data-emb');
      const args = {}; (arg || '').split(/\s+/).forEach(x => { const m = x.match(/^(\w+)=(.*)$/); if (m) args[m[1]] = isNaN(+m[2]) ? m[2].replace(/_/g, ' ') : +m[2]; });
      try { if (emb === 'tool') PA.mountTool(e, id, args); else if (emb === 'range') PA.mountRange(e, id, args); else if (emb === 'chart') PA.mountChart(e, id, args); else throw new Error('bloco ' + emb); } catch (x) { console.error(x); e.innerHTML = '<div class="verd r">Não foi possível carregar “' + esc(id) + '”: ' + esc(x.message) + '</div>'; } });
    return root;
  }

  /* ---------- ferramentas ---------- */
  PA.mountTool = (el, id, args) => {
    const t = PA.tools[id]; if (!t) throw new Error('ferramenta inexistente');
    const body = h('div.tbd'), box = h('section.tool', { 'aria-label': t.name }, h('div.th', location.hash === '#/t/' + id ? h('span', { style: 'flex:1' }) : h('h3', t.name), h('span.tag', { cls: t.est ? 'y' : 'g' }, t.est || 'cálculo exato'), location.hash !== '#/t/' + id && h('a.btn.sm', { href: '#/t/' + id }, 'Abrir ferramenta')), body);
    el.replaceChildren(box); t.render(body, args || {});
  };
  const num = v => { let s = String(v).trim().replace(/\s|%/g, '').replace('−', '-'); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); return /^-?\d*\.?\d+$|^-?\d+\.$/.test(s) ? parseFloat(s) : NaN; };
  function field(d, on) {
    let inp; const dflt = d.v;
    if (d.o) { inp = h('select', { onchange: on }, d.o.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return h('option', { value: v }, l); })); inp.value = dflt; }
    else if (d.area) { inp = h('textarea', { oninput: on, spellcheck: false }); inp.value = dflt; }
    else { inp = h('input', { type: 'text', inputMode: d.text ? 'text' : 'decimal', oninput: on, spellcheck: false, autocomplete: 'off' }); inp.value = d.text ? dflt : String(dflt).replace('.', ','); }
    return { el: h('label.fld', { cls: d.wide || d.area ? 'wide' : '' }, h('span', d.l + (d.u ? ' (' + d.u + ')' : '')), inp), get: () => d.o || d.text || d.area ? inp.value : num(inp.value), set: v => { inp.value = d.text || d.o ? v : String(v).replace('.', ','); }, inp };
  }
  /* Calculadora declarativa. compute(v) → {out:[[valor,rótulo]], verdict:[cls,texto], steps:'md', chart:{…}, html} ou lança Error com mensagem */
  PA.calc = t => { t.render = (el, args) => {
    const f = {}, res = h('div', { 'aria-live': 'polite' }); let ch = null, tm = 0;
    const run = () => { let r; const v = {}; for (const d of t.inputs) { v[d.k] = f[d.k].get(); }
      try { for (const d of t.inputs) if (!d.o && !d.text && !d.area) { const x = v[d.k]; if (isNaN(x)) throw new Error('Preencha “' + d.l + '” com um número.'); if (d.min !== undefined && x < d.min) throw new Error('“' + d.l + '” deve ser no mínimo ' + nf(d.min) + '.'); if (d.max !== undefined && x > d.max) throw new Error('“' + d.l + '” deve ser no máximo ' + nf(d.max) + '.'); } r = t.compute(v); }
      catch (e) { if (ch) { ch.destroy(); ch = null; } res.replaceChildren(h('div.verd.y', e.message)); return; }
      if (ch) { ch.destroy(); ch = null; } res.replaceChildren();
      if (r.out) res.append(h('div.out', r.out.map(([a, b]) => h('div', h('b', a), h('span', { html: mdi(b) })))));
      if (r.verdict) res.append(h('div.verd', { cls: r.verdict[0], html: mdi(r.verdict[1]) }));
      if (r.node) res.append(r.node);
      if (r.chart) { const c = h('div.ch'); res.append(c); ch = chart(c, r.chart); }
      if (r.steps) res.append(h('div.steps', { html: md(r.steps) }));
    };
    const deb = () => { clearTimeout(tm); tm = setTimeout(run, t.slow ? 350 : 60); };
    const fl = h('div.flds', t.inputs.map(d => { const x = Object.assign({}, d); if (args[d.k] !== undefined) x.v = args[d.k]; f[d.k] = field(x, deb); return f[d.k].el; }));
    if (t.intro) el.append(h('p.muted', { html: mdi(t.intro) })); el.append(fl, res); if (t.slow) { res.append(h('p.muted', 'Calculando…')); setTimeout(run, 30); } else run();
  }; PA.tool(t); };

  /* ---------- matriz 13x13 ---------- */
  const ACT = { raise: ['Raise', 'var(--raise)', 'R'], '3bet': ['3-bet', 'var(--raise)', '3'], '4bet': ['4-bet', 'var(--raise)', '4'], call: ['Call', 'var(--call)', 'C'], limp: ['Limp', 'var(--limp)', 'L'], allin: ['All-in', 'var(--allin)', 'A'], bet: ['Aposta', 'var(--raise)', 'B'], sel: ['No range', 'var(--felt)', ''] };
  /* acts: {raise:Float64Array(169), call:…}. onpick(i): interação; tip(i): texto */
  function matrix(acts, o) {
    o = o || {}; const el = h('div.mx', { role: 'grid', 'aria-label': o.label || 'Matriz de 169 mãos iniciais' }), cells = [], K = Object.keys(acts);
    const paint = i => { const c = cells[i]; let acc = 0; const st = [], tx = []; for (const k of K) { const v = Math.min(1 - acc, acts[k][i]); if (v > 0.004) { st.push(`${ACT[k][1]} ${acc * 100}% ${(acc + v) * 100}%`); acc += v; tx.push(ACT[k][0] + ' ' + nf(v * 100, 0) + '%'); } } c.classList.toggle('on', acc > 0.3); c.style.background = acc > 0.004 ? `linear-gradient(90deg,${st.join(',')},var(--foldc) ${acc * 100}%)` : ''; c.title = PA.cards.classes[i] + ' · ' + PA.cards.classCombos[i] + ' combos · ' + (tx.join(', ') || 'fold') + (o.tip ? ' · ' + o.tip(i) : ''); };
    for (let i = 0; i < 169; i++) { const c = h(o.onpick ? 'button' : 'div', { type: o.onpick ? 'button' : null }, PA.cards.classes[i]); if (i % 14 === 0) c.classList.add('pr'); cells.push(c); el.append(c); paint(i); if (o.onpick && !o.drag) c.addEventListener('click', () => o.onpick(i)); }
    if (o.drag) { let on = null; const at = e => { const x = document.elementFromPoint(e.clientX, e.clientY); return cells.indexOf(x); }; el.style.touchAction = 'none'; el.addEventListener('pointerdown', e => { const i = at(e); if (i < 0) return; on = o.drag(i, null); paint(i); e.preventDefault(); }); el.addEventListener('pointermove', e => { if (on === null) return; const i = at(e); if (i >= 0) { o.drag(i, on); paint(i); } }); addEventListener('pointerup', () => { if (on !== null) { on = null; if (o.ondone) o.ondone(); } }); }
    return { el, cells, paint, repaint: () => { for (let i = 0; i < 169; i++) paint(i); } };
  }
  const legend = acts => h('div.lg', Object.keys(acts).map(k => h('span', h('i', { style: 'background:' + ACT[k][1] }), ACT[k][0] + ' ' + nf(PA.cards.rangePct(acts[k]), 1) + '%')), h('span', h('i', { style: 'background:var(--foldc);border:1px solid var(--line2)' }), 'Fold'));

  /* ---------- gráficos ---------- */
  const PAL = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23'];
  function chart(el, c) {
    if (!g.Chart) { el.textContent = 'Biblioteca de gráficos indisponível.'; return { destroy() { } }; }
    const D = g.Chart.defaults; D.color = '#a9b4ae'; D.borderColor = '#25302c'; D.font.family = 'Inter, system-ui, sans-serif'; D.font.size = 12.5; D.animation = false; D.locale = 'pt-BR';
    const cv = h('canvas', { role: 'img', 'aria-label': c.title || 'gráfico' }); el.append(cv);
    const line = c.type !== 'bar';
    const ds = c.series.map((s, i) => Object.assign({ label: s.l, data: s.d, borderColor: s.c || PAL[i % 6], backgroundColor: s.c || PAL[i % 6], borderWidth: line ? s.w || 2 : 0, pointRadius: s.pts ? 4 : 0, pointHoverRadius: 5, tension: 0, borderRadius: 4, maxBarThickness: 46, categoryPercentage: .82, barPercentage: .92 }, s.dash ? { borderDash: s.dash } : {}, s.fill ? { fill: true, backgroundColor: (s.c || PAL[i]) + '22' } : {}, s.x || {}));
    const ax = (t, o) => Object.assign({ title: { display: !!t, text: t }, grid: { color: '#25302c' }, border: { display: false } }, o || {});
    const F = c.fmt || (x => nf(x, 2));
    return new g.Chart(cv, { type: line ? 'line' : 'bar', data: { labels: c.labels, datasets: ds }, options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { display: c.legend !== false && c.series.filter(s => s.l).length > 1, labels: { usePointStyle: true, pointStyle: line ? 'line' : 'rectRounded', filter: x => !!x.text } }, title: { display: !!c.title, text: c.title, align: 'start', color: '#e9ece8', font: { size: 14, weight: 600 }, padding: { bottom: 12 } }, tooltip: { filter: x => !!x.dataset.label || c.series.length === 1, callbacks: { title: x => (c.x ? c.x + ': ' : '') + (c.type === 'bar' || !c.linear ? x[0].label : nf(x[0].parsed.x, 2)), label: x => (x.dataset.label ? x.dataset.label + ': ' : '') + F(x.parsed.y) } } }, scales: { x: ax(c.x, c.linear ? { type: 'linear', min: c.xmin, max: c.xmax } : { ticks: { maxTicksLimit: 12, autoSkip: true } }), y: ax(c.y, { min: c.ymin, max: c.ymax, ticks: { callback: v => F(v) } }) } } });
  }
  PA.mountChart = (el, id, args) => { const f = PA.charts[id]; if (!f) throw new Error('gráfico inexistente'); const d = h('div.tool', h('div.tbd')), b = d.firstChild, c = h('div.ch'); const spec = f(args || {}); b.append(c); if (spec.note) b.append(h('p.muted.sm', { html: mdi(spec.note) })); el.replaceChildren(d); chart(c, spec); };

  PA.ui = { h, esc, nf, pct, sgn, md, mdi, plain, hydrate, field, num, matrix, legend, ACT, chart, PAL, cardsHTML, cardsOf, cardHTML };
})(typeof globalThis !== 'undefined' ? globalThis : this);
