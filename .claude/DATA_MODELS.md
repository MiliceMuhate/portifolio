# Rotas e modelos de dados — MyTracker

Ler este ficheiro quando a tarefa envolver uma rota do frontend, ou os
campos exatos de um recurso da API.

## Rotas (frontend)

```
/login                  → Login.vue            (público)
/                       → Dashboard.vue        (requer auth)
/projetos               → Projects.vue
/projetos/:id           → ProjectDetail.vue
/livros                 → Books.vue
/livros/:id             → BookDetail.vue       (leitor de PDF + tutor de IA, quando o livro tem PDF)
/estudos                → Studies.vue
/estudos/:id            → StudyDetail.vue
/todos                  → Todos.vue
/frases                 → Frases.vue
```

## Modelos de dados (backend FastAPI + PostgreSQL)

Cada recurso vive numa tabela própria (`books`, `projects`, `studies`,
`quotes`, `todo_lists`, `book_tutor_messages`), com uma coluna `user_id`
(o UID do Firebase, exceto em `book_tutor_messages`, que é scoped
indiretamente via `book_id`) e é exposto em `/api/{recurso}` (`GET`
lista, `POST` cria, `PATCH /{id}` actualização parcial, `DELETE /{id}`).
O JSON da API está em camelCase (schemas Pydantic com
`alias_generator`), por isso os campos abaixo mantêm-se exactamente
iguais aos que já existiam no Firestore (para os recursos migrados de
lá). Arrays aninhados (`pageNotes`, `resources`, `chapters`, `notes` de
estudos, `techStack`, `items` dos todoLists) guardam-se como colunas
JSON/JSONB — o `PATCH` recebe o array completo e substitui-o.

### Livros (`books`)
```js
{ title, author, genre, emoji,
  status,           // 'quero_ler' | 'lendo' | 'lido' | 'pausado'
  rating,           // 0–5
  currentPage, totalPages,
  startDate, finishDate,
  notes,            // texto livre (aba "Notas gerais")
  pageNotes: [{ id, title, pages, type, content, createdAt }],
  hasPdf, pdfOriginalName,
  highlights: [{ id, page, color, text, comment, rects, createdAt }],
  // Onboarding do livro — tutor de IA v1.5 (.claude/tutor/02 §1, 04, 12)
  learningGoal,     // texto livre, "porquê este livro" (formulário na folha do tutor)
  regime,           // 'auto' | 'avaliacao' — define a integridade do tutor
  examDate,         // opcional, string
  studyId,          // FK opcional para studies.id (ON DELETE SET NULL)
  createdAt, updatedAt }
```

`pageNotes.type` / `highlights` não têm `type`, mas as notas por página
(livros) e por capítulo (estudos) partilham os mesmos valores de tipo:
`'nota' | 'citação' | 'resumo' | 'dúvida' | 'destaque'` — mais dois usados
só pelo tutor de IA em livros com PDF: `'explicacao'` (blocos guardados via
"Guardar na margem", preserva `blocks`/`excerpt`) e `'resumo'` reaproveitado
pelo fecho de sessão ("o que levas daqui?", ver `study_sessions` abaixo).

### Mensagens do tutor de IA (`book_tutor_messages`)

**Não segue o padrão "coluna JSON no livro"** dos outros arrays — é uma
tabela própria com endpoints dedicados, porque uma conversa cresce sem
limite e reenviar o histórico todo a cada mensagem (como um `PATCH` de
array substituiria) seria desperdício. FK `book_id` com
`ondelete="CASCADE"` (apagar o livro apaga a conversa).

```
GET  /api/books/{id}/tutor/messages   → histórico ordenado por createdAt asc
POST /api/books/{id}/tutor/messages   → { content, page?, pageText?, selection?, sessionId?, action? } → devolve só a resposta do assistente
```
```js
{ id, role,        // 'user' | 'assistant'
  content,         // 'user': o texto tal qual; 'assistant': serialização legível de todos os blocos de texto do turno (não só o resumo)
  blocks,          // [v1.5] array de blocos tipados — null em mensagens 'user' e em respostas anteriores à coluna existir
  meta,            // [v1.5] JSON nunca mostrado ao leitor — alimenta learner_events (.claude/tutor/04 §4.3); null em 'user'
  sessionId,       // [v1.5] FK opcional para study_sessions.id
  page, selection, // [v1.5] página e trecho seleccionado em que a mensagem foi feita
  createdAt }
```

Tipos de bloco (`blocks[].tipo`): `resumo | lista | escada | analogia |
codigo | quiz | referencias | pergunta | feedback | citacao` — ver
`backend/app/tutor/blocks_schema.py` para a forma exacta de cada um e a
disciplina de composição (máx. 3 blocos, 1 de ensino, 1 pergunta/quiz no
fim). `action: 'fechar_sessao'` é o turno especial do fecho de sessão (doc
02 §5) — o `content` nesse caso é só um marcador, não texto do leitor.

### Sessões de estudo (`study_sessions`) — tutor de IA v1.5

```
POST  /api/sessions        → { bookId, goal?, mode?, plannedMinutes? } → cria e devolve
PATCH /api/sessions/{id}   → { summary } → fecha (closedAt = agora)
```
```js
{ id, bookId, goal, mode, plannedMinutes,
  startedAt, closedAt,   // closedAt null = sessão aberta/abandonada
  summary,               // JSON, preenchido no fecho — ex: { nextStep }
  createdAt }
```
Criada lazily (primeira mensagem do tutor num livro sem sessão activa),
não ao abrir a folha — ver `stores/sessions.js` (sob demanda, como
`stores/tutor.js`, sem `subscribe()` global).

### `learner_profile` e `learner_events` — tutor de IA v1.5

`learner_profile`: uma linha por utilizador (não por livro), criada
lazily no primeiro turno do tutor. `learner_events`: só inserção, nunca
UPDATE — alimentado pelo `meta` de cada turno (`app/tutor/meta.py`), sem
endpoint próprio ainda (consultado directamente na BD).

### Projectos (`projects`)
```js
{ title, description,
  status,           // 'nao_iniciado' | 'em_andamento' | 'pausado' | 'concluido'
  progress,         // 0–100
  techStack: [],    // strings
  repositoryUrl, deployUrl,
  startDate, notes,
  createdAt, updatedAt }
```

### Estudos (`studies`)
```js
{ title, description,
  status,           // 'nao_iniciado' | 'estudando' | 'pausado' | 'concluido'
  progress,         // 0–100
  startDate,
  resources: [{ title, type, url }],
  chapters: [{ id, title }],
  notes: [{ id, chapterId, type, content, createdAt }],
  createdAt, updatedAt }
```

`resources.type`: `'artigo' | 'video' | 'curso' | 'livro' | 'documentação' | 'outro'`

`game` (só leitura no `GET`/`PATCH` do estudo; `null` até ao primeiro uso):
`{ level, chapterId, levelChangedAt }` — `chapterId: ''` = todos os capítulos.

### Jogo de memória (`study_cards`, `study_card_reviews`)

Tabelas próprias (crescem sem limite), FK `study_id` com `ondelete="CASCADE"`.
```
GET    /api/studies/{id}/game                   → { level, levelLabel, chapterId, totalCards, masteredCards, dueCards }
PATCH  /api/studies/{id}/game                   → { level?, chapterId? } → estado do jogo
POST   /api/studies/{id}/game/round             → { game, cards, generated, warning } (gera com IA se faltarem cartões)
POST   /api/studies/{id}/cards/{cardId}/answer  → { choice? | correct? } → { card, correct, game, levelChange }
GET    /api/studies/{id}/cards                  → todos os cartões
DELETE /api/studies/{id}/cards/{cardId}         → remove um cartão mal gerado
```
```js
// study_cards
{ id, studyId, chapterId,   // chapterId = id de studies.chapters[] (não é FK), null = estudo em geral
  kind,                     // 'flashcard' | 'escolha_multipla'
  level,                    // 1–5 (Bloom)
  front, back, options, correctIndex, explanation,
  box, timesSeen, timesCorrect, lastReviewedAt, nextReviewAt,  // Leitner
  createdAt }
// study_card_reviews — só inserção: { cardId, studyId, level, correct, choice, createdAt }
```

### Tarefas (`todoLists` → tabela `todo_lists`)
```js
{ title,
  items: [{ id, text, done, createdAt }],
  projectId,        // FK opcional para projects.id (ON DELETE SET NULL)
  createdAt, updatedAt }
```

### Frases (`quotes`)
```js
{ text, author,   // author é opcional
  createdAt }
```
