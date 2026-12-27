/* node tools-dev/build-standalone.js — gera poker-academy-completo.html: a plataforma inteira em um único arquivo (ideal para celular). */
const fs = require('fs'), path = require('path'), R = path.resolve(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f));
let h = rd('index.html').toString();
const css = f => rd(f).toString().replace(/url\(([^)'"]+\.woff2)\)/g, (_, u) => `url(data:font/woff2;base64,${rd(path.join(path.dirname(f), u)).toString('base64')})`);
h = h.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => `<style>${css(f)}</style>`);
h = h.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>${rd(f).toString().replace(/<\/script/gi, '<\\/script')}</script>`);
h = h.replace('</title>', '</title>\n<meta name="claude:search" content="Curso completo de poker Texas Hold\'em No-Limit em português, com foco em torneios MTT. O estudante lê capítulos, responde exercícios e usa calculadoras e simuladores de pot odds, ranges, push/fold, ICM e PKO. Tema escuro com verde de mesa e dourado. Também: academia de poker, treinador de poker, calculadora de ICM.">\n<script>window.PA_UNICO = true;</script>');
if (/(src|href)="(js|css|vendor|tests)\//.test(h)) throw new Error('sobrou referência externa');
fs.writeFileSync(path.join(R, 'poker-academy-completo.html'), h); console.log((h.length / 1e6).toFixed(2) + ' MB');
