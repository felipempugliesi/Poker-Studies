(function (g) {
  'use strict';
  const PA = g.PA, L = (id, y, a, t, i, u, n, f) => PA.library.push({ id, y, a, t, i, u, n, f });
  const O15 = 'https://ocw.mit.edu/courses/15-s50-poker-theory-and-analytics-january-iap-2015/', O16 = 'https://ocw.mit.edu/courses/15-s50-how-to-win-at-texas-holdem-poker-january-iap-2016/';
  const y1 = 'Cursos universitários (MIT)', y2 = 'Artigos científicos', y3 = 'Material em português', y4 = 'Livros', y5 = 'Plataformas e conteúdo educacional', y6 = 'Ferramentas abertas usadas aqui';
  L('mit15', y1, 'Kevin Desmond e convidados', '15.S50 Poker Theory and Analytics', 'MIT OpenCourseWare, IAP 2015', O15, 'Curso com slides e casos. Base dos módulos de matemática, pré-flop e torneios.');
  L('mit15-1', y1, 'Kevin Desmond', 'Aula 1: Introduction', 'MIT OCW 15.S50, 2015', O15 + 'resources/mit15_s50iap15_l1_intro', 'Stack efetivo, M de Harrington, formas de medir resultado.', '9d135ec110a473ab76fdf34ddaf5e665_MIT15_S50IAP15_L1_Intro.pdf');
  L('mit15-2', y1, 'Joel Fried', 'Aula 2: Analytical Techniques', 'MIT OCW 15.S50, 2015', O15 + 'resources/mit15_s50iap15_l2_analysis', 'Pontos de decisão, filtros e uso honesto de bancos de mãos.', '9ebe68c1fa1e9346c4cd74e120e680e8_MIT15_S50IAP15_L2_Analysis.pdf');
  L('mit15-3', y1, 'Kevin Desmond', 'Aula 3: Basic Strategy', 'MIT OCW 15.S50, 2015', O15 + 'resources/mit15_s50iap15_l3_basic', 'Pot odds, implied odds, fold equity e semi-blefe.', 'b224c39d36b136343a739f53ee3c24f2_MIT15_S50IAP15_L3_Basic.pdf');
  L('mit15-4', y1, 'Kevin Desmond', 'Aula 4: Pre-flop Analysis', 'MIT OCW 15.S50, 2015', O15 + 'pages/lecture-notes', 'Push/fold, range contra range, Sklansky–Karlson.', '8826933a49d89d788b584cdd41f69182_MIT15_S50IAP15_L4_PreFlop.pdf');
  L('mit15-5', y1, 'Kevin Desmond', 'Aula 5: Tournaments', 'MIT OCW 15.S50, 2015', O15 + 'pages/lecture-notes', 'Ciclo de vida do torneio, zonas de M, ICM, bankroll.', '46fde8cc2fdf3e4e0453fe3730680a5e_MIT15_S50IAP15_L5_Tournmt.pdf');
  L('mit15-6', y1, 'Aaron Brown', 'Aula 6: Poker Economics', 'MIT OCW 15.S50, 2015', O15 + 'pages/lecture-notes', 'Relação histórica entre poker e finanças.', '89425bceecb71c4904a1545c4811af44_MIT15_S50IAP15_L6_PokerEcon.pdf');
  L('mit15-7', y1, 'Bill Chen', 'Aula 7: Cepheus and Computer Poker Algorithms', 'MIT OCW 15.S50, 2015', O15 + 'resources/mit15_s50iap15_l7_gametheor', 'Nash, regret matching, CFR e seus limites.', 'de12f68318d55abed783652357da6a5f_MIT15_S50IAP15_L7_GameTheor.pdf');
  L('mit15-8', y1, 'Matt Hawrilenko', 'Aula 8: Game Theory for Humans', 'MIT OCW 15.S50, 2015', O15 + 'pages/lecture-notes', 'Jogos didáticos, “conheça sua própria distribuição”, jogo exploratório.', 'fc980934ed65eb7080df8069e9c22428_MIT15_S50IAP15_L8_Decisions.pdf');
  L('mit16', y1, 'Will Ma', '15.S50 How to Win at Texas Hold’em Poker', 'MIT OpenCourseWare, IAP 2016', O16, 'Curso com vídeos, slides e listas.');
  L('mit16-1', y1, 'Will Ma', 'Aula 1: decisões e níveis de raciocínio', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'EV contra resultado, stack efetivo, posição, equity.', '344b1adafb254e9925e712d0e1832129_MIT15_S50IAP16_L1.pdf');
  L('mit16-2', y1, 'Will Ma', 'Aula 2: pós-flop', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'C-bet, check-raise, implied odds, blefe com draws.', 'mit15_s50iap16_l2.pdf');
  L('mit16-3', y1, 'Will Ma', 'Aula 3: torneios e all-ins pré-flop', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'Equities para memorizar, Nash, reraise.', 'aa986499d8d260e79708c7c48ebc1b0c_MIT15_S50IAP16_L3.pdf');
  L('mit16-4', y1, 'Will Ma', 'Aula 4: teoria de reraise e textura', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'Polarização e sizing conforme o board.', '7cbdefd67186f0bbfb56790b976d7a82_MIT15_S50IAP16_L4.pdf');
  L('mit16-6', y1, 'Will Ma', 'Aula 6: ICM', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'Cálculo manual do ICM e corolários.', '5a8392e939175758331a28be9a64645c_MIT15_S50IAP16_L6.pdf');
  L('mit16-7', y1, 'Will Ma', 'Aula 7: análise combinatória de uma mão', 'MIT OCW 15.S50, 2016', O16 + 'pages/lecture-slides/', 'Eliminação bayesiana de combos, excesso de confiança.', 'ca4ca289859d44b9af3b786d4a5360f5_MIT15_S50IAP16_L7.pdf');
  L('mit1412', y1, 'Muhamet Yildiz', '14.12 Economic Applications of Game Theory: Lecture Notes', 'MIT OpenCourseWare, 2012', 'https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2012/pages/lecture-notes', 'Nash, estratégias mistas e jogos de informação incompleta, com pouca matemática.');
  L('mit14126', y1, 'Muhamet Yildiz', '14.126 Game Theory', 'MIT OpenCourseWare, 2016', 'https://ocw.mit.edu/courses/14-126-game-theory-spring-2016', 'Tratamento de pós-graduação.');
  L('mit1805', y1, 'Jeremy Orloff e Jonathan Bloom', '18.05 Introduction to Probability and Statistics: Readings', 'MIT OpenCourseWare, 2014', 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2014/pages/readings/', 'Contagem, Bayes, variância, TCL e intervalos de confiança.');
  L('cepheus', y2, 'M. Bowling, N. Burch, M. Johanson, O. Tammelin', 'Heads-up Limit Hold’em Poker is Solved', 'Science 347(6218), 145–149, 2015. DOI 10.1126/science.1259433', 'https://webdocs.cs.ualberta.ca/~bowling/publications/b2hd-15science.html', 'Primeira variante relevante de poker essencialmente resolvida, com CFR+.');
  L('cfr', y2, 'M. Zinkevich, M. Johanson, M. Bowling, C. Piccione', 'Regret Minimization in Games with Incomplete Information', 'NeurIPS (NIPS), 2007', 'https://papers.nips.cc/paper/2007/hash/08d98638c6fcd194a4b1e6992063e944-Abstract.html', 'Artigo original do CFR, a base dos solvers.');
  L('deepstack', y2, 'M. Moravčík e outros', 'DeepStack: Expert-Level Artificial Intelligence in No-Limit Poker', 'Science, 2017. arXiv 1701.01724', 'https://arxiv.org/abs/1701.01724', 'No-limit heads-up com busca e aprendizado profundo.');
  L('pluribus', y2, 'N. Brown, T. Sandholm', 'Superhuman AI for multiplayer poker', 'Science 365(6456), 885–890, 2019. DOI 10.1126/science.aay2400', 'https://par.nsf.gov/servlets/purl/10119653', 'Seis jogadores. Não há garantia de Nash fora de jogos de soma zero para dois.');
  L('jam2', y2, 'P. B. Miltersen, T. B. Sørensen', 'A near-optimal strategy for a heads-up no-limit Texas Hold’em poker tournament', 'AAMAS, 2007', 'https://www.itu.dk/~trbj/papers/poker.pdf', 'Mostra que all-in ou fold é quase ótimo com stacks curtos heads-up.');
  L('jam3', y2, 'S. Ganzfried, T. Sandholm', 'Computing an approximate jam/fold equilibrium for 3-player no-limit Texas Hold’em tournaments', 'AAMAS, 2008', 'https://aamas.csc.liv.ac.uk/Proceedings/aamas08/proceedings/pdf/paper/AAMAS08_0313.pdf', 'Equilíbrio all-in ou fold com três jogadores, partindo do ICM.');
  L('harville', y2, 'D. A. Harville', 'Assigning Probabilities to the Outcomes of Multi-Entry Competitions', 'Journal of the American Statistical Association 68(342), 312–316, 1973', 'https://doi.org/10.1080/01621459.1973.10482425', 'O modelo de corridas de cavalos que virou o ICM.');
  L('gilbert', y2, 'G. T. Gilbert', 'The Independent Chip Model and Risk Aversion', 'arXiv 0911.3100, 2009', 'https://arxiv.org/abs/0911.3100', 'Prova que apostas justas em fichas reduzem o valor esperado em prêmios.');
  L('ruinicm', y2, 'P. Diaconis, S. N. Ethier', 'Gambler’s Ruin and the ICM', 'arXiv 2011.07610, 2020', 'https://arxiv.org/abs/2011.07610', 'Compara o ICM com o passeio aleatório exato.');
  L('icmval', y2, 'arXiv 2506.00180', 'Empirical Validation of the Independent Chip Model', 'arXiv, 2025', 'https://arxiv.org/abs/2506.00180', 'Testa o ICM contra dados de torneios.');
  L('dcm', y2, 'arXiv 2102.07738', 'The Dependent Chip Model (DCM): a simple and more realistic alternative to the ICM', 'arXiv, 2021', 'https://arxiv.org/abs/2102.07738', 'Modelo alternativo ao ICM.');
  L('levitt', y2, 'S. D. Levitt, T. J. Miles', 'The Role of Skill versus Luck in Poker: Evidence from the World Series of Poker', 'NBER Working Paper 17023, 2011', 'https://www.nber.org/papers/w17023', 'Na WSOP 2010, jogadores previamente classificados como habilidosos tiveram ROI acima de 30%; os demais, cerca de −15%.');
  L('ninja', y3, 'Poker Ninja Grind', 'Guia Completo de Poker', 'E-book', '', 'Regras, posições, tilt, bankroll e caderno prático.', 'Guia-Completo-de-Poker-Poker-Ninja-Grind.pdf');
  L('chapa', y3, 'Elton “MunhozVs” Rezende', 'Domine as principais probabilidades do poker', 'E-book, PokerNaChapa.com.br', '', 'Tabelas de probabilidade.', 'Ebook-Domine-as-principais-probabilidades-do-poker-PokerNaChapa.com_.br_.pdf');
  L('mop', y4, 'Bill Chen, Jerrod Ankenman', 'The Mathematics of Poker', 'ConJelCo, 2006', '', 'A referência teórica de jogos didáticos e risco de ruína.');
  L('top', y4, 'David Sklansky', 'The Theory of Poker', 'Two Plus Two, 1999', '', 'Teorema fundamental do poker, semi-blefe, gap concept.');
  L('hoh', y4, 'Dan Harrington, Bill Robertie', 'Harrington on Hold’em, volumes 1 a 3', 'Two Plus Two, 2004–2006', '', 'Clássico de torneios: M, zonas de stack, bolha. Parte das recomendações está datada.');
  L('tendler', y4, 'Jared Tendler, Barry Carter', 'The Mental Game of Poker', 'Jared Tendler LLC, 2011', '', 'Tipologia do tilt e aprendizado por estágios.');
  L('gtow', y5, 'GTO Wizard', 'GTO Wizard Blog', 'Plataforma de estudo', 'https://blog.gtowizard.com', 'Artigos teóricos gratuitos; o solver é pago.');
  L('psl', y5, 'PokerStars', 'PokerStars Learn', 'Plataforma educacional', 'https://www.pokerstars.com/poker/learn/', 'Lições gratuitas por nível. A disponibilidade varia por país.');
  L('sps', y5, 'Sky Matsuhashi', 'Smart Poker Study', 'Podcast e site', 'https://www.smartpokerstudy.com', 'Método de estudo e uso de HUD.');
  L('pn', y5, 'PokerNews', 'PokerNews Strategy', 'Portal', 'https://www.pokernews.com/strategy/', 'Artigos introdutórios e notícias.');
  L('chartjs', y6, 'Chart.js', 'Chart.js 4', 'Licença MIT, incluída em vendor/chartjs', 'https://www.chartjs.org', 'Gráficos.');
  L('katex', y6, 'Khan Academy', 'KaTeX', 'Licença MIT, incluída em vendor/katex', 'https://katex.org', 'Fórmulas.');
  L('fonts', y6, 'Rasmus Andersson; Adobe', 'Inter e Source Serif 4', 'SIL Open Font License, incluídas em vendor/fonts', 'https://fontsource.org', 'Tipografia.');

  PA.audit = String.raw`
## Auditoria das fontes

Ao recalcular os materiais do repositório, encontramos pontos em que o número impresso não confere. A plataforma usa os valores corrigidos.

| Fonte | O que está escrito | O que o cálculo mostra |
|---|---|---|
| E-book Poker na Chapa, tabela “5 de 52” | Par: 4,225% | **42,257%** (1.098.240 de 2.598.960): erro de vírgula |
| Guia Ninja Grind, faixas por posição | UTG “10–12%” com 77+, AJs+, AQo+, KQs | A lista soma **6,6%**. O mesmo ocorre em CO (20,1%, não 25–30%) e BTN (28,5%, não 35–45%) |
| MIT 2015, aula 3, exemplo K♦T♥ | “\$100 de \$575, cerca de 1%” | É **17,4%**; a conclusão (caro demais para 10%) continua certa |
| MIT 2015, aula 3, exemplo de EV | Aposta de 60 com perda de 30 na conta | Com call de 60 e 25% de equity, $EV=0{,}25\cdot160-0{,}75\cdot60=-5$ |
| MIT 2015, aula 3, semi-blefe do TT resumido | Pote de 625 no resumo de fórmulas | O exemplo usa pote de 375; o resultado 218,75 é o correto |
| MIT 2015, aula 8, slide “Call = S/(1+S)” | \$1.080.000 em \$720.000: call = 1,5/(1+1,5) = 40% | O número 40% está certo, mas a fórmula é $1/(1+S)=1/2{,}5$, como nos demais slides |

Também tratamos como **datadas** algumas recomendações de 2004–2016, como dar c-bet de 2/3 do pote sempre que se abriu, nunca limpar no small blind e evitar overbets. Os capítulos explicam por que a prática mudou.

**Referência não localizada:** o plano original citava “Poker Math Coach”. Não encontramos um site ou autor com esse nome em busca pública, então ele não entrou na lista.
`;
  PA.validationNotes = String.raw`
## Onde o modelo tem limites

- **Push/fold com vários jogadores:** no máximo um pagador. Comparado aos ranges de Nash da aula 3 do MIT (2016), o erro fica entre 1 e 3 pontos percentuais com 5 a 15 BB em posições médias e finais. Em posição inicial com menos de 5 BB o modelo superestima muito os all-ins (UTG com 3 BB: a aula indica 24%).
- **ICM:** o cálculo Malmuth–Harville é exato, mas o **modelo** é uma aproximação: ignora posição, blinds futuros e habilidade.
- **Equity por Monte Carlo:** usada só quando a enumeração seria lenta. A margem de erro de 95% aparece ao lado.
- **Resultados de torneios:** premiação e distribuição de colocações são sintéticas.
- **Ranges com stacks acima de 15 BB:** são exemplos didáticos, não saídas de solver.

O mesmo conjunto de testes roda fora do navegador com ${'`node tests/run.js`'}.
`;
  PA.helpText = String.raw`
## Como usar a Poker Academy

A plataforma funciona sem internet e sem cadastro. Abra o arquivo ${'`index.html`'} em qualquer navegador atual.

### Ordem de estudo sugerida

1. Siga os módulos em ordem. Cada capítulo supõe os anteriores.
2. Leia, faça os exercícios do fim do capítulo e só então marque como concluído.
3. Use a ferramenta indicada no capítulo com números das **suas** mãos.
4. Ao terminar um módulo, faça a avaliação. Abaixo de 70%, revise antes de seguir.
5. Volte todos os dias à **Revisão espaçada**: leva poucos minutos e é onde o conteúdo se fixa.

### Uma rotina semanal realista

| Dia | Atividade | Tempo |
|---|---|---|
| Seg, qua, sex | Um capítulo com exercícios | 40 min |
| Ter, qui | Treino infinito de cálculo e uma ferramenta | 20 min |
| Dia de jogo | Sessão com um único foco de estudo; salvar 3 mãos difíceis | livre |
| Dom | Laboratório: analisar as 3 mãos; revisão espaçada | 45 min |

### O que os selos significam

- **cálculo exato:** fórmula fechada ou enumeração completa.
- **solver de modelo simplificado:** equilíbrio de um jogo reduzido, com hipóteses declaradas.
- **exemplo didático:** ranges ou números escolhidos para ensinar, não extraídos de solver.

### Seus dados

O progresso fica no armazenamento local do navegador. Limpar os dados do navegador apaga o progresso: exporte de vez em quando em [[history|Histórico e dados]]. Para mudar de aparelho, exporte em um e importe no outro.

### Atalhos

${'`/`'} ou ${'`Ctrl+K`'} abre a busca. ${'`Esc`'} fecha.

### Jogo responsável

Este é um material de estudo. Poker a dinheiro envolve risco de perda e é restrito a maiores de 18 anos. Se o jogo estiver prejudicando sua vida financeira, familiar ou emocional, pare e procure ajuda; no Brasil, os Jogadores Anônimos mantêm grupos gratuitos e o CVV atende pelo telefone 188.
`;
})(typeof globalThis !== 'undefined' ? globalThis : this);
