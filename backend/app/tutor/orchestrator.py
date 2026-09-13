"""Decide, por turno e sem IA, que instrução dar ao modelo (L7) e que
excepções à disciplina de blocos se aplicam — .claude/tutor/04 §6.

v1.5: sem pipeline (unidades/conceitos), sem nudges, sem `modes.py` (v3) —
o orquestrador aqui é propositadamente pequeno: onboarding do livro, fecho
de sessão, "deixa-me só ler" e o caso livre por omissão. A IA nunca decide
sozinha "o que a plataforma quer agora"; recebe-o em <instrucao_de_turno>.
"""

ACTION_FECHAR = "fechar_sessao"
ACTION_RECURSO = "recurso"
MODE_SO_LER = "so_ler"


def plan_turn(*, book, session, is_first_message: bool, action: str | None) -> tuple[str, bool, bool]:
    """Devolve (instrucao_de_turno, allow_many_blocks, skip_terminal_hint).

    `skip_terminal_hint` cobre as excepções já conhecidas ANTES do turno
    (fecho, recurso, modo "só ler"); a excepção "compreensão demonstrada"
    só se sabe depois de ler o `meta` da própria resposta, e é tratada no
    router (routers/tutor.py), não aqui.
    """
    if action == ACTION_FECHAR:
        return (
            "fecho de sessão: resume em duas frases o que foi trabalhado nesta sessão "
            "(bloco resumo) e termina com uma pergunta a pedir ao leitor 'em duas frases, "
            "o que levas daqui?' (bloco pergunta, estilo aberta). Não introduzas conteúdo novo.",
            False,
            False,
        )
    if action == ACTION_RECURSO:
        return (
            "o leitor pediu um recurso completo (ex: resumo/guia/flashcards) — podes usar até "
            "6 blocos e não precisas de terminar com pergunta ou quiz.",
            True,
            True,
        )
    if is_first_message and not (book.learning_goal or "").strip():
        return (
            "esta é a primeira mensagem do leitor neste livro e ainda não sabes porque está a "
            "lê-lo — antes de ensinar, pergunta-lhe (bloco pergunta, estilo aberta) o que espera "
            "conseguir com este livro.",
            False,
            False,
        )
    if session is not None and session.mode == MODE_SO_LER:
        return (
            "o leitor pediu para só ler por agora — responde de forma directa e breve, sem "
            "checagens nem perguntas adicionais, salvo se ele próprio perguntar algo.",
            False,
            True,
        )
    return "conversa livre — segue os princípios normais.", False, False
