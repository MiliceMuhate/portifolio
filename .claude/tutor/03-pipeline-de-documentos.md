# 03 — Pipeline de Documentos: do upload à obra ensinável

> Um livro carregado é um ficheiro. Uma obra ensinável é uma estrutura pedagógica. Este documento descreve a transformação. Sem ela, o tutor apenas resume; com ela, o tutor ensina.

## 0. Ponto de partida no MyTracker

Hoje **não há pipeline**: o PDF fica no servidor (`hasPdf`, `pdfOriginalName`) e o texto que o tutor vê é extraído **no frontend** com `page.getTextContent()` do pdf.js e enviado como `pageText` a cada pergunta. Consequências: o tutor só conhece a página actual; não há conceitos, unidades, itens nem citações com página; o backend não sabe nada do conteúdo.

O que muda: o **backend** passa a extrair e estruturar o PDF no upload (job assíncrono; PyMuPDF/`pymupdf` para texto com posição, `pytesseract` só para páginas sem camada de texto), guardando o resultado em tabelas próprias (doc 12). O `pageText` do frontend mantém-se como **fallback** enquanto `books.processingStatus != 'ready'` e para PDFs não processáveis. A extracção do frontend continua a existir; deixa de ser a única fonte.

Escala: um utilizador, dezenas de livros, não milhares. O pipeline pode ser simples, sequencial, correr no próprio contentor do backend (BackgroundTasks do FastAPI ou um worker leve) e demorar minutos por livro sem problema. Não se justificam filas distribuídas.

## 1. Objectivo do pipeline

Produzir, para cada obra, um **pacote pedagógico** que permita ao tutor:
- saber *onde* está o aprendiz e o que vem antes e depois,
- explicar cada conceito com base em passagens rastreáveis,
- fazer perguntas de qualidade sem inventar,
- respeitar a ordem de pré-requisitos,
- ligar a obra a outras obras do mesmo aprendiz.

## 2. Etapas

### 2.1 Ingestão e normalização
- Formatos: **PDF** (é o único que a app suporta; EPUB/DOCX só se um dia forem aceites no upload). Páginas sem camada de texto → OCR.
- Extrair texto **por página, com posição** → `book_pages` (uma linha por página: texto, qualidade). A rastreabilidade das citações depende disto; e é o mesmo eixo de `currentPage`, `pageNotes.pages` e `highlights.page`, o que liga tudo o que o leitor já faz ao conteúdo.
- Detectar língua(s), qualidade de OCR por página, presença de fórmulas, tabelas, figuras, código.
- Classificar o tipo de obra: manual/didáctico, ensaio/argumentativo, técnico/referência, narrativo, legal/normativo, artigo científico. O tipo muda a estratégia de ensino (secção 4).

### 2.2 Estruturação
- Reconstruir a hierarquia: partes → capítulos → secções → subsecções. Usar o outline do PDF (pdf.js e PyMuPDF expõem-no) se existir, cabeçalhos tipográficos se não, e um passo de IA (modelo barato) para validar/corrigir.
- Dividir em **unidades** (`book_units`, com `pageStart`/`pageEnd`): 5–15 minutos de leitura cada, com fronteiras semânticas (não por número de tokens). Uma unidade nunca corta um argumento a meio. Como `currentPage` → unidade é uma consulta trivial, o orquestrador sabe sempre em que unidade o leitor está.
- Identificar elementos com função pedagógica: definições, exemplos trabalhados, exercícios, resumos de capítulo, caixas de destaque, glossário do autor, perguntas de revisão do autor.

### 2.3 Extracção de conceitos
- Para cada unidade, extrair **conceitos nomeáveis** (termos, ideias, procedimentos, teoremas, personagens/eventos em obras narrativas/históricas).
- Para cada conceito: definição na voz do autor (com passagem-fonte), sinónimos/variantes, nível de Bloom em que a obra o trabalha, passagens onde é introduzido, desenvolvido e aplicado.
- Deduplicar e fundir conceitos que aparecem em várias unidades. Um conceito tem *uma* identidade na obra.

### 2.4 Grafo de conceitos e pré-requisitos
- Arestas: *requer*, *exemplifica*, *contrasta-com*, *generaliza*, *aplica-se-em*.
- Pré-requisitos inferidos por ordem de aparição + dependência semântica + sinalização explícita do autor ("como vimos no capítulo 2").
- Marcar **pré-requisitos externos**: conceitos que a obra assume e não ensina. Estes cruzam com o modelo do aprendiz (doc 05) para gerar o aviso do onboarding (doc 02, §2).
- Este grafo é o que permite ao tutor dizer "estás a ter dificuldade com X porque Y ainda não está firme".

### 2.5 Geração de objectivos de aprendizagem
- Por unidade: 2–4 objectivos no formato "consegues + verbo de Bloom + objecto". Derivados do conteúdo, não genéricos.
- Por capítulo: síntese dos objectivos das unidades.
- Revistos por um segundo passo de IA que verifica: são verificáveis? cobrem os conceitos extraídos? não inventam conteúdo?

### 2.6 Banco de itens de avaliação
Por conceito e por unidade, gerar um **banco** (não um único quiz) com variedade de:
- recordação (definição, identificação),
- compreensão (explicar por palavras próprias, escolher exemplo correcto),
- aplicação (caso novo, problema paralelo),
- análise (comparar com outro conceito da obra),
- itens de discriminação entre conceitos frequentemente confundidos (para intercalação),
- pontos de partida para perguntas socráticas (o tutor improvisa a partir daqui, não do zero).

Cada item leva: conceito(s), nível de Bloom, passagem-fonte, dificuldade estimada, distractores plausíveis com a **concepção errada** que cada um representa (isto é o que torna o feedback específico). Itens com resposta aberta levam uma rubrica curta.

### 2.7 Materiais derivados
- Glossário da obra (com ligação à passagem).
- Resumos por unidade **em forma de perguntas** (não de afirmações) — resumos afirmativos convidam a reler; resumos interrogativos convidam a recordar.
- Mapa visual de conceitos (dados para renderizar; a UI decide como).
- Estimativa de tempo e dificuldade por unidade, ajustada depois pelos dados reais dos aprendizes (doc 08).

### 2.8 Ligação entre obras do mesmo aprendiz
- Alinhar conceitos entre obras (mesmo conceito, autores diferentes) → o tutor pode comparar perspectivas e reaproveitar maestria já demonstrada.
- Detectar contradições entre obras e tratá-las como oportunidade de análise (Bloom 4–5), não como erro.

### 2.9 Recuperação (RAG) sobre o livro inteiro
- Embeddings por parágrafo/chunk de `book_pages`, guardados em Postgres com a extensão **pgvector** (a base já é Postgres; evita mais um serviço). Coluna `embedding` numa tabela `book_chunks` (doc 12).
- Por turno, o orquestrador recupera: os chunks da página actual (sempre), os da unidade actual, e os top-k semânticos para a pergunta/selecção, com página. Isto substitui o "só página actual" da v1 sem eliminar a página actual como âncora.
- O modelo de embeddings pode ser qualquer um acessível pelo backend; se não houver, um fallback de pesquisa lexical (`tsvector` do Postgres) já dá o livro inteiro ao tutor.

## 3. Rastreabilidade e honestidade (requisito não negociável)

- Toda a afirmação do tutor sobre a obra tem de poder apontar para passagem + página. O RAG devolve sempre passagens com localização; o tutor cita-as no bloco `referencias` (já existe) — que passa a ser obrigatoriamente `{page, excerto curto}` e não texto livre.
- O tutor **distingue explicitamente** três fontes: *isto está no livro (p. X)*, *isto é conhecimento geral que ajuda a perceber o livro*, *isto é a minha interpretação*.
- Se a obra estiver mal digitalizada numa página, o tutor sabe-o e diz-o em vez de alucinar.
- Verificação de fidelidade em retaguarda: amostragem de respostas do tutor comparadas com as passagens citadas (doc 08).

## 4. Estratégia de ensino por tipo de obra

| Tipo | Ênfase do pipeline | Ênfase do tutor |
|---|---|---|
| Manual didáctico | conceitos, exercícios, pré-requisitos | aula guiada, aplicação, revisão espaçada |
| Ensaio / argumentativo | tese, argumentos, premissas, contra-argumentos | debate, avaliação (Bloom 5), "ensina-me tu" |
| Técnico / referência | procedimentos, parâmetros, exemplos de código | resolução paralela, aplicação, glossário forte |
| Narrativo / literário | personagens, temas, estrutura, contexto | análise, interpretação, ligação a temas; sem "quiz de factos" excessivo |
| Legal / normativo | artigos, definições, excepções, hierarquia | casos hipotéticos, discriminação entre regras próximas |
| Artigo científico | pergunta, método, resultados, limitações | leitura crítica, replicar o raciocínio, avaliar evidência |

## 5. Qualidade do pipeline

- Cada etapa produz um **relatório de confiança** (cobertura de OCR, % de unidades com objectivos, densidade de conceitos, itens por conceito) → `books.processingReport` (JSON) e `processingStatus` (`ready`/`partial`).
- Obras com baixa confiança são sinalizadas ao leitor com honestidade na folha do tutor ("as pp. 40–58 estão mal digitalizadas; posso ajudar menos aí").
- O Curador (doc 08) aprende com o uso real do próprio leitor: itens que nunca acerta ou acerta sempre são recalibrados; conceitos com `pageNotes` de tipo `'dúvida'` ganham mais itens e melhores explicações. Com n=1 os sinais são poucos — o Curador é conservador e prefere propor ao leitor a decidir sozinho.

## 6. O que o pipeline não faz

- Não reescreve a obra. O texto do autor é o que o aprendiz lê.
- Não gera "resumo do livro" para substituir a leitura. Resumos são ferramentas de recuperação, não de substituição.
- Não remove a dificuldade. Uma obra difícil continua difícil; o pipeline torna a dificuldade navegável.
