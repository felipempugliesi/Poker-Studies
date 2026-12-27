(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm9', n: 9, lv: 3, title: 'GTO e Teoria dos Jogos', short: 'Nash, indiferença, balanço, solvers e seus limites.', intro: 'Teoria dos jogos responde à pergunta: qual estratégia funciona mesmo que o adversário a conheça? Aqui a construímos do zero, com jogos que se resolvem no papel, até entender o que um solver faz e o que ele não pode dizer.', tools: ['toygame', 'river', 'mdf', 'bluffvalue', 'pushfold'] });

  PA.chapter({ id: 'gto-nash', m: 'm9', title: 'Jogos, estratégias e equilíbrio de Nash', min: 22, lv: 3,
    goals: ['Definir jogo de soma zero, estratégia pura e mista e equilíbrio de Nash.', 'Resolver um jogo 2×2 à mão.', 'Interpretar o que “inexplorável” garante e o que não garante.'],
    body: String.raw`
::: def Jogo, estratégia, equilíbrio
**Jogo:** jogadores, ações possíveis, informação de cada um e pagamentos.
**Soma zero:** o que um ganha o outro perde. Poker heads-up em fichas é soma zero (com rake ou ICM, não é).
**Estratégia:** um plano **completo**, que diz o que fazer com cada mão em cada situação.
**Pura:** uma ação certa. **Mista:** probabilidades sobre ações.
**Equilíbrio de Nash:** par de estratégias em que nenhum jogador melhora mudando **sozinho**.
:::

John von Neumann provou em 1928 que todo jogo finito de soma zero para dois tem um valor e estratégias que o garantem (teorema minimax). Nash estendeu a existência de equilíbrio a qualquer número de jogadores em 1950.

## Pedra, papel, tesoura

Única estratégia que não perde para ninguém: 1/3 de cada. Contra ela, qualquer adversário tem EV zero, inclusive quem joga sempre pedra. Primeira lição: **jogar o equilíbrio não pune o erro nesse jogo**.

No poker é diferente: há ações *dominadas* (foldar AA, pagar com ar no river). Contra o equilíbrio, quem as escolhe perde. Will Ma resume: “no poker há tantas oportunidades de ser inconsistente que a estratégia ótima lentamente extrai dinheiro até dos melhores”.

## Resolver um jogo 2×2

River, pote 1, aposta 1. O apostador tem nuts ou nada (metade cada). Estratégias do apostador: *honesto* (só aposta nuts) ou *blefador* (aposta tudo). Do defensor: *paga sempre* ou *folda sempre*.

| EV do apostador | Defensor paga | Defensor folda |
|---|---|---|
| **Honesto** | $\frac12\cdot2=1$ | $\frac12\cdot1=0{,}5$ |
| **Blefador** | $\frac12\cdot2-\frac12\cdot1=0{,}5$ | $1$ |

Não há equilíbrio em estratégias puras: se ele paga, sou honesto; se sou honesto, ele folda; se folda, blefo; se blefo, ele paga. Procuramos probabilidades: apostador é blefador com probabilidade $b$; defensor paga com $c$.

**O defensor escolhe $c$ para tornar o apostador indiferente:**
$$c\cdot1+(1-c)\cdot0{,}5=c\cdot0{,}5+(1-c)\cdot1\Rightarrow c=\tfrac12$$
**O apostador escolhe $b$ para tornar o defensor indiferente:**
$$(1-b)\cdot1+b\cdot0{,}5=(1-b)\cdot0{,}5+b\cdot1\Rightarrow b=\tfrac12$$

Valor do jogo: 0,75. O apostador ganha 0,75 de um pote em que só vencia metade das vezes: a **ambiguidade** vale 0,25.

@tool toygame

::: int Quem determina a minha frequência?
Repare na inversão: minha frequência de blefe é definida pelos pagamentos **do adversário**, e a dele pelos meus. No equilíbrio, eu misturo para que *ele* não tenha para onde fugir.
:::

## Exploitability

$$\text{expl}(\sigma)=\text{valor da melhor resposta contra }\sigma-\text{valor do jogo}$$

É quanto um adversário onisciente ganharia a mais. Cepheus, que resolveu o limit hold’em heads-up em 2015, tem exploitability menor que 0,001 BB por mão, depois de cerca de 900 anos de CPU. Um humano forte fica centenas de vezes acima, e tudo bem, porque os adversários também.

## O que “inexplorável” garante

- **Garante** (heads-up, soma zero): EV pelo menos igual ao valor do jogo, contra qualquer um.
- **Não garante:** o EV **máximo** contra um adversário específico.
- **Não garante nada formal com três ou mais jogadores:** dois podem, sem combinar, prejudicar o terceiro. É o ponto da aula 7 (Bill Chen).

::: err “GTO é a melhor estratégia”
É a melhor contra o melhor adversário possível. Contra quem folda 80% no river, blefar na proporção de equilíbrio deixa muito dinheiro na mesa.
:::

::: solved Exercício resolvido: jogo assimétrico
Agora só 1/3 das mãos do apostador são nuts, aposta do pote. Blefes por nut: 1/2. Nuts: 33,3% das mãos; blefes: 16,7% (um quarto das mãos ruins). Defensor paga metade.

EV do apostador: nuts $\frac13(0{,}5\cdot2+0{,}5\cdot1)=0{,}5$. Mãos ruins: indiferentes, 0. Total: 0,5. Regra geral, enquanto há mãos ruins suficientes: $EV=v\cdot(1+\frac{s}{1+s})=\frac13\cdot1{,}5=0{,}5$. Ele tem 1/3 de equity e captura metade do pote.
:::
`,
    links: ['gto-indiferenca|o princípio em detalhe', 'very-short|um Nash que você já usou', 'gto-solvers|como computadores resolvem'],
    sum: ['Equilíbrio: ninguém melhora mudando sozinho.', 'Em jogos com blefe o equilíbrio usa estratégias mistas.', 'Sua frequência torna o adversário indiferente.', 'Equilíbrio garante um mínimo heads-up, não o máximo contra erros.'], refs: ['mit1412', 'mit15-7', 'mit16-1', 'cepheus', 'mop'],
    quiz: [
      { t: 'mc', c: 'Equilíbrio de Nash', q: 'Qual frase define corretamente um equilíbrio de Nash?', o: ['Os dois jogadores ganham o máximo possível || Isso descreveria outra coisa (ótimo conjunto).', '*Nenhum jogador aumenta seu EV mudando de estratégia sozinho || Definição.', 'Os dois têm EV zero || Só se o valor do jogo for zero.', 'Os dois usam a mesma estratégia || Papéis diferentes, estratégias diferentes.'], w: 'O conceito é de estabilidade contra desvios unilaterais.' },
      { t: 'mc', c: 'Estratégias mistas', q: 'Por que não existe equilíbrio em estratégias puras no jogo de river apresentado?', o: ['Porque há sorte || As cartas já estão dadas no river.', '*Porque cada estratégia pura tem uma resposta que faz o outro querer mudar, em ciclo || Honesto → folda → blefa → paga → honesto.', 'Porque o pote é pequeno || O tamanho não importa.', 'Porque os jogadores são irracionais || Supõe-se racionalidade.'], w: 'O ciclo de melhores respostas só para em uma mistura.' },
      { t: 'num', c: 'Valor do jogo', q: 'Apostador com 40% de nuts e o resto sem valor, aposta de 1 pote, ambos em equilíbrio. Que fração do pote ele captura em média?', a: 60, tol: 1, u: '%', w: 'Cada combo de valor carrega meio blefe.', f: '$$0{,}4\\cdot(1+\\tfrac{1}{2})=0{,}60$$' },
      { t: 'tf', c: 'Limites do equilíbrio', a: false, q: 'Em uma mesa com seis jogadores, jogar a parte que lhe cabe em um equilíbrio de Nash garante não perder no longo prazo, faça o que fizerem os outros.', w: 'A garantia vale para dois jogadores em soma zero. Com três ou mais, desvios de um podem transferir valor do equilíbrio para outro.', x: 'É a principal ressalva teórica ao uso literal de GTO em MTT.' }] });

  PA.chapter({ id: 'gto-indiferenca', m: 'm9', title: 'Princípio da indiferença e o jogo A-K-Q', min: 22, lv: 3,
    goals: ['Usar a indiferença para encontrar frequências.', 'Resolver o jogo A-K-Q completo.', 'Traduzir o resultado para decisões de river reais.'],
    body: String.raw`
::: def Princípio da indiferença
Se, no equilíbrio, um jogador mistura duas ações com uma mão, essas ações têm **exatamente o mesmo EV** para ela. Se uma fosse melhor, ele a usaria sempre.
:::

Consequência prática: mãos mistas são aquelas em que **a escolha não importa contra o equilíbrio**. O custo de errar nelas é zero contra um oponente perfeito e pode ser grande contra um imperfeito. Guarde a energia para as decisões que não são indiferentes.

## Os três tipos de mão

1. Mãos com ação **clara** (nuts apostam, lixo folda).
2. Mãos **indiferentes** (bluff catchers, blefes marginais).
3. Mãos que parecem indiferentes porque você está cansado.

## O jogo A-K-Q (aula 8, Hawrilenko)

Baralho de 3 cartas: A, K, Q. Cada um recebe uma. Pote 2 (ante de 1). Jogador 1 pode apostar 1 (meio pote) ou dar check; jogador 2 só paga ou folda.

**Ações óbvias:** com A, J1 aposta sempre (Q às vezes blefa, K paga às vezes). Com K, J1 dá check: Q folda e A paga. J2 com A paga sempre; com Q folda sempre.

**Restam duas incógnitas:** $b$ = frequência com que J1 blefa com Q; $c$ = frequência com que J2 paga com K.

::: math Achar b: J2 indiferente com K
Se J2 tem K, J1 tem A ou Q com igual chance. J1 aposta A sempre e Q com $b$. Pagar: ganha 3 (pote 2 + aposta 1) contra Q, perde 1 contra A.
$$b\cdot3-1\cdot1=0\Rightarrow b=\tfrac13$$
Razão blefe:valor $=\frac{B}{P+B}=\frac{1}{3}$ ✓.
:::

::: math Achar c: J1 indiferente com Q
Se J1 tem Q, J2 tem A (paga) ou K (paga com $c$). Blefe ganha 2 quando J2 folda, perde 1 quando paga.
$$\tfrac12\cdot(-1)+\tfrac12\,[(1-c)\cdot2-c\cdot1]=0\Rightarrow2-3c=1\Rightarrow c=\tfrac13$$
MDF: J2 deve defender $\frac{1}{1+0{,}5}=\frac23$ do que vence um blefe. A são 50% disso; faltam 16,7%, que é 1/3 dos K ✓.
:::

::: int O que o jogo ensina
- A não blefa nem folda: valor.
- K é o bluff catcher: paga **às vezes**, mesmo sem poder vencer valor.
- Q é o blefe: existe **por causa** de A. Sem A no range, Q não poderia apostar.
- “Você não joga uma mão, joga a distribuição.” Mudar o que faz com A muda o que Q pode fazer.
:::

## Do jogo para a mesa

River [Ks 9d 5h 3c 2s], você apostou três vezes.

| Papel | Mãos | Ação |
|---|---|---|
| “A” | KK, 99, 55, AK, K9s | Aposta 3/4 |
| “K” | AT–AQ fracos, 9x, KT | Check |
| “Q” | QJ, QT, JT, draws | Blefa $0{,}43$ por combo de valor |

O adversário vê sua aposta e tem as mesmas três classes: nuts (aumenta), bluff catchers (mistura), nada (folda).

::: err Misturar por misturar
Se você aposta 50% das vezes com KT e 50% dá check “para ser imprevisível”, e a aposta perde EV, metade das vezes você perde EV. Mistura só é gratuita entre ações de EV igual.
:::

::: tip Aleatorizar na mesa
Use algo externo: ponteiro dos segundos, naipes das cartas. “Se meu Q é de copas, blefo.” Humanos são péssimos em aleatoriedade mental.
:::

::: solved Exercício resolvido: A-K-Q com aposta de pote (2)
$b$: $b\cdot4-1\cdot2=0\Rightarrow b=\frac12$. $c$: $-1+\frac12[(1-c)2-2c]=0\Rightarrow2-4c=2\Rightarrow c=0$.

Com aposta de pote, J2 **nunca** paga com K! O MDF é 50%, e os A já são 50% do que vence blefes. E EV do blefe com Q: metade das vezes perde 2, metade ganha 2: zero ✓. O tamanho da aposta redefiniu a estratégia de defesa inteira.
:::
`,
    links: ['mdf-alpha|as mesmas fórmulas', 'river|aplicação', 'gto-balance|proteger o range todo'],
    sum: ['Mistura implica EVs iguais.', 'J1 define blefes pela indiferença do bluff catcher; J2 define calls pela indiferença do blefe.', 'Valor, bluff catcher e blefe são papéis relativos ao range.', 'Misturar entre ações de EV diferente custa dinheiro.'], refs: ['mit15-8', 'mop', 'mit15-7'],
    quiz: [
      { t: 'mc', c: 'Indiferença', q: 'Um solver mostra que certa mão paga 60% e folda 40% no river. Contra o adversário de equilíbrio, sempre foldar essa mão custa:', o: ['40% do EV || Os EVs são iguais.', '*Nada || Se há mistura, as duas ações têm o mesmo EV.', 'O tamanho do pote || Não.', 'Depende da mão dele || Em média, zero.'], w: 'O custo aparece se o adversário **ajustar** a uma frequência global errada.' },
      { t: 'num', c: 'Jogo A-K-Q', q: 'No jogo A-K-Q com pote 3 e aposta 1, com que frequência o jogador 1 blefa com Q?', a: 25, tol: .5, u: '%', w: 'J2 com K ganha 4 contra Q e perde 1 contra A.', f: '$$4b-1=0\\Rightarrow b=\\tfrac14=\\frac{B}{P+B}$$' },
      { t: 'mc', c: 'Jogo A-K-Q', q: 'Por que J1 nunca aposta com K?', o: ['Porque K é fraco || K vence Q.', '*Porque só é pago por A e só faz foldar Q || Aposta que perde quando paga e nada ganha quando folda.', 'Para enganar || Não é engano; é EV.', 'Porque não pode || As regras permitem.'], w: 'O exemplo mais puro de “mão média dá check”.' },
      { t: 'tf', c: 'Mistura', a: true, q: 'Se apostar rende +2 e dar check rende +1,5 com certa mão contra o equilíbrio, uma estratégia de equilíbrio nunca mistura essas duas ações com essa mão.', w: 'Só se mistura entre EVs iguais.', x: '“Falso” confunde variedade com equilíbrio.' }] });

  PA.chapter({ id: 'gto-balance', m: 'm9', title: 'Range balancing: MDF, proporções e proteção em todas as streets', min: 18, lv: 3,
    goals: ['Construir ranges de aposta que não sejam lidos.', 'Entender por que a proporção de blefes é maior no flop.', 'Proteger ranges de check.'],
    body: String.raw`
::: def Balanceamento
Compor cada ação (aposta, check, raise) com uma mistura de mãos tal que o adversário não lucre por saber **que ação** você tomou.
:::

## Blefes por street

No river, blefes têm equity zero: aposta de pote comporta 1 blefe para 2 valores. No flop, os “blefes” têm 20 a 35% de equity e muitos desistirão depois. A proporção cresce para trás.

::: math Construção retroativa (aposta de pote nas três streets, blefes sem equity)
River: 2 valor : 1 blefe (66,7% valor).
Turn: o adversário precisa ser indiferente a pagar sabendo que só parte dos blefes continua. A fração de valor no turn é $\left(\frac23\right)^2=44{,}4\%$.
Flop: $\left(\frac23\right)^3=29{,}6\%$.
:::

Com pote-pote-pote e blefes sem equity, o flop comporta **70% de blefes**. Com blefes que têm equity ainda mais. Isso explica por que um range de aposta no flop parece “cheio de nada” e está certo.

| Aposta por street | Valor no river | No turn | No flop |
|---|---|---|---|
| 50% | 75% | 56% | 42% |
| 75% | 70% | 49% | 34% |
| 100% | 67% | 44% | 30% |

## Desistir faz parte

Do flop ao turn, uma parte dos blefes para. Do turn ao river, outra. Quem nunca desiste tem blefes demais no river; quem desiste sempre no turn é explorado por floats.

## Proteger o check

Se você aposta **todas** as mãos fortes no flop, seu check significa fraqueza e o vilão aposta com tudo. Coloque no check:
- top pair fraco e pares médios;
- algumas mãos fortes em boards estáticos (AA em [As 8d 3c]);
- draws ao nuts que não se importam de ver o turn.

::: src Conselhos da aula 8
“Verifique o equilíbrio em todas as streets. Não exagere: foque nos erros gritantes. Não divida seu range sem necessidade. Identifique situações em que **você** costuma se desequilibrar e procure o mesmo defeito nos adversários.”
:::

## Teste do seu próprio range

Pegue uma situação frequente (por exemplo: BTN × BB, c-bet, BB paga, turn blank). Liste os combos que você aposta e conte:

1. Quantos vencem top pair?
2. Quantos são draws?
3. Quantos são ar?

Se a resposta 1 for mais de 65% no turn, você blefa pouco. Se for menos de 35%, demais.

::: warn Quanto disso importa contra seus adversários?
Balancear é proteção contra quem **percebe e ajusta**. Contra um field de 2.000 recreativos que você verá uma vez, o equilíbrio serve como ponto de partida para saber *de que* se desviar, não como meta.
:::

::: solved Exercício resolvido: turn balanceado?
Você aposta 3/4 no turn com: 6 combos de sets, 12 de top pair bom, 9 de flush draw, 8 de sequência aberta, 10 de ar. Valor: 18 de 45 = 40%. A referência para 75% com blefes sem equity é 49%. Mas 17 dos blefes são draws com cerca de 20% de equity. Trate cada 5 deles como 1 valor: valor efetivo de 21,4 em 45 = 48%. Aceitável. Os 10 combos de ar puro são os primeiros a cortar.
:::
`,
    links: ['mdf-alpha|proporções no river', 'turn|quais blefes continuam', 'gto-limites|quando não balancear'],
    sum: ['Quanto mais cedo a street, maior a proporção correta de blefes.', 'Parte dos blefes deve desistir a cada street.', 'Ranges de check também precisam de mãos fortes.', 'Balancear protege contra quem ajusta; não é fim em si.'], refs: ['mit15-8', 'mit16-4', 'mop'],
    quiz: [
      { t: 'num', c: 'Blefes por street', q: 'Com apostas de meio pote em todas as streets (valor de 75% no river) e blefes sem equity, que fração de valor deve ter a aposta do turn?', a: 56.25, tol: 1, u: '%', w: 'Eleve ao quadrado.', f: '$$0{,}75^2=56{,}25\\%$$' },
      { t: 'mc', c: 'Proteção do check', q: 'Um regular percebe que você sempre aposta mãos fortes no flop. O que ele fará quando você der check?', o: ['Dar check também || Perderia uma oportunidade.', '*Apostar com quase todo o range no turn || Seu check está sem proteção.', 'Foldar || Não há aposta.', 'Fazer donk || O check já foi dado.'], w: 'Ranges de check fracos são atacáveis com qualquer carta.' },
      { t: 'mc', c: 'Balanceamento', q: 'Em qual ambiente vale **mais** a pena gastar energia balanceando?', o: ['Freeroll de 5.000 jogadores || Oponentes não ajustam.', 'Mesa ao vivo com seis turistas || Exploração rende mais.', '*Mesa final com três regulares que têm seu histórico || Eles percebem e ajustam.', 'Primeira hora de um torneio de baixo valor || Pouca informação, muitos erros.'], w: 'O valor do balanço é proporcional à capacidade de ajuste do adversário.' },
      { t: 'tf', c: 'Blefes por street', a: true, q: 'Pode ser teoricamente correto que mais da metade do seu range de aposta no flop seja composta de mãos sem par.', w: 'Com apostas grandes nas três streets, a fração de valor no flop pode ficar perto de 30 a 40%.', x: '“Falso” aplica a proporção do river ao flop.' }] });

  PA.chapter({ id: 'gto-solvers', m: 'm9', title: 'Solvers: regret matching, CFR e como ler uma saída', min: 20, lv: 4,
    goals: ['Explicar regret matching com um exemplo numérico.', 'Entender o que entra e o que sai de um solver.', 'Extrair princípios em vez de decorar frequências.'],
    body: String.raw`
## Aprender pelo arrependimento

::: def Arrependimento (*regret*)
Para cada ação $k$, quanto ela teria rendido a mais que a estratégia usada, somado ao longo das iterações:
$$R_k^T=\sum_{t=1}^{T}\left[u_t(k)-u_t(\sigma_t)\right]$$
**Regret matching:** na próxima iteração, jogue cada ação com probabilidade proporcional ao seu arrependimento **positivo**.
:::

::: ex Os cinco passos da aula 7 (Bill Chen)
Duas ações; em cada rodada uma vale 1 e a outra 0.
1. Joga ação 1; a 2 valia 1. $R=(0,1)$.
2. Joga ação 2; a 1 valia 1. $R=(1,1)$.
3. Joga 50/50; a 2 valia 1. $R=(0{,}5;\,1{,}5)$.
4. Joga 25/75; a 2 valia 1. $R=(-0{,}25;\,1{,}75)$.
5. Joga ação 2 sempre.
:::

Resultado central: o arrependimento médio cai com $1/\sqrt T$. Em jogos de soma zero para dois, se os dois jogam assim, a **média** das estratégias converge para o equilíbrio. A ferramenta abaixo mostra isso no jogo da clarividência.

@tool toygame

## CFR: uma árvore de arrependimentos

O *counterfactual regret minimization* (Zinkevich e outros, 2007) aplica essa ideia em **cada ponto de decisão** do jogo, ponderando pela probabilidade de o adversário e o acaso levarem até ali. O CFR+ (usado no Cepheus) zera arrependimentos negativos e converge bem mais rápido.

O solver de river desta plataforma usa CFR+:

@tool river

## Entradas e saídas

| Entrada (você escolhe) | Se estiver errada |
|---|---|
| Ranges iniciais | Tudo muda |
| Tamanhos de aposta permitidos | Frequências mudam; estratégias diferentes, EV parecido |
| Stack e pote | SPR errado |
| Rake, ICM | Ranges de call errados |
| Precisão alvo | Frequências ruidosas em mãos indiferentes |

Um solver é uma calculadora de equilíbrio **do jogo que você descreveu**. Ele não sabe que o vilão nunca blefa.

## Como estudar com saídas

1. Comece por agregados: em 20 flops do mesmo tipo, com que frequência se aposta? Com que tamanho?
2. Procure o **porquê**: que classes de mão apostam? O que muda se o turn é um ás?
3. Verifique o **EV**: diferença de 0,02 BB não merece memorização.
4. Formule uma regra em uma frase.
5. Teste em uma situação nova antes de olhar a resposta.

::: err Decorar “AhJh aposta 63%”
Frequências mistas são indiferentes. O que importa: “ás alto com backdoor aposta mais do que sem”.
:::

::: warn O que esta plataforma não tem
Não há integração com solvers comerciais. O solver de river e os de push/fold são reais, mas de árvores reduzidas. Os ranges com mais de 15 BB são exemplos didáticos. Para saídas completas, use programas dedicados.
:::

## Marcos

- **2007:** CFR.
- **2015:** Cepheus, limit heads-up.
- **2017:** DeepStack e Libratus vencem profissionais em no-limit heads-up.
- **2019:** Pluribus, seis jogadores, sem garantia teórica de equilíbrio, mas com resultados acima dos profissionais.

::: solved Exercício resolvido: leia a saída
No solver de river com os ranges padrão, board [As 8d 5c 3h 2c], aposta de um pote: fora de posição aposta 50% e dá check 50%; em posição folda 51% à aposta. Alfa é 50%. O que concluir?

1. O defensor segue o MDF quase exatamente.
2. O apostador usa 88, AK e a maior parte de AA por valor (perto de 18 combos) e blefa com cerca de 8 dos 20 combos sem showdown: KQ e 76. QJ, JT e T9 desistem. Mais da metade dos draws perdidos **não** blefa.
3. KK e QQ tendem ao check: são bluff catchers.

Três observações que servem para muitos rivers, sem decorar um só número.
:::
`,
    links: ['gto-nash|o que se procura', 'gto-limites|do solver à mesa', 'river|usar os princípios'],
    sum: ['Regret matching joga proporcionalmente ao arrependimento positivo.', 'CFR aplica isso em cada nó; a média converge para o equilíbrio heads-up.', 'O solver resolve o jogo descrito: entradas erradas, saída errada.', 'Estude classes, porquês e EV, não frequências isoladas.'], refs: ['mit15-7', 'cfr', 'cepheus', 'deepstack', 'pluribus'],
    quiz: [
      { t: 'mc', c: 'Regret matching', q: 'Arrependimentos acumulados: fold 0, call 30, raise 10. Na próxima iteração, com que probabilidade a ação é call?', o: ['100% || Só se fosse o único positivo.', '*75% || 30 de 40.', '33% || Ignora os arrependimentos.', '30% || Usa o número como porcentagem.'], w: 'Proporcional aos arrependimentos positivos.', f: '$$\\frac{30}{30+10}=75\\%$$' },
      { t: 'mc', c: 'Uso de solvers', q: 'Você dá ao solver um range de abertura de UTG com 30% das mãos, mas o vilão real abre 12%. O resultado será:', o: ['Válido, porque o solver corrige || Ele não conhece o vilão.', '*Equilíbrio correto de um jogo que não está sendo jogado || Defenderá demais contra um range mais forte.', 'Quase igual || Ranges iniciais dominam o resultado.', 'Impossível de calcular || Calcula, mas não serve.'], w: 'Lixo entra, lixo sai.' },
      { t: 'tf', c: 'Convergência', a: false, q: 'No CFR, a estratégia da última iteração é sempre o equilíbrio.', w: 'A garantia é para a **média** das estratégias. A atual pode oscilar.', x: 'Veja no gráfico da ferramenta: as médias convergem.' },
      { t: 'mc', c: 'Estudo com solver', q: 'Duas ações diferem em 0,01 BB de EV num pote de 20 BB, com frequências 70/30. A conclusão útil é:', o: ['Memorizar 70/30 || Ruído de convergência.', '*Tratar as duas como equivalentes e escolher pela tendência do adversário || O EV é praticamente igual.', 'Sempre fazer a de 70% || Aceitável, mas perde a ideia.', 'O solver está errado || Mistura é esperada.'], w: 'EV primeiro, frequência depois.' }] });

  PA.chapter({ id: 'gto-limites', m: 'm9', title: 'GTO na prática e seus limites em torneios', min: 16, lv: 3,
    goals: ['Listar por que o equilíbrio de fichas não descreve um MTT real.', 'Usar a teoria como linha de base para explorar.', 'Decidir quando jogar perto do equilíbrio.'],
    body: String.raw`
## Seis motivos pelos quais o MTT foge do modelo

1. **Mais de dois jogadores.** Sem garantia de segurança; múltiplos equilíbrios.
2. **ICM.** O jogo deixa de ser de soma zero *entre os envolvidos*: quando dois colidem, os outros ganham.
3. **Mãos futuras.** Blinds sobem, mesas quebram; o valor de foldar não é zero.
4. **Árvore de apostas.** Adversários usam tamanhos fora do modelo.
5. **Ranges desconhecidos.** O equilíbrio supõe que ambos conhecem as estratégias.
6. **Erros grandes.** Quando o vilão erra muito, a melhor resposta está longe do equilíbrio.

## Teoria como linha de base

$$\text{jogada}=\text{equilíbrio}+\text{ajuste}\times\text{confiança na leitura}$$

Sem leitura, ajuste zero. Com 2.000 mãos ou tendência populacional forte, ajuste grande.

| Tendência | Equilíbrio | Ajuste máximo | Ajuste prudente |
|---|---|---|---|
| River sub-blefado | Pagar 50% | Pagar 0% | Pagar só o topo dos bluff catchers |
| Fold to 3-bet 75% | 3-bet 10% | 3-bet 100% | 3-bet 18 a 20% |
| BB folda 65% ao steal | Abrir 48% | Abrir 100% | Abrir 60 a 65% |

O ajuste máximo é o EV mais alto **se** a leitura está certa e ele não se adapta. O prudente reduz o que você arrisca ao errar a leitura.

::: gto Quando ficar perto do equilíbrio
Adversário forte; pouca informação; situações repetidas contra a mesma pessoa; mesa final com regulares.
:::

::: exp Quando explorar
Recreativos claros; população com desvio conhecido; situações únicas; quando o outro não está prestando atenção.
:::

## O custo de explorar

Todo desvio abre uma contra-exploração. Se você 3-beta 25% e o vilão percebe, ele dá 4-bet leve. Pergunte: ele percebe? Ele ajusta? Em quanto tempo? Num MTT com mesas que quebram, muitas vezes nunca.

::: err Rótulos como argumento
“É GTO” não justifica nada se você não sabe qual range, qual stack e qual tamanho. “É exploit” também não, se não há leitura. Os dois exigem premissas escritas.
:::

::: ok Heads-up do torneio contra um regular forte
Use ranges próximos do equilíbrio de push/fold com 10 BB: qualquer desvio seria um presente.
:::

::: no Mesmas tabelas contra um recreativo que paga 25%
O equilíbrio lucra um pouco; empurrar 100% lucra muito mais.
:::

::: solved Exercício resolvido: quanto vale explorar?
SB com 12 BB contra um BB que paga só 25%. No equilíbrio (70% de push), os folds rendem mais do que o previsto. Uma mão como [8d 3c], fold no equilíbrio: $EV=0{,}75\cdot2{,}5+0{,}25\,(0{,}30\cdot13{,}5-0{,}70\cdot11{,}5)=1{,}88+0{,}25\,(4{,}05-8{,}05)=+0{,}88$ BB. São 30% das mãos com ganho médio próximo disso: cerca de **0,27 BB por vez** que a situação ocorre. Em 100 ocorrências, 27 BB. Um buy-in de stack curto, só por perceber uma tendência.
:::
`,
    links: ['exploit-base|o método de exploração', 'icm-modelo|por que não é soma zero', 'populacao|tendências de partida'],
    sum: ['Multiway, ICM, mãos futuras e ranges desconhecidos limitam o GTO em MTT.', 'Use o equilíbrio como referência e ajuste pela confiança na leitura.', 'Todo exploit é explorável: avalie se o adversário ajusta.', 'Premissas explícitas valem mais que rótulos.'], refs: ['mit15-7', 'mit15-8', 'mit16-1', 'pluribus'],
    quiz: [
      { t: 'mc', c: 'Limites do GTO', q: 'Por que o ICM quebra a propriedade de soma zero entre dois jogadores que vão all-in?', o: ['Porque há rake || Não é o motivo.', '*Porque os demais ganham valor em prêmios com o confronto || O que um perde é maior do que o outro ganha.', 'Porque as cartas são aleatórias || Sempre são.', 'Porque o pote é grande || Irrelevante.'], w: 'Parte do valor vaza para quem ficou fora da mão.' },
      { t: 'mc', c: 'Ajuste', q: 'Você viu um vilão foldar a 3-bet 4 vezes em 5. Qual ajuste é o mais razoável?', o: ['3-bet com 100% || Amostra de 5 não sustenta.', '*Aumentar um pouco os blefes com as melhores candidatas || Ajuste proporcional à confiança.', 'Nenhum: só com 1.000 mãos || Descarta informação útil.', 'Parar de dar 3-bet || Direção errada.'], w: 'A evidência aponta uma direção; a amostra limita a intensidade.' },
      { t: 'tf', c: 'Exploração', a: true, q: 'A estratégia que maximiza o EV contra um adversário com erros grandes é, em geral, ela mesma explorável.', w: 'Melhor resposta costuma ser extrema (sempre blefar, nunca pagar) e pode ser punida por quem se adapta.', x: 'Não há contradição: explorar é aceitar esse risco.' }] });

  PA.exam('m9', [
    { t: 'num', c: 'Indiferença', q: 'River: pote 80, aposta 60. Que fração do range que vence blefes o defensor deve pagar no equilíbrio?', a: 57.1, tol: 1, u: '%', w: 'MDF com s = 0,75.', f: '$$\\frac{80}{140}=57{,}1\\%$$' },
    { t: 'mc', c: 'Melhor resposta', q: 'No jogo da clarividência (aposta de pote), o apostador blefa 80% das mãos ruins com 50% de mãos vencedoras. A melhor resposta do defensor é:', o: ['Pagar 50% || Essa é a do equilíbrio.', '*Pagar 100% || Blefes são 44% das apostas, acima de 33%.', 'Foldar 100% || Só se ele blefasse pouco.', 'Pagar 80% || Se pagar rende mais, pague sempre.'], w: 'Contra uma frequência errada, a melhor resposta é pura.', f: '$$\\frac{0{,}4}{0{,}5+0{,}4}=44{,}4\\%>33{,}3\\%$$' },
    { t: 'mc', c: 'Exploitability', q: 'Uma estratégia tem exploitability de 0,3% do pote. Isso significa que:', o: ['Ela perde 0,3% do pote contra qualquer um || Só contra a melhor resposta.', '*No pior caso, um adversário perfeito ganha 0,3% do pote a mais que o valor do jogo || Definição.', 'Ela ganha de 99,7% das pessoas || Não mede isso.', 'Ela blefa 0,3% || Confunde conceitos.'], w: 'É uma medida de pior caso.' },
    { t: 'tf', c: 'Equilíbrio e lucro', a: true, q: 'No poker heads-up, uma estratégia de equilíbrio pode ganhar dinheiro de adversários imperfeitos sem fazer nenhum ajuste.', w: 'Erros dominados (como pagar demais ou foldar demais em pontos não indiferentes) perdem EV contra ela.', x: 'Diferente de pedra-papel-tesoura, em que o equilíbrio nunca lucra.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
