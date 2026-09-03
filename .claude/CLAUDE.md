# MyTracker — Contexto do Projeto

Aplicação de produtividade pessoal (portfolio tracker) com tema escuro. Permite gerir projectos, leituras, estudos e tarefas.

Arquitetura: frontend Vue fala por REST com um backend FastAPI próprio
(dados) e com o Firebase Auth (autenticação). O Firebase **já não** guarda
dados de negócio — Firestore foi descontinuado a favor de PostgreSQL.

## Comandos

Frontend (raiz do repo):
```bash
npm run dev      # servidor de desenvolvimento (Vite)
npm run build    # build de produção
npm run preview  # pré-visualização do build
npm run deploy   # alternativa: rsync + ssh para o VPS (scripts/deploy-vps.sh)
```

Deploy principal: `git push producao main` (sem GitHub — repositório "nu"
no próprio VPS com hook `post-receive`; ver `deploy/setup-vps.sh` e
`backend/README.md`).

**Deploy automático a cada commit**: existe um hook local `.githooks/post-commit`
(ativado via `git config core.hooksPath .githooks`, já configurado neste
checkout) que faz `git push producao main` sozinho depois de qualquer commit
no branch `main` — desde que o remoto `producao` esteja configurado. Ou
seja: **fazer commit em `main` publica automaticamente em produção**. Se
não for isso que se quer para um commit específico, committar noutro
branch primeiro, ou remover/desativar o hook antes de committar.

Backend (`backend/`, ver `backend/README.md` para o setup completo):
```bash
alembic upgrade head                        # aplicar migrações
uvicorn app.main:app --reload               # servidor de desenvolvimento
python scripts/migrate_from_firestore.py    # migração one-off Firestore → Postgres
```

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Vue 3 (Composition API + `<script setup>`) |
| Estado | Pinia |
| Routing | Vue Router 4 (lazy-loaded, auth guard) |
| Backend | FastAPI (`backend/`), REST clássico (sem tempo real) |
| Base de dados | PostgreSQL (SQLAlchemy + Alembic), colunas JSON/JSONB para arrays aninhados |
| Autenticação | Firebase Auth (email/password + Google OAuth) — único uso do Firebase |
| Estilos | Tailwind CSS 3 + classes customizadas em `src/assets/main.css` |
| Build | Vite 6 |
| Deploy | Docker Compose (postgres + backend + web) num VPS próprio, via `git push` (sem GitHub) |
| Fontes | Inter (sans), JetBrains Mono (mono) |

## Estrutura de ficheiros

```
src/
├── api/client.js            # apiFetch() — fetch com Authorization: Bearer <Firebase ID token>
├── assets/main.css          # Tailwind + classes componentes (.card, .btn-*, .input, .label)
├── components/
│   ├── AppLayout.vue        # Layout raiz: sidebar + header + <router-view>
│   ├── AppHeader.vue        # Breadcrumb de navegação
│   ├── Sidebar.vue          # Menu lateral com contagens de itens activos
│   ├── StatusBadge.vue      # Badge colorido de status
│   └── ProgressBar.vue      # Barra de progresso reutilizável
├── firebase/config.js       # Exporta só `auth` (Firestore foi removido)
├── router/index.js          # Rotas + guard de autenticação
├── stores/
│   ├── auth.js              # Login, registo, Google, logout (Firebase Auth)
│   ├── books.js             # CRUD livros via apiFetch (/api/books)
│   ├── projects.js          # CRUD projectos via apiFetch (/api/projects)
│   ├── quotes.js            # CRUD frases motivacionais via apiFetch (/api/quotes)
│   ├── studies.js           # CRUD estudos via apiFetch (/api/studies)
│   └── todos.js             # CRUD listas de tarefas via apiFetch (/api/todos)
└── views/
    ├── Login.vue
    ├── Dashboard.vue        # inclui banner de frase aleatória com shuffle
    ├── Projects.vue / ProjectDetail.vue
    ├── Books.vue    / BookDetail.vue
    ├── Studies.vue  / StudyDetail.vue
    ├── Todos.vue
    └── Frases.vue           # gerir frases motivacionais

backend/
├── app/
│   ├── main.py              # app FastAPI, CORS, routers, /health
│   ├── config.py            # Settings (DATABASE_URL, FIREBASE_CREDENTIALS_PATH, CORS_ORIGINS)
│   ├── database.py          # engine/SessionLocal/Base (SQLAlchemy)
│   ├── deps.py               # get_db(), get_current_uid() (verifica o Firebase ID token)
│   ├── firebase_admin.py    # inicializa o firebase_admin (Admin SDK)
│   ├── models.py            # Book, Project, Study, Quote, TodoList (SQLAlchemy)
│   ├── schemas.py           # *Create/*Update/*Read (Pydantic, JSON em camelCase)
│   └── routers/              # books, projects, studies, quotes, todos — CRUD REST
├── alembic/                 # migrações
└── scripts/migrate_from_firestore.py  # migração one-off Firestore → Postgres
```

## Rotas

```
/login                  → Login.vue            (público)
/                       → Dashboard.vue        (requer auth)
/projetos               → Projects.vue
/projetos/:id           → ProjectDetail.vue
/livros                 → Books.vue
/livros/:id             → BookDetail.vue
/estudos                → Studies.vue
/estudos/:id            → StudyDetail.vue
/todos                  → Todos.vue
/frases                 → Frases.vue
```

## Paleta de cores (Tailwind)

```js
base-0 #06070d   // fundo mais escuro (body)
base-1 #0d0f1a   // fundo geral
base-2 #121420   // inputs, containers internos
base-3 #1a1d2e   // cards
base-4 #242740   // hover, btn-secondary
base-5 #2e3254   // bordas subtis, badges
border #2a2d45   // cor padrão de bordas

accent         #5b5ef8   // azul-índigo (primário)
accent-light   #7577fb
accent-dim     #3f42c9

text-1 #eeeef0   // texto principal
text-2 #8b8fa8   // texto secundário
text-3 #555875   // texto muted/placeholder
```

## Classes CSS customizadas

Definidas em `src/assets/main.css`:

| Classe | Uso |
|---|---|
| `.card` | Contentor base-3, bordado, rounded-xl |
| `.card-hover` | `.card` com hover border accent e bg-base-4 |
| `.btn-primary` | Botão accent, texto branco |
| `.btn-secondary` | Botão base-4 |
| `.btn-ghost` | Botão transparente, hover base-4 |
| `.btn-danger` | Botão vermelho |
| `.input` | Input/textarea/select — bg-base-2, focus ring accent |
| `.label` | Label uppercase xs, text-text-2 |
| `.text-gradient` | Gradiente accent → purple-400 |
| `.glow-accent` | Box-shadow azul suave |

## Modelos de dados (backend FastAPI + PostgreSQL)

Cada recurso vive numa tabela própria (`books`, `projects`, `studies`,
`quotes`, `todo_lists`), com uma coluna `user_id` (o UID do Firebase) e é
exposto em `/api/{recurso}` (`GET` lista, `POST` cria, `PATCH /{id}`
actualização parcial, `DELETE /{id}`). O JSON da API está em camelCase
(schemas Pydantic com `alias_generator`), por isso os campos abaixo
mantêm-se exactamente iguais aos que já existiam no Firestore. Arrays
aninhados (`pageNotes`, `resources`, `chapters`, `notes` de estudos,
`techStack`, `items` dos todoLists) guardam-se como colunas JSON/JSONB —
o `PATCH` recebe o array completo e substitui-o, tal como o `updateDoc`
do Firestore antes.

### Livros (`books`)
```js
{ title, author, genre, emoji,
  status,           // 'quero_ler' | 'lendo' | 'lido' | 'pausado'
  rating,           // 0–5
  currentPage, totalPages,
  startDate, finishDate,
  notes,            // texto livre (aba "Notas gerais")
  pageNotes: [{ id, title, pages, type, content, createdAt }],
  createdAt, updatedAt }
```

`pageNotes.type`: `'nota' | 'citação' | 'resumo' | 'dúvida' | 'destaque'`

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
`notes.type`: igual ao de livros (`'nota' | 'citação' | 'resumo' | 'dúvida' | 'destaque'`)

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

## Padrões recorrentes

### Auto-save com debounce (600 ms)
Usado em ProjectDetail, BookDetail e StudyDetail. Todos os `@input` e `@change` chamam `save()`:
```js
let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => store.update(id, { ...form }), 600)
}
```

### Modal de criação
Overlay `fixed inset-0 bg-black/60 z-50` com `@click.self` a fechar. Padrão usado em Projects, Books, Studies e Todos.

### Stores Pinia (padrão)
Cada store expõe: `subscribe()` (fetch único via `apiFetch`, sem tempo real), `unsubscribeAll()` (limpa o array local), `add()`, `update()`, `remove()`, `getById()`. `add`/`update` actualizam o array local a partir da resposta do servidor (sem refetch) e reordenam pelo mesmo campo do `ORDER BY` do backend (`updatedAt desc` em books/projects/studies, `createdAt desc` em quotes, `createdAt asc` em todos).
`AppLayout.vue` chama `subscribe()` no `onMounted` e `unsubscribeAll()` no `onUnmounted`.

### Filtros nas listas
`computed` que filtra pelo `status` seleccionado. Opção `'all'` devolve tudo.

### Notas por página (livros) vs. notas por capítulo (estudos)
O padrão é o mesmo: lista plana de notas com badge de tipo colorido, conteúdo com `line-clamp-3` + "Mostrar mais", botões editar/apagar visíveis só no hover, formulário inline para criar/editar.

## Convenções

- Língua da UI: **Português (PT)**
- Datas formatadas com `toLocaleDateString('pt-PT', { day:'2-digit', month:'short', year:'numeric' })`
- IDs gerados client-side com `Date.now().toString()` (apenas para itens dentro de arrays; os registos das tabelas usam UUIDs gerados pelo backend)
- Confirmações de eliminação com `confirm()` nativo
- Sem testes automatizados no frontend — verificar funcionalidades no browser após alterações
- Backend: sem suite de testes por omissão; verificar via `/docs` (Swagger UI) e o percurso manual no browser (ver `backend/README.md`)
