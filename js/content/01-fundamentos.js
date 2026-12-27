(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm1', n: 1, lv: 1, title: 'Fundamentos do Poker', short: 'Regras, mãos, ordem de ação, all-in e potes laterais.', intro: 'Tudo o que é preciso para sentar à mesa sem errar uma regra e começar a pensar como jogador: o que está em disputa, quem age, quando a mão termina e como o pote é dividido.', tools: ['mesa', 'sidepot', 'prob'] });

  PA.chapter({ id: 'historia', m: 'm1', title: 'O jogo, sua história e suas modalidades', min: 14, lv: 1,
    goals: ['Explicar por que o poker é um jogo de habilidade com variância alta no curto prazo.', 'Distinguir Texas Hold’em de Omaha, Stud e jogos de draw.', 'Entender por que os blinds existem e o que significa “no-limit”.'],
    body: String.raw`
Poker é uma família de jogos de apostas com **informação incompleta**: cada jogador conhece as próprias cartas e precisa inferir as dos outros pelo que eles fazem. Isso o separa do xadrez, em que tudo está à vista, e da roleta, em que nenhuma decisão altera a expectativa.

## De onde veio

Jogos europeus de blefe e apostas, como o *primero* e o *poque*, chegaram à América do Norte com colonizadores. No século XIX, no vale do Mississippi, consolidaram-se o baralho de 52 cartas e a troca de cartas. O Texas Hold’em surgiu no Texas no começo do século XX, chegou a Las Vegas nos anos 1960 e tornou-se o jogo do evento principal da World Series of Poker (WSOP).

Em 2003, Chris Moneymaker, contador e amador, venceu esse evento depois de se classificar por um satélite online barato. O chamado *Moneymaker effect* multiplicou o número de jogadores e abriu a era dos torneios online, com fields de milhares de pessoas. A partir dos anos 2010, **solvers** passaram a calcular estratégias próximas do equilíbrio, e o nível técnico médio subiu muito. Em 2015, pesquisadores da Universidade de Alberta anunciaram que o limit hold’em heads-up estava essencialmente resolvido.

## Habilidade ou sorte?

As duas coisas, em escalas de tempo diferentes. Numa única mão, a melhor decisão perde com frequência. Em milhares, as diferenças de decisão se acumulam.

::: math Uma evidência com dados
Levitt e Miles (2011) analisaram a WSOP de 2010. Jogadores previamente classificados como altamente habilidosos obtiveram retorno médio **acima de 30%**; todos os demais, cerca de **−15%**. Num jogo de pura sorte, os dois grupos teriam o mesmo retorno esperado.
:::

A aula inaugural do curso de Will Ma no MIT resume a ideia assim: boas decisões ainda dão resultado ruim quase metade das vezes. Por isso, neste curso, avaliamos **decisões**, nunca resultados isolados.

## As principais modalidades

| Modalidade | Cartas privadas | Comunitárias | Como formar a mão | Aposta típica |
|---|---|---|---|---|
| Texas Hold’em | 2 | 5 | Qualquer combinação de 5 entre as 7 | No-limit |
| Omaha (PLO) | 4 | 5 | **Exatamente** 2 da mão e 3 do board | Pot-limit |
| Omaha Hi-Lo | 4 | 5 | Pote dividido entre melhor mão alta e baixa | Limit ou pot-limit |
| Seven-Card Stud | 7 (3 fechadas, 4 abertas) | 0 | Melhores 5 das 7 | Limit |
| Razz | 7 | 0 | A **menor** mão vence | Limit |
| Five-Card Draw | 5, com troca | 0 | As 5 da mão | Variável |

::: err Transportar hábitos do Hold’em para o Omaha
Em Omaha, cada jogador tem 6 pares diferentes de cartas privadas ($\binom42=6$), contra 1 no Hold’em. A mão vencedora média é muito mais forte, e dois pares ou um flush baixo perdem potes enormes. Outro erro clássico: com quatro cartas de espadas no board e só o A♠ na mão, **não** há flush em Omaha, porque é obrigatório usar duas cartas da mão.
:::

## O que significa “no-limit”

- **Limit:** apostas e raises têm valor fixo.
- **Pot-limit:** o máximo é o tamanho do pote (incluindo o valor do call).
- **No-limit:** a qualquer momento é possível apostar todas as fichas que estão à sua frente.

A liberdade de tamanho muda a natureza do jogo. Em limit, a pergunta central é *se* você aposta; em no-limit, *quanto*. A ameaça de perder tudo em uma única decisão é o que torna a pressão, o blefe e a profundidade dos stacks tão importantes.

## Por que existem blinds

Imagine Hold’em sem apostas obrigatórias. Quem esperasse por [Ah As] nunca perderia nada por esperar, e só seria pago por outro par de ases. O jogo pararia.

::: int Todo pote começa como uma disputa pelos blinds
Os blinds (e antes) são o dinheiro inicial em disputa. Toda agressão pré-flop nasce da tentativa de ganhá-los. Quanto maiores em relação aos stacks, mais vale lutar por eles e mais larga deve ser a seleção de mãos.
:::

Consequência prática: em torneios os blinds sobem, e esperar deixa de ser gratuito. Essa é a origem de quase toda a estratégia de MTT.

::: solved Exercício resolvido: o custo de esperar
**Situação.** Mesa de 9, blinds 500/1.000 e big blind ante de 1.000. Você tem 20.000 fichas e decide jogar apenas [Ah As] ou [Kh Ks].

**Conta.** A chance de receber AA ou KK em uma mão é $\frac{12}{1326}=0{,}905\%$, ou 1 em 110,5 mãos. Cada volta de 9 mãos custa $500+1.000+1.000=2.500$. Suas fichas pagam $20.000/2.500=8$ voltas, isto é, 72 mãos.

**Conclusão.** A probabilidade de não receber nenhuma das duas em 72 mãos é $(1-0{,}00905)^{72}\approx 52\%$. Em mais da metade das vezes você seria eliminado sem jogar.
:::
`,
    links: ['cash-torneio|como a estrutura muda a estratégia', 'variancia|por que o curto prazo engana', 'blinds-m|a medida do custo de esperar'],
    sum: ['Poker combina informação incompleta, probabilidade e apostas; a habilidade aparece no longo prazo.', 'No Hold’em usam-se quaisquer 5 das 7 cartas; em Omaha, exatamente 2 da mão.', 'No-limit permite apostar todo o stack a qualquer momento.', 'Os blinds são a razão econômica de cada mão.'], refs: ['levitt', 'cepheus', 'ninja', 'mit16-1'],
    quiz: [
      { t: 'mc', c: 'Modalidades', q: 'Em Omaha, o board é [As Ks 8s 4s 2d] e você tem [Qs Jh Jd Tc]. O que você tem?', o: ['Flush de espadas até o ás || Seriam necessárias duas espadas na mão; você só tem a Q♠.', '*Um par de valetes, sem flush || Usando duas da mão e três do board, o melhor é J-J com A-K-8.', 'Sequência A-K-Q-J-10 || Exigiria usar três cartas da mão (Q, J, 10) e só duas do board.', 'Royal flush || Faltam J♠ e 10♠, e a regra das duas cartas não permitiria essa combinação.'], w: 'Em Omaha é obrigatório usar **exatamente duas** cartas da mão e **exatamente três** do board. Com uma única espada na mão não existe flush.' },
      { t: 'mc', c: 'Papel dos blinds', q: 'Os blinds dobram e os stacks continuam iguais. Qual é a consequência estratégica correta?', o: ['Jogar mais apertado, porque errar custa mais || O risco relativo ao stack aumenta, mas a recompensa por ganhar os blinds e o custo de esperar aumentam junto.', '*Lutar mais pelos blinds, porque eles valem mais em relação ao stack || O prêmio inicial cresce em relação ao que você tem, e foldar custa mais.', 'Nada muda, porque as cartas são as mesmas || A força das cartas não muda, mas o valor de ganhar o pote e a profundidade dos stacks sim.', 'Limpar mais para ver flops baratos || Com stacks mais rasos há menos implied odds, e o limp abre mão de ganhar os blinds na hora.'], w: 'Toda mão começa como disputa pelos blinds e antes. Se eles valem uma fração maior do stack, a frequência de disputa deve subir.' },
      { t: 'num', c: 'Custo de esperar', q: 'Você só joga AA, KK e QQ. Qual a probabilidade de receber uma dessas mãos em uma única distribuição?', a: 1.357, tol: .06, u: '%', w: 'São 3 pares com 6 combos cada: 18 combos entre 1.326.', f: '$$\\frac{3\\cdot\\binom42}{\\binom{52}{2}}=\\frac{18}{1326}=1{,}36\\%$$' },
      { t: 'tf', c: 'Habilidade e variância', a: false, q: 'Um jogador que tomou decisões melhores que os adversários em uma sessão de 200 mãos necessariamente termina a sessão no lucro.', w: 'Em 200 mãos a variância domina. A vantagem por decisão é pequena em relação às oscilações, e só o volume grande faz a média se impor.', x: 'Marcar “verdadeiro” confunde qualidade de decisão com resultado, o erro mais caro do poker.' }] });

  PA.chapter({ id: 'ranking', m: 'm1', title: 'Hierarquia das mãos e desempates', min: 18, lv: 1,
    goals: ['Ordenar as dez categorias de mãos e justificar a ordem pela raridade.', 'Resolver desempates com kickers, flushes e boards divididos.', 'Ler um board e identificar a melhor mão possível (nuts).'],
    body: String.raw`
No showdown, vence a melhor combinação de **cinco** cartas. A ordem das categorias não é arbitrária: quanto mais rara a mão no baralho, mais alta ela vale.

## As dez categorias

| Ordem | Mão | Exemplo | Combinações | Probabilidade em 5 cartas |
|---|---|---|---|---|
| 1 | Royal flush | [As Ks Qs Js Ts] | 4 | 0,000154% |
| 2 | Straight flush | [9h 8h 7h 6h 5h] | 36 | 0,00139% |
| 3 | Quadra | [Kh Ks Kd Kc 3h] | 624 | 0,0240% |
| 4 | Full house | [Qs Qh Qd 7c 7h] | 3.744 | 0,144% |
| 5 | Flush | [Ad Td 8d 6d 3d] | 5.108 | 0,197% |
| 6 | Sequência | [Jc Td 9h 8s 7c] | 10.200 | 0,392% |
| 7 | Trinca | [9s 9d 9c 4h 2s] | 54.912 | 2,113% |
| 8 | Dois pares | [As Ah Kd Kc 7h] | 123.552 | 4,754% |
| 9 | Um par | [Js Jd 8c 5h 2d] | 1.098.240 | 42,257% |
| 10 | Carta alta | [Ac Kd 9s 6h 2c] | 1.302.540 | 50,118% |

::: math De onde vêm os números
Há $\binom{52}{5}=2.598.960$ mãos de cinco cartas. Exemplo, full house: escolha o valor da trinca (13), 3 de seus 4 naipes ($\binom43=4$), o valor do par (12) e 2 de seus 4 naipes ($\binom42=6$):
$$13\cdot4\cdot12\cdot6=3.744$$
Flush: escolha o naipe e 5 de 13 cartas, menos as 40 sequências do mesmo naipe: $4\cdot\binom{13}{5}-40=5.108$.
:::

Em Hold’em você escolhe 5 entre 7, e as frequências mudam: um par ou melhor aparece em **82,6%** das mãos levadas até o river. Por isso “ter um par” não impressiona: contra um adversário que joga até o fim, é a mão mediana.

@tool prob

## A regra única de desempate

Compare primeiro a categoria; se empatar, compare as cartas **da parte principal** da mão, da maior para a menor; se ainda empatar, compare os **kickers**. Sempre com exatamente cinco cartas.

| Situação | Quem vence | Por quê |
|---|---|---|
| [Ah Kd] contra [Ad Qd] em [As 7c 5h 3d 2s] | AK | Par de ases nos dois; kicker K supera Q |
| [Ah 3d] contra [Ad 2d] em [As Kc Qh Js 9s] | Empate | As cinco são A-A-K-Q-J para ambos; o kicker 3 ou 2 não entra |
| [Kh 2h] contra [Qh Jh] em [Ah 9h 5h 3c 3d] | K♥2♥ | Flush: A-K-9-5-2 supera A-Q-J-9-5 na segunda carta |
| [7s 7d] contra [Ks Kd] em [7h 7c Kh 2d 2s] | 77 | Quadra supera full house |
| [As 4d] contra [6c 6d] em [2h 3d 5c Kd Ks] | A♠4♦ | A sequência A-2-3-4-5 supera dois pares |

::: err Três confusões frequentes
- **Somar cartas em um flush.** Não se soma nada; compara-se carta a carta a partir da mais alta.
- **Achar que o naipe desempata.** No Hold’em, naipes têm o mesmo valor. Flushes idênticos dividem o pote.
- **Contar sequência “dando a volta”.** Q-K-A-2-3 não é sequência. O ás vale como carta mais alta (10-J-Q-K-A) ou mais baixa (A-2-3-4-5), nunca no meio.
:::

## Quando o board joga

Se a melhor mão de cinco cartas está inteira na mesa, todos os jogadores restantes empatam. Em [As Ks Qs Js Ts], ninguém pode melhorar um royal flush: *split pot*. Situação mais sutil: em [Ah Ad Kc Ks Qh], qualquer jogador sem A, K ou Q joga A-A-K-K-Q; [Jc Jd] e [7c 2d] empatam.

::: tip Chop invisível
Com [Ah 5c] contra [Ad 9s] em [Kd Qc Jh 4s 2d], os dois têm ás alto com K-Q-J; a quinta carta é o 9 de um contra o 5 do outro: o A9 vence. Mas se o river fosse um **10**, os dois teriam A-K-Q-J-10 e dividiriam. Reconhecer quando o seu kicker “morre” evita apostas de valor que só recebem call de empates ou de mãos melhores.
:::

## Ler os nuts

*Nuts* é a melhor mão possível para aquele board. Procure na ordem: straight flush → quadra e full (só com board pareado) → flush (três do mesmo naipe) → sequência (três cartas dentro de uma janela de cinco) → trinca.

| Board | Nuts |
|---|---|
| [Kh 9d 4s 2c 7h] | [Ks Kd] (trinca de reis): não há flush nem sequência possível |
| [Kh 9d 8s 2c 7h] | [Js Tc]: sequência até o J (a de [6s 5s] é menor) |
| [Kh 9h 4s 2h 7c] | A♥ com qualquer outra carta de copas: flush até o ás |
| [Kh Kd 4s 2h 7h] | [Ks Kc]: quadra |

::: solved Exercício resolvido: quem ganha?
Board [Td 9d 8c 8s 2d]. A tem [Ad 3d], B tem [Qh Jh], C tem [Th Ts].

- A: flush, A-10-9-3-2 de ouros.
- B: sequência Q-J-10-9-8.
- C: full house, 10-10-10-8-8.

C vence. Observe a armadilha: A tem o **melhor flush**, mas o board pareado permite full houses. Em board pareado, o nut flush deixa de ser os nuts.
:::
`,
    links: ['comb|como contar cada categoria', 'reverse|quando completar a mão ainda perde', 'texturas|boards pareados e monotone'],
    sum: ['A ordem das mãos segue a raridade em 2.598.960 combinações.', 'Só cinco cartas contam; depois delas não há mais desempate.', 'Naipes não têm hierarquia.', 'Em board pareado, flush e sequência já não são os nuts.'], refs: ['ninja', 'chapa|Na tabela “5 de 52”, o valor correto para um par é 42,257%.'],
    quiz: [
      { t: 'mc', c: 'Desempate por kicker', q: 'Board [Ac Kd Qs 7h 7d]. Você tem [As 9s] e o vilão [Ah Jc]. Quem vence?', o: ['O vilão, pelo kicker J || O J não entra: as cinco cartas já são A-A-7-7-K.', 'Você, pelo kicker 9 || O 9 também não entra.', '*Empate || Ambos jogam ases e setes com kicker K.', 'O vilão, porque J completa sequência || A-K-Q-J precisaria de um 10.'], w: 'Dois pares (ases e setes) usam quatro cartas; a quinta é a mais alta restante, o K do board, igual para os dois.' },
      { t: 'mc', c: 'Nuts', q: 'Qual é a melhor mão possível no board [Js Th 6h 5h 5c]?', o: ['Flush até o ás || Perde para full house e quadra, possíveis porque o board está pareado.', 'Sequência até o K || Com J-10 no board seriam precisas três cartas da mão (K-Q-9).', 'Full house JJJ55 || É a segunda melhor categoria aqui; perde para a quadra.', '*Quadra de 5 || Dois 5 na mão formam quadra. Straight flush exigiria, por exemplo, 9h-8h-7h com 6h-5h: três cartas da mão.'], w: 'Board pareado: procure quadra antes de flush. Verifique também straight flush: com 6h e 5h no board seriam precisas mais três cartas de copas em sequência; Th não fecha a janela com só duas cartas da mão.' },
      { t: 'mc', c: 'Comparação de flushes', q: 'Board [Qs 9s 4s 2h Kd]. A: [As 3s]. B: [Ks Js]. Quem vence?', o: ['B, porque tem duas cartas altas || No flush comparam-se as cartas em ordem; a primeira já decide.', '*A || A-Q-9-4-3 supera K-Q-J-9-4 na primeira carta.', 'Empate, os dois têm flush || Flushes diferentes não empatam.', 'B, porque também tem par de reis || Par não se soma ao flush.'], w: 'Flush se compara da carta mais alta para baixo. O ás de A decide de imediato.' },
      { t: 'num', c: 'Raridade das mãos', q: 'Quantas mãos de cinco cartas contêm exatamente uma **quadra**?', a: 624, tol: 0, u: 'mãos', w: 'Escolha o valor da quadra (13) e a quinta carta entre as 48 restantes.', f: '$$13\\cdot48=624$$' },
      { t: 'tf', c: 'Frequência em 7 cartas', a: true, q: 'Entre duas mãos aleatórias levadas até o river em Hold’em, é mais comum terminar com exatamente um par (43,8%) do que com carta alta (17,4%).', w: 'Com sete cartas há mais oportunidades de parear. Carta alta, que domina nas mãos de cinco cartas (50,1%), cai para 17,4%.', x: 'A opção “falso” aplica as frequências de cinco cartas a uma situação de sete.' }] });

  PA.chapter({ id: 'fluxo', m: 'm1', title: 'Uma mão completa: botão, blinds, ordem de ação e streets', min: 20, lv: 1,
    goals: ['Conduzir uma mão do início ao showdown sem erros de procedimento.', 'Saber quem age primeiro em cada street, inclusive em heads-up.', 'Explicar por que a ordem pós-flop favorece o botão.'],
    body: String.raw`
## O botão organiza tudo

O **botão** (dealer button, BTN) marca a posição nominal de quem distribui. Gira uma posição no sentido horário a cada mão. À esquerda dele ficam o **small blind** (SB) e o **big blind** (BB), que pagam antes de ver as cartas. Em torneios há também o **ante**; hoje, quase sempre um *big blind ante* pago só pelo BB em nome da mesa.

::: def Blinds e ante
SB: em geral metade do BB. BB: unidade de referência de todo o jogo. Ante: contribuição morta, que **não conta** como parte da sua aposta. Se você está no BB e paga 1.000 de blind e 1.000 de ante, um call de um raise para 2.200 custa 1.200, não 200.
:::

## As quatro rodadas

| Rodada | Cartas na mesa | Quem age primeiro | Quem age por último |
|---|---|---|---|
| Pré-flop | 0 | Jogador à esquerda do BB (UTG) | BB |
| Flop | 3 | Primeiro ativo à esquerda do botão | BTN, ou o ativo mais próximo dele |
| Turn | 4 | Idem | Idem |
| River | 5 | Idem | Idem |

Uma rodada termina quando todos os ativos agiram **e** igualaram a maior aposta (ou estão all-in). Se resta um só jogador, ele leva o pote sem mostrar as cartas.

::: warn A exceção do heads-up
Com dois jogadores, o **botão é o small blind**. Ele age primeiro pré-flop e por último depois do flop. Sem essa regra, um dos dois teria a pior posição em todas as streets.
:::

## A opção do big blind

Se todos só pagaram o BB, ele ainda não teve chance de aumentar: pode dar check e ver o flop, ou aumentar. Isso se chama *option*. Se alguém aumentou, o BB decide entre fold, call e raise como qualquer outro.

## Uma mão, passo a passo

Mesa com 6 jogadores, blinds 100/200, big blind ante de 200. Pote inicial: 500.

1. **Pré-flop.** UTG folda. HJ aumenta para 450. CO folda. BTN, com [Ts 9s], paga 450. SB folda. BB paga mais 250. Pote: $450\cdot3+100+200=1.650$.
2. **Flop** [Js 8d 3s] (três jogadores). BB dá check. HJ aposta 800. BTN tem sequência aberta e flush draw: paga. BB folda. Pote: $1.650+1.600=3.250$.
3. **Turn** [2h]. HJ aposta 1.800. BTN paga. Pote: 6.850.
4. **River** [Qc]. HJ dá check. BTN completou Q-J-10-9-8 e aposta 4.000. HJ paga com [Jh Jd].
5. **Showdown.** BTN mostra sequência e vence trinca de valetes. Pote: 14.850.

::: int O que a ordem de ação rendeu ao BTN
No river, o HJ precisou decidir **antes** de saber a intenção do BTN. Ao dar check, revelou que não queria um pote enorme. O BTN decidiu com essa informação. Inverta as posições e o BTN teria de apostar às cegas ou arriscar um check de volta. Esse é o conteúdo do módulo sobre [[valor-posicao|valor da posição]].
:::

## Procedimentos que evitam prejuízo ao vivo

- **Aja na sua vez.** Agir fora de turno dá informação de graça e pode ser vinculante.
- **Anuncie a ação.** Uma palavra vale mais que o gesto. Sem anúncio, jogar uma única ficha grande diante de uma aposta conta como **call** (regra da ficha única).
- **String bet:** colocar fichas em dois movimentos sem anunciar é tratado como call. Diga “raise” e o valor.
- **Mostre as cartas viradas para cima no showdown.** Cartas descartadas (*muck*) viradas para baixo podem ser consideradas mortas mesmo sendo as vencedoras.
- **Proteja sua mão** com uma ficha ou protetor.

::: warn Regras variam
Tamanhos de aposta, ante, atrasos e penalidades mudam conforme a casa. Muitos torneios ao vivo adotam as regras da Tournament Directors Association (TDA). Leia o regulamento antes de jogar.
:::

Pratique o fluxo jogando algumas mãos contra um adversário programado:

@tool mesa

::: solved Exercício resolvido: reconstrua o pote
Blinds 200/400, big blind ante de 400. UTG aumenta para 900, BTN dá 3-bet para 2.700, blinds foldam, UTG paga. Qual o pote no flop?

$$2\cdot2.700+200+400+400=6.400$$

Os 200 do SB, os 400 do BB e os 400 de ante são **dinheiro morto**: ninguém que continua na mão os colocou. São 1.000 em 6.400, ou 15,6% do pote. Dinheiro morto melhora o preço de todos.
:::
`,
    links: ['valor-posicao|a vantagem de agir por último, quantificada', 'acoes|o que cada ação significa e seus tamanhos mínimos', 'allin-potes|o que acontece quando alguém fica sem fichas'],
    sum: ['Pré-flop quem age primeiro é o UTG; depois do flop, o primeiro ativo à esquerda do botão.', 'Em heads-up o botão é o small blind.', 'O ante é dinheiro morto e não reduz o custo do seu call.', 'O botão decide por último em três das quatro rodadas.'], refs: ['ninja', 'mit15-3'],
    quiz: [
      { t: 'mc', c: 'Ordem de ação', q: 'Mesa de 6. UTG abre, CO paga, SB paga, os demais foldam. Quem age primeiro no flop?', o: ['UTG, porque foi o agressor || A agressão pré-flop não altera a ordem de ação.', '*SB || É o primeiro jogador ativo à esquerda do botão.', 'CO, por estar mais perto do botão || Quem está mais perto do botão age mais tarde.', 'BB || O BB foldou.'], w: 'Depois do flop, a ação começa sempre no primeiro jogador ainda ativo à esquerda do botão.' },
      { t: 'mc', c: 'Heads-up', q: 'Em heads-up, quem paga o small blind e quem age primeiro no flop?', o: ['*O botão paga o SB; o BB age primeiro no flop || Assim o botão mantém a posição depois do flop.', 'O botão paga o BB; o SB age primeiro no flop || A regra é a inversa quanto aos blinds.', 'O botão paga o SB e age primeiro no flop || Ele age primeiro só pré-flop.', 'Quem não é botão paga o SB e age primeiro no flop || Daria a pior posição ao mesmo jogador em todas as streets.'], w: 'Em heads-up, botão = small blind: age primeiro pré-flop e por último nas demais.' },
      { t: 'num', c: 'Tamanho do pote', q: 'Blinds 300/600, big blind ante de 600. CO aumenta para 1.300, BTN paga, SB folda, BB paga. Qual é o pote no flop?', a: 4800, tol: 0, u: 'fichas', w: 'Três jogadores com 1.300, mais o SB abandonado e o ante.', f: '$$3\\cdot1300+300+600=4800$$' },
      { t: 'num', c: 'Custo do call no BB', q: 'Na mesma estrutura (BB 600, ante 600), quanto o BB precisou acrescentar para pagar o raise para 1.300?', a: 700, tol: 0, u: 'fichas', w: 'O blind de 600 conta; o ante não.', f: '$$1300-600=700$$' },
      { t: 'tf', c: 'Procedimento', a: false, q: 'Ao vivo, há uma aposta de 400. Você joga em silêncio uma única ficha de 5.000 no pano. Isso é um raise para 5.000.', w: 'Pela regra da ficha única, uma ficha de valor maior sem anúncio é considerada **call**. Para aumentar, é preciso anunciar.', x: '“Verdadeiro” é o erro que faz jogadores ao vivo perderem valor com mãos fortes.' }] });

  PA.chapter({ id: 'acoes', m: 'm1', title: 'Ações, tipos de aposta e tamanhos mínimos', min: 16, lv: 1,
    goals: ['Usar corretamente check, bet, call, raise, re-raise e fold.', 'Calcular o raise mínimo em qualquer sequência.', 'Dizer qual é o propósito de cada aposta antes de fazê-la.'],
    body: String.raw`
## O vocabulário das ações

| Ação | Quando é possível | O que faz |
|---|---|---|
| **Check** | Não há aposta à sua frente | Passa a vez sem colocar fichas |
| **Bet** | Não há aposta na rodada | Coloca a primeira aposta |
| **Call** | Há aposta | Iguala |
| **Raise** | Há aposta | Aumenta |
| **Re-raise** | Já houve raise | Aumenta de novo |
| **Fold** | Sempre (nunca quando check é grátis) | Desiste do pote |

A numeração das apostas pré-flop confunde iniciantes: o big blind é a “primeira aposta” (1-bet), o open raise é a segunda, a **3-bet** é o re-raise sobre o open, a **4-bet** o re-raise sobre a 3-bet, e assim por diante.

## Tamanho mínimo de aposta e de raise

- **Aposta mínima** depois do flop: 1 big blind.
- **Raise mínimo:** o aumento deve ser pelo menos igual ao **último incremento** da rodada.

::: math Regra do incremento
Se a aposta atual é $A$ e o último incremento foi $\Delta$, o raise mínimo é para $A+\Delta$. Exemplo com blinds 100/200: open para 500 tem incremento de $500-200=300$; a 3-bet mínima é para $500+300=800$. Se a 3-bet for para 1.500, o incremento é 1.000 e a 4-bet mínima é para 2.500.
:::

::: warn All-in incompleto
Um all-in menor que o raise mínimo é permitido (são suas últimas fichas), mas em geral **não reabre a ação** para quem já agiu. Exemplo: você aposta 1.000, um jogador paga e um terceiro vai all-in de 1.400. O incremento de 400 é menor que 1.000: você pode pagar ou foldar, mas não aumentar de novo. As regras exatas dependem da casa.
:::

Existem ainda nomes úteis: *min-raise* (o menor permitido), *overbet* (maior que o pote), *shove/jam/push* (all-in), *cold call* (pagar um raise sem ter fichas investidas), *flat* (só pagar em vez de aumentar).

## Toda aposta precisa de um motivo

A aula 2 de Will Ma no MIT organiza o range em três partes, e essa imagem orienta quase tudo que virá:

1. **Mãos fortes apostam por valor:** querem ser pagas por mãos piores.
2. **Mãos fracas às vezes apostam como blefe:** querem que mãos melhores desistam.
3. **Mãos médias dão check:** se apostarem, as piores foldam e as melhores pagam.

::: tip O teste de uma frase
Antes de apostar, complete: “Aposto porque mãos como ___ pagam e são piores” ou “porque mãos como ___ foldam e são melhores”. Se nenhuma das duas frases fizer sentido, dê check.
:::

::: ex Mesma situação, três mãos
Você abriu pré-flop, dois blinds pagaram. Flop [9c 2d 8s], os dois deram check. Pote de 375.

- [Qh Qd]: aposte. 55, T9 e A8 pagam e são piores. Valor claro.
- [Kd Qc]: aposte com frequência. AJ e A7 foldam e são melhores; se receber call, ainda há seis cartas que fazem par alto. Blefe com equity.
- [7h 7d]: prefira check. Quase tudo que paga está na frente, e quase tudo que folda estava atrás.
:::

## Informação e compromisso

Toda ação também **conta uma história**. Um raise de UTG diz “tenho um range forte”; um check-raise diz “meu check era planejado”. Suas próximas ações precisam ser coerentes com essa história, porque adversários atentos comparam o que você diz agora com o que poderia ter tido antes.

::: err Apostar para “ver onde estou”
A aposta para obter informação paga caro por algo ambíguo: calls e folds acontecem com muitas mãos diferentes. Informação é consequência de uma aposta com propósito, nunca o propósito.
:::

::: solved Exercício resolvido: sequência de raises
Blinds 500/1.000. UTG abre para 2.200. BTN dá 3-bet para 6.600. SB vai all-in de 9.000. Qual a 4-bet mínima possível do UTG?

- Incremento da 3-bet: $6.600-2.200=4.400$.
- All-in do SB: $9.000-6.600=2.400$, menor que 4.400: raise incompleto.
- O UTG ainda não respondeu à 3-bet do BTN, que foi um raise completo; portanto a ação está aberta para ele. O mínimo costuma ser $9.000+4.400=13.400$ (algumas casas usam 11.000, contando a partir da 3-bet). Confirme a regra local.
- Se o UTG apenas pagar 9.000, o BTN enfrenta só o incremento incompleto e **não** poderá aumentar de novo.
:::
`,
    links: ['sizing|escolha do tamanho com critério matemático', 'ev|o valor de cada ação', 'tresbet|re-raises pré-flop em detalhe'],
    sum: ['O raise mínimo soma à aposta atual o último incremento.', 'All-in incompleto normalmente não reabre a ação para quem já agiu.', 'Aposte por valor ou como blefe; mãos médias dão check.', 'Nunca folde quando pode dar check.'], refs: ['mit16-2', 'ninja'],
    quiz: [
      { t: 'num', c: 'Raise mínimo', q: 'Blinds 200/400. HJ abre para 1.000. BTN quer dar a menor 3-bet possível. Para quanto?', a: 1600, tol: 0, u: 'fichas', w: 'O incremento do open foi 600, e a 3-bet deve repetir ao menos esse incremento.', f: '$$1000+(1000-400)=1600$$' },
      { t: 'num', c: 'Raise mínimo', q: 'No flop, o vilão aposta 700, você aumenta para 2.100. Qual o re-raise mínimo dele?', a: 3500, tol: 0, u: 'fichas', w: 'Seu incremento foi 1.400.', f: '$$2100+(2100-700)=3500$$' },
      { t: 'mc', c: 'Propósito da aposta', q: 'Você abriu no CO, o BB pagou. Flop [Ks 8d 3c], ele dá check. Você tem [Tc Ts]. Qual raciocínio é o mais sólido?', o: ['Apostar grande para descobrir se ele tem um rei || Paga caro por informação ambígua e isola você contra mãos melhores.', '*Dar check com frequência: poucas mãos piores pagam e quase nenhuma melhor folda || TT é mão média neste board; check controla o pote e induz blefes.', 'Apostar tudo para proteger || Só mãos melhores pagariam um tamanho desses.', 'Dar check porque TT perdeu valor e deve foldar a qualquer aposta || TT ainda vence muitos blefes e pares menores.'], w: 'TT é uma mão do meio do range: tem valor de showdown, mas não rende três apostas. Uma aposta pequena também é defensável por proteção contra overcards como QJ, desde que você saiba que é esse o motivo.' },
      { t: 'tf', c: 'Reabertura de ação', a: true, q: 'Você aposta 1.000, um jogador paga, outro vai all-in de 1.500. Pelas regras usuais, você pode pagar ou foldar, mas não aumentar.', w: 'O all-in aumentou apenas 500, menos que o incremento mínimo de 1.000. Como raise incompleto, não reabre a ação para quem já agiu.', x: 'Marcar “falso” supõe que qualquer all-in reabre as apostas.' }] });

  PA.chapter({ id: 'allin-potes', m: 'm1', title: 'All-in, potes laterais e divisão', min: 14, lv: 1,
    goals: ['Montar pote principal e laterais com qualquer número de all-ins.', 'Saber quais potes cada jogador pode ganhar.', 'Calcular odds corretas quando há um jogador all-in.'],
    body: String.raw`
## O princípio

Ninguém pode ganhar de um adversário mais do que apostou contra ele. Quando alguém fica sem fichas para acompanhar, as apostas são separadas em camadas.

::: def Potes
**Pote principal:** disputado por todos, inclusive o jogador all-in com menos fichas. **Pote lateral** (*side pot*): formado pelas fichas que excedem o que o jogador curto colocou, disputado só pelos demais.
:::

### Algoritmo

1. Ordene as contribuições dos jogadores ativos.
2. Tome a menor. Cada participante (inclusive quem foldou, até onde colocou) contribui com esse valor: é o pote principal.
3. Subtraia e repita com os jogadores que sobraram.
4. Fichas que ninguém cobre voltam ao dono.

::: ex Três stacks diferentes
Ana vai all-in de 50; Bruno e Carla colocam 100 cada.

- Principal: $3\cdot50=150$, disputado por Ana, Bruno e Carla.
- Lateral: $2\cdot50=100$, disputado por Bruno e Carla.

Se Ana tem a melhor mão, leva 150. O lateral vai para o melhor entre Bruno e Carla. Ana pode triplicar, mas nunca ganhar 250.
:::

@tool sidepot

## No showdown

Resolve-se primeiro o **último** pote lateral, depois os anteriores, até o principal. É comum haver três vencedores diferentes na mesma mão.

## Pote dividido e ficha ímpar

Mãos idênticas dividem cada pote de que participam. Quando sobra uma ficha indivisível, ela costuma ir para o primeiro jogador à esquerda do botão.

## Consequências estratégicas

**1. Seu risco é o stack efetivo.** Com 40 BB contra alguém de 12 BB, só 12 BB estão em jogo entre vocês, a menos que haja um terceiro com mais fichas atrás.

**2. As odds dependem do pote que você pode ganhar.** Se um jogador all-in já está no pote principal e outro aposta no lateral, sua conta precisa separar os dois.

::: math Conta com dois potes
Pote principal de 90 (jogador A all-in) e lateral vazio. B aposta 40 no lateral e você tem um draw com chance $p$ de vencer todos e chance $q$ de vencer só B. Pagar custa 40.
$$EV=p\,(90+40)+q\,(40)-(1-p-q)\,(40)$$
O lateral pode ser ganho mesmo quando o principal é perdido.
:::

**3. O jogador all-in não pode mais blefar nem ser blefado.** Um blefe no lateral quase vazio, enquanto alguém está all-in no principal, arrisca fichas para ganhar pouco e ainda **salva** o jogador all-in de mãos melhores. Em torneios isso pode ser um erro grave.

::: warn “Dar check até o fim” é estratégia, combinar é trapaça
Perto da premiação, dois jogadores com fichas costumam dar check para maximizar a chance de eliminar o all-in. Fazer isso por conta própria é legítimo. **Combinar** a jogada verbalmente é colusão e gera penalidade.
:::

::: solved Exercício resolvido: quatro jogadores
A colocou 20 (all-in), B 60 (all-in), C 100 e foldou depois, D 100.

- Nível 20: $4\cdot20=80$, disputado por A, B e D.
- Nível 60: $3\cdot40=120$, disputado por B e D (as fichas de C ficam).
- Nível 100: $2\cdot40=80$: só D continua ativo, ele recebe de volta seus 40 e ganha os 40 de C.

Total: $80+120+80=280=20+60+100+100$. A soma sempre deve fechar: use isso como conferência.
:::
`,
    links: ['stack-base|stack efetivo em profundidade', 'bolha|quando eliminar o adversário vale mais que o pote'],
    sum: ['Cada pote é uma camada definida pela menor contribuição restante.', 'Quem está all-in só ganha os potes para os quais contribuiu.', 'Fichas de quem foldou permanecem no pote.', 'A soma dos potes deve igualar a soma das contribuições.'], refs: ['ninja'],
    quiz: [
      { t: 'num', c: 'Side pots', q: 'A vai all-in de 300, B vai all-in de 800 e C paga 800. Não há blinds mortos. Qual o tamanho do pote lateral?', a: 1000, tol: 0, u: 'fichas', w: 'O principal tem 3 × 300 = 900. O que excede 300 de B e C forma o lateral.', f: '$$2\\cdot(800-300)=1000$$' },
      { t: 'mc', c: 'Side pots', q: 'Na situação anterior, A tem a melhor mão, C a segunda e B a pior. Quem recebe o quê?', o: ['A recebe 1.900 || A só disputa o pote principal.', '*A recebe 900 e C recebe 1.000 || O principal vai para a melhor mão geral; o lateral, para a melhor entre B e C.', 'A recebe 900 e B e C dividem 1.000 || C tem mão melhor que B e leva o lateral inteiro.', 'C recebe 1.900 || C perde o pote principal para A.'], w: 'Cada pote é decidido separadamente entre os jogadores que contribuíram para ele.' },
      { t: 'mc', c: 'Blefe em side pot', q: 'Mesa final. Um jogador de 3 BB está all-in e você e outro jogador pagaram. No flop, você tem ar. O lateral está vazio. Apostar como blefe é, em geral:', o: ['Bom, porque isola o jogador all-in || Você isola com ar: aumenta a chance de ele sobreviver.', '*Ruim: não há lateral a ganhar e você elimina um adversário que poderia vencer o all-in || Dois adversários têm mais chance de eliminar o curto do que você sozinho, sem nada.', 'Obrigatório para representar força || Não há fold equity contra quem já está all-in.', 'Indiferente, porque o pote principal não muda || A probabilidade de o curto sobreviver muda, e isso tem valor em prêmios.'], w: 'Blefar em um lateral vazio arrisca fichas para ganhar zero e reduz a chance de eliminação, que vale dinheiro para os dois.' },
      { t: 'tf', c: 'Stack efetivo', a: false, q: 'Você tem 60 BB, o vilão tem 10 BB e todos os outros já foldaram. Ao pagar o all-in dele você corre o risco de ser eliminado.', w: 'Só 10 BB estão em jogo. No pior caso, você fica com 50 BB.', x: 'Quem marca “verdadeiro” tende a foldar demais contra stacks curtos.' }] });

  PA.chapter({ id: 'cash-torneio', m: 'm1', title: 'Cash game e torneio: dois jogos com as mesmas regras', min: 15, lv: 1,
    goals: ['Explicar por que fichas de torneio não são dinheiro.', 'Listar as diferenças que mudam decisões, e não só o formato.', 'Reconhecer situações em que a jogada certa em cash é errada em torneio.'],
    body: String.raw`
As cartas e as apostas são iguais. O que muda é **o que você está maximizando**.

::: def A diferença essencial
Em cash game, cada ficha vale seu valor de face e pode ser trocada por dinheiro a qualquer momento. Em torneio, fichas só viram dinheiro pela **colocação final**. Quem termina com 100% das fichas recebe, digamos, 20% dos prêmios.
:::

## Comparação que importa

| Aspecto | Cash game | Torneio (MTT) | Efeito na estratégia |
|---|---|---|---|
| Valor da ficha | Fixo | Variável | O ICM entra nas decisões perto dos prêmios |
| Blinds | Fixos | Sobem | O stack encolhe em BB; esperar custa |
| Stack usual | 100 BB, recompra livre | De 200 a 5 BB ao longo do dia | É preciso dominar todas as profundidades |
| Ante | Raro | Quase sempre | Mais dinheiro morto, ranges mais largos |
| Eliminação | Recompra | Fim (ou re-entry) | Evitar riscos marginais pode ter valor |
| Rake | Por pote | Embutido no buy-in | Potes pequenos são mais jogáveis em MTT |
| Resultado | bb/100 mãos | ROI, ITM | Medidas e amostras diferentes |
| Variância | Moderada | Alta a extrema | Bankroll muito maior em buy-ins |

## A mesma mão, dois veredictos

Bolha de um satélite: 10 jogadores, 9 vagas de valor igual, todos com o mesmo stack. O adversário vai all-in com qualquer mão e você tem [Kd Kh] no BB.

::: math Em fichas e em dinheiro
KK vence uma mão aleatória **82,4%** das vezes. Stacks de 2.500, vaga valendo 10.000.

- **cEV:** $0{,}824\cdot5.000-2.500=+1.620$ fichas. Call espetacular.
- **\$EV:** antes da mão, cada jogador vale $9/10\cdot10.000=9.000$. Pagando: $0{,}824\cdot10.000=8.240$. O call **custa 760**.

O exemplo é da aula 5 do MIT (2015). O fold correto de KK mostra que, em torneios, maximizar fichas e maximizar dinheiro podem ser coisas opostas.
:::

::: warn Não generalize o extremo
O satélite é um caso-limite. No início de um MTT comum, fichas e dinheiro andam quase juntos, e foldar KK seria um erro gigantesco. O módulo de [[icm-modelo|ICM]] mostra como medir o quanto a situação está entre os dois extremos.
:::

## Mitos comuns

- **“Torneio é sobreviver.”** A maior parte do dinheiro está nos três primeiros lugares. Sobreviver sem fichas leva ao min-cash, que não sustenta um ROI positivo.
- **“Em cash se joga mais solto.”** Muitas vezes é o inverso: sem ante e com rake, os ranges de abertura em cash costumam ser **mais apertados** que os de MTT na mesma profundidade.
- **“Double-up dobra meu valor.”** Dobrar as fichas aumenta seu valor em menos que o dobro. Com 4 jogadores iguais e prêmios 1.000/600/400, dobrar leva seu valor de 500 a 766,67.

::: solved Exercício resolvido: quanto vale dobrar?
Com stacks iguais de 2.500 e prêmios 1.000/600/400 (4º não recebe), cada um vale 500. Você dobra eliminando um rival: stacks 5.000, 2.500, 2.500.

Chances de 1º: $1/2$. De 2º: $2\cdot\frac14\cdot\frac{5.000}{7.500}=\frac13$. De 3º: $\frac16$.
$$\frac12\cdot1.000+\frac13\cdot600+\frac16\cdot400=766{,}67$$
Ganhou 266,67; se perdesse, perderia 500. Em fichas o risco era simétrico; em dinheiro, não.
:::

## Como este curso se organiza a partir daqui

Aprendemos primeiro a decidir maximizando **fichas** (cEV), como se cada ficha tivesse valor constante. É a base correta para quase todo o torneio. Depois, nos módulos de [[m10|ICM]] e [[m11|fases dos MTTs]], corrigimos essas decisões pelo valor real dos prêmios.
`,
    links: ['icm-modelo|o valor das fichas em dinheiro', 'formatos|tipos de torneio', 'bankroll-base|quanto dinheiro cada formato exige'],
    sum: ['Em torneio, ficha não é dinheiro: o valor depende dos prêmios e dos outros stacks.', 'Perder fichas costuma custar mais do que ganhar a mesma quantidade rende.', 'Blinds crescentes obrigam a dominar várias profundidades.', 'Sobreviver não é o objetivo: o dinheiro está no topo.'], refs: ['mit15-5', 'mit16-3', 'mit16-6'],
    quiz: [
      { t: 'mc', c: 'Valor das fichas', q: 'Restam 4 jogadores com stacks iguais e prêmios de 1.000, 600 e 400. Você ganha um all-in e passa a ter metade das fichas. Seu valor esperado em prêmios:', o: ['Dobra, de 500 para 1.000 || Só dobraria se o torneio pagasse apenas o campeão.', '*Aumenta cerca de 53%, de 500 para 766,67 || Os prêmios de 2º e 3º limitam quanto as novas fichas acrescentam.', 'Não muda, porque ainda há três jogadores || Suas chances de 1º e 2º aumentaram, e você garantiu o 3º.', 'Aumenta mais que o dobro, porque um rival foi eliminado || Parte do valor da eliminação vai para os outros dois.'], w: 'Dobrar as fichas rende menos que dobrar o valor sempre que há mais de um prêmio.', f: '$$\\tfrac12\\cdot1000+\\tfrac13\\cdot600+\\tfrac16\\cdot400=766{,}67$$' },
      { t: 'tf', c: 'Torneio e sobrevivência', a: false, q: 'Um jogador que chega à premiação em 28% dos torneios, num field em que 15% são pagos, tem ROI positivo garantido.', w: 'ITM alto com muitos min-cashes pode ter ROI negativo. O retorno depende de **quanto** se ganha, e o dinheiro está concentrado nas primeiras posições.', x: 'Marcar “verdadeiro” confunde frequência com valor esperado.' },
      { t: 'num', c: 'cEV e $EV', q: 'Satélite: 6 jogadores, 5 vagas de 200. Stacks iguais. Quanto vale, em dinheiro, o stack de cada um?', a: 166.67, tol: 1, u: '', w: 'Por simetria, cada um tem 5/6 de chance de uma vaga.', f: '$$\\frac56\\cdot200=166{,}67$$' },
      { t: 'num', c: 'cEV e $EV', q: 'No satélite anterior, um rival vai all-in e só você pode pagar. Vencendo, você garante a vaga; perdendo, está fora. Que equity mínima justifica o call (ignore blinds)?', a: 83.33, tol: .7, u: '%', w: 'O call precisa valer ao menos o que você já tem: $200e\\ge166{,}67$.', f: '$$e\\ge\\frac{166{,}67}{200}=83{,}3\\%$$' }] });

  PA.exam('m1', [
    { t: 'mc', c: 'Leitura de mãos', q: 'Board [9h 8h 7c 7h 2s]. Quem vence: A [Th Jd], B [Ah 4h], C [9s 9c] ou D [6h 5h]?', o: ['A || Sequência até o J perde para flush, full house e straight flush.', 'B || Flush até o ás perde para full house e straight flush.', 'C || Full house 9-9-9-7-7 perde para straight flush.', '*D || 9h-8h-7h-6h-5h é straight flush.'], w: 'O 7h do turn completa 9h-8h-7h; com 6h-5h forma-se um straight flush. Em board pareado com três cartas do mesmo naipe em sequência, procure sempre essa possibilidade.' },
    { t: 'num', c: 'Side pots', q: 'Blinds mortos de 300. A all-in de 1.000, B all-in de 2.500, C paga 2.500. Quanto há no pote principal?', a: 3300, tol: 0, u: 'fichas', w: 'Os blinds mortos vão para o principal.', f: '$$3\\cdot1000+300=3300$$' },
    { t: 'mc', c: 'Ordem de ação', q: 'Em uma mesa de 9, quem tem a **última** palavra pré-flop se ninguém aumentar, e quem a tem no river se BTN, UTG e BB chegarem lá?', o: ['BTN nos dois casos || Pré-flop, sem raise, o BB fecha a ação.', '*BB pré-flop; BTN no river || O BB tem a opção; no river, o botão age por último.', 'BB nos dois casos || Depois do flop o BB é um dos primeiros a agir.', 'UTG pré-flop; BTN no river || O UTG é o primeiro, não o último, pré-flop.'], w: 'A ordem muda do pré-flop para as demais streets, e essa mudança cria o valor do botão.' },
    { t: 'tf', c: 'Desempate', a: true, q: 'No board [As Kd Qc Jh 3s], [Ac Tc] e [Td Ts] dividem o pote.', w: 'Os dois formam A-K-Q-J-10. O par de ases ou de dezenas é irrelevante: a sequência usa as cinco cartas.', x: 'Marcar “falso” é dar valor a cartas que não entram na mão de cinco.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
