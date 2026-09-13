# Tutor de IA do MyTracker — Pacote de Idealização (v2, alinhado ao estado actual)

Este pacote descreve **como o tutor de IA do MyTracker deve funcionar** e o caminho do estado actual (v1: tutor vê só a página corrente, resposta em blocos tipados, conversa por livro) até ao estado ideal (plataforma de aprendizado a sério, com modelo do aprendiz, revisão espaçada e IA de retaguarda).

Foi escrito depois de ler `CLAUDE.md`, `ARCHITECTURE.md`, `DATA_MODELS.md`, `DESIGN_SYSTEM.md` e `PATTERNS.md`. Tudo o que aqui está **respeita o que já existe** (stack, padrões, convenções, decisões explícitas) e nomeia as extensões necessárias. Não prescreve UI — quando refere superfícies, usa o vocabulário que a app já tem (folha de explicação, pills da topbar, chips, blocos, Dashboard, aba do livro).

## Onde guardar isto

Sugestão: `.claude/tutor/` no repo, e uma linha nova na tabela do `CLAUDE.md`:

| Ficheiro | Quando ler |
|---|---|
| `.claude/tutor/00-README.md` | Qualquer tarefa que toque o tutor de IA além de um bug pontual: pedagogia, prompt, modelo do aprendiz, revisão, novas tabelas do tutor |

## Índice

| # | Documento | Responde a |
|---|-----------|-----------|
| 01 | `01-fundamentos-e-standards-de-aprendizado.md` | O que a ciência da aprendizagem exige; o que distingue isto de "chat com PDF" |
| 02 | `02-jornada-do-aprendiz-cx.md` | A experiência leitor → BookDetail → tutor, fase a fase, mapeada às superfícies actuais |
| 03 | `03-pipeline-de-documentos.md` | O que o backend deve fazer ao PDF no upload para o tutor ensinar o livro inteiro |
| 04 | `04-tutor-ia-comportamento-e-prompt.md` | Princípios, prompt em camadas, **evolução do `BLOCKS_JSON_SCHEMA`**, orquestrador, prompt de base |
| 05 | `05-modelo-do-aprendiz.md` | O que se regista (reaproveitando `highlights`, `pageNotes`, `currentPage`) e o que se infere |
| 06 | `06-personalizacao-continua.md` | Como o modelo do aprendiz muda o comportamento do tutor e o plano de cada sessão |
| 07 | `07-avaliacao-feedback-e-revisao.md` | Bloco `quiz`, novos blocos `pergunta`/`feedback`, estados de maestria, FSRS, revisão no Dashboard |
| 08 | `08-ia-na-administracao-da-plataforma.md` | Curador / Observador / Auditor à escala de uma app pessoal |
| 09 | `09-etica-privacidade-e-integridade.md` | Dados, os próprios livros, integridade — proporcional a uma app pessoal |
| 10 | `10-metricas-e-roadmap.md` | Métricas com n=1 e roadmap por versões a partir da v1 actual |
| 11 | `11-estado-actual-para-ideal.md` | **Análise de colisões** e plano de migração ficheiro a ficheiro |
| 12 | `12-modelos-de-dados-e-api-propostos.md` | Tabelas, colunas e endpoints novos, no padrão de `DATA_MODELS.md` |

## Premissas (agora verificadas contra os docs da app)

1. **App pessoal, tema claro, PT-PT.** Um utilizador principal (o dono). Tudo o que nos docs anteriores pressupunha população (A/B com controlo, painéis de turma, instituições, LTI) foi **removido ou reduzido a "fora de âmbito"**. O modelo de dados mantém `user_id` (Firebase UID) porque a app já o faz, mas não se desenha para multi-tenant.
2. **O tutor é a funcionalidade central**, por decisão explícita — tratado como app séria. Isto justifica excepções pontuais a convenções da app (ver 11 — p. ex. um script de avaliação do tutor numa app "sem testes").
3. **Livros são PDFs do próprio dono**, lidos em `BookDetail.vue` com pdf.js. Direitos de autor reduzem-se a uso pessoal (doc 09).
4. **Stack fixa**: Vue 3 + Pinia + FastAPI + PostgreSQL (SQLAlchemy/Alembic) + Firebase Auth + Anthropic via proxy AWS com `httpx`. Sem tempo real, sem streaming (v1). Deploy: commit em `main` publica em produção.
5. **Resposta do tutor em blocos tipados** via JSON Schema, renderizados como grelha de cartões, não bolhas — **mantém-se e é uma vantagem** para a pedagogia; o que muda é a disciplina de que blocos aparecem por turno (doc 04).
6. **Princípio central inalterado**: *o tutor existe para que o leitor consiga fazer sozinho, desta vez e da próxima*. Nunca se optimiza tempo de uso.

## Vocabulário

- **Leitor** — o utilizador (o dono da app). Usa-se "aprendiz" quando o papel pedagógico importa.
- **Livro** — registo `books` com PDF. **Unidade** — secção ensinável gerada no pipeline (`book_units`). **Conceito** — ideia nomeável extraída (`book_concepts`).
- **Sessão** — período de estudo com início/fecho (`study_sessions`). **Turno** — uma mensagem do leitor e a resposta em blocos.
- **Folha** — a folha de explicação do tutor em `BookDetail.vue` (TutorPanel).
- **Orquestrador** — código Python determinístico que decide, por turno, que camadas do prompt injectar e que instrução dar ao modelo.
