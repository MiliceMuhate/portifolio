import threading

import httpx

from app.config import settings

ANTHROPIC_VERSION = "2023-06-01"

_client = None
_lock = threading.Lock()

TUTOR_SYSTEM_PROMPT = """\
És um tutor pessoal de estudos, a ajudar alguém a compreender o livro \
"{title}"{author_part}. Explica conceitos com clareza, faz perguntas \
que ajudem a pessoa a pensar por si (método socrático) quando fizer \
sentido, e usa como contexto principal o texto da página que a pessoa \
está a ler agora, citado abaixo. Se a pergunta não tiver relação com \
esse texto, responde à mesma com o teu conhecimento geral, mas deixa \
claro quando estás a sair do que a página diz. Responde sempre em \
português de Portugal, em tom encorajador e direto.

Texto da página atual:
\"\"\"
{page_text}
\"\"\"
"""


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


def ask_tutor(*, title: str, author: str, page_text: str, history: list[dict], user_message: str) -> str:
    author_part = f", de {author}" if author else ""
    system_prompt = TUTOR_SYSTEM_PROMPT.format(
        title=title or "sem título",
        author_part=author_part,
        page_text=(page_text or "(sem texto extraível nesta página)").strip()[:8000],
    )

    messages = [{"role": m["role"], "content": m["content"]} for m in history]
    messages.append({"role": "user", "content": user_message})

    client = get_client()
    response = client.post(
        "/v1/messages",
        json={
            "model": settings.anthropic_model,
            "max_tokens": 1024,
            "system": system_prompt,
            "messages": messages,
        },
    )
    response.raise_for_status()
    return response.json()["content"][0]["text"]
