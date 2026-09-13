# 12 — Modelos de Dados e API Propostos

> Segue exactamente o formato de `DATA_MODELS.md`: JSON em camelCase, colunas JSON/JSONB para arrays aninhados, ownership via `user_id`/FK. Marca-se `[v1.5]`, `[v2]`, `[v3]` conforme o roadmap (doc 10). Tudo o que já existe em `DATA_MODELS.md` mantém-se; isto é só o que se acrescenta.

## Alterações a tabelas existentes

### `books` — novas colunas
```js
{ ...campos existentes,
  learningGoal,        // [v1.5] texto livre, "porquê este livro"
  regime,               // [v1.5] 'auto' | 'avaliacao'
  examDate,             // [v1.5] opcional
  studyId,              // [v1.5] FK opcional para studies.id (ON DELETE SET NULL) — liga o livro a um Estudo
  processingStatus,     // [v2] 'none' | 'processing' | 'ready' | 'partial' | 'failed'
  processingReport }    // [v2] JSON — relatório de confiança do pipeline (doc 03 §5)
```

### `book_tutor_messages` — novas colunas
```js
{ ...campos existentes,
  meta,          // [v1.5] JSON, nullable — metadados do turno (doc 04 §4.3); NULL para mensagens antigas e para 'user'
  sessionId,     // [v1.5] FK opcional para study_sessions.id (ON DELETE SET NULL)
  page,          // [v1.5] int, opcional — página em que a mensagem foi feita
  selection }    // [v1.5] texto, opcional — trecho seleccionado pelo leitor, se houver
```
`content` passa a serializar todos os blocos de texto do turno (doc 04 §4.4), não só o `resumo`.

## Novas tabelas

### `learner_profile` [v1.5, expandido em v3] — uma linha por utilizador
```js
{ id, userId,           // FK/UID Firebase, único
  tutorInitiative,      // 'silencioso' | 'discreto' | 'activo' | 'intensivo', default 'activo'
  interests: [],         // [v1.5] strings, declaradas
  style: {},             // [v3] JSON — {chave: {valor, confianca}}, doc 05 §5.3
  habits: {},            // [v3] JSON — doc 05 §5.4
  metacognition: {},     // [v3] JSON — calibração, doc 05 §5.2
  createdAt, updatedAt }
```

### `study_sessions` [v1.5]
```js
{ id, userId, bookId,    // FK books.id, ON DELETE CASCADE
  goal,                  // texto curto ou 'livre'
  mode,                  // 'leitura_acompanhada' | 'aula_guiada' | 'interrogatorio' | 'ensina_me_tu' | 'debate' | 'exercicios' | 'revisao'
  plannedMinutes,
  startedAt, closedAt,    // closedAt NULL = sessão aberta/abandonada
  plan,                  // [v2] JSON — plano gerado pelo orquestrador + `reasons` (doc 09 §6)
  summary,                // JSON — {dominado: [], emRevisao: [], pendente: [], nextStep}, preenchido no fecho
  createdAt }
```

### `learner_events` [v1.5] — modelo xAPI (doc 01 §4, 05 §4)
```js
{ id, userId, bookId,     // bookId opcional (nem todo o evento é por livro)
  sessionId,              // opcional
  verb,                   // 'abriu_pagina' | 'perguntou' | 'respondeu_pergunta' | 'reviu' | 'propos' | ... (doc 05 §4)
  object,                 // JSON — o que o verbo actua (conceptId, itemId, page, …)
  context,                // JSON — modo, unidade, etc.
  result,                 // JSON, opcional — resultado/valor do evento
  createdAt }
```
Só se acrescenta (não se edita); consultado em janelas de tempo, nunca em UPDATE.

### `book_pages` [v2]
```js
{ id, bookId,             // ON DELETE CASCADE
  page,                   // número, único por bookId
  text,                    // texto extraído
  quality,                 // 0–1, confiança do OCR/extração
  createdAt }
```

### `book_units` [v2]
```js
{ id, bookId,
  title, pageStart, pageEnd,
  objectives: [],           // strings, geradas (doc 03 §2.5)
  estimatedMinutes,
  order,                    // sequência no livro
  createdAt }
```

### `book_concepts` [v2]
```js
{ id, bookId, unitId,       // conceito nasce ligado a uma unidade de introdução; pode aparecer noutras (tabela de junção `book_concept_units` se necessário)
  name, definition,          // definition na voz do autor
  sourcePages: [],           // páginas onde aparece
  bloomLevel,                 // nível trabalhado pela obra
  prerequisiteIds: [],        // outros book_concepts.id
  externalPrerequisite,       // bool — assumido pela obra, não ensinado
  createdAt }
```

### `book_items` [v2]
```js
{ id, bookId, conceptId,
  type,                      // 'aberta' | 'escolha_multipla' | 'discriminacao'
  bloomLevel,
  prompt,
  options: [],                // para escolha múltipla: [{id, text, misconception?}]
  answer,                     // resposta correcta ou rubrica (doc 07 §3)
  sourcePage,
  stats,                       // JSON — {acertos, erros, ultimaVez, discriminacao}
  generatedBy,                 // 'pipeline' | 'curador' | 'onboarding'
  createdAt }
```

### `concept_mastery` [v2]
```js
{ id, userId, conceptId,     // único por (userId, conceptId)
  pMastery,                   // 0–1
  state,                       // 'nao_visto'|'em_aquisicao'|'fragil'|'dominado'|'em_revisao'|'decaido'
  misconceptions: [],           // [{descricao, contagem, ultimaOcorrencia}]
  stability, difficulty,        // parâmetros FSRS
  nextReviewAt,
  lastReviewedAt,
  updatedAt }
```

### `book_chunks` [v3]
```js
{ id, bookId, page,
  text,
  embedding }                 // vector (pgvector) — ou omitir e usar tsvector em book_pages como fallback
```

## Endpoints propostos

```
PATCH /api/books/{id}                          // já existe; aceita learningGoal, regime, examDate, studyId
POST  /api/books/{id}/process                  // [v2] disparar/repetir o pipeline
GET   /api/books/{id}/map                       // [v2] unidades + conceitos + progresso, para a folha
DELETE /api/books/{id}/learning                 // [v1.5] apaga concept_mastery/eventos/sessões deste livro (mantém o livro)

POST  /api/books/{id}/tutor/messages            // já existe; body ganha { selection?, sessionId? }
GET   /api/books/{id}/tutor/nudge?page=         // [v2] intervenção pendente do orquestrador, ou 204

POST  /api/sessions                             // [v1.5] { bookId, goal, mode, plannedMinutes } → cria study_session
PATCH /api/sessions/{id}                        // [v1.5] fecho: { summary } → closedAt = now

GET   /api/profile                              // [v1.5] learner_profile legível (doc 05 §8)
PATCH /api/profile                               // [v1.5] correcções do leitor
DELETE /api/profile                              // [v1.5] apaga tudo (doc 09 §1)
GET   /api/profile/export                        // [v1.5] JSON completo

GET   /api/review/due                            // [v2] itens vencidos, intercalados, para o Dashboard
POST  /api/review/{itemId}/answer                // [v2] avaliação no backend (fechado) ou via tutor (aberto)
GET   /api/review/export                         // [v2] Anki/CSV
```

Todas seguem `get_owned_book()` quando `bookId` está envolvido; `profile`/`sessions`/`review` filtram directamente por `user_id == uid`, mesmo padrão de 404 único.
