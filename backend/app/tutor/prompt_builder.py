"""Monta L2–L7 a partir de dados vivos e devolve (system, messages) prontos
para app.anthropic_client.call() — .claude/tutor/04 §5.

L0+L1 (constitution.BASE_PROMPT) são fixas. As camadas seguintes são texto
simples injectado a seguir, em blocos delimitados por tag — o próprio texto
do doc 04 §7.1 mostra o formato esperado pelo modelo.

v1.5: sem pipeline de PDF (book_units/concepts/chunks são v2) — L4/L5 usam
sempre o fallback descrito no doc 04 §5.2 (pageText/selection enviados pelo
frontend), nunca o "modo completo".
"""

from app.tutor import constitution

HISTORY_LIMIT = 10


def _l2_regime(book, learner_profile) -> str:
    tutor_initiative = learner_profile.tutor_initiative if learner_profile else "activo"
    exam_date = book.exam_date or "nenhuma"
    return f"<regime>regime={book.regime}; examDate={exam_date}; tutorInitiative={tutor_initiative}</regime>"


def _l3_modelo_aprendiz(learner_profile) -> str:
    if not learner_profile or not learner_profile.interests:
        return "<modelo_do_aprendiz>ainda sem dados declarados sobre este leitor</modelo_do_aprendiz>"
    interesses = ", ".join(learner_profile.interests)
    return f"<modelo_do_aprendiz>interesses declarados=[{interesses}]</modelo_do_aprendiz>"


def _l4_contexto_livro(book) -> str:
    autor = f", de {book.author}" if book.author else ""
    objectivo = book.learning_goal or "não indicado"
    return (
        f'<contexto_do_livro>título="{book.title or "sem título"}"{autor}; '
        f'objectivo do leitor="{objectivo}"</contexto_do_livro>'
    )


def _l5_posicao_actual(page: int | None, page_text: str, selection: str | None) -> str:
    lines = [f"page={page or 'actual'}"]
    if selection:
        lines.append(f'selecção do leitor: "{selection}"')
    texto = (page_text or "(sem texto extraível nesta página)").strip()[:8000]
    lines.append(f'texto da página:\n"""\n{texto}\n"""')
    return "<posicao_actual>\n" + "\n".join(lines) + "\n</posicao_actual>"


def _l6_estado_sessao(session) -> str:
    if session is None:
        return "<estado_da_sessao>sem sessão activa; conversa livre</estado_da_sessao>"
    minutos = f"{session.planned_minutes}" if session.planned_minutes else "não definido"
    return f'<estado_da_sessao>goal="{session.goal}"; mode={session.mode}; plannedMinutes={minutos}</estado_da_sessao>'


def _l7_instrucao_turno(turn_instruction: str) -> str:
    return f"<instrucao_de_turno>{turn_instruction}</instrucao_de_turno>"


def build(
    *,
    book,
    learner_profile,
    session,
    history: list[dict],
    page: int | None,
    page_text: str,
    selection: str | None,
    turn_instruction: str,
) -> tuple[str, list[dict]]:
    layers = [
        constitution.BASE_PROMPT,
        _l2_regime(book, learner_profile),
        _l3_modelo_aprendiz(learner_profile),
        _l4_contexto_livro(book),
        _l5_posicao_actual(page, page_text, selection),
        _l6_estado_sessao(session),
        _l7_instrucao_turno(turn_instruction),
    ]
    system = "\n\n".join(layers)
    messages = [{"role": m["role"], "content": m["content"]} for m in history[-HISTORY_LIMIT:]]
    return system, messages
