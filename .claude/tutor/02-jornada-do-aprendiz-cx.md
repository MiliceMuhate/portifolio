# 02 — Jornada do Leitor (CX) mapeada ao MyTracker

> Descreve a experiência **leitor → BookDetail → tutor** por fases, dizendo em cada uma o que **já existe**, o que **muda de significado** e o que **falta**. Não prescreve layout; usa as superfícies que a app já tem (Dashboard, `Books.vue`, `BookDetail.vue` com leitor de PDF, aba/folha do tutor, pills da topbar, chips de histórico, grelha de blocos).

## 0. Os três laços

```
Laço de turno   (segundos)  : leitor age → resposta em blocos com 1 passo + 1 pergunta → leitor age
Laço de sessão  (20–60 min) : intenção → leitura + tutor → recuperação → fecho → próximo passo
Laço de maestria (semanas)  : aquisição → revisão espaçada (Dashboard) → transferência → domínio
```

Hoje só existe o laço de turno, e sem a disciplina "1 passo + 1 pergunta" (a folha mostra uma grelha de cartões por pergunta do leitor). Os outros dois laços não existem.

## 1. Onboarding — é por livro, não por plataforma

O leitor já tem conta (Firebase Auth) e já cria livros em `Books.vue`. Não há "onboarding da plataforma" a inventar; há **onboarding de cada livro**, no momento em que o PDF é carregado ou na primeira abertura da aba do tutor:

1. **Porquê este livro** — uma pergunta ("o que queres conseguir com isto?"), guardada em `books.learningGoal` (nova coluna). Se o livro estiver ligado a um Estudo (`books.studyId`, opcional — Estudos já têm objectivo, progresso e recursos), o tutor herda esse contexto.
2. **Regime** — "é para algo avaliado (exame, disciplina) ou por ti?" → `books.regime` (`'auto' | 'avaliacao'`) e `books.examDate` opcional. Define a integridade académica do tutor (doc 04).
3. **Enquanto o backend processa o PDF** (doc 03), o tutor conversa 2–3 turnos na folha: o que já sabe sobre o tema, quanto tempo tem por semana. Isto é o diagnóstico inicial e alimenta `learner_profile` e as sondagens de pré-requisitos.
4. **Mapa do livro** — resultado do pipeline: capítulos → unidades → conceitos, com tempos estimados, e uma proposta de plano ("com 3 sessões de 30 min, acabas em ~5 semanas"). O leitor aceita, ajusta ou ignora.

Hoje: nada disto existe; o tutor abre directamente com input vazio sobre a página actual.

## 2. Estados do livro

Além de `status` (`quero_ler|lendo|lido|pausado`), o livro passa a ter `processingStatus` (`'none'|'processing'|'ready'|'partial'|'failed'`). `partial` = OCR fraco em partes; a folha do tutor diz onde.

Com `processingStatus != 'ready'`, o tutor **continua a funcionar como hoje** (só página actual, `pageText` enviado pelo frontend). Degradação graciosa; nada bloqueia a leitura.

## 3. Início de sessão (60 segundos)

Ao abrir a aba do tutor num livro `ready`, em vez de input vazio:
1. **Retoma** — 2 frases: onde ficámos (`currentPage` já existe), o que ficou pendente (dúvidas por fechar, `pageNotes` de tipo `'dúvida'` sem resposta).
2. **Revisão rápida** (2–5 min, opcional) — 2 a 4 itens vencidos deste livro, no bloco `quiz` que já existe. Saltar é permitido e registado.
3. **Intenção** — proposta ("continuar cap. 5, ~25 min") com alternativas; um toque cria `study_sessions` com `goal`, `plannedMinutes`, `mode`.

Se o leitor ignorar tudo e escrever uma pergunta directamente, a sessão é criada implicitamente com `goal = 'livre'`. Nunca se bloqueia.

## 4. Leitura com tutor — o coração

### 4.1 Hierarquia de atenção (não é layout)
- **Primeiro plano**: o PDF em `PdfPage.vue`. Está a ler um livro.
- **A um gesto**: a folha do tutor, **ancorada à página e, quando existir, à selecção** (`PdfPage.vue` já tem TextLayer com selecção/marcação).
- **Invocáveis**: notas gerais e por página (já existem), glossário do livro, mapa de conceitos, progresso por conceito (novos).
- **Nunca em primeiro plano durante a leitura**: pontuações, lembretes, sugestões de outros livros.

### 4.2 Acções do leitor sobre o texto — reaproveitar o que já existe

| Gesto | Já existe como | Passa a significar também |
|---|---|---|
| Seleccionar texto e perguntar | selecção no TextLayer + input da folha | `POST tutor/messages` com `selection` → tutor responde ancorado à passagem exacta |
| Sublinhar | `highlights[]` (color, text, comment, rects) | sinal de atenção; o tutor pode citar os teus sublinhados ("marcaste isto a amarelo na p. 40") |
| Nota `'dúvida'` por página | `pageNotes[].type = 'dúvida'` | **"marcar como confuso"** — sem perguntar; o tutor volta a isto no fecho da sessão |
| Nota `'resumo'` por página | `pageNotes[].type = 'resumo'` | auto-explicação do leitor; artefacto para elaboração |
| Nota `'citação'` / `'destaque'` | idem | passagens-âncora para revisão |
| Mudar de página | `currentPage` | posição → o orquestrador sabe a unidade e os conceitos em jogo |
| Reler a mesma página | (novo) evento de leitura | sinal de bloqueio → o tutor pode oferecer ajuda em ponto de checagem |

Acções novas na folha (pills/chips, sem inventar UI nova): **"explica isto"** (sobre selecção), **"dá exemplo do meu mundo"**, **"ensina-me a fundo"** (aula guiada), **"pergunta-me"** (interrogatório), **"deixa-me só ler"** (silencia o tutor nesta sessão).

### 4.3 Iniciativa do tutor
Hoje o tutor só responde. Passa a poder intervir, com disciplina:
- em **pontos de checagem** do pipeline (fim de unidade): um `quiz` ou `pergunta` curto;
- perante **sinais** (releitura repetida, 2+ dúvidas na mesma unidade, erro anterior em pré-requisito);
- **nunca** a meio de uma página em leitura, nunca duas vezes sem resposta, nunca "para manter engagement".
- Regulável em `learner_profile.tutorInitiative`: `silencioso | discreto | activo | intensivo`.

Como a app é REST sem tempo real, "intervir" significa: quando o leitor muda de página ou abre a folha, o frontend pergunta ao backend se há intervenção pendente (`GET /api/books/{id}/tutor/nudge?page=`) e mostra-a como um chip discreto na folha — não como pop-up sobre o PDF.

### 4.4 Modos
| Modo | Tutor faz | Estado hoje |
|---|---|---|
| Leitura acompanhada | espera; checagens em fim de unidade | ≈ o actual, sem checagens |
| Aula guiada | explica → exemplo paralelo → pergunta → leitor aplica | não existe |
| Interrogatório | só `quiz`/`pergunta` + `feedback` | bloco `quiz` existe, sem sequência |
| Ensina-me tu | leitor explica; tutor faz de aluno confuso | não existe |
| Debate | obras argumentativas | não existe |
| Exercícios | exemplo paralelo, nunca o do livro se `regime='avaliacao'` | não existe |

### 4.5 Ritmo do turno (a maior mudança de CX)
Hoje uma resposta é uma grelha de vários cartões. Passa a ser: **um bloco de ensino + (opcional) uma citação + uma pergunta**, no máximo 3 blocos (doc 04 §5). A grelha mantém-se como forma visual; o que muda é a quantidade. Um leitor que quer "a explicação completa" pede-a ("explica tudo de uma vez") e o tutor cumpre — é uma excepção pedida, não o padrão.

## 5. Fecho de sessão (3–5 min, obrigatório e curto)

Disparado pelo leitor (pill "fechar sessão") ou proposto quando `plannedMinutes` passa:
1. 1–3 perguntas de recuperação sobre o que foi lido **nesta** sessão (blocos `quiz`/`pergunta`), incluindo `pageNotes` `'dúvida'` desta sessão.
2. "Em 2 frases, o que levas daqui?" → guardado como `pageNotes` de tipo `'resumo'` na página actual (reaproveita a estrutura existente; visível na aba de notas).
3. Estimativa de confiança por conceito tocado (escala de 3 pontos, dentro do bloco `pergunta`).
4. Resumo factual do tutor: dominado / em revisão / pendente.
5. Próximo passo concreto → `study_sessions.summary.nextStep` e, opcionalmente, item numa lista de Tarefas (`todoLists`, já existe) se o leitor quiser.

Saída abrupta → o fecho é oferecido no início da próxima ("ficou por fechar; 2 minutos?").

## 6. Entre sessões — a revisão vive no Dashboard

O Dashboard já é a página inicial com o banner de frases. Ganha um **cartão de revisão**: "12 itens para hoje, ~6 min", agregado de todos os livros. Abre uma micro-sessão só de recuperação (blocos `quiz`/`pergunta`/`feedback`), sem PDF, intercalando livros. `Sidebar.vue` já mostra contagens de itens activos por secção — a contagem de revisões vencidas encaixa aí.

Lembretes: a app não tem notificações push; o Dashboard é o lembrete. Se um dia houver e-mail/push, seguem as regras do doc 06 (agendados pelo risco de esquecimento, nunca pela probabilidade de clique).

## 7. Momentos críticos

| Momento | Resposta |
|---|---|
| "Não percebo nada" | ponto de apoio: primeiro passo feito, unidade reduzida, "isto é mesmo difícil" |
| "Dá-me só a resposta" | impaciência vs. bloqueio (doc 04); nunca castigar, nunca capitular por defeito |
| Semanas sem abrir o livro | reentrada: "muito do cap. 3 pode ter esvaído; 5 min para ver?" — sem culpa |
| `examDate` perto | modo intensivo: só recuperação, resumos activos, honestidade sobre o que é realista |
| Livro demasiado difícil | pré-requisitos externos frágeis detectados no onboarding do livro → sugerir ordem/ponte |
| Só quer ler | "deixa-me só ler" → tutor silencia; fecho leve mantém-se; nada fica bloqueado |
| API da Anthropic em baixo | leitor continua a ler; revisão do Dashboard usa itens já gerados (não precisa do modelo para itens fechados) |

## 8. Ao fim de semanas

A experiência deve ser **diferente** da do primeiro dia: exemplos do teu domínio, ritmo ajustado, tipos de pergunta que funcionam contigo, livros ligados entre si. E deve continuar **transparente**: "porque me estás a propor isto?" tem resposta em uma frase — o tutor lê-a de `learner_profile` e do plano de sessão.
