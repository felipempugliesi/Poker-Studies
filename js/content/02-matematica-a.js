(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm2', n: 2, lv: 2, title: 'Matemática e Estatística', short: 'Probabilidade, combinatória, odds, EV, equity, apostas e variância.', intro: 'O pilar de todo o curso. Cada fórmula aparece com a definição das variáveis, a derivação, um exemplo e a decisão que ela muda. Nada aqui exige mais que aritmética e paciência.', tools: ['potodds', 'eqmin', 'ev', 'foldeq', 'breakeven', 'bluffvalue', 'mdf', 'draws', 'combos', 'equity', 'prob', 'variancia'] });

  PA.chapter({ id: 'prob', m: 'm2', title: 'Probabilidade: a linguagem da incerteza', min: 22, lv: 1,
    goals: ['Definir probabilidade, evento e complementar, e converter entre porcentagem e odds.', 'Distinguir eventos dependentes de independentes e aplicar a regra do produto.', 'Usar probabilidade condicional e o teorema de Bayes para atualizar uma leitura.'],
    body: String.raw`
## Definição formal

::: def Probabilidade
Se um experimento tem $n$ resultados **igualmente prováveis** e $k$ deles formam o evento $A$, então
$$P(A)=\frac{k}{n},\qquad 0\le P(A)\le1$$
O **complementar** $\bar A$ é “A não acontece”, e $P(\bar A)=1-P(A)$.
:::

Num baralho bem embaralhado, qualquer carta desconhecida é igualmente provável. Isso vale para as cartas do monte **e** para as que estão na mão dos adversários, enquanto nada souber sobre elas. Por isso, no cálculo de outs, dividimos por 47 (flop) ou 46 (turn), sem descontar as cartas foldadas: você não as viu.

### Porcentagem e odds

Odds comparam quantas vezes não acontece com quantas acontece:
$$\text{odds}=\frac{1-p}{p}:1\qquad p=\frac{1}{\text{odds}+1}$$

| Probabilidade | Odds contra | Situação |
|---|---|---|
| 50% | 1 : 1 | Cara ou coroa |
| 33,3% | 2 : 1 | Preço de pagar uma aposta do tamanho do pote |
| 19,6% | 4,1 : 1 | Flush draw no turn |
| 11,8% | 7,5 : 1 | Acertar set ou melhor com par na mão |
| 0,45% | 220 : 1 | Receber AA |

## Dependência e a regra do produto

$$P(A\text{ e }B)=P(A)\cdot P(B\mid A)$$

$P(B\mid A)$ é a probabilidade de $B$ **sabendo que** $A$ ocorreu. Se saber $A$ não altera $B$, os eventos são **independentes** e o produto vira $P(A)\cdot P(B)$.

- **Dependentes:** cartas da mesma mão, porque não são repostas. $P(AA)=\frac{4}{52}\cdot\frac{3}{51}=0{,}452\%$.
- **Independentes:** mãos diferentes, porque o baralho é reembaralhado. Perder cinco flush draws seguidos não altera o sexto.

::: err A falácia do jogador
“Já perdi três coin flips, agora vou ganhar.” As cartas não têm memória. O que a [[variancia|Lei dos Grandes Números]] promete é que a **proporção** converge, não que os desvios sejam compensados.
:::

### O truque do complementar

“Pelo menos um” quase sempre se calcula pelo contrário. Chance de pelo menos um dos 8 adversários ter QQ, KK ou AA, tratando as mãos como aproximadamente independentes:
$$1-\left(1-\tfrac{18}{1326}\right)^8\approx10{,}4\%$$

::: tip Uso imediato
UTG com [Jh Js] em mesa cheia: cerca de uma vez em dez há um par maior atrás. É por isso que JJ abre com raise e é muito forte, mas não quer jogar 100 BB pré-flop contra um range muito apertado.
:::

## Probabilidade condicional e remoção de cartas

Suas cartas mudam a probabilidade das cartas dos outros. Sem informação, um adversário tem AA em 6 de 1.326 casos. Se você tem um ás, restam 3 ases e 50 cartas:

$$P(\text{AA}\mid\text{você tem um A})=\frac{\binom32}{\binom{50}{2}}=\frac{3}{1225}=0{,}245\%$$

Quase metade. Esse é o fundamento matemático dos **blockers**, tema de [[blockers|um capítulo próprio]].

## Teorema de Bayes: atualizar uma leitura

$$P(H\mid D)=\frac{P(D\mid H)\,P(H)}{P(D\mid H)\,P(H)+P(D\mid \bar H)\,P(\bar H)}$$

$H$ é a hipótese, $D$ o dado observado. $P(H)$ é sua crença antes do dado; $P(H\mid D)$, depois.

::: ex Ele tem mão forte ou está blefando?
Num river, você estima que o range do vilão tem **30%** de mãos fortes e 70% de mãos fracas. Ele aposta grande com 90% das fortes e com 20% das fracas. Ele aposta grande. E agora?
$$P(\text{forte}\mid\text{aposta})=\frac{0{,}9\cdot0{,}3}{0{,}9\cdot0{,}3+0{,}2\cdot0{,}7}=\frac{0{,}27}{0{,}41}=65{,}9\%$$
Sobram 34,1% de blefes. Se a aposta é do tamanho do pote, você precisa de 33,3%: um call quase indiferente. Mude os 20% para 10% e os blefes caem a 20,6%: fold claro. A decisão depende da frequência de blefe, e é ela que você deve estimar.
:::

::: int Ler mãos é fazer Bayes
A aula 7 de Will Ma chama o processo de “eliminação bayesiana”: a cada ação, retire ou reduza as mãos que não agiriam assim. Você nunca “sabe” a mão; você melhora a distribuição.
:::

## Aplicação durante uma mão

1. Conte o que é possível (combos).
2. Pese pelo que é provável, dada a ação.
3. Compare com o preço.

Situações em que isso decide a mão: river com bluff catcher, all-in pré-flop com blocker de ás, estimativa de quantas vezes alguém atrás tem mão forte.

::: solved Exercício resolvido: o set mais frio
Você tem [8c 8d], o flop vem [8h 5s 2c]. Qual a chance de o único adversário ter uma trinca maior? Nenhuma: não há trinca maior possível no flop. E a de ele ter 55 ou 22? Combos: $\binom32+\binom32=6$. Se o range dele tem 200 combos nesse flop, 3%. Contra um range de 200 combos, você está à frente em 97% ou mais. A decisão é como extrair valor, não como se proteger de 55.
:::

::: solved Exercício resolvido: dois adversários
Qual a chance de pelo menos um entre dois adversários com mãos aleatórias ter um ás, se você tem [Kh Kd]? Restam 50 cartas com 4 ases; eles têm 4 cartas no total.
$$1-\frac{\binom{46}{4}}{\binom{50}{4}}=1-\frac{163.185}{230.300}=29{,}1\%$$
Aqui usamos as 4 cartas juntas para respeitar a dependência.
:::
`,
    links: ['comb|contar casos sem listar', 'range-conceito|a distribuição que Bayes atualiza', 'variancia|muitos eventos independentes somados'],
    sum: ['Probabilidade é casos favoráveis sobre possíveis, quando igualmente prováveis.', 'Cartas da mesma mão são dependentes; mãos diferentes são independentes.', '“Pelo menos um” se resolve pelo complementar.', 'Bayes combina a crença anterior com a frequência da ação em cada hipótese.'], refs: ['mit1805', 'mit16-7', 'chapa'],
    quiz: [
      { t: 'num', c: 'Regra do produto', q: 'Qual a probabilidade de receber duas cartas do mesmo naipe?', a: 23.53, tol: .4, u: '%', w: 'A primeira carta pode ser qualquer uma; a segunda precisa ser uma das 12 restantes do naipe entre 51.', f: '$$1\\cdot\\frac{12}{51}=23{,}5\\%$$' },
      { t: 'mc', c: 'Independência', q: 'Você perdeu os últimos quatro all-ins em que era favorito com 80%. No próximo, também com 80%, a chance de ganhar é:', o: ['Maior que 80%, para compensar || As cartas não compensam o passado.', 'Menor que 80%, porque você está em má fase || Não existe “fase” no baralho.', '*80% || Mãos diferentes são eventos independentes.', '80% só se o baralho foi trocado || Embaralhar já garante independência.'], w: 'O resultado anterior não altera a composição do próximo baralho.' },
      { t: 'num', c: 'Bayes', q: 'O range do vilão no river tem 40% de mãos de valor e 60% de mãos perdidas. Ele aposta com 100% do valor e 25% das perdidas. Quando aposta, qual a chance de ser blefe?', a: 27.27, tol: 1, u: '%', w: 'Compare o peso das duas origens da aposta.', f: '$$\\frac{0{,}25\\cdot0{,}6}{0{,}25\\cdot0{,}6+1\\cdot0{,}4}=\\frac{0{,}15}{0{,}55}=27{,}3\\%$$' },
      { t: 'mc', c: 'Bayes', q: 'Na questão anterior, ele aposta metade do pote. O que fazer com uma mão que só vence blefes?', o: ['*Pagar: precisa de 25% e tem 27,3% || O preço de meio pote é 25%.', 'Foldar, porque ele tem valor na maioria das vezes || O que importa é a comparação com o preço, não com 50%.', 'Foldar, porque 27% é menos que 33% || 33% seria o preço contra uma aposta do pote inteiro.', 'Pagar só se tiver blocker || Blockers ajudam, mas o call já é lucrativo sem eles.'], w: 'Equity 27,3% contra preço de 25%: margem pequena, mas positiva.', f: '$$\\frac{0{,}5}{1+2\\cdot0{,}5}=25\\%$$' },
      { t: 'tf', c: 'Cartas desconhecidas', a: false, q: 'No flop, para calcular a chance de completar um flush draw, devemos dividir por menos de 47 cartas quando vários jogadores já foldaram, porque as cartas deles saíram do baralho.', w: 'Você não viu essas cartas. Elas têm a mesma chance de conter seus outs que as do monte; todas as 47 desconhecidas são equivalentes para você.', x: 'Só descontamos cartas **conhecidas**: as suas, as do board e eventuais expostas.' }] });

  PA.chapter({ id: 'comb', m: 'm2', title: 'Análise combinatória: contar mãos sem listar', min: 20, lv: 1,
    goals: ['Usar arranjos e combinações para contar mãos, flops e ranges.', 'Contar combos com e sem remoção de cartas, de cabeça.', 'Aplicar a distribuição hipergeométrica a flops e boards.'],
    body: String.raw`
## Permutação, arranjo e combinação

::: def Combinação
Número de formas de escolher $k$ entre $n$ elementos quando a **ordem não importa**:
$$\binom nk=\frac{n!}{k!\,(n-k)!}$$
Se a ordem importa, são **arranjos**: $\frac{n!}{(n-k)!}$. Se todos os elementos são ordenados, **permutações**: $n!$.
:::

No poker a ordem quase nunca importa: [Ah Kd] e [Kd Ah] são a mesma mão. Logo, usamos combinações.

- Mãos iniciais: $\binom{52}{2}=1.326$.
- Flops possíveis: $\binom{52}{3}=22.100$; vendo suas duas cartas, $\binom{50}{3}=19.600$.
- Boards completos: $\binom{52}{5}=2.598.960$.

## Os números que você vai usar para sempre

::: math 6, 4, 12, 16
| Tipo | Conta | Combos |
|---|---|---|
| Par (ex.: 88) | $\binom42$ | **6** |
| Suited (ex.: AKs) | 4 naipes | **4** |
| Offsuit (ex.: AKo) | $4\cdot3$ | **12** |
| AK, qualquer naipe | $4\cdot4$ | **16** |
:::

As 169 classes de mãos somam: $13\cdot6+78\cdot4+78\cdot12=78+312+936=1.326$.

::: err Tratar as 169 classes como igualmente prováveis
Olhar a matriz 13×13 e contar células engana. AKo ocupa uma célula e tem 12 combos; AKs, também uma célula, tem 4. Um range “QQ+, AK” parece ter mais pares que AK, mas tem 18 combos de pares e 16 de AK: quase meio a meio.
:::

## Remoção de cartas

Cada carta conhecida reduz os combos:

| Cartas conhecidas de valor X | Combos de XX | Combos de XY (nenhum Y conhecido) |
|---|---|---|
| 0 | 6 | 16 |
| 1 | 3 | 12 |
| 2 | 1 | 8 |
| 3 | 0 | 4 |

::: ex Set ou top pair?
Você tem [Ks Qs] no flop [Kh 7d 7c]. O vilão, que pagou pré-flop, dá check-raise. Quantos combos de trinca de 7 e de K ele pode ter com o range “A7s, 87s, 76s, K-J, K-10, KQ”?

- Há dois 7 no board, restam 2: A7s: 2, 87s: 2, 76s: 2. Total **6**.
- Há um K no board e um na sua mão, restam 2. KJ: $2\cdot4=8$; KT: 8; KQ: $2\cdot3=6$. Total **22**.

Se ele jogasse todas as mãos do mesmo jeito, você estaria bem. A pergunta certa passa a ser: *com quantos desses 22 ele daria check-raise?* Combinatória dá os limites; a leitura dá os pesos.
:::

@tool combos

## Hipergeométrica: flops e boards

::: def Distribuição hipergeométrica
Com $N$ cartas desconhecidas, $K$ úteis e $n$ retiradas, a chance de exatamente $k$ úteis é
$$P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$$
:::

**Acertar set ou melhor com um par na mão.** $N=50$, $K=2$, $n=3$. Pelo complementar:
$$1-\frac{\binom{48}{3}}{\binom{50}{3}}=1-\frac{17.296}{19.600}=11{,}76\%\quad(7{,}5:1)$$

**Flopar um par com duas cartas diferentes, usando exatamente uma delas:** cerca de 26,9% para exatamente um par com uma das cartas e board sem par próprio; somando todas as formas de melhorar, algo como 1 em 3 flops. A regra prática “acerto um terço das vezes” vem daqui, e explica por que o agressor pré-flop lucra apostando: **o adversário também erra dois terços dos flops**.

| Evento no flop | Probabilidade |
|---|---|
| Par na mão → set ou melhor | 11,8% |
| Suited → flush pronto | 0,84% |
| Suited → flush draw (exatamente duas do naipe) | 10,9% |
| Board monotone (3 do mesmo naipe) | 5,2% |
| Board two-tone | 55,1% |
| Board rainbow | 39,8% |
| Board com par | 16,9% |
| KK → nenhum ás no flop | 77,4% |

::: math Flush draw no flop
Com duas de um naipe restam 11 desse naipe e 39 dos outros:
$$\frac{\binom{11}{2}\cdot39}{\binom{50}{3}}=\frac{55\cdot39}{19.600}=10{,}94\%$$
:::

## Aplicação: quão provável é o cooler?

Você tem KK com 100 BB. Contra 8 adversários, a chance de alguém ter AA é cerca de $8\cdot\frac{6}{1225}=3{,}9\%$. Se houve open, 3-bet e 4-bet, porém, o range condicional é outro: num range de “AA, KK, AK” dado que você tem KK, há 6 combos de AA, 1 de KK e 8 de AK. AA passa a ser $6/15=40\%$. **A combinatória incondicional não serve depois que houve ação.**

::: solved Exercício resolvido: range contra bluff catcher
River [Ah Td 6s 3c 2h], você tem [As Jh]. O vilão aposta e você o coloca em: AK, AQ, A6s, TT, 66 e blefes KQ, KJ, QJ.

- Restam 2 ases. AK: $2\cdot4=8$. AQ: 8. A6s: os ases restantes são A♦ e A♣, e há 6♦ e 6♣ disponíveis: 2.
- TT: 3. 66: 3.
- KQ: 16. KJ: $4\cdot3=12$ (você tem um J). QJ: 12.

Valor: $8+8+2+3+3=24$. Blefes, se ele sempre blefa com tudo: 40. Se blefa só com um quarto: 10. Equity: $10/34=29\%$. Contra uma aposta de meio pote (25%), call; contra o pote inteiro (33%), fold. Repare que ter o J reduz blefes KJ e QJ: um **blocker ruim** para pagar.
:::
`,
    links: ['blockers|usar remoção para escolher blefes e calls', 'outs|a mesma conta aplicada a draws', 'ranking|como nascem as frequências das mãos'],
    sum: ['Par 6, suited 4, offsuit 12, não pareada 16 combos.', 'Cada carta conhecida reduz os combos do vilão; duas cartas de um valor deixam 1 combo de par.', 'Set no flop: 11,8%. Flush draw com suited: 10,9%.', 'Depois de ação, conte combos do range condicional, não de todas as mãos.'], refs: ['mit1805', 'mit15-8', 'chapa'],
    quiz: [
      { t: 'num', c: 'Combinatória e blockers', q: 'O board é [Qs Qh 8d]. Você tem [Qd Jd]. Quantos combos de **88** o vilão pode ter?', a: 3, tol: 0, u: 'combos', w: 'Resta escolher 2 entre os três 8 desconhecidos.', f: '$$\\binom32=3$$' },
      { t: 'num', c: 'Combinatória e blockers', q: 'Range do vilão: QQ+, AK. Você tem [As Kd]. Quantos combos ele tem no total?', a: 21, tol: 0, u: 'combos', w: 'QQ: 6. KK: 3. AA: 3. AK: 3 × 3 = 9.', f: '$$6+3+3+9=21$$' },
      { t: 'mc', c: 'Peso dos combos', q: 'Um range é “TT+, AQ+”. Que parte dele são mãos sem par?', o: ['Cerca de um terço, porque são menos células || As células offsuit têm o dobro de combos dos pares.', '*Cerca de metade: 32 de 62 combos || TT+ são 5 pares × 6 = 30; AK e AQ são 2 × 16 = 32.', 'Cerca de um quarto || Subestima os 12 combos de cada offsuit.', 'Quase nada || AK e AQ juntas superam os cinco pares.'], w: 'Contar células da matriz subestima as mãos offsuit.', f: '$$\\frac{2\\cdot16}{5\\cdot6+2\\cdot16}=\\frac{32}{62}=51{,}6\\%$$' },
      { t: 'num', c: 'Hipergeométrica', q: 'Você tem [Qh Qd]. Qual a chance de **não** vir nenhum ás nem rei no flop?', a: 58.57, tol: .8, u: '%', w: 'Há 8 overcards entre 50 cartas; restam 42 seguras.', f: '$$\\frac{\\binom{42}{3}}{\\binom{50}{3}}=\\frac{11.480}{19.600}=58{,}6\\%$$' },
      { t: 'tf', c: 'Condicionamento', a: false, q: 'Você tem KK, e um jogador muito apertado fez 4-bet. Como AA só aparece em 6 de 1.225 mãos possíveis, a chance de ele ter AA é menor que 1%.', w: 'Esse seria o caso **antes** da ação. Dado que ele só faz 4-bet com, por exemplo, AA, KK e AK, o range tem 15 combos e 6 deles são AA: 40%.', x: 'A opção “verdadeiro” ignora a informação da 4-bet.' }] });

  PA.chapter({ id: 'outs', m: 'm2', title: 'Outs, draws e a regra do 2 e do 4', min: 22, lv: 1,
    goals: ['Contar outs limpos e descontar os sujos.', 'Calcular a probabilidade exata com uma ou duas cartas por vir.', 'Saber quando a regra do 4 pode ser usada e quando ela engana.'],
    body: String.raw`
::: def Out
Carta ainda não vista que transforma sua mão em provável vencedora. **Limpo:** melhora você sem melhorar mais o adversário. **Sujo:** melhora você, mas também completa uma mão superior para ele, ou só basta contra parte do range.
:::

## Fórmulas exatas

Com $o$ outs e 47 cartas desconhecidas no flop:

$$P(\text{turn})=\frac{o}{47}\qquad P(\text{river}\mid\text{errou})=\frac{o}{46}$$

$$P(\text{flop}\to\text{river})=1-\frac{47-o}{47}\cdot\frac{46-o}{46}$$

A última vem do complementar: errar o turn **e** errar o river. Não some $\frac{o}{47}+\frac{o}{46}$: isso conta duas vezes os casos em que as duas cartas ajudam.

| Draw | Outs | Uma carta (turn) | Uma carta (river) | Duas cartas |
|---|---|---|---|---|
| Par na mão → set | 2 | 4,3% | 4,3% | 8,4% |
| Uma overcard | 3 | 6,4% | 6,5% | 12,5% |
| Gutshot, ou dois pares → full | 4 | 8,5% | 8,7% | 16,5% |
| Par → trinca ou dois pares | 5 | 10,6% | 10,9% | 20,4% |
| Duas overcards | 6 | 12,8% | 13,0% | 24,1% |
| Set → full ou quadra | 7 (10 no river) | 14,9% | 21,7% | 33,4% |
| Duas pontas (OESD) | 8 | 17,0% | 17,4% | 31,5% |
| Flush draw | 9 | 19,1% | 19,6% | 35,0% |
| Flush + gutshot | 12 | 25,5% | 26,1% | 45,0% |
| Flush + OESD | 15 | 31,9% | 32,6% | 54,1% |

::: src Uma divergência entre fontes
O Guia Ninja Grind traz 27,8% para “set → full ou quadra” do flop ao river, aplicando 7 outs às duas cartas. Mas, se o turn não parear o board, surgem **três outs novos** (as cartas iguais ao turn). O valor correto é $1-\frac{40}{47}\cdot\frac{36}{46}=33{,}4\%$.
:::

@tool draws

## A regra do 2 e do 4

Popularizada por Phil Gordon: cada out vale cerca de **2% por carta**. Com duas cartas por vir, multiplique por 4.

Por que funciona? $\frac{1}{47}\approx2{,}13\%$, um pouco acima de 2. Com duas cartas, a soma $2\cdot\frac{o}{46{,}5}\approx4{,}3\%\cdot o$ precisa perder a sobreposição $\left(\frac{o}{46{,}5}\right)^2$, que cresce com o quadrado dos outs. Os dois erros quase se cancelam até 8 ou 9 outs; acima disso, a sobreposição domina e a regra exagera (15 outs: 60% na regra, 54,1% na realidade). Correção de cabeça para mais de 8 outs: $3\cdot o+8$.

::: err O erro mais caro deste capítulo
Usar ×4 quando **não** é garantido ver as duas cartas. Se você paga uma aposta no flop com um flush draw, o vilão pode apostar de novo no turn. O preço que você pagou agora só compra **uma** carta: use ×2. O ×4 vale quando alguém está all-in no flop.
:::

## Outs sujos e descontados

Contar outs é uma pergunta sobre o **range** do vilão, não só sobre as suas cartas.

::: ex Flush draw sem nuts
Você tem [8h 7h] em [Kh 9h 2s]. São 9 copas, mas também um straight flush draw parcial. Contra um range que inclui A♥ com outra carta de copas, alguns flushes seus perdem. E [9c] ou [2c] que pareiem o board ajudam quem tem trinca. Descontar 1 ou 2 outs é razoável.
:::

::: ex Overcards contra um range
[Ad Qc] em [Jh 8h 4s]. Os 6 outs (ases e damas) parecem limpos contra JT. Contra AJ, os 3 ases são inúteis: 3 outs. Contra QJ, as damas são inúteis. Contra 88, nenhum serve. Pondere: se 60% do range é um par com kicker sem A ou Q, 25% tem uma das duas e 15% é set ou dois pares, os outs efetivos são $0{,}6\cdot6+0{,}25\cdot3+0{,}15\cdot0=4{,}35$.
:::

Ao vivo, na mesa final da WSOP, a aula 3 do MIT conta [Ac Jc] em [7c 8h Tc] assim: 9 copas mais três 9 que completam sequência, com desconto de 50%: $9+1{,}5=10{,}5$ outs.

**Sinais de que um out é sujo:**
- pareia o board quando o vilão pode ter trinca ou dois pares;
- completa sequência para você e flush para ele;
- faz sua dupla com um kicker que ele domina;
- completa a ponta baixa de uma sequência (chamada de *idiot end*).

## Backdoor draws

Precisam de **duas** cartas. Com três do naipe no flop (contando as suas), restam 10:
$$\frac{10}{47}\cdot\frac{9}{46}=4{,}16\%$$
Um backdoor flush draw vale cerca de 1 out de equity bruta, mas seu valor estratégico é maior: ele cria turns em que você pode **continuar apostando** com equity real. Ao escolher blefes no flop, prefira mãos com um ou dois backdoors.

::: solved Exercício resolvido: combo draw
[Js Ts] em [Qs 9d 4s], all-in no flop contra [Qh Kd].

- Flush: 9 espadas. Sequência: quatro K e quatro 8, menos K♠ e 8♠ já contados: 6. O K♦ está na mão do vilão, restam K♥ e K♣; portanto 8♥, 8♦, 8♣, K♥, K♣ = 5.
- Mais trincas e dois pares futuros com J e T (J♥, J♦, J♣ e T♥, T♦, T♣ sozinhos **não** vencem um par de damas... fazem par menor: não contam).

Total: 14 outs. $1-\frac{33}{47}\cdot\frac{32}{46}=51{,}2\%$. Você é favorito contra top pair sem ter ainda um par.
:::

::: solved Exercício resolvido: uma ou duas cartas?
Flop, pote 100. Vilão aposta 75 e tem mais 400 atrás. Você tem 8 outs. Preço: $75/250=30\%$. Pela regra do 4, 32%: parece call. Mas você só vê uma carta: 17%. Sem [[implied|implied odds]] suficientes, é fold. Se ele estivesse all-in com 75, seria call (31,5% > 30%).
:::
`,
    links: ['pot-odds|comparar a chance com o preço', 'implied|quando vale pagar acima do preço', 'reverse|quando acertar custa caro'],
    sum: ['Uma carta: outs/47 ou outs/46. Duas: complementar do produto.', '×2 por carta; ×4 só com garantia de ver as duas.', 'Acima de 8 outs use 3×outs + 8.', 'Desconte outs que melhoram o range do vilão ou fazem a segunda melhor mão.'], refs: ['mit15-3', 'chapa', 'ninja'],
    quiz: [
      { t: 'num', c: 'Outs e draws', q: 'No turn, você tem [Ah 5h] em [Kh 9h 4s 2d]. Contra [Kd Qc], quantos outs você tem?', a: 15, tol: 0, u: 'outs', w: '9 copas; mais 3 ases que não são de copas; e os três 3 que não são de copas, que formam A-2-3-4-5. O 3 de copas já está entre as copas.', f: '$$9+3+3=15$$' },
      { t: 'mc', c: 'Regra do 2 e do 4', q: 'Flop, você tem um flush draw (9 outs). O vilão aposta 2/3 do pote e ainda tem muitas fichas. Que probabilidade deve comparar com o preço imediato?', o: ['36%, porque há duas cartas por vir || Você não tem garantia de ver o river por este preço.', '*Cerca de 19%, porque este call só garante o turn || E então considere implied odds separadamente.', '35%, o valor exato até o river || É exato, mas responde à pergunta errada.', '50%, porque a equity contra top pair é próxima disso || A equity contra top pair é cerca de 35%.'], w: 'O preço de um call compra apenas a próxima carta quando há apostas futuras.' },
      { t: 'num', c: 'Outs e draws', q: 'All-in no flop com 12 outs limpos. Qual a chance exata de acertar?', a: 44.96, tol: 1.2, u: '%', w: 'A regra do 4 daria 48%; a correção 3×12+8 = 44%.', f: '$$1-\\frac{35}{47}\\cdot\\frac{34}{46}=45{,}0\\%$$' },
      { t: 'mc', c: 'Outs sujos', q: 'Você tem [9c 8c] em [Th 7h 2h]. Contra o range de um jogador apertado que aumentou no flop, quantos outs limpos o OESD tem, de forma realista?', o: ['8 || J♥ e 6♥ completam flush, e contra flush já pronto nenhum serve.', '*6 ou menos || J♥ e 6♥ são sujos; e se ele já tem flush, os demais também não bastam.', '10, contando dois pares || Par de 9 ou 8 não vence esse range.', '4 || Seria um gutshot.'], w: 'Em board monotone, sequências valem menos: as copas pioram sua situação e parte do range já está feita.' },
      { t: 'num', c: 'Backdoor', q: 'Você tem [As Ks] no flop [Qs 7d 3c]. Qual a chance de completar o flush até o river?', a: 4.16, tol: .25, u: '%', w: 'Três espadas à vista; restam 10 e são necessárias as duas próximas.', f: '$$\\frac{10}{47}\\cdot\\frac{9}{46}=4{,}16\\%$$' }] });

  PA.chapter({ id: 'pot-odds', m: 'm2', title: 'Pot odds: o preço de continuar', min: 20, lv: 1,
    goals: ['Calcular a equity mínima de qualquer call de cabeça.', 'Provar por que a fórmula funciona.', 'Aplicar pot odds a all-ins pré-flop e a situações com jogadores atrás.'],
    body: String.raw`
::: def Pot odds
$$\text{equity mínima}=\frac{C}{P+B+C}$$
$P$: pote antes da aposta. $B$: aposta do adversário. $C$: quanto você precisa colocar (em geral $C=B$). O denominador é o **pote final após o call**.
:::

## Derivação

Pagar tem dois desfechos: com probabilidade $e$ você ganha o que já está lá, $P+B$; com $1-e$, perde $C$.

$$EV=e(P+B)-(1-e)C\ge0$$
$$e(P+B+C)\ge C\quad\Longrightarrow\quad e\ge\frac{C}{P+B+C}$$

Intuitivamente: se você coloca 25% do dinheiro de um pote, precisa ganhá-lo pelo menos 25% das vezes.

@tool potodds

## A tabela para memorizar

Com aposta de $s$ potes, a equity mínima é $\frac{s}{1+2s}$.

| Aposta | Equity mínima | Odds |
|---|---|---|
| 1/4 do pote | 16,7% | 5 : 1 |
| 1/3 | 20% | 4 : 1 |
| 1/2 | 25% | 3 : 1 |
| 2/3 | 28,6% | 2,5 : 1 |
| 3/4 | 30% | 2,33 : 1 |
| 1 pote | 33,3% | 2 : 1 |
| 1,5 pote | 37,5% | 1,67 : 1 |
| 2 potes | 40% | 1,5 : 1 |
| ∞ | tende a 50% | 1 : 1 |

::: int Por que nunca passa de 50%
Por maior que seja a aposta, o adversário coloca tanto quanto você, e ainda há o pote. Você nunca precisa ser favorito para pagar a última aposta heads-up em cEV. Sob [[bubble-factor|ICM]], isso deixa de ser verdade.
:::

::: err Duas formas de errar a conta
- **Esquecer seu próprio call no denominador.** Aposta de 50 em pote de 100: $50/150=33\%$ está errado; o certo é $50/200=25\%$.
- **Contar fichas que já não são suas.** O que você investiu antes pertence ao pote. “Já coloquei muito” não é argumento: é o pote que ficou maior, e a fórmula já inclui isso.
:::

## All-in pré-flop

Aqui a fórmula brilha, porque não há apostas futuras.

::: ex Reshove do BB, da aula 3 do MIT (2016)
Blinds 400/800, antes totais de 900, você abre [9d 8d] no HJ para 1.600 (2 BB). O BB vai all-in de 8.000 (10 BB). Falta pagar 6.400.

Pote antes do seu call: $1.600+400+900+8.000=10.900$. Preço: $\frac{6.400}{17.300}=37\%$.

98s tem 37% contra quase qualquer range de reshove que não seja só pares altos. A conclusão da aula: “qualquer mão que abriríamos daqui tem equity para pagar”. Consequência estratégica: contra stacks de 10 BB atrás, abrir **já é** decidir pagar o all-in.
:::

## Com jogadores ainda por agir

O preço assume que você fecha a ação. Se há gente atrás, alguém pode acordar com mão forte e você perde o que investiu, ou tem de pagar mais. A aula 4 do MIT (2015) sugere uma margem conservadora de **5 pontos por jogador** atrás. É uma regra prática, não um teorema, mas o princípio é firme: *fechar a ação vale equity*.

## Pot odds e equity realizada

Fora de all-in, sua equity bruta não é o que você recebe. Fora de posição com uma mão frágil, você folda antes do river em parte das vezes em que venceria.

$$\text{exigência ajustada: } e\cdot R\ge\frac{C}{P+B+C}$$

$R$ é o fator de **realização de equity** (próximo capítulo sobre [[equity|equity]]). Exemplo da aula 2 (2016): [2c 7h] no BB enfrentando min-raise de 2 BB adicionais em pote de 5,5: preço 27%, equity 28% contra 25% das mãos. Se o vilão está all-in, call. Se restam 60 BB para jogar, **fold**: 72o realiza muito menos que sua equity.

## Decisões corretas e incorretas

::: ok River, pote 80, aposta de 40, você tem segundo par
Preço: $40/160=25\%$. Se o vilão blefa pelo menos uma vez a cada quatro apostas, pague. A pergunta não é “estou na frente?”, é “estou na frente 25% das vezes?”.
:::

::: no Mesma situação, fold “porque provavelmente estou perdendo”
Estar perdendo 70% das vezes não torna o call ruim: você só precisava ganhar 25%.
:::

::: solved Exercício resolvido: flush draw contra all-in (aula 3, MIT 2015)
[Ah Th] em [8h 3h Kc]. Pote 380, vilão all-in de 370.

$$\frac{370}{380+370+370}=33{,}0\%$$

Nove outs com duas cartas: 35%. Call, com $EV=0{,}35\cdot750-0{,}65\cdot370=+22$. Qual a maior aposta que você poderia pagar? $\frac{x}{380+2x}=0{,}35\Rightarrow x=\frac{133}{0{,}30}\approx443$. Ases extras às vezes também são outs, o que dá folga.
:::
`,
    links: ['ev|de onde vem a fórmula', 'mdf-alpha|o mesmo preço visto do lado de quem aposta', 'bubble-factor|como o preço muda perto da premiação'],
    sum: ['Equity mínima = call ÷ pote final após o call.', '1/2 pote pede 25%; 1 pote, 33%; 2 potes, 40%.', 'Fichas já investidas pertencem ao pote.', 'Com streets por jogar, ajuste pela realização de equity; com jogadores atrás, exija margem.'], refs: ['mit15-3', 'mit16-1', 'mit16-2', 'mit16-3'],
    quiz: [
      { t: 'num', c: 'Pot odds', q: 'Pote de 240. O vilão aposta 180. Qual a equity mínima?', a: 30, tol: .6, u: '%', w: '180 em 240 são 3/4 do pote.', f: '$$\\frac{180}{240+180+180}=30\\%$$' },
      { t: 'num', c: 'Pot odds pré-flop', q: 'Blinds 1/2, ante 2. BTN vai all-in de 20. SB folda. Você está no BB com 40. Qual equity precisa para pagar?', a: 41.86, tol: .8, u: '%', w: 'Faltam 18. O pote antes do call tem 20 (all-in) + 1 + 2 (seu blind) + 2 (ante) = 25.', f: '$$\\frac{18}{25+18}=41{,}9\\%$$' },
      { t: 'mc', c: 'Custo afundado', q: 'Você já colocou 60% do seu stack no pote. No river o vilão aposta o resto e você tem certeza de que ele nunca blefa ali; sua mão só ganha de blefes. O correto é:', o: ['Pagar, porque está comprometido || Comprometimento só existe se a equity supera o preço.', '*Foldar: com equity zero nenhum preço justifica || O que já foi investido não volta com o call.', 'Pagar, porque o preço é muito bom || Um preço de 15% exige 15% de equity; você tem 0%.', 'Pagar para ver a mão dele || Informação de uma mão não vale o resto do stack.'], w: 'Pot commitment é uma consequência do preço baixo, não uma obrigação. Se a equity é menor que o preço, fold.' },
      { t: 'mc', c: 'Fechar a ação', q: 'UTG vai all-in de 12 BB. O preço para você é 45% e sua mão tem 46% contra o range dele. Você está no HJ, com CO, BTN, SB e BB por agir. A melhor decisão em cEV é:', o: ['Pagar, porque 46 > 45 || Ignora a chance de alguém atrás entrar com mão mais forte.', '*Foldar: a margem não cobre o risco de quatro jogadores atrás || Quando alguém reaumenta, você perde os 12 BB ou enfrenta um range fortíssimo.', 'Pagar, porque stacks curtos blefam || O range dele já está na estimativa de 46%.', 'Indiferente || A diferença existe: quatro jogadores por agir.'], w: 'A equity mínima pressupõe que você fecha a ação. Com quatro jogadores atrás, uma margem de 1 ponto é ilusória. A alternativa a comparar seria reraise para isolar, que pede mão ainda mais forte.' },
      { t: 'tf', c: 'Pot odds', a: true, q: 'Se ninguém tem mais fichas e a ação termina com você, a equity mínima de um call em cEV é sempre menor que 50%, qualquer que seja o tamanho da aposta.', w: '$\\frac{B}{P+2B}<\\frac12$ sempre que $P>0$.', x: 'A exceção vem do ICM, em que perder fichas custa mais do que ganhar rende.' }] });

  PA.chapter({ id: 'implied', m: 'm2', title: 'Implied odds: o dinheiro que ainda vai entrar', min: 16, lv: 2,
    goals: ['Calcular quanto é preciso ganhar depois para um draw se pagar.', 'Avaliar se essa quantia é realista conforme stack, posição e disfarce.', 'Decidir set mining com critério.'],
    body: String.raw`
::: def Implied odds
Odds que incluem as fichas que você espera ganhar nas streets seguintes **quando completa** a mão. O ganho extra necessário é
$$X=\frac{C}{e}-(P+B+C)$$
$e$: probabilidade de acertar na próxima carta; $P+B+C$: pote após o call.
:::

**Derivação.** Se ao acertar você ganha mais $X$: $e(P+B+X)-(1-e)C=0$. Isolando, $X=\frac{(1-e)C}{e}-(P+B)=\frac Ce-(P+B+C)$. Supõe que, ao errar, você não perde nada além de $C$.

::: ex Flush draw no turn (aula 3, MIT 2015)
Pote 300, aposta 180, chance de 18%. Preço: $180/660=27\%$. Faltam $X=\frac{180}{0{,}18}-660=340$. Você precisa ganhar, **em média**, mais 340 no river quando o flush chega: pouco mais da metade do pote de 660.
:::

@tool eqmin

## Quando esse dinheiro aparece?

Quatro fatores, em ordem de importância:

1. **Stack efetivo restante.** Se só há 200 atrás, $X=340$ é impossível.
2. **Força do range do vilão.** Ele precisa ter mão para pagar. Contra um range de blefes, seu flush ganha o pote e mais nada.
3. **Disfarce.** Um flush no terceiro naipe assusta; um set em board seco ou uma sequência por dentro, não. A aula 2 (2016) compara dois rivers com o mesmo flush draw: em [Ad 5s 2d 9c] o J♦T♦ tem implied odds; em [Ad 5s 2d 5d], com um único ouro na mão, o quarto ouro no board mata a ação e você ainda perde para full houses.
4. **Posição.** Agindo por último, você escolhe quando apostar. Fora de posição, um check pode ser seguido de check.

::: err Implied odds como desculpa
“Tenho implied odds” virou justificativa universal para calls ruins. A frase só vale com número: *quanto* preciso ganhar e *de quais mãos*.
:::

## Set mining

Com par pequeno, você paga um raise esperando o set (11,8%, 1 em 8,5).

::: math Quanto o set precisa render
Pagando $C$ para um pote que ficará com $T$ no flop, e desistindo quando não acerta:
$$0{,}118\,(T-C+G)-0{,}882\,C=0\;\Rightarrow\;G=7{,}5\,C-(T-C)$$
Se $C=2{,}2$ BB e $T=6{,}4$ BB (com blinds e ante), $G=16{,}5-4{,}2=12{,}3$ BB **em média**, contando as vezes em que ninguém paga e as raras em que você perde com o set.
:::

@chart setflop

Como nem sempre há pagamento, a prática pede um múltiplo do call no stack efetivo: 15 a 20 vezes contra ranges fortes (que pagam), mais contra ranges largos (que erram o flop). A aula 2 (2016) recomenda acima de 50 BB efetivos e chama 30 BB de “duvidoso”.

::: warn Em MTT isso muda o range
Entre 15 e 30 BB, 44 não é mão de set mining. Ou tem equity para ir all-in, ou é fold. Essa é a diferença mais visível entre ranges de 100 e 25 BB.
:::

## Sets, sequências e flushes não valem o mesmo

| Mão especulativa | Chance de flopar algo grande | Disfarce | Risco de segunda melhor mão |
|---|---|---|---|
| Par pequeno | 11,8% (set) | Alto | Baixo (set sobre set) |
| Suited connector | ~1,3% sequência, 0,8% flush; ~20% draw forte | Médio | Médio |
| Ax suited | 0,8% flush, 10,9% flush draw ao nuts | Baixo no flush | Baixo no flush; alto com par de ás |
| Gapper offsuit | ~1% | Médio | Alto |

::: ok BTN com [6s 5s], 120 BB efetivos, UTG apertado abre 2,2 BB
Range forte paga apostas quando você acerta, você tem posição e stack. O preço é 2,2 para um possível ganho de 100. Call.
:::

::: no BB com [6s 5s], 22 BB efetivos, mesmo open
O máximo a ganhar são 20 BB, fora de posição, e um par de 6 raramente chega ao showdown. O call pode se justificar pelo preço do BB, mas não por implied odds.
:::

::: solved Exercício resolvido: dá para pagar?
Turn, pote 40 BB, vilão aposta 20 BB, restam 45 BB. Você tem gutshot mais duas overcards que considera inúteis: 4 outs para os nuts, em posição.

$e=4/46=8{,}7\%$. $X=\frac{20}{0{,}087}-80=150$ BB. Só há 45. Fold imediato, sem discussão. Com 9 outs ao nuts: $X=\frac{20}{0{,}196}-80=22$ BB, cerca de metade do restante: call se o range dele tem mãos que pagam o river.
:::
`,
    links: ['reverse|o lado sombrio', 'deep|onde implied odds dominam', 'outs|probabilidade de acertar'],
    sum: ['X = C/e − pote final: o ganho extra médio necessário.', 'O stack efetivo limita as implied odds.', 'Set mining precisa de stack profundo e de um range que pague.', 'Mãos disfarçadas e nuts têm mais implied odds que mãos óbvias.'], refs: ['mit15-3', 'mit16-2'],
    quiz: [
      { t: 'num', c: 'Implied odds', q: 'Turn: pote 100, aposta 60. Você tem 8 outs (17,4%). Quanto precisa ganhar a mais, em média, no river?', a: 124.8, tol: 4, u: 'fichas', w: 'O pote após o call é 220.', f: '$$\\frac{60}{0{,}174}-220=124{,}8$$' },
      { t: 'mc', c: 'Implied odds', q: 'Em qual situação o mesmo flush draw de 9 outs tem **mais** implied odds?', o: ['Fora de posição, vilão loose que acabou de blefar || Range de blefes não paga quando você acerta.', '*Em posição, 80 BB atrás, vilão apertado que apostou dois streets em [As Kd 7s 4c] || Range forte, stack profundo e posição.', 'Em posição, com 6 BB atrás || O stack limita o ganho.', 'Com um único ás do naipe em board com três do naipe || O flush fica óbvio e só paga quem tem naipe.'], w: 'Implied odds exigem dinheiro atrás, um range que pague e alguma discrição.' },
      { t: 'mc', c: 'Set mining', q: 'MTT, 24 BB efetivos. UTG (range apertado) abre 2,2 BB. Você tem [3c 3d] no HJ. O melhor argumento é:', o: ['Pagar: acerto o set 1 em 8 e ele me paga || Precisaria ganhar cerca de 13 a 15 BB em média, em 22 possíveis, com cinco jogadores por agir.', '*Foldar: o stack é raso para set mining e forte demais o range de UTG para um reshove || Os dois planos falham.', 'All-in: par vence duas overcards || Contra o range que paga um UTG apertado, muitos pares maiores.', 'Dar 3-bet pequena || Transforma a mão em blefe caro contra o range mais forte da mesa.'], w: 'Com 24 BB, pares pequenos perdem as implied odds e, contra UTG, também a fold equity.' },
      { t: 'tf', c: 'Implied odds', a: false, q: 'Se há 340 fichas atrás e você precisa ganhar em média mais 340 quando acerta, o call é automaticamente lucrativo.', w: 'Seria preciso ganhar o stack inteiro **todas** as vezes em que acerta. Como às vezes ele folda e às vezes você perde mesmo acertando, a média fica bem abaixo do máximo.', x: 'Confundir o máximo possível com a média é o erro típico com implied odds.' }] });

  PA.chapter({ id: 'reverse', m: 'm2', title: 'Reverse implied odds: ganhar pouco, perder muito', min: 12, lv: 2,
    goals: ['Reconhecer mãos que melhoram para a segunda melhor.', 'Relacionar dominação, posição e profundidade.', 'Evitar potes grandes com mãos frágeis.'],
    body: String.raw`
::: def Reverse implied odds
Perda futura esperada quando você melhora e ainda assim está atrás, ou quando continua pagando com uma mão que não quer potes grandes. Fazem suas odds reais serem **piores** que as pot odds.
:::

## Dominação em números

| Confronto | Equity da dominada |
|---|---|
| AQo contra AKo | 25,6% |
| A2o contra AJo | 27,4% |
| KQo contra AKo | 25,2% |
| AQs contra AKo | 29,9% |
| QJs contra AKo (não dominada) | 38,9% |

QJs vai melhor contra AK do que AQ, apesar de ser uma mão “pior”. O motivo é que AQ divide o ás: quando o ás vem, os dois acertam e AQ perde o pote grande.

::: int O pote cresce na hora errada
Com [As 7d] num board com ás, se ninguém tem ás você ganha um pote pequeno. Se alguém tem, ele geralmente tem kicker melhor e você paga duas ou três apostas. Ganha pouco muitas vezes, perde muito algumas.
:::

## O caso A2o contra 98s

A aula 2 (2016) propõe: BB, preço de 27%, 75 BB efetivos, contra um raise de 25% das mãos. A2o tem 43% de equity; 98s, 37%. Will Ma **folda A2o e paga 98s**.

- A2o: quando acerta o ás, está dominada por AK a A8; quando acerta o 2, tem um par que folda à segunda aposta.
- 98s: quando acerta sequência ou flush, ganha potes grandes; com par de 9, há menos overcards possíveis e fica mais fácil decidir.

::: src Nota de atualização
Em MTTs modernos, com ante e min-raise, o preço do BB fica perto de 20% e A2o costuma ser defendida contra opens de posição final. O princípio permanece: entre duas mãos de equity parecida, prefira a que joga melhor depois.
:::

## Onde aparecem

- **Kickers fracos** (AT, KJ, QT) contra opens de posição inicial.
- **Flush draws baixos** em potes multiway: com quatro jogadores, a chance de alguém ter flush maior deixa de ser desprezível.
- **Ponta baixa da sequência:** [6c 5c] em [7d 8s 9h].
- **Dois pares baixos** em boards que completam sequência.
- **Fora de posição** e com stacks **profundos**: quanto mais fichas atrás, maior o prejuízo. Com 15 BB elas quase desaparecem, e A7o passa de mão problemática a ótimo all-in.

::: math Incorporando na conta
Se ao acertar você ganha $G$ com probabilidade $1-d$ e perde $L$ com probabilidade $d$, o ganho futuro médio é $(1-d)G-dL$. Com $G=20$, $L=60$, $d=25\%$: $15-15=0$. Um draw que acerta e perde uma vez em quatro pode ter implied odds **nulas**.
:::

::: err Pagar “só para ver o flop” com mão dominada
O custo não é o call de 2 BB. É o call mais as fichas que você colocará quando acertar o par errado.
:::

::: solved Exercício resolvido: KJo no CO contra open do UTG
UTG apertado (13%): 66+, A3s+, KTs+, QTs+, JTs, T9s, AJo+, KQo. Que parte do range domina KJo? AK (16 combos, menos remoção: 12), KQ (12), AJ (12), KK (3), JJ (3), AA e QQ na frente (12). São mais de 50 combos de cerca de 170 que o deixam em 25% a 30%. Ganha-se pouco quando os dois erram e perde-se muito quando K ou J aparecem. Com 40 BB ou mais: fold. A versão suited, no botão, já é um call marginal.
:::
`,
    links: ['implied|o conceito espelho', 'rfi|por que ranges iniciais evitam offsuit médias', 'very-short|por que o problema some com stack curto'],
    sum: ['Mãos dominadas têm cerca de 25 a 30% de equity e perdem potes grandes.', 'Reverse implied odds crescem com a profundidade e fora de posição.', 'Entre equities parecidas, escolha a mão que faz nuts.', 'Com stack curto o problema praticamente desaparece.'], refs: ['mit16-2', 'mit16-3', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Dominação', q: 'Qual mão tem **maior** equity contra [As Kd]?', o: ['[Ah Qh] || Divide o ás: cerca de 30%.', '[Kh Qh] || Divide o rei: cerca de 30%.', '*[7h 6h] || Cartas vivas: cerca de 42%.', '[Ac Jd] || Dominada e offsuit: cerca de 26%.'], w: 'Mãos vivas têm mais equity que mãos aparentemente fortes, porém dominadas.' },
      { t: 'mc', c: 'Reverse implied odds', q: 'Com qual profundidade [Ah 6c] no botão sofre **menos** com reverse implied odds?', o: ['150 BB || Quanto mais fundo, maior a perda quando dominada.', '60 BB || Ainda há duas ou três apostas a perder.', '30 BB || Existe, embora menor.', '*9 BB || Em all-in pré-flop não há apostas futuras a perder.'], w: 'Reverse implied odds dependem de fichas futuras. Sem elas, resta a equity bruta e a fold equity.' },
      { t: 'num', c: 'Reverse implied odds', q: 'Quando seu draw chega, você ganha mais 30 em 80% das vezes e perde mais 50 em 20%. Qual o ganho futuro médio ao acertar?', a: 14, tol: .1, u: 'fichas', w: 'Pondere os dois desfechos.', f: '$$0{,}8\\cdot30-0{,}2\\cdot50=14$$' },
      { t: 'tf', c: 'Escolha de mãos', a: true, q: 'Uma mão com menos equity bruta pode ter EV maior que outra com mais equity, se ainda há várias streets por jogar.', w: 'O EV depende da equity **realizada** e do tamanho dos potes que cada mão ganha e perde.', x: 'Só em all-in a ordem por equity é a ordem por EV.' }] });
})(typeof globalThis !== 'undefined' ? globalThis : this);
