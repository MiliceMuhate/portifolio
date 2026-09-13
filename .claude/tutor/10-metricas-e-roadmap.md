# 10 — Métricas e Roadmap (a partir da v1 actual)

> O que medimos define o que construímos. Aqui mede-se **aprendizagem do leitor**, com a honestidade de que n=1; engagement é guardrail, nunca objectivo.

## 1. Métrica-norte

**Conceitos dominados e retidos a 30 dias, por hora de estudo.**

Sobe quando o tutor ensina bem, o pipeline estrutura bem, a personalização acerta e a revisão funciona. Não sobe com truques. Calculável a partir de `concept_mastery` + `study_sessions`.

## 2. Métricas de aprendizagem (primárias)

| Métrica | Fonte | Sinal de |
|---|---|---|
| Retenção a 7/30 dias por conceito | 1.ª revisão espaçada após intervalo (`reviu`) | durabilidade |
| Acerto **sem pista** ao longo do tempo | `respondeu_pergunta.comPista=false` | autonomia, não dependência |
| Tempo até maestria por conceito | `concept_mastery.state` transições | eficiência |
| Transferência | item de aplicação nunca visto vs. revisto | compreensão real |
| Calibração | confiança declarada vs. acerto | metacognição |
| Confusões fechadas / detectadas | `misconceptions` | eficácia do feedback |
| Qualidade das auto-explicações | rubrica por modelo sobre `pageNotes` `'resumo'`, ao longo do tempo | elaboração |

## 3. Métricas de experiência (secundárias)

- Sessões fechadas vs. abandonadas.
- Tempo até primeiro valor num livro novo (upload → primeiro acto de recuperação bem sucedido).
- `pediu_so_ler` e `pediu_resposta_directa` por unidade/livro — indicador de atrito, não de "mau leitor".
- Correcções ao perfil feitas pelo leitor (muitas → inferências fracas).
- Reentradas bem sucedidas após ausência.

## 4. Métricas da IA

- Taxa de alucinação sobre o livro (Auditor).
- Conformidade da composição de blocos (rejeições do validador, retries).
- Conformidade pedagógica por turno (movimento, pergunta presente, sem elogio genérico).
- Concordância tutor↔segunda avaliação em respostas abertas.
- Latência por turno; custo por sessão; custo por conceito dominado; tokens por camada.
- Regressões em `eval_tutor.py` por versão.

## 5. Guardrails

- Duração de sessão a subir sem subida de aprendizagem → ineficiência ou compulsão.
- Contagem do cartão de revisão vs. itens efectivamente feitos (se o cartão é ignorado, está a pedir demais).
- Madrugadas seguidas.

## 6. Medir com n=1
Séries temporais e auto-experimentos (doc 06 §7). Aceitar que não há causalidade forte; usar para **descartar** o que claramente não funciona e para manter o tutor honesto (alucinação, blocos). Uma vista simples no Dashboard ou um script `scripts/report_learning.py` que imprime as métricas do mês basta.

## 7. Roadmap por versões

### v1 (actual) — o que há
Tutor sobre a página actual (`pageText` do pdf.js), sem streaming, blocos tipados via JSON Schema, histórico por livro (últimas 20), folha de explicação com chips e grelha, credenciais só no backend.

### v1.5 — disciplina e memória mínima (sem pipeline ainda)
Objectivo: o tutor passa a **ensinar** com o que já vê.
- `tutor/` como pacote: `constitution.py`, `prompt_builder.py`, `orchestrator.py` (mínimo), `blocks_schema.py` com `pergunta`, `feedback`, `citacao` e a validação de composição; `anthropic_client.py` só transporte.
- `{blocks, meta}` na saída; `book_tutor_messages.meta/page/sessionId`; `content` serializa blocos de texto incluindo a pergunta.
- `books.learningGoal/regime/examDate`; onboarding do livro na primeira abertura da folha.
- `learner_profile` mínimo (objectivos, regime, `tutorInitiative`, interesses declarados).
- `study_sessions` com início/fecho e o ritual de fecho (recuperação + auto-explicação para `pageNotes` `'resumo'`).
- `learner_events` com os eventos de tutor e sessão (os de leitura vêm a seguir).
- Selecção de texto → `selection` no pedido; tutor ancorado à passagem.
- `scripts/eval_tutor.py` com os 8 cenários.
- Pills: "explica isto", "pergunta-me", "deixa-me só ler", "fechar sessão".

### v2 — o livro inteiro e a maestria
- Pipeline no backend (PyMuPDF): `book_pages`, `book_units`, `book_concepts`, `book_items`; `processingStatus`; mapa do livro na folha.
- `concept_mastery` + FSRS; cartão de revisão no Dashboard; contagem na Sidebar; avaliação de `quiz` fechado no backend.
- Pontos de checagem de fim de unidade; `GET tutor/nudge`.
- Eventos de leitura em lote a partir de `BookDetail.vue`.
- Vista "o que sei de ti" + apagar/exportar.

### v3 — RAG e modos
- `book_chunks` + pgvector (ou `tsvector` como fallback); L5 com chunks do livro inteiro.
- Modos: aula guiada, interrogatório, ensina-me tu, exercícios; debate para livros argumentativos.
- Estilo e hábitos no `learner_profile` com exploração nas primeiras sessões; plano de sessão personalizado; reentrada; modo pré-exame.
- Curador diário (recalibração, itens novos, exemplos por domínio); Observador diário; Auditor de fidelidade por amostragem.

### v4 — profundidade
- Ligação entre livros (alinhamento de conceitos, transferência, contradições); `books.studyId` a ligar a Estudos.
- Streaming da resposta (se a folha beneficiar; opcional).
- Voz/áudio; acessibilidade auditada.
- Exportação Anki.

## 8. Perguntas abertas (decidir cedo)
1. Onde mostrar o onboarding do livro: na própria folha do tutor (proposto — evita ecrãs novos) ou como passo do modal de criação em `Books.vue`?
2. Eventos de leitura: quão granulares? Proposta: por página, em lote a cada 30 s ou ao mudar de página. Nada de scroll.
3. Embeddings: há modelo acessível pelo proxy? Se não, começar com `tsvector` (Postgres puro) e medir se chega.
4. Job scheduler no contentor do backend (APScheduler) vs. cron do host — o primeiro mantém tudo no `docker-compose.yml`.
5. Limite de citação (`citacao` ≤ 40 palavras) — confirmar que é suficiente para ancorar sem substituir a leitura.
