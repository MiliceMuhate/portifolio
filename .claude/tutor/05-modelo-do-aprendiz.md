# 05 — O Modelo do Aprendiz no MyTracker

> O registo vivo do que a app sabe sobre o leitor. Grande parte da matéria-prima **já existe** (`highlights`, `pageNotes`, `currentPage`, `book_tutor_messages`); o que falta é estruturá-la em eventos e inferências. Este documento diz o que se regista, de onde vem, como se actualiza, como decai e como o leitor o controla.

## 1. Princípios

1. Tudo tem finalidade pedagógica; sem consumidor, não se recolhe.
2. Implícito antes de explícito; perguntas directas são raras e no momento certo.
3. Por conceito, não por livro.
4. Incerteza explícita: cada estimativa leva confiança.
5. Decaimento: conhecimento esquece-se; preferências mudam.
6. Transparente e editável.
7. Eventos (factos) separados de estados (inferências recalculáveis).

## 2. Arquitectura

```
EVENTOS (learner_events, xAPI)     →  ESTADOS (concept_mastery, learner_profile)  →  PERFIL LEGÍVEL (L3 do prompt; página "o que sei de ti")
"respondeu it_302 errado"             p(elasticidade)=0.35±0.2, confusão activa      "Elasticidade ainda frágil; confundes com declive."
"pageNote 'dúvida' p.112"             style.exemploPrimeiro=0.8 (conf 0.7)
"releu p.112 3× em 4 min"
```

## 3. Fontes de dados — o que já existe e o que se acrescenta

### 3.1 Já existe (passa a gerar eventos e a ser lido pelo orquestrador)
| Dado actual | Onde | Passa a alimentar |
|---|---|---|
| `currentPage`, `totalPages` | `books` | posição → unidade actual; ritmo de leitura |
| `highlights[]` (page, color, text, comment) | `books` | atenção; passagens-âncora; o tutor pode citá-los |
| `pageNotes[]` tipo `'dúvida'` | `books` | **marcação de confusão** — sinal forte |
| `pageNotes[]` tipo `'resumo'` | `books` | auto-explicação; artefacto |
| `pageNotes[]` tipo `'citação'/'destaque'/'nota'` | `books` | passagens relevantes para o leitor |
| `notes` (texto livre) | `books` | contexto, se o leitor autorizar leitura pelo tutor |
| `status`, `startDate`, `finishDate` | `books` | hábitos, ritmo |
| `book_tutor_messages` (content, blocks) | tabela | histórico; a partir de agora também `meta` |
| Estudos (objectivo, progresso, recursos) | `studies` | objectivo mais amplo quando `books.studyId` existir |

### 3.2 Acrescenta-se (doc 12)
- `learner_events` — eventos xAPI.
- `concept_mastery` — estado por conceito.
- `learner_profile` — uma linha por utilizador, colunas JSON (segue o padrão "JSON para arrays aninhados" da app).
- `study_sessions` — sessões.
- `book_tutor_messages.meta`, `.sessionId`, `.page`, `.unitId`.
- `books.learningGoal`, `.regime`, `.examDate`, `.studyId`.

## 4. Eventos registados (`learner_events`: verbo, objecto, contexto, resultado)

### Leitura (emitidos pelo frontend em `BookDetail.vue`, em lote a cada N segundos ou ao mudar de página — não um pedido por scroll)
- `abriu_pagina` / `saiu_pagina` (page, segundos); `releu_pagina` (n); `saltou` (de, para).
- `seleccionou` (page, texto) quando seguido de acção; `sublinhou`; `anotou` (type).

### Tutor (emitidos pelo backend em `routers/tutor.py` a partir de `meta`)
- `perguntou` (tipo classificado: definição/porquê/exemplo/ligação/procedimento; page; ancorado a selecção?).
- `respondeu_pergunta` (conceitoId, nivelBloom, resultado, concepcaoErrada, comPista).
- `pediu_modo` (modo); `pediu_so_ler`; `pediu_resposta_directa` (contexto).
- `sinal_afectivo` (inferido; baixa confiança; nunca mostrado como facto).
- `tutor_interveio` (nudge) / `ignorou_nudge`.

### Avaliação e revisão
- `respondeu_item` (itemId, resultado, tempo, confiançaDeclarada).
- `reviu` (conceitoId, intervalo, resultado, atraso).
- `auto_explicou` (texto → também `pageNotes` `'resumo'`).

### Sessão
- `iniciou_sessao` / `fechou_sessao` / `abandonou_sessao` (goal, mode, planeado vs. real, hora, dispositivo).

### Declarações explícitas (raras)
- `learningGoal`, `regime`, `examDate` (por livro); interesses; `tutorInitiative`; correcções ao perfil.

## 5. Estados inferidos

### 5.1 Conhecimento (`concept_mastery`)
- **pMastery** por conceito: rastreio de conhecimento simples (BKT ou heurística bayesiana); sobe com acertos, desce com erros, decai com o tempo.
- **state**: `nao_visto → em_aquisicao → fragil → dominado → em_revisao → decaido` (regras no doc 07).
- **misconceptions**: lista de confusões activas com contagem e data; fecham após 2 discriminações correctas espaçadas.
- **Pré-requisitos externos**: conceitos assumidos pelo livro; estado sondado no onboarding do livro.
- **Transferência entre livros**: maestria demonstrada num livro propaga-se, com desconto, ao mesmo conceito (alinhado por nome/definição) noutro.

### 5.2 Metacognição (`learner_profile.metacognition`)
- **Calibração**: confiança declarada vs. acerto (janela de 50 itens) → sobre/sub/calibrado.
- **Consciência de lacunas**: % de conceitos frágeis que o leitor marcou como `'dúvida'`.

### 5.3 Estilo (`learner_profile.style`, cada chave com valor e confiança)
- exemplo→definição vs. definição→exemplo; passos pequenos vs. visão geral; tolerância a desafio (pistas até frustrar); tipos de pergunta com melhor acerto; domínios de exemplo **que funcionaram** (não só declarados); comprimento de turno; tom.

### 5.4 Ritmo e hábitos (`learner_profile.habits`)
- hora/dia habitual; duração real típica; velocidade de leitura por tipo de livro; padrão de abandono; resposta a nudges.

### 5.5 Afecto (só em memória de sessão / `meta`, **não persistido como traço**)
- tendências de frustração/impaciência nesta sessão → regulam o tutor; não se guardam em `learner_profile`.

## 6. Actualização e decaimento

| Estado | Actualiza | Decai |
|---|---|---|
| pMastery | cada `respondeu_item`/`respondeu_pergunta` | curva de esquecimento; revisão reinicia |
| misconceptions | cada resposta ao conceito | fecha após 2 discriminações espaçadas |
| style | cada turno com resultado mensurável | meia-vida ~60 dias |
| habits | cada sessão | janela de 6 semanas |
| learningGoal | declaração | reconfirmado por livro novo e a cada 30 dias |
| calibração | cada confiança + resultado | janela de 50 itens |

Implementação: `tutor/meta.py` aplica `meta` a cada turno; um job diário (mesmo processo do backend) aplica decaimento e recalcula `state`/`nextReviewAt`.

## 7. Arranque a frio
Sem histórico: priors por tipo de livro e `learningGoal`; 3–5 sondagens de pré-requisitos embutidas no onboarding do livro; defaults conservadores. Nas 3 primeiras sessões de cada livro novo, exploração deliberada de estilo (doc 06). Dito ao leitor em uma frase.

## 8. Perfil legível

**Para o tutor (L3, filtrado):** só conceitos da unidade actual e pré-requisitos, confusões activas relevantes, estilo com confiança > 0.6, objectivo do livro, regime, calibração. Nunca o histórico bruto.

**Para o leitor ("O que sei de ti", uma vista simples — pode viver como aba nas definições ou no Dashboard):**
- conceitos por estado, por livro, com evidência ("dominado: acertaste sem pista em 12/03 e 14/03");
- "como aprendes melhor" em frases com "não é bem assim";
- calibração ao longo do tempo; hábitos observados;
- declarações editáveis; apagar por item, por livro, total (`DELETE /api/profile`, `DELETE /api/books/{id}/learning`).

## 9. Antipadrões
- Rotular ("aprendiz visual", "lento") — modelam-se comportamentos com confiança, não tipos.
- Persistir afecto como traço.
- Perfil sem decaimento.
- Inferir demografia — não faz parte do modelo.
- Um pedido HTTP por evento de scroll — agrupar; a app é REST sem tempo real.
