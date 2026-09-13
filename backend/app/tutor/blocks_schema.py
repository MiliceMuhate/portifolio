"""Contrato de blocos do tutor de IA — v1.5 (.claude/tutor/04 §4).

Evolução do BLOCKS_JSON_SCHEMA da v1 (que vivia em anthropic_client.py):
- três blocos novos (`pergunta`, `feedback`, `citacao`);
- `referencias.itens` passa a {page, titulo?} (larga `pagina`/`ponto`);
- a resposta do modelo passa a ser {blocos, meta} em vez de só {blocos}.

Nota de nomenclatura: o doc 04 descreve o bloco `pergunta` como
`{ texto, tipo: 'aberta'|'confianca'|'calibracao', ... }` — mas `tipo` já é o
nome do discriminador de bloco (resumo/lista/.../pergunta) partilhado por
todos os tipos. Para não colidir dois campos "tipo" no mesmo objecto, o
sub-tipo da pergunta chama-se aqui `estilo`.
"""

MAX_BLOCKS_DEFAULT = 3
MAX_BLOCKS_ALLOW_MANY = 6

TEACHING_TYPES = {"resumo", "lista", "escada", "analogia", "codigo"}
TERMINAL_TYPES = {"pergunta", "quiz"}


def _obj(properties: dict, required: list[str]) -> dict:
    return {
        "type": "object",
        "properties": properties,
        "required": required,
        "additionalProperties": False,
    }


def _chave_valor_itens():
    return {
        "type": "array",
        "items": _obj(
            {"chave": {"type": "string"}, "valor": {"type": "string"}},
            ["chave", "valor"],
        ),
    }


BLOCK_VARIANTS = [
    _obj({"tipo": {"const": "resumo"}, "texto": {"type": "string"}}, ["tipo", "texto"]),
    _obj(
        {"tipo": {"enum": ["lista", "escada"]}, "itens": _chave_valor_itens()},
        ["tipo", "itens"],
    ),
    _obj({"tipo": {"const": "analogia"}, "texto": {"type": "string"}}, ["tipo", "texto"]),
    _obj(
        {
            "tipo": {"const": "codigo"},
            "linguagem": {"type": "string"},
            "fonte": {"type": "string"},
            "executavel": {"type": "boolean"},
        },
        ["tipo", "linguagem", "fonte"],
    ),
    _obj(
        {
            "tipo": {"const": "quiz"},
            "pergunta": {"type": "string"},
            "opcoes": {"type": "array", "items": {"type": "string"}},
            "correta": {"type": "integer"},
        },
        ["tipo", "pergunta", "opcoes", "correta"],
    ),
    _obj(
        {
            "tipo": {"const": "referencias"},
            "itens": {
                "type": "array",
                "items": _obj(
                    {"page": {"type": "integer"}, "titulo": {"type": "string"}},
                    ["page"],
                ),
            },
        },
        ["tipo", "itens"],
    ),
    # --- novos em v1.5 (.claude/tutor/04 §4.1) ---
    _obj(
        {
            "tipo": {"const": "pergunta"},
            "texto": {"type": "string"},
            "estilo": {"enum": ["aberta", "confianca", "calibracao"]},
            "conceitoId": {"type": "string"},
            "nivelBloom": {"type": "integer"},
            "dica": {"type": "string"},
        },
        ["tipo", "texto", "estilo"],
    ),
    _obj(
        {
            "tipo": {"const": "feedback"},
            "certo": {"type": "string"},
            "falta": {"type": "string"},
            "proximo": {"type": "string"},
            "resultado": {"enum": ["correcto", "parcial", "errado"]},
        },
        ["tipo", "certo", "falta", "proximo", "resultado"],
    ),
    _obj(
        {
            "tipo": {"const": "citacao"},
            "page": {"type": "integer"},
            "excerto": {"type": "string"},
            "comentario": {"type": "string"},
        },
        ["tipo", "page", "excerto"],
    ),
]

META_SCHEMA = _obj(
    {
        "movimento": {"type": "string"},
        "conceitosTocados": {"type": "array", "items": {"type": "string"}},
        "avaliacaoRespostaAnterior": _obj(
            {
                "conceitoId": {"type": "string"},
                "nivelBloom": {"type": "integer"},
                "resultado": {"enum": ["correcto", "parcial", "errado"]},
                "concepcaoErrada": {"type": "string"},
            },
            [],
        ),
        "sinalAfectivo": {"type": "string"},
        "fontes": _obj(
            {
                "livro": {"type": "boolean"},
                "conhecimentoGeral": {"type": "boolean"},
                "interpretacao": {"type": "boolean"},
            },
            ["livro", "conhecimentoGeral", "interpretacao"],
        ),
        "paginasCitadas": {"type": "array", "items": {"type": "integer"}},
        "sugestaoOrquestrador": {"type": "string"},
        "compreensaoDemonstrada": {"type": "boolean"},
    },
    ["movimento", "fontes"],
)

BLOCKS_JSON_SCHEMA = _obj(
    {
        "blocos": {"type": "array", "items": {"anyOf": BLOCK_VARIANTS}},
        "meta": META_SCHEMA,
    },
    ["blocos", "meta"],
)


def validate_composition(
    blocks: list[dict], *, allow_many: bool = False, require_terminal: bool = True
) -> tuple[bool, str | None]:
    """Disciplina de composição (.claude/tutor/04 §4.2) — pura, sem I/O.

    - no máximo 3 blocos (6 se allow_many, ex: movimento='recurso' ou pedido
      explícito "explica tudo de uma vez");
    - no máximo um bloco de ensino;
    - exactamente um `pergunta`/`quiz`, e tem de ser o último — salvo quando
      require_terminal=False (fecho de explicação, "só ler", recurso).
    """
    if not blocks:
        return False, "resposta sem blocos"

    limit = MAX_BLOCKS_ALLOW_MANY if allow_many else MAX_BLOCKS_DEFAULT
    if len(blocks) > limit:
        return False, f"{len(blocks)} blocos excede o limite de {limit}"

    teaching_count = sum(1 for b in blocks if b.get("tipo") in TEACHING_TYPES)
    if teaching_count > 1:
        return False, f"{teaching_count} blocos de ensino, no máximo 1 permitido"

    terminal_count = sum(1 for b in blocks if b.get("tipo") in TERMINAL_TYPES)
    if require_terminal:
        if terminal_count != 1:
            return False, f"{terminal_count} blocos pergunta/quiz, é preciso exactamente 1"
        if blocks[-1].get("tipo") not in TERMINAL_TYPES:
            return False, "o bloco pergunta/quiz tem de ser o último"
    elif terminal_count > 1:
        return False, f"{terminal_count} blocos pergunta/quiz, no máximo 1"

    return True, None


def serialize_blocks_to_text(blocks: list[dict]) -> str:
    """Serialização legível de todos os blocos de texto para a coluna
    `content` (histórico) — .claude/tutor/04 §4.4. Substitui o comportamento
    anterior de guardar só o texto do `resumo`."""
    lines = []
    for b in blocks:
        tipo = b.get("tipo")
        if tipo in ("resumo", "analogia", "pergunta"):
            lines.append(f"[{tipo}] {b.get('texto', '')}")
        elif tipo in ("lista", "escada"):
            itens = "; ".join(f"{i.get('chave', '')}: {i.get('valor', '')}" for i in b.get("itens", []))
            lines.append(f"[{tipo}] {itens}")
        elif tipo == "codigo":
            lines.append(f"[codigo] ({b.get('linguagem', '')})\n{b.get('fonte', '')}")
        elif tipo == "quiz":
            opcoes = b.get("opcoes", [])
            correta = b.get("correta")
            resposta = opcoes[correta] if isinstance(correta, int) and 0 <= correta < len(opcoes) else "?"
            lines.append(f"[quiz] {b.get('pergunta', '')} (correta: {resposta})")
        elif tipo == "referencias":
            paginas = ", ".join(f"p.{i.get('page')}" for i in b.get("itens", []) if i.get("page") is not None)
            lines.append(f"[referencias] {paginas}")
        elif tipo == "feedback":
            lines.append(
                f"[feedback] certo: {b.get('certo', '')} | falta: {b.get('falta', '')} | "
                f"próximo: {b.get('proximo', '')}"
            )
        elif tipo == "citacao":
            lines.append(f"[citacao] p.{b.get('page')}: \"{b.get('excerto', '')}\"")
    return "\n".join(lines)
