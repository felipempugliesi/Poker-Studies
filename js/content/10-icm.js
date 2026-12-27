(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm10', n: 10, lv: 3, title: 'ICM e Matemática de Torneios', short: 'Do valor das fichas ao bubble factor, satélites e limites do modelo.', intro: 'Em torneio, ficha não é dinheiro. O Independent Chip Model traduz uma na outra e explica por que calls lucrativos em fichas podem perder dinheiro, por que o big stack pode abusar e por que às vezes se folda um par de ases.', tools: ['icmcalc', 'bubblefactor', 'icm-decision', 'icm-jam'] });

  PA.chapter({ id: 'icm-modelo', m: 'm10', title: 'O modelo: de fichas a dinheiro', min: 26, lv: 3,
    goals: ['Enunciar as hipóteses do ICM e sua fórmula recursiva.', 'Calcular à mão o $EV de três jogadores.', 'Interpretar a curva côncava de valor das fichas.'],
    body: String.raw`
::: def Independent Chip Model
Modelo que estima o valor em prêmios de cada stack a partir de três dados: stacks, prêmios restantes e a hipótese de que **a probabilidade de terminar em 1º é proporcional às fichas**. As demais colocações são obtidas removendo o vencedor e repetindo.
:::

É conhecido também como modelo de **Malmuth–Harville**: Harville (1973) propôs a fórmula para corridas de cavalos; Mason Malmuth a trouxe para o poker.

## Fórmula

Com stacks $S_1,\dots,S_n$ e total $T$:
$$P(i\text{ em }1^\circ)=\frac{S_i}{T}$$
$$P(i\text{ em }2^\circ)=\sum_{j\ne i}\frac{S_j}{T}\cdot\frac{S_i}{T-S_j}$$
e assim por diante, condicionando em quem já foi colocado. O valor é
$$\$EV_i=\sum_{k=1}^{n}P(i\text{ em }k^\circ)\cdot\text{prêmio}_k$$

O número de termos cresce com $n!$. Com 3 jogadores cabe no papel; com 9, use a calculadora (aqui, exata por programação dinâmica).

## Cálculo à mão (aula 6, MIT 2016)

Stacks A 5.000, B 3.000, C 2.000. Prêmios 5, 3, 2. Quanto vale C?

::: math Passo a passo
- **1º:** $\frac{2.000}{10.000}=20\%$.
- **2º:** se A vence (50%): $\frac{2.000}{5.000}=0{,}4$. Se B vence (30%): $\frac{2.000}{7.000}=0{,}2857$. Total: $0{,}5\cdot0{,}4+0{,}3\cdot0{,}2857=28{,}57\%$.
- **3º:** $100-20-28{,}57=51{,}43\%$.
$$\$EV_C=0{,}2\cdot5+0{,}2857\cdot3+0{,}5143\cdot2=1+0{,}857+1{,}029=2{,}886$$
:::

C tem 20% das fichas e **28,9%** dos prêmios. A tem 50% das fichas e 38,4%.

@tool icmcalc

## Por que o curto vale mais do que suas fichas

Todos já garantiram 2. O que está em disputa são 4 (os excedentes 3 e 1). C tem 20% de chance do maior e quase 29% do segundo. A garantia é igual para todos e pesa mais para quem tem pouco.

@chart icmcurve

A curva é **côncava**: cada ficha adicional vale menos que a anterior. Três consequências:

1. **Perder $x$ fichas custa mais do que ganhar $x$ rende.**
2. **Um confronto justo (50/50) perde dinheiro** para os dois envolvidos, e quem ganha são os que ficaram fora. Gilbert (2009) demonstrou que isso vale sempre no ICM.
3. **A última ficha é a mais valiosa.** Com uma ficha, você ainda pode ver outros caírem.

::: ex Dobrar não dobra
Quatro iguais, prêmios 50-30-20: cada um vale 25. Quem elimina um rival passa a ter metade das fichas e valer **38,33**. Os dois que assistiram sobem de 25 para **30,83** cada. O eliminado perdeu 25: 13,33 foram para o vencedor e 11,67 para os espectadores.
:::

## Casos em que o ICM é trivial

- **Winner takes all** e **heads-up:** valor linear. Jogue cEV.
- **Todos com stacks iguais:** todos valem o mesmo.
- **Início do torneio:** curva quase reta; jogue cEV.

::: err “ICM diz para jogar tight”
O ICM diz para **pagar** mais apertado quando a eliminação custa caro. Diz também para **empurrar mais** contra quem sofre essa pressão. É assimétrico: a mesma situação aperta um e solta outro.
:::

::: solved Exercício resolvido: 60-25-15
Prêmios 65-35-0. Valor do stack de 25%?

1º: 25%. 2º: $0{,}60\cdot\frac{25}{40}+0{,}15\cdot\frac{25}{85}=0{,}375+0{,}0441=41{,}9\%$.
$$\$EV=0{,}25\cdot65+0{,}419\cdot35=16{,}25+14{,}67=30{,}9$$
25% das fichas, 30,9% dos prêmios.
:::
`,
    links: ['cash-torneio|a intuição inicial', 'bubble-factor|transformar a curva em decisão', 'icm-limites|onde o modelo falha'],
    sum: ['P(1º) proporcional às fichas; demais posições por recursão.', 'O valor das fichas é côncavo: ganhar rende menos do que perder custa.', 'Confrontos 50/50 transferem valor aos espectadores.', 'Heads-up e winner takes all são lineares.'], refs: ['mit16-6', 'mit15-5', 'harville', 'gilbert'],
    quiz: [
      { t: 'num', c: 'Cálculo de ICM', q: 'Stacks 50-30-20, prêmios 50-30-20. Quanto vale o stack de 30?', a: 32.75, tol: .4, u: '', w: '1º: 30%. 2º: 0,5·(30/50) + 0,2·(30/80) = 37,5%. 3º: 32,5%.', f: '$$0{,}3\\cdot50+0{,}375\\cdot30+0{,}325\\cdot20=15+11{,}25+6{,}5=32{,}75$$' },
      { t: 'mc', c: 'Concavidade', q: 'Dois stacks iguais vão all-in com 50% cada, com outros dois jogadores fora da mão. Em $EV, o confronto é:', o: ['Neutro para todos || Só em fichas.', '*Negativo para os dois envolvidos e positivo para os que ficaram fora || Consequência da concavidade.', 'Positivo para quem deu o all-in || Sem folds, é simétrico.', 'Negativo para todos || A soma dos valores é constante.'], w: 'O total de prêmios é fixo: o que os dois perdem em média vai para os espectadores.' },
      { t: 'mc', c: 'ICM', q: 'Em qual situação o ICM **não** altera nenhuma decisão?', o: ['Bolha de SnG || Altera muito.', 'Mesa final de 9 || Altera.', '*Heads-up final com prêmios de 2º e 1º || Valor linear nas fichas.', 'Satélite || Extremo oposto.'], w: 'Com dois restantes, o 2º prêmio está garantido e só a diferença está em jogo, proporcional às fichas.' },
      { t: 'tf', c: 'ICM', a: true, q: 'No ICM, a soma dos valores de todos os jogadores é sempre igual ao total de prêmios em disputa.', w: 'Cada colocação é ocupada por exatamente um jogador.', x: 'Use essa identidade para conferir seus cálculos.' }] });

  PA.chapter({ id: 'cev-dev', m: 'm10', title: 'Chip EV contra $EV: refazer a conta de um all-in', min: 20, lv: 3,
    goals: ['Calcular a equity necessária em $EV para um call.', 'Comparar três cenários (fold, vitória, derrota) corretamente.', 'Reconhecer quando a diferença é desprezível.'],
    body: String.raw`
Em cEV, comparamos fichas. Em $EV, comparamos **o valor em prêmios de três estados da mesa**.

::: math Equity necessária em dinheiro
$$e\cdot\$V+(1-e)\cdot\$D\ge\$F\;\Rightarrow\;e_{min}=\frac{\$F-\$D}{\$V-\$D}$$
$\$F$: seu valor se foldar. $\$V$: se pagar e vencer. $\$D$: se pagar e perder.
:::

Cada um exige recalcular **todos** os stacks: blinds mudam de dono, alguém pode ser eliminado.

## Exemplo completo

Quatro restantes, prêmios 50-30-20 (4º não recebe). Stacks em BB: J1 30, **você 22** (BB), J3 9, J4 14. J1 vai all-in do SB; há 1,5 BB mortos; você já colocou 1.

| Estado | Stacks | Seu valor |
|---|---|---|
| Fold | 32,5 / 21 / 9 / 14 | **28,10** |
| Paga e vence | 8 / 45,5 / 9 / 14 | **40,23** |
| Paga e perde | 53,5 / 0 / 9 / 14 | **0** |

$$e_{min}=\frac{28{,}10-0}{40{,}23-0}=69{,}8\%\qquad\text{em fichas: }\frac{21}{45{,}5}=46{,}2\%$$

A diferença de **23,6 pontos** é o *risk premium* desta situação. AJs tem 60% contra um range de 30%: call excelente em fichas, **fold claro** em dinheiro. Só pares altos e AK passam.

@tool icm-decision

## Shove em $EV

$$\$EV(\text{shove})=f\cdot\$V_{\text{blinds}}+(1-f)\,[\,e\,\$V+(1-e)\,\$D\,]$$

Aqui o ICM age duas vezes: **reduz** seu ganho quando pago e **aumenta $f$**, porque o vilão também exige mais equity. Se ele sabe disso, seu all-in lucra mais que em cEV.

::: ex Quem deve empurrar?
Bolha, 4 jogadores: CO 20, BTN 15, SB 8, BB 25; prêmios 50-30-20; ante de 1 BB. Equilíbrio calculado:

| | All-in cEV | All-in ICM | Call do BB cEV | Call do BB ICM |
|---|---|---|---|---|
| CO (20) | 30% | **43%** | 18% | **4%** |
| BTN (15) | 43% | 38% | 29% | 9% |
| SB (8) | 76% | 60% | 61% | 38% |

O CO empurra **mais** que em cEV: o BB, chip leader, paga só com 4% das mãos, porque perder 20 BB dói e o SB de 8 BB está para cair. Já BTN e SB apertam, porque são pagos por mais gente ou têm mais a perder.
:::

## Quando ignorar

A curva do ICM é quase reta para variações pequenas. Um pote de 4 BB com 40 atrás, longe da premiação: cEV. Regra prática: o ICM importa quando a decisão envolve uma fração grande do stack **e** há salto de prêmio próximo ou mesa final.

::: err Usar só “fichas depois / fichas antes”
Quem compara 45,5 com 21 e conclui “dobro” esquece que o valor passou de 28,1 para 40,2: +43%, não +117%.
:::

::: solved Exercício resolvido: quatro iguais, sem blinds
Stacks 25 cada, prêmios 50-30-20. All-in e call entre dois. $F=25$, $V=38{,}33$, $D=0$.
$$e_{min}=\frac{25}{38{,}33}=65{,}2\%$$
Contra um all-in de 30% das mãos, JJ tem 67%, TT e AKo têm 64,4% e AQs, 62,6%. JJ+ paga; TT e AK ficam **abaixo** da linha, por menos de um ponto. Em fichas, qualquer mão com 50% pagaria. Na bolha exata, com stacks iguais, só pares altos pagam com folga.
:::
`,
    links: ['icm-modelo|de onde vêm os valores', 'bubble-factor|o atalho', 'bolha|aplicação'],
    sum: ['e_min = ($F − $D)/($V − $D).', 'O risk premium é a diferença entre a exigência em dinheiro e em fichas.', 'O ICM aperta o call e pode alargar o all-in de quem não será pago.', 'Longe de prêmios e em potes pequenos, use cEV.'], refs: ['mit15-5', 'mit16-6', 'jam3', 'mit15-2'],
    quiz: [
      { t: 'num', c: 'Equity em $EV', q: 'Fold vale 30, vencer vale 44, perder vale 6. Qual a equity mínima?', a: 63.16, tol: .8, u: '%', w: 'Aplique a fórmula dos três estados.', f: '$$\\frac{30-6}{44-6}=63{,}2\\%$$' },
      { t: 'mc', c: 'Risk premium', q: 'Na situação anterior, o preço em fichas era 45%. O risk premium é:', o: ['63,2 pontos || Essa é a equity total.', '*18,2 pontos || 63,2 − 45.', '45 pontos || É o preço.', '13,2 pontos || Compara com 50%, não com o preço.'], w: 'Diferença entre a exigência em prêmios e em fichas **na mesma situação**.' },
      { t: 'mc', c: 'Shove sob ICM', q: 'Por que, no exemplo da bolha, o CO empurra mais mãos com ICM do que em cEV?', o: ['Porque o ICM valoriza fichas || Desvaloriza as extras.', '*Porque o BB foldará quase tudo, e os blinds ganhos valem dinheiro || A fold equity compensa.', 'Porque o CO não corre risco || Corre: tem 20 contra 25.', 'É um erro do modelo || Consequência coerente das respostas.'], w: 'O ICM redistribui agressão para quem não será pago.' },
      { t: 'tf', c: 'cEV e $EV', a: false, q: 'Se um call tem cEV positivo, ele também tem $EV positivo, só que menor.', w: 'O $EV pode ser negativo: AJs no exemplo tem 60% contra 46% exigidos em fichas e 70% em dinheiro.', x: 'O sinal pode mudar; essa é toda a importância do ICM.' }] });

  PA.chapter({ id: 'bubble-factor', m: 'm10', title: 'ICM pressure: bubble factor, risk premium e ICM tax', min: 20, lv: 3,
    goals: ['Calcular e interpretar bubble factor entre dois stacks.', 'Converter pot odds de fichas em pot odds de dinheiro.', 'Prever quem pressiona quem em uma mesa.'],
    body: String.raw`
::: def Bubble factor (BF)
$$BF_{i\to j}=\frac{\$\text{ perdido por }i\text{ ao perder o all-in contra }j}{\$\text{ ganho por }i\text{ ao vencer}}$$
Em cEV, $BF=1$. Quanto maior, mais caro é arriscar.
:::

::: def Risk premium (RP)
Pontos de equity extra exigidos em relação ao cEV. Num confronto 1:1: $e_{min}=\frac{BF}{BF+1}$, $RP=e_{min}-50\%$.
:::

O termo **ICM tax** descreve a mesma ideia do lado do prejuízo: a parte do valor das fichas que se perde ao convertê-las em prêmios.

## Pot odds em dinheiro

Se em fichas você tem odds de $o:1$, em dinheiro elas valem $\frac{o}{BF}:1$.
$$e_{min}=\frac{BF}{BF+o}$$

::: ex
Preço em fichas de 40% são odds de 1,5 : 1. Com $BF=1{,}8$: $e_{min}=\frac{1{,}8}{1{,}8+1{,}5}=54{,}5\%$.
:::

## A matriz da mesa

BF depende **de quem** contra quem. Quatro jogadores, 40-30-20-10, prêmios 50-30-20:

| | contra 40 | contra 30 | contra 10 |
|---|---|---|---|
| **40** | · | 1,71 (63%) | 1,13 (53%) |
| **30** | **2,69 (73%)** | · | |
| **20** | 2,35 (70%) | | |
| **10** | 1,57 (61%) | | |

@tool bubblefactor

Lições:
1. **O segundo stack contra o líder** tem o maior BF. Ele tem muito a perder (29,5) e o mais curto está por cair.
2. **O líder contra o curto** está quase em cEV: pode pagar largo.
3. **O curto** tem BF moderado: já está quase fora, arrisca menos valor.

::: int Pressão flui de cima para baixo
O big stack aposta sabendo que a resposta certa do médio é foldar. A aula 6 (2016) chama de “jogo do cruzamento”: se você sabe que o outro motorista é racional, acelere. E é vantajoso convencer os demais de que **você** não é racional.
:::

## Valores típicos

| Situação | BF aproximado |
|---|---|
| Início de MTT grande | 1,0 a 1,1 |
| Meio, longe do prêmio | 1,1 a 1,2 |
| Bolha de MTT, stack médio contra quem cobre | 1,3 a 2 ou mais |
| Início da mesa final | 1,3 a 2,4 |
| Bolha de SnG 50-30-20, médio contra líder | 2 a 3 |
| Bolha de satélite | 5 a infinito |
| Heads-up | 1,0 |

(Ordem de grandeza; calcule o seu caso.)

Exemplo de mesa final com 7: stacks 62-41-33-27-18-14-9 e prêmios 24-17-12,5-9,5-7-5,2-3,8. O 2º contra o líder: 2,44 (71%). O líder contra o 2º: 1,57 (61%). O de 27 contra o de 33: 1,95. O último contra o líder: 1,47.

## Aplicação na mesa

1. Antes da mão, identifique: quem me cobre? Quem está quase caindo?
2. Dê a si um BF aproximado contra cada um.
3. Ajuste: **calls** pelo BF; **shoves** pelo BF **do outro**.

::: err Usar o BF médio da mesa
Contra o curto você paga quase normal; contra o líder, só com o topo. Um único número esconde isso.
:::

::: ok Segundo em fichas, 28 BB, líder empurra do botão, você no BB com [Ad Js]
Preço em fichas 44%; com BF 2,4, $\frac{2{,}4}{2{,}4+1{,}27}=65\%$. AJo tem 58% a 60% contra um range largo. Fold.
:::

::: no Líder, 60 BB, folda [Ad 9c] contra all-in de 8 BB do mais curto
BF perto de 1,1: preço de 40% sobe para 42%. A9o tem 50% ou mais. Call.
:::

::: solved Exercício resolvido: do BF ao range
BF de 2,0 e preço em fichas de 42% ($o=1{,}38$): $e_{min}=\frac{2}{3{,}38}=59\%$. Vilão empurra 40% das mãos. Quais mãos têm 59% contra 40%? 88+ (88 tem 60%; 99, 63%), AQ+ (62 a 66%), AJs (62%) e AJo (60%). Em cEV pagaríamos com tudo acima de 42%: cerca de 30% das mãos. O ICM reduziu o call de 30% para 7%.
:::
`,
    links: ['cev-dev|a conta completa', 'bolha|usar a matriz na bolha', 'itm-mesa-final|mesa final'],
    sum: ['BF = perda em $ ÷ ganho em $; e_min = BF/(BF + odds).', 'O 2º stack contra o líder sofre a maior pressão.', 'Seu call usa o seu BF; seu shove, o do adversário.', 'BF muda por par de jogadores.'], refs: ['mit16-6', 'mop', 'gilbert', 'gtow'],
    quiz: [
      { t: 'num', c: 'Bubble factor', q: 'Você perde 24 em prêmios se perder o all-in e ganha 15 se vencer. Qual a equity mínima num confronto 1:1?', a: 61.54, tol: .8, u: '%', w: 'BF = 1,6.', f: '$$\\frac{1{,}6}{2{,}6}=61{,}5\\%$$' },
      { t: 'num', c: 'Pot odds em dinheiro', q: 'Preço em fichas de 33,3% (2 : 1) e bubble factor de 1,5. Qual a equity mínima em dinheiro?', a: 42.86, tol: .8, u: '%', w: 'As odds caem de 2 para 1,33.', f: '$$\\frac{1{,}5}{1{,}5+2}=42{,}9\\%$$' },
      { t: 'mc', c: 'ICM pressure', q: 'Mesa final: líder 70 BB, você 45, outros 20, 12 e 6. Contra quem você deve evitar potes grandes com mais força?', o: ['O de 6 || Risco mínimo.', 'O de 20 || Perderia menos da metade.', '*O líder || É o único que o elimina, com três curtos prestes a cair.', 'Todos igualmente || BF varia muito.'], w: 'O maior BF está contra quem cobre você enquanto há stacks curtos.' },
      { t: 'mc', c: 'Exploração do ICM', q: 'Você é o líder e o BB é o segundo em fichas, bom jogador que entende ICM. Com [9d 7d] no SB, todos foldaram. O ICM sugere:', o: ['Foldar mais, para proteger a liderança || Seu BF contra ele é menor que o dele.', '*Aumentar ou empurrar com frequência || Ele precisa de equity muito alta para continuar.', 'Limpar sempre || Dá a ele chance barata.', 'Só jogar premium || Desperdiça a pressão.'], w: 'O ajuste vale contra quem **sabe** foldar. Contra quem paga por instinto, reduza.' }] });

  PA.chapter({ id: 'icm-aplicacoes', m: 'm10', title: 'Aplicar o ICM: shove, call, abertura e pós-flop por stack', min: 20, lv: 3,
    goals: ['Traduzir ICM em ranges para curtos, médios e grandes.', 'Ajustar aberturas e pós-flop sob pressão.', 'Avaliar pay jumps.'],
    body: String.raw`
## Por tamanho de stack

| | Curto | Médio | Grande |
|---|---|---|---|
| BF contra os maiores | Moderado | **Máximo** | Baixo |
| Objetivo | Achar o melhor spot antes dos blinds; esperar se outro cai antes | Sobreviver aos grandes, atacar curtos e outros médios | Pressionar médios; não dobrar curtos à toa |
| Open | Poucos; all-in | Mais apertado com grandes atrás | Muito largo |
| Call de all-in | Pouco menor que cEV | **Muito** apertado | Quase cEV contra curtos |
| Erro típico | Foldar até 2 BB | Pagar grande com AQ | Dar call leve em médios |

## Shove

Você ganha quando o vilão tem BF alto. Alvos em ordem: médios que você cobre; médios que o cobrem por pouco; curtos por último (eles têm menos a perder). Lembre-se da mão que será paga: com ICM, prefira all-ins com **boa equity contra ranges apertados** (Axs, pares, KQs) em vez de lixo, a menos que os folds sejam quase certos.

## Call

Troque a pergunta “estou na frente?” por “tenho o bastante?”. Ranges de call encolhem do **meio**: AJ, KQ, 77–99 são as primeiras a virar fold. Pares altos e AK resistem.

@tool icm-jam

## Abrir com raise

Abrir sob ICM tem um custo extra: o all-in de quem está atrás. Um médio que abre 2 BB com A9s e folda ao shove do líder perde pouco em fichas e bastante em frequência. Os maiores ajustes:

- Médio com líder no BTN ou blinds: corte 30 a 50% da base do range.
- Líder com médios nos blinds: abra 60 a 100%.
- Open pequeno (2 BB) sempre: arrisca menos.

## Pós-flop sob ICM

1. Potes menores. SPR efetivo “parece” maior, porque a última ficha custa caro.
2. **Quem cobre** aposta mais vezes e pequeno; quem é coberto dá mais checks.
3. Bluff catchers perdem valor; valor fino também.
4. All-ins no flop do big stack ficam mais fortes contra médios.

## Pay jumps

::: math Quanto vale esperar?
Você tem 6 BB no 5º de 5; outro tem 1,5 BB. Prêmios: 5º = 10, 4º = 14, 3º = 20, 2º = 30, 1º = 45. Se o outro cai na próxima volta em 70% das vezes, foldar vale perto de $0{,}7\cdot4=2{,}8$ em prêmio imediato. Seu all-in com K9s talvez acrescente 1,5. **Fold.** Se o mais próximo de cair tivesse 15 BB, a espera valeria quase zero: all-in.
:::

A pergunta prática: *quantas mãos até alguém mais curto pagar o blind?*

::: err Aplicar “modo ICM” a todas as mãos da mesa final
Roubos do líder são cEV puro. Heads-up é cEV puro. Curto contra curto, quase. O ICM é um ajuste **por confronto**.
:::

::: solved Exercício resolvido: três stacks, a mesma mão
Mesa final, 6 restantes. BTN (líder) empurra; você tem [Ad Qc] no BB.

1. **Você tem 6 BB (último).** Preço de 38%, BF 1,4: precisa de 46%. AQ tem 60% contra range largo: call.
2. **Você tem 28 BB (segundo), há dois de 5 BB.** Preço de 45%, BF 2,4: $\frac{2{,}4}{2{,}4+1{,}22}=66\%$. Fold.
3. **Você é o líder com 60, ele tem 9.** BF 1,1: call sem pensar.
:::
`,
    links: ['bubble-factor|números por par', 'bolha|fase', 'itm-mesa-final|fase', 'satelites|extremo'],
    sum: ['Curto age, médio espera, grande pressiona.', 'Calls encolhem pelo meio do range.', 'Aberturas do médio com líder atrás são as que mais mudam.', 'Pay jump vale quando alguém está prestes a cair.'], refs: ['mit16-6', 'mit15-5', 'jam3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'ICM por stack', q: 'Quem deveria, em geral, **mais** apertar os calls de all-in na bolha?', o: ['O mais curto || Arrisca pouco valor.', '*O segundo em fichas contra o líder || Maior bubble factor.', 'O líder contra o curto || Quase cEV.', 'Todos igual || BF é por confronto.'], w: 'Muito a perder, pouco a ganhar, curtos prestes a cair.' },
      { t: 'ms', c: 'Calls sob ICM', q: 'BF de 2,2 contra um all-in de 35% das mãos, preço em fichas de 44% (exigência de cerca de 63%). Quais mãos ainda pagam?', o: ['*[Qs Qd] || Cerca de 71%.', '[Ac Jd] || Cerca de 59%.', '*[Tc Th] || Cerca de 65%.', '[Kh Qh] || Cerca de 53%.', '*[As Kh] || Cerca de 65%: por pouco.', '[7d 7c] || Cerca de 57%.'], w: 'O meio do range some primeiro.' },
      { t: 'mc', c: 'Pay jump', q: '5 restantes. Você tem 7 BB no CO. O BB tem 1 BB após pagar blind e ante. [Jh Td]. Melhor:', o: ['All-in: JTo é ok em cEV || O BB pagará e os outros também podem.', '*Fold: o BB está quase all-in e pode cair nesta mão || Espera de altíssimo valor.', 'Min-raise || Compromete sem necessidade.', 'Limp || Idem.'], w: 'Quando a eliminação alheia é iminente, o fold tem valor positivo grande.' },
      { t: 'tf', c: 'Pós-flop sob ICM', a: true, q: 'Sob forte pressão de ICM, o jogador coberto deve dar mais checks no flop do que em cEV com o mesmo range.', w: 'Apostar infla o pote e convida raises de quem tem menos a perder.', x: 'O ajuste não é exclusivo do pré-flop.' }] });

  PA.chapter({ id: 'satelites', m: 'm10', title: 'Satélites: ICM levado ao limite', min: 14, lv: 3,
    goals: ['Explicar por que fichas extras não valem nada após a classificação virtual.', 'Decidir folds extremos, inclusive com AA.', 'Usar a posição e os curtos para se classificar.'],
    body: String.raw`
::: def Satélite
Torneio que premia as $k$ primeiras colocações com o **mesmo** valor (uma vaga). Terminar em 1º ou em $k$-ésimo é idêntico.
:::

## A função de valor

Com 4 jogadores e 3 vagas de 10:

| Stacks | Valores |
|---|---|
| 25-25-25-25 | 7,50 cada |
| 30-30-30-10 | 8,60 / 8,60 / 8,60 / **4,21** |

O curto, com um terço das fichas, vale **metade** do valor. E entre dois de 30, um all-in tem $BF=6{,}1$: exige **86%** de equity. Só AA contra range largo chega perto.

@tool bubblefactor s=30

::: math KK, dez jogadores, nove vagas (aula 5)
Valor antes: 9.000. KK vence mão aleatória 82,4%: $0{,}824\cdot10.000=8.240<9.000$. Fold. AA vence 85,2%: 8.520. **Também fold.** Com todos iguais e uma eliminação faltando, nenhuma mão paga um all-in.
:::

## O equilíbrio paradoxal

Com 15 BB cada, 4 jogadores e 3 vagas, o equilíbrio calculado: SB e BTN empurram **100%** das mãos, CO 92%; o BB paga só com 99+ ou TT+ (2 a 3%). A agressão é quase gratuita porque pagar é quase proibido. A aula 6 (2016): “em satélites, UTG é a melhor posição”: quem age primeiro empurra e deixa o problema para os outros.

::: warn Mas só contra quem sabe foldar
Contra um recreativo que paga com A9, seu all-in com lixo é um desastre: você arrisca 7,5 para ganhar uma fração de ponto. Em satélites reais, avalie **quem** paga errado e evite-o.
:::

## Três fases

1. **Início e meio:** jogue para acumular, quase cEV. Ter o dobro da média perto do fim é o objetivo.
2. **Perto da bolha (1 a 3 eliminações):** calcule quantas fichas bastam. Se seu stack cobre os blinds até que os curtos caiam, **pare de jogar**.
3. **Curto na bolha:** olhe o relógio dos blinds. Quem paga o BB primeiro? Empurre antes de ficar sem fold equity, contra médios que não podem pagar.

::: math Quantas fichas bastam?
Conte os stacks mais curtos que você e quantas mãos até cada um ser forçado. Com 8 BB, três jogadores com menos de 3 BB e duas eliminações faltando, foldar tudo (até QQ) por uma volta classifica você em mais de 90% das vezes.
:::

::: err Continuar “porque tenho KK e muitas fichas”
Fichas acima do necessário não têm valor. Se você está 98% classificado, um all-in com 82% perde 16 pontos.
:::

::: solved Exercício resolvido: stack médio na bolha
6 jogadores, 5 vagas de 100. Stacks: 40, 30, **20 (você)**, 14, 10, 2. O de 14 vai all-in, você no BB com [Jd Jh].

Pelo ICM, foldar vale 98 (o de 2 deve cair). Pagar e perder deixa 6 fichas, que valem 80. Vencer elimina o rival e garante a vaga: 100.
$$e_{min}=\frac{98-80}{100-80}=90\%$$
JJ tem perto de 67% contra um range de 30%. **Fold**, sem hesitar.
:::
`,
    links: ['formatos|estrutura', 'bubble-factor|BF infinito', 'icm-limites|quando o adversário não coopera'],
    sum: ['Vagas iguais: após classificar-se, fichas extras valem zero.', 'BF passa de 5: até KK e AA podem ser fold.', 'Empurre contra quem sabe foldar; evite quem paga por instinto.', 'Conte curtos e blinds: às vezes foldar tudo é a melhor estratégia.'], refs: ['mit15-5', 'mit16-6'],
    quiz: [
      { t: 'num', c: 'Satélite', q: '8 jogadores, 7 vagas de 50, stacks iguais, blinds desprezíveis. Que equity exige pagar um all-in de outro stack igual?', a: 87.5, tol: .6, u: '%', w: 'Você já vale 7/8 da vaga; vencendo, garante a vaga.', f: '$$e_{min}=\\frac{7/8}{1}=87{,}5\\%$$' },
      { t: 'mc', c: 'Satélite', q: 'Você tem o dobro do segundo stack, faltam 2 eliminações, há quatro stacks com menos de 4 BB. Recebe [Ah Ad] no BTN; o segundo stack foi all-in antes de você. O melhor é:', o: ['Pagar: AA é favorito || Vencer não aumenta seu prêmio.', '*Foldar || Você já está praticamente classificado.', 'Pagar só se for suited || Não muda nada.', 'Pedir tempo e pagar || Mesma perda.'], w: 'Risco positivo, ganho zero.' },
      { t: 'mc', c: 'Satélite', q: 'Por que ser o primeiro a agir ajuda na bolha de satélite?', o: ['Porque se veem mais cartas || Não.', '*Porque o primeiro all-in transfere aos outros a decisão que exige equity altíssima || Agressão barata, defesa cara.', 'Porque o UTG recebe menos ação || Consequência, não motivo.', 'Não ajuda || Ajuda bastante.'], w: 'A assimetria entre empurrar e pagar é máxima.' },
      { t: 'tf', c: 'Satélite', a: false, q: 'Desde o início do satélite deve-se jogar muito apertado, porque o ICM é extremo.', w: 'Longe da bolha a curva é quase linear; acumular fichas é o que permite foldar no fim.', x: 'O ICM extremo só aparece perto das vagas.' }] });

  PA.chapter({ id: 'icm-limites', m: 'm10', title: 'Limites do ICM e modelos alternativos', min: 14, lv: 4,
    goals: ['Enumerar o que o ICM ignora.', 'Conhecer FGS, DCM e o modelo de ruína.', 'Fazer correções qualitativas sensatas.'],
    body: String.raw`
O ICM é um modelo **estático**: olha uma fotografia dos stacks. Tudo que envolve movimento fica de fora.

## O que ele ignora

| Fator | Direção do erro |
|---|---|
| **Posição e próximos blinds** | Subestima quem acaba de passar o BB; superestima quem está para pagá-lo |
| **Velocidade dos blinds** | Curtos perto do aumento valem menos |
| **Habilidade** | Bons jogadores valem mais que o modelo; podem recusar edges pequenos |
| **Vantagem futura do big stack** | Subestima o poder de pressionar nas próximas mãos |
| **Micro stacks** | O valor de uma ficha tende a ser superestimado: ela será engolida pelo próximo blind |
| **Outras mesas** | Exige os stacks de todos; em bolhas grandes usam-se aproximações |

## Alternativas

**Future Game Simulation (FGS).** Simula as próximas $n$ mãos (por exemplo, com estratégias de push/fold), e só então aplica o ICM. Captura blinds e posição. Usada por programas de análise de torneios.

**Ruína do jogador.** Diaconis e Ethier (2020) comparam o ICM ao passeio aleatório em que jogadores trocam fichas em apostas justas até restar um. Para o **1º lugar** os dois coincidem exatamente: probabilidade proporcional às fichas. Para as demais posições há diferenças, sobretudo com stacks muito desiguais.

**Dependent Chip Model (DCM)** e outros propõem dinâmicas mais realistas. **Validações empíricas** recentes comparam previsões do ICM com resultados reais de torneios: veja as referências.

**Modelos com habilidade:** multiplicam as fichas do melhor jogador por um fator (por exemplo, 1,1) antes de aplicar o ICM. Grosseiro, mas indica a direção.

## Correções qualitativas

1. **Você é bem melhor que a mesa** e há tempo: exija 1 a 3 pontos extras de equity em confrontos marginais.
2. **A estrutura é hiper:** não há tempo; jogue o ICM puro.
3. **Você é big stack** com médios a oprimir: ganhar fichas vale mais do que o modelo diz, e perder a liderança custa mais.
4. **O BB é na próxima mão:** o fold vale menos do que o modelo diz; empurre um pouco mais.

::: err Recusar +5 pontos “porque sou melhor”
A vantagem futura de um profissional numa mesa final rasa é pequena: poucas decisões restantes. Dispensar um ganho de 5% do stack esperando algo melhor raramente se paga. A aula 6 lembra: ser conservador demais “é inaceitável para profissionais”.
:::

## Negociar um acordo (*deal*)

| Método | Como divide | Favorece |
|---|---|---|
| ICM | Pelo modelo | Curtos |
| Chip chop | Garantia + proporcional às fichas | Líder |
| Igual | Partes iguais | Curtos |

Com 50-30-20 e prêmios 5.000/3.000/2.000: ICM dá 3.839 / 3.275 / 2.886; chip chop, 4.000 / 3.200 / 2.800. Deixe um valor em disputa para o campeão e considere habilidade e cansaço. Verifique se as regras permitem acordo.

::: solved Exercício resolvido: modelo contra realidade
Você tem 3 BB e é UTG; o BB é na próxima mão. O ICM dá ao seu stack 6% dos prêmios. Na próxima mão, 2 BB vão embora. O valor “real” é menor: talvez 4,5%. A decisão de empurrar K7o, com valor de 5,2% pelo ICM, parecia pior que foldar (6%), mas é melhor que 4,5%. **FGS e bom senso concordam; o ICM puro erra.**
:::
`,
    links: ['icm-modelo|as hipóteses', 'micro|onde o erro é maior', 'gto-limites|outros limites teóricos'],
    sum: ['O ICM ignora posição, blinds futuros, habilidade e dinâmica.', 'FGS simula mãos futuras antes de aplicar o ICM.', 'Para o 1º lugar, ICM e ruína do jogador coincidem.', 'Corrija na direção certa, sem exagerar a própria vantagem.'], refs: ['ruinicm', 'icmval', 'dcm', 'gilbert', 'jam3', 'mit16-6'],
    quiz: [
      { t: 'mc', c: 'Limites do ICM', q: 'O ICM **superestima** o valor de qual stack?', o: ['Do líder com médios à esquerda || Tende a ser subestimado.', '*Do curto que pagará o big blind na próxima mão || O modelo não vê o blind.', 'De quem acabou de passar pelos blinds || Tende a ser subestimado.', 'De ninguém || Todos os modelos têm vieses.'], w: 'Um modelo estático não conhece o relógio.' },
      { t: 'mc', c: 'FGS', q: 'A Future Game Simulation melhora o ICM principalmente ao:', o: ['Usar prêmios diferentes || Os prêmios são os mesmos.', '*Simular as próximas mãos e blinds antes de avaliar os stacks || Incorpora posição e custo futuro.', 'Ler tendências dos adversários || Não por padrão.', 'Eliminar a necessidade de ranges || Precisa deles.'], w: 'Acrescenta dinâmica à fotografia.' },
      { t: 'mc', c: 'Acordos', q: 'Você é o líder com 60% das fichas entre três. Que proposta de divisão lhe é mais favorável?', o: ['Divisão igual || A pior para você.', 'ICM || Reconhece menos as fichas extras.', '*Chip chop || Paga fichas de forma linear.', 'Todas iguais || Diferem bastante.'], w: 'O chip chop ignora a concavidade, o que favorece quem tem mais.' },
      { t: 'tf', c: 'Habilidade e ICM', a: false, q: 'Um jogador claramente superior deve recusar qualquer all-in com vantagem inferior a 10 pontos na mesa final.', w: 'A vantagem futura em mesas rasas é pequena; recusar 5 a 10 pontos custa mais do que se recupera.', x: 'Um ajuste de 1 a 3 pontos já é grande.' }] });

  PA.exam('m10', [
    { t: 'num', c: 'Cálculo de ICM', q: 'Stacks 60-40 com 3º prêmio já pago; restam 1º = 100 e 2º = 60. Valor do stack de 40?', a: 76, tol: .5, u: '', w: 'Heads-up: linear.', f: '$$60+0{,}4\\cdot(100-60)=76$$' },
    { t: 'mc', c: 'Integração de ICM', q: 'Bolha (4 restantes, 3 pagos). Líder no SB empurra. Você, segundo, no BB com [Ks Kd]. BF 2,7, preço em fichas de 45% (1,22 : 1). O líder empurra 90%. Decisão:', o: ['Fold: exige 69% || KK tem mais que isso.', '*Call: exige cerca de 69% e KK tem 82% || Sobra margem.', 'Depende da habilidade || Diferença grande demais.', 'Fold: nunca arrisque a segunda posição || Regra absoluta errada.'], w: 'ICM exige mais, não o impossível.', f: '$$\\frac{2{,}7}{2{,}7+1{,}22}=68{,}9\\%$$' },
    { t: 'num', c: 'Equity em $EV', q: 'Fold vale 18; vencer 27; perder 4. Equity mínima?', a: 60.87, tol: .8, u: '%', w: 'Três estados.', f: '$$\\frac{18-4}{27-4}=60{,}9\\%$$' },
    { t: 'mc', c: 'ICM pressure', q: 'Quem mais se beneficia, em $EV, quando dois stacks médios colidem num all-in na mesa final?', o: ['O vencedor do confronto || Ganha, mas menos do que o perdedor perde.', 'O chip leader apenas || Ele também, mas não só.', '*Os jogadores que não participaram, em conjunto, ganham sem risco || Efeito da concavidade.', 'Ninguém || A soma é constante: alguém ganha.'], w: 'Por isso “fique fora do caminho dos outros” é bom conselho perto de saltos.' },
    { t: 'tf', c: 'ICM e início', a: true, q: 'No primeiro nível de um MTT de 1.000 jogadores, decisões de all-in podem ser tomadas em cEV com erro pequeno.', w: 'O bubble factor é próximo de 1.', x: 'Ser cauteloso no início “por ICM” abre mão de fichas baratas.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
