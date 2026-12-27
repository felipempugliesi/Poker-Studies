# Poker Academy

Curso completo de Texas Hold'em No-Limit em português, com ênfase em torneios (MTT). Funciona no navegador, sem instalação, sem cadastro e sem internet.

## Como abrir

| Quero… | Faça |
|---|---|
| Estudar no computador | Baixe o repositório (Code → Download ZIP), descompacte e abra `index.html` |
| Estudar no celular ou levar um arquivo só | Abra `poker-academy-completo.html` (tudo embutido, cerca de 2 MB) |

O progresso fica salvo no navegador. Para trocar de aparelho, use **Histórico e dados → Exportar progresso** e importe no outro. Os dois arquivos acima guardam progresso separadamente.

## O que há dentro

- **16 módulos, 82 capítulos:** fundamentos, matemática, torneios, posições, pré-flop, pós-flop, ranges, stacks, GTO, ICM, fases e formatos (PKO, mystery, satélites), exploração, leitura de adversários, análise de mãos, mental game e bankroll.
- **38 ferramentas:** calculadoras (pot odds, EV, MDF, ICM, bankroll…), solver de push/fold em fichas, ICM e PKO, solver de river (CFR+), equity exata, laboratório de flops, mesa de treino heads-up e simulador de resultados de MTT.
- **388 questões** com correção completa, treino infinito de cálculo, avaliação por módulo, prova geral e certificado de estudo.
- **13 mãos comentadas** e um laboratório para analisar as suas.
- Busca, revisão espaçada, histórico, tempo de estudo e pontos de dificuldade.

## O que é exato e o que é modelo

| Item | Natureza |
|---|---|
| Probabilidades, equity pré-flop 169×169, ICM | Cálculo exato |
| Push/fold (cEV, ICM, PKO) | Equilíbrio de um jogo simplificado: all-in ou fold, no máximo um pagador |
| River | CFR+ com um tamanho de aposta por jogador |
| Ranges acima de 15 BB | Exemplos didáticos, não saídas de solver |
| Premiações e resultados de MTT | Modelo sintético |

Detalhes em **Validação dos cálculos** e **Biblioteca** (que traz também a auditoria dos erros encontrados nas fontes).

## Estrutura

```
index.html                     página principal
poker-academy-completo.html    versão em arquivo único (gerada)
css/app.css                    estilo
js/engine/                     motor: cartas, equity, ICM, push/fold, river, torneios
js/data/                       equity pré-flop exata e ranges didáticos
js/ui/                         renderização, exercícios, armazenamento local
js/tools/                      calculadoras e simuladores
js/content/                    capítulos, mãos, glossário e referências
vendor/                        KaTeX, Chart.js e fontes (licenças incluídas)
tests/                         testes
tools-dev/                     gerador da tabela de equity e do arquivo único
*.pdf                          fontes de estudo
```

## Editar e testar

O conteúdo está em `js/content/*.js`, em texto com marcação simples. A sintaxe está comentada em `js/ui/core.js`. Depois de editar:

```bash
node tests/run.js          # motor matemático (54 casos conhecidos)
node tests/conteudo.js     # todas as telas, links e fórmulas (requer Playwright)
node tests/fluxos.js       # uso real: provas, progresso, mesa (requer Playwright)
node tools-dev/build-standalone.js   # atualiza o arquivo único
```

## Bibliotecas

[KaTeX](https://katex.org) (MIT), [Chart.js](https://www.chartjs.org) (MIT), Inter e Source Serif 4 (SIL OFL). Todas locais: nada é carregado da internet.

## Aviso

Material educacional. Poker a dinheiro envolve risco de perda e é restrito a maiores de 18 anos. Resultados passados não garantem resultados futuros. Os PDFs pertencem aos seus autores; os do MIT OpenCourseWare seguem a licença CC BY-NC-SA.
