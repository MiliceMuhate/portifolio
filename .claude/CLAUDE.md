# MyTracker — Contexto do Projeto

Aplicação de produtividade pessoal (portfolio tracker) com tema escuro. Permite gerir projectos, leituras, estudos e tarefas.

## Comandos

```bash
npm run dev      # servidor de desenvolvimento (Vite)
npm run build    # build de produção
npm run preview  # pré-visualização do build
```

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Vue 3 (Composition API + `<script setup>`) |
| Estado | Pinia |
| Routing | Vue Router 4 (lazy-loaded, auth guard) |
| Base de dados | Firebase Firestore (real-time `onSnapshot`) |
| Autenticação | Firebase Auth (email/password + Google OAuth) |
| Estilos | Tailwind CSS 3 + classes customizadas em `src/assets/main.css` |
| Build | Vite 6 |
| Fontes | Inter (sans), JetBrains Mono (mono) |

## Estrutura de ficheiros

```
src/
├── assets/main.css          # Tailwind + classes componentes (.card, .btn-*, .input, .label)
├── components/
│   ├── AppLayout.vue        # Layout raiz: sidebar + header + <router-view>
│   ├── AppHeader.vue        # Breadcrumb de navegação
│   ├── Sidebar.vue          # Menu lateral com contagens de itens activos
│   ├── StatusBadge.vue      # Badge colorido de status
│   └── ProgressBar.vue      # Barra de progresso reutilizável
├── firebase/config.js       # Exporta `db` e `auth`
├── router/index.js          # Rotas + guard de autenticação
├── stores/
│   ├── auth.js              # Login, registo, Google, logout
│   ├── books.js             # CRUD livros
│   ├── projects.js          # CRUD projectos
│   ├── quotes.js            # CRUD frases motivacionais
│   ├── studies.js           # CRUD estudos
│   └── todos.js             # CRUD listas de tarefas
└── views/
    ├── Login.vue
    ├── Dashboard.vue        # inclui banner de frase aleatória com shuffle
    ├── Projects.vue / ProjectDetail.vue
    ├── Books.vue    / BookDetail.vue
    ├── Studies.vue  / StudyDetail.vue
    ├── Todos.vue
    └── Frases.vue           # gerir frases motivacionais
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

## Modelos de dados (Firestore)

Cada colecção vive em `users/{uid}/{colecção}`.

### Livros (`books`)
```js
{ title, author, genre, emoji,
  status,           // 'quero_ler' | 'lendo' | 'lido' | 'pausado'
  rating,           // 0–5
  currentPage, totalPages,
  startDate, finishDate,
  notes,            // texto livre (aba "Notas gerais")
  pageNotes: [{ id, pages, type, content, createdAt }],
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

### Tarefas (`todoLists`)
```js
{ title,
  items: [{ id, text, done, createdAt }],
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
Cada store expõe: `subscribe()` (liga `onSnapshot`), `unsubscribeAll()`, `add()`, `update()`, `remove()`, `getById()`.  
`AppLayout.vue` chama `subscribe()` no `onMounted` e `unsubscribeAll()` no `onUnmounted`.

### Filtros nas listas
`computed` que filtra pelo `status` seleccionado. Opção `'all'` devolve tudo.

### Notas por página (livros) vs. notas por capítulo (estudos)
O padrão é o mesmo: lista plana de notas com badge de tipo colorido, conteúdo com `line-clamp-3` + "Mostrar mais", botões editar/apagar visíveis só no hover, formulário inline para criar/editar.

## Convenções

- Língua da UI: **Português (PT)**
- Datas formatadas com `toLocaleDateString('pt-PT', { day:'2-digit', month:'short', year:'numeric' })`
- IDs gerados client-side com `Date.now().toString()` (apenas para sub-documentos em arrays; documentos Firestore usam IDs automáticos)
- Confirmações de eliminação com `confirm()` nativo
- Sem testes automatizados — verificar funcionalidades no browser após alterações
