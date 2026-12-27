(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm3', n: 3, lv: 1, title: 'Estrutura dos Torneios', short: 'Blinds, M, formatos, premiação e escolha de torneios.', intro: 'Antes da estratégia, o terreno: como a estrutura define a profundidade, o ritmo e o dinheiro. Dois torneios com o mesmo buy-in podem ser jogos completamente diferentes.', tools: ['stackbb', 'torneios-sim', 'roi', 'itm'] });
  PA.module({ id: 'm4', n: 4, lv: 1, title: 'Posições e Dinâmica de Mesa', short: 'De UTG ao BB: por que a cadeira vale fichas.', intro: 'A posição determina quanta informação você tem, quantas mãos pode jogar e quanto da sua equity vira fichas. Este módulo quantifica essa vantagem e percorre cada cadeira da mesa.', tools: ['ranges-pf', 'range-trainer', 'pushfold'] });

  PA.chapter({ id: 'blinds-m', m: 'm3', title: 'Blinds, antes, BB e a razão M', min: 16, lv: 1,
    goals: ['Medir profundidade em BB e em M, e saber quando cada medida é melhor.', 'Quantificar o efeito do ante sobre roubos e defesas.', 'Projetar seu stack ao longo dos níveis.'],
    body: String.raw`
Num torneio, 20.000 fichas não significam nada sozinhas. O que importa é quanto elas representam diante do que está em disputa.

::: def Duas medidas de profundidade
$$\text{Stack em BB}=\frac{\text{stack}}{BB}\qquad M=\frac{\text{stack}}{SB+BB+\text{antes}}$$
**BB** mede a profundidade para apostar (raises são múltiplos do BB). **M**, criado por Paul Magriel e popularizado por Dan Harrington, mede quantas voltas você sobrevive sem jogar e quanto seu stack cresce ao roubar um pote: $1/M$.
:::

A versão ajustada para mesas incompletas é $M_{ef}=M\cdot\frac{\text{jogadores}}{10}$: em mesa de 5, os blinds chegam duas vezes mais rápido.

| Stack | Sem ante | Com ante de 1 BB |
|---|---|---|
| 10 BB | M = 6,7 | M = 4 |
| 20 BB | M = 13,3 | M = 8 |
| 40 BB | M = 26,7 | M = 16 |

::: int BB ou M?
Hoje quase todos pensam em BB, porque ranges e sizings são descritos assim e o ante de 1 BB virou padrão. M continua útil para sentir a **urgência**: com M = 4, uma volta sem jogar custa 25% do stack.
:::

@tool stackbb

## O efeito do ante

Um raise para 2,2 BB que faz todos foldarem ganha 1,5 BB sem ante e 2,5 BB com ante. O alfa muda:
$$\frac{2{,}2}{2{,}2+1{,}5}=59{,}5\%\qquad\frac{2{,}2}{2{,}2+2{,}5}=46{,}8\%$$

O roubo precisa funcionar **13 pontos a menos**. Ao mesmo tempo, o BB recebe preço melhor: para pagar 1,2 num pote de 3,7 (sem ante) precisa de 24,5%; num pote de 4,7 (com ante), 20,3%. Os dois lados jogam mais mãos.

::: math Comparação no push/fold
No equilíbrio calculado com 10 BB, o botão empurra **32%** das mãos sem ante e **44%** com ante de 1 BB. Um terço a mais de mãos, só pelo dinheiro morto.
:::

::: src Big blind ante
O BBA simplifica a operação, mas concentra o custo: com 3 BB no BB, você paga 2 BB antes de ver as cartas. Com stacks muito curtos, agir **antes** de o BB chegar ganha importância.
:::

## Ritmo da estrutura

Duração dos níveis e crescimento dos blinds definem quanto jogo há. Uma métrica simples é a *velocidade*: quantos BB o **stack médio** terá em cada fase.
$$\text{stack médio em BB}=\frac{\text{fichas em jogo}}{\text{jogadores restantes}\cdot BB}$$

::: ex Projeção
1.000 entradas com 25.000 fichas: 25 milhões em jogo. Na bolha com 150 pagos, o stack médio é $25.000.000/151\approx165.500$. Se os blinds estiverem em 3.000/6.000, a média tem **28 BB**. Em um turbo no mesmo ponto, com blinds de 6.000/12.000, 14 BB. Quem só treina jogo de 100 BB está treinando para uma fase que mal existe.
:::

Zonas clássicas de Harrington, retomadas na aula 5 do MIT (2015):

| M | Nome na aula | Ideia central |
|---|---|---|
| < 2 | Dead zone | Quase sem fold equity: qualquer mão razoável, primeiro a entrar |
| 2 a 8 | Steal period | All-in ou fold |
| 8 a 12 | Steal / re-steal | Pode abrir e foldar; reshove é arma |
| 12 a 30 | Value betting zone | Há flop, turn e às vezes river |
| > 30 | Set mining zone | Implied odds importam |

::: warn Contexto histórico
As zonas vêm de uma época com antes individuais e poucos solvers. Servem como mapa, não como regra: hoje se abre com raise pequeno e fold até perto de 12 a 15 BB, e se dá reshove com 20 a 25.
:::

::: solved Exercício resolvido: esperar ou agir?
Blinds 1.000/2.000, BBA 2.000, mesa de 9, nível sobe para 1.500/3.000 em 9 mãos. Você tem 26.000 no UTG+1.

Agora: 13 BB, $M=5{,}2$. Na volta você paga 5.000 e, no novo nível, terá $21.000/3.000=7$ BB. Esperar transforma um stack com fold equity em um sem. Isso não autoriza empurrar 94o, mas mostra que foldar mãos marginais como A8s ou KJs em posição intermediária tem um custo real além do EV zero.
:::
`,
    links: ['stack-base|as faixas usadas no curso', 'very-short|decisões com M baixo', 'middle|quando os antes mudam o jogo'],
    sum: ['BB mede espaço para apostar; M mede urgência.', 'Ante de 1 BB reduz em cerca de 13 pontos os folds que um roubo precisa.', 'O stack médio em BB encolhe rápido: a maior parte das decisões importantes ocorre abaixo de 40 BB.', 'Zonas são mapas, não regras.'], refs: ['mit15-1', 'mit15-5', 'hoh', 'ninja'],
    quiz: [
      { t: 'num', c: 'Stack e M', q: 'Blinds 2.000/4.000, big blind ante de 4.000. Você tem 90.000. Qual o seu M?', a: 9, tol: .1, u: '', w: 'Cada volta custa 10.000.', f: '$$\\frac{90.000}{2.000+4.000+4.000}=9$$' },
      { t: 'mc', c: 'Efeito do ante', q: 'Por que o ante amplia o range de abertura **e** o de defesa do BB ao mesmo tempo?', o: ['Porque todos jogam pior || Não é sobre erros.', '*Porque o dinheiro morto melhora a recompensa de quem rouba e o preço de quem defende || O pote é maior para os dois, sem aumentar o risco de nenhum.', 'Porque o BB ganha de volta o ante ao defender || O ante já é do pote, qualquer que seja a decisão.', 'Só amplia o de abertura || O preço do BB cai de 24,5% para cerca de 20%.'], w: 'Dinheiro morto subsidia a ação de todos os que disputam o pote.' },
      { t: 'num', c: 'Roubo de blinds', q: 'Blinds 0,5/1, ante 1. Você abre para 2 BB no botão. Se receber 3-bet ou call você desiste (hipótese extrema). Com que frequência os blinds precisam foldar?', a: 44.44, tol: .8, u: '%', w: 'Arrisca 2 para ganhar 2,5.', f: '$$\\frac{2}{2+2{,}5}=44{,}4\\%$$' },
      { t: 'mc', c: 'Projeção de stack', q: 'Torneio com 500 entradas de 20.000 fichas. Restam 50 jogadores, blinds 4.000/8.000. Qual a profundidade média?', o: ['12,5 BB || Seriam 100.000 fichas de média.', '*25 BB || 10 milhões ÷ 50 = 200.000; ÷ 8.000 = 25.', '40 BB || Seriam 320.000 de média.', '20 BB || Confunde stack inicial com média.'], w: 'As fichas não somem: dividem-se entre menos pessoas.', f: '$$\\frac{500\\cdot20.000}{50\\cdot8.000}=25$$' }] });

  PA.chapter({ id: 'formatos', m: 'm3', title: 'Formatos de torneio e o que cada um pede', min: 18, lv: 1,
    goals: ['Diferenciar freezeout, re-entry, rebuy, PKO, mystery, satélite, turbo e shootout.', 'Antecipar os ajustes que cada formato exige.', 'Escolher formatos compatíveis com seu nível e sua banca.'],
    body: String.raw`
O formato altera três coisas: **quanto vale uma ficha**, **quanto tempo há** e **o que acontece quando você perde**.

## Segundo a possibilidade de voltar

| Formato | Regra | Consequência estratégica |
|---|---|---|
| **Freezeout** | Uma entrada só | Sem segunda chance; o field é menor e mais “limpo” |
| **Re-entry** | Eliminado, pode comprar nova entrada até certo nível | Seu custo médio real sobe; conte todas as balas no ROI |
| **Rebuy** | Recompra na mesma mesa se o stack cair abaixo do inicial | Fase inicial muito solta: fichas extras são baratas |
| **Add-on** | Compra única no fim do período | Quase sempre vantajosa se der mais fichas por real que o buy-in |

::: math O add-on vale a pena?
Longe da premiação, trate fichas linearmente. Se o buy-in de 10 dá 5.000 fichas e o add-on de 10 dá 10.000, cada ficha do add-on custa metade. Com 5.000 fichas suas, ir a 15.000 triplica sua fatia. Se o prêmio por ficha em jogo é cerca de $\frac{\text{prize pool}}{\text{fichas}}$, compre sempre que o custo por ficha for menor que esse valor médio.
:::

::: err Re-entry de graça
“Se perder, entro de novo” leva a all-ins de EV negativo. Se você joga pior por saber que pode voltar, está pagando duas vezes. A segunda bala deve passar no mesmo teste da primeira: há ROI com esse stack, neste nível de blinds, contra este field?
:::

## Segundo a velocidade

| Velocidade | Níveis online típicos | Profundidade média no meio | O que domina |
|---|---|---|---|
| Deepstack / regular | 10 a 20 min | 30 a 60 BB | Pós-flop, paciência |
| Turbo | 5 a 6 min | 15 a 30 BB | Pré-flop, reshove, ICM |
| Hyper-turbo | 2 a 3 min | 8 a 15 BB | Push/fold e ICM |

Turbos têm menos espaço para habilidade por torneio, mas permitem mais volume. Seu ROI cai, sua hora pode render mais.

## Segundo o prêmio

**Progressive Knockout (PKO).** Parte do buy-in vira prêmio por eliminação. Ao eliminar alguém, você recebe metade do bounty na hora e a outra metade se soma ao da sua cabeça. Fichas passam a ter um segundo uso: cobrir e eliminar. Veja [[pko|o capítulo de PKO]].

**Mystery Bounty.** Os bounties são sorteados e só começam a valer numa fase avançada (em geral, depois da premiação). Antes dela, joga-se quase como um torneio normal, com incentivo a chegar com fichas. Veja [[mystery|Mystery Bounty]].

**Satélite.** Várias vagas de valor igual. Fichas além do necessário para se classificar não valem nada. É o ambiente de ICM mais extremo. Veja [[satelites|satélites]].

**Shootout.** Cada mesa joga até restar um, que avança. Não há ICM entre mesas, e a habilidade em mesa curta e heads-up decide.

**Sit & Go.** Começa quando enche. De 6 a 180 jogadores. Excelente laboratório de bolha e push/fold, com variância menor.

**Winner takes all.** Só o campeão recebe: \$EV e cEV coincidem.

## Segundo o tamanho do field

Quanto maior o field, maior o primeiro prêmio e maior a variância. Num field de 5.000, um vencedor de 20% de ROI tem desvio de cerca de 9 buy-ins por torneio; em 180, de 4.

::: tip Escolha de grade (*game selection*)
Para quem está começando: fields de 50 a 500 jogadores, velocidade regular, freezeout ou PKO simples. Você chega mais vezes a mesas finais, onde está o aprendizado que vale dinheiro, e a banca aguenta.
:::

::: solved Exercício resolvido: comparando dois torneios
A: 10 + 1, field de 2.000, seu ROI estimado 25%, 5 horas quando vai longe, média de 1h30 por entrada. B: 10 + 1, turbo, field de 200, ROI de 12%, média de 40 min.

Lucro esperado por entrada: A 2,75; B 1,32. Por hora: A $2{,}75/1{,}5=1{,}83$; B $1{,}32/0{,}67=1{,}98$. O turbo empata por hora e tem variância muito menor. O melhor torneio depende do que limita você: banca, tempo ou número de mesas.
:::
`,
    links: ['pko|estratégia de bounty', 'satelites|estratégia de satélite', 'bankroll-base|banca por formato'],
    sum: ['O formato muda o valor da ficha, o tempo e o custo de perder.', 'Conte todas as re-entradas no custo.', 'Turbo reduz a vantagem por torneio e aumenta o volume possível.', 'Fields menores aceleram o aprendizado e reduzem variância.'], refs: ['mit15-5', 'mit16-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Formatos', q: 'Em um torneio re-entry de 50, você cai duas vezes e ganha 240 na terceira entrada. Qual o ROI do evento?', o: ['380% || Considera só a última entrada.', '*60% || Custo total de 150 e retorno de 240.', '140% || Usa duas entradas como custo.', '37,5% || Divide o lucro pelo prêmio.'], w: 'Todas as entradas são custo.', f: '$$\\frac{240-150}{150}=60\\%$$' },
      { t: 'mc', c: 'Formatos', q: 'Em qual formato foldar um par de ases pré-flop pode ser correto?', o: ['Hyper-turbo || Velocidade não muda o valor marginal das fichas a esse ponto.', 'PKO || O bounty incentiva calls.', '*Satélite, na bolha || Fichas extras não têm valor depois de garantir a vaga.', 'Winner takes all || Só fichas importam: AA é sempre jogado.'], w: 'Só quando ganhar fichas não acrescenta nada e perdê-las custa tudo. A aula 6 do MIT (2016) cita exatamente esse caso.' },
      { t: 'tf', c: 'Winner takes all', a: true, q: 'Em um torneio que paga somente o campeão, as decisões ótimas em cEV e em $EV coincidem (jogadores de mesma habilidade).', w: 'A chance de vencer é proporcional às fichas, então o valor é linear.', x: 'Marcar “falso” supõe que todo torneio tem pressão de ICM.' },
      { t: 'mc', c: 'Turbo', q: 'Comparado ao regular, o turbo do mesmo buy-in tende a:', o: ['ter ROI maior porque há mais all-ins || Mais all-ins com pouca vantagem reduzem o ROI.', '*ter ROI menor, mas permitir mais torneios por hora || A vantagem por torneio diminui com a profundidade.', 'ter menos importância do ICM || Mesas finais rasas são dominadas por ICM.', 'exigir mais jogo pós-flop || É o contrário.'], w: 'A escolha deve comparar lucro por hora e variância, não só ROI.' }] });

  PA.chapter({ id: 'premiacao', m: 'm3', title: 'Premiação, rake e onde está o dinheiro', min: 14, lv: 2,
    goals: ['Ler uma tabela de premiação e identificar os saltos relevantes.', 'Calcular o custo da taxa em ROI.', 'Entender por que jogar para o topo é diferente de jogar para o min-cash.'],
    body: String.raw`
## Do buy-in ao prêmio

Num torneio “10 + 1”, 10 vão ao prize pool e 1 é a taxa. O ROI do jogador médio, sem vantagem, é negativo:
$$ROI_{\text{médio}}=-\frac{\text{taxa}}{\text{buy-in total}}=-\frac{1}{11}=-9{,}1\%$$

Você precisa superar o field em 9,1% só para empatar. *Overlay* é o contrário: se a casa garante 10.000 e só entraram 8.500, os 1.500 de diferença são valor distribuído a todos.

## A forma da curva

@chart payout

A distribuição é muito concentrada. Numa estrutura como a do gráfico, os três primeiros recebem perto de um quarto do dinheiro e os nove da mesa final, cerca de 40%, enquanto a maioria dos premiados recebe só um pouco mais que o buy-in.

::: math Quanto do seu lucro vem do topo?
Suponha que você vença um torneio desses a cada 700 (em vez de 1.000) e tenha o resto da distribuição só um pouco acima da média. O 1º lugar paga 123 buy-ins. Só essa colocação acrescenta $123\cdot(\frac{1}{700}-\frac{1}{1000})=0{,}053$, ou mais de 5 pontos de ROI. Dobrar sua frequência de min-cash de 1,8 BI acrescentaria menos por esforço, e geralmente à custa de stack.
:::

::: err Jogar para o min-cash
Foldar durante 40 minutos para garantir 1,8 buy-in, chegando à premiação com 6 BB, troca uma pequena certeza por quase toda a chance de ganhar o dinheiro grande. Às vezes o ICM recomenda isso; na maioria, não.
:::

## Pay jumps

O salto entre duas posições só importa quando é grande em relação ao valor do **seu** stack. Do 45º para o 44º lugar: irrelevante. Do 10º para o 9º, quando a mesa final começa: moderado. Do 4º ao 1º: enorme. É por isso que o ICM pesa em dois lugares: na **bolha** (de zero para algo) e na **mesa final**.

## Estruturas planas e inclinadas

| Estrutura | Exemplo de prêmios (3 jogadores) | Efeito |
|---|---|---|
| Winner takes all | 100 / 0 / 0 | Sem ICM |
| Inclinada | 65 / 25 / 10 | ICM moderado |
| Típica de SnG | 50 / 30 / 20 | ICM alto |
| Satélite | 33 / 33 / 33 | ICM extremo |

Quanto mais plana, mais as fichas perdem valor marginal.

## Late registration

Entrar no fim do registro com stack inicial de 25 BB, quando a média é 60, significa começar com menos espaço para jogar. Em troca, uma parte do field já saiu e a premiação está mais próxima. Pelo ICM, um stack inicial comprado tarde pode valer até um pouco **mais** que o buy-in em torneios sem redução de stack; por outro lado, você abre mão das horas em que jogadores fracos distribuem fichas com stacks profundos.

::: solved Exercício resolvido: vale a pena o overlay?
Garantido de 5.000, buy-in 20 + 2, faltam 5 minutos e há 180 inscritos. Arrecadado: 3.600. Se entrarem mais 20, serão 4.000: overlay de 1.000 dividido por 200 = 5 por jogador. O jogador médio tem $EV=-2+5=+3$ por entrada de 22, ou +13,6% de ROI sem nenhuma vantagem técnica. Overlays são a forma mais simples de EV.
:::
`,
    links: ['icm-modelo|dar valor às fichas com base na premiação', 'metricas|ROI e intervalos', 'itm-mesa-final|jogar os saltos de prêmio'],
    sum: ['A taxa define o ROI do jogador médio: 10+1 é −9,1%.', 'O dinheiro está concentrado na mesa final.', 'ICM pesa onde o salto é grande em relação ao seu stack.', 'Quanto mais plana a premiação, maior a pressão do ICM.'], refs: ['mit15-5', 'levitt'],
    quiz: [
      { t: 'num', c: 'Rake', q: 'Num torneio 50 + 5, qual o ROI de um jogador sem vantagem?', a: -9.09, tol: .3, u: '%', w: 'Ele recupera em média 50 dos 55.', f: '$$-\\frac{5}{55}=-9{,}1\\%$$' },
      { t: 'mc', c: 'Estrutura de prêmios', q: 'Em qual estrutura com 3 restantes dobrar suas fichas aumenta **mais**, proporcionalmente, seu valor em prêmios?', o: ['40/35/25 || Quase plana: fichas rendem pouco.', '50/30/20 || Intermediária.', '*80/20/0 || Quanto mais concentrada no topo, mais perto da linearidade.', '33/33/33 || Fichas extras não valem nada.'], w: 'A linearidade perfeita é o winner takes all; quanto mais próximo dele, mais valem as fichas adicionais.' },
      { t: 'num', c: 'Overlay', q: 'Garantido 2.000, buy-in 10 + 1, 150 inscritos finais. Qual o EV, em dinheiro, de um jogador médio?', a: 2.33, tol: .05, u: '', w: 'Cada um recebe em média 2.000/150 = 13,33 e paga 11.', f: '$$13{,}33-11=+2{,}33$$' },
      { t: 'tf', c: 'Min-cash', a: false, q: 'Aumentar o ITM de 15% para 25% garante aumento do ROI.', w: 'Se o ITM sobe porque você folda e chega curto, sua frequência de primeiros lugares cai, e é ali que está o dinheiro.', x: '“Verdadeiro” trata todos os prêmios como iguais.' }] });

  PA.exam('m3', [
    { t: 'num', c: 'Stack e M', q: 'Mesa de 6 com M = 9. Qual o M efetivo?', a: 5.4, tol: .05, u: '', w: 'Os blinds giram mais rápido.', f: '$$9\\cdot\\frac{6}{10}=5{,}4$$' },
    { t: 'mc', c: 'Efeito do ante', q: 'Um ante de 1 BB passa a ser cobrado. Um open de 2,2 BB que antes ganhava 1,5 BB agora ganha 2,5. A frequência de folds necessária para lucro imediato:', o: ['sobe de 46,8% para 59,5% || Invertido.', '*cai de 59,5% para 46,8% || 2,2/3,7 contra 2,2/4,7.', 'não muda || Muda porque a recompensa mudou.', 'cai pela metade || Cai cerca de 13 pontos.'], w: 'Alfa = risco ÷ (risco + recompensa).' },
    { t: 'mc', c: 'Escolha de torneio', q: 'Um jogador tem 60 buy-ins de banca, ROI estimado de 15% e dificuldade em tolerar downswings. Qual grade combina melhor?', o: ['Um torneio diário de 5.000 jogadores || Desvio de cerca de 9 BI: banca insuficiente.', '*Vários torneios de 45 a 180 jogadores || Desvio de 3 a 4 BI, aprendizado frequente de mesa final.', 'Hyper-turbos de field gigante || Vantagem mínima e variância máxima.', 'Subir de buy-in para compensar o tempo || Reduz a banca em buy-ins.'], w: 'Fields menores reduzem o desvio-padrão e a banca necessária.' },
    { t: 'tf', c: 'Pay jump', a: true, q: 'O mesmo salto de prêmio de 100 pode ser irrelevante para o chip leader e decisivo para um stack de 4 BB.', w: 'O salto importa em proporção ao valor do stack e à chance de ele ser afetado pela próxima eliminação.', x: 'Marcar “falso” ignora que o ICM é individual.' }]);

  /* ---------------- posições ---------------- */
  PA.chapter({ id: 'posicoes', m: 'm4', title: 'As cadeiras da mesa: nomes e ordem', min: 12, lv: 1,
    goals: ['Nomear todas as posições em mesas de 9, 8 e 6 jogadores.', 'Descrever uma posição pelo que importa: quantos jogadores ainda agem.', 'Traduzir material de 6-max para 9-max e vice-versa.'],
    body: String.raw`
Posições são contadas **a partir do botão**, para trás. O nome é menos importante que duas perguntas: quantos jogadores agem depois de mim **pré-flop**, e quem terá posição sobre mim **depois do flop**.

| Mesa de 9 | Sigla | Jogadores por agir pré-flop | Grupo |
|---|---|---|---|
| Under the Gun | UTG | 8 | Inicial (EP) |
| UTG+1 | UTG+1 | 7 | Inicial |
| UTG+2 | UTG+2 (ou MP) | 6 | Inicial/média |
| Lojack | LJ | 5 | Média (MP) |
| Hijack | HJ | 4 | Média |
| Cutoff | CO | 3 | Final (LP) |
| Botão | BTN | 2 | Final |
| Small blind | SB | 1 | Blinds |
| Big blind | BB | 0 | Blinds |

## Mesas menores

Retire as posições **do início**. Uma mesa de 6 tem LJ, HJ, CO, BTN, SB, BB. Muitas pessoas chamam o LJ de “UTG” em 6-max, e isso causa confusão: *UTG em 6-max é o LJ de uma mesa de 9*, com 5 jogadores por agir, e abre como tal.

| Mesa | Posições |
|---|---|
| 9-max / full ring | UTG, UTG+1, UTG+2, LJ, HJ, CO, BTN, SB, BB |
| 8-max | UTG, UTG+1, LJ, HJ, CO, BTN, SB, BB |
| 6-max | LJ, HJ, CO, BTN, SB, BB |
| 4 jogadores | CO, BTN, SB, BB |
| 3 jogadores | BTN, SB, BB |
| Heads-up | BTN/SB, BB |

::: tip Regra prática
Se todos foldaram até o CO, não importa se a mesa tem 6 ou 9: a decisão do CO é quase a mesma. Os foldes anteriores mudam levemente a distribuição de cartas (*bunching*), um efeito pequeno que quase sempre se ignora.
:::

Em torneios, o número de jogadores oscila: mesas quebram, jogadores caem, mesas finais encolhem. Pensar em “jogadores por agir” evita reaprender ranges a cada mudança.

## Por que o número de jogadores atrás importa

Se cada adversário tem 5% de chance de receber uma mão do top 5%, a chance de **ninguém** ter é $0{,}95^n$:

@chart realiz

Do UTG, uma em cada três vezes alguém atrás tem mão muito forte; do botão, uma em cada dez. A mesma mão muda de valor sem mudar de cartas.

## Posição relativa

Além da posição absoluta, conta quem está sentado onde:
- Queira **recreativos e jogadores previsíveis à sua direita**: você age depois deles.
- Agressivos competentes à sua esquerda encolhem seu range de abertura.
- Stacks de 15 a 25 BB à esquerda reduzem aberturas leves, porque dão reshove.
- Em pote multiway, a posição em relação ao **agressor** define se você estará espremido entre a aposta e quem ainda age.

::: solved Exercício resolvido: o mesmo A9s
[As 9s], 40 BB. UTG em mesa de 9, UTG em 6-max e CO em 6-max. Quantos agem depois? 8, 5 e 3. Nos exemplos didáticos deste curso, A9s está dentro do range em todas as três, mas A9o só entra a partir do HJ. A primeira pergunta nunca é “A9s é boa?”, e sim “quantos ainda agem?”.
:::
`,
    links: ['valor-posicao|quanto vale agir por último', 'rfi|ranges de abertura por posição', 'itm-mesa-final|mesas que encolhem'],
    sum: ['Nomeie posições pela distância até o botão.', 'UTG em 6-max equivale ao LJ em 9-max.', 'O dado decisivo é quantos jogadores ainda agem.', 'Posição relativa a recreativos e a stacks de reshove também conta.'], refs: ['mit16-1', 'mit15-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Nomes das posições', q: 'Um chart de 6-max indica o range do “UTG”. Em uma mesa de 9, a qual posição ele corresponde?', o: ['UTG || Em 9-max há 8 jogadores atrás, não 5.', 'UTG+2 || Tem 6 atrás.', '*LJ || Cinco jogadores por agir nas duas mesas.', 'HJ || Tem 4 atrás.'], w: 'Compare o número de jogadores por agir.' },
      { t: 'num', c: 'Jogadores por agir', q: 'Usando a aproximação independente, qual a chance de pelo menos um dos 5 jogadores atrás do LJ ter uma mão do top 5%?', a: 22.6, tol: .8, u: '%', w: 'Complementar de ninguém ter.', f: '$$1-0{,}95^5=22{,}6\\%$$' },
      { t: 'mc', c: 'Posição relativa', q: 'Você pode escolher seu assento. À mesa há um maníaco com muitas fichas. Em geral, onde quer sentar?', o: ['À direita dele, para ele agir depois || Você tomaria raises sem saber.', '*À esquerda dele, para agir depois de ver o que ele faz || Você isola, paga ou folda com informação.', 'De frente || Indiferente quanto à ordem de ação.', 'Tanto faz || A ordem de ação é o principal fator.'], w: 'O dinheiro e a informação fluem no sentido do botão: queira os imprevisíveis agindo antes de você.' },
      { t: 'tf', c: 'Mesas curtas', a: true, q: 'Se todos foldaram até o botão, o range de abertura ideal é praticamente o mesmo numa mesa de 9 e numa de 5 jogadores.', w: 'Restam SB e BB nos dois casos. O bunching altera pouco.', x: '“Falso” atribui importância aos jogadores que já saíram da mão.' }] });

  PA.chapter({ id: 'valor-posicao', m: 'm4', title: 'Por que a posição vale fichas', min: 18, lv: 2,
    goals: ['Listar os mecanismos pelos quais a posição gera EV.', 'Quantificar o efeito em um exemplo resolvido.', 'Ajustar frequência de abertura, defesa e tamanho de aposta à posição.'],
    body: String.raw`
::: def Vantagem posicional
Agir **depois** do adversário em todas as streets pós-flop (*in position*, IP). Quem age antes está *out of position* (OOP).
:::

## Cinco mecanismos

1. **Informação.** Você decide sabendo o que ele fez. O check dele já elimina parte das mãos fortes.
2. **Controle do pote.** Só o IP pode fechar a rodada com um check. O OOP que dá check sempre reabre a possibilidade de uma aposta.
3. **Cartas grátis.** Com um draw, IP pode dar check e ver a próxima carta de graça.
4. **Realização de equity.** O IP chega ao showdown mais vezes com mãos médias.
5. **Eficiência de valor e blefe.** No river, o IP aposta sabendo que o outro mostrou fraqueza; o OOP precisa escolher entre apostar no escuro e arriscar check-check.

## Um exemplo que isola o efeito

Pote 1, aposta possível 1, uma street. Um jogador tem sempre [Kd Ks], o outro tem metade ases, metade damas (AA vence, QQ perde). Quem tem AA/QQ sabe onde está.

::: math KK em posição ou fora
Quem tem o range polarizado aposta AA sempre e blefa metade de QQ (razão 1:2 para aposta de pote). KK paga metade das vezes. O valor do jogo é o mesmo para KK dentro ou fora de posição **enquanto KK nunca aposta**.

Agora dê a KK um range misto e ao rival mãos médias: o IP ganha a opção de apostar valor fino quando o OOP dá check, sem risco de enfrentar uma aposta. Essa opção extra é o que a posição vende. O [[river|solver de river]] da plataforma permite inverter ranges e ver o EV mudar.
:::

## O que os dados de jogo mostram

Em qualquer banco de mãos grande, o botão é a cadeira mais lucrativa e o big blind, a que mais perde. O BB perde porque paga 1 BB (ou 2, com ante) sem escolher; seu objetivo não é lucrar, e sim **perder menos** que o valor do blind.

::: err “Perco no BB, então vou jogar menos mãos no BB”
Foldar sempre custa 100 bb/100 sem ante, 200 com ante. Uma defesa que perca 40 bb/100 é um enorme sucesso. Compare com foldar, não com zero.
:::

## Ajustes concretos

| Decisão | Em posição | Fora de posição |
|---|---|---|
| Range para pagar um raise | Mais largo, com suited e pares | Mais estreito; prefira 3-bet ou fold (exceto no BB) |
| 3-bet | Pode ser polarizada e menor (cerca de 3x) | Mais linear e maior (cerca de 4x) |
| C-bet | Mais frequente, tamanhos pequenos funcionam | Menos frequente, mais checks fortes |
| Mão média no flop | Check para controlar | Check-call, com cuidado |
| Draws | Podem pagar ou aumentar; carta grátis é possível | Check-raise ganha valor |
| Stack curto | A vantagem encolhe | O prejuízo encolhe |

::: int Posição vale mais quando há mais decisões
Com 100 BB há três streets de apostas. Com 12 BB e all-in pré-flop, não há nenhuma, e a posição pós-flop vale zero. Por isso, com stacks muito curtos, o SB empurra **mais** que o BTN: tem só um adversário para vencer e a falta de posição deixou de custar. No equilíbrio com 10 BB: BTN 44%, SB 74%.
:::

## Decisão correta e incorreta

::: ok [Kc Jc] no BTN contra open do CO, 60 BB
Call ou 3-bet ocasional. Você verá o flop agindo por último, com uma mão que faz pares altos, flushes e sequências.
:::

::: no [Kc Jc] no SB contra o mesmo open, call
Fora de posição em todas as streets, com o BB ainda por agir (pode dar squeeze) e recebendo preço pior que o do BB. 3-bet ou fold costumam ser melhores.
:::

::: solved Exercício resolvido: o preço da posição
Você estima realizar 95% da equity em posição e 70% fora, com a mesma mão de 42% num pote de 6 BB, pagando 1,5 BB.

IP: $0{,}95\cdot0{,}42\cdot6-1{,}5=+0{,}89$. OOP: $0{,}70\cdot0{,}42\cdot6-1{,}5=+0{,}26$. A diferença de 0,63 BB por mão é maior que o lucro médio de um profissional por mão. Os fatores são ilustrativos, mas a ordem de grandeza mostra por que a posição domina a seleção de mãos.
:::
`,
    links: ['equity|fator de realização', 'cbet|apostar com e sem posição', 'pos-blinds|jogar bem fora de posição'],
    sum: ['Posição é informação, controle do pote, carta grátis e realização de equity.', 'Seu valor cresce com o número de decisões restantes, isto é, com a profundidade.', 'No BB, compare sua perda com a de foldar sempre.', 'Fora de posição: ranges mais fortes, 3-bets maiores, mais check-raise.'], refs: ['mit16-1', 'mit15-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Valor da posição', q: 'Qual ação é **exclusiva** de quem está em posição numa rodada pós-flop heads-up?', o: ['Dar check-raise || Quem está fora de posição é que dá check-raise.', '*Encerrar a rodada com um check || O check do OOP sempre deixa a ação aberta.', 'Apostar valor fino || Ambos podem.', 'Pagar uma aposta || Ambos podem.'], w: 'Fechar a ação de graça é o que permite cartas grátis e showdowns baratos.' },
      { t: 'mc', c: 'Posição e profundidade', q: 'Por que o SB empurra all-in mais mãos que o BTN com 10 BB?', o: ['Porque a posição do SB é melhor || Pós-flop é a pior.', '*Porque só há um adversário para passar e, em all-in, a posição pós-flop não importa || Resta só a fold equity contra um jogador.', 'Porque já investiu meio blind e está comprometido || Isso reduz o risco em 0,5 BB, um efeito menor.', 'É um erro comum: deveria empurrar menos || O equilíbrio calculado dá 74% contra 44%.'], w: 'Sem streets futuras, a desvantagem posicional some.' },
      { t: 'num', c: 'Perda no BB', q: 'Com big blind ante de 1 BB, quanto perde por 100 mãos, em BB, quem folda todas as mãos no big blind?', a: 200, tol: 0, u: 'BB/100', w: 'Perde o blind e o ante em cada mão.', f: '$$100\\cdot(1+1)=200$$' },
      { t: 'mc', c: 'Ajustes por posição', q: 'Contra um open do CO, por que a 3-bet do SB costuma ser maior que a do BTN?', o: ['Para mostrar mais força || Consequência, não motivo.', '*Para piorar o preço de quem terá posição durante toda a mão || O vilão em posição realiza mais equity e precisa pagar mais por isso.', 'Porque o SB já tem fichas no pote || Isso reduz seu custo, mas não justifica o tamanho.', 'Não deveria ser maior || É prática teórica bem estabelecida.'], w: 'Fora de posição, você quer mais folds e potes com SPR menor.' }] });

  PA.chapter({ id: 'pos-iniciais', m: 'm4', title: 'Posições iniciais e médias: UTG a HJ', min: 20, lv: 2,
    goals: ['Construir ranges de abertura de UTG a HJ e justificar cada grupo de mãos.', 'Responder a 3-bets, limpers e raises anteriores nessas posições.', 'Adaptar os ranges a 100, 40 e 25 BB e à fase do torneio.'],
    body: String.raw`
O que essas posições têm em comum: muita gente por agir e grande chance de jogar **fora de posição** contra BTN e CO. O range compensa isso com força.

## UTG

**Objetivo estratégico:** abrir um range que aguenta 3-bets e que tem mãos fortes em boards altos.

@range UTG/100

- **Valor:** AA–TT, AK, AQ. Mãos que querem dinheiro no pote pré-flop ou em flops favoráveis.
- **Especulativas:** 66–99, suited broadways, T9s. Entram porque fazem mãos disfarçadas e mantêm o range presente em boards médios.
- **Ausentes de propósito:** ATo, KJo, QJo. Parecem fortes, mas são dominadas justamente pelos ranges que continuam contra UTG.
- **“Blefes”:** A5s–A3s. Têm blocker de ás, fazem flush ao nuts e são os melhores candidatos a 4-bet blefe.

**Contra 3-bet (100 BB):** continue com cerca de um terço a metade do range. 4-bet com QQ+, AK e poucos A5s; pague com JJ–99, AQs, AJs, KQs; folde o resto. Contra 3-bet de jogador apertado, JJ e AQs já são decisões difíceis.

**Contra limper anterior:** em UTG não há. **Contra raise anterior** (você no UTG+1, por exemplo): aperte muito. Há um range de 13% na sua frente e seis jogadores atrás. 3-bet com QQ+ e AK, call com JJ–99, AQs, AKo às vezes, e folde AJo e KQo sem remorso.

## UTG+1 e UTG+2

A cada posição entram cerca de 1,5 a 2 pontos percentuais de mãos: um par a menos de corte (55, 44), K9s e Q9s, conectadas (98s, 87s), ATo no UTG+2. A lógica não muda, só o número de adversários.

## Lojack

@range LJ/40

Transição para a posição média. Entram KJo, QJo e quase todos os Ax suited. É a primeira posição da mesa de 6. **Objetivo:** abrir o bastante para pressionar os blinds sem virar alvo fácil do BTN e do CO.

## Hijack

@range HJ/40

Quatro por agir. Começa o roubo de verdade: 65s–76s, K6s+, A9o, KTo. **Contra 3-bet do BTN:** o range deste ao dar 3-bet contra HJ é mais largo, então defenda mais (99+, AJs+, KQs, AQo em call; A5s, KJs em 4-bet ocasional).

**Contra limpers** (de LJ para trás): isole com 3 BB + 1 BB por limper usando mãos que dominam o range deles: ATo+, KJo+, pares médios, suited broadways. Detalhes em [[limp-iso|limp e isolation]].

## Ajustes por profundidade

| Posição | 100 BB | 40 BB | 25 BB | 12 BB (all-in, calculado) |
|---|---|---|---|---|
| UTG | 13,1% | 12,8% | 11,8% | 12,5% |
| UTG+1 | 14,5% | 13,6% | 12,5% | 14,6% |
| UTG+2 | 16,7% | 15,7% | 14,3% | 16,6% |
| LJ | 19,9% | 18,9% | 17,5% | 20,3% |
| HJ | 25,8% | 22,9% | 21,0% | 25,9% |

A porcentagem muda pouco; a **composição** muda muito. De 100 para 25 BB saem 66–55 e conectadas baixas; ficam ases e broadways. Com 12 BB, os pares pequenos **voltam**, agora como all-in: 33 é ruim para ver flop e bom para disputar cinco cartas.

::: src Origem dos números
100, 40 e 25 BB: exemplos didáticos deste curso, com ante. 12 BB: equilíbrio push/fold calculado pela plataforma (cEV, stacks iguais, ante de 1 BB).
:::

## Ajustes por fase

- **Início:** siga a base; valorize pares e suited contra recreativos que pagam demais depois do flop.
- **Meio, com antes:** o UTG não alarga muito; quem alarga é CO e BTN.
- **Bolha:** se você cobre a mesa, abra mais; se é stack médio com big stacks atrás, corte a parte de baixo. Todas as suas aberturas podem enfrentar um all-in com prêmio em jogo.
- **Mesa final:** cada fold de quem está atrás muda; conte stacks de reshove (12 a 25 BB) antes de abrir A3s.

::: err Abrir AJo de UTG porque “está sem jogo há uma hora”
Em mesa de 9 e 40 BB, AJo é a fronteira. A paciência não é virtude moral, é EV: mãos dominadas em posição inicial perdem mais que o custo dos blinds.
:::

::: solved Exercício resolvido: open do UTG vale quanto?
UTG abre 2,2 BB com 13% das mãos. Suponha que todos foldem 45% das vezes. Só os folds dão $0{,}45\cdot2{,}5=+1{,}13$ BB. Nas outras 55%, se a mão média do range perder 1 BB em relação ao investido, o total é $1{,}13-0{,}55=+0{,}58$ BB. Agora troque por uma mão como KJo, que perde 2,2 BB em média quando há ação: $1{,}13-1{,}21=-0{,}08$. O open passa de lucrativo a perdedor **pelo desempenho quando há ação**, não pelos folds.
:::
`,
    links: ['rfi|teoria da abertura', 'tresbet|responder a 3-bets', 'bolha|pressão nas aberturas'],
    sum: ['Ranges iniciais são fortes porque enfrentam muitos jogadores, muitas vezes fora de posição.', 'Offsuit médias (KJo, QJo, ATo) são as primeiras a sair.', 'Com menos stack, a composição muda mais que a porcentagem.', 'Conte stacks de reshove atrás antes de abrir a parte de baixo do range.'], refs: ['mit16-1', 'ninja', 'mit15-5'],
    quiz: [
      { t: 'ms', c: 'Identificação de range', q: 'UTG, mesa de 9, 100 BB, com ante. Quais destas mãos fazem parte do range didático de abertura?', o: ['*AJo || Fronteira offsuit do range.', 'KJo || Dominada por AK, KQ e AJ.', '*A4s || Blocker de ás e flush ao nuts.', '*KTs || Suited broadway.', '55 || Fora em UTG; entra a partir do UTG+1.', '98s || Entra a partir do UTG+1.', '*TT || Valor.'], w: 'O corte offsuit é AJo/KQo; suited vai mais fundo.' },
      { t: 'mc', c: 'Ajuste por stack', q: 'De 100 para 25 BB, qual mão perde **mais** valor como open de UTG+2?', o: ['ATo || Mantém valor por equity bruta.', 'KQo || Continua dentro.', '*44 || Dependia de set mining, que exige stack.', 'AQs || Sobe de valor relativo.'], w: 'Implied odds encolhem com o stack.' },
      { t: 'mc', c: 'Contra raise anterior', q: 'UTG apertado abre. Você está no UTG+1 com [Ah Jd], 50 BB. O melhor é:', o: ['Pagar: AJ é uma boa mão || Dominada por AK, AQ e pares altos, com sete jogadores atrás.', '3-bet para isolar || Vira blefe contra um range que quase não folda.', '*Foldar || Equity bruta de 48% contra um range de 13%, difícil de realizar com sete jogadores por agir.', 'All-in || Risco enorme contra range forte.'], w: 'Duas aberturas iniciais seguidas significam ranges fortes dos dois lados.' },
      { t: 'mc', c: 'Ajuste por fase', q: 'Bolha. Você é o 5º em fichas da mesa (28 BB) e os dois à sua esquerda têm 70 e 60 BB. Como ajusta suas aberturas no LJ?', o: ['Abre mais, porque todos estão apertados || Os que cobrem você não estão.', '*Abre menos na parte de baixo do range || Um reraise deles coloca seu torneio em risco com custo de ICM alto.', 'Não muda || O ICM altera o custo de cada open que enfrenta all-in.', 'Só joga all-in || 28 BB é muito para open-shove.'], w: 'O problema não são os blinds, e sim quem pode reaumentar e o que você faria em seguida.' }] });

  PA.chapter({ id: 'pos-finais', m: 'm4', title: 'Cutoff e botão: onde se ganha o torneio', min: 18, lv: 2,
    goals: ['Abrir os ranges certos no CO e no BTN e explicar cada expansão.', 'Defender contra 3-bets e isolar limpers em posição.', 'Ajustar o roubo aos stacks e tendências dos blinds.'],
    body: String.raw`
## Cutoff

@range CO/100

Três jogadores por agir, e só um (o BTN) terá posição sobre você. **Objetivo:** roubar com frequência e, quando pago pelos blinds, jogar em posição.

- **Valor:** 88+, ATs+, KQs, AJo+.
- **Especulativas:** todos os pares, conectadas até 54s, gappers suited (86s, 75s).
- **Roubo com blocker:** A7o–A9o, A5o, K9o.
- **Variável-chave:** o jogador do botão. Se ele dá muitas 3-bets ou paga muito, você se comporta mais como HJ. Se é passivo, mais como BTN.

## Botão

@range BTN/100

**Objetivo:** participar de quase metade das mãos em que todos foldam. Você tem posição garantida.

A conta que sustenta isso: open de 2,3 BB contra 2,5 BB mortos precisa de $\frac{2{,}3}{4{,}8}=48\%$ de folds para lucrar **sem ver o flop**. Se os blinds foldam 50%, qualquer mão com alguma jogabilidade lucra.

::: int Por que não abrir 100% então?
Porque os folds deles não são fixos (blinds que percebem respondem com 3-bets) e porque mãos como [9c 2d], quando pagas, perdem mais do que os folds rendem. O corte vem do ponto em que o prejuízo com ação supera $f\cdot2{,}5$.
:::

## Defender contra 3-bet

Você abriu 2,3 e o BB deu 3-bet para 10, com 100 BB. Pote: $2{,}3+10+0{,}5+1=13{,}8$. Faltam 7,7: preço $\frac{7{,}7}{21{,}5}=35{,}8\%$, em posição.

- O BB arrisca 9 para ganhar $2{,}3+0{,}5+1+1=4{,}8$: um blefe puro precisa de $\frac{9}{13{,}8}=65\%$ de folds. Para não dar lucro automático, o BTN precisa continuar com cerca de 35% do seu range de abertura.
- 4-bet: QQ+, AK e blefes com A5s–A4s, K9s ou KTo ocasionais.
- Call: pares médios, suited broadways, AQo, conectadas melhores.

Com 25 BB, a resposta vira uma decisão de all-in: veja o gráfico abaixo, calculado para um reshove do BB.

@range btnv3b-25

## Contra limpers e raises anteriores

- **Limper fraco no meio:** isole com um range bem mais largo que o usual. Você terá posição e iniciativa contra uma mão média ou fraca.
- **Open do CO:** 3-bet polarizada com 100 BB, call com mãos que flopam bem, reshove com 25 BB. Veja [[tresbet|3-bet]].
- **Open do UTG:** respeite. O BTN deve pagar mais que dar 3-bet: 99–22, suited broadways e Ax suited; 3-bet com QQ+, AK.

## Ajustes por stack dos blinds

| Situação | Ajuste |
|---|---|
| BB com 8 a 12 BB | Só abra mãos com as quais pagaria o all-in, ou empurre direto |
| BB com 15 a 25 BB | Zona de reshove: corte lixo offsuit, mantenha ases e broadways |
| BB com 40 BB ou mais, passivo | Abra 50% ou mais |
| BB agressivo em 3-bet | Reduza a parte de baixo; prepare 4-bets com blocker |
| Bolha, blinds com stacks médios | Se você os cobre, abra quase tudo |

::: ex Shove do BTN no equilíbrio
Com ante de 1 BB: 15 BB → 36% das mãos; 12 → 40%; 10 → 44%; 8 → 47%; 6 → 52%. O range de all-in com 10 BB inclui todos os ases e pares, K5o+, Q9o+, J9o+ e suited até 54s.
:::

@tool pushfold s=10,10,10 a=1

::: no Botão com [Jd 4c], BB de 9 BB que defende muito, open de 2 BB
Ele vai all-in, você folda, e perdeu 2 BB por nada. Contra esse stack, J4o é fold ou, dependendo do seu próprio stack, all-in direto.
:::

::: solved Exercício resolvido: o CO deve ajustar?
O BTN dá 3-bet em 14% e os blinds foldam 70% cada. Probabilidade de o open do CO ganhar na hora: $(1-0{,}14-\text{calls do BTN})\cdot0{,}7\cdot0{,}7$. Se o BTN paga outros 10%: $0{,}76\cdot0{,}49=37\%$. Abaixo dos 47% necessários para lucro imediato. As mãos do CO precisam lucrar também com ação: corte A7o, K9o e as piores suited. Se o BTN só interferisse em 8% das vezes: $0{,}92\cdot0{,}49=45\%$, e as mãos marginais voltam a ser boas.
:::
`,
    links: ['steal|roubo e reroubo em profundidade', 'tresbet|3-bets em posição', 'short|reshove com 15 a 40 BB'],
    sum: ['O CO depende do BTN; o BTN depende dos blinds.', 'Um open de 2,3 BB com ante precisa de cerca de 48% de folds para lucro imediato.', 'Contra blinds de 15 a 25 BB, abra mãos que suportam um reshove.', 'Em posição, isole limpers com range bem mais largo.'], refs: ['mit16-1', 'mit16-3', 'ninja'],
    quiz: [
      { t: 'num', c: 'Roubo de blinds', q: 'BTN abre 2,1 BB com blinds 0,5/1 e ante de 1. Quantos folds combinados precisa para lucro imediato?', a: 45.65, tol: .8, u: '%', w: 'Risco 2,1; recompensa 2,5.', f: '$$\\frac{2{,}1}{4{,}6}=45{,}7\\%$$' },
      { t: 'mc', c: 'Ajuste por stack', q: 'Você está no BTN com [Qh 5h] e 35 BB. O SB tem 30 BB e o BB, 14 BB e dá reshove com frequência. A melhor decisão é:', o: ['Abrir 2,2 e pagar o all-in || Q5s não tem equity para o preço contra o range de reshove.', 'Abrir 2,2 e foldar ao all-in || Queima 2,2 BB numa situação em que o BB reage muito.', '*Foldar || É a parte de baixo do range, exatamente a que se corta contra stacks de reshove.', 'Empurrar 35 BB || Risco enorme para 2,5 BB.'], w: 'Contra stacks de 12 a 25 BB que reagem, o range de abertura perde as mãos que abririam e foldariam.' },
      { t: 'mc', c: 'Defesa contra 3-bet', q: 'BTN abre 2,3; BB dá 3-bet para 10. Se o BTN foldar 75% do range de abertura, o BB:', o: ['Está em equilíbrio || O blefe precisa de só 65%.', '*Lucra dando 3-bet com quaisquer duas cartas || 75% > 65%.', 'Perde dinheiro com blefes || Seria com menos de 65% de folds.', 'Precisa de mãos fortes para lucrar || Não quando há folds em excesso.'], w: 'Compare folds reais com alfa.', f: '$$\\alpha=\\frac{9}{9+4{,}8}=65{,}2\\%$$' },
      { t: 'ms', c: 'Identificação de range', q: 'BTN, 100 BB, todos foldaram. Marque as mãos do range didático de abertura.', o: ['*A2o || Todos os ases entram.', '*Q4s || Todas as damas suited entram.', 'J4o || Offsuit sem conexão.', '*98o || Conectada, no limite.', '*53s || Gapper suited.', 'K5o || O corte é K7o.', '93s || Desconectada demais.'], w: 'O botão abre perto de 49% neste exemplo; as offsuit sem conexão continuam fora.' }] });

  PA.chapter({ id: 'pos-blinds', m: 'm4', title: 'Small blind e big blind: jogar fora de posição', min: 18, lv: 2,
    goals: ['Definir objetivos realistas para SB e BB.', 'Escolher entre limp, raise, 3-bet, call e fold em cada blind.', 'Usar o preço para defender o BB sem exagerar.'],
    body: String.raw`
## Small blind

**A pior cadeira.** Fora de posição contra todos, com meio blind investido que tenta você a pagar demais.

**Quando todos foldam até você** (SB contra BB): com ante, há 2,5 BB no meio e um só adversário. O SB joga a maioria das mãos, mas divide entre **limp** e **raise**.

@range sb-100

- **Raise:** mãos de valor e mãos ruins com blocker que não querem ver flop.
- **Limp:** mãos médias que perderiam valor num pote grande fora de posição. Limps bem construídos incluem algumas mãos fortes, para que o BB não ataque todo limp.

::: src As fontes divergem
A aula 1 do MIT (2016) ensina “nunca limpe”: é a orientação certa para iniciantes e para todas as **outras** posições. Estudos com solvers a partir do fim dos anos 2010 mostraram que, no SB contra BB com ante, uma estratégia com muitos limps é forte. Se você está começando, use raise ou fold no SB e perde pouco.
:::

**Quando há raise antes:** o SB não fecha a ação, terá a pior posição e recebe preço inferior ao do BB. A estratégia simples e sólida é **3-bet ou fold**, com poucos calls quando o BB é passivo.

@range 3sbvbtn-40

## Big blind

**A melhor oferta da mesa.** Você já pagou 1 BB, fecha a ação e recebe desconto.

::: math O preço do BB
Contra open de $r$ BB, com SB foldado e ante de 1: custo $r-1$; pote antes do call $r+0{,}5+1+1$.
| Open | Falta pagar | Equity mínima |
|---|---|---|
| 2,0 BB | 1,0 | 18,2% |
| 2,2 | 1,2 | 20,3% |
| 2,5 | 1,5 | 23,1% |
| 3,0 | 2,0 | 26,7% |
| 4,0 | 3,0 | 31,6% |
:::

Quase toda mão tem mais de 25% de equity bruta contra um range de botão. O filtro real é a **realização**: suited realizam mais, offsuit desconectadas menos.

@range bbvbtn-100

### Defender contra quem?

| Contra | Defesa aproximada (100 a 40 BB) | Por quê |
|---|---|---|
| UTG | 20 a 25% | Range forte, muitas mãos suas dominadas |
| CO | 35 a 45% | Intermediário |
| BTN | 45 a 60% | Range largo |
| SB (raise) | 50 a 65%, **em posição** | Você age depois |

Com min-raise e ante, solvers defendem ainda mais que isso. Comece pela faixa de baixo: a parte marginal exige bom jogo pós-flop para render.

### 3-bet ou call no BB

- **Fundo (60 BB ou mais):** 3-bet polarizada contra posições finais: valor (TT+, AJs+, KQs, AQo+) e blefes com suited medianas e blocker. O resto paga.
- **15 a 30 BB:** o **reshove** entra em cena com pares médios, Ax e KQ. Veja [[steal|reroubo]].
- **Menos de 12 BB:** all-in ou fold na maior parte; com preço bom contra min-raise, alguns calls ainda são corretos.

## Jogar o flop fora de posição

1. Dê check com quase todo o range para o agressor.
2. Folde o que não tem par, draw nem backdoors relevantes.
3. Pague com pares médios e draws; dê check-raise com dois pares ou melhor e draws fortes.
4. Não tente ganhar todo pote. O BB vive de perder pouco na maioria e ganhar muito em alguns.

::: err O meio blind do SB
“Já coloquei metade.” Os 0,5 BB pertencem ao pote. Completar com [Jc 5d] num pote multiway custa 0,5 agora e várias apostas quando vem um valete com kicker 5.
:::

::: solved Exercício resolvido: K7o no BB
BTN abre 2,2 com 47%. K7o tem perto de 44% de equity bruta contra esse range. Preço: 20,3%. Mesmo com realização de 65%, a equity efetiva é 28%: call confortável. Contra UTG (13%), K7o cai para cerca de 32%, dominada por AK, KQ, KJ e KT; com realização de 55%, sobram 18%: **fold**. O preço é igual; o range do adversário decide.
:::
`,
    links: ['defesa-bb|defesa por tamanho de open e stack', 'steal|SB contra BB e reroubo', 'flop|jogar o flop fora de posição'],
    sum: ['SB com raise à frente: 3-bet ou fold, salvo exceções.', 'SB contra BB: muitas mãos, divididas entre limp e raise.', 'O BB precisa de só 18 a 23% contra opens pequenos; a realização é o filtro.', 'Contra UTG defenda perto de 20 a 25%; contra BTN, de 45 a 60%.'], refs: ['mit16-1', 'mit16-2', 'ninja'],
    quiz: [
      { t: 'num', c: 'Defesa do BB', q: 'BTN abre 2,3 BB, SB folda, ante de 1 BB. Qual a equity mínima (sem realização) para o BB pagar?', a: 21.31, tol: .5, u: '%', w: 'Falta 1,3; pote antes do call: 2,3 + 0,5 + 1 + 1 = 4,8.', f: '$$\\frac{1{,}3}{4{,}8+1{,}3}=21{,}3\\%$$' },
      { t: 'mc', c: 'Small blind', q: 'CO abre 2,2 e BTN folda. Você tem [Th 9h] no SB com 45 BB; o BB é agressivo e dá muitos squeezes. Melhor opção:', o: ['Pagar: ótimo preço || O BB agressivo impede você de ver o flop em muitas vezes.', '*3-bet ou fold || Você pressiona o range do CO e fecha a porta ao squeeze.', 'Limpar || Já há um raise.', 'All-in de 45 BB || Risco desproporcional.'], w: 'O SB sofre por não fechar a ação. T9s é boa candidata a 3-bet ocasional.' },
      { t: 'mc', c: 'Defesa do BB', q: 'Mesmo preço (20%). Qual mão você deve defender contra o BTN **e** foldar contra o UTG?', o: ['[8s 7s] || Defende contra os dois.', '*[Kh 8d] || Boa contra range largo, dominada por UTG.', '[7c 2d] || Folda contra os dois.', '[Ah Qd] || Continua contra os dois.'], w: 'Offsuit com carta alta e kicker fraco dependem de o range do vilão ser largo.' },
      { t: 'tf', c: 'Objetivo no BB', a: true, q: 'Um jogador que perde 45 BB por 100 mãos no BB (com ante de 1 BB) pode estar jogando muito bem essa posição.', w: 'Foldar tudo custaria 200 BB/100. Perder 45 significa recuperar 155.', x: '“Falso” compara com zero em vez de comparar com foldar sempre.' }] });

  PA.exam('m4', [
    { t: 'mc', c: 'Posição e realização', q: 'Duas opções com a mesma mão: pagar um open do HJ no CO ou no BB. Por que o range de call do BB contém mais mãos fracas, apesar da pior posição?', o: ['Porque no BB a mão vale mais || A equity bruta é igual.', '*Porque o BB paga menos e fecha a ação || O preço compensa a menor realização.', 'Porque o CO teme o botão || Verdadeiro em parte, mas não explica a largura do BB.', 'Não contém || O BB defende muito mais mãos que o CO paga.'], w: 'Preço melhor e fechar a ação superam a perda posicional para muitas mãos.' },
    { t: 'num', c: 'Defesa contra 3-bet', q: 'CO abre 2,3. BTN dá 3-bet para 7. Blinds e ante mortos somam 2,5. Que frequência de folds torna lucrativa uma 3-bet com quaisquer cartas?', a: 59.3, tol: 1, u: '%', w: 'Arrisca 7 para ganhar 4,8.', f: '$$\\frac{7}{7+4{,}8}=59{,}3\\%$$' },
    { t: 'ms', c: 'Identificação de range', q: 'LJ, 40 BB. Marque o que está no range didático de abertura.', o: ['*KJo || Entra a partir do LJ.', '*A2s || Todos os Ax suited.', 'K9o || Só no CO.', '*87s || Conectada suited.', 'A9o || Entra no HJ.', '*44 || Corte de pares.'], w: 'Offsuit crescem devagar; suited, depressa.' },
    { t: 'mc', c: 'Ajuste por stack', q: 'CO, 30 BB. BTN tem 90 BB e é agressivo; SB tem 12 BB; BB tem 18 BB. Qual ajuste faz mais sentido?', o: ['Abrir mais, pois dois são curtos || Curtos de 12 e 18 BB dão reshove.', '*Abrir um range menor e mais forte em equity contra all-in || Três ameaças distintas às suas aberturas leves.', 'Limpar mais || Convida raises e não ganha os blinds.', 'Usar raise de 4 BB || Piora seu risco contra os reshoves.'], w: 'Quando muitos atrás podem reaumentar, mãos que abririam e foldariam saem do range.' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
