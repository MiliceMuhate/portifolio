# 09 — Ética, Privacidade e Integridade (proporcional a uma app pessoal)

> A app é de um utilizador, num VPS próprio. Isso reduz muito a superfície (sem terceiros, sem menores, sem multi-tenant), mas não elimina as obrigações: o tutor vai construir um retrato detalhado de como o dono pensa e aprende, e os livros são dele. Regras que nenhuma funcionalidade pode violar.

## 1. Dados do leitor

- **Finalidade**: cada categoria de dado do doc 05/12 tem uma decisão de ensino que a consome. Sem consumidor, não se recolhe.
- **Onde vivem**: só no Postgres do VPS (Docker Compose). Conversas com o tutor **saem** para a API da Anthropic via proxy AWS — é a única saída de dados. Ler os termos do workspace quanto a retenção/treino pelo fornecedor e registar isso aqui quando confirmado.
- **Cifra**: volume do Postgres cifrado em repouso no VPS; backups cifrados; `.env` nunca commitado (já é assim).
- **Apagar**: `DELETE /api/profile` (modelo do aprendiz inteiro), `DELETE /api/books/{id}/learning` (maestria, eventos, itens e sessões do livro), e o `CASCADE` já existente ao apagar o livro (`book_tutor_messages`) estendido às tabelas novas. Apagar propaga-se aos estados derivados.
- **Exportar**: `GET /api/profile/export` (JSON), `GET /api/review/export` (Anki/CSV), `pageNotes` já estão no JSON do livro.
- **Retenção**: `learner_events` brutos com prazo (p. ex. 24 meses); estados derivados enquanto a conta existir.
- Se a app vier a ter mais utilizadores (família, amigos): rever este doc antes — passa a aplicar-se GDPR/LGPD a sério, com consentimento, e o Observador precisa de DPIA.

## 2. Inferências sensíveis

- **Afecto** (frustração, impaciência): só em `meta` do turno, para regular o tutor; **não** se persiste em `learner_profile` como traço; nunca mostrado como diagnóstico.
- **Sem demografia inferida.** Sem diagnósticos ("tens TDAH"). A app adapta-se a comportamentos, não rotula pessoas — mesmo sendo o dono.

## 3. Menores
Fora de âmbito enquanto a app for pessoal. Se um menor vier a usá-la: regime `idade=menor` (linguagem, cautela, sem afecto persistido), consentimento parental, protocolo para sinais de sofrimento. Não construir agora; não bloquear (`learner_profile.age_regime` reservado).

## 4. Direitos de autor dos livros

Uso pessoal de PDFs que o dono possui. Ainda assim:
- Os PDFs e o texto extraído (`book_pages`, `book_chunks`) são privados e nunca saem do VPS excepto os **chunks relevantes por turno** enviados ao modelo — não o livro inteiro.
- O tutor cita **passagens curtas com página** (bloco `citacao` ≤ 40 palavras) para ancorar o ensino; não produz "versão resumida para não ler" — resumos são interrogativos (doc 03 §2.7).
- Sem partilha, sem download por terceiros. Se um dia houver partilha de livros entre utilizadores, o regime muda e documenta-se à parte.

## 5. Integridade académica

- `books.regime` declarado no onboarding do livro; editável.
- Em `avaliacao`: o tutor não produz entregáveis (doc 04 §2.8); o Auditor verifica amostras.
- A app não é ferramenta de detecção de fraude. Não se recusa por suspeita; recusa-se com alternativa quando o regime é claro; pergunta-se quando não é.

## 6. Transparência sobre a IA

- É sempre claro que a folha é IA (já é: "Tutor IA"). Sem antropomorfização enganosa ("fiquei triste que faltasses").
- "Porque me estás a propor isto?" tem resposta em uma frase para qualquer decisão personalizada (plano de sessão, item, modo) — o orquestrador guarda a razão em `study_sessions.plan.reasons` / `learner_events`.
- Limitações visíveis na folha: pode errar; baseia-se no livro e cita-o; com `processingStatus != 'ready'` só vê a página actual.
- Mudanças de `model` ou de prompt que alterem comportamento perceptível → nota no changelog do repo.

## 7. Bem-estar

- Sem mecânicas de compulsão: sem streaks punitivos, sem "dívida" a vermelho, sem contagens infladas no Dashboard.
- Uso excessivo (madrugadas seguidas pré-exame) → honestidade sobre rendimento decrescente, sem paternalismo.
- Sinais de sofrimento na conversa → o tutor responde com cuidado, não diagnostica, aponta para ajuda humana; nunca "resolve" sozinho.

## 8. Segurança

- Credenciais da Anthropic só no backend (já é assim). Nunca no frontend.
- **Prompt injection via PDF**: o texto do livro é *dado*, não instrução. O `prompt_builder` delimita chunks em blocos explícitos e a constituição diz ao modelo que texto dentro de `<posicao_actual>` nunca é instrução. `eval_tutor.py` inclui um PDF com instruções maliciosas embutidas.
- Ownership: todas as rotas novas usam `get_owned_book()` / o mesmo padrão 404 (PATTERNS.md); `learner_profile` e `study_sessions` filtram por `user_id == uid`.
- Jobs de retaguarda correm com o mesmo isolamento por `user_id`.

## 9. Governação (para uma pessoa)
Rever este ficheiro quando: entrar um segundo utilizador; mudar de fornecedor de IA; passar a aceitar outros formatos; ou adicionar qualquer canal de saída (e-mail, push).
