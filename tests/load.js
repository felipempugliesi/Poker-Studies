/* Carrega o motor no Node para os testes. */
require('../js/data/eq169.js');
for (const f of ['cards', 'math', 'equity', 'icm', 'pushfold', 'river', 'tourney']) require('../js/engine/' + f + '.js');
module.exports = globalThis.PA;
