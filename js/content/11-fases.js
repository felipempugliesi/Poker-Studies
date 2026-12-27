(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm11', n: 11, lv: 3, title: 'Fases dos MTTs e Formatos Especiais', short: 'Do primeiro nível ao heads-up, PKO, mystery e estruturas rápidas.', intro: 'Um torneio são dez jogos em sequência. Em cada fase mudam o objetivo, o stack típico, a pressão dos blinds e o peso do dinheiro. Este módulo dá o mapa e os ajustes, e trata dos formatos que alteram a própria moeda do jogo.', tools: ['icm-jam', 'pko-jam', 'pkocalc', 'pushfold', 'icm-decision'] });

  PA.chapter({ id: 'early', m: 'm11', title: 'Início e early game', min: 14, lv: 2,
    goals: ['Definir objetivos realistas nas primeiras horas.', 'Extrair valor de recreativos com stacks profundos.', 'Coletar informação que renderá depois.'],
    body: String.raw`
| Item | Nesta fase |
|---|---|
| **Objetivo** | Acumular de forma lucrativa; não “sobreviver” nem “dobrar logo” |
| **Stack típico** | 75 a 200 BB no início, 50 a 100 no fim da fase |
| **Blinds** | Pesam pouco; sem ante nos primeiros níveis em muitos torneios |
| **Pressão sobre adversários** | Baixa: poucos estão com medo |
| **Ranges** | Base por posição; mais pares e suited em posição |
| **Risco** | cEV puro: aceite toda vantagem clara |
| **ICM** | Desprezível (BF perto de 1) |
| **Agressividade** | Alta por valor, moderada em blefes |

## Quem está na mesa

É a fase com maior proporção de recreativos. Eles pagam demais pré-flop, não foldam top pair e raramente dão 3-bet sem QQ+. O ajuste completo cabe em três linhas:

1. Isole-os em posição.
2. Aposte valor grande nas três streets.
3. Não os blefe.

::: math Quanto vale dobrar cedo?
Num field de 1.000 com ROI linear em fichas, dobrar no primeiro nível dobra aproximadamente o valor do seu torneio: o ICM quase não desconta. Se seu buy-in de 10 vale 12 para você (ROI de 20%), um stack dobrado vale perto de 23 a 24. Recusar um all-in com 55% “porque é cedo” custa $0{,}10\cdot12\approx1{,}2$: mais da metade da sua vantagem esperada de 2 naquele torneio.
:::

## Decisões-chave

- **Set mining** com pares pequenos em posição e contra quem paga.
- **3-bet** por valor mais linear contra quem paga 3-bet com KJ.
- **Overpairs** com 150 BB não são mãos de stack contra raise de turn de passivo.
- **Late reg:** se entra com 30 BB, está no *middle game* desde a primeira mão.

## Informação

Anote desde o início: quem limpa, quem mostra blefe, quem folda BB, quem demora com mão média. Essas notas valem mais na bolha do que agora.

::: err Dois extremos
**Foldar a primeira hora toda** joga fora a fase com os adversários mais fracos. **Jogar 45% das mãos “porque os blinds são baratos”** entrega 20 BB por hora em potes com KTo.
:::

::: ok [9s 9c], 120 BB, UTG recreativo abre 4 BB, dois pagam, você no BTN
Call. Preço ruim, mas quatro stacks profundos e mãos que pagam: set mining ideal.
:::

::: no [As Kd], 130 BB, 4-bet para 28 BB contra um nit que só dá 3-bet com KK+ e AK
Contra KK+ e AK, você tem 37%. Pague a 3-bet em posição ou folde fora dela.
:::

::: solved Exercício resolvido: valor contra station
[Kh Qh] em [Ks 8d 4c 2s 7h], pote inicial 7, recreativo pagou pré. Apostando 2/3 três vezes: 4,7 → pote 16,3; 10,9 → 38; 25,3 → 88,8. Se ele paga as três com qualquer K e com 8x duas vezes, você ganha em média mais de 25 BB. Quem dá check no turn “para controlar o pote” ganha 12.
:::
`,
    links: ['deep|estratégia de stack', 'perfis|adversários típicos', 'middle|a próxima fase'],
    sum: ['cEV puro, com ênfase em valor contra recreativos.', 'Dobrar cedo quase dobra o valor do torneio.', 'Não blefe quem não folda; não jogue o stack com um par contra passivos.', 'Colete informação para a bolha.'], refs: ['mit15-5', 'mit16-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Early game', q: 'Nível 1, 100 BB. Um recreativo vai all-in pré-flop com qualquer mão. Você tem [Ad Td] e fecha a ação. Em cEV, o certo é:', o: ['Foldar: é cedo para arriscar || Desperdiça cerca de 64% de equity.', '*Pagar || Vantagem enorme e ICM desprezível.', 'Pagar só com QQ+ || Recusa EV.', 'Esperar um spot melhor || 64% é um spot melhor.'], w: 'Não há “cedo demais” para 28 BB de EV.', f: '$$0{,}64\\cdot200-100=+28\\text{ BB}$$ (sem contar blinds)' },
      { t: 'mc', c: 'Ajuste a recreativos', q: 'River, você tem nuts, pote 40, recreativo station com 90 atrás. Aposta:', o: ['15, para garantir || Ele paga muito mais.', '*Perto do pote ou all-in || Inelástico.', 'Check || Perde valor.', '20 || Metade do possível.'], w: 'Contra inelásticos, maximize tamanho.' },
      { t: 'tf', c: 'Late registration', a: true, q: 'Quem se registra no fim com 25 BB deve jogar com a estratégia de short stack desde a primeira mão, embora seja seu início de torneio.', w: 'A estratégia depende da profundidade, não do tempo desde que você sentou.', x: 'O relógio pessoal é irrelevante.' }] });

  PA.chapter({ id: 'middle', m: 'm11', title: 'Middle e late game antes da bolha', min: 16, lv: 3,
    goals: ['Reagir à entrada dos antes e ao encolhimento dos stacks.', 'Escolher alvos por stack e perfil.', 'Preparar o stack para a bolha.'],
    body: String.raw`
| Item | Middle game | Late game / pré-bolha |
|---|---|---|
| **Objetivo** | Manter e crescer com potes pequenos | Chegar à bolha com stack que pressiona |
| **Stack típico** | 25 a 50 BB | 15 a 35 BB |
| **Blinds** | 2,5 BB por volta: esperar custa de 5 a 10% | 7 a 15% por volta |
| **Pressão** | Sobre quem protege o stack | Sobre médios que já pensam no prêmio |
| **Ranges** | Mais largos em CO, BTN e SB | Reshoves e steals no máximo |
| **Risco** | cEV, exceto coin flips evitáveis contra mesa fraca | cEV com BF de 1,1 a 1,3 |
| **Agressividade** | Crescente | **Máxima** pouco antes da bolha |

## A conta da sobrevivência ativa

Com 30 BB e 2,5 BB por volta, precisa ganhar um pote de blinds por volta para ficar parado. Os recursos: steal (CO, BTN, SB), resteal, c-bets pequenas, e BB bem defendido.

::: src Aula 5 (2015)
“O aspecto mais importante de um torneio é jogar com o nível certo de agressão. Você terá de vencer coin flips para premiar. Seu objetivo é aumentar o stack **sem showdown** e evitar entrar em flips voluntariamente.”
:::

## Mapa da mesa a cada mão

Escreva mentalmente o stack de cada um e classifique:

- **5 a 12 BB:** paga ou empurra; não roube com lixo.
- **13 a 25 BB:** reshove; roube com mãos que pagam ou com bloqueio.
- **26 a 45 BB:** o alvo ideal: tem o que perder.
- **Maior que o seu:** cuidado nos dois sentidos.

## Pré-bolha

Entre 20% e 5% do field antes da premiação, muitos já apertam. É o melhor momento para acumular: o medo começou, mas a pressão real de ICM ainda é pequena. Com 25 a 40 BB, abra qualquer mão razoável de CO e BTN contra blinds médios. Com 10 a 15, ache seu all-in **antes** da bolha: lá você terá menos fold equity contra grandes.

::: err “Falta pouco, vou segurar”
Com 14 BB e 40 eliminações até o prêmio, faltam talvez 25 a 35 mãos: 7 a 10 BB de custo. Você premia com 4 BB. Compare o min-cash com o valor de ter 28 BB na bolha.
:::

## Mudança de mesa

Ao chegar numa mesa nova, use as duas primeiras voltas para mapear stacks, e lembre-se de que os outros também não o conhecem: seus primeiros steals e resteals têm crédito.

::: ok 24 BB, HJ, [Ks Tc], blinds de 30 e 28 BB, tight
Open 2 BB. Alvo ideal; blocker; joga bem contra call.
:::

::: no Mesma mão com SB de 14 e BB de 17 BB agressivos
KTo folda a reshove com 40% de equity. Fold ou, com 14 BB próprios, all-in.
:::

::: solved Exercício resolvido: orçamento de uma volta
Stack 28 BB, 9 jogadores, média de 2 oportunidades de steal por volta (todos foldam até você em CO, BTN ou SB). Cada steal: 55% ganha 2,5; 25% recebe call e rende 0 em média; 20% leva 3-bet e perde 2,1.

$EV=1{,}375-0{,}42=+0{,}95$ por tentativa, 1,9 por volta. Custo da volta: 2,5; o BB defendido recupera em média 1. Saldo: $+0{,}4$ BB por volta **sem nenhuma mão forte**. Quem só tenta um steal por volta tem saldo de −0,5.
:::
`,
    links: ['short|a caixa de ferramentas', 'steal|roubos', 'bolha|a próxima fase'],
    sum: ['Dois steals por volta mantêm o stack sem cartas.', 'Médios de 26 a 45 BB são os alvos ideais.', 'A pré-bolha é o momento de máxima agressão.', 'Com 10 a 15 BB, arrisque antes da bolha.'], refs: ['mit15-5', 'hoh', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Alvos', q: 'BTN com 45 BB. Contra qual par de blinds (SB/BB) você deveria roubar mais largo?', o: ['9 / 14 BB || Pagam ou empurram.', '18 / 20 BB || Zona de reshove.', '*32 / 35 BB, apertados || Têm o que perder e pouca vontade.', '90 / 100 BB agressivos || Podem pressionar você.'], w: 'O melhor alvo tem stack médio e medo.' },
      { t: 'num', c: 'Custo da volta', q: 'Você tem 20 BB e ganha em média 1,5 BB por volta com steals e defesa. Quantas voltas até chegar a 10 BB?', a: 10, tol: 0, u: 'voltas', w: 'Perde 1 BB líquido por volta.', f: '$$\\frac{20-10}{2{,}5-1{,}5}=10$$' },
      { t: 'tf', c: 'Pré-bolha', a: true, q: 'A pré-bolha oferece mais oportunidades de roubo do que justificaria o ICM real, porque muitos apertam cedo demais.', w: 'O medo antecipa a matemática.', x: 'Quem espera a bolha exata para atacar chega tarde.' }] });

  PA.chapter({ id: 'bolha', m: 'm11', title: 'A bolha', min: 20, lv: 3,
    goals: ['Jogar a bolha como stack grande, médio e curto.', 'Usar os números do simulador de bolha.', 'Não confundir cautela com passividade.'],
    body: String.raw`
::: def Bolha
Período em que falta uma eliminação (ou poucas) para a premiação. O salto de zero para o min-cash cria pressão máxima sobre quem tem stack a perder.
:::

| Item | Na bolha |
|---|---|
| **Objetivo** | Grande: acumular. Médio: chegar com stack útil. Curto: sobreviver **ou** dobrar no melhor momento |
| **Stack** | Define tudo |
| **Pressão** | O grande sobre os médios |
| **ICM** | BF de 1,3 a 3; satélites, muito mais |
| **Agressividade** | Assimétrica |

## Os três papéis

### Grande
Abra 50 a 100% contra médios. Use opens de 2 BB, 3-bets pequenas contra opens de médios, e c-bets de 1/4. **Não** dê calls leves em all-ins: ganhar fichas de um curto não vale o que vale o terror sobre três médios. E não tenha pressa em acabar com a bolha.

### Médio
O papel ingrato. Seus calls de all-in contra quem o cobre ficam restritos a JJ+ e AK, às vezes menos. Mas você **pode** atacar: outros médios, que sofrem como você, e curtos. O erro é virar presa: foldar tudo por 40 minutos.

### Curto
Conte: quem é mais curto? Quando ele paga o BB? Se há dois com 1 a 2 BB, espere. Se você é o mais curto, empurre com range normal **enquanto ainda há fold equity**, de preferência contra médios.

## O simulador

@tool icm-jam p=bolha

Compare as colunas de cEV e ICM. No caso padrão, o call do BB chip leader contra o CO cai de 18% para 4%, e o CO empurra **mais** que em cEV.

::: src Aula 5 e aula 6
“A média dos amadores é tight demais na bolha.” “Tradicionalmente a bolha é passiva; mais recentemente é agressiva demais.” As duas observações, de 2015, ainda descrevem mesas diferentes: descubra em qual você está.
:::

## Mão a mão (*hand-for-hand*) e tempo

Ao vivo e online, as mesas jogam sincronizadas. Demorar de propósito (*stalling*) é antiético e pode gerar penalidade. Com hand-for-hand, não há ganho.

## Decisões

::: ok Médio com 22 BB, BTN abre (38 BB, agressivo), você no BB com [Ah Js]
Em cEV, reshove. Com BF 2: para pagar, ele precisa de 45% em fichas, cerca de 60% em dinheiro se você o machuca (perde 22 de 38, BF dele perto de 1,4). Seus folds sobem; seu risco também. AJs é uma das poucas mãos em que o reshove se mantém. AJ para **pagar** um all-in dele seria fold.
:::

::: no Médio paga all-in do líder com [Tc Td]
Contra 30% das mãos, 64%. Com BF 2,5 e preço de 45%: exige 67%. Perto, mas negativo. Contra 60% das mãos (68%): call. A leitura decide.
:::

::: err Comemorar o min-cash
O objetivo da bolha não é passar por ela, é **como** passar. Quem premia com 35 BB tem expectativa várias vezes maior que quem premia com 4.
:::

::: solved Exercício resolvido: o fold que vale dinheiro
150 pagos, restam 151. Min-cash 1,8 BI. Você tem 9 BB, há três jogadores com menos de 3 BB, blinds chegam em você em 5 mãos. [Kd 9d] no CO.

cEV: all-in de cerca de +0,35 BB. O valor de 1 BB aqui, com média de 28 BB e valor médio de talvez 7 BI por stack médio, é cerca de 0,25 BI: ganho de 0,09 BI. Risco: em 55% das vezes alguém paga e você perde 60%: 33% de cair **agora** em vez de premiar em 95% das vezes. Custo: $0{,}33\cdot0{,}95\cdot1{,}8=0{,}56$ BI, menos o que ganha dobrando (22% × 9 BB × 0,25 = 0,5 BI, com desconto). Praticamente empata; com três curtos à beira, **foldar K9s é correto** e empurrar AJ+ e 88+ também.
:::
`,
    links: ['bubble-factor|a matemática', 'icm-aplicacoes|por stack', 'itm-mesa-final|depois dela', 'satelites|a versão extrema'],
    sum: ['Papéis diferentes: grande ataca, médio seleciona, curto cronometra.', 'Pagar é para o topo; empurrar é contra quem não pode pagar.', 'Não elimine a bolha se você é quem lucra com ela.', 'Passar com stack vale muito mais que só passar.'], refs: ['mit15-5', 'mit16-6', 'mit15-2', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Bolha', q: 'Você é o líder. Um curto de 3 BB vai all-in, e três médios de 20 BB assistem. Com [8d 4c] no BB (faltam 2 BB, pote final de 7,5), a consideração **adicional** ao preço é:', o: ['Pagar para eliminar e ajudar todos || Você prefere que a bolha dure.', '*Foldar pode ser melhor que o preço sugere: manter o curto vivo mantém a pressão sobre os médios || Valor futuro do big stack.', 'Nenhuma || O modelo estático não vê esse valor, mas ele existe.', 'Sempre pagar em pote com ante || 84o tem cerca de 35% contra 27%: razoável, mas não automático.'], w: 'Em cEV o call é bom; a estratégia de prolongar a bolha pode superá-lo quando os médios estão foldando tudo.' },
      { t: 'mc', c: 'Bolha', q: 'Médio com 25 BB, dois maiores à esquerda. [Kh Js] no HJ, todos foldaram. Ajuste correto:', o: ['Abrir como sempre || Enfrentará all-ins com BF alto.', '*Foldar ou abrir bem menos do que fora da bolha || KJo folda a qualquer reraise.', 'All-in || 25 BB contra quem cobre.', 'Limp || Convida raise.'], w: 'O custo de levar um all-in cresceu, e a mão não aguenta.' },
      { t: 'mc', c: 'Bolha', q: 'Curto com 6 BB, é o mais curto do torneio, BB em 3 mãos. [Ac 6d] no HJ. Melhor:', o: ['Esperar premiar || Ninguém cairá antes de você.', '*All-in || Range normal com fold equity contra médios.', 'Min-raise || Compromete sem pressionar.', 'Fold e torcer || Perde 2 BB no BB.'], w: 'Só espera quem tem alguém mais curto na frente.' },
      { t: 'tf', c: 'Bolha', a: false, q: 'Na bolha, todos devem apertar tanto os all-ins quanto os calls.', w: 'Calls apertam para quase todos. All-ins contra médios que não podem pagar ficam **mais** largos.', x: 'A assimetria é o centro da estratégia de bolha.' }] });

  PA.chapter({ id: 'itm-mesa-final', m: 'm11', title: 'ITM, reta final e mesa final', min: 20, lv: 3,
    goals: ['Reajustar a agressão quando a bolha estoura.', 'Jogar a bolha da mesa final e a própria mesa final.', 'Planejar por pay jumps e stacks.'],
    body: String.raw`
## ITM: a debandada

Assim que a bolha estoura, os curtos liberados vão all-in com quase tudo. Ajustes:

- Pague um pouco **mais** largo contra quem estava segurando: ranges de 40 a 60%.
- Roube **menos** com lixo por uma ou duas voltas.
- Seu BF volta para 1,1 a 1,3: jogue cEV com pequena correção.

## Fases intermediárias

Do ITM às últimas três mesas, os saltos são pequenos em relação ao topo. Erro comum: “já premiei, agora subo degraus”. Cada degrau vale 0,3 a 1 buy-in; a mesa final, dezenas.

## Bolha da mesa final

Com 10 restantes em duas mesas de 5, os ranges são de mesa curta, o ICM cresce (BF de 1,3 a 1,8) e alguns travam por status. Abra mais; pague menos.

## Mesa final

| Item | 9 a 7 jogadores | 6 a 4 | 3 |
|---|---|---|---|
| **Objetivo** | Posicionar-se para o top 3 | Pressionar médios | Jogar para vencer, com cuidado do 2º |
| **Stack típico** | 20 a 35 BB | 15 a 35 | 15 a 40 |
| **ICM** | Alto | Muito alto | Moderado a alto |
| **Pressão** | Do líder sobre 2º a 4º | Idem | Do líder sobre o 2º, se há curto |
| **Ranges** | Mesa cheia, calls apertados | Mesa curta | Mais de 50% em BTN e SB |

Exemplo: stacks 62-41-33-27-18-14-9, prêmios 24-17-12,5-9,5-7-5,2-3,8.

| Stack | \$EV (ICM) | BF contra o líder |
|---|---|---|
| 62 | 15,92 | · |
| 41 | 13,65 | 2,44 |
| 33 | 12,51 | 2,29 |
| 27 | 11,50 | 2,16 |
| 9 | 7,13 | 1,47 |

O líder tem 30% das fichas e 20% do dinheiro. O curto tem 4% das fichas e 9% do dinheiro. Simule a sua:

@tool icm-jam p=final

## Plano por stack

**Líder (62):** abra quase tudo quando os que restam são 2º a 4º. Pague curtos em cEV. Evite o 2º em potes grandes sem mão muito forte: seu BF contra ele é 1,57.

**Segundo (41):** evite o líder; ataque 27 a 33 quando agirem depois de você com medo; espere os curtos.

**Médio (27):** 3-bet all-in contra opens do 2º e 3º com Ax e pares; fold para o líder com AJ–AT, 77–88.

**Curto (9):** você tem o segundo menor BF e a maior urgência. Empurre com ranges próximos de cEV; prefira atacar os médios.

::: err Esperar o próximo cair, sempre
Se há 14 e 9 BB e você tem 18, o próximo a cair pode demorar 20 mãos: 5 a 6 BB. Saltos de 1,4 valem; perder um terço do stack, também. Conte antes.
:::

## Três jogadores

Prêmios 50-30-20 e stacks parecidos: BF de 1,2 a 1,6. O BTN abre 60% ou mais; o BB defende bastante. Se um tem 5 BB, os outros dois evitam colidir.

::: solved Exercício resolvido: decisão pelo título
4 restantes: 45, **30 (você)**, 25, 4 BB. Prêmios 40-25-18-12. O líder empurra do SB contra você no BB com [As Tc]. O curto paga o BB em 2 mãos.

Seu valor atual pelo ICM: perto de 26. Se perder: 12. Se vencer (60, 15, 25, 4): 32,7. $e_{min}=\frac{26{,}2-12}{32{,}7-12}=68\%$. AT tem 58% contra 40% das mãos. **Fold.** Sem o curto de 4 BB (se ele tivesse 25), a exigência cairia para 63%, ainda fold. Contra 9 BB em vez de 30, call.
:::
`,
    links: ['icm-aplicacoes|ajustes por stack', 'headsup|o final', 'icm-limites|acordos'],
    sum: ['Após a bolha, pague mais largo e roube menos por uma volta.', 'O dinheiro está no top 3, não nos degraus.', 'Líder pressiona 2º a 4º; todos evitam o líder.', 'Com micro stack vivo, médios não devem colidir.'], refs: ['mit15-5', 'mit16-6', 'jam3', 'gtow'],
    quiz: [
      { t: 'mc', c: 'Pós-bolha', q: 'A bolha acabou de estourar. Um curto de 7 BB, que foldou 40 minutos, vai all-in do UTG+1. Você tem [Ah Tc] no BTN com 35 BB, blinds curtos. Em relação à bolha, você deve:', o: ['Foldar mais || O range dele alargou.', '*Pagar com range bem mais largo; AT é boa || BF caiu e ele empurra muitas mãos.', 'Só pagar QQ+ || Ajuste da bolha, não de agora.', 'Pagar com tudo || Ainda há jogadores atrás.'], w: 'Dois fatores mudaram: seu BF e o range dele.' },
      { t: 'mc', c: 'Mesa final', q: '7 restantes: você tem 41 BB (2º), líder 62 no BB. [Kd Jh] no SB, todos foldaram. Melhor plano:', o: ['All-in || Arrisca o torneio contra quem o cobre.', 'Raise de 3 BB e pagar all-in || KJ não tem 71%.', '*Limp ou fold/raise pequeno com plano de foldar a pressão || Mantém o pote pequeno contra o único que o elimina.', 'Pagar qualquer all-in dele || Exige 71%.'], w: 'O 2º contra o líder tem o maior BF da mesa.' },
      { t: 'tf', c: 'ITM', a: false, q: 'Depois de entrar na premiação, subir algumas posições sem risco costuma ser o maior gerador de ROI.', w: 'A maior parte do dinheiro está nas três primeiras colocações.', x: 'Degraus intermediários valem frações de buy-in.' }] });

  PA.chapter({ id: 'headsup', m: 'm11', title: 'Heads-up', min: 16, lv: 3,
    goals: ['Adaptar ranges e agressão ao jogo de dois.', 'Usar o botão corretamente em cada profundidade.', 'Explorar tendências rapidamente.'],
    body: String.raw`
Heads-up vale o maior salto de prêmio do torneio e é a situação menos treinada. **O ICM desaparece**: jogue cEV puro.

## Mecânica

Botão = SB: age primeiro pré-flop, por último depois. Você joga 50% das mãos em cada posição, e os blinds chegam sempre.

## Botão por profundidade

| Stack efetivo | Botão | BB |
|---|---|---|
| 40 BB ou mais | Joga 80 a 90%: raise 2 a 2,2 e alguns limps | Defende 60 a 70%; 3-bet 12 a 18% |
| 20 a 40 | Raise 2 e muitos limps | Defende 65%; reshove com Ax, pares, KQ |
| 10 a 20 | Limps + all-ins + min-raises | All-in sobre limp com 20 a 30% |
| Menos de 10 | All-in ou fold | Tabela abaixo |

Push/fold heads-up calculado, com ante de 1 BB:

| BB efetivos | SB all-in | BB paga |
|---|---|---|
| 15 | 64% | 42% |
| 10 | 74% | 57% |
| 7 | 81% | 75% |
| 5 | 86% | 95% |

@tool pushfold s=10,10 a=1

## Força relativa

Uma mão aleatória tem par ou melhor no river 82,6% das vezes, mas no **flop** só um terço acerta. Segundo par é mão de valor; ás alto vence com frequência; top pair joga o stack com 25 BB.

- C-bet pequena com 70 a 80% do range.
- O BB dá check-raise mais: 12 a 20%.
- Bluff catchers sobem de categoria.

::: math Quanto vale a posição?
No limit resolvido (Cepheus), o botão ganha cerca de 0,09 BB por mão no equilíbrio. Em no-limit com 20 a 40 BB a vantagem é da mesma ordem ou maior. Quem folda o botão 30% das vezes devolve essa vantagem.
:::

## Ajustar rápido

Em 20 mãos você já tem sinais:

| Observação | Ajuste |
|---|---|
| Folda BB mais de 45% | Raise 100% dos botões |
| Limpa muito e folda a raise | Ataque limps com 3 a 3,5 BB |
| Nunca 3-beta | Raise 90%, value bet mais fino |
| C-bet 100% | Check-raise e float mais |
| Paga tudo | Só valor; tamanhos maiores |

::: err Esperar cartas
Com 2,5 BB por mão no centro (com ante), foldar três botões seguidos com 20 BB custa quase 10% do stack.
:::

::: ok [9d 6d] no botão, 25 BB
Raise ou limp. Está no top 70% e joga em posição.
:::

::: no [Ac 3h] no BB, 8 BB, SB empurra, você folda “porque é um ás fraco”
A3o tem 53% contra 77% das mãos; precisa de 42%.
:::

::: solved Exercício resolvido: plano de 12 BB
SB com [Js 7s], 12 BB. Opções: all-in (equilíbrio de 70% inclui J7s), limp ou min-raise. Contra um BB que paga 35%: $f=0{,}65$; equity de J7s contra 35%: 38%.
$$EV=0{,}65\cdot2{,}5+0{,}35\,[0{,}38\cdot13{,}5-0{,}62\cdot11{,}5]=1{,}63+0{,}35\,(5{,}1-7{,}1)=+0{,}9\text{ BB}$$
Contra um BB que paga 60%, a equity sobe para 43%: $1{,}0+0{,}6\,(5{,}8-6{,}6)=+0{,}5$. Lucrativo nos dois casos.
:::
`,
    links: ['steal|blind contra blind', 'very-short|push/fold', 'exploit-base|ajustar rápido'],
    sum: ['Heads-up é cEV puro.', 'Jogue 80% ou mais dos botões com 40 BB.', 'Mãos médias viram mãos de valor.', 'Leia e ajuste em 20 mãos.'], refs: ['cepheus', 'jam2', 'mit15-4'],
    quiz: [
      { t: 'mc', c: 'Heads-up', q: 'Por que o ICM não afeta decisões no heads-up final?', o: ['Porque os blinds são altos || Irrelevante.', '*Porque o 2º prêmio já é de ambos e só a diferença está em jogo, proporcional às fichas || Valor linear.', 'Porque só há um prêmio || Há dois, um garantido.', 'Porque ninguém calcula || A matemática vale do mesmo jeito.'], w: 'Dois jogadores, um prêmio incremental: winner takes all.' },
      { t: 'num', c: 'Heads-up', q: 'Ambos com 9 BB (ante de 1 pago pelo BB além). SB empurra. Qual a equity mínima do BB? (falta 8; pote final 19)', a: 42.1, tol: .8, u: '%', w: 'Preço sem SB morto, porque ele é o agressor.', f: '$$\\frac{8}{19}=42{,}1\\%$$' },
      { t: 'mc', c: 'Ajuste heads-up', q: 'Em 25 mãos, o adversário foldou o BB em 11 de 13 raises seus. Você deve:', o: ['Reduzir raises para parecer sólido || Contra quem folda, aumente.', '*Aumentar para perto de 100% dos botões até ele reagir || 85% de folds.', 'Mudar para limps || Perde os folds.', 'Subir o tamanho || O pequeno já funciona.'], w: 'A amostra é pequena, mas o sinal é extremo e o custo de testar é baixo.' },
      { t: 'tf', c: 'Heads-up', a: true, q: 'Segundo par em board seco é, em heads-up com 25 BB, frequentemente uma mão de duas apostas de valor.', w: 'Os ranges são tão largos que muitas mãos piores pagam.', x: 'Usar padrões de mesa cheia subvaloriza sua mão.' }] });

  PA.chapter({ id: 'pko', m: 'm11', title: 'Progressive Knockout (PKO)', min: 24, lv: 3,
    goals: ['Converter bounty em fichas e recalcular pot odds.', 'Entender cobertura, bounty progressivo e fase.', 'Ajustar all-ins, calls e aberturas.'],
    body: String.raw`
::: def PKO
Parte do buy-in (em geral 50%) forma bounties. Ao eliminar alguém, você recebe **metade** do bounty em dinheiro e a outra metade se soma ao **seu**. O campeão fica com o próprio.
:::

## Do dinheiro às fichas

::: math Valor do bounty em fichas
Buy-in 20: 10 no prize pool regular, 10 de bounty. Stack inicial $S_0$ corresponde a 10 de prêmio regular. Eliminar alguém com bounty $B$ rende na hora $B/2=5$, mais $B/2$ na sua cabeça, que você só recebe se vencer o torneio (ou conta parcialmente, por ter mais fichas).
$$\text{fichas equivalentes}=\frac{B\,[\frac12+\frac12\lambda]}{\text{prêmio regular}}\cdot S_0$$
$\lambda$: fração que você atribui à parte progressiva (0 a 0,5; 0,3 é um ponto de partida). No início: $\frac{10\cdot0{,}65}{10}S_0=0{,}65\,S_0$.
:::

No **início**, um bounty vale cerca de meio a dois terços do stack inicial. Com stack inicial de 100 BB, são 50 a 65 BB! Mais tarde, com blinds altos, o mesmo valor em fichas representa **menos BB**, a não ser que o bounty do alvo tenha crescido.

## Pot odds com bounty

$$e_{min}=\frac{C}{P+C+B_{f}}$$
$B_f$: bounty em fichas, **só se você cobre** o vilão.

@tool pkocalc

::: ex Meio do torneio
All-in de 20 BB, 6 BB mortos, bounty de 8 BB equivalentes. Sem bounty: $\frac{20}{46}=43{,}5\%$. Com: $\frac{20}{54}=37\%$. Mãos como KTo, 55 e A7o entram no range de call.
:::

## Cobertura muda tudo

| Situação | Efeito |
|---|---|
| Você cobre | Chamadas e isolamentos mais largos |
| Você é coberto | Seu all-in tem **menos** fold equity: empurre um pouco mais apertado e com mãos que têm equity |
| Dois podem eliminar o mesmo curto | Isole com all-in para disputar sozinho |

Equilíbrio calculado, 4 jogadores (18, 12, 25 e 20 BB; bounty de 6 BB cada, ante de 1):

| | All-in sem | All-in com | Call do BB sem | Call do BB com |
|---|---|---|---|---|
| CO 18 | 28% | 27% | 18% | **30%** |
| BTN 12 | 39% | 40% | 30% | **65%** |
| SB 25 | 56% | **73%** | 34% | 45% |

O BB cobre CO e BTN e paga quase o dobro. O SB cobre o BB e empurra bem mais, porque ganha bounty quando é pago e vence.

@tool pko-jam

## Por fase

- **Início:** bounties enormes em relação ao pote. Jogue por eliminações quando cobre; entre em potes com curtos; 3-bet para isolar.
- **Meio:** ajustes moderados, 4 a 8 pontos de equity.
- **Bolha:** o bounty **contrabalança** o ICM: alguns bounties superam o min-cash. Médios podem pagar curtos mais largo.
- **Mesa final:** bounties acumulados podem valer mais que saltos de prêmio. Calcule caso a caso; e cuide para não perder o **seu** próprio bounty grande, que vale parte do campeonato.

::: err Três erros
1. Pagar mais largo **sem cobrir**.
2. Tratar o bounty cheio como dinheiro imediato.
3. Ignorar o pote: caçar um bounty de 2 BB com mão dominada.
:::

::: ok [Ks Ts], BB, 40 BB; BTN de 9 BB empurra 45%, bounty equivalente a 6 BB
Preço: $\frac{8}{19{,}5+6}=31\%$. KTs tem 54%. Repare que até [Jd 5c], com 34%, já seria **call**.
:::

::: no Mesma mão com 7 BB, contra o all-in de 9 BB
Você não cobre. Preço normal, sem bounty.
:::

::: solved Exercício resolvido: isolar
CO de 6 BB vai all-in (bounty de 7 BB). BTN paga. Você no BB com [Ad Js] e 45 BB; BTN tem 30. Pagar 5 BB: disputa o bounty contra dois. All-in: se BTN folda (range limitado, talvez 75%), você joga sozinho pelo pote de $6+6+6+0{,}5+1=19{,}5$ mais 7 de bounty, com cerca de 58%.
$$0{,}58\cdot(13{,}5+7)-0{,}42\cdot5=11{,}9-2{,}1=+9{,}8$$
nessa parte. Contra o call do BTN em 25%, você tem cerca de 40 a 45% num pote de 65. O risco é grande, mas o ganho médio favorece o isolamento contra pagadores fracos.
:::
`,
    links: ['pot-odds|fórmula base', 'mystery|outra estrutura', 'icm-aplicacoes|combinação com ICM'],
    sum: ['Converta o bounty em fichas e some ao pote que você ganha.', 'Só vale se você cobre.', 'Quem é coberto tem menos fold equity.', 'O peso em BB é máximo no início e volta a crescer com bounties acumulados.'], refs: ['gtow', 'mit15-3'],
    quiz: [
      { t: 'num', c: 'Bounty em PKO', q: 'Você cobre. Faltam 12 BB, o pote antes do call tem 16 BB, bounty equivalente a 5 BB. Equity mínima?', a: 36.36, tol: .8, u: '%', w: 'Sem bounty seriam 42,9%.', f: '$$\\frac{12}{16+12+5}=36{,}4\\%$$' },
      { t: 'mc', c: 'Cobertura', q: 'Em um PKO, você tem 14 BB e o BB tem 30. Comparado a um torneio normal, seu all-in do BTN deve ser:', o: ['Muito mais largo, para ganhar bounties || Você não elimina quem o cobre.', '*Um pouco mais apertado ou com mãos de mais equity || O BB pagará mais largo.', 'Igual || A fold equity caiu.', 'Só com pares || Exagero.'], w: 'Quem cobre ganha incentivo para pagar.' },
      { t: 'mc', c: 'Valor do bounty', q: 'Por que o mesmo bounty em dinheiro vale mais BB no nível 2 do que no nível 15?', o: ['Porque os jogadores são piores || Não altera a conversão.', '*Porque as fichas que ele representa são as mesmas, e o BB cresceu || Conversão por stack inicial.', 'Porque o ICM é maior no início || É menor.', 'Não vale || Vale.'], w: 'O equivalente em fichas é aproximadamente fixo; em BB encolhe com os níveis.' },
      { t: 'tf', c: 'PKO e ICM', a: true, q: 'Na bolha de um PKO, um stack médio pode ter justificativa para pagar um curto com range mais largo do que na bolha de um torneio regular.', w: 'O bounty é dinheiro garantido imediato e pode superar o risk premium contra um curto, contra quem o BF já é baixo.', x: 'Contra quem o cobre, o ICM continua dominando.' }] });

  PA.chapter({ id: 'mystery', m: 'm11', title: 'Mystery Bounty e estruturas rápidas', min: 14, lv: 3,
    goals: ['Avaliar um mystery bounty pelo valor médio e pela fase.', 'Preparar o stack para o início dos bounties.', 'Ajustar a estratégia a turbos e hypers.'],
    body: String.raw`
## Mystery Bounty

::: def
Parte do prize pool vai para envelopes de valor sorteado, entregues por eliminação **a partir de certo ponto** (em geral, dia 2 ou após a premiação). A distribuição é muito desigual: muitos pequenos, poucos enormes.
:::

### Quanto vale um envelope?

::: math Valor esperado
$$E[B]=\frac{\text{pool de bounties restante}}{\text{envelopes restantes}}$$
Exemplo: 150 envelopes somam 150.000: média de 1.000. Se um de 50.000 já saiu: $\frac{100.000}{149}=671$. **A média muda a cada sorteio**: acompanhe os que restam.
:::

Converta em fichas como no PKO, com uma diferença: o valor é **integral e imediato** (não vai para sua cabeça). $B_f=\frac{E[B]}{\text{valor médio de prêmio por ficha}}$.

### Antes dos bounties

Joga-se torneio regular, com um detalhe: chegar com **stack grande** ao início dos bounties vale mais do que o ICM comum indica, porque quem cobre elimina. Isso reduz a pressão da bolha: alguns aceitam mais risco. Quem chega com 5 BB premia, mas vira alvo de todos.

### Quando começam

A primeira volta é frenética. Curtos valem muito e serão pagos por vários.
- **Você cobre muitos:** calls bem mais largos contra curtos; isole.
- **Você é curto:** sua fold equity quase some. Espere mãos com **equity**: Axs, pares, broadways; evite lixo com blocker.
- **Médio:** evite confrontos com quem o cobre; ataque curtos.

::: ex
Média de envelope 1.000; o prêmio regular restante é de 500.000 para 25 milhões de fichas: cada BB (20.000 fichas) vale 400. O bounty médio equivale a **2,5 BB**. Num pote de 18 BB com call de 8: de $\frac{8}{26}=30{,}8\%$ para $\frac{8}{28{,}5}=28\%$. Modesto! O barulho em torno do envelope grande costuma exceder o valor médio.
:::

::: err Pagar “pelo envelope de 50 mil”
Você ganha a **média**, não o máximo. Em termos de decisão, um envelope com 1 chance em 149 de valer 50.000 contribui com 336.
:::

## Turbos e hypers

| | Regular | Turbo | Hyper |
|---|---|---|---|
| Voltas por nível | 3 a 5 | 1 a 2 | menos de 1 |
| Stack médio na bolha | 25 a 35 BB | 14 a 20 | 8 a 12 |
| Decisões dominantes | Pós-flop e 3-bet | Reshove e push/fold | Push/fold e ICM |

Ajustes:
1. **Aja um nível antes.** Se os blinds sobem em duas mãos, seu stack já é menor do que parece.
2. **Menos especulação**, mais equity bruta.
3. **Domine as tabelas** de 6 a 15 BB e o ICM: é onde está a vantagem.
4. **Volume:** ROI menor, mais torneios. Controle a banca pelo desvio-padrão.
5. **Vantagem futura pequena:** não recuse spots de +0,2 BB.

::: ok Hyper, 9 BB, blinds sobem em 1 mão, CO, [Qh 9h]
All-in. Em uma mão você teria 6 BB no novo nível.
:::

::: solved Exercício resolvido: mystery na prática
Prize pool regular restante 200.000, 80 jogadores, 8 milhões de fichas, BB 25.000. Envelopes: 80 somando 96.000. O BTN, com 7 BB, empurra; você cobre no BB com [Td 8d].

$E[B]=1.200$. Valor de 1 BB: $\frac{25.000}{8.000.000}\cdot200.000=625$. Bounty: 1,9 BB. Preço: falta 6; pote final 15,5 + 1,9: $\frac{6}{17{,}4}=34{,}5\%$. T8s tem 41% contra 47% das mãos: call (seria call também sem bounty: 38,7%).
:::
`,
    links: ['pko|a base do cálculo', 'formatos|estruturas', 'very-short|tabelas para turbos'],
    sum: ['Envelope vale a média dos restantes, não o máximo.', 'Chegue ao início dos bounties com stack que cobre.', 'Curto em mystery tem pouca fold equity: priorize equity.', 'Em turbos, aja antes do próximo nível e domine push/fold.'], refs: ['gtow', 'mit16-3'],
    quiz: [
      { t: 'num', c: 'Mystery bounty', q: 'Restam 60 envelopes que somam 90.000, e um de 30.000 acaba de sair. Qual a nova média?', a: 1017, tol: 15, u: '', w: 'Retire o valor e o envelope.', f: '$$\\frac{60.000}{59}=1.017$$' },
      { t: 'mc', c: 'Mystery bounty', q: 'Dois níveis antes de os bounties começarem, você tem 9 BB e já está premiado. Faz sentido:', o: ['Foldar até começarem || Chegará com 4 BB, alvo de todos.', '*Buscar dobrar agora, enquanto ainda há fold equity || Cobrir valerá mais quando os envelopes abrirem.', 'Só jogar AA || Improvável.', 'Tanto faz || O stack na abertura tem valor extra.'], w: 'Eliminar exige cobrir.' },
      { t: 'tf', c: 'Turbo', a: true, q: 'Em um hyper-turbo, recusar um all-in de EV pequeno mas positivo esperando um melhor é um erro mais caro que em um torneio regular.', w: 'Restam menos mãos, e cada espera custa proporcionalmente mais blinds.', x: '“Falso” aplica paciência de estrutura lenta.' }] });

  PA.exam('m11', [
    { t: 'mc', c: 'Fases', q: 'Em qual fase o mesmo call de all-in com AQo contra 25% das mãos (56% de equity, preço de 45%) tem maior chance de ser **errado**?', o: ['Nível 3 || cEV: +11 pontos.', 'Meio, longe do prêmio || BF de 1,1: ainda bom.', '*Mesa final, 2º em fichas contra o líder, dois curtos || Exige cerca de 66%.', 'Heads-up || cEV puro.'], w: 'O preço em dinheiro varia com o bubble factor.' },
    { t: 'num', c: 'Bounty em PKO', q: 'Buy-in 50 (25 regular, 25 bounty). Stack inicial de 20.000 fichas. Com λ = 0,3, quantas fichas vale um bounty inicial?', a: 13000, tol: 200, u: 'fichas', w: 'Metade na hora, metade ponderada.', f: '$$\\frac{25\\,(0{,}5+0{,}5\\cdot0{,}3)}{25}\\cdot20.000=13.000$$' },
    { t: 'mc', c: 'Bolha e bounty', q: 'PKO, bolha, você é médio com 24 BB. Um curto de 5 BB (bounty equivalente a 6 BB) empurra e a ação volta a você no BB. [Qd 7d]. Preço sem bounty: 31% de equity; a melhor resposta é:', o: ['Fold: é bolha || Contra 5 BB seu BF é baixo.', '*Call || O bounty derruba a exigência para cerca de 21 a 25%.', 'All-in por mais || Já é o máximo dele.', 'Depende de ser suited || Ajuda, mas já é claro.'], w: 'Curto, bounty alto e cobertura: três razões na mesma direção.' },
    { t: 'tf', c: 'Mesa final', a: false, q: 'Na mesa final, o chip leader deve evitar confrontos com todos para proteger a liderança.', w: 'Contra curtos ele joga quase cEV e, contra médios, pressiona. O confronto a evitar é com o segundo em fichas.', x: 'Proteger a liderança foldando desperdiça o maior ativo do líder.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
