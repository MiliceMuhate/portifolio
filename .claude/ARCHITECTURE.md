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
│   ├── study/
│   │   └── MemoryGame.vue   # Jogo de memória (flashcards + escolha múltipla gerados pela IA) no topo de StudyDetail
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
│   ├── studyGame.js         # Ronda do jogo de memória do estudo aberto — sob demanda, como tutor.js
│   ├── sessions.js          # Sessão de estudo activa do livro aberto (v1.5) via apiFetch (/api/sessions) — sob demanda, como tutor.js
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
│   ├── study_game.py        # jogo de memória dos estudos: níveis (Bloom 1–5), prompt/schema de geração, ronda, Leitner, ajuste de nível
│   ├── anthropic_client.py  # SÓ transporte HTTP (httpx) para a API nativa da Anthropic — singleton com lock, sem prompt dentro (ver app/tutor/)
│   ├── tutor/                # arquitectura do tutor de IA v1.5 (.claude/tutor/*) — ver secção própria abaixo
│   │   ├── constitution.py   # L0+L1: identidade + política pedagógica (texto fixo)
│   │   ├── blocks_schema.py  # BLOCKS_JSON_SCHEMA evoluído + validate_composition() + serialize_blocks_to_text()
│   │   ├── prompt_builder.py # monta L2–L7 a partir de dados vivos (book/learner_profile/session/histórico)
│   │   ├── orchestrator.py   # decide L7 (instrução de turno) e excepções à disciplina de blocos — determinístico, sem IA
│   │   └── meta.py           # aplica o `meta` de cada turno a learner_events (best-effort)
│   ├── models.py            # Book, BookTutorMessage, StudySession, LearnerProfile, LearnerEvent, Project, Study, StudyCard, StudyCardReview, Quote, TodoList (SQLAlchemy)
│   ├── schemas.py           # *Create/*Update/*Read (Pydantic, JSON em camelCase)
│   └── routers/              # books, tutor, sessions, projects, studies, study_game, quotes, todos — CRUD REST
├── alembic/                 # migrações
└── scripts/
    ├── migrate_from_firestore.py  # migração one-off Firestore → Postgres (histórico, já não corre)
    └── eval_tutor.py              # avaliação manual do comportamento do tutor (excepção à convenção "sem testes" — ver PATTERNS.md)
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

Desde a v1.5 (.claude/tutor/*.md — pacote de idealização pedagógica lido
sob demanda para qualquer tarefa que toque o tutor além de um bug pontual:
comportar-se como plataforma de estudo, não "chat com PDF"), o prompt já
não é "persona fixa + texto da página": é montado por turno, em camadas,
por um **orquestrador determinístico** (código Python, não IA) que decide
o que a aplicação precisa que aconteça agora.

**Fluxo de uma pergunta** (v1.5 — sem streaming; sem pipeline de PDF ainda,
por isso o contexto do livro continua a ser só a página actual/selecção,
enviados pelo frontend — ver "Limitações" abaixo):
1. Frontend (`BookDetail.vue`) extrai o texto simples da página com
   `page.getTextContent()` do pdf.js (já tem o `pdfDoc` carregado — não
   pede nada ao backend para isto) e, se houver, o trecho seleccionado.
   Garante uma `study_session` activa (cria uma lazily na primeira
   mensagem via `POST /api/sessions`, ver `stores/sessions.js`).
2. `POST /api/books/{id}/tutor/messages` com `{ content, page, pageText,
   selection?, sessionId?, action? }` (`action='fechar_sessao'` é o turno
   especial do fecho de sessão).
3. Backend (`routers/tutor.py`) grava a mensagem do utilizador (com
   `page`/`selection`/`sessionId` persistidos a sério) → `app/tutor/
   orchestrator.py` decide a instrução do turno (L7: onboarding do livro
   se `learningGoal` estiver vazio e for a primeira mensagem, fecho de
   sessão, ou livre) → `app/tutor/prompt_builder.py` monta o prompt em
   camadas (L0–L1 fixas de `constitution.py`; L2 regime/examDate/
   tutorInitiative; L3 modelo do aprendiz mínimo; L4 contexto do livro;
   L5 página/selecção actual; L6 estado da sessão; L7 a instrução) →
   `anthropic_client.call()` (transporte puro, `output_config.format` com
   `app/tutor/blocks_schema.BLOCKS_JSON_SCHEMA`) → `validate_composition()`
   verifica a disciplina de blocos (máx. 3, 1 de ensino, 1 pergunta/quiz
   no fim salvo excepção) e faz **1 retry** nomeando a violação se falhar
   → grava a resposta (`content` = serialização legível de todos os
   blocos de texto, `blocks`, `meta`) → `app/tutor/meta.py` regista o
   `meta` em `learner_events` (best-effort, nunca falha o pedido).
4. Conversa persiste por livro (tabela `book_tutor_messages`), não por
   sessão — reabrir o livro mostra o histórico completo; `sessionId`
   apenas marca a que sessão cada turno pertence. Mensagens gravadas
   antes de `blocks` existir (`NULL`) continuam a ser tratadas pelo
   frontend como um único bloco `resumo`.

**Tipos de bloco**: `resumo | lista | escada | analogia | codigo | quiz |
referencias | pergunta | feedback | citacao` — ver
`backend/app/tutor/blocks_schema.py` para a forma exacta de cada um. A
resposta do modelo é sempre `{blocos, meta}`; `meta` nunca é mostrado ao
leitor.

**UI do tutor** (`BookDetail.vue` + `components/tutor/TutorPanel.vue` +
`components/tutor/TutorBlock.vue`): folha de explicação de largura fixa
(560px em ecrã largo, ver DESIGN_SYSTEM.md § paleta Delvis), aberta pelos
pills na topbar (`Teleport` para `#app-header-actions` em
`AppHeader.vue`). Histórico da sessão aparece em chips por pergunta; cada
resposta é uma grelha de cartões tipados, não bolhas de conversa. A folha
tem também: um formulário de onboarding do livro (objectivo/regime/data de
exame, colapsável, auto-save 600ms) e um botão "Fechar sessão" (turno de
fecho + campo dedicado "o que levas daqui?", que grava `pageNotes` tipo
`resumo` e fecha a `study_session`).

**Segurança**: as credenciais (`ANTHROPIC_API_KEY`,
`ANTHROPIC_WORKSPACE_ID`) existem **só** no backend (env vars, nunca
expostas ao frontend) — o browser nunca fala directamente com a
Anthropic/AWS.

**Limitações conhecidas da v1.5** (deliberadas, ver `.claude/tutor/11-*.md`
§1 para a análise completa de colisões): sem pipeline de PDF (o tutor
ainda não "leu o livro inteiro" — só a página/selecção que o frontend
envia; `book_pages/units/concepts/items` e RAG são v2); sem
`concept_mastery`/revisão espaçada/FSRS (v2); sem iniciativa própria do
tutor via nudges (`GET tutor/nudge`, v2); `modes.py` (comportamento
distinto por modo de sessão) ainda não existe — `study_sessions.mode` já
se guarda, mas não muda o prompt (v3); resposta chega de uma vez, sem
streaming. A extração de texto para o tutor usa `page.getTextContent()`
do pdf.js diretamente em `BookDetail.vue`, e não reaproveita o
`streamTextContent()`/`TextLayer` que `PdfPage.vue` já usa para a camada
de texto invisível/seleção — são APIs diferentes do pdf.js para
propósitos diferentes (string simples vs. DOM de seleção).

## Jogo de memória dos estudos

Em `StudyDetail.vue` (topo da coluna principal, `components/study/MemoryGame.vue`).
Ao entrar num estudo, arranca uma ronda de 8 cartões (flashcards com
auto-avaliação "sabia/não sabia" + escolha múltipla com 4 opções) sobre o
**capítulo actual** (por omissão o último capítulo; escolhível, ou "todos") e
o **nível actual** do estudo (1–5, alinhado com Bloom: recordar → avaliar;
inicial derivado de `progress`, depois adaptativo).

- `POST /api/studies/{id}/game/round` monta a ronda: até 5 revisões vencidas
  + cartões novos já guardados; **só chama a IA se faltarem cartões** (gera
  lotes de 8, contexto = título/descrição/capítulos/notas do capítulo/recursos/
  livros ligados + perguntas já existentes para não repetir). Tudo fica em
  `study_cards` — reentrar reaproveita.
- Repetição espaçada tipo Leitner (caixas 0–5: 10 min, 1, 3, 7, 14, 30 dias);
  caixa ≥ 3 = "dominado". Escolha múltipla é corrigida no backend.
- Nível sobe com 7/8 certas e desce com ≤ 2/6, contando só respostas desde a
  última mudança de nível (`studies.game.levelChangedAt`). Nível e capítulo
  também mudam à mão (`PATCH /api/studies/{id}/game`).
