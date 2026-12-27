(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm8', n: 8, lv: 2, title: 'Estratégia por Profundidade de Stack', short: 'De 100 BB a 1 BB: cinco jogos diferentes.', intro: 'A mesma mão, na mesma posição, pede jogadas diferentes com 80, 30 e 8 BB. Este é o módulo que mais separa jogadores de cash de jogadores de torneio. As faixas são referências didáticas: a estratégia muda de forma contínua, não em degraus.', tools: ['stackbb', 'stackef', 'pushfold', 'ranges-pf', 'reshove', 'allin-trainer'] });

  PA.chapter({ id: 'stack-base', m: 'm8', title: 'Stack efetivo e a escada de profundidades', min: 16, lv: 2,
    goals: ['Identificar o stack efetivo em qualquer mesa.', 'Prever quais conceitos ganham e perdem peso em cada faixa.', 'Planejar a mão pelo número de apostas que cabem.'],
    body: String.raw`
::: def Stack efetivo
O máximo que pode ser perdido (ou ganho) entre dois jogadores: $S_{ef}=\min(S_1,S_2)$. Com vários na mão, há um stack efetivo para **cada par**.
:::

Você tem 80 BB, o BB tem 18, o SB tem 60. Abrindo do botão, está jogando 18 BB contra um e 60 contra outro. O open precisa servir aos dois: tamanho pequeno (por causa do reshove do BB) e mão com jogabilidade (por causa do SB).

::: src Um caso especial (aula 1, MIT 2016)
“Tecnicamente seu stack efetivo é 16 BB, mas só um jogador cobre você: na prática você não arrisca 16 BB contra cinco pessoas.” Ao avaliar um all-in, pondere o risco contra cada um.
:::

## Quantas apostas cabem?

| Stack inicial | O que cabe | Consequência |
|---|---|---|
| 100 BB | Raise, 3-bet, 4-bet, 5-bet; três apostas pós-flop com SPR ~17 | Jogo completo |
| 40 BB | Raise, 3-bet, all-in; três apostas de 3/4 | 4-bet é all-in |
| 25 BB | Raise, all-in; duas apostas pós-flop | Reshove |
| 15 BB | Raise e all-in, ou all-in direto | Pós-flop de uma aposta |
| 8 BB | All-in | Push/fold |

## O que muda de peso

| Conceito | 100 BB | 40 BB | 20 BB | 8 BB |
|---|---|---|---|---|
| Implied odds | Alto | Médio | Baixo | Nulo |
| Reverse implied odds | Alto | Médio | Baixo | Nulo |
| Posição pós-flop | Alto | Alto | Médio | Quase nulo |
| Fold equity pré-flop | Médio | Médio | **Alto** | Médio, caindo |
| Equity bruta | Médio | Médio | Alto | **Decisiva** |
| Blockers de ás | Médio | Alto | Alto | Alto |

::: int Uma mão, quatro valores
- [7h 6h]: 100 BB, abre do HJ. 40 BB, abre do HJ. 20 BB, fold do HJ. 12 BB no CO: all-in com EV de +0,03 BB, praticamente zero.
- [Ad 8c]: 100 BB, fold do LJ. 40 BB, abre só no CO. 12 BB no CO: all-in com EV de **+1,04 BB**.

A8o vai de mão problemática a uma das melhores candidatas.
:::

@tool ranges-pf

## Antes de cada mão

1. Quais stacks atrás de mim têm de 12 a 25 BB?
2. Quem me cobre? Quem eu cubro?
3. Com meu stack efetivo contra cada um, se eu levar 3-bet, qual meu plano?

::: err Olhar só o próprio stack
“Tenho 70 BB, posso abrir 76s.” Se os três atrás têm 14, 16 e 11 BB, você está num jogo de 15 BB, e 76s é ruim nele.
:::

::: solved Exercício resolvido: dois efetivos
Você no CO, 45 BB, [Kd Td]. BTN 90 BB, SB 11, BB 25. Efetivos: 45, 11 e 25.

Contra SB: se ele der all-in de 11, faltam 8,8 num pote de $11+2{,}2+1+1=15{,}2$: preço 36,7%. KTs tem cerca de 42% contra um range de 25%: paga. Contra BB com reshove de 25: preço $\frac{22{,}8}{25+2{,}2+0{,}5+1+22{,}8}=44\%$; KTs contra 12% tem perto de 40%: folda. Contra o BTN: jogo de 45 BB em posição ruim. **Conclusão:** abrir 2,2, pagar o SB, foldar ao BB, pagar ou foldar à 3-bet do BTN conforme o perfil.
:::
`,
    links: ['blinds-m|medidas', 'short|a faixa mais comum em MTT', 'deep|o outro extremo'],
    sum: ['O stack efetivo é por par de jogadores.', 'Menos stack: mais equity bruta e blockers, menos especulação.', 'O número de apostas que cabem define o jogo.', 'Faixas são referências, não fronteiras.'], refs: ['mit16-1', 'mit15-1', 'mit15-5'],
    quiz: [
      { t: 'num', c: 'Stack efetivo', q: 'Você tem 52 BB. Ainda na mão: um jogador com 19 e outro com 34. Quanto pode perder no máximo?', a: 34, tol: 0, u: 'BB', w: 'O maior stack que ainda disputa com você, limitado ao seu.', f: '$$\\min(52,\\max(19,34))=34$$' },
      { t: 'mc', c: 'Peso dos conceitos', q: 'De 100 para 20 BB, o que ganha **mais** importância?', o: ['Implied odds || Encolhem.', '*Fold equity pré-flop com all-in || O all-in de 20 BB é uma ameaça real e proporcional.', 'Jogar suited connectors || Dependem de stack.', 'Overbets no river || Raramente há stack.'], w: 'O reshove é a arma característica dessa faixa.' },
      { t: 'tf', c: 'Faixas de stack', a: false, q: 'Há uma diferença estratégica brusca entre ter 15,5 BB e 14,5 BB.', w: 'As faixas organizam o estudo. As frequências mudam gradualmente.', x: 'Tratar faixas como degraus leva a erros nas fronteiras.' }] });

  PA.chapter({ id: 'deep', m: 'm8', title: 'Deep stack: 100 BB ou mais', min: 18, lv: 3,
    goals: ['Escolher mãos que fazem nuts e evitar as de segunda melhor.', 'Planejar potes de três apostas.', 'Controlar o pote com mãos de um par.'],
    body: String.raw`
**Onde acontece:** primeiros níveis, fim do dia para big stacks, e poucos outros momentos de um MTT. É minoria do tempo, mas é quando recreativos distribuem fichas.

## Princípios

**1. O dinheiro grande entra com mãos grandes.** Com SPR de 17, ir all-in exige que o vilão coloque 17 potes. Quase ninguém faz isso com top pair. Se *você* faz, está atrás.

**2. Nuts valem mais que força média.** [As 5s] vence [Kd Qc] em valor real, porque o flush ao nuts leva stacks.

**3. Implied odds sustentam especulação em posição.** Set mining precisa de cerca de 15 a 20 vezes o call. Com 2,3 BB, 100 BB dão 43 vezes.

**4. Reverse implied odds punem dominadas.** KJo, QTo, A9o perdem potes de 60 BB com top pair.

## Pré-flop

- Abra 2,3 a 2,5 BB; inclua todos os pares do LJ em diante e suited connectors.
- 3-bet polarizada em posição; call mais largo.
- Contra 4-bet: não existe obrigação de ir com QQ ou AK por 150 BB contra jogadores apertados.

## Controle de pote

::: math Quantas apostas?
Top pair com kicker médio vence cerca de 2/3 do range que paga **uma** aposta, metade do que paga duas e talvez um terço do que paga três. Pela regra dos 50%, são **duas** apostas de valor. Escolha quais: flop e turn em board molhado; flop e river (com check no turn) em board seco.
:::

O check no turn em posição tem três virtudes: limita o pote, induz blefes no river e protege contra check-raise.

## Multi-street com nuts

Use o tamanho geométrico. Pote 5,5 e 97 BB atrás pedem 115% por street para colocar tudo. Na prática: 75% no flop, pote no turn e overbet no river, ou check-raise no caminho.

::: ex Set em pote profundo
[4h 4d] no BTN, UTG abre 2,3 BB, 130 BB. Flop [Ks 9c 4c], UTG aposta 2 em 6. Aumente para 7: há flush draw e KQ, AK, KJ pagam. Pote 20 no turn; [2s]: 15. Pote 50 no river; [Jh]: 45 a 60. Você ganhou mais de 80 BB contra AK. Se só pagasse o flop e o turn, ganharia 25.
:::

## Contra recreativos deep

- Isole em posição com mãos que fazem par alto **e** suited.
- Aposte grande por valor: eles são inelásticos.
- Não tente tirá-los de top pair.
- Folde quando o passivo acorda com raise no turn.

::: err Proteger aces com 100 BB como se fossem 20
AA em [9h 8h 7c] contra call, call e raise all-in de 90 BB não é obrigação. AA é um par.
:::

::: ok [Ac Ks] em [Kh 8d 5c], 120 BB, passivo faz check-raise e aposta o turn grande
Pagar o flop e foldar o turn sem melhora: contra 88, 55, K8s e raros blefes, AK tem menos de 25%.
:::

::: solved Exercício resolvido: implied odds com conectadas
[8s 7s] no CO, HJ abre 2,3, 110 BB, sozinho em posição. Flopa sequência ou flush cerca de 2,1% das vezes, dois pares ou trinca 3,4%, draw forte (8 outs ou mais) por volta de 20%, par 27%. O call de 2,3 não se paga pela chance de mão pronta no flop: paga-se pelos **draws que jogam agressivamente em posição**. Sem posição, metade dessa conta desaparece.
:::
`,
    links: ['implied|a conta', 'reverse|o risco', 'sizing|geometria', 'early|fase em que ocorre'],
    sum: ['Com SPR alto, só mãos muito fortes jogam o stack.', 'Prefira mãos que fazem nuts; evite dominadas.', 'Um par vale em geral duas apostas.', 'Contra recreativos, valor grande e poucos blefes.'], refs: ['mit16-2', 'mit15-5', 'hoh'],
    quiz: [
      { t: 'mc', c: 'Deep stack', q: '150 BB. CO abre, você no BTN. Qual mão ganha **mais** com a profundidade extra em relação a 40 BB?', o: ['[Ah Jc] || Aumentam as reverse implied odds.', '[Kc Qd] || Idem.', '*[6h 5h] || Mais implied odds em posição.', '[Tc Td] || Forte, mas mais difícil de jogar deep.'], w: 'Especulativas suited crescem com o stack.' },
      { t: 'mc', c: 'Controle de pote', q: '[Ad Jh] em [Jc 7d 3s], BTN × BB, 100 BB. Apostou 1/3 no flop. Turn [8h]. Uma linha sólida é:', o: ['Pote no turn e no river || Três apostas grandes isolam contra mãos melhores.', '*Apostar um dos dois, turn ou river, e dar check no outro || Duas apostas de valor no total.', 'Check-fold || Desperdiça valor.', 'All-in no turn || SPR alto demais.'], w: 'Uma mão de um par, duas streets de valor.' },
      { t: 'num', c: 'Set mining', q: 'Com call de 2,5 BB e critério de 20 vezes, qual stack efetivo mínimo para set mining puro?', a: 50, tol: 0, u: 'BB', w: 'O múltiplo se aplica ao call.', f: '$$20\\cdot2{,}5=50$$' },
      { t: 'tf', c: 'Deep stack', a: true, q: 'Com 100 BB, pode ser correto foldar AK pré-flop a uma 5-bet all-in de um jogador muito apertado.', w: 'Contra KK+ e AK, AKo tem cerca de 37%, abaixo do preço usual de 41%.', x: '“Falso” trata AK como obrigação.' }] });

  PA.chapter({ id: 'medium', m: 'm8', title: 'Medium stack: 40 a 100 BB', min: 16, lv: 3,
    goals: ['Ajustar pré-flop quando a 4-bet já compromete.', 'Reconhecer pontos de comprometimento.', 'Usar o stack médio para pressionar curtos sem confrontar quem cobre.'],
    body: String.raw`
**Onde acontece:** segundo terço da fase inicial e jogadores saudáveis do meio do torneio.

## O que muda em relação a 100 BB

| Tema | Ajuste |
|---|---|
| Implied odds | Set mining ok contra ranges fortes até ~50 BB; suited connectors só em posição |
| 3-bet | Menor (2,7x a 3x IP); blefes com blocker substituem os suited fracos |
| 4-bet | A 40 BB é all-in ou compromete; valor começa em JJ, AQs contra ranges largos |
| C-bet e turn | Duas apostas de 2/3 deixam o river comprometido |
| Overpair | Joga o stack em boards secos com SPR até 7 |

## Pontos de comprometimento

::: math Quando não há mais fold?
Depois de investir $x$ num pote $P$ com $S$ atrás, o preço para pagar o resto é $\frac{S}{P+2S}$. Se $S=0{,}5P$: 25%. Se $S=P$: 33%. Regra prática: **antes** de fazer a aposta que deixa menos de 1 pote atrás, decida se pagará o all-in.
:::

::: ex 45 BB, BTN × BB, pote 5,5
Flop 1/2 (2,75): pote 11, stack 40. Turn 2/3 (7,3): pote 25,6, stack 32,7. River: 1,28 pote. Aqui ainda existe fold no river. Mas com flop 2/3 e turn pote: pote 38, stack 26,5: 0,7 pote. Quem apostou assim está quase comprometido, e deveria ter mão para isso.
:::

## Pressão posicional

O medium stack é a faixa ideal para **3-bet em posição** contra opens de HJ e CO: o vilão que paga fora de posição joga SPR 3 a 4 sem iniciativa, e o que dá 4-bet precisa ir all-in.

@range 3btnvco-100

Contra *stacks de 15 a 25*, abra; não dê 3-bet pequena de blefe: eles vão all-in e você terá preço para pagar com mão ruim. Contra *quem cobre você*, prefira potes em posição e evite guerras de reraise sem valor.

## Comprometimento com o pote

Erro comum em 40 a 60 BB: 3-bet para 8, call, pote 18, c-bet 9, e fold ao all-in de 25 num pote de 52. Preço: 24% a 32%. Quase qualquer draw, par ou duas overcards tinha esse preço. Planeje a c-bet: em 3-bet potes, **1/4 a 1/3** faz o mesmo trabalho e preserva o fold.

::: ok 3-bet pote, 50 BB, [Ah Qh] em [Jd 7c 2s]: c-bet de 1/4
Pressiona 55–TT e KQ, folda barato a um all-in.
:::

::: no 3-bet pote, mesma mão, c-bet de 2/3 seguida de fold
Investe 60% do stack para desistir com 25% de equity.
:::

::: solved Exercício resolvido: 4-bet com JJ
HJ abre 2,2; você no CO dá 3-bet 6,5 com [Jc Js], 42 BB; HJ vai all-in. Pote antes: $42+6{,}5+2{,}5=51$. Faltam 35,5: preço 41%. Contra TT+, AQs+, AKo: JJ tem 44%. Contra QQ+, AK: 36%. **Contra a maioria dos regulares, call; contra um nit, fold.** Se você sempre foldará contra o nit, não dê 3-bet nele com JJ: pague o open.
:::
`,
    links: ['tresbet|construção', 'flop|SPR', 'middle|a fase correspondente'],
    sum: ['A 4-bet vira all-in perto de 40 BB.', 'Antes da aposta que deixa menos de 1 pote atrás, decida se pagará.', 'Em 3-bet potes, c-bets pequenas preservam o fold.', 'Pressione em posição; não dê 3-bet leve em stacks de 15 a 25.'], refs: ['mit16-2', 'mit16-3'],
    quiz: [
      { t: 'num', c: 'Comprometimento', q: 'Pote de 30 BB, você tem 20 atrás e o vilão vai all-in de 20. Qual o preço?', a: 28.57, tol: .7, u: '%', w: 'S = 2/3 do pote.', f: '$$\\frac{20}{30+40}=28{,}6\\%$$' },
      { t: 'mc', c: '3-bet em medium stack', q: '45 BB no BTN. Contra um open do CO que tem 18 BB, com [As 4s], a melhor opção costuma ser:', o: ['3-bet para 6 || Ele vai all-in e você fica com preço de cerca de 32% e mão ruim.', '*All-in contra os 18 BB dele, ou fold || Usa blocker e fold equity; evita ser preso no meio.', 'Call || Os blinds podem dar squeeze e o SPR é baixo.', 'Limp || Já houve raise.'], w: 'Contra stack de reshove, a 3-bet pequena de blefe não tem fold equity suficiente.' },
      { t: 'mc', c: 'C-bet em pote 3-bet', q: 'Por que c-bets de 1/4 a 1/3 são populares em potes com 3-bet a 40–60 BB?', o: ['Porque escondem força || Não é o principal.', '*Porque o SPR é baixo: pouco basta para montar o stack e preserva-se a opção de foldar || Duas apostas pequenas e um all-in cabem.', 'Porque o vilão sempre paga || Se pagasse sempre, valor pediria maior.', 'Porque economizam rake || Irrelevante em torneio.'], w: 'SPR de 3 permite apostas pequenas no flop com all-in até o river.' }] });

  PA.chapter({ id: 'short', m: 'm8', title: 'Short stack: 15 a 40 BB, o coração do MTT', min: 24, lv: 3,
    goals: ['Dominar open-fold, reshove e resposta ao reshove.', 'Escolher entre 3-bet pequena e all-in.', 'Jogar o flop com SPR de 2 a 6.'],
    body: String.raw`
**Onde acontece:** do meio do torneio até a mesa final. Se você só pudesse dominar uma faixa, seria esta.

## Três subfaixas

| Stack | Arma principal | Open | Observação |
|---|---|---|---|
| 30 a 40 BB | 3-bet normal, call em posição | 2,1 a 2,2 | Ainda há jogo pós-flop |
| 20 a 30 BB | Open pequeno, 3-bet induzindo, reshove | 2,0 a 2,1 | SPR 4 a 5 em pote simples |
| 15 a 20 BB | **Reshove**, open pequeno, alguns open-shoves | 2,0 | Pós-flop de uma aposta |

## Reshove

::: math Por que 15 a 25 BB é a faixa ideal
Contra open de 2,1 com mortos de 2,5 (você no BB):
| Seu stack | Você arrisca | Preço do vilão | Folds para lucrar com ar |
|---|---|---|---|
| 10 BB | 9 | 36,7% | 66% |
| 15 | 14 | 41% | 75% |
| 20 | 19 | 43,1% | 81% |
| 25 | 24 | 44,5% | 84% |
| 40 | 39 | 46,5% | 90% |
Abaixo de 12, o vilão tem preço para pagar quase tudo. Acima de 30, você arrisca demais para ganhar 4,6. No meio, ele precisa de mais de 40% e abre muitas mãos que não têm isso.
:::

**Equity importa.** Ninguém dá reshove com ar: 35% quando pago reduz os folds necessários de 81% para perto de 53%.

@tool reshove s=18

**Contra quem:** opens de HJ, CO, BTN, SB. Contra UTG e UTG+1, só valor: TT+, AQs+, AK (com 20 BB, também 99 e AJs contra quem abre 15% ou mais).

## 3-bet pequena ou all-in?

- **Topo (QQ+, AK, às vezes JJ):** 3-bet para 5 ou 5,5 convida reshoves errados.
- **Médias fortes (99–66, AJ, AT, KQs):** all-in; não querem flop.
- **Se você nunca faz 3-bet pequena com blefe**, regulares percebem. Inclua A5s ou KJs ocasionais que foldam ao all-in com 25 BB ou mais.

## Abrir e enfrentar reshove

Decida **antes de abrir**. Com 25 BB, contra reshove de 12% do BB, pagam 33+, A9s+, A9o+, KQs. O resto do range (75% ou mais das aberturas) folda. É por isso que o open é pequeno.

## Jogando o flop com SPR 2 a 6

- Top pair bom: joga pelo stack.
- Draws fortes: check-raise all-in ou aposta com plano de pagar.
- C-bet de 1/4 a 1/3; all-in no turn em cartas boas.

::: src Aula 2 (2016), 25 BB
Do BB com [8s Jh] em [Jc 7c 2d] contra c-bet: “aumente para 350 e esteja preparado para ir all-in”. O mesmo com A7 em 7-6-5 e com 77 em 5-4-2. Top pair e overpair que com 100 BB pagariam, com 25 vão até o fim.
:::

## Preservação e pressão

**Preservar o stack** aqui significa manter a **fold equity**, não evitar risco. Cair de 20 para 9 BB por foldar tira sua melhor arma. O momento de agir é com 16, não com 8.

**Pressão sobre stacks médios:** na bolha e na mesa final, seu all-in de 18 BB contra um jogador de 25 BB coloca quase todo o torneio dele em jogo.

::: err Open e fold de 2,5 BB três vezes por volta
Com 22 BB, três opens foldados custam 7,5 BB: um terço do stack. Aperte as aberturas contra mesas de reshove; prefira aberturas que pagam o all-in.
:::

::: solved Exercício resolvido: árvore de decisão com 18 BB
BB com [Qs Ts], 18 BB; CO abre 2 BB com 31% das mãos (45 BB atrás).

- **Fold:** 0.
- **Call:** custa 1 em pote final de 5,5: preço 18%. QTs realiza bem; valor estimado de +0,8 a +1,2.
- **All-in:** arrisca 17 por 4,5. CO paga com 44+, A8s+, ATo+, KJs+, KQo (12% das mãos, ou 38% do que abre). $f=62\%$. Equity contra isso: 38%. $EV=0{,}62\cdot4{,}5+0{,}38\,[0{,}38\cdot20{,}5-0{,}62\cdot17]=2{,}79+0{,}38\,(7{,}8-10{,}5)=+1{,}8$.

All-in ligeiramente à frente em cEV. Se o CO paga só com 9% (71% de folds): +2,4. Se paga com 20%: +0,3, e o call passa a ser o melhor. **A decisão depende do range de call dele.**
:::
`,
    links: ['steal|resteal', 'pos-finais|abrir contra curtos', 'bolha|usar 15 a 25 BB sob pressão', 'very-short|o próximo degrau'],
    sum: ['15 a 25 BB: faixa ideal de reshove contra opens tardios.', 'Topo dá 3-bet pequena; médias fortes vão all-in.', 'Decida antes de abrir quais mãos pagam all-in.', 'Aja enquanto seu all-in ainda assusta.'], refs: ['mit16-3', 'mit16-2', 'mit15-5'],
    quiz: [
      { t: 'mc', c: 'Reshove', q: '19 BB no SB. HJ (abre 26%, 35 BB) faz 2,1. Você tem [8h 8c]. Melhor jogada em cEV:', o: ['Call || Fora de posição, com o BB atrás e SPR baixo.', '3-bet para 6 e fold || Joga fora equity e fichas.', '*All-in || Cerca de 50% contra o range que paga, mais folds.', 'Fold || 88 é muito forte para isso.'], w: 'Par médio e 19 BB: protótipo do reshove.' },
      { t: 'num', c: 'Reshove', q: 'Você no BB com 16 BB dá all-in sobre open de 2 (SB foldou, ante 1). Sem equity, quantos folds precisa?', a: 76.9, tol: 1, u: '%', w: 'Arrisca 15 por 4,5.', f: '$$\\frac{15}{19{,}5}=76{,}9\\%$$' },
      { t: 'mc', c: '3-bet pequena', q: '24 BB no BTN com [As Ah], CO agressivo abre 2 BB. Qual linha ganha mais?', o: ['All-in || Folda a maior parte do range dele.', '*3-bet para 5 || Induz all-ins e calls dominados.', 'Limp || Já houve raise.', 'Call sempre || Pode ser misturado, mas deixa os blinds verem flop barato.'], w: 'Com o topo você quer ação, não folds.' },
      { t: 'mc', c: 'SPR baixo', q: 'BB com [Kd 9d], 22 BB, pagou o min-raise do BTN. Flop [9h 6s 3d], pote 5,5; ele aposta 1,8. Melhor linha:', o: ['Fold || Top pair com SPR 3,5.', 'Call e fold no turn || Protege pouco e perde valor.', '*Check-raise com intenção de ir até o fim || Muitas overcards ameaçam; 9x, pares e draws pagam.', 'Donk no turn || Perde o momento.'], w: 'Top pair vulnerável com SPR baixo quer o stack no flop.' },
      { t: 'tf', c: 'Preservação', a: false, q: 'Com 17 BB e antes, a melhor forma de preservar o torneio é esperar uma mão premium.', w: 'Cada volta custa 2,5 BB. Em três voltas você tem 9,5 BB e perdeu quase toda a fold equity.', x: 'Esperar tem custo mensurável.' }] });

  PA.chapter({ id: 'very-short', m: 'm8', title: 'Very short stack: 5 a 15 BB e o push/fold', min: 26, lv: 2,
    goals: ['Usar o equilíbrio all-in ou fold por posição e stack.', 'Calcular o EV de um all-in e de um call.', 'Desviar do equilíbrio com critério.'],
    body: String.raw`
Abaixo de cerca de 12 BB com ante (10 sem), abrir para 2 BB e foldar deixa de fazer sentido: o preço para pagar o reraise é bom demais. Restam **all-in** e **fold**. (Alguns min-raises com mãos fortes e alguns limps do SB existem na teoria, com ganho pequeno.) Miltersen e Sørensen (2007) provaram que, heads-up com stacks curtos, uma estratégia de all-in ou fold fica a menos de 1,4 ponto percentual da ótima completa.

## EV de um open shove

$$EV=\prod_q(1-c_q)\cdot D+\sum_q P(\text{q paga})\,[\,e_q\,(\text{pote})-S\,]$$

$D$: blinds e antes. $c_q$: probabilidade de o jogador $q$ pagar. $e_q$: sua equity contra o range dele.

::: ex CO, 12 BB, [Ad 8c], ante de 1 BB
Cada jogador atrás paga com uma parte das mãos, e ter um ás reduz essa parte. Ninguém paga em cerca de metade das vezes: você ganha 2,5 BB. Quando é pago, disputa um pote de 25 a 26 BB com perto de 45% de equity. Total calculado: **+1,04 BB** em relação ao fold.
:::

## Equilíbrio por posição

@chart jampos

| BB | UTG | LJ | HJ | CO | BTN | SB |
|---|---|---|---|---|---|---|
| 15 | 10% | 17% | 22% | 29% | 36% | 64% |
| 12 | 13% | 20% | 26% | 32% | 40% | 70% |
| 10 | 15% | 23% | 29% | 34% | 44% | 74% |
| 8 | 17% | 27% | 31% | 36% | 47% | 77% |
| 6 | 25% | 32% | 35% | 43% | 52% | 82% |

(Mesa de 9, stacks iguais, big blind ante de 1 BB, cEV, calculado aqui.)

Com 10 BB:
- **UTG:** 33+, A8s+, K9s+, Q9s+, J9s+, T9s, ATo+, KQo.
- **LJ:** 22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s, A7o+, A5o, KJo+, QJo.
- **CO:** 22+, A2s+, K5s+, Q8s+, J8s+, T7s+, 97s+, 86s+, 76s, A2o+, K9o+, QTo+, JTo.
- **BTN:** 22+, A2s+, K2s+, Q4s+, J7s+, T7s+, 96s+, 86s+, 75s+, 65s, 54s, A2o+, K5o+, Q9o+, J9o+, T9o.

@tool pushfold

## Pagar um all-in

O call é mais apertado que o push: quem empurra ganha também com folds (*gap concept*, Sklansky). Preço do BB contra all-in de 10 BB do SB: falta 9 por pote final de 21: 42,9%.

| Vilão empurra (10 a 12 BB) | BB paga no equilíbrio |
|---|---|
| UTG 12 BB (12,5%) | 66+, ATs+, KQs, AJo+ (8%) |
| CO 12 BB (32%) | 22+, A2s+, K8s+, Q9s+, JTs, A3o+, KTo+, QJo |
| BTN 12 BB (40%) | 22+, A2s+, K5s+, Q8s+, J9s+, T9s, A2o+, K8o+, QTo+, JTo |
| SB 10 BB (74%) | 57% das mãos, incluindo K2o+, Q2o+, J7o+ |

Quem paga com jogadores atrás precisa de mais: o CO contra UTG de 12 BB paga só com 77+, ATs+, AJo+.

::: src Comparação com a aula 3 (2016)
A aula cita, com antes, SB com 15 BB em 66,8% de all-in e BB em 38,5% de call; BTN 10 BB em 43,9%; LJ 10 BB em 23,4%. Nossos valores: 64%, 41–42%, 44% e 23–25%, com pequenas diferenças de ante e de método. Confira na página [[validation|Validação dos cálculos]].
:::

## Seleção de mãos: o que o all-in premia

1. **Ases**, até A2o do CO: blocker e 30% ou mais contra quase tudo.
2. **Pares**: 22 tem +0,66 BB no CO com 12 BB.
3. **Reis altos e suited**.
4. **Suited conectadas** valem mais do que parecem: contra ranges de call cheios de ases, têm cartas vivas.
5. **Offsuit médias sem ás** (Q9o, J9o) entram tarde.

## Desviar do equilíbrio

| Leitura | Ajuste no push | Ajuste no call |
|---|---|---|
| BB folda demais | Empurre muito mais largo | |
| BB paga com qualquer coisa | Corte suited fracas; mantenha ases, pares, broadways | |
| Vilão só empurra premium | | Folde A9, KQ, 55 |
| Vilão empurra tudo | | Pague com toda mão acima do preço |

O maior erro da população **não** é empurrar lixo: é foldar mãos como K9s do CO com 10 BB e A5o do BTN.

::: err Esperar a próxima mão no UTG com 7 BB
No próximo BB você paga 2 BB com ante: ficará com 5. UTG com 7 BB empurra mais que com 10, em parte porque a alternativa piora. O modelo cEV simples nem inclui esse custo futuro; ele é mais um motivo para não ser tímido.
:::

::: solved Exercício resolvido: pagar com KTo no BB
SB empurra 12 BB. Você cobre. Faltam 11 por pote final de 25: preço 44%. Se o SB empurra 70%, KTo tem cerca de 56%: call fácil. Se o SB é um nit que empurra 25%: KTo tem 39%: fold. O ponto de virada está em torno de 30% de push. **Estime a frequência, depois decida.**
:::
`,
    links: ['short|antes de chegar aqui', 'micro|quando passa daqui', 'gto-nash|o que é o equilíbrio', 'icm-aplicacoes|corrigir por prêmios'],
    sum: ['Abaixo de 12 BB com ante: all-in ou fold.', 'Push é bem mais largo que call.', 'Ases, pares e suited vivas ganham valor.', 'Desvie do equilíbrio pela frequência de call e de push dos adversários.'], refs: ['mit16-3', 'mit15-4', 'jam2', 'jam3'],
    quiz: [
      { t: 'ms', c: 'Push/fold', q: 'CO, 10 BB, stacks iguais, ante de 1 BB, cEV. Quais mãos são all-in no equilíbrio calculado?', o: ['*A2o || Todos os ases.', '*22 || Todos os pares.', 'K7o || O corte é K9o.', '*76s || Suited conectada.', 'Q9o || O corte é QTo.', '*K5s || No limite.'], w: 'Um terço das mãos: ases, pares, suited, broadways.' },
      { t: 'num', c: 'Preço contra all-in', q: 'BTN empurra 9 BB, SB folda, você no BB (ante 1). Qual o preço?', a: 41.03, tol: .8, u: '%', w: 'Faltam 8; pote final 9 + 9 + 0,5 + 1 = 19,5.', f: '$$\\frac{8}{19{,}5}=41{,}0\\%$$' },
      { t: 'mc', c: 'Gap concept', q: 'Por que o CO empurra 32% com 12 BB, mas o BTN só paga esse all-in com perto de metade disso ou menos?', o: ['Porque o BTN é mais tímido || Não é psicologia.', '*Porque quem paga não ganha com folds e ainda tem os blinds atrás || Falta-lhe a fold equity.', 'Porque o BTN tem posição || Não há pós-flop.', 'Porque o preço é maior que 50% || É cerca de 45%.'], w: 'Agressor: folds + equity. Pagador: só equity.' },
      { t: 'mc', c: 'Exploração em push/fold', q: 'SB com 9 BB, o BB paga só com 22% das mãos. Qual mudança é a **mais** lucrativa?', o: ['Empurrar só mãos que vencem 22% || Ignora 78% de folds.', '*Empurrar praticamente 100% || 0,78 × 2,5 = 1,95 BB de folds por mão.', 'Limpar tudo || Abre mão dos folds.', 'Continuar no equilíbrio || Deixa EV.'], w: 'Com 78% de folds, até 32o lucra.', f: '$$0{,}78\\cdot2{,}5+0{,}22\\,(0{,}29\\cdot10{,}5-0{,}71\\cdot8{,}5)=1{,}95-0{,}66=+1{,}3$$ BB em relação ao fold.' },
      { t: 'tf', c: 'Equilíbrio e ICM', a: false, q: 'As tabelas cEV de push/fold podem ser usadas sem ajuste na bolha.', w: 'Sob ICM, ranges de call encolhem muito e os de push mudam conforme quem pode pagar.', x: 'Tabelas de Nash em fichas supõem que ficha é dinheiro.' }] });

  PA.chapter({ id: 'micro', m: 'm8', title: 'Micro stack: menos de 5 BB', min: 14, lv: 2,
    goals: ['Escolher o melhor momento para colocar as últimas fichas.', 'Entender a perda de fold equity e o valor de ser o primeiro.', 'Saber quando a espera é correta por ICM.'],
    body: String.raw`
Com menos de 5 BB, seu all-in assusta pouco. Contra 3 BB do CO, o BB precisa de $\frac{2}{3+3+0{,}5+1}=27\%$: paga com qualquer coisa. Seu dinheiro entrará; a questão é **com que mão e com quanto dinheiro morto**.

## O que ainda há a ganhar

::: math Overlay
Com 3 BB contra só o BB (SB foldou, ante de 1): você arrisca 3 e o pote final é 7,5. Precisa de **40%** se *sempre* for pago. Mãos com 40% contra **qualquer** mão: cerca de 82% de todas (32o tem 32% e 72o, 35%).
:::

No modelo calculado, com 3 BB e até três jogadores atrás, quase 90% das mãos são all-in; com 2 BB, todas. Com **muitos** jogadores por agir, o quadro muda: alguém quase sempre tem mão melhor. A aula 3 do MIT indica 24% para UTG com 3 BB em mesa de 9: 33+, A2s+, A8o+, K6s+, KTo+, Q8s+, QTo+, J9s+, JTo, T9s.

::: warn Limite da ferramenta
O simulador permite no máximo um pagador. Para UTG com menos de 5 BB ele recomenda demais. Use os 24% da aula como referência ali.
:::

## A corrida contra os blinds

O big blind ante cobra 2 BB de uma vez. Regra de decisão nas duas ou três mãos antes dele:

- **UTG com 3,5 BB:** no próximo BB, 2 vão embora e sobram 1,5. Qualquer mão com 35 a 40% contra o range médio deve entrar agora.
- **BB com 2,5 BB depois de pagar:** pague qualquer raise com quase tudo: já há 4 a 5 no pote.
- **SB com 4 BB:** all-in com 85 a 90% se todos foldaram; o BB paga com quase tudo, mas você está com 45 a 50% e há 2,5 BB mortos.

## Primeiro a entrar

Com 4 BB, ser o primeiro ainda gera alguns folds do SB e do BTN, e o benefício é grande. Pagar o all-in ou o raise de outro com o mesmo stack exige mão bem melhor. Entre [Jh 8h] agora, como primeiro a entrar no HJ, e esperar o BB, entre.

## Overcalls e multiway

Micro stack em pote com três jogadores multiplica a pilha: com 2 BB e dois pagadores, o pote principal pode ter 7,5 BB. [7s 6s] tem cerca de 30% contra dois ranges altos: $0{,}30\cdot7{,}5=2{,}25>2$. Cartas vivas suited brilham; [Ah 3c] sofre dominação.

## Quando esperar é certo

Só por ICM, com premiação iminente:
- Bolha com alguém de 1 BB no BB na próxima mão e você com 2,5.
- Satélite com vaga praticamente garantida.
- Mesa final com salto grande e outro micro stack prestes a pagar o blind.

Nesses casos, compare o valor do salto com o valor do seu stack se dobrar. Use o [[icm-decision|simulador de decisão ICM]].

::: err “Vou dobrar só com mão boa”
Você verá mais 6 a 8 mãos. A chance de receber algo no top 10% em 7 mãos é $1-0{,}9^7=52\%$. Em metade dos casos, terá esperado para nada e estará com 1 BB.
:::

::: ok 3 BB, HJ, [Kd 6c], ante, blinds chegando em 4 mãos
All-in. K6o tem 54% contra mão aleatória.
:::

::: solved Exercício resolvido: BB com 1,2 BB restante
Você pagou blind e ante e tem 1,2 BB atrás. O BTN abre 2,2; SB folda. Pagar custa seu 1,2 restante e o pote final fica em $2{,}2+2{,}2+0{,}5+1=5{,}9$: preço de 20,3%. **100% das mãos pagam**, incluindo [3c 2d], com 29% contra um range de 40%.
:::
`,
    links: ['very-short|a faixa anterior', 'bolha|esperar por ICM', 'blinds-m|custo de esperar'],
    sum: ['Com menos de 5 BB o dinheiro morto justifica quase todas as mãos se houver poucos atrás.', 'Seja o primeiro a entrar e antes do BB.', 'Suited e conectadas ganham em multiway.', 'Só espere por razões de ICM quantificadas.'], refs: ['mit16-3', 'mit15-5', 'hoh'],
    quiz: [
      { t: 'num', c: 'Micro stack', q: 'BTN com 3 BB vai all-in; sempre será pago só pelo BB (SB folda, ante 1). Qual equity empata?', a: 40, tol: .8, u: '%', w: 'Risco 3, pote final 7,5.', f: '$$\\frac{3}{3+3+0{,}5+1}=40\\%$$' },
      { t: 'mc', c: 'Micro stack', q: '4 BB, UTG em mesa de 9, o BB (2 BB com ante) é na próxima mão. Você tem [Kc Tc]. Decisão em cEV:', o: ['Fold e esperar || Terá 2 BB e uma mão aleatória.', '*All-in || KTs está dentro até do range conservador de 24% com 3 BB.', 'Limp || Compromete metade sem fold equity.', 'Min-raise || O mesmo que all-in, com menos pressão.'], w: 'O custo iminente do BB torna a espera ainda pior.' },
      { t: 'mc', c: 'ICM e espera', q: 'Bolha: falta 1 para o prêmio. Você tem 2 BB no BTN e outro jogador tem 0,5 BB e é o BB na próxima mão. Com [Qd 7s], o melhor é, em geral:', o: ['All-in, pela regra do overlay || Ignora que a eliminação do outro é quase certa.', '*Fold || A chance de premiação sem risco é altíssima na próxima mão.', 'Call || Não há raise.', 'All-in só se o BB for passivo || O fator decisivo é o outro curto.'], w: 'Aqui o prêmio imediato domina 2 BB de fichas.' },
      { t: 'tf', c: 'Micro stack', a: true, q: 'Com 2,5 BB atrás depois de pagar o BB, deve-se pagar um min-raise com a grande maioria das mãos em cEV.', w: 'O preço é perto de 25 a 30% e quase toda mão tem isso.', x: 'Foldar deixa você com 2,5 BB e sem blind no pote.' }] });

  PA.exam('m8', [
    { t: 'mc', c: 'Comparação por stack', q: 'CO, todos foldaram, [6d 6h]. Qual sequência (100 BB / 25 BB / 10 BB) é a mais adequada?', o: ['Limp / fold / fold || Passiva demais.', '*Raise / raise / all-in || Set mining e showdown; roubo; equity bruta com fold equity.', 'All-in / raise / fold || Invertida.', 'Raise / fold / all-in || 66 abre do CO com 25 BB.'], w: 'O motivo da mão muda, mas ela joga nas três.' },
    { t: 'num', c: 'Reshove', q: 'BTN abre 2, você (BB, 22 BB) vai all-in; ele folda 65%; quando paga, você tem 36%. Pote antes: 4,5. Você arrisca 21 e ele acrescenta 20. Qual o EV?', a: 1.31, tol: .15, u: 'BB', w: 'Ganha 24,5 ou perde 21 quando pago.', f: '$$0{,}65\\cdot4{,}5+0{,}35\\,(0{,}36\\cdot24{,}5-0{,}64\\cdot21)=2{,}93+0{,}35\\cdot(-4{,}62)=+1{,}31$$' },
    { t: 'mc', c: 'Comprometimento', q: '32 BB, pote 3-bet de 15 BB no flop, 25,5 atrás, [Ac Kh] em [Qd 8s 3c]. Qual aposta preserva a possibilidade de foldar a all-in?', o: ['All-in || Não há fold depois.', '10 BB (2/3) || Contra all-in, faltam 15,5 por um pote final de 66: preço de 23%, quase obrigado a pagar.', '*4 BB (cerca de 1/4) || Contra all-in, faltam 21,5 por um pote final de 66: preço de 33%, acima da equity de 6 outs.', 'Nenhuma: não se aposta AK sem par || C-bet pequena em 3-bet pote é padrão.'], w: 'Quanto menor a c-bet, mais caro fica pagar o raise em termos relativos.' },
    { t: 'mc', c: 'Stack efetivo', q: 'Você (14 BB) está no BTN. SB tem 60 BB e é nit; BB tem 5 BB. [Jc 9d]. Por que o all-in aqui é **pior** do que contra dois stacks de 14 BB?', o: ['Porque o SB cobre você || Cobrir importa, mas ele é nit.', '*Porque o BB de 5 BB paga com quase tudo e tira a fold equity || Só 5 BB em jogo contra ele, sem folds.', 'Porque J9o nunca é all-in || É limítrofe no equilíbrio.', 'Porque você tem posição || Irrelevante.'], w: 'A aula 3 (2016) dá esse exemplo: um BB com 3 BB “vai pagar com certeza”.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
