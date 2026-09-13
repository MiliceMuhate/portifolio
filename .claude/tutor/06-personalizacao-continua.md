# 06 — Personalização Contínua: usar o que sabemos a favor da aprendizagem

> O doc 05 diz o que sabemos. Este diz **o que fazemos com isso, automaticamente**, em cada ponto da experiência. Regra de ouro: personalizar para *aprender melhor*, não para *ficar mais tempo*. Onde os dois conflituam, ganha a aprendizagem.

## 1. Alavancas de personalização e o dado que as move

| Alavanca | Dado do modelo (doc 05) | Efeito |
|---|---|---|
| Dificuldade da pergunta | maestria por conceito, tolerância a desafio | item escolhido no banco 1 nível acima do demonstrado (ZDP) |
| Ordem de explicação | estilo exemplo↔definição | tutor abre com o que funciona |
| Granularidade | passos pequenos vs. visão geral | L1 estendida por sessão |
| Exemplos | domínios que *funcionaram* | tutor "traduz para o teu mundo" sem ser pedido |
| Iniciativa do tutor | preferência + sinais de sessão | mais/menos checagens |
| Comprimento de turno | preferência observada | ajuste do estilo de saída |
| Unidade seguinte | grafo de pré-requisitos + maestria | remediar antes de avançar |
| Plano de sessão | tempo disponível, hora, energia declarada | sessão de 15 min de revisão vs. 40 de conteúdo novo |
| Agenda de revisão | curva de esquecimento por conceito | intervalos individuais, não fixos |
| Cartão de revisão no Dashboard | risco de esquecimento por conceito | o que aparece e quanto; sem push (a app não tem) |
| Forma de pedir confiança | calibração | sobreconfiante: pedir justificação; subconfiante: mostrar evidência de acerto |
| Tom | preferência + afecto inferido | mais directo / mais paciente |
| Modo sugerido | tipo de livro + fase de maestria | aquisição → aula guiada; consolidação → interrogatório; livro argumentativo → debate |
| Composição de blocos | preferência de comprimento | `resumo` mais curto/longo; `escada` vs. `resumo` |

## 2. Personalização por fase da jornada

### Onboarding (0 dados)
Priors por tipo de obra e objectivo. Exploração deliberada nas 3 primeiras sessões. Frase honesta: "vou variar a forma de explicar nas primeiras sessões para perceber o que funciona contigo."

### Primeiras semanas (dados escassos)
Só personalizar o que já tem confiança > 0.6. O resto fica no default. Preferir personalizar **conteúdo** (que conceitos, que ordem) antes de **estilo** (que tom), porque o primeiro converge mais depressa.

### Uso regular
Personalização plena. A cada início de sessão (`POST /api/sessions`) o orquestrador gera um **plano de sessão** guardado em `study_sessions.plan`:
1. revisão espaçada (itens vencidos, intercalados),
2. remediação (conceitos frágeis que são pré-requisito do que vem),
3. conteúdo novo (próxima unidade no grafo),
4. fecho.
Proporções variam com tempo disponível e proximidade de exame.

### Reentrada após ausência
Estimativa de decaimento por conceito → sessão de "o que ficou" antes de avançar. Sem culpa, com números ("prevejo que ~40% do cap. 3 esteja frágil; confirmamos em 5 min?").

### Pré-exame
Modo intensivo automático quando `books.examDate` está a menos de ~2 semanas: proporção de recuperação sobe, conteúdo novo só se cobrir o programa, tutor mais directo, honestidade sobre o que é realista cobrir.

## 3. Personalização entre obras

- Conceito dominado na obra A aparece na obra B → tutor salta a introdução, propõe comparação de perspectivas (Bloom 4).
- Aprendiz carrega obra cujos pré-requisitos externos estão frágeis → plataforma propõe ordem ou obra-ponte.
- Interesses revelados numa obra alimentam exemplos noutra.

## 4. IA na própria personalização (para além do tutor)

- **Gerador de exemplos por domínio**: quando o banco não tem exemplo no domínio de interesse, um modelo de retaguarda gera-o, verifica fidelidade ao conceito e guarda em `book_items` para reutilização noutros livros do mesmo leitor.
- **Classificador de perguntas do aprendiz**: tipo (definição, porquê, exemplo, ligação, procedimento) → estatística de que tipo de dúvida cada aprendiz tem → o tutor antecipa ("costumas ficar com dúvidas no porquê; vamos já lá").
- **Detector de bloqueio precoce**: combina releitura, tempo, erros e linguagem para sinalizar ao orquestrador antes de o aprendiz desistir.
- **Sumarizador do modelo para L3**: transforma estados numéricos em frases que o tutor usa bem.

## 5. Guardrails (personalização que faz mal)

- **Bolha de facilidade**: baixar sempre a dificuldade quando erra → aprendiz confortável e ignorante. Regra: a dificuldade média nunca desce abaixo do nível alvo da unidade por mais de 2 sessões; remediar pré-requisitos em vez de simplificar o alvo.
- **Reforço de estilo único**: dar sempre exemplo-primeiro porque funcionou → o aprendiz nunca desenvolve leitura de definições. Regra: 20% de exploração contínua.
- **Dependência do tutor**: personalização que faz o aprendiz precisar sempre de pistas. Métrica: taxa de acerto *sem* pista deve subir ao longo do tempo; se não sobe, reduzir andaimes.
- **Manipulação de hábito**: o cartão de revisão do Dashboard mostra o que está vencido pelo risco de esquecimento, não inflaciona contagens para "puxar" o leitor.
- **Opacidade**: qualquer decisão personalizada tem resposta a "porquê isto?". Se o sistema não consegue explicar em uma frase, não o faz.
- **Personalização por demografia**: proibida. Só por comportamento e declarações.

## 6. Controlo do aprendiz

Em qualquer momento:
- ver e corrigir "como aprendes melhor";
- fixar preferências que o sistema não pode alterar (p. ex. "nunca me interrompas a ler");
- desligar personalização por área (exemplos, ritmo, lembretes) mantendo o resto;
- pedir "modo neutro" temporário (defaults) — útil para o próprio aprendiz testar se a personalização o ajuda.

## 7. Medir se a personalização funciona (com n=1)

Não há grupo de controlo com um utilizador. O que se pode fazer com honestidade:
- **Séries temporais pessoais**: retenção a 7/30 dias por conceito, acerto sem pista, tempo até maestria — a tendência ao longo dos meses é o sinal.
- **Auto-experimentos**: alternar uma alavanca por livro ou por semana (p. ex. exemplo-primeiro vs. definição-primeiro) e comparar retenção. Registar em `learner_events` qual a variante activa. Não permite causalidade forte; permite descartar o que claramente não funciona.
- **"Modo neutro"** (defaults) como comparação ocasional, pedido pelo leitor.
Doc 10 detalha as métricas.
