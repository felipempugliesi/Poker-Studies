/* Poker Academy — ranges pré-flop.
   ATENÇÃO: são EXEMPLOS DIDÁTICOS construídos para ensinar estrutura (como posição e stack movem o range),
   não saídas de solver. Premissas: MTT 9-max, com ante de 1 BB por mesa, cEV (sem ICM), oponentes competentes.
   Ranges de all-in (≤ 15 BB) NÃO ficam aqui: são calculados pelo solver push/fold da própria plataforma. */
(function (g) {
  'use strict';
  const PA = g.PA; const POS = ['UTG', 'UTG+1', 'UTG+2', 'LJ', 'HJ', 'CO', 'BTN', 'SB', 'BB'];
  const RFI = {
    100: {
      'UTG': '66+, A3s+, KTs+, QTs+, JTs, T9s, AJo+, KQo',
      'UTG+1': '55+, A2s+, KTs+, QTs+, J9s+, T9s, 98s, AJo+, KQo',
      'UTG+2': '44+, A2s+, K9s+, Q9s+, J9s+, T9s, 98s, 87s, ATo+, KQo',
      'LJ': '33+, A2s+, K8s+, Q9s+, J9s+, T8s+, 98s, 87s, 76s, ATo+, KJo+, QJo',
      'HJ': '22+, A2s+, K6s+, Q8s+, J8s+, T8s+, 97s+, 87s, 76s, 65s, A9o+, KTo+, QTo+, JTo',
      'CO': '22+, A2s+, K3s+, Q5s+, J7s+, T7s+, 96s+, 86s+, 75s+, 65s, 54s, A7o+, A5o, K9o+, QTo+, JTo',
      'BTN': '22+, A2s+, K2s+, Q2s+, J4s+, T6s+, 95s+, 85s+, 74s+, 64s+, 53s+, 43s, A2o+, K7o+, Q8o+, J8o+, T8o+, 98o'
    },
    40: {
      'UTG': '66+, A4s+, KTs+, QTs+, JTs, T9s, AJo+, KQo',
      'UTG+1': '55+, A3s+, KTs+, QTs+, JTs, T9s, AJo+, KQo',
      'UTG+2': '55+, A2s+, K9s+, QTs+, J9s+, T9s, 98s, ATo+, KQo',
      'LJ': '44+, A2s+, K8s+, Q9s+, J9s+, T9s, 98s, 87s, ATo+, KJo+, QJo',
      'HJ': '33+, A2s+, K6s+, Q8s+, J8s+, T8s+, 98s, 87s, 76s, A9o+, KTo+, QJo',
      'CO': '22+, A2s+, K4s+, Q6s+, J7s+, T7s+, 97s+, 86s+, 76s, 65s, A7o+, A5o, K9o+, QTo+, JTo',
      'BTN': '22+, A2s+, K2s+, Q3s+, J5s+, T6s+, 96s+, 85s+, 75s+, 64s+, 54s, A2o+, K7o+, Q8o+, J8o+, T8o+, 98o'
    },
    25: {
      'UTG': '77+, A5s+, KTs+, QTs+, JTs, AJo+, KQo',
      'UTG+1': '66+, A4s+, KTs+, QTs+, JTs, AJo+, KQo',
      'UTG+2': '66+, A3s+, K9s+, QTs+, JTs, T9s, ATo+, KQo',
      'LJ': '55+, A2s+, K9s+, Q9s+, J9s+, T9s, ATo+, KJo+, QJo',
      'HJ': '44+, A2s+, K7s+, Q9s+, J9s+, T8s+, 98s, A9o+, KTo+, QJo',
      'CO': '22+, A2s+, K5s+, Q8s+, J8s+, T8s+, 97s+, 87s, 76s, A7o+, A5o, KTo+, QTo+, JTo',
      'BTN': '22+, A2s+, K2s+, Q5s+, J7s+, T7s+, 96s+, 86s+, 76s, 65s, A2o+, K8o+, Q9o+, J9o+, T9o'
    }
  };
  /* Outras situações: ações com notação de range; pesos com ":" */
  const SPOT = {
    'sb-100': { g: 'SB contra BB', n: 'SB first-in', bb: 100, vs: 'BB ainda age', a: { raise: 'TT+, A9s+, A5s-A2s, K9s+, Q9s+, J9s+, T8s+, 97s+, 87s, 76s, 65s, ATo+, KJo+, A5o-A2o, K5o, Q7o, J7o, T7o, 97o', limp: '99-22, A8s-A6s, K8s-K2s, Q8s-Q2s, J8s-J2s, T7s-T3s, 96s-94s, 86s-84s, 75s-74s, 64s-63s, 54s, 53s, 43s, A9o-A6o, KTo-K6o, QJo-Q8o, JTo-J8o, T9o-T8o, 98o, 87o, 76o' }, w: 'Com ante e apenas um adversário, quase metade do pote já está na mesa: o SB participa com muitas mãos, mas jogará **fora de posição** o resto da mão. Limpar parte do range controla o tamanho do pote e evita ser punido por 3-bets; o raise fica com valor e com mãos ruins demais para limpar, mas com blockers.', x: 'Contra BB que folda demais ao raise, troque limps por raises. Contra BB que ataca todo limp, limpe também mãos fortes para dar limp-raise.' },
    'sb-25': { g: 'SB contra BB', n: 'SB first-in', bb: 25, vs: 'BB ainda age', a: { raise: 'TT+, ATs+, KJs+, QTs+, AJo+, KQo, A4o-A2o, K6o-K4o, Q7o, J7o', limp: 'A9s-A6s, KTs-K2s, Q9s-Q4s, J8s-J5s, T7s+, 96s+, 86s+, 75s+, 65s, 54s, KJo-K7o, QJo-Q8o, JTo-J8o, T8o+, 98o, 87o', allin: '99-22, A5s-A2s, J9s, ATo-A5o' }, w: 'Com 25 BB surgem os all-ins diretos com pares pequenos e ases médios: têm boa equity quando pagos, detestam ver flops fora de posição e ganham muito quando o BB desiste.', x: 'Se o BB paga all-ins de forma apertada, amplie os shoves; se paga largo, desloque os ases fracos para limp ou fold.' },
    'bbvbtn-100': { g: 'Defesa do BB', n: 'BB contra open do BTN (2,5 BB)', bb: 100, vs: 'BTN abre ~50%', a: { '3bet': 'TT+, AJs+, KTs+, QTs+, JTs, AQo+, A5s-A2s:0.5, K6s:0.5, Q7s:0.5, T7s:0.5, 97s:0.5, 86s:0.5, 75s:0.5, A5o:0.5, K9o:0.35, KQo:0.5', call: '99-22, ATs-A6s, A5s-A2s:0.5, K9s-K7s, K6s:0.5, K5s-K2s, Q9s-Q8s, Q7s:0.5, Q6s-Q2s, J9s-J5s, T9s-T8s, T7s:0.5, T6s, 98s, 97s:0.5, 96s-95s, 87s, 86s:0.5, 85s, 76s, 75s:0.5, 74s, 65s, 64s, 54s, 53s, 43s, AJo-A6o, A5o:0.5, A4o-A2o, KQo:0.5, KJo-KTo, K9o:0.65, K8o-K7o, Q9o+, J9o+, T8o+, 98o, 87o' }, w: 'O BB já tem 1 BB no pote e fecha a ação: precisa de pouca equity bruta para pagar. A defesa é larga, mas a **realização de equity** fora de posição elimina as piores offsuit.', x: 'Contra BTN que abre demais e folda a 3-bets, aumente a frequência de 3-bet como blefe. Contra open muito apertado, corte as offsuit marginais.' },
    'bbvbtn-25': { g: 'Defesa do BB', n: 'BB contra open do BTN (2 BB)', bb: 25, vs: 'BTN abre ~42%', a: { allin: '99-22, AJs-A7s, A5s-A4s, KTs+:0.6, QTs+:0.5, AQo-A8o, KQo:0.7', '3bet': 'TT+, AQs+, AKo', call: 'A6s, A3s-A2s, KTs+:0.4, K9s-K2s, QTs+:0.5, Q9s-Q2s, J4s+, T5s+, 95s+, 85s+, 74s+, 64s+, 53s+, 43s, A7o-A2o, KQo:0.3, KJo-K5o, Q7o+, J7o+, T7o+, 97o+, 87o, 76o' }, w: 'Aqui aparece o **reshove**: com 25 BB, o all-in sobre um min-raise arrisca 24 BB para ganhar cerca de 4,5 BB, e funciona porque o BTN abre muitas mãos que não aguentam pagar. Mãos com blocker de ás e pares médios são as melhores candidatas.', x: 'Contra BTN que abre pouco ou nunca folda, o reshove leve perde a fold equity: reduza para mãos que dominam o range de call.' },
    'bbvutg-40': { g: 'Defesa do BB', n: 'BB contra open do UTG (2,2 BB)', bb: 40, vs: 'UTG abre ~15%', a: { '3bet': 'QQ+, AKs, AKo:0.6, A5s:0.5, A4s:0.5', call: 'JJ-22, AQs-A6s, A5s-A4s:0.5, A3s-A2s, K7s+, Q8s+, J8s+, T8s+, 97s+, 86s+, 76s, 65s, 54s, AKo:0.4, AQo-ATo, KJo+, QJo' }, w: 'O range do UTG é forte: a 3-bet fica quase só com valor e poucos blefes com blocker de ás. As suited continuam pagando pelo preço; as offsuit dominadas (A9o, KTo) viram fold.', x: 'Contra UTG recreativo que abre largo, trate como open de posição média e amplie valor na 3-bet (JJ, TT, AQ).' },
    '3btnvco-100': { g: '3-bet em posição', n: 'BTN contra open do CO (2,5 BB)', bb: 100, vs: 'CO abre ~34%', a: { '3bet': 'TT+, AQs+, KJs+:0.5, A5s-A3s:0.6, AQo+, KTs:0.4, QTs:0.3, J9s:0.3, 97s:0.3, 86s:0.3, KJo:0.3, AJo:0.4', call: '99-22, AJs-A6s, A5s-A3s:0.4, A2s, KJs+:0.5, KTs:0.6, K9s, QTs:0.7, QJs, Q9s, JTs, J9s:0.7, T8s+, 98s, 97s:0.4, 87s, 76s, 65s, 54s, AJo:0.6, KQo' }, w: 'Em posição e com 100 BB, o call tem muito valor (implied odds e realização de equity alta). A 3-bet é **polarizada**: valor + suited com blocker que perderiam pouco ao foldar para uma 4-bet.', x: 'CO que folda muito a 3-bet: aumente os blefes. CO que paga tudo: troque os blefes por valor linear (AJs, KQs, 99).' },
    '3btnvco-25': { g: '3-bet em posição', n: 'BTN contra open do CO (2 BB)', bb: 25, vs: 'CO abre ~29%', a: { allin: '99-55, AJs-A9s, A5s:0.5, KQs:0.6, AQo-AJo, ATo:0.5', '3bet': 'TT+, AQs+, AKo', call: '44-22:0.4, A8s-A6s, KJs:0.6, KTs:0.6, KQs:0.4, K9s, QTs+, JTs, T9s, 98s:0.5, KQo' }, w: 'Com 25 BB a 3-bet pequena com mãos fortes induz o all-in do CO; mãos boas que não querem ver flop fazem reshove direto.', x: 'Se os blinds adoram dar squeeze, reduza calls especulativos.' },
    '3sbvbtn-40': { g: '3-bet em posição', n: 'SB contra open do BTN (2,2 BB)', bb: 40, vs: 'BTN abre ~48%', a: { '3bet': '88+, A9s+, A5s-A4s, KTs+, QTs+, JTs, T9s:0.5, AJo+, KQo, ATo:0.5, A5o:0.4, K9s:0.5, 76s:0.3', call: '77-44:0.5, A8s-A6s:0.5, K9s:0.5, T9s:0.5, 98s:0.5, 87s:0.4, KJo:0.4' }, w: 'O SB joga fora de posição e não fecha a ação (o BB pode dar squeeze): prefere 3-bet ou fold, com range mais **linear**.', x: 'BB passivo permite mais calls. BTN que nunca folda a 3-bet pede só valor.' },
    'cov3b-100': { g: 'Contra 3-bet', n: 'CO enfrenta 3-bet do BTN (7,5 BB)', bb: 100, vs: 'BTN 3-beta ~10%', a: { '4bet': 'QQ+, AKs, AKo, A5s:0.5, A4s:0.4, JJ:0.3, KJs:0.2', call: 'JJ:0.7, TT-66, AQs-ATs, A5s:0.5, KTs+, KJs:0.6, QTs+, JTs, T9s, 98s, 87s:0.5, AQo:0.7' }, w: 'A 4-bet usa valor (que quer 100 BB no meio) e blefes com blocker de ás. Pagar fora de posição exige mãos que flopam bem: suited conectadas e pares.', x: 'Contra 3-bet apertada (só QQ+/AK), folde AQo e TT-66 sem odds e não faça 4-bet de blefe.' },
    'btnv3b-25': { g: 'Contra 3-bet', n: 'BTN enfrenta all-in do BB (25 BB)', bb: 25, vs: 'BB reshova ~12%', a: { call: '33+, A9s+, A9o+, KQs' }, w: 'Preço: pagar 23 para disputar um pote final de 51,5 BB exige 44,7% de equity contra o range de reshove do BB. Esta lista foi **calculada** pela plataforma: são exatamente as mãos com equity acima do corte contra o range didático de reshove do gráfico “BB contra open do BTN (2 BB)”.', x: 'BB apertado: corte pares pequenos, KTs e ases fracos. Bolha/ICM: exija vários pontos de equity a mais.' }
  };
  const get = (pos, bb) => PA.cards.parseRange(RFI[bb][pos]);
  const spotActs = k => { const o = {}; for (const a in SPOT[k].a) o[a] = PA.cards.parseRange(SPOT[k].a[a]); return o; };
  PA.ranges = { POS, RFI, SPOT, get, spotActs };
  if (typeof module !== 'undefined') module.exports = PA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
