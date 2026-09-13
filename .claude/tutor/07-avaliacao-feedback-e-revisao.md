# 07 — Avaliação, Feedback e Revisão

> Avaliar não é classificar: é **gerar informação** para o leitor, para o tutor e para o sistema. Este documento fixa como se avalia, como se dá feedback e como se agenda a revisão — usando o bloco `quiz` que já existe e os blocos novos `pergunta` e `feedback` (doc 04 §4.1), e o Dashboard como casa da revisão.

## 1. Princípios de avaliação

1. **Formativa por defeito.** Toda a avaliação serve para decidir o próximo passo, não para atribuir nota. Não há "notas" visíveis; há estados de maestria com evidência.
2. **Integrada, leve, frequente.** Perguntas de 20–60 segundos embutidas na leitura e no fecho; nunca "o teste do capítulo" como muro.
3. **Recuperação, não reconhecimento.** Preferir resposta aberta curta a escolha múltipla quando o objectivo é memória; escolha múltipla com distractores diagnósticos quando o objectivo é detectar concepções erradas.
4. **Ao nível certo de Bloom.** A pergunta avalia o nível que a unidade se propõe atingir; não se declara maestria de "aplicar" com perguntas de "recordar".
5. **Confiança antes da resposta.** Pedir estimativa de confiança (escala de 3 ou 4 pontos) antes de mostrar o resultado, para calibração.
6. **Sem penalização do erro.** Errar é informação. O estado de maestria desce, mas o aprendiz não "perde" nada visível.

## 2. Tipos de item e quando usar

| Tipo | Mede | Uso típico | Bloco | Avaliação |
|---|---|---|---|---|
| Resposta aberta curta | recordar/compreender | fecho de sessão, revisão | `pergunta` | tutor com rubrica do `book_items` |
| Escolha múltipla diagnóstica | concepções erradas | pontos de checagem | `quiz` (existente) | automática no backend; distractor → concepção |
| Explica de volta | compreender | após conceito-chave | `pergunta` | tutor → `feedback` |
| Aplica a caso novo | aplicar | fim de unidade | `pergunta` | tutor com rubrica |
| Discrimina A vs. B | analisar | conceitos confundíveis, intercalação | `quiz` | automática ou tutor |
| Crítica ao autor | avaliar | livros argumentativos | `pergunta` | tutor, rubrica de argumentação |
| Cria exemplo próprio | criar | consolidação avançada | `pergunta` | tutor; guarda como `pageNotes` |
| Auto-explicação de fecho | metacognição | todas as sessões | `pergunta` | não avaliada; guardada como `pageNotes` `'resumo'` |
| Confiança | calibração | antes de revelar resultado | `pergunta` tipo `confianca` | registada em `learner_events` |

O bloco `quiz` fechado é avaliado **no backend** (compara com `book_items.answer`) sem chamar o modelo — por isso a revisão do Dashboard funciona mesmo com a API da Anthropic em baixo. Só as respostas abertas precisam do tutor.

## 3. Rubricas para resposta aberta

Cada item aberto do banco (doc 03) leva uma rubrica de 3 níveis com **critérios observáveis**, não impressões:
```
Item: "Porque é que uma procura elástica faz a receita cair quando o preço sobe?"
Completo : menciona que a queda percentual na quantidade excede a subida percentual no preço; liga a receita = P×Q.
Parcial  : diz que "vendem-se menos" sem relacionar magnitudes; OU relaciona magnitudes sem ligar à receita.
Errado   : confunde elasticidade com declive; OU afirma que receita sobe.
Concepções a detectar: elasticidade=declive; receita=lucro.
```
O tutor avalia contra a rubrica e devolve o resultado nos metadados (doc 04 §4.3). Amostras são verificadas em retaguarda por um segundo modelo e por humanos (doc 08).

## 4. Feedback

### 4.1 Estrutura obrigatória (= campos do bloco `feedback`)
Todo o feedback tem três partes, nesta ordem, e é curto:
1. `certo` — o que está certo (específico — "a parte da quantidade cair está certa");
2. `falta` — o que falta ou está errado (nomear a concepção — "mas elasticidade não é o declive; o declive depende das unidades");
3. `proximo` — o que fazer a seguir (uma acção — "olha para a p.112, segundo parágrafo, e diz-me em que difere").

### 4.2 Regras
- Imediato para itens fechados; em 1 turno para abertos.
- Nunca "Errado." sozinho. Nunca "Correcto!" sozinho — mesmo no acerto, uma frase de porquê ou de ligação ("certo, e é exactamente por isso que o autor diz X").
- Elogio só específico e merecido. Proibido genérico.
- Quando o aprendiz acerta com pista, dizê-lo ("certo — com uma pista; volto a isto amanhã sem pista").
- Feedback ao erro repetido muda de forma: 1.º erro → pista; 2.º → contraste; 3.º → ponto de apoio + regista concepção errada.

### 4.3 Feedback sobre a tentativa do aprendiz em regime de avaliação externa
Não se classifica. Pede-se o raciocínio, aponta-se onde olhar de novo, ensina-se o critério com exemplo paralelo. O aprendiz corrige; o tutor não corrige por ele.

## 5. Estados de maestria (regras explícitas)

| Estado | Entra quando | Sai quando |
|---|---|---|
| Não visto | — | unidade aberta |
| Em aquisição | unidade aberta | 1.ª resposta avaliada |
| Frágil | resposta parcial/errada; ou acerto só com pista | acerto sem pista ao nível alvo |
| Dominado | 2 acertos sem pista ao nível alvo, separados ≥ 1 dia | agendador de revisão |
| Em revisão | dominado + entrada no agendador | — (ciclo) |
| Decaído | revisão vencida > 2× intervalo, ou erro em revisão | acerto em revisão → dominado |

O aprendiz vê o estado e a evidência ("dominado: acertaste em 12/03 e 14/03 sem pista").

## 6. Revisão espaçada

- Vive no **Dashboard** (cartão "revisão de hoje", contagem na `Sidebar.vue`) e no bloco de 2–5 min ao abrir a aba do tutor de um livro. Sem PDF; só blocos `quiz`/`pergunta`/`feedback`.
- Algoritmo tipo **FSRS** (ou SM-2 como fallback), com parâmetros ajustados ao histórico do leitor; estado em `concept_mastery` (`nextReviewAt`, `stability`, `difficulty`).
- A unidade de revisão é o **conceito**, e o item concreto é escolhido do banco (variedade → transferência, não memorização do item).
- **Intercalação** obrigatória: uma micro-sessão de revisão mistura conceitos e obras.
- Dificuldade dos itens de revisão sobe com o número de revisões bem sucedidas (recordar → compreender → aplicar).
- Micro-sessões de 3–7 min entre sessões; e o bloco de 2–5 min no início de cada sessão.
- Revisão vencida não gera culpa nem "dívida" visível em vermelho; gera uma proposta.
- Exportável (Anki/CSV) via `GET /api/review/export`.

## 7. Avaliação de sondagem (diagnóstico)

- No onboarding e a cada obra nova: 3–5 itens sobre pré-requisitos externos, embutidos na conversa.
- Reentrada após ausência: sondagem adaptativa curta (pára quando a estimativa estabiliza).
- Nunca "teste de nivelamento" de 30 perguntas.

## 8. Artefactos do aprendiz

Auto-explicações, exemplos próprios e críticas ao autor são **guardados como `pageNotes`** do livro (tipos `'resumo'`/`'nota'`, com `createdAt`), o que os torna visíveis na aba de notas que já existe — não se cria um "caderno" novo. Servem para: rever pela própria voz (elaboração), medir evolução da qualidade das explicações ao longo do tempo, e alimentar o tutor ("há 2 semanas explicaste isto assim; ainda concordas?").

## 9. Qualidade dos itens (retaguarda)

Com um só leitor, as estatísticas por item são pobres. Regras simples em `book_items.stats`: item acertado 3× seguidas sem pista → sobe de nível ou é reformado; item errado 3× com a mesma concepção → o Curador gera um item de discriminação dedicado (doc 08).
