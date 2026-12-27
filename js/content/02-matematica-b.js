(function (g) {
  'use strict';
  const PA = g.PA;
  PA.chapter({ id: 'ev', m: 'm2', title: 'Expected Value: a régua de todas as decisões', min: 24, lv: 2,
    goals: ['Calcular o EV de fold, call, bet, raise e all-in.', 'Escolher a referência correta para comparar alternativas.', 'Separar qualidade da decisão de resultado financeiro.'],
    body: String.raw`
::: def Valor esperado
$$EV=\sum_{i} p_i\,x_i$$
$p_i$: probabilidade do resultado $i$ (somam 1). $x_i$: valor desse resultado. É a média de longo prazo se a mesma decisão fosse repetida infinitas vezes.
:::

EV é **linear**: o EV de uma soma é a soma dos EVs, e as fichas ganhas em 1.000 mãos têm EV igual à soma dos EVs de cada decisão. É isso que permite jogar bem uma decisão por vez.

## A referência: o fold vale zero

Convenção deste curso: medimos o EV **a partir do momento da decisão**. O fold vale 0, porque o que você já colocou pertence ao pote. Qualquer outra ação é comparada a isso.

::: err Misturar referências
Se você conta os blinds já pagos como perda no call mas não no fold, conclui errado. Escolha uma referência e use a mesma para todas as opções. Em push/fold às vezes se mede em relação ao início da mão: aí o fold do SB vale −0,5 BB, e todas as outras contas mudam junto.
:::

## EV de cada ação

**Call** (sem ações futuras): $EV=e(P+B)-(1-e)C$.

**Blefe puro:** $EV=fP-(1-f)B$.

**Aposta com equity** (semi-blefe ou valor):
$$EV=f\,P+(1-f)\,[\,e(P+B)-(1-e)B\,]$$
$f$: fração de folds. $e$: equity **contra as mãos que pagam**, não contra o range inteiro.

**Raise all-in** sobre uma aposta $A$ do vilão, com pote $P$ antes dela e all-in total $S$:
$$EV=f(P+A)+(1-f)\,[\,e(P+S)-(1-e)S\,]$$

**Value bet:** só adiciona valor se $e>\frac12$ contra as mãos que pagam (quando a alternativa é check e showdown). Com $e_c$ de equity contra o range que paga e aposta $B$, o ganho extra em relação ao check é $c\cdot(2e_c-1)\cdot B$, com $c$ a frequência de call.

::: math Por que 50% e não outro número
Compare apostar e dar check no river, em posição. O pote $P$ você ganha igualmente nos dois casos quando ele paga e está pior, ou perde quando está melhor. A diferença é só a aposta: ganha $B$ quando pago por pior, perde $B$ quando pago por melhor. Diferença: $e_cB-(1-e_c)B=(2e_c-1)B$. Fora de posição, o corte pode ser menor que 50%, porque o check permite ao vilão apostar.
:::

@tool foldeq

## Exemplo completo: o “Scenario A” do MIT

Blinds 125/250, ante 25 por jogador, heads-up. O BB tem 1.100; você, no SB, tem mais e recebe [9s 6h].

| Desfecho | Probabilidade | Valor |
|---|---|---|
| BB folda | 72,4% | +425 |
| BB paga e você ganha | $27{,}6\%\cdot34{,}3\%=9{,}5\%$ | +1.250 |
| BB paga e você perde | $27{,}6\%\cdot65{,}7\%=18{,}1\%$ | −950 |

$$EV=0{,}724\cdot425+0{,}095\cdot1.250-0{,}181\cdot950\approx+254$$

Foldar 96o “porque é lixo” custa 254 fichas, mais de um big blind. O slide seguinte compara: esse fold é pior que pagar um all-in com [3c 4d] contra AKs.

@tool ev

## Decisões com múltiplos resultados e streets

Em árvores com mais de uma decisão, calcule de trás para a frente: resolva o river, substitua pelo valor, resolva o turn. Isso se chama **indução retroativa** e é o que um solver faz em escala.

::: ex Duas apostas ou uma?
Flop: pote 6. Você pode (A) apostar 4 e desistir no turn ou (B) apostar 4 e depois 10. Vilão folda ao flop 45%. Quem paga o flop folda ao turn 50%. Você não tem equity.

- (A) $0{,}45\cdot6-0{,}55\cdot4=+0{,}5$.
- (B) no turn o pote é 14: $0{,}5\cdot14-0{,}5\cdot10=+2$ quando chega lá. Total: $0{,}45\cdot6+0{,}55\cdot(-4+2)=+1{,}6$.

O segundo barrel vale por si **e** aumenta o valor do primeiro.
:::

## Resultado e decisão

| | Resultado bom | Resultado ruim |
|---|---|---|
| **Decisão boa** | Merecido | *Bad beat*: repita |
| **Decisão ruim** | Sorte: o caso mais perigoso | Merecido |

O quadrante perigoso é o da decisão ruim premiada, porque ensina errado. Will Ma conta a parábola de quem desce no ponto de ônibus errado, acha 1.000 dólares e para de analisar a distração. Ganhar 10.000 onde se podia ganhar 12.000 é um **erro de 2.000**.

::: tip EV perdido
Ao revisar mãos, anote o EV da melhor opção menos o da escolhida. Um fold certo por 0,02 BB e um erro de 3 BB não merecem o mesmo tempo de estudo.
:::

::: solved Exercício resolvido: 3-bet all-in com [As 5s]
Você tem 20 BB no BB. O BTN abre 2,1 BB com 40% das mãos. Pote: $2{,}1+0{,}5+1+1=4{,}6$ (SB, seu blind e ante). Você arrisca 19. Suponha que ele pague com 28% do range e que você tenha 35% quando pago.

Quando pago, o que você ganha é $4{,}6+17{,}9=22{,}5$; o que perde é 19.
$$EV=0{,}72\cdot4{,}6+0{,}28\,(0{,}35\cdot22{,}5-0{,}65\cdot19)=3{,}31+0{,}28\cdot(-4{,}48)=+2{,}06\text{ BB}$$
Quase todo o lucro vem dos folds. Se o vilão folda só 45%: $2{,}07+0{,}55\cdot(-4{,}48)=-0{,}39$. **A mesma mão muda de sinal com a tendência do adversário.**
:::
`,
    links: ['equity|a variável e das fórmulas', 'mdf-alpha|a variável f das fórmulas', 'decisao-resultado|treinar a separação mental', 'icm-modelo|quando x não é ficha, mas prêmio'],
    sum: ['EV é a média ponderada dos resultados; o fold vale zero a partir da decisão.', 'Equity “quando pago” é contra o range que paga.', 'Value bet no river em posição exige mais de 50% contra o range que paga.', 'Julgue decisões por EV, não por resultado.'], refs: ['mit15-3', 'mit15-4', 'mit16-1', 'top'],
    quiz: [
      { t: 'num', c: 'Expected Value', q: 'Pote 200. Você blefa 150 sem equity e o vilão folda 50%. Qual o EV?', a: 25, tol: .5, u: 'fichas', w: 'O blefe só precisava de 42,9% de folds.', f: '$$0{,}5\\cdot200-0{,}5\\cdot150=25$$' },
      { t: 'num', c: 'Expected Value', q: 'River em posição, pote 100. Você aposta 60; o vilão paga 40% das vezes, e contra o range que paga você tem 65%. Quanto a aposta rende **a mais** que o check?', a: 7.2, tol: .2, u: 'fichas', w: 'O pote é igual nos dois cenários; o acréscimo vem só da aposta.', f: '$$0{,}4\\cdot(2\\cdot0{,}65-1)\\cdot60=7{,}2$$' },
      { t: 'mc', c: 'Equity quando pago', q: 'Você tem 48% de equity contra o range inteiro do vilão e 30% contra as mãos que pagariam sua aposta. No river, apostar por valor é:', o: ['Bom, porque 48% é quase metade || A equity contra o range inteiro não importa quando só parte dele paga.', '*Ruim: quem paga vence você 70% das vezes || A aposta só isola você contra mãos melhores.', 'Bom, porque os folds dão lucro || Os folds vêm de mãos que você já venceria no showdown.', 'Neutro || (2 × 0,30 − 1) é negativo.'], w: 'Value bet se mede contra o **range que paga**.', f: '$$(2\\cdot0{,}30-1)\\cdot B=-0{,}4B$$' },
      { t: 'mc', c: 'Decisão e resultado', q: 'Um jogador paga um all-in com 25% de equity precisando de 33% e ganha o pote. A análise correta é:', o: ['Decisão boa, porque ganhou || Resultado não valida decisão.', '*Decisão ruim: perdeu EV mesmo tendo ganho fichas || Repetida, perde 8 pontos percentuais do pote final por vez.', 'Impossível avaliar com uma única mão || Com equity e preço conhecidos, a avaliação é exata.', 'Decisão neutra || O EV é negativo.'], w: 'O EV do call é $0{,}25-0{,}333=-8{,}3\\%$ do pote final, em média.' },
      { t: 'num', c: 'Indução retroativa', q: 'Pote 10 no turn. Você aposta 10 sem equity: o vilão folda 40%. Se ele paga, você aposta 30 no river e ele folda 60%. Qual o EV do plano completo?', a: 1.6, tol: .15, u: 'fichas', w: 'No river o pote é 30: 0,6 × 30 − 0,4 × 30 = +6.', f: '$$0{,}4\\cdot10+0{,}6\\,(-10+6)=4-2{,}4=1{,}6$$' }] });

  PA.chapter({ id: 'equity', m: 'm2', title: 'Equity: bruta, realizada, negada', min: 26, lv: 2,
    goals: ['Estimar equity de mão contra mão e contra range.', 'Explicar realização de equity e os fatores que a movem.', 'Usar equity denial e fold equity para justificar apostas.'],
    body: String.raw`
::: def Equity
Fração do pote que lhe caberia, em média, se todas as cartas restantes fossem abertas sem mais apostas: $e=P(\text{vencer})+\frac12P(\text{empatar})$ em potes de dois jogadores. A **pot equity** é $e\cdot P$, em fichas.
:::

## Confrontos pré-flop para memorizar

Valores exatos, calculados pela plataforma (e conferidos com a aula 3 do MIT, 2016):

| Tipo | Exemplo | Equity do favorito |
|---|---|---|
| Par contra par menor | AA × KK | 82,0% |
| Par contra duas cartas menores | JJ × T9s | 81,7% |
| Par contra uma overcard | QQ × AJo | 71,7% |
| Dominação | AKo × AQo | 74,4% |
| Duas altas contra par | QQ × AKo | 56,8% para QQ |
| Duas altas contra par baixo | 22 × AKs | 50,1% para 22 |
| Duas vivas maiores | AKs × 76s | 61,1% |
| Cartas intercaladas | A2o × K3o | 61,4% |
| A2o contra conectada suited | A2o × T9s | 51,6% |

::: int O que vale um naipe
AKo × AQs: 70,1%. AKo × AQo: 74,4%. O naipe acrescenta 4 pontos para quem está **atrás** e só 1 para quem está na frente (AKs × AQo: 75,4%). Quem dá all-in costuma estar atrás quando é pago; por isso suited importa mais para quem empurra do que para quem paga.
:::

## Contra um range

Ninguém joga contra uma mão. A equity contra um range é a média ponderada pelos combos:

$$e=\frac{\sum_h w_h\,n_h\,e_h}{\sum_h w_h\,n_h}$$

$n_h$: combos de $h$ após remoção. $w_h$: frequência com que joga assim.

::: ex AQo contra três ranges
| Range do vilão | Equity de AQo |
|---|---|
| JJ+, AK | 28,2% |
| TT+, AQ+ | 34,4% |
| 22+, A2s+, A7o+, K9s+, KJo+, QTs+, JTs | cerca de 57% |

A mão é a mesma; a decisão, não. “AQ é bom?” não tem resposta sem “contra quem, fazendo o quê?”.
:::

@tool equity

## Equity realizada

::: def Fator de realização
$$R=\frac{EV\text{ da mão no pote}}{e\cdot P}$$
$R=1$: recebe exatamente sua equity. $R>1$: recebe mais (posição, nuts, iniciativa). $R<1$: recebe menos (fora de posição, mãos frágeis).
:::

| Aumenta $R$ | Reduz $R$ |
|---|---|
| Estar em posição | Estar fora de posição |
| Suited, conectada | Offsuit, desconectada |
| Range com vantagem no board | Range desfavorecido |
| Iniciativa | Enfrentar adversário agressivo e forte |
| Stack curto (menos folds futuros) | Stack profundo com mão de um par |

::: ill Conta com R
BB enfrenta raise de 2,2 BB, com ante. Falta 1,2; pote antes do call: $2{,}2+0{,}5+1+1=4{,}7$. Preço bruto: $1{,}2/5{,}9=20{,}3\%$. Se a mão realiza 70% da equity ($R=0{,}7$), precisa de $20{,}3/0{,}7=29\%$ de equity bruta. É por isso que 72o (cerca de 30% contra um range largo, mas com $R$ bem menor) continua sendo fold, e 65s é call. Os valores de $R$ são ilustrativos: dependem de solver, posição e stack.
:::

## Negar equity

Quando [Kd Qc] folda para sua aposta de meio pote em [9c 6d 3s], ela abandona cerca de 25% do pote (6 outs, mais backdoors) contra seu [As 9h]. Isso é **equity denial**: ganhar a parcela do adversário sem pagar por ela.

$$\text{ganho por fold}=P\cdot(1-e_{\text{sua contra a mão que folda}})$$

Ela explica apostas com mãos médias vulneráveis: 88 em [7h 5d 2c] aposta pequeno não só por valor, mas porque quase todas as mãos piores têm 6 outs.

::: warn Quando negar não vale a pena
Se as mãos que foldam tinham 5% ou 10% de equity (par contra par menor), há pouco a negar. Dê check e deixe-as blefar.
:::

## Fold equity

A parte do EV que vem dos folds: $f\cdot P$. A aula 3 (2015) separa explicitamente: EV total = parte dos folds + valor de showdown quando pago. Semi-blefes combinam as duas.

**Relação entre as três.** Uma mão pode lucrar *tendo* equity (valor), *tirando* equity dos outros (negação) ou *tirando o pote* (fold equity). Boas apostas geralmente somam duas dessas fontes.

::: err “Tenho 40% de equity, então ganho 40% do pote”
Só em all-in. Fora dele, multiplique por $R$ e some o que acontece nas apostas seguintes.
:::

::: solved Exercício resolvido: range ponderado
Flop [Ks 8d 3h], você tem [Kd Tc]. Vilão dá check-raise com: 88 e 33 (3+3 combos), KQ (2 reis × 4 = 8), e blefes [76s, 54s, A5s] (12 combos), mas só blefa metade das vezes: peso 6.

Equities de KT neste flop: contra sets 2%; contra KQ 14%; contra os blefes 88%.
$$e=\frac{6\cdot0{,}02+8\cdot0{,}14+6\cdot0{,}88}{20}=\frac{0{,}12+1{,}12+5{,}28}{20}=32{,}6\%$$
Se ele blefa sempre (12 combos): $\frac{0{,}12+1{,}12+10{,}56}{26}=45{,}4\%$. A incerteza sobre a frequência de blefe move 13 pontos: muito mais que qualquer precisão extra nas equities individuais. **Gaste seu esforço estimando os pesos.**
:::
`,
    links: ['pot-odds|onde a equity é comparada ao preço', 'valor-posicao|a maior fonte de realização', 'range-conceito|construir o range que entra na média'],
    sum: ['Equity é a parcela média do pote sem apostas futuras.', 'Contra range, é a média ponderada pelos combos e pelas frequências.', 'Realização converte equity bruta em EV; posição e jogabilidade a aumentam.', 'Apostar pode ganhar por valor, por negar equity ou por fold equity.'], refs: ['mit16-1', 'mit16-3', 'mit15-3'],
    quiz: [
      { t: 'mc', c: 'Equity pré-flop', q: 'Em qual confronto o **azarão** tem mais equity?', o: ['KK contra AA || 18%.', 'AQo contra AKo || 25,6%.', '*T9s contra A2o || 48,4%: quase um coin flip.', 'KQs contra AA || Cerca de 17%.'], w: 'Cartas vivas, conectadas e do mesmo naipe se defendem muito bem contra um ás fraco.' },
      { t: 'num', c: 'Equity contra range', q: 'O range do vilão tem 9 combos contra os quais você tem 20% e 15 combos contra os quais tem 70%. Qual a sua equity?', a: 51.25, tol: .8, u: '%', w: 'Média ponderada pelos combos.', f: '$$\\frac{9\\cdot0{,}2+15\\cdot0{,}7}{24}=\\frac{12{,}3}{24}=51{,}25\\%$$' },
      { t: 'mc', c: 'Realização de equity', q: 'No BB, contra open do BTN com 60 BB, duas mãos têm a mesma equity bruta (40%): [Kd 4c] e [8s 7s]. Por que 87s tem EV maior?', o: ['Porque tem mais equity || O enunciado diz que são iguais.', '*Porque realiza mais: faz draws fortes e nuts, e raramente fica dominada || K4o faz pares dominados e folda muito.', 'Porque 87s é mão de blefe || Isso ajuda, mas é parte da jogabilidade, não o princípio completo.', 'Não tem: mesma equity, mesmo EV || Só valeria em all-in.'], w: 'Fora de posição, o fator R separa mãos de mesma equity.' },
      { t: 'mc', c: 'Equity denial', q: 'Flop [8d 5s 2h], você tem [9c 9h] e o vilão deu check. Qual é o melhor argumento para apostar?', o: ['Descobrir onde está || Informação não é motivo.', '*Há valor de pares piores e as overcards que foldam tinham cerca de 25% de equity || Soma valor e negação.', 'Proteger contra trincas || Contra trincas você perde; não há proteção.', 'Evitar que ele blefe || Induzir blefes de mãos sem equity seria até bom.'], w: 'Mãos médias vulneráveis ganham muito ao negar equity, sobretudo em boards baixos.' },
      { t: 'num', c: 'Realização de equity', q: 'O preço é 22% e você estima que sua mão realiza 80% da equity. Que equity bruta precisa?', a: 27.5, tol: .4, u: '%', w: 'Divida o preço pelo fator de realização.', f: '$$\\frac{22\\%}{0{,}8}=27{,}5\\%$$' }] });

  PA.chapter({ id: 'mdf-alpha', m: 'm2', title: 'A matemática das apostas: alfa, MDF e blefe : valor', min: 24, lv: 2,
    goals: ['Derivar alfa, MDF e a proporção de blefes a partir da indiferença.', 'Relacionar tamanho da aposta a frequências de fold, call e blefe.', 'Saber quando se afastar do MDF.'],
    body: String.raw`
Três números respondem a três perguntas sobre a mesma aposta. Seja $s=B/P$ o tamanho em potes.

| Pergunta | Fórmula | Em $s$ |
|---|---|---|
| Quantos folds meu blefe precisa? (**alfa**) | $\alpha=\frac{B}{P+B}$ | $\frac{s}{1+s}$ |
| Quanto do range devo defender? (**MDF**) | $\frac{P}{P+B}=1-\alpha$ | $\frac{1}{1+s}$ |
| Quantos blefes por combo de valor? | $\frac{B}{P+B}$ | $\frac{s}{1+s}$ |
| Que fração das apostas é blefe? | $\frac{B}{P+2B}$ | $\frac{s}{1+2s}$ |

## Derivação 1: alfa

Um blefe sem equity ganha $P$ quando dá certo e perde $B$ quando não:
$$fP-(1-f)B=0\;\Rightarrow\;f=\frac{B}{P+B}=\alpha$$

## Derivação 2: MDF

Se o defensor folda **mais** que $\alpha$, qualquer par de cartas lucra apostando. Para impedir isso, deve continuar com pelo menos $1-\alpha$ do range. Esse mínimo é a *minimum defense frequency*.

## Derivação 3: blefe e valor

Agora do lado do defensor, com uma mão que só ganha de blefes. Se $q$ é a fração de blefes, pagar rende $q(P+B)-(1-q)B$. Torná-lo indiferente exige:
$$q=\frac{B}{P+2B}$$
que são exatamente as **pot odds** oferecidas. A razão blefe/valor é $\frac{q}{1-q}=\frac{B}{P+B}$.

@tool mdf

## A tabela completa

| Aposta | Alfa | MDF | Blefes por valor | % de blefes |
|---|---|---|---|---|
| 25% | 20% | 80% | 0,20 | 16,7% |
| 33% | 24,8% | 75,2% | 0,25 | 19,9% |
| 50% | 33,3% | 66,7% | 0,33 | 25% |
| 66% | 39,8% | 60,2% | 0,40 | 28,4% |
| 75% | 42,9% | 57,1% | 0,43 | 30% |
| 100% | 50% | 50% | 0,50 | 33,3% |
| 150% | 60% | 40% | 0,60 | 37,5% |
| 200% | 66,7% | 33,3% | 0,67 | 40% |

::: int Leia a tabela como uma negociação
Apostas maiores pedem mais folds, mas também permitem **mais blefes** por mão de valor. Por isso ranges polarizados gostam de apostas grandes: cada mão muito forte “carrega” mais blefes. Apostas pequenas quase não precisam funcionar, e o defensor precisa continuar com quase tudo.
:::

## Fold equity com equity

Se o blefe tem equity $e$ quando pago, os folds necessários caem:
$$f=\frac{-X}{P-X},\qquad X=e(P+B)-(1-e)B$$

::: ex Regra rápida da aula 3 (MIT, 2015)
“Folds necessários ≈ $\frac{B}{P+B}-1{,}5\,e$.” Pote 775, aposta 450, $e=16\%$: regra, $37\%-24\%=13\%$; exato, $X=196-378=-182$, $f=\frac{182}{957}=19\%$. A regra é otimista aqui; use a fórmula ou a ferramenta em decisões grandes.
:::

@tool bluffvalue

## Limites do MDF

O MDF responde a uma única ameaça: o blefe com **quaisquer duas cartas**. Ele não diz com quais mãos defender nem é sempre o ideal.

1. **Se o vilão tem poucos blefes possíveis**, defender o MDF é pagar demais. River em que todos os draws completaram: folde mais.
2. **Se os blefes dele têm equity** (flop e turn), foldar um pouco mais que $\alpha$ não lhe dá lucro automático, porque dar check também tinha valor para ele.
3. **Multiway**, a defesa é dividida: cada jogador defende menos. Com dois defensores iguais, cada um pode foldar $\sqrt\alpha$: contra aposta de pote, 70,7%, não 50%.
4. **Sob ICM**, foldar mais que $\alpha$ é normal.
5. **Pré-flop**, o BB nunca defende o MDF cheio contra opens fortes: o range do agressor não é “qualquer carta”.

::: gto Em equilíbrio
No river heads-up, com o agressor polarizado, o defensor segue o MDF com suas melhores mãos que vencem blefes e o agressor blefa na razão $\frac{B}{P+B}$.
:::

::: exp Contra pessoas reais
Se o vilão blefa menos que a razão de equilíbrio, foldar **todas** as mãos que só ganham de blefe é a melhor resposta, não apenas “um pouco mais”. A perda por seguir o MDF contra quem nunca blefa é alta.
:::

::: solved Exercício resolvido: construir um river
Você chega ao river com 20 combos de valor e aposta 75% do pote. Quantos blefes? $20\cdot0{,}429=8{,}6$ combos. Se você tem 25 draws perdidos, apostar todos daria $25/45=56\%$ de blefes: o vilão paga sempre e lucra $0{,}56\cdot1{,}75-0{,}44\cdot0{,}75=+0{,}65$ pote por mão. Escolha 8 ou 9, os que têm os melhores blockers, e desista dos demais. Ou aumente para 1,5 pote: 12 blefes passam a caber.
:::
`,
    links: ['gto-indiferenca|a teoria por trás da indiferença', 'sizing|escolher tamanho a partir do range', 'populacao|o que as pessoas realmente fazem'],
    sum: ['Alfa = B/(P+B): folds que um blefe puro precisa.', 'MDF = 1 − alfa: defesa mínima contra blefe com qualquer mão.', 'Blefes por valor no river = B/(P+B).', 'MDF é teto de vigilância, não regra: falha contra ranges sem blefes, multiway e sob ICM.'], refs: ['mit15-8', 'mit15-3', 'mit16-1', 'mop'],
    quiz: [
      { t: 'num', c: 'Break-even do blefe', q: 'Um blefe de 1,25 pote precisa funcionar quantas vezes?', a: 55.56, tol: .8, u: '%', w: 'Alfa com s = 1,25.', f: '$$\\frac{1{,}25}{2{,}25}=55{,}6\\%$$' },
      { t: 'mc', c: 'MDF', q: 'O vilão aposta o pote no river. Você tem 60 combos, dos quais 18 vencem algumas apostas de valor, 20 só vencem blefes e 22 não vencem nada. Pelo MDF, você deve continuar com:', o: ['Os 38 que vencem alguma coisa || Seriam 63% do range; o MDF contra pote é 50%.', '*30 combos: os 18 melhores e 12 dos que só vencem blefes || 50% de 60, escolhendo os de melhor blocker.', 'Só os 18 || Seriam 30%: um blefe com qualquer carta lucraria.', 'Os 60 || Pagar com ar não vence nem blefes.'], w: 'MDF diz a quantidade; a qualidade vem da ordem do seu range e dos blockers.' },
      { t: 'num', c: 'Proporção blefe:valor', q: 'Você quer apostar 2 potes no river com 9 combos de valor. Quantos blefes equilibram?', a: 6, tol: .2, u: 'combos', w: 'Overbets permitem mais blefes.', f: '$$9\\cdot\\frac{2}{3}=6$$' },
      { t: 'mc', c: 'Limites do MDF', q: 'Num live de baixo limite, um jogador passivo aposta o pote no river depois de três streets de check-call. Você tem um bluff catcher. O melhor é:', o: ['Pagar 50% das vezes, pelo MDF || O MDF protege contra blefes que esse perfil quase não faz.', '*Foldar sempre: a frequência de blefe dele está muito abaixo de 33% || Contra range sem blefes, bluff catcher tem equity próxima de zero.', 'Aumentar para representar mais força || Ele tem mão feita e paga.', 'Pagar sempre, para não ser explorado || Ninguém o está explorando; ele simplesmente tem a mão.'], w: 'MDF é defesa contra um adversário capaz de blefar demais. A resposta máxima contra quem não blefa é foldar todos os bluff catchers.' },
      { t: 'tf', c: 'Blefes e tamanho', a: true, q: 'Em equilíbrio no river, quanto maior a aposta, maior a proporção de blefes que o agressor pode ter.', w: 'A fração $\\frac{s}{1+2s}$ cresce com $s$: 25% com meio pote, 33% com pote, 40% com dois potes.', x: 'A intuição de que “aposta grande é valor” descreve tendências de população, não o equilíbrio.' }] });

  PA.chapter({ id: 'variancia', m: 'm2', title: 'Variância, desvio-padrão e o longo prazo', min: 26, lv: 2,
    goals: ['Calcular variância e desvio-padrão de uma decisão e de um conjunto.', 'Estimar quantos torneios são necessários para confiar em um ROI.', 'Interpretar downswings como consequência matemática.'],
    body: String.raw`
::: def Variância e desvio-padrão
$$Var(X)=E[(X-\mu)^2]=E[X^2]-\mu^2\qquad \sigma=\sqrt{Var(X)}$$
$\mu=E[X]$ é a média. O desvio-padrão $\sigma$ tem a mesma unidade dos resultados e mede a oscilação típica ao redor da média.
:::

::: ex Um all-in de 100 BB com 80%
Ganha 100 com 0,8 e perde 100 com 0,2. $\mu=60$. $E[X^2]=10.000$. $Var=10.000-3.600=6.400$, $\sigma=80$ BB. Mesmo num confronto excelente, a oscilação de uma única mão é maior que o lucro esperado.
:::

## Somar eventos independentes

Para $n$ eventos independentes:
$$\mu_n=n\mu\qquad\sigma_n=\sigma\sqrt n$$

O lucro esperado cresce com $n$; a oscilação, só com $\sqrt n$. **Esta é a razão matemática pela qual a habilidade vence no longo prazo.** A razão sinal/ruído $\frac{\mu\sqrt n}{\sigma}$ cresce sem limite, mas devagar: para dobrar a nitidez, são necessárias quatro vezes mais mãos.

## Lei dos Grandes Números

A **média** $\bar X_n$ converge para $\mu$. Com erro-padrão
$$EP=\frac{\sigma}{\sqrt n}$$

::: err O que a lei não diz
Ela não diz que perdas serão compensadas. A diferença absoluta em relação ao esperado, $\sigma\sqrt n$, **aumenta** com o tempo; é a diferença *dividida por $n$* que some.
:::

## MTT: o caso extremo

Num torneio, você perde 1 buy-in em cerca de 83% das vezes e, raramente, ganha dezenas ou centenas. O desvio-padrão por torneio depende do tamanho do field:

@chart sdfield

::: math Quantos torneios para confiar no seu ROI?
Com ROI real de 20% e $\sigma=6{,}2$ buy-ins (field de 1.000):
- 1.000 torneios: $EP=6{,}2/\sqrt{1000}=19{,}6\%$. Intervalo de 95%: de **−18% a +58%**.
- Para margem de ±10 pontos: $n=\left(\frac{1{,}96\cdot6{,}2}{0{,}10}\right)^2\approx14.800$ torneios.

A maioria dos jogadores nunca terá amostra para medir o próprio ROI com precisão. É preciso avaliar o jogo também pela **qualidade das decisões**.
:::

@chart normal

## Downswings esperados

Simulando jogadores com ROI de 20% ao longo de 1.000 torneios (premiação sintética, 15% pagos):

| Field | Desvio por torneio | Terminam no prejuízo | Pior downswing mediano | Downswing em 5% dos casos |
|---|---|---|---|---|
| 45 | 3,2 BI | 2% | 58 BI | 102 BI |
| 180 | 4,2 BI | 7% | 76 BI | 143 BI |
| 1.000 | 6,2 BI | 16% | 108 BI | 215 BI |
| 5.000 | 9,3 BI | 28% | 141 BI | 274 BI |

Leia a linha de 1.000: um jogador **vencedor** tem 16% de chance de terminar mil torneios no vermelho, e o downswing *normal* passa de 100 buy-ins.

@tool torneios-sim

## Assimetria

A distribuição de MTT não é uma curva normal: é muito assimétrica à direita. A mediana fica abaixo da média. Em termos práticos, **a maior parte dos jogadores, na maior parte do tempo, está abaixo do próprio valor esperado**, e uma minoria de vezes um grande resultado puxa a média.

::: warn Consequência para o tilt
Sentir-se azarado é o estado estatisticamente normal de quem joga MTTs de field grande. Não é evidência de injustiça nem de que você joga mal: é a forma da distribuição.
:::

## ROI e ITM

$$ROI=\frac{\text{prêmios}-\text{custos}}{\text{custos}}\qquad ITM=\frac{\text{vezes premiado}}{\text{torneios}}$$

ITM estabiliza rápido (variância pequena), mas diz pouco. ROI diz tudo, mas estabiliza devagar. Acompanhe os dois e, principalmente, sua distribuição de colocações.

## Comparar decisões com variâncias diferentes

Em cEV, maior variância não é pior: escolha o maior EV. A variância importa quando afeta algo fora do modelo: bankroll (risco de ruína), ICM (a utilidade das fichas é côncava) e seu estado mental. Evitar uma decisão de EV positivo “por ser variante” tem custo e precisa de motivo.

::: solved Exercício resolvido: foi sorte?
Alguém joga 400 torneios de field médio ($\sigma=4{,}2$) e tem ROI de +35%. $EP=4{,}2/20=21\%$. Intervalo: −6% a +76%. Com 95% de confiança ainda não se pode excluir que ele seja um jogador neutro. A estimativa pontual é boa notícia; a certeza, não.
:::
`,
    links: ['bankroll-base|transformar σ em regra de banca', 'ruina|risco de ruína', 'metricas|medir resultado sem se enganar', 'tilt-tipos|o efeito psicológico'],
    sum: ['O lucro cresce com n; a oscilação, com √n.', 'Erro-padrão do ROI = σ/√n; em MTT, σ costuma ficar entre 3 e 10 buy-ins.', 'Downswings acima de 100 buy-ins são normais para vencedores em fields grandes.', 'A distribuição de MTT é assimétrica: a mediana fica abaixo da média.'], refs: ['mit1805', 'mit16-1', 'mop', 'levitt'],
    quiz: [
      { t: 'num', c: 'Variância', q: 'Uma aposta ganha 3 com 40% e perde 1 com 60%. Qual o desvio-padrão?', a: 1.96, tol: .04, u: '', w: 'Média: 0,4·3 − 0,6 = 0,6.', f: '$$E[X^2]=0{,}4\\cdot9+0{,}6=4{,}2;\\;Var=4{,}2-0{,}36=3{,}84;\\;\\sigma=1{,}96$$' },
      { t: 'num', c: 'Erro-padrão', q: 'Com σ = 5 buy-ins por torneio, qual o erro-padrão do ROI após 2.500 torneios?', a: 10, tol: .1, u: '%', w: 'Divida pela raiz da amostra.', f: '$$\\frac{5}{\\sqrt{2500}}=0{,}10$$' },
      { t: 'mc', c: 'Lei dos Grandes Números', q: 'Após 100 lançamentos de moeda houve 60 caras. Após mais 9.900 lançamentos, o mais provável é que:', o: ['As coroas tenham compensado as 10 caras a mais || Não há compensação.', '*A proporção esteja próxima de 50%, com o excesso de cerca de 10 caras diluído || 5.010 em 10.000 é 50,1%.', 'Continue em 60% || Os novos lançamentos têm média 50%.', 'Haja excesso de coroas || Nada empurra o resultado para o outro lado.'], w: 'O desvio não é corrigido, é diluído.' },
      { t: 'mc', c: 'Downswing', q: 'Um jogador de ROI real de 20% em fields de 1.000 está há 90 buy-ins em downswing. A leitura mais correta é:', o: ['Seu ROI caiu abaixo de zero || Um downswing desse tamanho é comum mesmo com ROI de 20%.', '*É um resultado comum: a mediana do pior downswing em mil torneios passa de 100 buy-ins || Revise decisões, mas não conclua pela sequência.', 'Deve subir de limite para recuperar || Aumenta o risco de ruína no pior momento.', 'O software está viciado || Hipótese extraordinária para algo esperado.'], w: 'A decisão correta é checar bankroll, revisar amostras de mãos e seguir o plano.' },
      { t: 'tf', c: 'Variância e decisão', a: false, q: 'Longe da premiação, com bankroll adequado, entre duas jogadas com EV de +1,2 BB e +0,8 BB, deve-se escolher a segunda se ela tiver bem menos variância.', w: 'Em cEV, sem pressão de ICM e com banca adequada, maximiza-se o EV: +1,2.', x: 'A redução de variância só paga quando fichas perdidas custam mais que fichas ganhas, como sob ICM ou sub-bankroll.' }] });

  PA.exam('m2', [
    { t: 'num', c: 'Combinatória e blockers', q: 'Board [Ad Kh 7s]. Você tem [Ac Qd]. Quantos combos de **AK** o vilão pode ter?', a: 6, tol: 0, u: 'combos', w: 'Restam 2 ases e 3 reis.', f: '$$2\\cdot3=6$$' },
    { t: 'mc', c: 'EV integrado', q: 'Flop, pote 20, você tem [Jh Th] em [Qh 8h 3c] (12 outs: 9 copas e 3 noves). O vilão aposta 20 e restam 60 a cada um. Você estima que um all-in de 80 total faz ele foldar 40%, e quando paga sua equity é 42%. Qual o EV do all-in?', o: ['Cerca de −4 || Falta somar os folds.', '*Cerca de +13 || 0,4·40 + 0,6·(0,42·100 − 0,58·80).', 'Cerca de +25 || Ignora o que se perde quando pago e derrotado.', 'Cerca de 0 || Os folds dão lucro claro.'], w: 'Quando ele folda você ganha 40 (pote mais a aposta). Quando paga, ganha 20 + 80 = 100 ou perde 80.', f: '$$0{,}4\\cdot40+0{,}6\\,(42-46{,}4)=16-2{,}6=+13{,}4$$' },
    { t: 'num', c: 'Bayes', q: 'Um vilão desconhecido: 20% da população blefa muito (50% das apostas grandes no river são blefe) e 80% blefa pouco (15%). Qual a chance média de blefe numa aposta grande dele?', a: 22, tol: .5, u: '%', w: 'Probabilidade total.', f: '$$0{,}2\\cdot0{,}5+0{,}8\\cdot0{,}15=0{,}22$$' },
    { t: 'mc', c: 'Regra do 4', q: 'Por que multiplicar 15 outs por 4 dá uma resposta ruim no flop?', o: ['Porque há 46 cartas e não 47 || O erro disso é pequeno.', '*Porque soma casos em que as duas cartas ajudam, que são muitos com 15 outs || 60% contra 54,1% exatos.', 'Porque 15 outs nunca são limpos || Pode haver outs limpos; o problema é aritmético.', 'Porque a regra só vale no turn || No turn usa-se ×2.'], w: 'A sobreposição cresce com o quadrado dos outs.', f: '$$1-\\frac{32}{47}\\cdot\\frac{31}{46}=54{,}1\\%$$' },
    { t: 'num', c: 'Erro-padrão', q: 'Quantos torneios são necessários para ter erro-padrão de ROI de 5% com σ = 6 buy-ins?', a: 14400, tol: 200, u: 'torneios', w: 'Inverta EP = σ/√n.', f: '$$n=\\left(\\frac{6}{0{,}05}\\right)^2=14.400$$' }]);
})(typeof globalThis !== 'undefined' ? globalThis : this);
