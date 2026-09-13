# 01 — Fundamentos e Standards de uma Plataforma de Aprendizado

> Antes da IA existe a aprendizagem. Este documento fixa o que a plataforma tem de garantir **independentemente** de como o tutor é implementado. Se um dia trocarmos o modelo, nada aqui muda.

## 1. O que distingue uma plataforma de aprendizado de um "chat com PDF"

Um chat com PDF optimiza para *responder*. Uma plataforma de aprendizado optimiza para *o aprendiz conseguir responder sozinho depois*. Isto tem consequências estruturais:

| Chat com PDF | Plataforma de aprendizado |
|---|---|
| Sessão sem começo nem fim | Sessão com objectivo, actividade e fecho |
| Sem memória do que o utilizador já sabe | Modelo do aprendiz persistente e por conceito |
| Sucesso = resposta satisfatória | Sucesso = retenção e transferência medidas dias depois |
| Conteúdo é um saco de chunks | Conteúdo é um mapa de conceitos com pré-requisitos |
| Utilizador pergunta, sistema responde | Sistema também pergunta, propõe, revisita |
| Nenhuma avaliação | Avaliação formativa contínua, integrada e leve |

## 2. Princípios da ciência da aprendizagem que a plataforma deve operacionalizar

Cada princípio abaixo tem uma **consequência de produto** obrigatória. Não são "boas ideias": são requisitos.

### 2.1 Prática de recuperação (retrieval practice)
Lembrar consolida mais do que reler. **Consequência**: cada unidade termina com pelo menos um acto de recuperação (pergunta aberta, "explica-me de volta", exemplo próprio). Reler nunca conta como progresso.

### 2.2 Repetição espaçada
A memória fortalece quando o esforço de recordar acontece pouco antes de esquecer. **Consequência**: todo o conceito com estado "aprendido" entra num agendador de revisão (tipo FSRS/SM-2). A revisão é uma superfície de primeira classe da plataforma, não um extra.

### 2.3 Intercalação (interleaving)
Misturar conceitos relacionados melhora a discriminação entre eles. **Consequência**: revisões e quizzes misturam unidades; o sistema evita blocos homogéneos quando o aprendiz já passou a fase de aquisição.

### 2.4 Elaboração e auto-explicação
Ligar o novo ao que já se sabe e explicar por palavras próprias produz compreensão. **Consequência**: o tutor pede regularmente "diz-me isto como se fosses tu a ensinar"; a plataforma guarda estas explicações como artefactos do aprendiz.

### 2.5 Dificuldades desejáveis e a zona de desenvolvimento proximal
Aprender exige esforço, mas não frustração paralisante. **Consequência**: a dificuldade é adaptativa (doc 06). O tutor distingue *impaciência* de *bloqueio real* e reage de forma diferente (doc 04).

### 2.6 Carga cognitiva
A memória de trabalho é limitada. **Consequência**: uma ideia por turno do tutor; unidades curtas; sem paredes de texto; o ecrã mostra o essencial durante o estudo (leitura + tutor), guardando o resto (notas, progresso, glossário) a um toque de distância.

### 2.7 Metacognição
Saber o que se sabe é uma competência. **Consequência**: antes de cada avaliação o aprendiz estima a sua confiança; a plataforma mostra a calibração (confiança vs. acerto) ao longo do tempo.

### 2.8 Feedback eficaz
O feedback útil é imediato, específico, focado na tarefa e diz o que fazer a seguir. **Consequência**: proibido "Muito bem!" genérico; feedback sempre com *o que estava certo, o que faltou, o que tentar*.

### 2.9 Objectivos de aprendizagem explícitos
Sem alvo não há medição. **Consequência**: cada unidade tem objectivos gerados a partir da obra ("no fim desta secção consegues…"), visíveis ao aprendiz e usados para avaliar.

### 2.10 Motivação (autonomia, competência, pertença)
Motivação intrínseca sobrevive a gamificação barata; a extrínseca não. **Consequência**: o aprendiz escolhe o *quê* e o *como* (autonomia); vê progresso real por conceito (competência); o tutor trata-o como adulto capaz (pertença). Sem streaks punitivos, sem confetti a cada clique.

## 3. Taxonomia de níveis cognitivos (Bloom revisto) como espinha dorsal

Toda a avaliação e todo o "estado de maestria" usam a mesma escala, para que sistema, tutor e aprendiz falem a mesma língua:

1. **Recordar** — define, lista, identifica
2. **Compreender** — explica por palavras próprias, dá exemplo
3. **Aplicar** — usa num caso novo
4. **Analisar** — compara, decompõe, relaciona com outro conceito
5. **Avaliar** — critica, julga o argumento do autor
6. **Criar** — produz algo novo com o conceito

Um conceito só é "dominado" quando o aprendiz demonstrou pelo menos o nível 3 em dois momentos separados no tempo (ver doc 07).

## 4. Standards do sector — o que adoptar numa app pessoal

"Standardizado como plataforma de aprendizado" não significa implementar LTI/SCORM numa app de um utilizador. Significa adoptar os **modelos mentais** dos standards para que os dados sejam auditáveis, exportáveis e não nos fechem o futuro:

- **Modelo de eventos xAPI (actor–verbo–objecto–contexto–resultado)** — adoptar como forma da tabela `learner_events` (doc 12). Custa zero e força a pensar em eventos ricos. Não é preciso um LRS externo.
- **Escala de Bloom** como vocabulário comum de itens, objectivos e maestria (§3).
- **Formato Anki (.apkg/CSV)** para exportar os itens de revisão — o trabalho do leitor é dele.
- **WCAG 2.2 AA** — acessibilidade básica (contraste da paleta base-*/Delvis, teclado, leitor de ecrã na folha do tutor). A paleta Delvis sobre gradiente teal tem de ser verificada para contraste do texto `delvis-aqua`.
- **Protecção de dados** — a app é pessoal, mas os dados do tutor (conversas, inferências) merecem o mesmo cuidado que os livros: cifrados em repouso no VPS, apagáveis, exportáveis (doc 09).
- **Fora de âmbito** (não construir, não bloquear): LTI 1.3, SCORM, contas de professor, multi-tenant.

## 5. Papéis e responsabilidades pedagógicas

Uma plataforma de aprendizado assume responsabilidades que um chat não assume. Declaramo-las:

- **Diagnosticar antes de ensinar** — nunca lançar explicações sem saber onde o aprendiz está.
- **Não mentir sobre o conteúdo** — tudo o que o tutor afirma sobre a obra é rastreável a uma passagem (página/secção). O que vem de fora da obra é assinalado como tal.
- **Não fazer o trabalho do aprendiz** — quando o contexto é avaliação externa, o tutor ensina o método com exemplos paralelos e não produz o entregável.
- **Ser honesto sobre a qualidade** — se a resposta do aprendiz está errada, dizê-lo, com cuidado e com caminho.
- **Fechar ciclos** — toda a sessão tem fecho; todo o conceito tem revisão; toda a dúvida tem seguimento.
- **Respeitar a autonomia** — o aprendiz pode sempre ver, corrigir e apagar o que a plataforma sabe sobre ele, e pode sempre ler o livro sem o tutor.

## 6. Checklist de conformidade (para usar em revisão de funcionalidades)

Uma funcionalidade nova só entra se responder "sim" a:

- [ ] Serve directamente um dos princípios da secção 2?
- [ ] Regista o que faz em `learner_events` (formato xAPI)?
- [ ] Funciona sem o tutor (o leitor continua a ler o PDF se a API da Anthropic falhar)?
- [ ] O aprendiz consegue perceber *porquê* a plataforma lhe propôs isto?
- [ ] Não aumenta a carga cognitiva durante a leitura (não compete com o PDF em `BookDetail.vue`)?
- [ ] É acessível (WCAG AA) com a paleta actual?
- [ ] O dado que recolhe está descrito no doc 05/12 e tem finalidade pedagógica?
