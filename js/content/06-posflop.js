(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm6', n: 6, lv: 3, title: 'Estratégia Pós-flop', short: 'Texturas, vantagens, c-bet, linhas, sizing e cada street.', intro: 'Depois do flop não há tabela que baste. O método é sempre o mesmo: como este board atinge os dois ranges, quem tem as mãos muito fortes, quanto dinheiro falta, e o que cada parte do meu range quer fazer.', tools: ['flop-lab', 'postflop', 'river', 'equity', 'stackef', 'foldeq'] });

  PA.chapter({ id: 'texturas', m: 'm6', title: 'Textura do board', min: 18, lv: 2,
    goals: ['Classificar qualquer flop por altura, conexão, naipe e pareamento.', 'Prever quanto a hierarquia de mãos mudará nas próximas cartas.', 'Relacionar textura a frequência e tamanho de aposta.'],
    body: String.raw`
::: def Textura
Conjunto de características do board que determina quantas mãos fortes e quantos draws existem, e quanto a força relativa pode mudar.
:::

## Quatro eixos

| Eixo | Tipos | Pergunta que responde |
|---|---|---|
| **Altura** | High-card ([Ah Kd 4c]), médio, low ([5h 4d 2c]) | Que range tem mais dessas cartas? |
| **Conexão** | Conectado ([9h 8d 7c]), desconectado ([Kd 7c 2s]) | Quantas sequências e draws? |
| **Naipe** | Rainbow (39,8%), two-tone (55,1%), monotone (5,2%) | Há flush ou flush draw? |
| **Pareamento** | Pareado (16,9%), não pareado, trincado (0,24%) | Quantas trincas e fulls? |

## Seco e molhado, estático e dinâmico

**Seco (*dry*)**: poucos draws; quem está na frente tende a continuar. **Molhado (*wet*)**: muitos draws; quase todas as mãos têm equity. **Estático**: as próximas cartas pouco mudam a ordem. **Dinâmico**: mudam muito.

Seco costuma ser estático, mas não sempre. [Ts 6d 2c] é seco e *dinâmico*: qualquer overcard no turn (16 cartas) muda o top pair. [Ah Ad 7c] é seco e estático.

::: math Quantos turns mudam tudo?
Top pair [Tc 9c] em [Ts 6d 2c]: J, Q, K, A são 16 de 47 cartas, 34%. Top pair [Ac 9c] em [As 6d 2c]: não há overcard possível. A mesma “força” (top pair) pede tratamento diferente: a primeira quer proteção e valor agora; a segunda pode esperar.
:::

@tool flop-lab

## O que cada família pede

**High-card seco** ([Ks 7d 2c], [Ah 8c 3d]): favorece quem abriu. Aposta pequena e frequente. Poucas mãos do defensor podem continuar.

**Broadway conectado** ([Ks Qd Th]): o agressor tem mais AK, KK, QQ, AJ; mas o defensor tem QT, KT, J9 e draws. Aposta maior, menos frequente.

**Médio conectado** ([9h 8h 7c], [Jd Ts 8s]): equities próximas; o BB tem mais dois pares e sequências baixas. Muitos checks. A aula 2 (2016) é direta: “não blefe flops assustadores com lixo total”.

**Baixo** ([5h 4d 2c], [6s 5c 3d]): o defensor tem mais sets, dois pares e sequências; o agressor tem mais overpairs. Apostas menos frequentes e maiores, porque overpairs precisam cobrar 6 outs de todo mundo.

**Pareado** ([Qs Qd 6h], [7c 7h 2d]): poucas combinações conectam; ninguém tem muita coisa. Aposta pequena e muito frequente em boards altos pareados. Nos baixos ([5s 5d 4h]) o BB tem mais trincas.

**Monotone** ([Jh 8h 3h]): flushes prontos reduzem o valor de sets e top pairs. Apostas pequenas, muitos checks. Uma carta alta do naipe vale mais que um par médio.

**Trincado** ([8s 8d 8c]): quase ninguém tem o quarto 8; vence carta alta e pares na mão. Apostas mínimas com quase tudo.

::: src Textura e sizing na aula 4 (2016)
“Boards secos: aposte frações pequenas; o oponente pode não ter odds para pagar mesmo assim. Boards com draws: aposte frações grandes antes do river, não coloque dinheiro sem ter nada e não faça slow-play.” O resumo continua válido como ponto de partida.
:::

::: err Classificar só pelo que ajuda a sua mão
“Flop ótimo: acertei top pair.” O flop que lhe deu top pair em [9h 8h 7c] também deu ao vilão 40 draws, dois pares e sequências. A textura descreve **os dois ranges**.
:::

::: solved Exercício resolvido: compare os dois flops
Você tem [Qs Qd]. Flop A [Kd 7c 2s]; flop B [9h 8h 7c].

- A: 3 combos de sets de cada valor, KX do vilão vence você; quase nenhum draw. QQ é mão média forte: aposta pequena ou check, rumo a um showdown barato.
- B: QQ vence todos os pares, mas perde para JT, 65, T6, sets e dois pares; e 13 ou mais outs perseguem você. QQ quer apostar grande no flop e reavaliar em turns ruins (J, T, 6, 5, copas).

Em A sua mão está **definida**; em B, **vulnerável**. A segunda aposta mais, apesar de haver mais mãos que a vencem.
:::
`,
    links: ['vantagens|quem o board favorece', 'cbet|transformar textura em frequência', 'sizing|transformar textura em tamanho'],
    sum: ['Quatro eixos: altura, conexão, naipe, pareamento.', 'Estático ou dinâmico importa mais que “bom ou ruim para mim”.', 'High-card seco favorece o agressor; médio conectado equilibra ou inverte.', 'Boards dinâmicos pedem apostas maiores com mãos vulneráveis.'], refs: ['mit16-4', 'mit16-2', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Textura', q: 'Qual destes flops é seco **e** dinâmico?', o: ['[As 7d 2c] || Seco e estático: não há overcard ao ás.', '*[Td 5s 2h] || Poucos draws, mas J, Q, K e A mudam o top pair.', '[Jh Th 9s] || Molhado e dinâmico.', '[Kc Kd 6s] || Seco e estático.'], w: 'Dinamismo é quanto a ordem das mãos muda com as próximas cartas, não a quantidade de draws.' },
      { t: 'num', c: 'Textura', q: 'Você tem [Jc Td] no flop [Js 6h 3d]. Quantas cartas no turn trazem uma overcard ao valete?', a: 12, tol: 0, u: 'cartas', w: 'Q, K e A: quatro de cada, nenhuma conhecida.', f: '$$\\frac{12}{47}=25{,}5\\%$$' },
      { t: 'mc', c: 'Textura e ranges', q: 'BB paga UTG. Em qual flop o BB tem a menor desvantagem?', o: ['[Ah Kd 4c] || UTG tem todos os AA, KK e AK: equity de cerca de 63%.', '[Qs Qd 6h] || UTG com cerca de 60%.', '*[9h 8h 7c] || Equities quase iguais e mais sequências e dois pares no BB.', '[Kd 7c 2s] || UTG com cerca de 59%.'], w: 'O laboratório de flops mostra cerca de 53% para o UTG em 9-8-7, contra 63% em A-K-4.' },
      { t: 'tf', c: 'Boards monotone', a: true, q: 'Em [Kd 9d 4d], um set sem carta de ouros é menos valioso (em relação ao pote) do que em [Kd 9s 4c].', w: 'Flushes prontos o vencem e um quarto ouro torna a mão difícil de jogar, embora ainda tenha 10 outs para full a partir do turn.', x: '“Falso” trata a categoria da mão como fixa, sem considerar o board.' }] });

  PA.chapter({ id: 'vantagens', m: 'm6', title: 'Vantagem de range, de nuts, posicional e iniciativa', min: 18, lv: 3,
    goals: ['Diferenciar vantagem de equity e vantagem de nuts.', 'Derivar frequência e tamanho de aposta dessas vantagens.', 'Reconhecer cartas que transferem vantagem.'],
    body: String.raw`
::: def Quatro vantagens
- **Range / equity advantage:** seu range tem mais equity média que o do outro neste board.
- **Nut advantage:** seu range tem **mais mãos muito fortes** (dois pares ou melhor, em proporção).
- **Posicional:** você age por último.
- **Iniciativa:** você fez a última agressão. É convenção, não força: vale porque costuma vir acompanhada das duas primeiras.
:::

## O que cada uma permite

| Vantagem | Permite |
|---|---|
| De equity | Apostar **com mais frequência** |
| De nuts | Apostar **mais alto** (inclusive overbet) |
| Posicional | Realizar equity, apostar valor fino |
| Nenhuma | Dar check e jogar de forma defensiva |

::: int Por que nuts dão tamanho
Uma aposta grande faz o defensor continuar só com o topo. Se o seu topo é mais forte que o dele, isso é ótimo; se é mais fraco, você está inflando o pote para as mãos que o vencem. Quem não tem nuts não pode apostar grande sem ser punido.
:::

## Medindo com ranges do curso

Equity do agressor contra o call do BB, calculada pela plataforma (ranges didáticos):

| Flop | UTG contra BB (40 BB) | BTN contra BB (100 BB) |
|---|---|---|
| [Ah Kd 4c] | 63% | 53% |
| [As 7d 2c] | 63% | 52% |
| [Qs Qd 6h] | 60% | 54% |
| [Ks 7d 2c] | 59% | 52% |
| [Ad 8d 3d] | 58% | 52% |
| [5h 4d 2c] | 57% | 52% |
| [7c 6d 2s] | 56% | 50% |
| [9h 8h 7c] | 53% | 50% |

Duas lições. **Primeira:** o range mais apertado tem vantagem em quase todo board, porque é mais forte desde o início. **Segunda:** o BTN largo tem vantagem pequena. Ele ainda aposta bastante porque tem posição e **todos os AA, KK, QQ e AK**, que o BB teria reaumentado: a vantagem de nuts é maior que a de equity.

## Range limitado (*capped*)

Quando uma ação exclui as melhores mãos, o range fica com teto. O BB que só pagou contra o BTN não tem AA, KK, QQ nem AK. Em [Ah Kd 4c], suas melhores mãos são A4s, 44 e às vezes AK com slow-play. Contra um teto, **apostas grandes e overbets** ficam mais fortes: ele não pode responder com nuts.

Outras ações que limitam: dar check no flop em board molhado; pagar duas apostas sem aumentar em board com draws.

## Cartas que transferem vantagem

| Flop | Turn | Quem ganha |
|---|---|---|
| [Jh 7c 3d] | [As] ou [Kd] | Agressor pré-flop |
| [Ks 8d 4c] | [4h] | Pagador (mais 4x) |
| [Qh 9h 5c] | [Jh] ou [Td] | Quem tem mais flushes e conectadas: em geral o pagador |
| [Ah 9c 4d] | [2s] | Ninguém (*blank*): a vantagem anterior continua |

::: ex Barrel no lugar certo
BTN aposta 1/3 em [Jh 7c 3d], BB paga. Turn [As]. O BTN tem todos os AK–A8 e AA; o BB, que pagou, tem pares de valete, 7x e poucos ases (ATs–A6s fracos já teriam foldado parte). O BTN aposta 2/3 com valor (Ax, sets, dois pares) **e** com KQ, KT, Q9: a carta é dele.
:::

::: err Confundir iniciativa com vantagem
“Fui eu que aumentei, então aposto.” Em [7h 6h 5c] contra o BB, iniciativa sem vantagem é um convite ao check-raise.
:::

::: solved Exercício resolvido: escolha o plano
CO abre, BB paga, 45 BB. Flop [8s 7d 5s].

- **Equity:** próxima de 50%.
- **Nuts:** o BB tem 96s, 64s, 85s, 75s, 87 e 55; o CO tem 96s, 88, 77, 55 e todos os overpairs.
- **Posição:** CO.

**Plano do CO:** check frequente (60% ou mais). Aposta grande (2/3 a 3/4) com overpairs 99–JJ vulneráveis, sets, 87, e draws fortes ([As 9s], T9). Dá check com AK, AQ sem espadas e com parte dos overpairs altos, que são menos vulneráveis. **Contra check-raise:** continue com overpair + projeto, sets e draws; folde AA sem espada só diante de muita ação de jogadores passivos.
:::
`,
    links: ['texturas|a base visual', 'polar-linear|ranges com e sem topo', 'cbet|aplicação direta', 'sizing|overbets'],
    sum: ['Vantagem de equity sustenta frequência; de nuts, tamanho.', 'Range limitado é alvo de apostas grandes.', 'Turn e river podem transferir vantagem; pergunte de quem é a carta.', 'Iniciativa só vale quando acompanhada de vantagem.'], refs: ['mit16-2', 'mit15-8', 'gtow'],
    quiz: [
      { t: 'mc', c: 'Vantagem de nuts', q: 'BTN contra BB (pote de raise simples), flop [As Kc 7d]. O principal motivo para o BTN poder usar apostas grandes é:', o: ['Ter mais equity média || É só cerca de 53%.', '*Ter AA, KK e AK, que o BB teria reaumentado pré-flop || Vantagem de nuts com o BB limitado.', 'Agir por último || Ajuda, mas não define tamanho.', 'O board ser seco || Boards secos também aceitam aposta pequena.'], w: 'Tamanho vem do topo do range.' },
      { t: 'mc', c: 'Cartas que mudam vantagem', q: 'CO apostou [Qd 8c 3h] e o BB pagou. Qual turn é o **melhor** para o CO continuar blefando?', o: ['[8h] || O BB tem mais 8x.', '[9s] || Conecta JT, T9, 98 do BB.', '*[Kd] || AK, KQ, KJ e KK estão mais no range do CO.', '[3c] || Quase neutra.'], w: 'Overcards ao board favorecem quem abriu.' },
      { t: 'tf', c: 'Iniciativa', a: false, q: 'O agressor pré-flop deve apostar todo flop, porque tem a iniciativa.', w: 'A iniciativa não altera as cartas. Em boards que favorecem o range do pagador, o check é a base.', x: 'A c-bet automática foi conselho de uma época em que os adversários foldavam demais.' },
      { t: 'mc', c: 'Range limitado', q: 'O vilão dá check no flop [Ts 9s 4d] em posição, depois de abrir pré-flop. No turn [2c], qual conclusão é mais útil?', o: ['Ele tem trinca e está armando || Possível, mas raro num board tão molhado.', '*Seu range está limitado: mãos muito fortes teriam apostado o flop || Você pode apostar com frequência, inclusive grande.', 'Ele desistiu e vai foldar tudo || Tem pares médios e ás alto que pagam uma vez.', 'Nada mudou || O check foi informação.'], w: 'Em boards dinâmicos, mãos fortes apostam para cobrar draws. O check retira boa parte delas.' }] });

  PA.chapter({ id: 'cbet', m: 'm6', title: 'Continuation bet', min: 24, lv: 2,
    goals: ['Decidir frequência e tamanho da c-bet por board, posição e adversário.', 'Selecionar mãos para apostar e para dar check.', 'Reagir a check-raise e a call.'],
    body: String.raw`
::: def C-bet
Aposta no flop feita por quem deu o último raise pré-flop.
:::

## Por que funciona

Mãos não pareadas erram o flop cerca de dois terços das vezes. Quem aposta com a história mais forte pressiona um range que, em maioria, não tem nada. Com aposta de 1/3, alfa é 25%: o BB costuma foldar mais que isso em boards secos.

::: src O que mudou desde 2004–2015
Harrington e a aula 5 do MIT (2015) recomendavam c-bet de cerca de 2/3 do pote com **qualquer** mão em que se foi o agressor. Funcionava porque os adversários foldavam demais. Hoje a base é: tamanho **menor** em boards secos, **mais checks** em boards que favorecem o pagador, e nenhuma aposta automática.
:::

## Três configurações em posição, contra o BB

| Board | Frequência | Tamanho | Razão |
|---|---|---|---|
| Seco alto, pareado alto ([Kd 7c 2s], [Qs Qd 6h]) | 70 a 90% | 25 a 33% | Vantagem de range, poucos draws |
| Intermediário ([Js 8d 4s]) | 45 a 60% | 50 a 66% | Draws a cobrar, vantagem moderada |
| Conectado médio/baixo ([9h 8h 7c], [6d 5s 4s]) | 25 a 40% | 66 a 80% | Vantagem pequena, mãos vulneráveis |

(Faixas ilustrativas, compatíveis com princípios de solver; frequências exatas dependem de ranges, stack e sizings.)

Fora de posição (por exemplo, UTG contra BTN) reduza tudo: mais checks, inclusive com mãos fortes, porque o vilão pode apostar por você.

## Quais mãos apostar

::: math As três perguntas
1. **Valor:** mãos piores pagam? 2. **Negação:** o que folda tinha equity relevante? 3. **Futuro:** em quais turns posso continuar?
:::

- **Aposte:** top pair ou melhor; draws fortes; mãos sem showdown com backdoors ([Qs Js] em [Kd 7s 2c]).
- **Dê check:** par médio, ás alto com showdown, mãos muito fortes em boards estáticos (às vezes), e ar **sem** backdoors.

A aula 7 (2016) lista o outro lado: não aposte quando sua mão é tão dominante que o vilão precisa melhorar para pagar; quando tem showdown decente; quando está em posição e quer carta grátis; quando há gente demais no pote.

::: ex Mesmo flop, quatro mãos (BTN × BB, [Ks 7d 2c], pote 5,5)
- [Kh Jd]: 1/3. KT, K9 e 7x pagam.
- [Qs Js]: 1/3. Backdoor flush e sequência; muitos turns bons.
- [7h 7c]: aposte também. Set quer pote; o board não tem draws, mas K paga.
- [Ah 5h]: check ou 1/3. Ás alto vence draws e perde para pares; sem backdoor de copas, tende a check.
:::

## Contra a resposta

**Call:** o range dele encolhe para pares, draws e ás alto com backdoor. Planeje o turn: quais cartas são suas?

**Check-raise:** em boards secos é polarizado (sets e blefes); em molhados, dois pares, sets e draws. Contra passivos, é valor. Defenda pelo preço: c-bet 1/3 num pote de 6 (2 BB), check-raise para 7: faltam 5 num pote de 15, preço de 25%. Top pair, draws e overpairs continuam.

## Multiway

Com três ou mais jogadores, a chance de alguém ter acertado cresce. Se cada um falha 65% das vezes, dois falham juntos 42%, três, 27%. Aposte por valor, com sizing próximo de 1/2, e blefe só com draws ao nuts. A aula 2 (2016): “não tente blefar três ou mais pessoas, mesmo que o flop pareça seguro”.

## Exploração

| Leitura | Ajuste |
|---|---|
| Fold to c-bet acima de 60% | Aposte 1/3 com quase tudo |
| Calling station | Só valor, tamanho maior |
| Check-raise alto | Mais checks com médias; pague mais leve |
| Paga flop e folda turn (*one and done*) | C-bet pequena e segundo barrel grande |

::: solved Exercício resolvido: EV da c-bet de ar
Pote 6. Aposta 2, BB folda 42%. Você tem [Jh Th] em [Kd 7h 2c]: quando pago, sua equity é de cerca de 22%.

Só a primeira aposta e nenhum ganho futuro: $0{,}42\cdot6-0{,}58\cdot2=+1{,}36$. Mais a equity realizada em posição: algo como $0{,}58\cdot0{,}22\cdot0{,}8\cdot10=+1{,}0$. Total perto de +2,4 BB. O check teria a equity de J-alto num pote de 6, realizada mal: perto de +1. Apostar ganha. Troque o board por [9d 8s 7s] com [Kd Qc]: folds caem para 25%, a equity quando pago para 15%, e o check passa à frente.
:::
`,
    links: ['vantagens|a justificativa', 'turn|continuar ou desistir', 'linhas|não apostar o flop e apostar depois', 'hud|fold to c-bet'],
    sum: ['C-bet frequente e pequena em boards que favorecem seu range; rara e grande nos vulneráveis.', 'Aposte valor, draws e ar com backdoors; dê check com médias.', 'Multiway, aposte por valor.', 'A c-bet automática de 2/3 é uma recomendação superada.'], refs: ['mit16-2', 'mit16-7', 'mit15-5', 'ninja'],
    quiz: [
      { t: 'mc', c: 'C-bet', q: 'BTN × BB, 60 BB, flop [Ad 9c 4h]. Você tem [6s 5s]. O melhor plano é:', o: ['C-bet de 1/3 e dois barrels || Sem backdoor de flush nem draw: ar puro.', '*Check e desistir na maioria das vezes, preferindo blefar com mãos que têm backdoors || [Kh Qh] e [7h 6h], por exemplo, cumprem melhor esse papel.', 'Aposta do pote || Arrisca demais sem equity.', 'All-in || Sem sentido.'], w: 'Mesmo com vantagem de range, há ar melhor e pior. Escolha blefes que possam melhorar.' },
      { t: 'mc', c: 'C-bet', q: 'CO × BB, flop [8h 7h 5d], você tem [Ac Kd]. Por que o check é melhor que a c-bet?', o: ['AK tem muito valor de showdown || Tem algum, não muito.', '*O BB acerta esse flop com frequência, folda pouco e tem check-raises; AK sem copas realiza mal || Todos os motivos da c-bet falham.', 'Para armar || AK sem par não arma nada.', 'Porque nunca se aposta AK sem par || Em Q-7-2 seco, por exemplo, aposta-se bastante.'], w: 'Vantagem de equity pequena, nuts do lado do BB e poucas cartas boas no turn.' },
      { t: 'num', c: 'C-bet', q: 'Pote de 5 BB. Você aposta 1/3 sem equity e o BB folda 45%. Qual o EV imediato?', a: 1.33, tol: .08, u: 'BB', w: 'Aposta de 1,67.', f: '$$0{,}45\\cdot5-0{,}55\\cdot1{,}67=2{,}25-0{,}92=+1{,}33$$' },
      { t: 'mc', c: 'C-bet multiway', q: 'Três jogadores pagaram seu open. Flop [Jc 6d 2s]. Você tem [Qh Qs]. E se tivesse [Ah Kh]?', o: ['Apostar com ambas para manter equilíbrio || Blefe multiway funciona pouco.', '*Apostar QQ por valor; dar check com AK || Três adversários reduzem muito os folds.', 'Check com ambas || QQ perde valor e proteção.', 'Apostar AK e dar check com QQ || Inverte valor e blefe.'], w: 'Multiway, a seleção de apostas encolhe para o topo.' }] });

  PA.chapter({ id: 'linhas', m: 'm6', title: 'Delayed c-bet, probe, donk, check-raise e outras linhas', min: 24, lv: 3,
    goals: ['Nomear e executar cada linha pós-flop com seu propósito.', 'Construir um range de check-raise com valor e draws.', 'Saber quando o donk bet é teórico e quando é erro.'],
    body: String.raw`
Cada linha existe porque **os ranges mudaram** depois de uma ação. Pergunte sempre: o que o check (ou a aposta) anterior retirou de cada range?

## Delayed c-bet

**O que é:** agressor pré-flop dá check no flop e aposta no turn. **Por quê:** se o vilão também mostra fraqueza no turn, seu range ficou mais fraco. **Mãos:** pares médios que protegem ([8c 8d] em [Kh 6s 2d 3c]), overcards que melhoraram, ar que ganhou draw, algumas mãos fortes que deram check em board estático. **Tamanho:** 1/2 a 3/4.

## Probe bet

**O que é:** o BB (ou quem estava fora de posição) aposta no turn depois de o agressor dar check no flop. **Por quê:** esse check limitou o range do agressor. **Mãos:** qualquer par bom, draws, ar com blockers. **Tamanho:** 1/2 a 3/4; overbet em turns que favorecem muito o BB (por exemplo, o turn pareia a carta do meio).

::: math Quanto o check vale de informação
Se o agressor aposta 75% das mãos com top pair ou melhor e 40% do resto, e seu range tem 30% de mãos fortes, depois do check a fração de fortes é
$$\frac{0{,}25\cdot0{,}30}{0{,}25\cdot0{,}30+0{,}60\cdot0{,}70}=\frac{0{,}075}{0{,}495}=15\%$$
Caiu pela metade. A probe explora exatamente isso.
:::

## Donk bet

**O que é:** quem pagou pré-flop aposta no flop **antes** do agressor. **Na maioria dos flops é um erro**, porque o agressor tem vantagem e apostaria de qualquer modo. **Quando é teórico:** boards baixos conectados em que o BB tem vantagem de nuts, sobretudo com SPR baixo. A aula 2 (2016) mostra dois casos: top pair ou draws em [2h 5s 6c] com stack curto, e um flush draw ao nuts em [7s Td 5d], em que o agressor daria check com AK e 99.

**Tamanho:** 25 a 40%. **Aviso da aula:** se donk faz parte da sua estratégia, seu range de check fica mais fraco e o adversário atento pode atacá-lo.

## Check-raise

**O que é:** check e aumento após a aposta. **Por quê:** ganha fichas de c-bets frequentes, nega equity e constrói potes com mãos fortes fora de posição.

| Componente | Exemplos em [9s 6s 2d], BB × BTN |
|---|---|
| Valor | 99, 66, 22, 96s, às vezes A9s |
| Draws fortes | [As 5s], [8s 7s], 87, T8s de espadas |
| Blefes com backdoor | [Kh Jh], [Qd Jd]: poucos |

**Tamanho:** 3x a aposta contra 1/3; 2,5x contra 2/3. **Frequência** contra c-bet pequena: 10 a 18% em boards secos, mais em molhados.

::: int A epifania do blefe (aula 2, 2016)
Não pergunte “quão boa é minha mão?”, e sim “**quantos outs tenho contra as mãos que pagam?**”. [Th 9h] em [Jc 8h 5h] tem “dez alto”, mas 8 a 15 outs contra valetes. Já [6c 5c] ali tem um par e só 5 outs. O primeiro aumenta; o segundo paga ou folda.
:::

## Check-call e check-fold

**Check-call:** mãos médias que vencem blefes e perdem para apostas de valor. Mantenha algumas fortes para que não sejam alvo fácil. **Check-fold:** o destino honesto de boa parte do range fora de posição. O BB folda o flop perto de metade das vezes e isso é normal.

## Float

Pagar o flop em posição com pouco para tomar o pote no turn. Precisa de: backdoors ou overcards, um adversário que aposta flop e desiste no turn, e posição. Contra quem aposta três vezes, é doação.

## Block bet

Aposta pequena (20 a 33%) fora de posição, geralmente no river, com mão média que quer showdown barato e valor de mãos piores. Fraqueza: adversários atentos aumentam como blefe. Inclua algumas mãos fortes.

| Linha | Quem usa | O check anterior disse | Tamanho usual |
|---|---|---|---|
| Delayed c-bet | Agressor | “Não tenho mão que queira 3 apostas” | 50 a 75% |
| Probe | Pagador OOP | O agressor está limitado | 50 a 75% ou overbet |
| Donk | Pagador OOP | (nada) o board é do pagador | 25 a 40% |
| Check-raise | OOP | “Meu check era universal” | 2,5 a 3x |
| Block | OOP, river | Mão média | 20 a 33% |

::: err Donk com top pair “para ver onde estou”
Em [Kd 8c 3h] do BB com [Kc 9s]: o agressor iria apostar 80% das vezes. O donk folda as mãos piores que blefariam e só recebe call de melhores e poucas piores. Check-call ganha mais.
:::

::: solved Exercício resolvido: probe no turn
BTN abre, BB paga. Flop [Jd 7c 3h]: check-check. Turn [8s]. Pote 5,5. Você (BB) tem [Td 9d]: o 8 completou a sequência J-10-9-8-7. Aposte 3/4 a 1 pote: Jx, 8x, 7x e T9 pagam, e há cartas de turn que matariam a ação no river (T, 9, 6).

Com [Qs 9s] no mesmo ponto: gutshot (10) mais uma overcard. Aposta de 2/3 como blefe: precisa de 40% de folds, e o range do BTN está cheio de ás alto e pares baixos após o check. Bom candidato.
:::
`,
    links: ['vantagens|a lógica do range limitado', 'cbet|a linha principal', 'turn|escolher barrels', 'river|block bets e valor fino'],
    sum: ['O check do adversário limita o range dele: delayed e probe exploram isso.', 'Donk bet é teórica só em boards que favorecem o pagador.', 'Check-raise: mãos fortes e draws com outs contra o que paga.', 'Foldar cerca de metade do range no flop do BB é normal.'], refs: ['mit16-2', 'mit16-7', 'gtow'],
    quiz: [
      { t: 'mc', c: 'Check-raise', q: 'BB × CO, flop [Qh 9h 4c], o CO aposta 1/3. Qual mão é o melhor check-raise como semi-blefe?', o: ['[Qd 5d] || Mão média: prefere pagar.', '[Ac 7s] || Quase sem outs.', '*[Jh Th] || 15 ou mais outs contra top pair.', '[4d 4h] || É valor, não semi-blefe.'], w: 'Conte outs contra o range que paga: flush, sequência e straight flush.' },
      { t: 'mc', c: 'Donk bet', q: 'Em qual cenário o donk bet do BB é mais defensável?', o: ['[Ah Kd 7c] contra UTG || Vantagem total do UTG.', '[Qs Qd 8c] contra BTN || Vantagem do BTN.', '*[6s 5h 4s] contra CO, 25 BB || Nuts no BB e SPR baixo.', '[Kd 9c 2s] contra HJ || O HJ apostaria quase sempre.'], w: 'Só quando o board é do pagador e o agressor daria muitos checks.' },
      { t: 'mc', c: 'Probe bet', q: 'CO abre, BB paga. Flop [As 8d 3c]: check-check. Turn [5h]. Por que o BB pode apostar com muitas mãos?', o: ['O 5 ajudou o BB || Ajuda pouco.', '*O check do CO num board ótimo para ele retirou boa parte dos ases fortes || Range limitado.', 'O CO sempre blefa || Não segue do que ocorreu.', 'O BB tem posição || Está fora de posição.'], w: 'O CO apostaria a maior parte dos Ax. O que resta são pares médios e ar.' },
      { t: 'tf', c: 'Check-fold', a: true, q: 'Contra c-bet de 2/3 do pote, o BB que folda cerca de 40% do range no flop está dentro do que o MDF sugere.', w: 'MDF contra 66% é 60%; foldar 40% corresponde a alfa. Com blefes que têm equity, até um pouco mais de folds é aceitável.', x: 'Achar que é preciso defender quase sempre leva a overcalls.' }] });

  PA.chapter({ id: 'sizing', m: 'm6', title: 'Escolha do tamanho: underbet, overbet, block e geometria', min: 20, lv: 3,
    goals: ['Ligar tamanho a polarização, nuts e textura.', 'Calcular sizings geométricos para jogar o stack todo.', 'Usar overbets e underbets com propósito.'],
    body: String.raw`
O tamanho responde a uma pergunta: **com quais mãos eu quero que ele continue?**

| Tamanho | Range típico do apostador | O que o defensor precisa fazer |
|---|---|---|
| **Underbet** (até 33%) | Largo, linear | Continuar com 75% ou mais |
| **Médio** (50 a 75%) | Valor, draws, algumas médias fortes | Continuar com 57 a 67% |
| **Pote** | Polarizado | 50% |
| **Overbet** (125% ou mais) | Muito polarizado, com vantagem de nuts | 44% ou menos |

## O princípio da elasticidade

Se as mãos que pagam mudam pouco com o tamanho (**inelásticas**), aposte grande com valor. Se foldam rápido quando sobe (**elásticas**), aposte pequeno. Top pair em board seco é inelástico até certo ponto; terceiro par é muito elástico. Recreativos são famosamente inelásticos: decidem “tenho par ou não”, não “quanto custa”.

::: exp Regra de ouro contra recreativos
Valor grande, blefe raro. Eles pagam 80% do pote quase com a mesma frequência que 40%.
:::

## Tamanho geométrico

Quando você quer que **todo o stack** entre até o river com pressão máxima, o ideal teórico em ranges polarizados é apostar a mesma **fração do pote** em cada street.

::: math Derivação
Cada aposta paga de fração $g$ multiplica o pote por $1+2g$. Em $n$ streets, o pote $P$ precisa chegar a $P+2S$:
$$(1+2g)^n=\frac{P+2S}{P}\;\Rightarrow\;g=\frac12\left[\left(\frac{P+2S}{P}\right)^{1/n}-1\right]$$
:::

| Pote | Stack | SPR | $g$ em 3 streets | $g$ em 2 streets |
|---|---|---|---|---|
| 5,5 | 97 | 17,6 | 115% | 251% |
| 5 | 38 | 7,6 | 77% | 151% |
| 5 | 23 | 4,6 | 58% | 110% |
| 20 | 80 | 4 | 54% | 100% |

@tool stackef

Consequência: com 40 BB, três apostas de cerca de 3/4 do pote colocam tudo. Se você começa com 1/3 no flop, precisará de apostas maiores depois. Decida no flop se quer jogar pelo stack.

## Overbet

Condições: vantagem de **nuts**, vilão com range limitado, carta que não ajudou o defensor.

::: ex Turn overbet
BTN × BB, 60 BB, [Ah 7d 3c], c-bet 1/3 e call. Turn [2s]. O BB tem Ax fracos, 7x, 88–TT. Não tem AK, AQ, AA, 77 (em parte), 33 raramente. O BTN tem todos. Aposta de 1,25 a 1,5 pote com AK, AQ, A7s, sets e blefes KQ, KJ, QJ, 54s. Os Ax fracos do BB viram bluff catchers.
:::

::: math Quanto o overbet rende a mais
Valor de 1 pote contra bluff catchers, com blefes equilibrados: o apostador ganha em média $P\cdot(\text{valor}+\text{blefes})=P\cdot v\cdot(1+\frac{s}{1+s})$. Com $s=0{,}5$: $1{,}33v$; $s=1$: $1{,}5v$; $s=2$: $1{,}67v$. Quem tem os nuts captura mais do pote com apostas maiores, e o limite é 2 vezes o pote por combo de valor.
:::

## Underbet e block

**Underbet no flop** em boards que favorecem muito você: não precisa de muitos folds para lucrar e mantém mãos dominadas. **Block no river**: veja [[linhas|linhas]]. Perigo comum aos dois: reabrem a ação barato. Só use com range que tenha mãos capazes de enfrentar raise.

::: err Tamanho conforme a força
“Aposto pequeno quando estou fraco e grande quando estou forte” é o padrão mais legível do poker. Defina o tamanho pelo **board e pelos ranges** e use-o com valor e blefes.
:::

::: solved Exercício resolvido: escolha o plano de apostas
Pote 5,5 BB, stack efetivo 30 BB, em posição com [8h 8s] em [Qd 8c 4d].

SPR 5,5. $g=\frac12\left[\left(\frac{65{,}5}{5{,}5}\right)^{1/3}-1\right]=\frac12(2{,}28-1)=64\%$.

- Flop: 3,5 (64%). Pote 12,5, stack 26,5.
- Turn: 8. Pote 28,5, stack 18,5.
- River: 18,5, all-in de 65%.

Com set em board com flush draw, você quer exatamente isso. Uma c-bet de 1/3 (1,8) deixaria pote de 9,1 e stack de 28,2: seriam necessárias duas apostas de 84% do pote.
:::
`,
    links: ['mdf-alpha|matemática de cada tamanho', 'vantagens|quem pode apostar grande', 'river|polarização final'],
    sum: ['Pequeno para ranges largos com vantagem de equity; grande para ranges polares com nuts.', 'Geométrico: mesma fração do pote em cada street para jogar o stack todo.', 'Contra recreativos, valor grande.', 'Nunca deixe o tamanho revelar a força.'], refs: ['mit16-4', 'mit16-7', 'mop', 'gtow'],
    quiz: [
      { t: 'num', c: 'Sizing geométrico', q: 'Pote 10, stack 40, duas streets restantes. Que fração do pote em cada street coloca tudo no river?', a: 100, tol: 2, u: '%', w: 'O pote precisa ir de 10 a 90: multiplicar por 9, ou por 3 a cada street.', f: '$$g=\\tfrac12(\\sqrt9-1)=1$$' },
      { t: 'mc', c: 'Overbet', q: 'Qual condição é **indispensável** para um overbet teórico com blefes?', o: ['Ter posição || Ajuda, mas há overbets fora de posição.', '*Ter mais mãos muito fortes que o adversário || Sem isso, ele responde com nuts.', 'O board ser molhado || Muitas overbets são em boards secos.', 'Stack acima de 100 BB || Basta haver mais de um pote atrás.'], w: 'Overbet com blefes é polarização extrema: só vale com vantagem de nuts.' },
      { t: 'mc', c: 'Elasticidade', q: 'River, você tem nuts contra um recreativo com par alto. Ele paga meio pote 80% das vezes e um pote 65%. Qual aposta?', o: ['Meio pote || Rende 0,40 pote em média.', '*Um pote || Rende 0,65 pote em média.', 'Tanto faz || 0,65 é 60% maior.', 'Check para armar || Ele pode dar check atrás.'], w: 'Compare frequência × tamanho.', f: '$$0{,}8\\cdot0{,}5=0{,}40\\quad<\\quad0{,}65\\cdot1=0{,}65$$' },
      { t: 'tf', c: 'Tamanho e força', a: false, q: 'Contra adversários que percebem padrões, uma boa estratégia é apostar pequeno com blefes para arriscar menos.', w: 'Se só blefes recebem o tamanho pequeno, ele aumenta ou paga sempre. O tamanho deve ser comum a valor e blefes.', x: 'Arriscar menos não compensa revelar a mão.' }] });

  PA.chapter({ id: 'flop', m: 'm6', title: 'Jogar o flop: SPR, planos e defesa', min: 20, lv: 2,
    goals: ['Usar SPR para definir com quais mãos ir até o fim.', 'Fazer um plano de três streets antes da primeira aposta.', 'Defender o flop fora e em posição com critérios claros.'],
    body: String.raw`
No flop você vê 71% das cartas da sua mão final (5 de 7). Boa parte do EV da mão se decide aqui, não porque o pote seja grande, mas porque a escolha define os próximos.

## SPR: quanto falta jogar

::: def Stack-to-pot ratio
$$SPR=\frac{\text{stack efetivo no flop}}{\text{pote no flop}}$$
:::

| SPR | Situação típica | Mãos para jogar o stack |
|---|---|---|
| até 2 | 3-bet pote com 25 BB; limp-iso | Top pair qualquer, overpair, draws fortes |
| 2 a 5 | Pote simples com 20 a 25 BB; 3-bet com 60 | Top pair bom, overpair, combo draws |
| 5 a 10 | Pote simples com 40 a 60 BB | Dois pares ou melhor; overpair conforme a ação |
| acima de 12 | Pote simples com 80 BB ou mais | Sets, sequências, flushes altos |

::: math Justificativa pelo preço
Se o vilão vai all-in no flop com SPR 1, você paga 1 por um pote final de 3: 33%. Com SPR 10, paga 10 por 21: 47,6%. A equity necessária cresce com o SPR, e o range que coloca 10 potes é muito mais forte que o que coloca 1. Os dois efeitos se somam.
:::

## O plano de três streets

Antes de apostar o flop, responda:

1. **Quantas apostas esta mão aguenta?** Três (nuts e quase), duas (top pair bom), uma (par médio), zero.
2. **Quais turns são bons** para continuar e quais fazem parar?
3. **O que faço contra raise?**

::: ex KQ em [Kd 8c 5s], 40 BB, BTN × BB
Duas apostas de valor, três se o board continuar seco contra quem paga demais. Turns ruins: A, 7, 6, 8. Contra check-raise: continuo no flop pelo preço e reavalio no turn.
:::

## Defesa em posição e fora

**Contra c-bet de 1/3 (MDF 75%):** paga com todo par, todo draw (inclusive gutshot), ás alto com backdoor, duas overcards com backdoor. Aumente com mãos fortes e draws selecionados.

**Contra 2/3 (MDF 60%):** solte ás alto sem backdoor, gutshots sem overcard, pares muito baixos.

As aulas de 2016 davam uma regra mais apertada (“sem par nem draw, folde”), adequada a apostas de meio pote e a iniciantes. Contra 1/3, ela folda demais.

::: tip Lista mental para continuar
Par? Draw? Duas overcards **com** backdoor? Se três “não”, folde sem culpa.
:::

## Slow-play

Faça quando: a mão domina tanto o board que o vilão não tem com que pagar (quads, top full); o board é estático; ele é agressivo. Não faça quando há draws, o SPR é alto (você precisa das três streets) ou o vilão é passivo e paga.

## Exemplo comparado

::: ok [Ac Qc] em [Qd 9s 6s], BB × HJ, 28 BB, HJ aposta metade (3 em 6)
SPR 4. Check-raise para 9 com intenção de jogar pelo stack. Há muitos draws e Qx que pagam.
:::

::: no Mesma mão com 120 BB, check-raise e all-in no turn
SPR 19. Quando 115 BB entram, AQ está atrás do range que restou. O call mantém blefes e Qx piores.
:::

::: solved Exercício resolvido: compromisso
BTN dá 3-bet para 6, CO paga, 26 BB no início. Pote 14,5, stack 20: SPR 1,4. Flop [Jh 7c 4d]. BTN tem [Th Td]. Apostar 7 deixa 13 atrás num pote de 28,5: se o CO vai all-in, faltam 13 por 41,5+13: preço de 24%. TT contra Jx, 88, 99, A-alto e draws tem bem mais que isso. **Se vou pagar de qualquer jeito, qual tamanho maximiza folds e calls piores?** Uma aposta de 1/3 a 1/2 induz 88, 99 e AQ; o all-in direto de 1,4 pote folda exatamente as mãos que você quer.
:::
`,
    links: ['texturas|ler o board', 'cbet|quando apostar', 'short|SPR baixo em torneios', 'deep|SPR alto'],
    sum: ['SPR define quais mãos querem todas as fichas.', 'Planeje três streets antes de apostar uma.', 'Contra 1/3, continue com quase tudo que tem par, draw ou backdoor com overcards.', 'Slow-play só em boards estáticos ou contra agressivos.'], refs: ['mit16-2', 'mit15-5', 'ninja'],
    quiz: [
      { t: 'num', c: 'SPR', q: 'BTN abre 2,2, BB paga, SB folda, ante de 1. Stacks iniciais de 30 BB. Qual o SPR no flop (considere o BB, que pagou o ante além)?', a: 4.53, tol: .25, u: '', w: 'Pote: 2,2·2 + 0,5 + 1 = 5,9. O BB pagou 2,2 + 1 e tem 26,8.', f: '$$\\frac{26{,}8}{5{,}9}=4{,}5$$' },
      { t: 'mc', c: 'SPR', q: 'Com SPR 1,5 e [Kh Tc] em [Ks 8d 6c], o vilão vai all-in. Em cEV, a decisão padrão é:', o: ['Foldar: kicker fraco || O preço é de 37,5%.', '*Pagar || Top pair tem bem mais que 37,5% contra ranges de 3-bet ou stack curto.', 'Depende só da textura || O SPR já domina a decisão.', 'Foldar contra desconhecidos || Overfold clássico.'], w: 'SPR baixo transforma top pair em mão de stack.', f: '$$\\frac{1{,}5}{1+3}=37{,}5\\%$$' },
      { t: 'mc', c: 'Defesa do flop', q: 'BB contra c-bet de 1/3 em [Tc 6d 2s]. Qual mão é **fold**?', o: ['[Ac 6s] || Segundo par com ás.', '[Jd 9d] || Backdoors, uma overcard e J-9 para sequências por dentro.', '*[Kh 4s] || Uma overcard, sem par, draw ou backdoor relevante.', '[3s 3c] || Par: paga uma vez.'], w: 'Mesmo contra 1/3 existe um fundo de range que folda.' },
      { t: 'tf', c: 'Slow-play', a: false, q: 'Com [9s 9d] em [Tc 9c 8d] e 60 BB, o slow-play é recomendado porque a mão é muito forte.', w: 'O board é extremamente dinâmico: Q, J, 7, 6 e paus matam sua ação ou a vencem. Aposte grande.', x: 'Força absoluta não justifica slow-play; dominância e estabilidade, sim.' }] });

  PA.chapter({ id: 'turn', m: 'm6', title: 'Turn: segundo barrel e a street dos erros caros', min: 20, lv: 3,
    goals: ['Escolher barrels pelas cartas, pelos outs e pela história.', 'Desistir de blefes sem culpa.', 'Defender contra segunda aposta com critérios de river.'],
    body: String.raw`
No turn o pote já é grande e só falta uma carta. As equities se **polarizam**: draws perdem metade do valor (flush draw cai de 35% para 19,6%), e mãos feitas ganham.

## Quando dar o segundo barrel

1. **A carta favorece seu range** (overcards, principalmente A e K).
2. **Você ganhou equity** (draw novo, par).
3. **O vilão paga flop demais e folda turn.**
4. **Você tem valor** que três streets suportam.

Quanto mais itens, melhor. Com zero, dê check.

::: src Epifania 2 (aula 2, 2016)
“Além de contar outs, pergunte **o que estou representando**.” Num check-raise com [Jh 9h] em [Ts 7d 2h], o turn [7c] é péssimo para continuar: você não teria um 7 (teria só pagado) e o vilão com 7x melhorou. Um ás ou um 6 seriam melhores: permitem representar AJ de backdoor ou 98.
:::

## Classificando turns

| Tipo | Exemplo em [Qd 8s 4c] | Agressor pré-flop | Pagador |
|---|---|---|---|
| Overcard | A, K | Barrel frequente e grande | Folda 8x, pares médios |
| Blank | 2, 3 | Valor e draws, polarizado | Continua com Qx, 8x fortes |
| Completa draws | J, T, 9 | Cuidado; aposta com bloqueadores | Pode donkar ou dar check-raise |
| Pareia a do meio/baixa | 8, 4 | Menos barrels | Ganha trincas |
| Pareia a do topo | Q | Vilão tem menos Qx: bom para blefar | Paga mais com 8x |

## Tamanho

Turn pede tamanhos maiores que o flop: 2/3 a 1 pote, porque o range está mais polarizado e falta só uma street para negar equity. A exceção são boards pareados ou estáticos, em que apostas de 1/3 a 1/2 continuam cobrando.

::: math Cobrar o draw
Flush draw no turn: 19,6%. Para que o call imediato seja ruim, a aposta precisa pedir mais que isso: $\frac{s}{1+2s}>0{,}196\Rightarrow s>0{,}32$. Qualquer aposta acima de 1/3 já nega o preço direto; as **implied odds** é que exigem 2/3 ou mais, conforme o stack atrás.
:::

## Defender

O segundo barrel de população é mais honesto que o primeiro. Continue com:
- top pair e pares fortes;
- draws com preço direto + implícito;
- segundos pares **com** blocker ou draw.

Folde pares baixos sem melhora. Contra 3/4 do pote, o MDF é 57% do que chegou ao turn, e o que chegou já foi filtrado.

## Desistir é uma habilidade

::: ok Segundo barrel com [Ks Js] em [Td 6s 3h 9c]
Parece hora de desistir, mas você ganhou um gutshot (Q) e mantém duas overcards: 10 outs contra Tx.
:::

::: no Segundo barrel com [Ah 5h] em [Td 6s 3h 8c]
Nenhum draw, carta que ajuda o pagador (97, 98, 87), ás alto com algum showdown. Check.
:::

## Check-raise e raise no turn

Na população, raise no turn é **a ação mais forte do poker** depois do raise no river. Contra desconhecidos, folde top pair sem draw. Como ferramenta sua, use com nuts e draws fortes ao nuts em SPR que permita all-in no river.

::: solved Exercício resolvido: barrel com número
Pote 12 no turn, você tem flush draw e gutshot (12 outs, 26%). Aposta 9. Vilão folda 38%.
$$EV=0{,}38\cdot12+0{,}62\,[0{,}26\,(21)-0{,}74\,(9)]=4{,}56+0{,}62\,(5{,}46-6{,}66)=+3{,}8$$
O check vale $0{,}26\cdot12\approx3{,}1$ mais eventuais ganhos no river. Quase empate, e o barrel vence se há valor implícito quando acerta ou se o river permite novo blefe. Com 30% de folds: +2,8, e o check passa à frente.
:::
`,
    links: ['vantagens|cartas que transferem vantagem', 'linhas|delayed e probe', 'river|o plano final'],
    sum: ['Barrel com carta favorável, equity nova, valor ou leitura de folds.', 'Turn pede tamanhos maiores que o flop.', 'Pergunte o que você representa com cada carta.', 'Raise no turn de desconhecido é mão muito forte.'], refs: ['mit16-2', 'mit16-7', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Segundo barrel', q: 'BTN apostou [Jc 7d 4s] e o BB pagou. Você tem [Kh Qh]. Qual turn é o **pior** para continuar?', o: ['[Ad] || Favorece seu range e dá gutshot (10).', '[Th] || Dá duas pontas e backdoor de copas.', '*[7s] || Não ajuda você, dá trinca ao BB e não é representável.', '[9c] || Dá gutshot (10) mais duas overcards.'], w: 'Carta que pareia o meio pertence ao pagador.' },
      { t: 'num', c: 'Negar preço', q: 'No turn, o vilão tem 8 outs limpos (17,4%). Qual a menor aposta, em % do pote, que torna o call direto perdedor?', a: 26.7, tol: 2, u: '%', w: 'Resolva s/(1+2s) = 0,174.', f: '$$s=\\frac{0{,}174}{1-0{,}348}=26{,}7\\%$$' },
      { t: 'mc', c: 'Raise no turn', q: 'Você aposta flop e turn com [As Kd] em [Kc 9d 4s 2h]. Um regular passivo, 50 BB, faz raise de 3x no turn. Melhor ação:', o: ['All-in por valor || Só melhores pagam.', 'Pagar e pagar qualquer river || Contra esse perfil é caro demais.', '*Foldar na maioria das vezes || Raise no turn de passivo: sets, dois pares, raramente AK.', '3-bet pequena || Não há folds nem calls piores.'], w: 'Em cEV teórico AK continua às vezes; contra a população passiva, o fold é a exploração.' },
      { t: 'tf', c: 'Equity no turn', a: true, q: 'Um flush draw sem outros outs perde quase metade da equity entre o flop e o turn se não completar.', w: 'De 35,0% para 19,6%.', x: '“Falso” leva a pagar segundas apostas com o preço do flop.' }] });

  PA.chapter({ id: 'river', m: 'm6', title: 'River: valor, blefe e bluff catching', min: 24, lv: 3,
    goals: ['Dividir o range em valor, bluff catchers e blefes.', 'Calcular valor fino e escolher blefes por blockers.', 'Decidir hero calls por combos e preço.'],
    body: String.raw`
No river não há equity futura: cada mão ganha ou perde. É a street mais **calculável** e a que envolve mais fichas.

## Seu range em três faixas

A aula 8 (Hawrilenko, 2015) propõe mapear todas as mãos numa régua de 99% a 1%:

1. **Valor:** ganha de mais da metade do que paga.
2. **Bluff catchers:** ganham de blefes, perdem para valor.
3. **Nada:** não ganha nem de blefes. Aqui moram seus blefes.

E a regra que muda o jogo: *decida o que fazer com uma mão olhando para **todas** as mãos que você teria ali*.

## Valor fino

Em posição, aposte se vence mais de 50% do que paga. Fora de posição, o corte pode cair a perto de 40 a 45%, porque um check pode enfrentar aposta.

::: ex KT em [Kd 9s 6c 4h 2d], em posição, vilão deu check
Combos estimados que chegam aqui: KJ e alguns KQ (10), K8–K5 (12), 9x (14), 88–77 (8). Você perde para 10 e ganha de 34. Com aposta de 1/2: talvez paguem KJ+ (10), Kx (12) e metade de 9x (7): vence 19 de 29 = 66%. Aposte.
Com aposta de 1 pote: pagam 10 melhores e 6 piores: 37%. Não aposte esse tamanho.
:::

O **tamanho** muda o range que paga e, com ele, a resposta.

## Escolher blefes

Critérios, em ordem:

1. **Não ter valor de showdown.** Não transforme ás alto que vence draws em blefe.
2. **Bloquear o que paga.** Em board com flush, o A do naipe sem flush. Em [Kh Jd 7c 4s 2d], ter um K ou J.
3. **Não bloquear o que folda.** Se os draws perdidos dele foldariam, não tenha as cartas deles.
4. **História coerente.** Você apostaria valor assim?

Quantidade: $\frac{B}{P+B}$ por combo de valor.

@tool river

## Bluff catching

::: math Protocolo do hero call
1. Combos de **valor** que apostariam esse tamanho.
2. Combos de **blefe possíveis** (draws perdidos) × frequência real de blefe.
3. $\frac{\text{blefes}}{\text{blefes}+\text{valor}}$ contra $\frac{B}{P+2B}$.
:::

::: ex A mão da aula 1 (2016)
Pote de 13.000, aposta de 8.000. Você tem AJ contra um range apertado de AK–A8: 33 combos vencem você, 11 perdem. Equity 25%, preço 8/29 = 27,6%: fold exploratório. Já em estratégia ótima, você deve pagar com 61,5% do range, e AJ está no topo dele: call. As duas respostas são corretas **sob suas premissas**.
:::

### Quais bluff catchers?

Todos os que só vencem blefes têm o mesmo valor absoluto. Escolha pelo efeito de remoção:
- bom: **bloqueia valor** (ter um 9 quando 99 e 9x fazem o full);
- ruim: **bloqueia blefes** (ter a dama de espadas quando o draw de espadas não veio).

## A mão de Negreanu e o range próprio

Na aula 8, uma mão real é reconstruída combo a combo: o range pré-flop de 310 combos vira 263 após o flop, 160 após a ação, 120 no turn e 102 no river, em que há uma aposta de 1.080 num pote de 720. MDF: $\frac{1}{1+1{,}5}=40\%$ dos que vencem blefes. Resultado: chamar com sets, KJ, AK e KQ, **foldar AA**. “AA é forte demais para foldar” é absoluto; a conta é relativa.

::: exp População
Em limites baixos e médios, apostas grandes no river são sub-blefadas, sobretudo de jogadores passivos e depois de três streets. Folde bluff catchers puros. Apostas de 1/4 a 1/3 são frequentemente valor fino ou bloqueio: aumente com nuts e, às vezes, com blefes.
:::

::: err “Tenho que manter ele honesto”
Pagar para “ver” custa B e compra informação sobre uma única mão. Se a conta não fecha, o fold é a jogada, mesmo que às vezes ele mostre o blefe.
:::

::: solved Exercício resolvido: blefe perdido
River [Qs 9s 4d 6h 2c], você (BTN) apostou flop e turn e o BB deu check. Pote 30, aposta de 22 (alfa 42%).

Você tem [Ks Js], [As 7s] ou [Js Ts]. Qual blefa? O BB paga com Qx e às vezes 9x; folda 8x, draws de espadas e 7x.
- [As 7s]: ás alto vence draws perdidos: tem showdown. Check.
- [Ks Js]: bloqueia KQ e QJ (que pagam). Mas bloqueia draws de espadas (que foldam). Razoável.
- [Js Ts]: bloqueia QJ, QT, JT; não vence nada. Melhor blefe por ausência de showdown.

Frequência: com 24 combos de valor, cabem $24\cdot0{,}42=10$ blefes. Os draws perdidos passam de 20. **Metade desiste.**
:::
`,
    links: ['mdf-alpha|as três fórmulas', 'blockers|remoção em detalhe', 'gto-indiferenca|por que indiferença', 'populacao|quando foldar tudo'],
    sum: ['Régua: valor, bluff catcher, nada. Decida cada mão olhando o range inteiro.', 'O corte de valor é 50% do que paga, e o que paga muda com o tamanho.', 'Blefe com mãos sem showdown que bloqueiam calls.', 'Hero call é conta de combos contra preço, não coragem.'], refs: ['mit15-8', 'mit16-1', 'mit16-7', 'mop'],
    quiz: [
      { t: 'mc', c: 'Blefe no river', q: 'River [Kh 9h 5c 4s 2d]. Qual é o melhor blefe grande depois de apostar três vezes?', o: ['[Ah Qh] || Vence todos os outros draws perdidos: tem showdown.', '[9d 8d] || Par médio: é bluff catcher.', '*[Qh Jh] || Sem showdown e bloqueia KQ e KJ.', '[Ac Kc] || É valor.'], w: 'QJ de copas não vence nada e reduz combos de Kx que pagariam.' },
      { t: 'num', c: 'Hero call', q: 'Vilão aposta 3/4 do pote. Você conta 18 combos de valor e 14 draws perdidos, que ele blefa metade das vezes. Qual a sua equity com um bluff catcher?', a: 28, tol: 1, u: '%', w: 'O preço é de 30%: fold por pouco.', f: '$$\\frac{7}{7+18}=28\\%$$' },
      { t: 'mc', c: 'Valor fino', q: 'Em posição no river, sua mão vence 55% das mãos que pagariam 1/3 do pote e 40% das que pagariam 3/4. O melhor é:', o: ['Apostar 3/4 || Perde quando paga.', 'Check || Abre mão do valor pequeno.', '*Apostar 1/3 || 55% > 50%.', 'All-in || Piora ainda mais o range que paga.'], w: 'O tamanho certo para valor fino é o que mantém mais de metade de mãos piores pagando.' },
      { t: 'mc', c: 'Bluff catchers', q: 'Board [As Ts 6d 3c 8h]: o flush draw de espadas falhou. O vilão aposta grande. Qual bluff catcher é melhor para pagar?', o: ['[Ks Td] || Bloqueia draws de espadas, os blefes dele.', '*[Kd Tc] || Não bloqueia espadas.', '[Qs Tc] || Também bloqueia espadas.', 'São idênticos || A remoção os diferencia.'], w: 'Você quer que ele tenha os draws perdidos: não segure as cartas deles.' },
      { t: 'tf', c: 'Range próprio', a: true, q: 'Pode ser correto foldar uma overpair no river e, com o mesmo range, pagar com um set, ainda que ambos vençam os mesmos blefes.', w: 'O set também vence parte do valor do vilão; e, pelo MDF, basta defender a parte do topo do range.', x: '“Falso” avalia a mão isolada em vez do range.' }] });

  PA.exam('m6', [
    { t: 'mc', c: 'Integração pós-flop', q: 'HJ × BB, 35 BB. Flop [Kc Kd 5h], check, HJ aposta 1/4, BB paga. Turn [Js], check. Você (HJ) tem [Ad 9d]. Melhor linha:', o: ['Pote || Exagerado para um board em que o BB tem Kx.', '*Check com frequência: ás alto tem showdown e poucas mãos piores pagam || Aposta também é possível, mas não necessária.', '1/3 de novo com tudo || Ás alto não precisa inflar.', 'All-in || Sem propósito.'], w: 'Ás alto vence draws e pares nenhum; blefes melhores são QT, T9, 98 sem showdown.' },
    { t: 'num', c: 'SPR', q: 'Pote 3-bet com 60 BB: BTN 3-bet para 7, CO paga, 2,5 BB mortos. Qual o SPR no flop?', a: 3.21, tol: .15, u: '', w: 'Pote 16,5; stack 53.', f: '$$\\frac{53}{16{,}5}=3{,}2$$' },
    { t: 'mc', c: 'Check-raise', q: 'O BB dá check-raise em [Ah 8c 3d] seco contra c-bet de 1/3. Quais mãos compõem bem esse range?', o: ['Só A8 e sets || Sem blefes, o agressor folda tudo.', '*Sets, A8s, A3s e blefes com backdoor como [Js Ts] e 54s || Valor e blefes com jogabilidade.', 'Todos os ases || Ases médios preferem pagar.', 'Qualquer mão sem par || Blefes demais.'], w: 'Em boards secos os blefes vêm de backdoors e gutshots.' },
    { t: 'mc', c: 'Valor e tamanho', q: 'Você tem o nut flush no river em board não pareado, em posição, vilão limitado a um par. O melhor tamanho teórico tende a ser:', o: ['1/3, para garantir call || Rende pouco com vantagem absoluta.', '*Overbet, acompanhada de blefes na proporção certa || Range polarizado contra bluff catchers.', '1/2 || Subestima a vantagem.', 'Check || Perde uma street de valor.'], w: 'Com nuts contra range limitado, o EV cresce com o tamanho.' },
    { t: 'tf', c: 'Plano de streets', a: true, q: 'Uma c-bet pequena no flop pode ser incompatível com a intenção de colocar 45 BB no pote até o river com um set.', w: 'Se o flop cresce pouco, turn e river exigirão apostas perto ou acima do pote.', x: 'O sizing geométrico mostra que a primeira aposta limita as seguintes.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
