(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm5', n: 5, lv: 2, title: 'Estratégia Pré-flop', short: 'RFI, limp, 3-bet, 4-bet, squeeze, defesa e roubo.', intro: 'A maior parte do dinheiro em torneios é decidida antes do flop. Cada capítulo descreve a situação, as posições, o stack, o range didático, a justificativa, a conta e o ajuste exploratório.', tools: ['ranges-pf', 'range-trainer', 'reshove', 'pushfold', 'foldeq'] });

  PA.chapter({ id: 'rfi', m: 'm5', title: 'RFI: abrir o pote', min: 20, lv: 2,
    goals: ['Decidir se, com quê e com que tamanho abrir em cada posição.', 'Decompor o EV de um open em folds, ação e jogabilidade.', 'Escolher o tamanho do raise pela profundidade e pelos adversários.'],
    body: String.raw`
::: def RFI (*raise first in*)
Ser o primeiro a entrar no pote, com raise. Em inglês, *open raise*.
:::

## Por que raise, e não limp

O limp ganha o pote imediatamente em **zero** por cento das vezes. O raise ganha os blinds e antes quando todos foldam, define iniciativa e reduz o número de adversários. A aula 1 do MIT (2016) chama o open-limp de “erro número 1 do iniciante”.

As exceções são poucas: SB contra BB, mesas muito passivas com stacks profundos, e algumas estratégias de stack curto em mesa final. Até dominar a base, trate “entrar é aumentar” como regra.

## A anatomia do EV de um open

$$EV=f\cdot D+c\cdot V_c+t\cdot V_t$$

$f$: todos foldam e você ganha $D$ (blinds + antes). $c$: alguém paga, e a mão vale $V_c$ (em relação ao investido). $t$: alguém dá 3-bet, e a mão vale $V_t$ (se você folda, menos o raise).

::: ex Números para um open do HJ de 2,2 BB
$D=2{,}5$; $f=42\%$, $c=43\%$, $t=15\%$.

- KQs: $V_c=+1{,}2$; $V_t=-1{,}0$ (às vezes continua). $EV=1{,}05+0{,}52-0{,}15=+1{,}42$.
- K8o: $V_c=-1{,}3$; $V_t=-2{,}2$. $EV=1{,}05-0{,}56-0{,}33=+0{,}16$... se $f$ cair para 35%, $EV=0{,}875-0{,}65-0{,}33=-0{,}11$.

As mãos marginais vivem dos folds. Quando os folds somem, elas são as primeiras a sair. (Valores ilustrativos.)
:::

## Construção do range

Três propriedades fazem uma mão entrar cedo:

1. **Não ser dominada** pelos ranges que continuam (AQ, KQ, pares altos).
2. **Fazer nuts** ou mãos disfarçadas (suited, conectadas, pares).
3. **Bloquear** mãos fortes (ases e reis).

Por isso A5s abre antes de A9o, e 98s antes de Q9o. Percorra as posições:

@tool ranges-pf

## Tamanho do raise

| Stack efetivo | Tamanho usual com ante | Razão |
|---|---|---|
| 60 BB ou mais | 2,3 a 2,5 BB | Construir pote e cobrar os blinds |
| 30 a 60 | 2,1 a 2,3 | Menor perda ao enfrentar 3-bet |
| 15 a 30 | 2 a 2,1 | Espaço para foldar a um reshove |
| Menos de 12 | All-in, ou 2 BB já decidido a pagar | Não há fold depois de investir 20% |

::: math O ponto ideal
Um raise maior reduz calls e piora o preço do BB; um menor arrisca menos. Com 2 BB, o blefe precisa de 44% de folds; com 3 BB, 55%. Se subir de 2 para 3 aumenta os folds em menos de 11 pontos, o tamanho maior é pior para as mãos que querem folds.
:::

Ao vivo e em limites baixos, onde pagam 3 BB quase como 2, aumente para 2,5–3 com ante, e mais 1 BB por limper. **Use o mesmo tamanho com todo o range**; variar conforme a força da mão é contar suas cartas.

::: err Compromisso acidental
Com 11 BB, abrir 2,2 e foldar a um all-in: você precisa de $\frac{8{,}8}{2{,}2+11+1{,}5+1+8{,}8}\approx36\%$ para pagar, e quase toda mão que abriu tem isso. Foldar é erro; pagar com mão fraca é triste. O all-in inicial resolveria com fold equity.
:::

## Ajustes exploratórios

- Blinds foldam demais: abra mais, com o menor tamanho.
- Blinds pagam tudo e desistem no flop: abra mais mãos que fazem par alto, c-bet pequena.
- 3-bettor à esquerda: corte a base, prepare 4-bets.
- Bolha com stacks médios atrás: abra quase tudo se os cobre.

::: solved Exercício resolvido: decisão completa
**Situação:** CO, 38 BB efetivos, ante de 1 BB, [Qd 9d]. BTN passivo (55 BB), SB 22 BB, BB 40 BB que defende muito.

**Range:** Q9s está no range didático do CO com 40 BB (Q6s+). **Ação:** raise para 2,2. **Justificativa:** suited, conectada, joga bem contra call do BB. **Conta:** risco 2,2 por 2,5 pede 47% de folds; estimando 40%, faltam 7 pontos, cobertos pela jogabilidade em posição contra o BB. **Contra reshove do SB (22 BB):** pagar 19,8 num pote de $22+2{,}2+1+1=26{,}2$ exige 43%; Q9s tem cerca de 35% a 38%: fold. **Exploração:** se o SB desse reshove com 30% das mãos, Q9s passaria a perder valor e K9o, com blocker, também.
:::
`,
    links: ['posicoes|quantos agem atrás', 'steal|abrir para roubar', 'very-short|quando o open vira all-in'],
    sum: ['Entrar primeiro é entrar com raise, salvo exceções do SB.', 'O EV do open soma folds, valor com call e valor contra 3-bet.', 'Quanto menor o stack, menor o raise, até virar all-in.', 'Use o mesmo tamanho para todo o range.'], refs: ['mit16-1', 'mit16-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'RFI', q: 'Todos foldaram até você no HJ com [Ad 5d], 45 BB. Por que A5s é uma abertura melhor que A9o?', o: ['Porque tem mais equity contra mão aleatória || A9o tem um pouco mais (61% contra 60%).', '*Porque faz flush ao nuts e sequência, é menos dominada quando pareia o 5 e vira bom 4-bet blefe || Jogabilidade e blocker superam equity bruta.', 'Porque é suited, e suited sempre abre || J3s é suited e não abre no HJ.', 'Não é: A9o é melhor || Nos ranges didáticos, A5s entra no UTG e A9o só no HJ.'], w: 'Fora de all-in, a qualidade das mãos que se formam vale mais que a equity média.' },
      { t: 'mc', c: 'Tamanho do open', q: '25 BB efetivos no CO. Qual tamanho é mais adequado e por quê?', o: ['3 BB, para proteger a mão || Aumenta a perda contra reshoves.', '*2 BB, para poder foldar a um reshove perdendo pouco || Mantém fold equity contra os blinds.', '5 BB, para afastar os blinds || Compromete 20% do stack.', 'Limp || Abre mão do dinheiro morto.'], w: 'Com stacks de reshove, o custo de abrir e foldar domina a escolha.' },
      { t: 'num', c: 'EV do open', q: 'Você abre 2 BB por 2,5 BB mortos. Ganha na hora 45% das vezes; nas outras, a mão perde em média 0,9 BB. Qual o EV do open?', a: .63, tol: .03, u: 'BB', w: 'Some as duas partes.', f: '$$0{,}45\\cdot2{,}5-0{,}55\\cdot0{,}9=1{,}125-0{,}495=0{,}63$$' },
      { t: 'tf', c: 'Tamanho do open', a: false, q: 'Abrir maior com mãos fortes e menor com mãos fracas é uma boa forma de maximizar valor contra adversários atentos.', w: 'Adversários atentos leem o padrão: foldam aos raises grandes e atacam os pequenos. Contra quem nunca presta atenção, isso pode ser exploratório, mas é um risco calculado.', x: 'O padrão teórico é um único tamanho por situação.' }] });

  PA.chapter({ id: 'limp-iso', m: 'm5', title: 'Limp, over-limp e isolation raise', min: 14, lv: 2,
    goals: ['Punir limpers com range e tamanho corretos.', 'Reconhecer limps fortes e armadilhas.', 'Decidir entre isolar, over-limp e foldar.'],
    body: String.raw`
::: def Termos
**Open limp:** pagar o BB sendo o primeiro. **Over-limp:** pagar depois de outro limp. **Isolation raise (iso):** aumentar sobre um limp para jogar heads-up contra ele. **Limp-raise:** limpar com intenção de reaumentar.
:::

## Quem limpa, e com quê

O limper típico é recreativo, com range de mãos “bonitas para ver flop”: pares pequenos, conectadas, ases fracos, KJ e QT que “não merecem raise”. É um range **médio e sem topo**: AA–QQ e AK quase sempre aumentam. Isso o torna vulnerável a pressão.

## Tamanho

**3 BB + 1 BB por limper** em posição; acrescente 1 BB fora de posição. Com ante e jogadores que pagam qualquer coisa, suba mais 0,5 a 1.

::: math Por que não 2,5 BB?
Um limper já colocou 1 BB. Com iso para 2,5, ele paga 1,5 num pote de $2{,}5+1+1{,}5+1=6$: preço de 20%. Com iso para 4: paga 3 num pote de 7,5: 28,6%. O tamanho maior o faz pagar caro para jogar mal fora de posição, ou desistir de 1 BB que passa a ser seu.
:::

## Range de isolation

| Contra | Em posição | Nos blinds |
|---|---|---|
| Recreativo que paga e folda no flop | 22+, A2s+, K8s+, Q9s+, J9s+, A8o+, KTo+, QTo+ | 88+, ATs+, KJs+, AJo+, KQo |
| Recreativo que nunca folda | Mãos que fazem par alto com bom kicker: ATo+, KJo+, 77+ | TT+, AJ+, KQ |
| Regular que limpa de propósito | Seu range de open, sem blefes | Só valor |

(Exemplos didáticos.)

Contra quem não folda, **troque suited fracas por broadways**: você ganha por valor, não por pressão.

## Over-limp

Raramente melhor que iso ou fold. É aceitável no botão, com vários limpers passivos, stacks de 60 BB ou mais e mãos como 44, 76s ou A4s: preço ótimo, posição e potencial de nuts. No SB, completar com muitos limpers e mão suited também pode ser lucrativo pelo preço.

::: warn Limp-raise
Um jogador passivo que limpa de UTG e depois reaumenta tem, na população, um range fortíssimo. Folde JJ sem medo contra quem nunca fez isso antes.
:::

::: ex Iso com valor claro
Dois limpers (UTG+1 e HJ), você no BTN com [As Jd], 50 BB. Iso para $3+2=5$ BB. Se os dois pagarem, o pote terá $15+2{,}5=17{,}5$ BB e SPR de $45/17{,}5=2{,}6$. Com top pair e kicker J, você joga por todo o stack contra esses ranges.
:::

::: no Iso para 2,5 com [6s 5s] contra três limpers
Ninguém folda, o pote infla, você joga multiway com mão que raramente faz top pair. Ou over-limp pelo preço, ou fold.
:::

::: solved Exercício resolvido: limper com stack curto
UTG com 9 BB limpa. Você tem [9h 9c] no CO com 40 BB. Range provável: mãos que ele teme jogar all-in, e às vezes armadilha com par alto. Iso para 4 BB o compromete: ele pagará com o resto. Melhor: **isolar por 9 BB** (all-in contra ele). Ele coloca as últimas fichas com A-x e broadways, contra as quais 99 tem de 55% a 70%, e você evita que os blinds entrem barato.
:::
`,
    links: ['rfi|por que não abrir de limp', 'perfis|perfil do limper', 'pos-finais|isolar em posição'],
    sum: ['Limpers têm range médio, sem topo.', 'Iso: 3 BB + 1 por limper; mais fora de posição.', 'Contra quem não folda, isole por valor.', 'Limp-raise de passivo é quase sempre mão muito forte.'], refs: ['mit16-3', 'mit16-1', 'ninja'],
    quiz: [
      { t: 'num', c: 'Tamanho da iso', q: 'Dois limpers e você está no CO. Pela regra prática, para quanto isola?', a: 5, tol: 0, u: 'BB', w: '3 BB mais 1 por limper.', f: '$$3+2=5$$' },
      { t: 'mc', c: 'Range de iso', q: 'Um recreativo limpa e quase nunca folda, nem antes nem depois do flop. Que mão ganha **mais** valor na iso em relação ao range padrão?', o: ['7♠6♠ || Precisa de folds ou de flops raros.', 'A♠2♠ || Par de ás com kicker 2 sofre contra quem paga.', '*K♠J♦ || Faz top pair com bom kicker e é paga por piores.', '3♠3♦ || Depende de set.'], w: 'Contra calling stations, valor linear supera especulação.' },
      { t: 'mc', c: 'Limp-raise', q: 'UTG passivo limpa, você isola com [Jh Jc] para 4 BB e ele reaumenta para 14 com 60 BB. Você nunca o viu fazer isso. O melhor é:', o: ['4-bet all-in || Só mãos melhores pagam.', 'Call para ver o flop, sempre || Pode ser aceitável pelo set, mas o range dele é QQ+ e às vezes AK.', '*Foldar, ou pagar só se o preço para set for bom || Faltam 10 BB com 46 atrás: razão 4,6, longe de 15.', 'Call e all-in em flop sem overcard || JJ perde para QQ+ em qualquer flop baixo.'], w: 'A linha limp-raise de um passivo concentra o range em QQ+.' },
      { t: 'tf', c: 'Over-limp', a: true, q: 'No botão, com três limpers passivos e 80 BB, over-limp com [5h 5d] é uma jogada razoável.', w: 'Preço excelente, posição e implied odds com vários adversários.', x: 'A regra “nunca limpe” vale para **abrir** o pote, não para toda situação.' }] });

  PA.chapter({ id: 'tresbet', m: 'm5', title: '3-bet, cold call e flat', min: 24, lv: 3,
    goals: ['Decidir entre 3-bet, call e fold em cada configuração.', 'Construir ranges de 3-bet polarizados e lineares e saber quando usar cada um.', 'Dimensionar a 3-bet por posição e profundidade.'],
    body: String.raw`
::: def 3-bet
Reaumentar um open. **Cold call** ou **flat**: só pagar o open sem fichas investidas.
:::

## O que uma 3-bet ganha

1. Dinheiro de mãos piores que pagam (valor).
2. O pote quando o vilão folda: $D+$ o open.
3. Iniciativa e SPR menor.
4. Isolamento: menos gente realizando equity.

::: math Folds necessários
Open de 2,2 BB, 3-bet do BTN para 6,6, blinds e ante 2,5:
$$\alpha=\frac{6{,}6}{6{,}6+2{,}2+2{,}5}=58{,}4\%$$
O agressor original foldará algo entre 45% e 65%, conforme posição. A 3-bet de blefe, portanto, vive no limite: precisa de equity e jogabilidade para as vezes em que é paga.
:::

## Polarizada ou linear?

| | Polarizada | Linear (*merged*) |
|---|---|---|
| Composição | Topo + blefes, sem as médias | As melhores mãos em ordem |
| Quando | Você tem um bom range de call; 4-bets são ameaça | Você quase não paga; o vilão paga demais |
| Exemplo | BTN contra CO a 100 BB | SB contra BTN; contra calling stations |
| Mão típica incluída | A4s, 86s | KQs, AJo, TT |
| Mão típica excluída | AJs, TT (pagam) | 86s |

A lógica: uma mão média como AJs ganha ao pagar **e** perderia valor se levasse 4-bet. Já A4s não lucra pagando, bloqueia AA e AK e perde pouco ao foldar.

@range 3btnvco-100

## Em posição

BTN contra CO, 100 BB. **3-bet** para 3x (7,5). Valor: TT+, AQ+, parte de KJs+. Blefes: A5s–A3s, suited conectadas ocasionais. **Call:** 99–22, AJs–A6s, KQo, suited broadways, conectadas. Esse range de call exige que os blinds não deem squeeze demais.

## Fora de posição

SB contra BTN: linear, 4x. BB contra BTN: polarizada a 100 BB, porque o BB tem um ótimo call. Contra UTG: quase só valor (QQ+, AK) com alguns A5s.

## Por profundidade

| Stack | 3-bet | Observação |
|---|---|---|
| 100 BB | 3x IP, 4x a 4,5x OOP | Mais blefes suited |
| 40 BB | 2,7x IP, 3,3x a 3,7x OOP | A 4-bet do vilão já é all-in; prefira blefes com blocker |
| 25 BB | All-in com médias; pequena com topo | A 3-bet de 5 a 6 BB compromete |
| 15 BB | Só all-in | Reshove |

::: src “Porção crítica”, aula 3 (2016)
Will Ma propõe: se a 3-bet comprometeria mais de cerca de **25% do stack**, vá all-in. Com open de 2 BB e 3-bet para 5,5, isso ocorre com 22 BB. Exceção moderna: com mãos muito fortes, a 3-bet pequena convida um all-in errado.
:::

@range 3btnvco-25

## Cold call: menos do que você imagina

Pagar um open **sem estar no BB** tem dois riscos: squeeze e pote multiway fora de controle. Razões para pagar: posição, implied odds (40 BB ou mais), blinds passivos, mão que seria estragada por uma 4-bet. Entre UTG e CO, cold calls devem ser raros.

::: exp Contra a população de limites baixos
- Foldam demais a 3-bet quando abrem de posição final: aumente blefes com A2s–A5s e K9s.
- Quase nunca dão 4-bet de blefe: folde JJ e AQ a 4-bets sem remorso.
- Pagam 3-bet com mãos dominadas: 3-bet AJs, KQs, TT por valor.
:::

## Escolha: exemplos

::: ok [Ad 4d] no BTN contra CO loose que folda 60% a 3-bet, 80 BB
Blefe perfeito: blocker, flush ao nuts, folds acima de alfa.
:::

::: no [Ad Jc] no HJ, 3-bet contra UTG apertado, 100 BB
Quem paga ou reaumenta (TT+, AQ+) domina você; quem folda (KQ, 88) você talvez vencesse. Turned into bluff: a mão perde seu valor de showdown.
:::

::: solved Exercício resolvido: 3-bet ou call com TT?
TT no BTN, CO abre 2,3 com 33% das mãos, 100 BB. CO continua contra 3-bet com 88+, ATs+, KJs+, QJs, JTs, AQo+: 7,4% das mãos, ou 22% do open. Contra esse range TT tem 49%.

- **3-bet para 7:** 78% de folds × 4,8 BB = +3,7; quando pago, joga um pote grande em posição com equity próxima de metade, perdendo algo contra 4-bets.
- **Call:** joga pote de 7 BB em posição contra 33% das mãos, equity de 65%, com risco de squeeze.

A 3-bet é melhor contra quem folda muito; contra quem só continua com JJ+ e AK (3% das mãos), TT tem 34% quando há ação, e o call passa a ser superior. **O range de continuação decide.**
:::
`,
    links: ['quatrobet|a resposta à 3-bet', 'polar-linear|teoria da construção', 'blockers|por que A5s', 'short|reshove'],
    sum: ['Polarizada quando você tem bom range de call; linear quando não tem.', '3x em posição, 4x fora; se passar de 25% do stack, pense em all-in.', 'Blefes de 3-bet precisam de blocker e jogabilidade.', 'Cold call fora do BB é exceção, não padrão.'], refs: ['mit16-3', 'mit16-4', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Polarização', q: 'BTN contra open do CO, 100 BB. Por que [Ah 4h] é 3-bet mais frequente que [Ah 9h] numa estratégia polarizada?', o: ['Porque tem mais equity || Tem menos.', '*Porque A9s é bom o bastante para pagar, e A4s não; os dois bloqueiam ases || A 3-bet aproveita uma mão que pagando valeria pouco.', 'Porque A9s é fraca demais || É mais forte.', 'Porque 4 completa mais sequências que 9 || Ajuda (roda), mas não é o motivo central.'], w: 'Mãos com EV bom de call não viram blefe.' },
      { t: 'num', c: 'Break-even da 3-bet', q: 'UTG abre 2,2. Você dá 3-bet para 7 com 2,5 BB mortos nos blinds e ante. Quantos folds para empatar sem equity?', a: 59.83, tol: 1, u: '%', w: 'Risco 7; recompensa 4,7.', f: '$$\\frac{7}{11{,}7}=59{,}8\\%$$' },
      { t: 'mc', c: '3-bet por stack', q: 'HJ abre 2 BB; você tem [Ac Js] no CO com 18 BB; blinds de 20 BB. Melhor opção em cEV contra um HJ de 21%:', o: ['Call || Deixa os blinds darem squeeze e joga raso sem iniciativa.', '3-bet para 5 e foldar a all-in || Investe 28% do stack para desistir com mais de 40% de equity.', '*All-in || Fold equity mais boa equity quando pago.', 'Fold || AJ está bem acima do necessário.'], w: 'Acima da porção crítica, all-in.' },
      { t: 'mc', c: 'Cold call', q: 'LJ abre, HJ paga. Você tem [Qd Jd] no CO, 60 BB, blinds passivos. A melhor justificativa para o call é:', o: ['Dois na mão significam fraqueza || O LJ pode ser forte.', '*Posição sobre os dois, bom preço e mão que faz nuts em pote multiway || Os três critérios de um bom cold call.', 'Está barato || Preço sozinho não basta.', 'Evitar 3-bet do BTN || Você não controla isso.'], w: 'Suited conectadas altas em posição gostam de potes com mais gente e stack.' }] });

  PA.chapter({ id: 'quatrobet', m: 'm5', title: '4-bet, 5-bet e enfrentar 3-bets', min: 18, lv: 3,
    goals: ['Responder a 3-bets com frequências que não sejam exploradas.', 'Montar 4-bets de valor e blefe com blockers.', 'Reconhecer quando uma 4-bet compromete o stack.'],
    body: String.raw`
## Quanto defender

Você abriu $r$ e o vilão deu 3-bet para $T$. Ele arrisca $T$ (menos o que já tinha) para ganhar $r$ + mortos. Defender menos que $1-\alpha$ permite 3-bet com qualquer carta.

| Situação | Alfa típico | Defesa mínima teórica do open |
|---|---|---|
| CO abre 2,3; BTN 3-bet 7 | 59% | 41% |
| BTN abre 2,3; BB 3-bet 10 | 65% | 35% |
| UTG abre 2,2; HJ 3-bet 6,6 | 58% | 42% |

Na prática defende-se um pouco menos quando se está fora de posição, porque a 3-bet do vilão não é feita com qualquer carta e porque você não realiza toda a equity.

## Três respostas

@range cov3b-100

- **4-bet:** QQ+, AK por valor; A5s, A4s, às vezes KJs como blefe.
- **Call:** JJ–66, AQs–ATs, KQs, suited broadways, algumas conectadas. Em posição, mais; fora, menos.
- **Fold:** o resto, sobretudo offsuit dominadas (AJo, KQo contra ranges apertados).

## Matemática da 4-bet

::: math Proporção de blefes
Pote antes da 4-bet: open 2,3 + 3-bet 7,5 + 2,5 = 12,3. 4-bet para 17: arrisca $17-2{,}3=14{,}7$. Blefe precisa de $\frac{14{,}7}{14{,}7+12{,}3}=54\%$ de folds.
Se ele responde com 5-bet all-in de 100, você paga 83 por um pote final de 202,5: precisa de 41%. AK contra QQ+, AK tem 38,8%; contra um range com alguns A5s, passa de 41%.
:::

**Por que A5s, e não A9s ou 87s?** Tendo um ás, AA cai de 6 para 3 combos e AK de 16 para 12. Quando pago, faz sequência e flush ao nuts. Contra QQ+/AK tem 30%, quase o mesmo que AQo contra JJ+/AK (28%).

## Tamanhos

| Stack | 4-bet |
|---|---|
| 100 BB em posição | 2,2x a 2,3x a 3-bet |
| 100 BB fora | 2,4x a 2,6x |
| 40 a 60 BB | All-in ou pequena (2x) já decidido a pagar |
| Menos de 35 BB | Só all-in |

Uma 4-bet acima de um terço do stack não deixa espaço para fold.

## 5-bet

A 100 BB, quase sempre all-in: AA, KK, às vezes QQ, AK, e blefes raros com A5s. Em população, 5-bet que não seja all-in significa AA ou KK.

::: exp Tendência confiável de limites baixos e médios
4-bets são **sub-blefadas**. Contra desconhecidos, folde AQ, JJ e TT à 4-bet, pague com QQ e decida AK pelo preço. Se você acumular 30 ou mais oportunidades e vir 4-bet acima de 12%, reavalie.
:::

## Torneio e ICM

QQ tem 40% contra QQ+/AK e 46% quando o vilão inclui A5s e A4s. Em cEV, com o preço de 41% do exemplo acima, é call contra quem tem blefes. Na mesa final, com [[bubble-factor|bubble factor]] de 1,8, o mesmo preço sobe para cerca de 56% ($0{,}41/0{,}59\cdot1{,}8=1{,}25$ para 1): vira fold.

::: err “AK é premium, nunca foldo”
AK tem **38,8%** contra QQ+/AK. É ótima para *dar* o all-in (fold equity mais remoção de AA e KK) e bem menos boa para *pagar* de um range apertado. Quem age por último no all-in perde a fold equity.
:::

::: solved Exercício resolvido: AKo enfrenta 5-bet
100 BB. Você abriu 2,3, ele 7,5, você 17, ele all-in. Preço: 41%. Range dele: QQ+ (18 combos, com remoção: AA 3, KK 3, QQ 6 = 12), AK (3 × 3 = 9). AKo contra: AA 7%, KK 30%, QQ 43%, AK 50%.
$$e=\frac{3\cdot0{,}07+3\cdot0{,}30+6\cdot0{,}43+9\cdot0{,}50}{21}=\frac{0{,}21+0{,}90+2{,}58+4{,}5}{21}=39{,}0\%$$
Quase o preço. Se ele inclui A5s (3 combos, contra os quais AKo tem cerca de 70%): $\frac{8{,}19+2{,}1}{24}=42{,}9\%$: call. Se ele só tem KK+ e AK: $\frac{0{,}21+0{,}9+4{,}5}{15}=37{,}4\%$: fold.
:::
`,
    links: ['tresbet|a ação anterior', 'blockers|remoção de combos', 'bubble-factor|o preço em dinheiro'],
    sum: ['Contra 3-bet, continue com perto de 35 a 42% do open, menos fora de posição.', '4-bet: QQ+, AK e poucos blefes com ás suited baixo.', 'AK é melhor para dar all-in do que para pagar.', 'Em limites baixos, respeite 4-bets.'], refs: ['mit16-3', 'mit16-4', 'mop'],
    quiz: [
      { t: 'num', c: 'Preço da 5-bet', q: 'Você deu 4-bet para 20, o vilão vai all-in de 80. Blinds e ante mortos somam 2,5. Qual equity precisa para pagar?', a: 36.92, tol: .8, u: '%', w: 'Faltam 60; pote antes do call: 20 + 80 + 2,5 = 102,5.', f: '$$\\frac{60}{162{,}5}=36{,}9\\%$$' },
      { t: 'mc', c: 'Blockers na 4-bet', q: 'Qual é a melhor mão para 4-bet **blefe** do CO contra uma 3-bet larga do BTN, 100 BB?', o: ['[9s 8s] || Joga bem pagando e não bloqueia nada.', '[Ks Qd] || Tem valor demais e é dominada quando há ação.', '*[As 5s] || Bloqueia AA e AK, 30% contra QQ+/AK, faz nuts.', '[7h 2d] || Sem equity, sem blocker.'], w: 'Blefes de 4-bet: blocker, equity residual e pouco EV perdido por não pagar.' },
      { t: 'mc', c: 'Equity de AK', q: 'Por que AKo prefere **dar** all-in a **pagar** all-in contra o mesmo range QQ+/AK?', o: ['Porque a equity é maior quando você aposta || A equity ao ser paga é a mesma.', '*Porque ao apostar também ganha quando mãos como JJ ou AQ foldam || A fold equity só existe para quem aposta.', 'Porque o preço é pior ao apostar || O preço para pagar é até razoável.', 'Não há diferença || O EV total é diferente.'], w: 'EV do all-in = folds + equity; EV do call = só equity contra o range que já decidiu ir até o fim.' },
      { t: 'tf', c: 'Defesa contra 3-bet', a: false, q: 'Se você folda 70% do range de abertura a uma 3-bet cujo alfa é 59%, o adversário só lucra se tiver mãos boas.', w: 'Com 70% > 59%, qualquer mão lucra. Você está sendo explorado mesmo sem ele olhar as cartas.', x: 'O exagero de folds beneficia blefes, não mãos boas.' }] });

  PA.chapter({ id: 'squeeze', m: 'm5', title: 'Squeeze e resqueeze', min: 14, lv: 3,
    goals: ['Identificar bons spots de squeeze pela fraqueza do pagador.', 'Dimensionar conforme número de pagadores e posição.', 'Responder a squeezes sendo o abridor ou o pagador.'],
    body: String.raw`
::: def Squeeze
3-bet quando houve um open **e** pelo menos um call. **Resqueeze:** reaumento sobre um squeeze.
:::

## Por que funciona

Há mais dinheiro morto, e o abridor está “espremido”: precisa responder a você com o pagador ainda atrás. E o range do pagador é **limitado** (*capped*): se tivesse mão muito forte, quase sempre teria dado 3-bet.

::: math Conta
CO abre 2,2; BTN paga; você no BB, com ante. Pote: $2{,}2+2{,}2+0{,}5+1+1=6{,}9$. Squeeze para 11 (arrisca 10):
$$\alpha=\frac{10}{10+6{,}9}=59\%$$
Os dois precisam foldar. Se o CO folda 65% e o BTN, 85% (range limitado): $0{,}65\cdot0{,}85=55\%$. Perto do ponto de equilíbrio **sem contar sua equity**.
:::

## Tamanho

Base de 3-bet + **1 open por pagador**. Em posição: $3+1=4$ vezes o open; fora de posição: 4,5 a 5 vezes. Com stack de até 25 a 30 BB, all-in.

## Range

- **Valor:** TT+, AQs+, AK; contra pagadores fracos, AJs, KQs, 99.
- **Blefe a 60 BB ou mais:** A5s–A2s, KJs, QJs ocasionais: precisam de blocker ou jogabilidade.
- **All-in de 15 a 30 BB:** 66+, A9s+, AJo+, KQs, e mais largo se o CO abre muito.

## O spot ideal

1. Abridor de posição **final** com range largo.
2. Pagador recreativo ou que paga muito e folda a reraise.
3. Você com blocker e 18 a 30 BB: o all-in é grande o bastante para doer e pequeno o bastante para não arriscar demais.
4. Ninguém em cima do stack que “quer jogar”.

::: ex Da aula 3 (2016)
Dois jogadores já colocaram fichas, você no BTN tem [Jh Jd] com 18 BB (blinds de 1.000). “Não faça nada engraçado”: all-in. JJ é forte demais para foldar, vulnerável demais para deixar três adversários verem o flop.
:::

::: err Squeeze contra UTG forte e pagador recreativo que “nunca folda”
Os dois motores do squeeze falham. Contra quem não folda, esqueça blefes; faça squeeze só por valor e maior.
:::

## Quando você é o alvo

**Como abridor:** você ainda tem o pagador atrás. Continue com um range mais forte que contra 3-bet simples. **Como pagador:** seu range é limitado, e o agressor sabe. Inclua de vez em quando uma mão muito forte no call (AA, KK) em mesas com squeezers ativos. O **resqueeze** all-in com 88–JJ e AQ, depois que o abridor folda, é uma arma contra quem aperta demais.

::: solved Exercício resolvido: A5s em 24 BB
HJ (range de 21%) abre 2,1; CO recreativo paga; você no BB com [As 5s], 24 BB. Pote: $2{,}1\cdot2+0{,}5+1+1=6{,}7$. All-in arrisca 23. HJ paga com 77+, ATs+, AJo+, KQs (7,8% das mãos, perto de 40% do open); CO paga com 8% do que tem.

$f=0{,}60\cdot0{,}92=55\%$. Quando pago, equity de A5s contra esse range: 33%. Valor quando pago pelo HJ: $0{,}33\cdot(6{,}7+21{,}9)-0{,}67\cdot23=9{,}4-15{,}4=-6{,}0$.
$$EV\approx0{,}55\cdot6{,}7-0{,}45\cdot6{,}0=3{,}7-2{,}7=+1{,}0\text{ BB}$$
Lucrativo. Se o HJ só folda 40%: $f=37\%$, $EV=2{,}5-3{,}8=-1{,}3$.
:::
`,
    links: ['tresbet|base do reraise', 'range-conceito|ranges limitados', 'short|all-in com 15 a 30 BB'],
    sum: ['Squeeze explora dinheiro morto e o range limitado do pagador.', 'Tamanho: 3-bet padrão mais um open por pagador.', 'O melhor alvo é abridor largo com pagador fraco.', 'Contra quem não folda, squeeze só por valor.'], refs: ['mit16-3', 'mop'],
    quiz: [
      { t: 'num', c: 'Squeeze', q: 'BTN abre 2,2 e SB paga. Você no BB faz squeeze para 11, com ante de 1. O pote antes da sua ação é 6,4. Quantos folds combinados para empatar?', a: 60.98, tol: 1, u: '%', w: 'Você arrisca 10 além do blind.', f: '$$\\frac{10}{10+6{,}4}=61\\%$$' },
      { t: 'mc', c: 'Range limitado', q: 'Por que o range de quem só pagou um open é, em geral, mais fraco no topo?', o: ['Porque quem paga joga mal || Não é preciso supor isso.', '*Porque AA–QQ e AK costumam dar 3-bet || O call exclui boa parte das mãos fortes.', 'Porque pagar custa menos || O custo não define o topo.', 'Não é || Só não seria com slow-play frequente.'], w: 'A ausência de 3-bet é informação.' },
      { t: 'mc', c: 'Spot de squeeze', q: 'Qual é o melhor spot para squeeze all-in com [Kd Qd] e 22 BB no BB?', o: ['UTG apertado abre, HJ regular paga || Abridor forte.', '*BTN abre 48%, SB recreativo paga || Range largo mais pagador fraco.', 'HJ curto de 9 BB abre, CO paga || O HJ está comprometido e não folda.', 'CO abre, BTN que nunca folda paga || Falta fold equity.'], w: 'Procure folds dos dois lados.' },
      { t: 'tf', c: 'Tamanho do squeeze', a: true, q: 'Com dois pagadores, o squeeze deve ser maior que com um, se os stacks permitirem.', w: 'O pote morto é maior e há mais jogadores com bom preço.', x: 'Manter o tamanho daria odds convidativas a todos.' }] });

  PA.chapter({ id: 'defesa-bb', m: 'm5', title: 'Defesa do big blind em detalhe', min: 18, lv: 3,
    goals: ['Calcular o range de defesa por tamanho de open, posição e stack.', 'Separar call, 3-bet e reshove.', 'Evitar as duas doenças: overfold e overcall.'],
    body: String.raw`
O BB é a posição em que você mais vezes enfrentará um raise. Pequenas melhorias aqui valem mais que qualquer blefe brilhante.

## Preço, equity e realização

$$\text{defenda se }\; e\cdot R\ge\frac{r-1}{2r+1{,}5}$$

com $r$ = open em BB, SB foldado, ante de 1 BB. O denominador é o pote final: $r+r+0{,}5+1$.

| Mão | Equity bruta × BTN (40 BB) | R ilustrativo | Efetiva | Contra 2,2 BB (20,3%) |
|---|---|---|---|---|
| 87s | 40% | 0,85 | 34% | Defende |
| K7o | 44% | 0,65 | 29% | Defende |
| J6o | 36% | 0,60 | 22% | Marginal |
| 84o | 32% | 0,55 | 18% | Fold |
| 72o | 30% | 0,45 | 13% | Fold |

::: ill R não é constante
Os valores são didáticos. Caem com stack profundo, contra adversários fortes e em limites em que você ainda erra muito depois do flop. Seja honesto: se você joga mal fora de posição, seu $R$ é menor e seu range deve ser menor.
:::

## Contra cada posição

Comparando ranges didáticos: contra UTG o BB defende 22% (3-bet 2,5%, call 20%); contra BTN, 48% a 100 BB e 57% a 25 BB, porque o min-raise e o reshove acrescentam mãos.

@range bbvutg-40

@range bbvbtn-25

## Contra tamanhos maiores

Subir o open de 2 para 3 BB aumenta o preço de 18% para 27%. As primeiras a sair são offsuit sem carta alta; as últimas, suited conectadas e pares. Contra 4 BB ou mais (comum ao vivo), jogue como se estivesse fora dos blinds: mãos fortes e pares com stack.

## Contra raise e call: potes multiway

O preço melhora (contra 2,2 com um call: $\frac{1{,}2}{6{,}9+1{,}2}=14{,}8\%$), mas a equity cai porque há mais mãos. Suited e conectadas ganham; offsuit de carta alta perdem, porque top pair fraco não basta contra dois ranges.

## SB contra BB: você tem posição

Contra raise do SB para 3 BB: falta 2 num pote de $3+1+1=5$: 28,6%, **em posição**. Defenda de 55% a 65%. Contra limp: aumente cerca de 35 a 45% das vezes com valor e blefes de baixa qualidade, e dê check com o resto. Não ataque limps com tudo se o SB limpa mãos fortes.

## Reshove do BB

De 12 a 25 BB contra posições finais. Teste mãos aqui:

@tool reshove

::: err Overfold e overcall
**Overfold:** defender 25% contra BTN que abre 48%. Ele ganha 2,5 BB em 75% das vezes. **Overcall:** pagar T3o e 85o porque “está barato” e depois foldar qualquer flop. As duas perdem; a primeira é mais comum entre jogadores sérios, a segunda entre recreativos.
:::

::: solved Exercício resolvido: [Qh 6d] em três cenários
Equity contra BTN 47%: cerca de 40%. Contra UTG 13%: 29%.

1. BTN abre 2,0, 50 BB: preço 18,2%, efetiva $0{,}40\cdot0{,}62=25\%$. **Call.**
2. BTN abre 3,0: preço 26,7%. **Fold.**
3. UTG abre 2,0: efetiva $0{,}29\cdot0{,}55=16\%$. **Fold.**
:::
`,
    links: ['pos-blinds|visão geral da cadeira', 'equity|realização', 'steal|reroubo', 'flop|jogar depois do call'],
    sum: ['Compare equity × realização com (r−1)/(2r+1,5).', 'Contra BTN defenda em torno de metade; contra UTG, perto de um quinto.', 'Contra opens maiores, corte offsuit primeiro.', 'Seu nível pós-flop faz parte da conta.'], refs: ['mit16-2', 'mit16-3', 'gtow'],
    quiz: [
      { t: 'num', c: 'Preço no BB', q: 'HJ abre 2,5 BB, SB folda, ante de 1. Qual o preço do BB?', a: 23.08, tol: .5, u: '%', w: 'Falta 1,5; pote final 6,5.', f: '$$\\frac{1{,}5}{2\\cdot2{,}5+1{,}5}=23{,}1\\%$$' },
      { t: 'mc', c: 'Defesa por posição', q: 'Mesmo stack e mesmo open de 2,2. Qual mão é call contra BTN e fold contra UTG?', o: ['[9d 8d] || Call nos dois.', '*[Qc 8h] || Offsuit alta com kicker fraco.', '[8c 3h] || Fold nos dois.', '[Kc Qh] || Call ou 3-bet nos dois.'], w: 'Contra UTG, Q8o é dominada por AQ, KQ e QT+.' },
      { t: 'mc', c: 'Multiway', q: 'CO abre 2,2, BTN paga. No BB, qual mão **ganha** mais valor relativo com a entrada do BTN?', o: ['[Kh 9c] || Top pair fraco sofre em multiway.', '[Ad 4c] || Kicker ruim contra dois ranges.', '*[7s 6s] || Preço melhor e potencial de nuts.', '[Jh 8c] || Offsuit média.'], w: 'Multiway premia mãos que fazem sequência, flush e set.' },
      { t: 'tf', c: 'Overfold', a: true, q: 'Se o BB folda 70% e o SB folda 80% a um open de 2 BB do BTN (ante de 1), o BTN lucra imediatamente com quaisquer duas cartas.', w: 'Folds combinados: 0,7 × 0,8 = 56%, acima dos 44,4% necessários.', x: '“Falso” subestima o quanto o ante barateia o roubo.' }] });

  PA.chapter({ id: 'steal', m: 'm5', title: 'Steal, resteal e a guerra dos blinds', min: 18, lv: 3,
    goals: ['Decidir quando roubar pela conta de folds e pelos stacks.', 'Executar resteals lucrativos entre 15 e 30 BB.', 'Jogar SB contra BB dos dois lados.'],
    body: String.raw`
Um pote de blinds e ante vale 2,5 BB. Quem tem 25 BB e rouba um por volta sem ser pago compensa exatamente o custo da volta. Dois por volta fazem o stack crescer 10% sem mostrar uma carta. É a **matemática da sobrevivência ativa**.

## Steal

::: def Steal
Open do CO, BTN ou SB com objetivo principal de ganhar blinds e antes.
:::

Lucro imediato exige $f\ge\frac{r}{r+2{,}5}$: 44% para 2 BB, 47% para 2,2. Estime $f$ multiplicando os folds de cada jogador atrás.

**Quem roubar:** nits, stacks médios sob ICM, quem folda ao flop. **Quem evitar:** stacks de 12 a 22 BB com reflexo de reshove, big stacks agressivos, calling stations (roube com valor).

## Resteal

::: def Resteal
Reraise, em geral all-in, contra um provável steal.
:::

::: math Os três números do resteal
Com stack efetivo $S$, open $r$, mortos $m$ (outros blinds e ante) e já investido $y$:
1. Folds para lucrar com qualquer mão: $\frac{S-y}{S+r+m}$.
2. Fração do range de abertura que paga: decidida pelo preço dele, $\frac{S-r}{2S+m}$.
3. Sua equity contra as que pagam.
:::

Exemplo do BB com 20 BB contra BTN que abre 2,1 com 40%: mortos 1,5 (SB 0,5 e ante 1). Arrisca 19 por 4,6. Sozinho, precisa de 80% de folds. Mas com equity de 35% quando pago, basta cerca de 53%.

A faixa ideal é **15 a 25 BB**. Abaixo de 12 falta fold equity (o preço fica bom demais para o abridor); acima de 30 o risco cresce e uma 3-bet normal rende mais.

@tool reshove s=20 o=2.1

**Hierarquia de mãos para resteal:** pares médios (55–99), ases (blocker + equity), KQs–KTs, QJs–JTs. Quanto mais o vilão abre e menos ele paga, mais para baixo você vai.

::: ex Mão da aula 3 (2016)
Você no BB com [2c 2h], 16,5 BB. O CO, com stack grande, abre de posição final e os demais foldam. All-in. 22 não quer ver flop, tem cerca de 50% contra duas overcards e ganha 4,6 BB quando ele desiste.
:::

## Contra o resteal

Você abriu com 25 BB e o BB dá all-in. O preço é perto de 45% ($\frac{23}{51{,}5}$). Calcule com antecedência: abra sabendo quais mãos pagam. Contra um range de resteal de 12%, pagam 33+, A9s+, A9o+ e KQs (calculado). Contra 20%, o conjunto muda pouco (44+, A8s+, A9o+): o preço é o mesmo, e um range mais largo traz também mais cartas vivas.

## SB contra BB

Só dois jogadores, 2,5 BB no pote. No push/fold calculado com ante de 1 BB:

| Stack | SB all-in | BB paga |
|---|---|---|
| 20 BB | 56% | 34% |
| 15 | 64% | 42% |
| 12 | 70% | 50% |
| 10 | 74% | 57% |
| 8 | 77% | 67% |
| 6 | 82% | 82% |

Acima de 12 a 15 BB, misturar limps e raises supera o all-in puro. Mas o quadro mostra uma verdade desconfortável: **quase todos empurram e pagam de menos** no blind contra blind.

::: src Aula 3 (2016): a mão 3-2 offsuit
Contra um BB que paga só 25% das mãos com 15 BB, o MIT mostra que o SB lucra 0,42 BB empurrando [3c 2d]. O problema não é o 32o ser bom: é o BB estar foldando demais.
:::

::: err Guerra de ego
Reraise leve porque “ele me rouba toda hora” é emoção. A pergunta é: ele folda o bastante? Se sim, reraise com as melhores mãos candidatas. Se não, espere valor.
:::

::: solved Exercício resolvido: aberturas de um agressor
O BTN abre 60% e, contra all-in de 18 BB, paga com 22% das mãos (37% do que abre). Você tem [Kh 9h] no BB. Pote: $2+0{,}5+1+1=4{,}5$; arrisca 17. Equity contra 22%: 39%.
$$EV=0{,}63\cdot4{,}5+0{,}37\,[0{,}39\,(4{,}5+16)-0{,}61\cdot17]=2{,}84+0{,}37\,(8{,}00-10{,}37)=+2{,}0\text{ BB}$$
Contra call, K9s valeria talvez 0,6 a 1 BB. O all-in rende pelo menos o dobro.
:::
`,
    links: ['short|estratégia de 15 a 40 BB', 'very-short|push/fold', 'bolha|roubar sob ICM', 'defesa-bb|call ou resteal'],
    sum: ['Dois roubos por volta fazem um stack de 25 BB crescer.', 'Resteal funciona melhor entre 15 e 25 BB contra aberturas largas.', 'Antes de abrir, decida quais mãos pagam um all-in.', 'No blind contra blind, quase todos jogam apertado demais.'], refs: ['mit16-3', 'mit15-4', 'mit15-5', 'jam2'],
    quiz: [
      { t: 'mc', c: 'Resteal', q: 'Em qual cenário o resteal all-in com [As 7s] é **mais** lucrativo?', o: ['UTG apertado abre, você tem 20 BB || Range forte paga muito.', 'BTN abre 45%, você tem 9 BB || Ele tem preço para pagar quase tudo.', '*BTN abre 45%, você tem 20 BB e ele tem 45 || Folds em abundância, risco moderado.', 'BTN abre 45%, você tem 70 BB || Arrisca demais; 3-bet normal ou call são melhores.'], w: 'O resteal precisa de range largo e stack que faça o call ser caro.' },
      { t: 'num', c: 'Resteal', q: 'BB com 16 BB contra open de 2 BB (SB foldou, ante de 1). Que equity o abridor precisa para pagar o all-in?', a: 41.79, tol: .8, u: '%', w: 'Faltam 14; pote final 16 + 16 + 1,5 = 33,5.', f: '$$\\frac{14}{33{,}5}=41{,}8\\%$$' },
      { t: 'mc', c: 'Blind contra blind', q: 'SB com 10 BB empurra 74% no equilíbrio. O BB desse jogo paga só 30%. A melhor resposta do SB é:', o: ['Empurrar menos, porque ele só paga com mão forte || Os folds extras superam a piora quando pago.', '*Empurrar ainda mais, perto de 100% || 70% de folds por 2,5 BB cobre mãos ruins.', 'Manter 74% || Deixa dinheiro na mesa.', 'Limpar mais || Abre mão da fold equity.'], w: 'Contra overfold, a melhor resposta é mais agressão.', f: '$$EV_{\\text{ar}}\\approx0{,}7\\cdot2{,}5+0{,}3\\,(0{,}28\\cdot11{,}5-0{,}72\\cdot9{,}5)=1{,}75-1{,}09=+0{,}66$$ BB em relação ao fold.' },
      { t: 'tf', c: 'Steal', a: true, q: 'Com stack de 25 BB e custo de 2,5 BB por volta, ganhar um pote de blinds por volta mantém o stack constante.', w: 'Cada volta custa 1,5 de blinds mais 1 de ante; um roubo devolve 2,5.', x: '“Falso” esquece o ante no prêmio ou no custo.' }] });

  PA.exam('m5', [
    { t: 'mc', c: 'Integração pré-flop', q: 'CO (31%, 50 BB) abre 2,2. Você está no BTN com [8d 8c] e 50 BB. Blinds agressivos, ambos com cerca de 22 BB. Qual fator pesa **contra** o call?', o: ['88 é fraca demais || É boa contra 31%.', '*Os blinds têm stack perfeito de squeeze, e 88 não quer enfrentar all-in depois de pagar || A 3-bet pequena ou o próprio plano de pagar o squeeze precisam ser avaliados.', 'O CO tem range forte || 31% não é forte.', 'Não ter posição || O BTN tem.'], w: 'O cold call precisa considerar quem ainda age. Uma 3-bet para 6 BB resolve parte do problema.' },
    { t: 'num', c: 'Break-even da 3-bet', q: 'BTN abre 2,2; você no SB dá 3-bet para 9. Pote antes: 2,2 + 0,5 + 1 + 1 = 4,7. Alfa?', a: 64.4, tol: 1, u: '%', w: 'Você acrescenta 8,5 ao que já tinha.', f: '$$\\frac{8{,}5}{8{,}5+4{,}7}=64{,}4\\%$$' },
    { t: 'ms', c: 'Identificação de range', q: 'BB contra UTG (2,2 BB), 40 BB. Quais mãos o range didático **defende** (call ou 3-bet)?', o: ['*[8s 6s] || Call pelo preço e jogabilidade.', '[Kd 9c] || Dominada.', '*[Ad Tc] || No limite do call.', '[Qh 8s] || Fold.', '*[5c 5d] || Set e showdown.', '[Ac 7d] || Dominada por quase todos os ases do UTG.'], w: 'Contra range forte: suited sim, offsuit dominadas não.' },
    { t: 'mc', c: '4-bet', q: 'UTG (13%) abre, você no BTN dá 3-bet com [Qs Qh], ele dá 4-bet pequena, 80 BB. Ele é nit. Melhor linha:', o: ['5-bet all-in || Contra KK+ e AK, QQ tem cerca de 40%.', '*Call em posição, reavaliando no flop || Preço bom, sem inflar contra o topo do range.', 'Fold sempre || O preço da 4-bet pequena é bom demais.', 'Mostrar e pedir conselho || Não é opção.'], w: 'Contra range de 4-bet muito forte, QQ perde como all-in, mas tem preço para continuar em posição.' },
    { t: 'num', c: 'Steal', q: 'SB folda 85% e BB folda 55% ao seu open de 2,1 do BTN (2,5 mortos). Quanto valem só os folds menos o risco, supondo que você desiste sempre que houver ação?', a: .05, tol: .05, u: 'BB', w: 'f = 0,85·0,55 = 46,75%.', f: '$$0{,}4675\\cdot2{,}5-0{,}5325\\cdot2{,}1=1{,}169-1{,}118=+0{,}05$$' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
