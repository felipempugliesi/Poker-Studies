(function (g) {
  'use strict';
  const PA = g.PA;
  PA.module({ id: 'm14', n: 14, lv: 3, title: 'Análise de Mãos', short: 'Um método em oito passos e o uso honesto do seu banco de dados.', intro: 'Estudar mãos sem método é contar histórias. Aqui está um roteiro que separa resultado de decisão, transforma dúvidas em números e produz regras que você consegue aplicar na próxima sessão.', tools: ['equity', 'combos', 'river', 'icm-decision', 'postflop'] });
  PA.module({ id: 'm15', n: 15, lv: 2, title: 'Psicologia e Mental Game', short: 'Tilt, variância emocional, rotina e decisões sob pressão.', intro: 'Seu nível real é o que você joga na oitava hora, depois de uma bad beat. Este módulo trata a mente como mais uma variável do EV: mensurável, treinável e responsável por boa parte dos leaks.', tools: ['torneios-sim', 'variancia'] });
  PA.module({ id: 'm16', n: 16, lv: 2, title: 'Bankroll Management', short: 'Banca, risco de ruína, limites e métricas de resultado.', intro: 'Um jogador vencedor pode quebrar. A gestão de banca é a matemática que impede a variância de encerrar uma carreira lucrativa, e a honestidade de reconhecer quando o problema não é a variância. Resultados passados não garantem resultados futuros.', tools: ['bankroll', 'kelly', 'roi', 'itm', 'variancia', 'torneios-sim'] });

  PA.chapter({ id: 'metodo', m: 'm14', title: 'O método de oito passos', min: 20, lv: 3,
    goals: ['Reconstruir uma mão sem viés de resultado.', 'Percorrer contexto, ranges, equity, EV e alternativas.', 'Terminar cada análise com uma regra testável.'],
    body: String.raw`
## Antes: escreva sem justificar

Registre fatos, não opiniões. **Não anote o que o vilão mostrou** até terminar. O resultado contamina a análise.

## Os oito passos

1. **Contextualização.** Formato, fase, blinds, ante, stacks de todos, posições, perfis, ICM.
2. **Problema estratégico.** Uma frase: “pagar ou foldar o river?”. Se há três dúvidas, são três análises.
3. **Construção dos ranges.** O seu e o dele, do pré-flop até o ponto. Conte combos.
4. **Equity.** Sua mão contra o range dele em cada street.
5. **EV.** Preço, alfa, MDF; EV de cada opção.
6. **Alternativas.** Todas, inclusive as que você não considerou na hora.
7. **Erros possíveis.** De informação, de cálculo, de execução ou emocionais.
8. **Conclusão.** A melhor linha, o tamanho do erro em BB e **uma regra**.

O [[lab|laboratório de análise]] segue esse roteiro com suas mãos; a [[hands|biblioteca]] mostra exemplos resolvidos.

## Análise de sensibilidade

::: math A pergunta que vale mais que a equity exata
Para cada premissa, ache o **ponto de virada**. Exemplo: o call precisa de 30%. Com 18 combos de valor, são necessários $\frac{0{,}3\cdot18}{0{,}7}=7{,}7$ combos de blefe. Pergunta útil: “ele tem pelo menos 8 combos de blefe aqui?”. Se há 24 draws perdidos, basta que blefe um terço deles.
:::

Se a conclusão só muda com premissas absurdas, a decisão é robusta. Se muda com 5% de diferença, a mão é marginal: pare de estudá-la.

## Classifique o erro

| Tipo | Exemplo | Correção |
|---|---|---|
| **Conhecimento** | Não sabia o range de reshove | Estudo teórico |
| **Leitura** | Range do vilão errado | Anotações, HUD |
| **Execução** | Sabia, mas apertou o botão errado | Rotina |
| **Emocional** | Sabia, e pagou por raiva | Mental game |
| **Nenhum** | Cooler ou bad beat | Seguir em frente |

## Quais mãos revisar

- As de dúvida, não as de maior pote.
- As que **ganhou** jogando mal.
- Situações que se repetem: BB contra BTN vale mais que quads contra straight flush.

Dez mãos bem analisadas por semana superam cem olhadas.

::: err Conclusão sem regra
“Foi um cooler” ou “joguei bem” não muda nada. “Contra passivo, foldar top pair a raise no turn com SPR acima de 3” muda.
:::

::: solved Exercício resolvido: análise compacta
**Contexto:** MTT, 60 restantes de 800, longe de salto. HJ (28 BB, TAG) abre 2,1; você no BB com [Js Ts], 34 BB, paga. Flop [Jd 7s 4s] (pote 5,7): check, 2,5, você? 

1–2. Contexto dado; problema: call ou check-raise?
3. HJ: 21% de abertura; aposta quase tudo com pares bons, draws e ar.
4. JT com flush draw contra AJ, KJ, QJ, overpairs, sets, AK/AQ: cerca de 60% no total; 45% contra o que continua num all-in.
5. Check-raise all-in de 25,9: ganha 8,2 com folds. Se ele folda 50%: $4{,}1+0{,}5\,[0{,}45\cdot(5{,}7+25{,}9)-0{,}55\cdot25{,}9]=4{,}1+0{,}5\cdot(14{,}2-14{,}2)=+4{,}1$. O pote que já era seu com call vale cerca de $0{,}6\cdot8{,}2\cdot0{,}9=4{,}4$ mais o futuro, menos 2,5.
6. Check-raise para 7 mantém blefes e chega ao all-in no turn.
7. Erro possível: pagar e foldar turns de overcard.
8. **Regra:** top pair + flush draw com SPR até 5 aumenta o flop.
:::
`,
    links: ['range-conceito|passo 3', 'equity|passo 4', 'ev|passo 5', 'banco-dados|escolher o que revisar'],
    sum: ['Reconstrua sem o resultado.', 'Contexto, problema, ranges, equity, EV, alternativas, erros, conclusão.', 'Procure o ponto de virada de cada premissa.', 'Cada análise termina com uma regra.'], refs: ['mit15-2', 'mit16-7', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Método de análise', q: 'Qual é o maior problema de começar a revisão pelo que o vilão mostrou?', o: ['Perde tempo || Não é o ponto.', '*Você ajusta o range dele ao resultado e julga a decisão com informação que não tinha || Viés retrospectivo.', 'É proibido || Não é.', 'O vilão pode ter mentido || Cartas mostradas são reais.'], w: 'A decisão deve ser julgada pelo que era possível saber.' },
      { t: 'num', c: 'Ponto de virada', q: 'Preço de 25%. Você conta 21 combos de valor. Quantos combos de blefe são necessários para o call empatar?', a: 7, tol: .2, u: 'combos', w: 'b/(b+21) = 0,25.', f: '$$b=\\frac{0{,}25\\cdot21}{0{,}75}=7$$' },
      { t: 'mc', c: 'Tipos de erro', q: 'Você sabia que o fold era correto, mas pagou depois de perder dois potes. O erro é:', o: ['De conhecimento || Você sabia.', 'De leitura || A leitura estava certa.', '*Emocional || Pede trabalho de mental game, não mais teoria.', 'Nenhum || Houve perda de EV.'], w: 'Classificar o erro define a correção.' },
      { t: 'tf', c: 'Seleção de mãos', a: true, q: 'Revisar mãos que você ganhou é tão importante quanto revisar as que perdeu.', w: 'Decisões ruins premiadas são as que mais se repetem.', x: 'Quem só revisa derrotas treina pessimismo, não decisão.' }] });

  PA.chapter({ id: 'banco-dados', m: 'm14', title: 'Banco de mãos, filtros e pontos de decisão', min: 14, lv: 3,
    goals: ['Usar filtros para isolar decisões repetidas.', 'Evitar os três usos inúteis de estatísticas.', 'Montar um ciclo mensal de correção de leaks.'],
    body: String.raw`
::: def Ponto de decisão (aula 2, MIT 2015)
Qualquer momento em que você pode dar check, apostar, pagar, aumentar ou foldar. É **interessante** quando o EV das opções não é claro para você.
:::

## O que não melhora ninguém

- Olhar o **gráfico** de lucros. Que decisão mudaria por causa dele?
- Analisar **sorte** (linha de all-in EV), “mesmo que faça você se sentir melhor”.
- Estatísticas **irrelevantes** ou sem amostra.

## O ciclo que melhora

1. Filtre um tipo de decisão.
2. Construa um modelo mental dos jogadores naquele ponto.
3. Ajuste o modelo com estatísticas e notas.
4. Avalie as opções.
5. Volte ao 1.

## Filtros que rendem

| Filtro | Pergunta |
|---|---|
| BB × steal, 15 a 40 BB | Defendo o suficiente? Com quais offsuit? |
| Open e enfrentei all-in | Paguei o que deveria? |
| C-bet flop, check turn | Desisto demais? |
| River, enfrentei aposta de 60% ou mais, paguei | Quantas vezes ganhei? O preço justificava? |
| 10 a 15 BB, todos foldaram | Quais mãos deixei de empurrar? |
| SB × BB | Quanto perco por 100? |

::: math Avaliar calls de river
Em 80 calls contra apostas médias de 70% do pote, você ganhou 21 (26%). Preço médio: 29%. Erro-padrão: $\sqrt{0{,}26\cdot0{,}74/80}=4{,}9\%$. A diferença de 3 pontos está dentro do ruído, mas a direção sugere **não** pagar mais do que já paga.
:::

## Ciclo mensal

- **Semana 1:** escolha um leak pelo produto frequência × custo.
- **Semana 2:** estude a teoria e monte ranges.
- **Semana 3:** jogue com foco nele; marque mãos.
- **Semana 4:** refiltre e compare.

Ferramentas gratuitas e pagas de banco de mãos existem; confira as regras do seu site. Sem software, uma planilha com posição, stack, mão, ação e dúvida já serve.

::: solved Exercício resolvido: ler um filtro
200 oportunidades de all-in do CO com 10 a 12 BB, todos foldaram. Você empurrou 41 (20,5%). O equilíbrio com ante é de 32 a 34%. Erro-padrão: 2,9 pontos: a diferença de 12 é real. Faltam cerca de 25 all-ins a cada 200. Com ganho médio de 0,3 BB cada, 7,5 BB perdidos em 200 oportunidades: pequeno por mão, grande por torneio, pois ocorre no fim, com stacks que valem muito.
:::
`,
    links: ['hud|estatísticas', 'leaks|prioridade', 'metodo|análise de cada mão'],
    sum: ['Filtre decisões, não resultados.', 'Um leak por mês, com começo e fim medidos.', 'Compare frequências com o erro-padrão.', 'Gráficos de sorte não melhoram o jogo.'], refs: ['mit15-2', 'sps'],
    quiz: [
      { t: 'mc', c: 'Uso de banco de dados', q: 'Qual consulta tem maior chance de melhorar seu jogo?', o: ['Gráfico de lucro do ano || Não aponta decisão.', 'Quantas vezes perdi com AA || Resultado, não decisão.', '*Mãos em que abri do BTN, levei 3-bet do BB e paguei || Ponto de decisão repetido.', 'EV ajustado dos all-ins || Mede sorte.'], w: 'O filtro certo isola uma escolha sua.' },
      { t: 'num', c: 'Erro-padrão', q: 'Você deu c-bet em 120 de 160 flops. Qual a margem de erro (95%) dessa frequência?', a: 6.7, tol: .4, u: 'p.p.', w: 'p = 75%.', f: '$$1{,}96\\sqrt{\\frac{0{,}75\\cdot0{,}25}{160}}=6{,}7\\%$$' },
      { t: 'tf', c: 'Uso de banco de dados', a: false, q: 'Se sua linha de EV de all-ins está acima da linha de lucro, isso prova que você joga bem.', w: 'Mostra apenas azar nos all-ins. Não diz se as decisões que levaram a eles eram boas.', x: 'É o consolo mais popular e menos informativo.' }] });

  /* ---------------- MENTAL ---------------- */
  PA.chapter({ id: 'tilt-tipos', m: 'm15', title: 'Tilt: tipos, gatilhos e protocolo', min: 18, lv: 2,
    goals: ['Reconhecer seus tipos de tilt pelos primeiros sinais.', 'Estimar o custo do tilt em BB e em ROI.', 'Aplicar um protocolo de interrupção.'],
    body: String.raw`
::: def Tilt
Qualquer estado emocional que faz suas decisões se afastarem do que você **sabe**. Não é só raiva: euforia, tédio e medo também tiram EV.
:::

## Tipos

| Tipo | Gatilho | Sinal precoce | Como aparece no jogo |
|---|---|---|---|
| **Raiva** (*steaming*) | Bad beat | Mandíbula tensa, digitar no chat | 3-bets e calls agressivos |
| **Desespero** | Perda acumulada | Procurar buy-in maior | Subir de limite, mais mesas |
| **Injustiça** | Sequência de azar | “Sempre comigo” | Passividade: “vou perder mesmo” |
| **Euforia** | Vitórias | “Hoje estou lendo todos” | Hero calls, blefes ruins |
| **Tédio** | Muitos folds | Abrir outra aba | KTo de UTG |
| **Vingança** | Um jogador | Só olhar para ele | Mãos ruins contra o alvo |
| **Medo** | Bolha, prêmio grande | Coração acelerado no fold | Foldar demais, limpar |

Jared Tendler, referência no tema, insiste: o tilt é **sintoma** de uma crença errada (por exemplo, “se jogo bem, devo ganhar hoje”). Corrigir a crença cura mais do que respirar fundo.

## Quanto custa

::: math Uma estimativa
Você joga 40 torneios por mês com ROI de 15% em nível A. Em 15% deles entra em tilt e joga com ROI de −40%.
$$0{,}85\cdot15\%+0{,}15\cdot(-40\%)=6{,}75\%$$
O tilt consumiu mais da **metade** do lucro. Reduzi-lo para 5% das vezes leva o ROI a 12,3%: quase o dobro, sem aprender um conceito novo.
:::

## Protocolo

1. **Nomeie.** “Isto é tilt de injustiça.” Dar nome recruta a parte racional.
2. **Pause.** Um *orbit* fora ao vivo; 90 segundos longe da tela online. Não registre novos torneios.
3. **Corrija a crença** com uma frase preparada: “20% é uma vez em cada cinco”.
4. **Simplifique.** Nos próximos 15 minutos, só decisões padrão; nenhum hero call.
5. **Limite duro.** Se o sinal voltar, feche as inscrições e termine só o que está aberto.

::: tip Escreva antes da sessão
“Meu gatilho é ___. Meu primeiro sinal é ___. Quando acontecer, vou ___.” Planos específicos funcionam melhor que intenções.
:::

::: err “Jogo melhor com raiva”
Você joga mais **rápido** com raiva. Confira no banco: compare o ROI dos torneios registrados depois de uma eliminação com menos de 5 minutos de intervalo.
:::

::: solved Exercício resolvido: desmontar uma crença
**Pensamento:** “Perdi seis flips seguidos, o site é viciado.” **Conta:** a chance de seis derrotas seguidas a 50% é $\frac{1}{64}=1{,}6\%$. Em 200 flips por ano, o número esperado de sequências de seis ou mais é cerca de $195\cdot\frac{1}{64}\cdot\frac12\approx1{,}5$. **Conclusão:** é provável que aconteça **todo ano**. **Frase:** “Isto estava no orçamento.”
:::
`,
    links: ['variancia|a matemática das sequências', 'rotina|prevenção', 'decisao-resultado|a crença central', 'bankroll-base|desespero e limites'],
    sum: ['Tilt inclui raiva, euforia, tédio, medo e injustiça.', 'O custo é mensurável e costuma superar o de leaks técnicos.', 'Protocolo: nomear, pausar, corrigir, simplificar, limitar.', 'Corrija a crença que gera o sintoma.'], refs: ['tendler', 'ninja', 'mit16-7'],
    quiz: [
      { t: 'mc', c: 'Tipos de tilt', q: 'Após ganhar dois torneios, um jogador começa a dar hero calls e registra um buy-in cinco vezes maior. Isso é:', o: ['Confiança justificada || Dois resultados não mudam o nível.', '*Tilt de euforia || Excesso de confiança também reduz EV.', 'Boa gestão de momento || “Momento” não existe nas cartas.', 'Tilt de vingança || Não há alvo.'], w: 'Tilt é desvio do que você sabe, em qualquer direção emocional.' },
      { t: 'num', c: 'Custo do tilt', q: 'ROI de 20% em nível normal e −30% em tilt, que ocorre em 10% dos torneios. Qual o ROI médio?', a: 15, tol: .2, u: '%', w: 'Média ponderada.', f: '$$0{,}9\\cdot20-0{,}1\\cdot30=15\\%$$' },
      { t: 'mc', c: 'Protocolo', q: 'Você percebe a mandíbula tensa e quer 3-betar o jogador que o eliminou de um pote. O **primeiro** passo útil é:', o: ['Dar a 3-bet se a mão for razoável || O motivo está contaminado.', '*Reconhecer e nomear o estado antes da próxima decisão || Interrompe o automatismo.', 'Fechar todas as mesas || Pode ser exagero e custa EV.', 'Escrever no chat || Alimenta o ciclo.'], w: 'Nomear cria o espaço em que os outros passos cabem.' },
      { t: 'tf', c: 'Sequências', a: true, q: 'Em 500 all-ins de 80% por ano, é praticamente certo ocorrer pelo menos uma sequência de duas derrotas seguidas.', w: 'A chance de duas seguidas é 4%; com 499 pares, esperam-se cerca de 16 a 20 ocorrências.', x: 'Achar que é raro alimenta o tilt de injustiça.' }] });

  PA.chapter({ id: 'decisao-resultado', m: 'm15', title: 'Decisão, resultado e mentalidade de longo prazo', min: 14, lv: 2,
    goals: ['Avaliar sessões por processo.', 'Lidar com perdas sem distorcer o jogo.', 'Reconhecer vieses cognitivos no poker.'],
    body: String.raw`
## Metas de processo

| Meta de resultado (evite) | Meta de processo (use) |
|---|---|
| “Ganhar 5 buy-ins hoje” | “Contar combos em todo river acima de 10 BB” |
| “Fazer mesa final” | “Empurrar todos os all-ins corretos com 8 a 12 BB” |
| “Recuperar o mês” | “Parar se der dois sinais de tilt” |

Você controla o processo. O resultado é o processo mais ruído, e em MTT o ruído domina por milhares de torneios.

## Nota da sessão

Depois de cada sessão, antes de olhar o saldo, dê de 0 a 10 para: foco, disciplina pré-flop, decisões difíceis, controle emocional. Compare depois com o saldo: a correlação será baixa, e ver isso repetidas vezes **reeduca**.

## Vieses que custam fichas

| Viés | No poker | Antídoto |
|---|---|---|
| **Resultado** | “Ganhou, então foi bom” | EV antes do showdown |
| **Custo afundado** | “Já coloquei 12 BB” | Só importa daqui para a frente |
| **Memória seletiva** | Lembrar só das bad beats | Registrar também quando **você** deu a bad beat |
| **Confirmação** | Procurar motivo para pagar | Escreva um argumento pelo fold |
| **Excesso de confiança** | “Sou o melhor da mesa” | “Se não identifica o fraco, é você” |
| **Aversão à perda** | Dar check com valor fino | Conta do ganho perdido |
| **Falácia do jogador** | “Agora vem” | Independência |

A aula 7 (2016) liga excesso de confiança à falta de referência clara: é fácil acreditar que se está um passo à frente quando os resultados demoram milhares de mãos para desmentir.

## Gestão de perdas

A aula 5 (2015) descreve o **limiar da miséria**: jogadores perdem mais dinheiro logo depois de perder mais do que haviam planejado. Consequência: defina o limite **antes**. E pense em **períodos até o empate**, não em sequências.

::: tip Três frases úteis
- “Se eu pudesse repetir essa mão mil vezes, faria igual?”
- “O que eu recomendaria a um amigo nessa situação?”
- “Isso é informação ou é ruído?”
:::

## Mentalidade de longo prazo

Longo prazo não é um lugar em que tudo se compensa. É a soma das decisões de hoje. O jogador de longo prazo aceita três coisas: (1) meses negativos virão; (2) alguns nunca serão compensados; (3) a única parte sob controle é a próxima decisão.

::: solved Exercício resolvido: revisar uma derrota
Eliminado em 12º com AK contra 88, all-in pré-flop de 22 BB após 3-bet. Resultado: ruim. Decisão: contra o range de call dele (77+, AJs+, AQo+), AK tem cerca de 50%, e ele foldava 60%. EV claramente positivo. ICM: 12º a três posições da mesa final, BF de 1,3: exige perto de 50% quando pago, compensado pelos folds. **Nota da decisão: 9. Ação corretiva: nenhuma.** Escrever isso leva dois minutos e evita uma semana de dúvida.
:::
`,
    links: ['ev|a régua', 'variancia|o ruído', 'tilt-tipos|quando a crença falha', 'metodo|análise sem resultado'],
    sum: ['Metas de processo, não de resultado.', 'Dê nota à sessão antes de ver o saldo.', 'Conheça seus vieses e tenha um antídoto para cada um.', 'O longo prazo é a soma das próximas decisões.'], refs: ['mit16-1', 'mit16-7', 'mit15-5', 'tendler', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Metas de processo', q: 'Qual é uma boa meta para hoje?', o: ['Terminar no lucro || Fora do seu controle.', 'Não perder nenhum coin flip || Impossível controlar.', '*Defender o BB contra opens de BTN com o range estudado e marcar três dúvidas || Específica e controlável.', 'Jogar melhor || Vaga.'], w: 'Metas devem ser observáveis e dependentes só de você.' },
      { t: 'mc', c: 'Vieses', q: '“Já coloquei metade do stack, agora tenho que pagar.” Qual viés?', o: ['Confirmação || Seria buscar evidências.', '*Custo afundado || O que importa é o preço agora.', 'Memória seletiva || Não envolve lembrança.', 'Falácia do jogador || Não envolve sequência.'], w: 'O preço pode justificar o call; o investimento passado, não.' },
      { t: 'tf', c: 'Longo prazo', a: false, q: 'No longo prazo, todo o azar é compensado por uma quantidade igual de sorte.', w: 'O desvio absoluto não se anula; ele é diluído por volume maior.', x: 'A crença na compensação gera expectativa e frustração.' }] });

  PA.chapter({ id: 'rotina', m: 'm15', title: 'Rotina, concentração, fadiga e pressão', min: 16, lv: 2,
    goals: ['Montar rotinas de pré e pós-sessão e de estudo.', 'Administrar fadiga e atenção em sessões longas.', 'Decidir sob pressão com um roteiro fixo.'],
    body: String.raw`
## Pré-sessão (15 minutos)

1. **Corpo:** água, refeição leve, banheiro, celular longe.
2. **Estado:** nota de 0 a 10 para sono, humor e energia. Abaixo de 5 em dois: jogue menos ou estude.
3. **Aquecimento:** 10 questões do [[trainer|treino de cálculo]] ou 2 mãos comentadas.
4. **Foco único:** uma habilidade da semana.
5. **Limites:** horário do último registro, stop loss e número máximo de mesas.

## Durante

- **Pausas:** 5 minutos por hora. Levante e olhe longe.
- **Mesas:** a quantidade em que você ainda consegue dizer o stack do BB sem olhar.
- **Marque** mãos com dúvida; não analise durante.

::: math Quanto custa uma mesa a mais?
Se 4 mesas rendem 18% de ROI cada e 8 rendem 7%, com buy-in de 10: $4\cdot1{,}8=7{,}2$ contra $8\cdot0{,}7=5{,}6$ por ciclo. Mais mesas, **menos** dinheiro e mais variância. O ponto ótimo é individual: meça.
:::

## Fadiga cognitiva

MTTs são cruéis: as decisões mais caras vêm na **sexta à décima hora**. Sinais: reler a mesma informação, agir no piloto automático, irritação com barulho.

- Durma. Falta de sono prejudica atenção e avaliação de risco.
- Não registre no começo da noite torneios que terminam às 5h se acorda às 7h.
- Coma pouco e com frequência; evite álcool.
- Reduza mesas conforme avança: na mesa final, **uma**.

## Decidir sob pressão

Roteiro fixo, sempre na mesma ordem (caderno prático do Guia Ninja Grind, adaptado):

1. Qual o stack efetivo e o SPR?
2. Qual a minha posição?
3. O que a ação dele significa?
4. Que range ele tem?
5. Qual o preço?
6. Qual o objetivo da minha ação?
7. O ICM pesa aqui?

Se não consegue explicar a jogada em uma frase, volte ao passo 3. Use o tempo: ao vivo, pedir 30 segundos é normal; online, o banco de tempo existe para a mesa final, não para o nível 2.

## Pós-sessão (15 minutos)

1. Nota de processo (antes do saldo).
2. Três mãos para o [[lab|laboratório]].
3. Uma frase: “Hoje aprendi…”.
4. Desligar de verdade: outra atividade antes de dormir.

## Rotina de estudo

Proporção de partida: **1 hora de estudo para 3 a 4 de jogo**; no início, 1 para 1. Estudo ativo (calcular, prever, testar) vence passivo (assistir). Revisão espaçada fixa: use a [[review|fila de revisão]].

| Semana | Tema | Prática |
|---|---|---|
| 1 | Regras, ranking, posições, mãos iniciais | Ranges e treino de cálculo |
| 2 | Pot odds, outs, flops, c-bet | Simulador pós-flop |
| 3 | Perfis, padrões, tilt, banca | Notas de adversários |
| 4 | Range × range, 3-bet, ICM | Dez mãos próprias |

(Plano de 30 dias, adaptado do Guia Ninja Grind.)

::: err “Vou estudar quando perder”
O estudo por culpa dura três dias. Agende horários fixos, como treino físico.
:::

::: solved Exercício resolvido: um domingo de MTT
Meta: 9 horas. Plano: aquecimento 13h40; registros das 14h às 18h, máximo de 5 mesas; refeição na pausa das 17h55; sem registros após 18h; de 3 mesas para baixo, foco total; stop loss de 12 buy-ins; revisão curta antes de dormir, saldo só na segunda-feira. O plano decide **antes** o que você decidiria mal às 23h.
:::
`,
    links: ['tilt-tipos|limites emocionais', 'metodo|revisão', 'help|plano semanal da plataforma'],
    sum: ['Rotina curta e fixa antes e depois.', 'Mais mesas podem render menos.', 'As decisões mais caras chegam no cansaço: planeje para isso.', 'Sob pressão, siga sempre o mesmo roteiro.'], refs: ['ninja', 'tendler', 'sps'],
    quiz: [
      { t: 'num', c: 'Número de mesas', q: 'Com 6 mesas seu ROI é 12%; com 9, é 7%. Buy-in de 10. Quanto rende a mais, por ciclo, a melhor opção?', a: .9, tol: .05, u: '', w: 'Compare lucro total.', f: '$$6\\cdot1{,}2=7{,}2\\quad9\\cdot0{,}7=6{,}3$$' },
      { t: 'mc', c: 'Fadiga', q: 'São 2h, você está no 8º lugar de 30 e ainda tem 4 mesas de torneios pequenos no início. O mais racional é:', o: ['Manter todas || Atenção dividida na hora mais cara.', '*Priorizar a mesa decisiva e jogar as outras de forma simples, ou abandoná-las || A diferença de valor é enorme.', 'Registrar mais || Piora.', 'Jogar rápido para acabar || Custa EV.'], w: 'Atenção deve seguir o valor em jogo.' },
      { t: 'tf', c: 'Estudo', a: true, q: 'Tentar resolver uma mão antes de ver a análise ensina mais do que ler a análise diretamente.', w: 'A prática de recuperação e o erro corrigido fixam melhor que a exposição passiva.', x: 'Ler dá sensação de fluência, não de domínio.' }] });

  PA.chapter({ id: 'autoavaliacao', m: 'm15', title: 'Autoavaliação de mental game', min: 10, lv: 2,
    goals: ['Mapear seu perfil emocional com um questionário.', 'Escolher uma prioridade para o mês.'],
    body: String.raw`
Responda com honestidade, pensando nas **últimas quatro semanas**. O resultado fica salvo neste navegador e serve para comparar com o mês seguinte. É uma ferramenta de reflexão, não um teste psicológico validado.

@tool mental-check

## Como usar o resultado

Escolha **a dimensão mais baixa** e só ela. Volte ao capítulo indicado, escreva um plano de “se… então…” e refaça o questionário em 30 dias.

::: ex Planos “se… então…”
- **Se** perder um all-in de 80%, **então** levanto, digo “uma em cinco” e jogo as próximas três mãos com o range padrão.
- **Se** pensar em registrar um buy-in acima da minha faixa, **então** fecho o lobby por 10 minutos.
- **Se** estiver na mesa final, **então** fecho as outras mesas e calculo o ICM antes de cada all-in.
:::

::: warn Sinais que pedem ajuda, não técnica
Jogar com dinheiro de contas; esconder perdas; tentar parar e não conseguir; jogar para fugir de angústia; aumentar apostas para sentir o mesmo efeito. Nesses casos, pare e procure apoio profissional. No Brasil: CVV, telefone 188; Jogadores Anônimos.
:::

::: solved Exercício proposto e comentado
Escreva o último momento em que jogou pior do que sabe. Identifique: gatilho, pensamento, sensação, ação, custo estimado em BB. Exemplo: *gatilho:* limper mostrou [7s 2s] depois de me tirar do pote. *Pensamento:* “ele me fez de bobo”. *Sensação:* calor. *Ação:* 3-bet com J8o fora de posição, 14 BB perdidos. *Correção da crença:* ele mostrar uma mão não altera o meu EV; mostrar 72 é presente, porque revela que ele blefa.
:::
`,
    links: ['tilt-tipos|protocolo', 'rotina|prevenção'],
    sum: ['Avalie-se todo mês com as mesmas perguntas.', 'Uma prioridade por vez.', 'Planos “se… então…” são mais eficazes que intenções.', 'Há sinais que exigem ajuda profissional.'], refs: ['tendler', 'ninja'],
    quiz: [
      { t: 'mc', c: 'Planos de ação', q: 'Qual plano tem mais chance de funcionar no momento de tilt?', o: ['“Vou me controlar mais” || Vago.', '“Não vou entrar em tilt” || Nega o gatilho.', '*“Se eu perder com par maior pré-flop, então me levanto antes da próxima mão” || Gatilho e ação definidos.', '“Vou jogar menos quando estiver mal” || Quando? Quanto?'], w: 'O plano precisa dispensar decisão no momento crítico.' },
      { t: 'tf', c: 'Jogo responsável', a: true, q: 'Usar dinheiro destinado a contas para continuar jogando é sinal de alerta, independentemente do nível técnico.', w: 'Pressão financeira distorce decisões e indica perda de controle.', x: 'Nenhum ROI justifica arriscar despesas essenciais.' }] });

  /* ---------------- BANKROLL ---------------- */
  PA.chapter({ id: 'bankroll-base', m: 'm16', title: 'Bankroll: o capital de trabalho', min: 16, lv: 2,
    goals: ['Definir bankroll, buy-in e ABI.', 'Escolher uma faixa de buy-ins conforme formato, ROI e dependência da renda.', 'Separar banca de vida pessoal.'],
    body: String.raw`
::: def
**Bankroll:** dinheiro reservado **exclusivamente** para jogar, cuja perda total não afeta sua vida. **ABI** (*average buy-in*): custo médio por torneio, com taxa e re-entradas. **Banca em buy-ins:** $\frac{\text{bankroll}}{ABI}$.
:::

## Para que serve

Bankroll não torna ninguém vencedor. Ele faz duas coisas: impede que a variância elimine quem **tem** vantagem e permite que você decida pelo EV, não pelo medo. Quem não tem vantagem quebra com qualquer banca, só que mais devagar.

## Faixas de referência

Buy-ins, para jogador **vencedor**:

| Formato | Arriscado | Moderado | Conservador | Fonte da faixa |
|---|---|---|---|---|
| MTT, field até 200 | 50 | 100 | 150 | Fórmula, σ de 4 |
| MTT, field de 1.000 | 100 | 200 | 300+ | Fórmula, σ de 6 |
| MTT, field de 5.000 ou mais | 200 | 400 | 600+ | Fórmula, σ de 9 |
| PKO | 20 a 30% menos que o MTT equivalente | | | Bounties reduzem σ |
| SnG de uma mesa | 30 | 50 | 100 | Guia, MIT |
| Cash NLHE (100 BB) | 20 | 30 | 50+ | Guia, MIT |

::: src As fontes discordam, e com razão
A aula 5 do MIT (2015) sugere de 50 a 100 entradas para MTT, com risco de ruína de 2%. O Guia Ninja Grind: 100 a 200 como conservador. Para fields modernos de milhares de jogadores, a fórmula pede mais: com ROI de 20% e field de 1.000, **285 buy-ins** para 5% de risco. As recomendações antigas supunham fields menores ou ROI maior. (A aula cita 30% de ROI como referência.)
:::

@tool bankroll

## O que puxa a exigência para cima

- Field grande e premiação íngreme.
- ROI baixo ou incerto.
- Renda dependente do poker.
- Impossibilidade de repor a banca.
- Várias re-entradas.

**Para baixo:** disposição real de descer de limite, field pequeno, renda externa.

## Separação absoluta

1. Conta ou carteira separada.
2. Reserva de emergência (3 a 6 meses) **fora** do bankroll.
3. Saques em regra fixa: por exemplo, 30% do lucro do mês quando a banca supera a meta.
4. Profissionais: pague-se um salário; a banca não paga aluguel.

::: err “Tenho 500, jogo o de 50 porque estou bem”
Dez buy-ins em MTT. Mesmo com ROI de 30% num field de 180, a chance de quebrar fica entre 65% e 70%.
:::

::: solved Exercício resolvido: dimensionar
ABI pretendido 5,50, field típico de 800, ROI estimado de 12% (incerto), renda externa. σ perto de 5,8. Para 5% de risco: $B=\frac{-5{,}8^2\ln0{,}05}{2\cdot0{,}12}=\frac{33{,}6\cdot3{,}0}{0{,}24}=420$ buy-ins, ou 2.310. Alternativas: descer o ABI para 2,20 (924) ou jogar fields de 180 (σ 4,2: 220 buy-ins, 1.210). Trocar de **field** cortou a exigência pela metade.
:::
`,
    links: ['ruina|a fórmula', 'variancia|σ', 'limites-shots|subir e descer', 'formatos|σ por formato'],
    sum: ['Bankroll é dinheiro separado, medido em buy-ins.', 'Fields grandes exigem centenas de buy-ins.', 'Trocar de field pode reduzir mais o risco que baixar o buy-in.', 'Sem vantagem, nenhuma banca basta.'], refs: ['mit15-5', 'ninja', 'mop'],
    quiz: [
      { t: 'num', c: 'ABI', q: 'Num mês: 60 torneios de 3,30, 30 de 5,50 e 10 de 11. Qual o ABI?', a: 4.73, tol: .05, u: '', w: 'Média ponderada.', f: '$$\\frac{60\\cdot3{,}3+30\\cdot5{,}5+10\\cdot11}{100}=4{,}73$$' },
      { t: 'mc', c: 'Banca por formato', q: 'Mesmo ROI de 20%. Quem precisa de mais buy-ins?', o: ['SnG de 9 jogadores || σ baixo.', 'MTT de 90 || σ perto de 3,7.', '*MTT de 5.000 || σ perto de 9.', 'Todos igual || A banca cresce com σ².'], w: 'A exigência é proporcional ao quadrado do desvio.' },
      { t: 'tf', c: 'Bankroll e vantagem', a: false, q: 'Um jogador com ROI de −5% e 1.000 buy-ins pode jogar indefinidamente sem quebrar.', w: 'Com média negativa, a ruína é certa; a banca só define quando.', x: 'Gestão de banca não substitui vantagem.' }] });

  PA.chapter({ id: 'ruina', m: 'm16', title: 'Risco de ruína e o efeito do ROI e da variância', min: 18, lv: 3,
    goals: ['Derivar a intuição da fórmula de risco de ruína.', 'Calcular banca para um risco escolhido.', 'Reconhecer os limites da fórmula em MTT.'],
    body: String.raw`
::: def Risco de ruína (RoR)
Probabilidade de perder todo o bankroll algum dia, jogando indefinidamente no mesmo nível, sem saques nem depósitos.
:::

## A fórmula

$$RoR\approx e^{-\frac{2\mu B}{\sigma^2}}$$

$\mu$: lucro médio por torneio em buy-ins (ROI). $\sigma$: desvio por torneio. $B$: banca em buy-ins.

::: math De onde vem
Se $r$ é a chance de um dia perder **1** buy-in a partir de hoje, a chance de perder $B$ é $r^B$: é preciso perder um, depois outro, e assim por diante, de forma independente. Falta $r$. Em um processo com média $\mu$ e variância $\sigma^2$, a exponencial que mantém valor esperado constante (martingale) satisfaz $E[e^{-\theta X}]=1$. Para passos pequenos, $-\theta\mu+\frac{\theta^2\sigma^2}{2}=0$, logo $\theta=\frac{2\mu}{\sigma^2}$ e $r=e^{-\theta}$.
:::

Invertendo: $B=\frac{-\sigma^2\ln(RoR)}{2\mu}$.

## O que a fórmula ensina

1. **Dobrar o ROI corta a banca pela metade.** Estudar é a melhor gestão de banca.
2. **Dobrar o desvio quadruplica a banca.**
3. **Risco cai exponencialmente:** dobrar a banca eleva o risco ao quadrado (de 20% para 4%).

| ROI | σ = 3,2 (45 jogadores) | σ = 4,2 (180) | σ = 6,2 (1.000) | σ = 9,3 (5.000) |
|---|---|---|---|---|
| 10% | 153 | 264 | 576 | 1.296 |
| 20% | 77 | 132 | 288 | 648 |
| 30% | 51 | 88 | 192 | 432 |

(Buy-ins para 5% de risco.)

## Limites

- **Assimetria:** em MTT, ganhos são raros e enormes. A fórmula tende a **superestimar** um pouco o risco; no simulador, com 100 buy-ins e field de 1.000, o risco em 1.000 torneios ficou em 21%, contra 35% da fórmula sem limite de tempo.
- **Você não conhece seu ROI.** Se achar que é 20% e for 8%, o risco real é outro. Use uma estimativa pessimista: ROI observado menos um erro-padrão.
- **Você pode descer.** Quem desce de limite ao perder 30% da banca reduz drasticamente a ruína.

@tool torneios-sim

::: ex Risco com ROI incerto
Banca 200, σ 6. Metade de chance de ROI 25%, metade de 5%. RoR: $e^{-2\cdot0{,}25\cdot200/36}=6\%$ e $e^{-2\cdot0{,}05\cdot200/36}=57\%$. Média: **32%**, embora o ROI médio de 15% sugerisse 19%. A incerteza sobre a vantagem é, ela mesma, um risco.
:::

::: err Usar o risco de ruína para decidir hoje
RoR responde sobre o horizonte infinito, em nível fixo. Para “posso jogar este mês?”, simule o mês.
:::

## Kelly e utilidade

O critério de Kelly maximiza o crescimento do logaritmo da banca. Em eventos de média $\mu$ e variância $\sigma^2$ pequenos, a fração ótima por torneio é cerca de $\frac{\mu}{\sigma^2}$: com ROI de 20% e σ 6, $\frac{0{,}2}{36}=0{,}56\%$, ou **180 buy-ins**. Meio Kelly: 360. Repare como os números coincidem com as faixas conservadoras.

@tool kelly

::: solved Exercício resolvido: subir ou estudar?
Banca de 1.500, ABI 10 (150 BI), ROI 12%, σ 5. $RoR=e^{-2\cdot0{,}12\cdot150/25}=24\%$. Duas opções: depositar mais 750 (225 BI): $e^{-2{,}16}=11{,}5\%$. Estudar até ROI 18%: $e^{-2{,}16}=11{,}5\%$. **O mesmo efeito.** Seis pontos de ROI valem 50% de banca, e continuam rendendo.
:::
`,
    links: ['bankroll-base|faixas', 'variancia|desvio', 'metricas|estimar ROI', 'limites-shots|descer de limite'],
    sum: ['RoR ≈ exp(−2μB/σ²).', 'Banca é proporcional a σ² e inversa ao ROI.', 'Use ROI pessimista: a incerteza aumenta o risco.', 'Descer de limite reduz a ruína mais que qualquer fórmula.'], refs: ['mop', 'mit15-5', 'mit1805'],
    quiz: [
      { t: 'num', c: 'Risco de ruína', q: 'Banca de 120 buy-ins, ROI 25%, σ = 5. Qual o risco de ruína?', a: 9.07, tol: .5, u: '%', w: 'Aplique a exponencial.', f: '$$e^{-2\\cdot0{,}25\\cdot120/25}=e^{-2{,}4}=9{,}1\\%$$' },
      { t: 'mc', c: 'Risco de ruína', q: 'Seu risco de ruína é 30%. Você dobra a banca sem mudar mais nada. O novo risco é:', o: ['15% || Não é linear.', '*9% || 0,3² = 0,09.', '30% || A banca mudou.', '3% || Exagerado.'], w: 'O risco é potência da banca.' },
      { t: 'num', c: 'Banca necessária', q: 'ROI 15%, σ = 4. Quantos buy-ins para risco de 2%? (ln 0,02 = −3,91)', a: 208.6, tol: 4, u: 'BI', w: 'Inverta a fórmula.', f: '$$\\frac{16\\cdot3{,}91}{2\\cdot0{,}15}=208{,}6$$' },
      { t: 'tf', c: 'Incerteza do ROI', a: true, q: 'Não conhecer o próprio ROI com precisão aumenta o risco de ruína em relação ao cálculo com o ROI médio estimado.', w: 'A função é convexa em μ: a média dos riscos supera o risco da média.', x: 'Ignorar isso leva a bancas curtas demais.' }] });

  PA.chapter({ id: 'metricas', m: 'm16', title: 'Medir resultados: ROI, ITM, lucro, volume', min: 14, lv: 2,
    goals: ['Calcular as métricas com os custos certos.', 'Atribuir intervalos de confiança.', 'Montar um registro útil.'],
    body: String.raw`
| Métrica | Fórmula | Diz | Não diz |
|---|---|---|---|
| **Lucro** | prêmios − custos | Dinheiro | Eficiência |
| **ROI** | lucro ÷ custos | Eficiência por real | Por hora |
| **ITM** | premiações ÷ torneios | Consistência | Lucro |
| **ABI** | custos ÷ torneios | Nível médio | |
| **Lucro/hora** | lucro ÷ horas | Valor do tempo | Risco |
| **Mesas finais** | MF ÷ torneios | Ida ao topo | |

Custos incluem taxas, re-entradas, viagens e porcentagens vendidas.

## ROI por média ou por total?

::: math
- **ROI total:** soma dos lucros ÷ soma dos custos. Diz quanto você ganhou.
- **ROI médio:** média dos ROIs de cada torneio. Mede habilidade melhor quando os buy-ins variam muito.
Exemplo: 99 torneios de 1 com ROI de +30% e um de 100 perdido. ROI total: $\frac{29{,}7-100}{199}=-35\%$. ROI médio: $\frac{99\cdot0{,}3-1}{100}=+28{,}7\%$. O buraco é de **gestão**, não de jogo.
:::

@tool roi

## Separe por categoria

Field, velocidade, formato, dia. Mas cuidado: cada corte reduz a amostra. Com 1.000 torneios divididos em 10 categorias, cada uma tem erro-padrão de cerca de 60 pontos de ROI. Procure diferenças enormes ou explicações prévias, não padrões.

## Indicadores que estabilizam antes

- **ITM** e **distribuição de colocações** (quantas vezes no top 1%, 5%, 10%).
- Fichas ganhas sem showdown.
- Qualidade das decisões revisadas (nota média).
- Frequências-chave (defesa de BB, all-ins corretos).

@tool itm

## Registro mínimo

Data, torneio, buy-in total, field, colocação, prêmio, nota de processo, uma observação. Uma planilha resolve.

::: err Escolher a janela
“Desde março estou com 40% de ROI.” Por que março? Porque foi quando ganhou. Use sempre todo o histórico, ou janelas fixas definidas antes.
:::

::: warn Resultados passados não garantem futuros
Fields mudam, adversários melhoram, seu jogo oscila. Trate o ROI histórico como estimativa com margem, e a margem costuma ser maior que a própria estimativa.
:::

::: solved Exercício resolvido: ITM e ROI contam histórias
Jogador X: 800 torneios, ITM de 24%, ROI de −3%, 2 vitórias. Jogador Y: ITM de 15%, ROI de +25%, 7 vitórias. Field paga 15%.

X premia muito mais que a média ($z=\frac{0{,}24-0{,}15}{\sqrt{0{,}15\cdot0{,}85/800}}=7{,}1$: não é acaso) e chega curto. Leak provável: passivo na bolha e no ITM. Y joga para o topo. O ROI de Y tem margem enorme, mas a **estrutura** do resultado de X é o diagnóstico mais seguro: falta agressão com 10 a 25 BB.
:::
`,
    links: ['variancia|erro-padrão', 'premiacao|onde está o dinheiro', 'banco-dados|do número à decisão'],
    sum: ['Inclua todos os custos.', 'ROI total e médio respondem a perguntas diferentes.', 'ITM alto com ROI baixo indica passividade.', 'Não escolha a janela depois de ver o resultado.'], refs: ['mit15-1', 'levitt', 'mit1805'],
    quiz: [
      { t: 'num', c: 'ROI', q: '200 torneios de 22, com 30 re-entradas de 22, e 6.000 em prêmios. ROI?', a: 18.58, tol: .5, u: '%', w: '230 entradas pagas: 5.060.', f: '$$\\frac{6.000-5.060}{5.060}=18{,}6\\%$$' },
      { t: 'mc', c: 'Interpretação de métricas', q: 'ITM de 26% e ROI de −8% em 1.200 torneios (15% pagos) sugerem:', o: ['Azar puro || ITM tão alto não é acaso, e o padrão é coerente.', '*Excesso de cautela perto da premiação, chegando curto || Muitos min-cashes.', 'Agressão demais || Reduziria o ITM.', 'Banca pequena || Não aparece nessas métricas.'], w: 'Premia muito, ganha pouco por premiação.' },
      { t: 'tf', c: 'Seleção de janela', a: false, q: 'Calcular o ROI a partir da data do seu maior prêmio é uma forma justa de medir a evolução recente.', w: 'A escolha da janela depende do resultado: viés de seleção.', x: 'Defina janelas antes de olhar os dados.' }] });

  PA.chapter({ id: 'limites-shots', m: 'm16', title: 'Subir, descer, dar shots e atravessar downswings', min: 14, lv: 2,
    goals: ['Escrever regras de mudança de limite.', 'Planejar shots com perda limitada.', 'Agir em downswings com critérios.'],
    body: String.raw`
## Regras escritas

::: ex Um regulamento simples (MTT, field de até 1.000)
- **Subir** o ABI quando a banca tiver **200** buy-ins do novo nível **e** os últimos 500 torneios tiverem nota de processo média de 7 ou mais.
- **Descer** quando a banca cair a **120** buy-ins do nível atual. Imediato, sem “só mais hoje”.
- **Misturar:** subir em 20% dos torneios por vez, não todos.
:::

As duas fronteiras **não** podem ser iguais: se subir e descer ocorrem no mesmo ponto, você oscila entre níveis a cada torneio.

## Shot taking

::: def Shot
Tentativa planejada em limite acima do habitual, com parte pequena da banca e critério de retorno.
:::

Condições de um bom shot: torneio com field fraco ou valor especial; 3 a 5% da banca no total; decisão tomada dias antes; aceitar a perda como **custo de aprendizado**; não repetir para “recuperar”.

Alternativas de menor variância: **satélites** e **venda de porcentagem**.

::: math Vender ação
Buy-in 100, ROI estimado de 30%. Vendendo 60% a *markup* de 1,1: recebe 66, paga 100, custo próprio de 34. Fica com 40% dos prêmios: valor esperado $0{,}4\cdot130=52$. Lucro esperado: 18 em vez de 30, com desvio de 40% do original. Lucro por risco: quase 50% maior.
O comprador recebe $\frac{0{,}6\cdot130}{66}-1=18\%$ de ROI esperado, se sua estimativa estiver certa.
:::

## Moving up

Subir expõe a adversários melhores: espere ROI **menor**. Se cair de 20% para 12%, a banca necessária sobe 67% em buy-ins. Por isso, 200 buy-ins no nível atual não equivalem a segurança no próximo.

## Moving down

Descer é a única técnica que muda a fórmula de ruína a seu favor. Um jogador que reduz o ABI em proporção à banca praticamente não quebra. O obstáculo é o ego. A frase útil do Guia: “descer de limite não é fracasso; é proteção de capital”.

## Downswing: plano

1. **Banca:** cruzou a fronteira? Desça.
2. **Amostra:** compare com o simulador: é esperado?
3. **Jogo:** revise 30 mãos de decisão, não de resultado. Peça olhar externo.
4. **Volume:** reduza mesas; aumente o estudo.
5. **Cabeça:** se o tilt dobrou, pause por alguns dias.

::: err Stop loss que não para e stop win que atrapalha
Stop loss protege de **você**, não da variância: as cartas não sabem que você perdeu cinco. Em MTT ele vale para *novos registros*. Stop win raramente faz sentido, exceto se vencer muda seu comportamento.
:::

## MTT, cash e PKO

| | MTT | Cash | PKO |
|---|---|---|---|
| Unidade | buy-in | 100 BB | buy-in |
| Banca moderada | 100 a 400 | 30 | 80 a 300 |
| Pode sair quando quiser | Não | Sim | Não |
| Frequência de retorno | ~15% | Metade das sessões | Mais frequente (bounties) |
| Fronteira de descer | 60% da meta de subida | 20 a 25 buy-ins | 60% |

::: solved Exercício resolvido: decidir um shot
Banca 2.000, ABI 8 (250 BI). Um torneio de 55 com field recreativo. Fração: 2,75% da banca. ROI estimado: 25% (field fraco). Risco de 1 entrada: aceitável. Regra: **uma** entrada, sem re-entry; se perder, nenhum outro shot por 200 torneios. Se quiser jogar com mais conforto, vender 50% reduz a exposição a 1,4%. Decidido na quinta para o domingo, não no domingo às 22h.
:::
`,
    links: ['ruina|efeito de descer', 'tilt-tipos|desespero', 'satelites|alternativa ao buy-in'],
    sum: ['Regras de subir e descer escritas e com fronteiras distintas.', 'Shots: pequenos, planejados, sem repetição.', 'Descer é a maior proteção contra a ruína.', 'Em downswing: banca, amostra, jogo, volume, cabeça.'], refs: ['ninja', 'mit15-5', 'mop'],
    quiz: [
      { t: 'mc', c: 'Mudança de limite', q: 'Por que a banca para **subir** deve ser maior que a banca em que se **desce**?', o: ['Por superstição || Há motivo técnico.', '*Para não oscilar entre níveis com cada resultado || Histerese evita vaivém.', 'Porque o rake é menor || Irrelevante.', 'Não precisa || Criaria trocas constantes.'], w: 'Fronteiras iguais fazem um torneio perdido desfazer a subida.' },
      { t: 'num', c: 'Venda de ação', q: 'Você vende 50% de um buy-in de 200 a markup 1,2. Quanto paga do próprio bolso?', a: 80, tol: 0, u: '', w: 'Recebe 0,5 · 200 · 1,2 = 120.', f: '$$200-120=80$$' },
      { t: 'mc', c: 'Downswing', q: 'Você perdeu 45% da banca, segue jogando no mesmo nível e está com 80 buy-ins (regra: descer em 120). O melhor é:', o: ['Subir para recuperar || Multiplica o risco de ruína.', 'Manter: é só variância || Pode ser, mas a regra existe para isso.', '*Descer já e revisar o jogo || Cumprir a regra reduz a ruína; a revisão testa a vantagem.', 'Parar para sempre || Desproporcional.'], w: 'A regra foi escrita para o momento em que é difícil segui-la.' },
      { t: 'tf', c: 'Descer de limite', a: true, q: 'Um jogador que ajusta o buy-in proporcionalmente à banca tem risco de ruína muito menor do que indica a fórmula para nível fixo.', w: 'A fórmula supõe que o tamanho da aposta não muda.', x: 'É o principal argumento a favor de regras de descida.' }] });

  PA.exam('m14', [
    { t: 'mc', c: 'Método de análise', q: 'Sua análise conclui “fold” se o vilão blefa menos de 28% e “call” se mais. Você não tem ideia da frequência dele. O próximo passo é:', o: ['Escolher a que preferia || Viés.', '*Usar a tendência da população como ponto de partida e anotar a dúvida para observar || Transforma incerteza em plano.', 'Calcular a equity com mais casas decimais || A incerteza é de premissa.', 'Descartar a mão || Perde a aprendizagem.'], w: 'O ponto de virada indica qual informação buscar.' },
    { t: 'num', c: 'EV do erro', q: 'Fold valia 0. Você pagou 12 BB com 22% de equity num pote final de 40 BB. Quanto EV perdeu?', a: 3.2, tol: .1, u: 'BB', w: 'EV do call: 0,22·40 − 12.', f: '$$8{,}8-12=-3{,}2$$' },
    { t: 'mc', c: 'Prioridade de estudo', q: 'Qual mão merece mais estudo?', o: ['Quads contra straight flush, 200 BB || Rara, sem decisão.', '*K9o no BB contra min-raise do BTN com 28 BB || Ocorre toda sessão.', 'AA perdendo para 72o || Resultado.', 'Um blefe que deu certo contra seu amigo || Curiosidade.'], w: 'Frequência × dúvida × custo.' }]);
  PA.exam('m15', [
    { t: 'mc', c: 'Mental game', q: 'Bolha de um torneio importante. Você nota o coração acelerado e quer foldar AQ do BTN com 16 BB contra blinds médios. O que fazer?', o: ['Foldar: o corpo sabe || O corpo reage ao prêmio, não ao EV.', '*Seguir o roteiro: stack, posição, range, preço, ICM, e então decidir || O processo substitui a emoção.', 'Empurrar para acabar com a ansiedade || Troca uma emoção por outra.', 'Pedir conselho || Não é permitido durante a mão.'], w: 'AQ do BTN com 16 BB contra médios é all-in ou raise claro também sob ICM.' },
    { t: 'tf', c: 'Mental game', a: true, q: 'Euforia depois de grandes vitórias pode reduzir o EV tanto quanto raiva depois de derrotas.', w: 'Ambas afastam a ação do que se sabe.', x: 'Só vigiar emoções negativas deixa metade do problema solto.' },
    { t: 'mc', c: 'Vieses', q: 'Você lembra vividamente de três bad beats da semana e de nenhuma em que foi o beneficiado. O antídoto é:', o: ['Jogar mais || Não corrige a memória.', '*Registrar os dois tipos || Dados substituem lembrança.', 'Evitar all-ins || Muda o jogo por um viés.', 'Reclamar no chat || Reforça a lembrança.'], w: 'Memória seletiva.' }]);
  PA.exam('m16', [
    { t: 'num', c: 'Risco de ruína', q: 'ROI 20%, σ 6, banca 250 BI. Risco de ruína?', a: 6.2, tol: .4, u: '%', w: 'Expoente: 2·0,2·250/36 = 2,78.', f: '$$e^{-2{,}78}=6{,}2\\%$$' },
    { t: 'mc', c: 'Efeito do ROI e do σ', q: 'Qual mudança reduz mais a banca necessária?', o: ['Aumentar o ROI em 25% || Reduz a 80%.', '*Reduzir σ pela metade || Reduz a 25%.', 'Aceitar 10% em vez de 5% de risco || Reduz a 77%.', 'Jogar o dobro de volume || Não altera a fórmula.'], w: 'A banca é proporcional a σ².' },
    { t: 'tf', c: 'Resultados passados', a: true, q: 'Um ROI de 60% em 150 torneios de field grande é compatível com um jogador sem vantagem.', w: 'Com σ = 6, o erro-padrão é 49 pontos: 60% está a pouco mais de um erro-padrão de zero.', x: 'Amostras pequenas de MTT dizem muito pouco.' }]);

  /* questionário de mental game */
  const DIM = [['Raiva e bad beats', 'tilt-tipos', ['Depois de uma bad beat, volto ao meu jogo normal em poucos minutos.', 'Não uso o chat nem penso no adversário depois de perder um pote.']], ['Disciplina', 'rotina', ['Respeitei meu horário de parar e meus limites de buy-in.', 'Joguei meu range pré-flop planejado, mesmo entediado.']], ['Medo e pressão', 'rotina', ['Em bolhas e mesas finais, fiz as jogadas que sabia corretas.', 'Aposto valor fino e blefo quando a conta manda.']], ['Confiança calibrada', 'decisao-resultado', ['Depois de ganhar, continuo estudando no mesmo ritmo.', 'Consigo citar três pontos fracos do meu jogo.']], ['Foco no processo', 'decisao-resultado', ['Avalio a sessão antes de olhar o saldo.', 'Reviso mãos que ganhei.']], ['Energia e rotina', 'rotina', ['Dormi e comi bem nos dias de jogo.', 'Fiz aquecimento e revisão curta.']]];
  PA.tool({ id: 'mental-check', name: 'Autoavaliação de mental game', cat: 'Mental game', est: 'autorreflexão', desc: 'Doze afirmações em seis dimensões. Mostra a prioridade do mês e compara com a avaliação anterior.',
    render(el) { const { h, nf } = PA.ui, S = PA.store, ans = {}, res = h('div'); const L = ['Nunca', 'Raramente', 'Às vezes', 'Quase sempre', 'Sempre'];
      DIM.forEach(([d, , qs], i) => { el.append(h('h4', d)); qs.forEach((q, j) => { const k = i + '.' + j, sg = h('div.seg', L.map((t, v) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { ans[k] = v; sg.querySelectorAll('button').forEach(b => { const on = b === e.currentTarget; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); } }, t))); el.append(h('p', { style: 'margin:.6em 0 .4em' }, q), sg); }); });
      el.append(h('button.btn.pri', { type: 'button', style: 'margin:18px 0', onclick: () => { if (Object.keys(ans).length < 12) { res.replaceChildren(h('div.verd.y', `Faltam ${12 - Object.keys(ans).length} respostas.`)); return; } const sc = DIM.map((_, i) => (ans[i + '.0'] + ans[i + '.1']) / 8), old = S.d.mental, mn = sc.indexOf(Math.min(...sc)); S.d.mental = { t: Date.now(), s: sc }; S.save(); res.replaceChildren(h('div.tw', h('table.tb', h('thead', h('tr', h('th', 'Dimensão'), h('th', 'Agora'), h('th', old ? 'Em ' + new Date(old.t).toLocaleDateString('pt-BR') : 'Anterior'))), h('tbody', DIM.map(([d], i) => h('tr', h('td', d), h('td', h('b', nf(sc[i] * 10, 1)), ' / 10'), h('td.muted', old ? nf(old.s[i] * 10, 1) : '—')))))), h('div.verd.y', 'Prioridade do mês: ', h('b', DIM[mn][0]), '. ', h('a', { href: '#/c/' + DIM[mn][1] }, 'Estudar o capítulo indicado'))); } }, 'Ver resultado'), res); } });
})(typeof globalThis !== 'undefined' ? globalThis : this);
