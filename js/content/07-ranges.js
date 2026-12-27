(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm7', n: 7, lv: 2, title: 'Construção de Ranges', short: 'Pensar em distribuições: polar, linear, blockers e atualização.', intro: 'O salto de iniciante para jogador consistente é trocar “que mão ele tem?” por “que conjunto de mãos chega até aqui, e em que proporção?”. Este módulo ensina a montar, ler e atualizar esses conjuntos.', tools: ['ranges-pf', 'combos', 'equity', 'range-trainer', 'flop-lab'] });

  PA.chapter({ id: 'range-conceito', m: 'm7', title: 'Range: do palpite à distribuição', min: 22, lv: 2,
    goals: ['Escrever, ler e contar ranges na notação padrão.', 'Atribuir um range a um adversário pela sequência de ações.', 'Atualizar pesos street a street sem cair em uma mão só.'],
    body: String.raw`
::: def Range
Distribuição de probabilidade sobre as mãos que um jogador pode ter, dada **toda** a ação até o momento. Cada mão tem um número de combos e um **peso** (a frequência com que chegaria aqui jogando assim).
:::

## Quatro níveis de raciocínio

1. Minha mão contra a sua mão. *“Achei que você tinha KK.”*
2. Minha mão contra o seu **range**. Base do jogo exploratório.
3. Meu range contra o seu range. Base do equilíbrio.
4. (Metajogo) Como você acha que é o meu range.

A aula 5 do MIT (2015) recomenda ficar **um nível acima** do adversário, nem mais. Representar um range sofisticado para quem só olha as próprias cartas (nível 1) é desperdício.

## Notação

| Escrita | Significado | Combos |
|---|---|---|
| 88+ | 88, 99, … AA | 42 |
| 77-44 | 77, 66, 55, 44 | 24 |
| ATs+ | ATs, AJs, AQs, AKs | 16 |
| KJo+ | KJo, KQo | 24 |
| A5s-A2s | ases suited baixos | 16 |
| QJ | QJs e QJo | 16 |
| AKo:0.5 | AKo metade das vezes | 6 |

$$\%\text{ do range}=\frac{\text{combos}}{1.326}$$

Pontos de referência: 5% = 66 combos (99+, AQ+); 10% = 133; 20% = 265; 50% = 663.

@tool combos

## Construir o range do adversário

**Passo 1: pré-flop.** Comece pela posição e pela ação. Use os ranges didáticos como padrão e ajuste pelo perfil: um VPIP de 45 não abre os mesmos 13% de UTG.

**Passo 2: retire o que teria agido diferente.** Pagou em vez de 3-bet? Reduza QQ+ e AK a um peso pequeno (10 a 20%), não a zero.

**Passo 3: a cada street, aplique pesos.** Para cada grupo, pergunte: com que frequência ele faria **esta** ação com **este** tamanho?

::: ex Eliminação bayesiana (aula 7, MIT 2016)
CO abre 30%, você paga no BTN com [8c 7c], BB paga. Flop [Tc 8h 6d]; ele aposta. Do range pré-flop:

| Grupo | Exemplos | Apostaria? |
|---|---|---|
| Armadilha | 97, TT, às vezes 88 | Às vezes: reduza |
| Valor | JJ–AA, 66, T8, 86, AT, KT | Sim |
| Médias | JT, T9, 99, 77, 76 | Prefere check: reduza muito |
| Blefes com equity | AK, AJ, Q9, QJ, J7 | Sim |
| Nada | 53s, 33, A2 | Desiste: elimine |

Em duas streets, um range de 400 combos vira uns 60, agrupáveis em “valor” e “blefe”.
:::

## Pesos, não certezas

A tentação é eliminar tudo que “não faz sentido”. Pessoas fazem coisas sem sentido. Mantenha 5 a 10% de peso em mãos improváveis e só zere o impossível (cartas que você tem ou que estão no board).

::: err Colocar o vilão em **uma** mão
“Só pode ser AK.” Com um flop [Kh 8d 5c] e 3 streets, mesmo um range fortíssimo tem 88, 55, KQ, AA. Decisões baseadas em uma mão oscilam entre brilhantes e desastrosas; as baseadas em ranges acumulam.
:::

## Seu próprio range

A habilidade que a aula 8 chama de mais importante: **ler a própria mão como parte de um range**. Antes de decidir, pergunte: “que outras mãos eu teria jogado assim?”. Se a resposta for “só mãos fortes”, você está previsível; se for “só fracas”, também.

Duas atualizações por street: remoção de cartas e sua própria ação.

::: solved Exercício resolvido: do flop ao river
HJ abre (22%, 290 combos). Você paga no BB com [9h 8h]. Flop [9s 6d 2h]: ele aposta 1/3 (faz isso com 80% do range: ~230). Você paga. Turn [Kc]: aposta 2/3.

Pesos para a segunda aposta: Kx (KQ, KJ, KT, AK, K9s, cerca de 45 combos) 85%; overpairs AA, QQ–TT (24) 70%; sets (9) 90%; ar com carta alta (AQ, AJ, QJ, cerca de 70) 35%; pares médios (88, 77, 9x; 20) 15%.

Soma: $38+17+8+24{,}5+3=90{,}5$. Você vence ar e pares menores: 27,5 → 30%. Preço contra 2/3: 28,6%. Marginal: você tem 5 outs contra Kx, mas enfrentará aposta no river. Contra quem não blefa 35% do ar, mas 15%, vence 13,5 em 76: 18%: fold. **Uma única estimativa (35% ou 15%) decidiu a mão.**
:::
`,
    links: ['prob|Bayes', 'comb|combos', 'polar-linear|formas de range', 'perfis|pontos de partida por adversário'],
    sum: ['Range é distribuição com pesos, não lista nem mão.', 'Comece pela posição, retire o que agiria diferente, aplique pesos por street.', 'Não elimine o improvável: reduza.', 'Conheça também o seu próprio range.'], refs: ['mit16-1', 'mit16-7', 'mit15-8', 'mit15-5'],
    quiz: [
      { t: 'num', c: 'Notação de range', q: 'Quantos combos tem o range “99+, AQs+, AKo”?', a: 56, tol: 0, u: 'combos', w: '99 a AA: 6 pares × 6 = 36. AQs e AKs: 8. AKo: 12.', f: '$$36+8+12=56$$' },
      { t: 'mc', c: 'Atualização de range', q: 'BTN paga o open do CO e, no flop [Ah 7c 2d], paga uma c-bet. Que mão deve ter seu peso **mais** reduzido em relação ao range pré-flop?', o: ['A9s || Paga quase sempre.', '88 || Paga uma vez com frequência.', '*KQs sem backdoor || Quase sempre folda.', '77 || Pode pagar ou aumentar.'], w: 'O call no flop retira o que não tem par, draw nem backdoor.' },
      { t: 'mc', c: 'Níveis de raciocínio', q: 'Contra um recreativo que só pensa nas próprias cartas, a melhor estratégia é:', o: ['Representar mãos específicas com linhas complexas || Ele não lê sua história.', '*Focar no range dele e apostar por valor; blefar pouco || Um nível acima do dele.', 'Balancear valor e blefe || Ninguém está explorando seu desequilíbrio.', 'Randomizar || Protege contra ameaça inexistente.'], w: 'O nível útil é um acima do adversário.' },
      { t: 'num', c: 'Range ponderado', q: 'O vilão tem 20 combos de valor que apostam 90% das vezes, e 50 combos de ar que apostam 20%. Que fração das apostas é ar?', a: 35.7, tol: 1, u: '%', w: 'Pondere combos por frequência.', f: '$$\\frac{50\\cdot0{,}2}{50\\cdot0{,}2+20\\cdot0{,}9}=\\frac{10}{28}=35{,}7\\%$$' }] });

  PA.chapter({ id: 'polar-linear', m: 'm7', title: 'Ranges polarizados, lineares, condensados e limitados', min: 16, lv: 3,
    goals: ['Reconhecer a forma de um range pela ação.', 'Escolher a forma certa para apostar, aumentar e pagar.', 'Atacar cada forma com o tamanho adequado.'],
    body: String.raw`
| Forma | Composição | Nasce de | Como atacar |
|---|---|---|---|
| **Linear** (*merged*) | As melhores mãos em sequência | Open, 3-bet do SB, valor contra station | Continue com mãos que dominam a parte de baixo |
| **Polarizado** | Nuts + blefes, sem médias | Apostas grandes, river, 3-bet IP a 100 BB | Pague com bluff catchers conforme o preço |
| **Condensado** | Médias, sem nuts nem lixo | Check-call, call de 3-bet | Aposta grande, overbet |
| **Limitado** (*capped*) | Sem o topo | Qualquer ação passiva em ponto que pedia agressão | Pressão com nuts e blefes |

::: int Duas formas que se encaixam
Polarizado e condensado são pares naturais: quem aposta grande tem nuts ou nada; quem paga tem o meio. Todo o jogo de river teórico é essa estrutura, e o [[toygame|jogo da clarividência]] é sua versão mínima.
:::

## Por que as médias não apostam grande

Suponha seu range ordenado de 100 (nuts) a 0. Se você aposta o pote, o defensor continua com a metade superior dos bluff catchers. Uma mão de força 60 perde para quase tudo que paga e vencia quase tudo que folda. Apostá-la a **transforma em blefe**, gastando seu valor de showdown.

$$EV(\text{aposta})-EV(\text{check})=c\cdot(2e_c-1)\cdot B+\text{(negação de equity)}$$

Com $e_c<0{,}5$ o primeiro termo é negativo. Em flop e turn, a negação pode compensar, e é por isso que ranges de flop são mais lineares que os de river.

## Mudança de forma ao longo da mão

| Street | Forma típica do agressor | Razão |
|---|---|---|
| Pré-flop | Linear | Quase tudo tem equity |
| Flop | Linear a levemente polarizada | Muitas mãos querem negar equity |
| Turn | Polarizada | Sobra uma carta |
| River | Muito polarizada | Equity é 0 ou 1 |

## 3-bet: duas construções

@range 3btnvco-100

O gráfico mostra ranges com frequências mistas: AJs às vezes 3-beta e às vezes paga; 88 só paga; A4s 3-beta ou folda. Compare com o SB, linear:

@range 3sbvbtn-40

## Aplicações

::: ok Contra range condensado, overbet
BB pagou flop e turn em [Qs 7d 3c 2h]. Seu range tem QQ, AQ, KQ; o dele, Qx fracos, 7x, 88–JJ. River [4s]: aposta de 1,3 pote com valor e draws perdidos.
:::

::: no Contra range polarizado, raise com mão média
Vilão aposta o pote no river. Você tem top pair e aumenta “por valor”. Blefes foldam, nuts reaumentam. Só pague ou folde.
:::

::: err “Balancear” colocando mãos médias em todas as ações
Equilíbrio não é espalhar. É cada ação ter mãos suficientes para não ser explorada. O check precisa de algumas fortes; a aposta grande não precisa de médias.
:::

::: solved Exercício resolvido: qual forma?
1. *UTG abre, você (SB) dá 3-bet sempre com QQ+, AK e nada mais.* Linear e estreito: o UTG folda tudo menos o topo e você não ganha valor. Acrescente A5s–A4s (vira polarizado) ou JJ, AQs (linear mais largo).
2. *BB dá check-call três vezes.* Condensado: um par bom na maioria. Seu blefe no river precisa de tamanho grande e de carta que assuste.
3. *Vilão aposta 25% no river em posição.* Linear: valor fino. Pague mais largo e aumente com o topo.
:::
`,
    links: ['tresbet|3-bet polar ou linear', 'sizing|tamanho segue a forma', 'river|extremo da polarização', 'gto-balance|por que proteger cada ação'],
    sum: ['A forma do range vem da ação que o gerou.', 'Polarizado aposta grande; condensado paga; limitado sofre.', 'Mãos médias perdem valor ao apostar grande.', 'Do pré-flop ao river, ranges de aposta se polarizam.'], refs: ['mit16-4', 'mit15-8', 'mop', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Forma do range', q: 'O vilão paga flop e turn e dá check no river. Seu range típico é:', o: ['Polarizado || Quem polariza aposta ou aumenta.', '*Condensado || Pares e mãos médias; nuts teriam aumentado, lixo teria foldado.', 'Linear || Faltam as mais fortes.', 'Aleatório || Duas ações já filtraram muito.'], w: 'Ações passivas repetidas concentram o range no meio.' },
      { t: 'mc', c: 'Polarização', q: 'No river, você tem segundo par com 45% de equity contra o range que pagaria. Em posição, contra check, o melhor é:', o: ['Apostar pequeno por valor || Perde mais do que ganha quando pago.', '*Check || Preserva o valor de showdown.', 'Apostar grande como blefe || Desperdiça uma mão que vence parte do range.', 'All-in || Extremo do mesmo erro.'], w: '$2\\cdot0{,}45-1<0$ e não há equity a negar no river.' },
      { t: 'tf', c: 'Forma por street', a: true, q: 'Ranges de aposta no flop são, em geral, menos polarizados que no river porque mãos médias ainda ganham ao negar equity.', w: 'No flop há duas cartas por vir; o que folda ainda tinha parcela do pote.', x: 'No river não há equity a negar.' },
      { t: 'mc', c: 'Range limitado', q: 'Qual ação deixa seu range **menos** limitado?', o: ['Pagar o open sem nunca dar slow-play || Retira QQ+ e AK.', 'Dar check em board molhado sempre que não tem nuts || Revela ausência de nuts.', '*Incluir às vezes AA no call pré-flop contra jogadores de squeeze || Mantém topo na linha passiva.', 'Nunca dar check-raise || Torna o check fraco.'], w: 'Ter algumas mãos fortes em linhas passivas as protege.' }] });

  PA.chapter({ id: 'blockers', m: 'm7', title: 'Blockers e unblockers', min: 16, lv: 3,
    goals: ['Quantificar o efeito de remoção em calls e blefes.', 'Escolher mãos específicas dentro de um grupo equivalente.', 'Reconhecer quando blockers são irrelevantes.'],
    body: String.raw`
::: def Blocker
Carta sua que reduz combos de certas mãos do adversário. **Unblocker:** ausência de cartas que ele teria nas mãos que você quer que ele tenha.
:::

## Medindo

| Você tem | AA | KK | AK | AQ |
|---|---|---|---|---|
| Nada relevante | 6 | 6 | 16 | 16 |
| Um ás | 3 | 6 | 12 | 12 |
| Um rei | 6 | 3 | 12 | 16 |
| Ás e rei | 3 | 3 | 9 | 12 |

Contra um range de call de all-in “TT+, AQ+” (62 combos), ter um ás o reduz a $4\cdot6+3+12+12=51$ combos: 18% menos calls.

::: math Quanto vale um blocker no all-in
BTN abre e folda 65% a um reshove. Com um ás, os calls caem 15%, isto é, de 35% para cerca de 30%. O EV do blefe com pote 4,6 e risco 19, equity 32% quando pago:
- sem blocker: $0{,}65\cdot4{,}6-0{,}35\cdot5{,}7=+1{,}0$
- com: $0{,}70\cdot4{,}6-0{,}30\cdot5{,}7=+1{,}5$
Meio BB por carta.
:::

## Regras por situação

**Para blefar:** bloqueie o que **paga**, não bloqueie o que **folda**.
**Para pagar um possível blefe:** bloqueie o **valor**, não bloqueie os **blefes**.
**Para apostar por valor:** não bloqueie o que paga pior.

::: ex River [Ks Js 7d 4c 2s]
O vilão representa flush. Você tem dois candidatos a bluff catch: [Kd Tc] e [Kd Ts].
- [Kd Ts] remove flushes com T♠ (ATs, QTs, T9s, T8s): menos valor.
- Os blefes dele (QT, T9 sem espadas) também diminuem com qualquer T. Mas o T♠ remove mais flushes que blefes.
Prefira [Kd Ts]. Para **blefar**, a carta ideal é [As] sozinho: ele não pode ter o nut flush.
:::

## Pré-flop

- **4-bet blefe com A5s:** AA 6→3, AK 16→12.
- **Reshove com ases:** calls a menos.
- **KQo como blefe contra UTG:** bloqueia KK, QQ, AK, AQ, mas perde contra o que sobra; serve mais como 3-bet ocasional.

## Quando ignorar

1. **Contra quem não blefa**, um blocker não cria os blefes que faltam.
2. **Range largo:** remover 4 de 300 combos não muda nada.
3. **Equity e preço** têm prioridade: blocker desempata, não decide sozinho.

::: err “Tenho o ás de espadas, vou blefar”
O blocker melhora a frequência de folds em poucos pontos. Se o vilão é calling station, 5 pontos a mais sobre 20% de folds continuam sendo 25%.
:::

::: solved Exercício resolvido: qual par pagar?
River [Td 8d 5s Qc 3h]. O BTN apostou três vezes, a última do tamanho do pote. Valor provável: QQ, TT, 88, 55, QT, AQ e J9 (que fez Q-J-10-9-8). Blefes prováveis: draws de ouros, 97 e 76.

Você decide entre [Ts 9s] e [Tc Ac].
- **T9** reduz J9 (valor, de 16 para 12 combos), mas também reduz 97 (blefe).
- **AT** reduz AQ (valor, de 12 para 9 combos). O ás de paus não toca nos draws de ouros.

**AT** é o melhor call: remove valor e deixa os blefes intactos.
:::
`,
    links: ['comb|remoção de cartas', 'river|escolha de blefes', 'quatrobet|A5s', 'steal|ases no reroubo'],
    sum: ['Um ás seu corta AA pela metade e AK em 25%.', 'Blefe: bloqueie calls e libere folds. Call: bloqueie valor e libere blefes.', 'Blocker desempata entre mãos equivalentes.', 'Contra quem não blefa ou não folda, blockers não salvam a jogada.'], refs: ['mit16-3', 'ninja', 'mit15-8'],
    quiz: [
      { t: 'num', c: 'Combinatória e blockers', q: 'O vilão paga um all-in com “JJ+, AK”. Você tem [Ah 4h]. Quantos combos pagam?', a: 33, tol: 0, u: 'combos', w: 'JJ, QQ, KK: 18. AA: 3. AK: 3·4 = 12.', f: '$$18+3+12=33$$ (sem o ás seriam 40)' },
      { t: 'mc', c: 'Blockers', q: 'River [Qh 8h 5c 4s 2h]. Qual carta isolada é a melhor para blefar representando flush?', o: ['[Qd] || Bloqueia top pair, que às vezes folda.', '*[Ah] || Impede o nut flush e pares de ás com copas.', '[2c] || Irrelevante.', '[Kc] || Não bloqueia flush.'], w: 'O A♥ garante que ele não tem os nuts.' },
      { t: 'mc', c: 'Blockers', q: 'Você decide entre dois bluff catchers de mesma força. O vilão blefa com draws de paus perdidos. Você prefere ter:', o: ['Uma carta de paus || Reduz os blefes dele.', '*Nenhuma carta de paus || Mantém todos os blefes possíveis.', 'O ás de paus || Remove o draw mais provável.', 'Tanto faz || Muda alguns pontos de equity.'], w: 'Para pagar, não bloqueie blefes.' },
      { t: 'tf', c: 'Limites dos blockers', a: false, q: 'Contra um jogador que nunca blefa no river, ter um blocker do valor dele torna o call correto.', w: 'O blocker reduz combos de valor, mas o numerador (blefes) continua zero.', x: 'Zero sobre qualquer número é zero.' }] });

  PA.exam('m7', [
    { t: 'num', c: 'Notação de range', q: 'Que porcentagem das mãos é “22+, A2s+, KQ”?', a: 10.7, tol: .3, u: '%', w: '78 + 48 (doze Ax suited × 4) + 4 + 12, sem repetir: Ax suited não inclui KQ.', f: '$$\\frac{78+48+16}{1326}=10{,}7\\%$$' },
    { t: 'mc', c: 'Leitura de range', q: 'UTG apertado abre, BTN paga, flop [Qc 7h 2s]. UTG aposta 1/3, BTN paga. Turn [Kd], UTG dá check. O range do UTG agora é melhor descrito como:', o: ['Todo o range inicial || Check no K retirou parte do valor.', '*Pares médios (JJ–88), Qx com medo do K, e ar que desistiu; poucos KK, AK || AK e KQ apostariam em boa parte.', 'Só armadilhas || Raro.', 'Só ar || Pares médios também dão check.'], w: 'Pergunte o que cada grupo faria nessa carta.' },
    { t: 'ms', c: 'Contagem de combos', q: 'Marque as afirmações corretas sobre combos com board [As 9s 4d] e sua mão [Ah Kc].', o: ['*AA tem 1 combo || Restam 2 ases.', 'AK tem 9 combos || Restam 2 ases e 3 reis: 6.', '*99 tem 3 combos || Um 9 no board.', '*AQ tem 8 combos || 2 × 4.', 'A9 tem 9 combos || 2 × 3 = 6.'], w: 'Conte o que resta de cada valor.' },
    { t: 'mc', c: 'Forma do range', q: 'Qual resposta combina melhor com um adversário cujo range de aposta grande no river é polarizado e equilibrado?', o: ['Raise com mãos médias || Folda blefes e recebe reraise de nuts.', '*Pagar com frequência próxima do MDF, escolhendo por blockers || Indiferença entre bluff catchers.', 'Foldar tudo menos nuts || Dá lucro automático aos blefes.', 'Pagar tudo || Paga valor demais.'], w: 'Contra polarização equilibrada, a frequência total importa e os blockers escolhem as mãos.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
