# MyTracker — Contexto do Projeto

Aplicação pessoal de produtividade e estudo, tema claro. Permite gerir
projectos, leituras, estudos e tarefas. **A funcionalidade central da
sua promessa é o tutor de estudos com IA** (Claude, via a API nativa da
Anthropic servida por um proxy empresarial da AWS — não é o SDK
bedrock-runtime, ver ARCHITECTURE.md), acessível na leitura de um livro:
um tutor particular com quem se pode aprender qualquer coisa, a
conversar diretamente sobre o que se está a ler. Esta é, por pedido
explícito do utilizador, a funcionalidade mais importante da app — a
tratar com o cuidado de uma aplicação séria, não de um protótipo.

Arquitetura: frontend Vue fala por REST com um backend FastAPI próprio
(dados), com o Firebase Auth (autenticação) e com a Anthropic (tutor de
IA, através do proxy empresarial da AWS). O Firebase **já não** guarda
dados de negócio — Firestore foi descontinuado a favor de PostgreSQL.

Este ficheiro é o ponto de entrada — fica deliberadamente curto. Os
detalhes vivem nos ficheiros abaixo, lidos sob demanda conforme a
tarefa, para poupar tokens:

| Ficheiro | Quando ler |
|---|---|
| [.claude/ARCHITECTURE.md](ARCHITECTURE.md) | Estrutura de ficheiros completa, arquitetura de deploy, arquitetura do tutor de IA |
| [.claude/DATA_MODELS.md](DATA_MODELS.md) | Rotas do frontend + campos exactos de cada recurso da API |
| [.claude/DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Paleta de cores + classes CSS customizadas |
| [.claude/PATTERNS.md](PATTERNS.md) | Padrões recorrentes (auto-save, modais, stores Pinia, ownership) + convenções |
| [.claude/tutor/00-README.md](tutor/00-README.md) | Qualquer tarefa que toque o tutor de IA além de um bug pontual: pedagogia, prompt em camadas, orquestrador, modelo do aprendiz, sessões, revisão |

## Comandos

Frontend (raiz do repo):
```bash
npm run dev      # servidor de desenvolvimento (Vite)
npm run build    # build de produção
npm run preview  # pré-visualização do build
npm run deploy   # alternativa: rsync + ssh para o VPS (scripts/deploy-vps.sh)
```

Deploy principal: `git push producao main` — **commit em `main` publica
automaticamente em produção** (hook local, ver [ARCHITECTURE.md](ARCHITECTURE.md)).

Backend (`backend/`, ver `backend/README.md` para o setup completo):
```bash
alembic upgrade head                        # aplicar migrações
uvicorn app.main:app --reload               # servidor de desenvolvimento
python scripts/migrate_from_firestore.py    # migração one-off Firestore → Postgres (histórico)
```

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Vue 3 (Composition API + `<script setup>`) |
| Estado | Pinia |
| Routing | Vue Router 4 (lazy-loaded, auth guard) |
| Backend | FastAPI (`backend/`), REST clássico (sem tempo real) |
| Base de dados | PostgreSQL (SQLAlchemy + Alembic), colunas JSON/JSONB para arrays aninhados |
| Autenticação | Firebase Auth (email/password + Google OAuth) |
| Tutor de IA | Claude via API nativa da Anthropic (proxy empresarial AWS), via `httpx` no backend — nunca chamado directamente do frontend |
| Leitura de PDF | pdf.js (TextLayer de baixo nível, sem o `PDFViewer` completo — ver ARCHITECTURE.md) |
| Estilos | Tailwind CSS 3 + classes customizadas em `src/assets/main.css` |
| Build | Vite 6 |
| Deploy | Docker Compose (postgres + backend + web) num VPS próprio, via `git push` (sem GitHub) |
| Fontes | Quicksand (corpo), Oswald (títulos/labels/botões — `font-display`), JetBrains Mono (código) |

## Convenções rápidas

- Língua da UI: **Português (PT)**
- Sem testes automatizados (frontend nem backend) — verificar sempre
  manualmente no browser / Swagger UI
- Ver [PATTERNS.md](PATTERNS.md) para mais convenções e padrões recorrentes
