# 08 — IA na Administração da Plataforma (escala pessoal)

> O tutor é a face visível. Nos bastidores, a mesma API administra a app com base nos dados recolhidos. Numa app de um utilizador, isto não são "painéis populacionais": são **três funções de retaguarda pequenas** — Curador, Observador, Auditor — que correm em lote no próprio backend e produzem propostas para o leitor e para quem mantém o código (a mesma pessoa).

## 1. Mapa

| Função | Objecto | Pergunta | Quando corre |
|---|---|---|---|
| **Tutor** (doc 04) | o leitor, em sessão | como ensino isto agora? | por turno |
| **Curador** | livros, unidades, conceitos, itens | o material pedagógico está bom e a melhorar? | no upload; diário |
| **Observador** | o leitor ao longo do tempo | o que precisa de atenção e porquê? | diário; ao abrir o Dashboard |
| **Auditor** | o próprio tutor | está a comportar-se como definido? | script manual; amostragem diária |

Todas usam um modelo mais barato que o do tutor (mesmo proxy, `model` diferente em `config.py`), correm como job do backend (APScheduler ou cron no contentor), e escrevem propostas em `learner_events` (verbo `propos`) que o Dashboard ou a folha do tutor mostram. Nenhuma toma acções irreversíveis.

## 2. Curador

### Automático
- Correr o pipeline (doc 03) no upload; reprocessar quando o schema de itens muda.
- Recalibrar tempo estimado das unidades com o tempo real de leitura do leitor.
- Ajustar dificuldade dos itens com o histórico (regras simples do doc 07 §9).
- Gerar itens novos para conceitos com poucos itens ou com `pageNotes` `'dúvida'`.
- Gerar exemplos nos domínios de interesse que funcionaram e guardá-los em `book_items` para reutilização.
- Alinhar conceitos entre livros do leitor (mesmo conceito, autores diferentes) → base da transferência (doc 05).
- Actualizar pré-requisitos quando erro em B se associa a fragilidade em A.

### Propõe ao leitor
- "Marcaste 3 dúvidas em 4.2; queres uma explicação-ponte antes de continuar?"
- "As pp. 40–58 deste livro estão mal digitalizadas; queres tentar outro PDF?"
- "Este livro e o X discordam sobre Y; queres explorar?"

### Nunca
- Alterar o PDF ou o texto extraído.
- Remover dificuldade de uma unidade porque o leitor falha (remediar pré-requisitos, sim).

## 3. Observador

Com um só leitor, "observar a população" é observar **o leitor ao longo do tempo**.

### Sinais e acções (alimentam o orquestrador e o cartão do Dashboard)
- **Risco de abandono do livro**: sessões não fechadas, intervalos a crescer, `pediu_resposta_directa` a subir, releitura sem perguntas. Acção: plano de sessão mais curto e com mais recuperação; reentrada suave. Nunca culpa nem pressão.
- **Bloqueio estrutural**: conceito frágil que é pré-requisito de muito do que vem → remediação prioritária no plano.
- **Estagnação**: tempo investido sem subida de maestria → propor mudança de modo; sinalizar possível desajuste livro–objectivo.
- **Sobreconfiança sistemática** → o tutor pede justificações; a vista "o que sei de ti" mostra a calibração.
- **Uso saudável**: madrugadas seguidas pré-exame → honestidade sobre rendimento decrescente, sem paternalismo.
- **Livros parados** (`status='lendo'` sem sessão há semanas) → proposta de reentrada ou de mudar `status` para `pausado` (a app já tem o estado).

### Para o dono da app (como mantenedor)
Um resumo semanal, em `learner_events` ou num ficheiro em `/var/log`, com: concepções erradas recorrentes por livro (onde o material/tutor falha), pontos de abandono das sessões (a que minuto, após que evento), modos com melhor retenção. Substitui os "painéis populacionais": é a mesma informação, para uma pessoa.

## 4. Auditor

### Fidelidade ao livro
Amostra diária de respostas do tutor com `fontes.livro=true`: um segundo modelo verifica cada afirmação contra as páginas citadas. Taxa de alucinação → métrica de primeira linha (doc 10).

### Conformidade pedagógica
Classificar cada turno: movimento, nº de blocos e de perguntas, elogio genérico, resposta dada quando devia ser pista, `pergunta` em falta sem excepção. Comparar com a política (doc 04). Violações do validador de blocos já ficam em `learner_events` no momento.

### Cenários de teste
`backend/scripts/eval_tutor.py` (doc 04 §9): camadas fixas + mensagem → asserções sobre `blocks`/`meta`. Corrido à mão antes de alterar prompt ou `model`. É a excepção deliberada à convenção "sem testes" da app, justificada pela centralidade do tutor — e é um script, não uma suite a manter.

### Qualidade das avaliações
Segunda avaliação de amostras de respostas abertas; desacordo com o tutor → mostrar ao leitor ("avaliei isto como parcial; concordas?") e ajustar a rubrica.

### Operações
Custo por sessão, latência por turno, tokens por camada do prompt, erros do proxy → log estruturado; encurtar L3/L4 quando não são usadas; cache de L4 por livro.

## 5. Decisões: automático / propor / nunca

| Decisão | Nível |
|---|---|
| Plano de sessão | automático |
| Recalibrar item/unidade | automático (com evento) |
| Reformar item | automático (com evento) |
| Mudar modo do tutor a meio | propor ao leitor |
| Alterar prompt/`model` | humano, com `eval_tutor.py` |
| Contactar o leitor fora da app | não existe |
| Rotular o leitor (diagnóstico, perfil psicológico) | nunca |
| Optimizar para tempo de uso | nunca |

## 6. Circuito de melhoria

```
uso → jobs diários (Curador/Observador/Auditor) → propostas em learner_events → o leitor vê no Dashboard / folha
→ mudanças de prompt/orquestrador feitas pelo dono → eval_tutor.py → commit (num branch, não em main directamente — o hook publica) → medir (doc 10)
```

## 7. Logging
Cada turno guarda em `book_tutor_messages.meta` e/ou `learner_events`: ids das camadas injectadas (não o texto), L7, `meta`, latência, tokens. Reprodutibilidade: `scripts/replay_turn.py <messageId>` remonta as camadas e reexecuta — a forma mais barata de depurar o tutor.
