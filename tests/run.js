/* node tests/run.js — testa o motor matemático e a integridade do conteúdo. */
const PA = require('./load.js'); require('./casos.js'); const r = PA.runTests(); let bad = 0;
for (const t of r) { if (!t.ok) bad++; console.log((t.ok ? 'ok   ' : 'FALHA') + ' ' + t.n + ' | obtido ' + t.g + ' | esperado ' + t.e); }
console.log(`\n${r.length - bad}/${r.length} testes passaram`); process.exit(bad ? 1 : 0);
