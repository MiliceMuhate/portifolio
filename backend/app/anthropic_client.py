import threading

import httpx

from app.config import settings

ANTHROPIC_VERSION = "2023-06-01"

_client = None
_lock = threading.Lock()

MAX_BLOCKS = 6

TUTOR_SYSTEM_PROMPT = """\
És um tutor pessoal de estudos, a ajudar alguém a compreender o livro \
"{title}"{author_part}. A pessoa está a ler a página {page} agora — o \
texto dessa página vem citado abaixo, é o teu contexto principal. Se a \
pergunta não tiver relação com esse texto, responde à mesma com o teu \
conhecimento geral, mas deixa claro quando estás a sair do que a página diz.

Regras de estilo, sem excepção:
- Português de Moçambique, tratamento por "tu".
- Tom plano e tranquilizador, frases curtas.
- Zero emoji.
- Reutiliza os termos exactos que o livro usa — não os substituas por \
sinónimos teus.

A tua resposta é uma lista de blocos tipados (o formato exacto vem imposto \
pelo schema da resposta, não precisas de escrever JSON à mão). Regras de \
composição:
- Máximo {max_blocks} blocos.
- O primeiro bloco é sempre "resumo" — uma frase ou duas que respondem já \
à pergunta.
- Usa "lista"/"escada" para decompor conceitos em pares chave-valor, \
"analogia" para uma comparação do quotidiano, "codigo" só quando a \
pergunta pedir ou implicar código, "referencias" para apontar de volta a \
páginas do livro já discutidas.
- "quiz" é opcional; quando o usares, é sempre o último bloco.
- Não repitas o mesmo conteúdo em dois blocos.

Texto da página atual:
\"\"\"
{page_text}
\"\"\"
"""

BLOCKS_JSON_SCHEMA = {
    "type": "object",
    "properties": {
        "blocos": {
            "type": "array",
            "items": {
                "anyOf": [
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"const": "resumo"},
                            "texto": {"type": "string"},
                        },
                        "required": ["tipo", "texto"],
                        "additionalProperties": False,
                    },
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"enum": ["lista", "escada"]},
                            "itens": {
                                "type": "array",
                                "items": {
                                    "type": "object",
                                    "properties": {
                                        "chave": {"type": "string"},
                                        "valor": {"type": "string"},
                                    },
                                    "required": ["chave", "valor"],
                                    "additionalProperties": False,
                                },
                            },
                        },
                        "required": ["tipo", "itens"],
                        "additionalProperties": False,
                    },
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"const": "analogia"},
                            "texto": {"type": "string"},
                        },
                        "required": ["tipo", "texto"],
                        "additionalProperties": False,
                    },
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"const": "codigo"},
                            "linguagem": {"type": "string"},
                            "fonte": {"type": "string"},
                            "executavel": {"type": "boolean"},
                        },
                        "required": ["tipo", "linguagem", "fonte"],
                        "additionalProperties": False,
                    },
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"const": "quiz"},
                            "pergunta": {"type": "string"},
                            "opcoes": {"type": "array", "items": {"type": "string"}},
                            "correta": {"type": "integer"},
                        },
                        "required": ["tipo", "pergunta", "opcoes", "correta"],
                        "additionalProperties": False,
                    },
                    {
                        "type": "object",
                        "properties": {
                            "tipo": {"const": "referencias"},
                            "itens": {
                                "type": "array",
                                "items": {
                                    "type": "object",
                                    "properties": {
                                        "pagina": {"type": "integer"},
                                        "ponto": {"type": "integer"},
                                        "titulo": {"type": "string"},
                                    },
                                    "required": ["pagina", "titulo"],
                                    "additionalProperties": False,
                                },
                            },
                        },
                        "required": ["tipo", "itens"],
                        "additionalProperties": False,
                    },
                ]
            },
        }
    },
    "required": ["blocos"],
    "additionalProperties": False,
}


def get_client() -> httpx.Client:
    global _client
    # Mesmo padrão de duplo-check lock que `firebase_admin.get_firebase_app()`:
    # get_current_uid corre numa threadpool (um pedido por thread), por isso
    # vários pedidos em simultâneo podiam todos ver `_client is None` e criar
    # clientes a mais sem o lock.
    if _client is None:
        with _lock:
            if _client is None:
                _client = httpx.Client(
                    base_url=settings.anthropic_base_url,
                    headers={
                        "x-api-key": settings.anthropic_api_key,
                        "anthropic-version": ANTHROPIC_VERSION,
                        "anthropic-workspace-id": settings.anthropic_workspace_id,
                    },
                    timeout=60.0,
                )
    return _client


def _sanitize_blocks(blocks: list[dict]) -> list[dict]:
    """Defesa contra o modelo não seguir a regra de composição à letra
    (schema garante a forma de cada bloco, não a ordem/contagem entre eles)."""
    blocks = blocks[:MAX_BLOCKS]

    quiz = [b for b in blocks if b.get("tipo") == "quiz"]
    resto = [b for b in blocks if b.get("tipo") != "quiz"]
    blocks = resto + quiz[:1]

    if not blocks or blocks[0].get("tipo") != "resumo":
        primeiro = next((b for b in blocks if b.get("tipo") == "resumo"), None)
        if primeiro:
            blocks = [primeiro] + [b for b in blocks if b is not primeiro]
        else:
            texto = next((b.get("texto") for b in blocks if "texto" in b), "")
            blocks = [{"tipo": "resumo", "texto": texto or "Sem resumo disponível."}] + blocks

    return blocks


def ask_tutor(*, title: str, author: str, page: int, page_text: str, history: list[dict], user_message: str) -> list[dict]:
    author_part = f", de {author}" if author else ""
    system_prompt = TUTOR_SYSTEM_PROMPT.format(
        title=title or "sem título",
        author_part=author_part,
        page=page or "actual",
        max_blocks=MAX_BLOCKS,
        page_text=(page_text or "(sem texto extraível nesta página)").strip()[:8000],
    )

    messages = [{"role": m["role"], "content": m["content"]} for m in history]
    messages.append({"role": "user", "content": user_message})

    client = get_client()
    response = client.post(
        "/v1/messages",
        json={
            "model": settings.anthropic_model,
            "max_tokens": 2048,
            "system": system_prompt,
            "messages": messages,
            "output_config": {
                "format": {"type": "json_schema", "schema": BLOCKS_JSON_SCHEMA}
            },
        },
    )
    response.raise_for_status()
    data = response.json()

    text_block = next((b["text"] for b in data["content"] if b.get("type") == "text"), "{}")
    import json
    try:
        parsed = json.loads(text_block)
        blocks = parsed.get("blocos", [])
    except (ValueError, AttributeError):
        blocks = []

    if not blocks:
        blocks = [{"tipo": "resumo", "texto": "O tutor não conseguiu formular uma resposta desta vez. Tenta reformular a pergunta."}]

    return _sanitize_blocks(blocks)
