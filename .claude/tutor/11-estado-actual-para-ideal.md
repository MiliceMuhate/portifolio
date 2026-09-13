# 11 — Do Estado Actual ao Ideal: colisões e migração

> Cruzamento explícito entre o que os docs 01–10 pedem e o que `ARCHITECTURE.md`, `DATA_MODELS.md`, `DESIGN_SYSTEM.md` e `PATTERNS.md` dizem que existe. Primeiro as colisões (onde o ideal contradiz ou arrisca partir o actual) e a resolução; depois o plano ficheiro a ficheiro.

## 1. Colisões e resoluções

| # | Ideal pedia | Estado actual | Resolução |
|---|---|---|---|
| C1 | Plataforma multi-utilizador, instituições, A/B com controlo, painéis de turma | App **pessoal**, um dono | Removido. Observador = o leitor ao longo do tempo; métricas com n=1 (doc 06 §7, 10 §6). `user_id` mantém-se porque a app já o tem, não por multi-tenant. |
| C2 | Tutor "um passo por turno, turnos curtos" em prosa | Resposta é **grelha de blocos tipados** (`resumo|lista|escada|analogia|codigo|quiz|referencias`) forçada por JSON Schema | **Manter blocos** (são bons para ensinar). Impor disciplina: ≤3 blocos, 1 de ensino, 1 `pergunta`/`quiz` no fim; novos blocos `pergunta`, `feedback`, `citacao`; validação no backend com 1 retry (doc 04 §4). |
| C3 | Metadados JSON separados do texto | Só `blocks` + `content` (texto do `resumo`) | Saída `{blocks, meta}`; coluna `meta` JSON; `content` passa a serializar todos os blocos de texto incluindo a pergunta, para o histórico saber o que foi perguntado (doc 04 §4.4). Mensagens antigas (`blocks NULL`) tratadas como hoje. |
| C4 | Tutor conhece o livro inteiro (RAG, unidades, conceitos) | Só `pageText` da página actual, extraído **no frontend** com pdf.js | Pipeline no **backend** (PyMuPDF) no upload; `pageText` fica como **fallback** quando `processingStatus != 'ready'`. Nunca se remove o caminho v1 (doc 03 §0). |
| C5 | Onboarding da plataforma (intenção, regime) | Já há login e criação de livros | Onboarding **por livro**, na primeira abertura da folha; `books.learningGoal/regime/examDate` (doc 02 §1). |
| C6 | Sessões com início/fecho | Conversa persiste **por livro**, sem sessões | Manter a conversa por livro (é a memória de longo prazo); acrescentar `study_sessions` e `book_tutor_messages.sessionId`. Os chips de histórico da folha podem agrupar por sessão. |
| C7 | "Marcar como confuso", sublinhar, anotar, auto-explicar | `pageNotes[]` (tipos `dúvida/resumo/citação/destaque/nota`), `highlights[]`, `notes` já existem | **Reaproveitar**: `'dúvida'` = confuso; `'resumo'` = auto-explicação; `highlights` = atenção. Não criar estruturas paralelas (doc 02 §4.2, 05 §3.1). |
| C8 | Intervenção do tutor por iniciativa própria | REST sem tempo real | `GET /api/books/{id}/tutor/nudge?page=` consultado ao mudar de página/abrir a folha; chip discreto, nunca pop-up sobre o PDF (doc 02 §4.3). |
| C9 | Revisão espaçada como superfície de 1ª classe; lembretes | Sem notificações; Dashboard com frases; Sidebar com contagens | Cartão de revisão no **Dashboard** + contagem na **Sidebar**; sem push. Quizzes fechados avaliados no backend, funcionam sem a API da Anthropic (doc 07 §6). |
| C10 | Cenários de teste do tutor, Auditor | Convenção explícita: **sem testes automatizados** | Excepção deliberada e contida: `scripts/eval_tutor.py` corrido à mão, não uma suite. Justificação: o tutor é a funcionalidade central; mudar prompt sem verificar regressões é arriscado (doc 04 §9, 08 §4). |
| C11 | Iterar em muitos passos | Commit em `main` **publica em produção** (hook) | Trabalhar num branch (`tutor-v15`) e fazer merge em `main` só quando cada versão estiver verificada no browser/Swagger. Migrações Alembic testadas em cópia da BD antes do merge. |
| C12 | Standards LTI/SCORM/WCAG | App pessoal, paleta Delvis sobre gradiente teal | Só modelo xAPI interno, Bloom, exportação Anki e WCAG básico; verificar contraste de `delvis-aqua`/`delvis-tint` sobre o gradiente (doc 01 §4). |
| C13 | "Não fazer UI" | A app tem folha, pills, chips, blocos com design system próprio | Os docs referem **superfícies existentes** e novos tipos de bloco (que `TutorBlock.vue` terá de renderizar); não prescrevem layout nem cores. |
| C14 | Prompt do tutor dentro do cliente HTTP | `anthropic_client.py` = cliente + prompt de sistema | Separar: `anthropic_client.py` só transporte (singleton com lock mantém-se); prompt em `app/tutor/` (doc 04 §5.1). |
| C15 | Histórico de 20 mensagens | Últimas ~20 enviadas como strings | Reduzir para ~10; o estado da sessão (L6) e o modelo do aprendiz (L3) substituem o resto e poupam tokens. |
| C16 | Vários formatos de documento | Só PDF | Pipeline só PDF; EPUB/DOCX fora de âmbito até o upload os aceitar. |
| C17 | Estudos, Tarefas, Frases | Existem, desligados do tutor | `books.studyId` opcional (objectivo herdado); "próximo passo" do fecho pode criar item em `todoLists` se o leitor quiser; Frases não se toca. |

## 2. Padrões da app a seguir nas peças novas

- **Tabelas próprias para o que cresce sem limite** (`learner_events`, `study_sessions`, `book_pages/units/concepts/items/chunks`, `concept_mastery`) — como `book_tutor_messages`; **colunas JSON** para arrays pequenos e estáveis (`learner_profile.style`, `study_sessions.plan`, `books.processingReport`).
- **Ownership**: tudo o que é por livro passa por `get_owned_book()`; o que é por utilizador filtra `user_id == uid`; 404 para "não existe" e "não é teu".
- **camelCase** na API via `alias_generator`; snake_case nas tabelas.
- **Stores Pinia**: `stores/tutor.js` mantém `loadMessages(bookId)/clear()`; novos stores `sessions.js` (por livro aberto, mesmo padrão sob demanda) e `review.js` (global, `subscribe()` no `AppLayout` porque alimenta Sidebar/Dashboard, como os outros recursos principais). `profile.js` sob demanda.
- **Auto-save 600 ms** para `learningGoal/regime/examDate` no BookDetail, como os outros campos.
- **`FK ... ondelete="CASCADE"`** de tudo o que é por livro → `books.id`, como `book_tutor_messages`.
- **Sem tempo real**: eventos de leitura em lote; nudges por polling leve nos momentos naturais (mudar de página, abrir folha).

## 3. Plano de migração por ficheiro (v1.5 → v2 → v3)

### Backend
| Ficheiro | v1.5 | v2 | v3 |
|---|---|---|---|
| `app/anthropic_client.py` | só transporte; aceita `system`, `messages`, `schema`, `model` | — | — |
| `app/tutor/constitution.py` | novo: L0+L1 | — | extensões por modo (`modes.py`) |
| `app/tutor/blocks_schema.py` | novo: schema evoluído + `validate_composition()` | `quiz` com `itemId/conceitoId` | — |
| `app/tutor/prompt_builder.py` | novo: L2, L3 mínimo, L5 = pageText/selection, L6, L7 | L4/L5 de `book_units/concepts/items` | L5 com `book_chunks` |
| `app/tutor/orchestrator.py` | novo: modo, L7 para onboarding/fecho/livre | checagens fim de unidade, itens ZDP, nudges, plano de sessão | Curador/Observador diários |
| `app/tutor/meta.py` | novo: aplica `meta` → `learner_events`, `learner_profile` | → `concept_mastery` + FSRS | — |
| `app/tutor/pipeline.py` | — | novo: PyMuPDF → pages/units/concepts/items (BackgroundTask) | embeddings/tsvector |
| `app/models.py` | `Book` +3 cols; `BookTutorMessage` +3 cols; `LearnerProfile`; `StudySession`; `LearnerEvent` | `BookPage`, `BookUnit`, `BookConcept`, `BookItem`, `ConceptMastery` | `BookChunk` |
| `app/schemas.py` | correspondentes | correspondentes | — |
| `app/routers/tutor.py` | pipeline do turno (doc 04 §5.1); body com `selection`, `sessionId`, `action` | `GET nudge` | — |
| `app/routers/sessions.py` | novo: `POST`, `PATCH /{id}` (fecho) | — | — |
| `app/routers/profile.py` | novo: `GET/PATCH/DELETE`, `GET export` | — | — |
| `app/routers/review.py` | — | novo: `GET due`, `POST /{itemId}/answer`, `GET export` | — |
| `app/routers/books.py` | `PATCH` aceita as 3 colunas | `POST /{id}/process`, `GET /{id}/map`, `DELETE /{id}/learning` | — |
| `alembic/` | 1 migração | 1 migração (+ `CREATE EXTENSION vector` se pgvector) | 1 migração |
| `scripts/eval_tutor.py` | novo | + cenários de checagem/revisão | + injection via PDF |
| `app/config.py` | `TUTOR_MODEL`, `BACKGROUND_MODEL` | `PIPELINE_MODEL` | `EMBEDDING_MODEL?` |

### Frontend
| Ficheiro | v1.5 | v2 | v3 |
|---|---|---|---|
| `components/tutor/TutorBlock.vue` | renderizar `pergunta` (com dica sob pedido), `feedback`, `citacao`; `referencias` como lista de páginas clicáveis (saltar para a página) | `quiz` com envio ao backend | — |
| `components/tutor/TutorPanel.vue` | pills "explica isto / pergunta-me / deixa-me só ler / fechar sessão"; onboarding do livro como primeiros turnos; agrupar chips por sessão | chip de nudge; mapa do livro | seletor de modo |
| `views/BookDetail.vue` | enviar `selection` (do TextLayer) e `sessionId`; auto-save dos 3 campos novos | eventos de leitura em lote; consultar nudge ao mudar de página | — |
| `stores/tutor.js` | `sendMessage` com novos campos; tratar `meta` (ignorar na UI) | — | — |
| `stores/sessions.js` | novo (sob demanda) | — | — |
| `stores/profile.js` | novo (sob demanda) | vista "o que sei de ti" | — |
| `stores/review.js` | — | novo (global, `subscribe()`) | — |
| `views/Dashboard.vue` | — | cartão de revisão + micro-sessão | — |
| `components/Sidebar.vue` | — | contagem de revisões vencidas | — |
| `views/Books.vue` | — | indicador de `processingStatus` | — |
| `api/client.js` | — | — | — (sem mudanças) |

### Docs do repo
- `.claude/tutor/*` (este pacote) + linha no `CLAUDE.md`.
- `ARCHITECTURE.md` § "Arquitetura do tutor de IA": actualizar "Fluxo de uma pergunta" e "Limitações da v1" a cada versão.
- `DATA_MODELS.md`: acrescentar as tabelas do doc 12 quando entrarem.
- `PATTERNS.md`: registar a excepção `eval_tutor.py` e o padrão de eventos em lote.

## 4. Ordem de trabalho sugerida para a v1.5 (cada passo verificável no browser/Swagger)

1. Branch `tutor-v15`. Migração: colunas novas em `books` e `book_tutor_messages`; tabelas `learner_profile`, `study_sessions`, `learner_events`.
2. `tutor/blocks_schema.py` com os novos blocos e validação; `TutorBlock.vue` renderiza-os. Testar com o fluxo actual (o modelo já pode usar `pergunta`).
3. Mover prompt para `tutor/constitution.py`; `anthropic_client.py` só transporte. Verificar que o comportamento actual se mantém.
4. `prompt_builder.py` + `orchestrator.py` mínimos; `{blocks, meta}`; `meta.py` a escrever eventos. Ver `meta` no Swagger.
5. Sessões: `routers/sessions.py`, pill "fechar sessão", ritual de fecho com auto-explicação → `pageNotes`.
6. Onboarding do livro (L7 `onboarding`), 3 campos novos com auto-save.
7. Selecção → `selection`; pill "explica isto".
8. `scripts/eval_tutor.py`; correr; ajustar prompt.
9. Actualizar `ARCHITECTURE.md`/`DATA_MODELS.md`; merge em `main` (publica).
