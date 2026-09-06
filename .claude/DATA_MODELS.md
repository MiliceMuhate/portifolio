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
  createdAt, updatedAt }
```

`pageNotes.type` / `highlights` não têm `type`, mas as notas por página
(livros) e por capítulo (estudos) partilham os mesmos valores de tipo:
`'nota' | 'citação' | 'resumo' | 'dúvida' | 'destaque'`.

### Mensagens do tutor de IA (`book_tutor_messages`)

**Não segue o padrão "coluna JSON no livro"** dos outros arrays — é uma
tabela própria com endpoints dedicados, porque uma conversa cresce sem
limite e reenviar o histórico todo a cada mensagem (como um `PATCH` de
array substituiria) seria desperdício. FK `book_id` com
`ondelete="CASCADE"` (apagar o livro apaga a conversa).

```
GET  /api/books/{id}/tutor/messages   → histórico ordenado por createdAt asc
POST /api/books/{id}/tutor/messages   → { content, page?, pageText? } → devolve só a resposta do assistente
```
```js
{ id, role,        // 'user' | 'assistant'
  content, createdAt }
```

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
