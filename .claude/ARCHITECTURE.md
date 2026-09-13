# Arquitetura — MyTracker

Ler este ficheiro quando a tarefa envolver estrutura de ficheiros, fluxo
de dados entre frontend/backend, deploy, ou o tutor de IA. Para rotas e
modelos de dados, ver [DATA_MODELS.md](DATA_MODELS.md).

## Deploy

Deploy principal: `git push producao main` (sem GitHub — repositório "nu"
no próprio VPS com hook `post-receive`; ver `deploy/setup-vps.sh` e
`backend/README.md`).

**Deploy automático a cada commit**: existe um hook local
`.githooks/post-commit` (ativado via `git config core.hooksPath
.githooks`, já configurado neste checkout) que faz `git push producao
main` sozinho depois de qualquer commit no branch `main` — desde que o
remoto `producao` esteja configurado. Ou seja: **fazer commit em `main`
publica automaticamente em produção**. Se não for isso que se quer para
um commit específico, committar noutro branch primeiro, ou
remover/desativar o hook antes de committar.

Produção corre em Docker Compose (postgres + backend + web/nginx) num
VPS próprio, definido em `docker-compose.yml`. Variáveis de ambiente
secretas (DB, Firebase, tutor de IA) vivem num `.env` no próprio VPS,
lido pelo `docker-compose.yml` via `${VAR}` — nunca commitado.

## Estrutura de ficheiros

```
src/
├── api/client.js            # apiFetch()/apiFetchBlob()/apiUpload() — fetch com Authorization: Bearer <Firebase ID token>
├── assets/main.css          # Tailwind + classes componentes (.card, .btn-*, .input, .label)
├── components/
│   ├── AppLayout.vue        # Layout raiz: sidebar + header + <router-view>
│   ├── AppHeader.vue        # Título da página + botão voltar (via stores/pageHeader.js)
│   ├── Sidebar.vue          # Menu lateral com contagens de itens activos
│   ├── StatusBadge.vue      # Badge colorido de status
│   ├── ProgressBar.vue      # Barra de progresso reutilizável
│   ├── PdfPage.vue          # Renderização + seleção/marcação de uma página de PDF (pdf.js TextLayer de baixo nível)
│   └── tutor/
│       ├── TutorPanel.vue   # Folha de explicação (cabeçalho, chips de histórico, grelha de blocos, input)
│       └── TutorBlock.vue   # Renderiza um bloco tipado (resumo/lista/escada/analogia/codigo/quiz/referencias)
├── firebase/config.js       # Exporta só `auth` (Firestore foi removido)
├── router/index.js          # Rotas + guard de autenticação
├── stores/
│   ├── auth.js              # Login, registo, Google, logout (Firebase Auth)
│   ├── books.js             # CRUD livros via apiFetch (/api/books), upload/remoção de PDF
│   ├── projects.js          # CRUD projectos via apiFetch (/api/projects)
│   ├── quotes.js            # CRUD frases motivacionais via apiFetch (/api/quotes)
│   ├── studies.js           # CRUD estudos via apiFetch (/api/studies)
│   ├── todos.js             # CRUD listas de tarefas via apiFetch (/api/todos)
│   ├── tutor.js             # Conversa do tutor de IA por livro via apiFetch (/api/books/{id}/tutor/messages)
│   └── pageHeader.js        # Título/botão-voltar do AppHeader, controlado pela view atual
└── views/
    ├── Login.vue
    ├── Dashboard.vue        # inclui banner de frase aleatória com shuffle
    ├── Projects.vue / ProjectDetail.vue
    ├── Books.vue    / BookDetail.vue    # BookDetail inclui o leitor de PDF e o tutor de IA
    ├── Studies.vue  / StudyDetail.vue
    ├── Todos.vue
    └── Frases.vue           # gerir frases motivacionais

backend/
├── app/
│   ├── main.py              # app FastAPI, CORS, routers, /health
│   ├── config.py            # Settings (DATABASE_URL, FIREBASE_CREDENTIALS_PATH, CORS_ORIGINS, credenciais do tutor de IA)
│   ├── database.py          # engine/SessionLocal/Base (SQLAlchemy)
│   ├── deps.py               # get_db(), get_current_uid(), get_owned_book() (helper de posse partilhado)
│   ├── firebase_admin.py    # inicializa o firebase_admin (Admin SDK), singleton com lock
│   ├── anthropic_client.py  # cliente HTTP (httpx) para a API nativa da Anthropic + prompt de sistema do tutor, singleton com lock
│   ├── models.py            # Book, BookTutorMessage, Project, Study, Quote, TodoList (SQLAlchemy)
│   ├── schemas.py           # *Create/*Update/*Read (Pydantic, JSON em camelCase)
│   └── routers/              # books, tutor, projects, studies, quotes, todos — CRUD REST
├── alembic/                 # migrações
└── scripts/migrate_from_firestore.py  # migração one-off Firestore → Postgres (histórico, já não corre)
```

## Arquitetura do tutor de IA

A funcionalidade central da app: um tutor de estudos por IA, acessível a
partir da leitura de um livro (aba "Tutor IA" em `BookDetail.vue`).

**Importante — isto NÃO é o AWS Bedrock (SDK `bedrock-runtime`/`boto3`)**,
apesar de o utilizador ter descrito inicialmente a chave como "AWS
Bedrock". É a **API nativa da Anthropic** (`POST /v1/messages`, o mesmo
protocolo de `api.anthropic.com`), mas servida através de um proxy que a
AWS opera para clientes empresariais com compromisso de gasto AWS — o
`base_url` fica num domínio `*.api.aws` (ex:
`aws-external-anthropic.us-east-2.api.aws`), autenticado com um cabeçalho
`x-api-key` (não SigV4/credenciais AWS) mais um `anthropic-workspace-id`
que identifica o *workspace* da própria Anthropic. Confirmado
empiricamente com um `curl` direto ao endpoint antes de implementar — ver
`app/anthropic_client.py`.

**Fluxo de uma pergunta** (v1 — sem streaming, contexto = só a página
atual):
1. Frontend (`BookDetail.vue`) extrai o texto simples da página que está
   a ser lida com `page.getTextContent()` do pdf.js (já tem o `pdfDoc`
   carregado para o leitor — não é preciso pedir nada ao backend para
   isto).
2. `POST /api/books/{id}/tutor/messages` com `{ content, page, pageText }`.
3. Backend grava a mensagem do utilizador, busca as últimas ~20
   mensagens do livro como histórico, monta um prompt de sistema (persona
   de tutor + texto da página) em `app/anthropic_client.py`, chama
   `{base_url}/v1/messages` com `output_config.format` (JSON Schema) para
   forçar uma resposta em **blocos tipados** (`resumo`/`lista`/`escada`/
   `analogia`/`codigo`/`quiz`/`referencias` — ver `BLOCKS_JSON_SCHEMA`),
   grava e devolve a resposta.
4. Conversa persiste por livro (tabela `book_tutor_messages`), não por
   sessão — reabrir o livro mostra o histórico. A coluna `blocks` (JSON,
   nullable) guarda os blocos da resposta do assistente; `content` guarda
   só o texto do bloco `resumo` (é o que volta a ser enviado ao Claude
   como histórico da conversa nos pedidos seguintes, que espera strings
   simples). Mensagens gravadas antes desta coluna existir (`blocks`
   `NULL`) são tratadas pelo frontend como um único bloco `resumo`.

**UI do tutor** (`BookDetail.vue` + `components/tutor/TutorPanel.vue` +
`components/tutor/TutorBlock.vue`): folha de explicação de largura fixa
(560px em ecrã largo, ver DESIGN_SYSTEM.md § paleta Delvis), aberta pelos
pills na topbar (`Teleport` para `#app-header-actions` em
`AppHeader.vue`). Histórico da sessão aparece em chips por pergunta; cada
resposta é uma grelha de cartões tipados, não bolhas de conversa.

**Segurança**: as credenciais (`ANTHROPIC_API_KEY`,
`ANTHROPIC_WORKSPACE_ID`) existem **só** no backend (env vars, nunca
expostas ao frontend) — o browser nunca fala directamente com a
Anthropic/AWS.

**Limitações conhecidas da v1**: o tutor só vê o texto da página atual,
não o livro inteiro; a resposta chega de uma vez, sem streaming. Ambas
foram decisões explícitas para uma primeira versão simples — a evoluir
aos poucos. A extração de texto para o tutor usa `page.getTextContent()`
do pdf.js diretamente em `BookDetail.vue`, e não reaproveita o
`streamTextContent()`/`TextLayer` que `PdfPage.vue` já usa para a camada
de texto invisível/seleção — são APIs diferentes do pdf.js para
propósitos diferentes (string simples vs. DOM de seleção).
