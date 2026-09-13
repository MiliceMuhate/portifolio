import json
import threading

import httpx

from app.config import settings

ANTHROPIC_VERSION = "2023-06-01"

_client = None
_lock = threading.Lock()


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


def call(*, system: str, messages: list[dict], schema: dict, max_tokens: int = 2048) -> dict:
    """Transporte puro para a API nativa da Anthropic (via proxy AWS) — sem
    persona nem schema hard-coded aqui. Isso vive em `app/tutor/*`
    (constitution.py, blocks_schema.py, prompt_builder.py), ver
    .claude/tutor/04 §5.1: "app/anthropic_client.py fica só transporte
    (singleton com lock mantém-se); prompt em app/tutor/".

    Devolve o JSON já parseado da resposta — `output_config.format` garante
    que o primeiro bloco de texto é JSON válido segundo `schema`.
    """
    client = get_client()
    response = client.post(
        "/v1/messages",
        json={
            "model": settings.anthropic_model,
            "max_tokens": max_tokens,
            "system": system,
            "messages": messages,
            "output_config": {"format": {"type": "json_schema", "schema": schema}},
        },
    )
    response.raise_for_status()
    data = response.json()
    text_block = next((b["text"] for b in data["content"] if b.get("type") == "text"), "{}")
    return json.loads(text_block)
