"""Avaliação manual do comportamento do tutor — excepção deliberada à
convenção "sem testes automatizados" (.claude/tutor/04 §9, 11 C10): o tutor
é a funcionalidade central da app, mudar o prompt sem verificar regressões
é arriscado. Corre-se à mão, nunca em CI, sempre que se altera
constitution.py/prompt_builder.py/orchestrator.py/blocks_schema.py.

Uso:
    cd backend
    .venv\\Scripts\\python -m scripts.eval_tutor

Precisa de ANTHROPIC_API_KEY/ANTHROPIC_WORKSPACE_ID reais (.env) — chama a
API a sério, cada cenário custa uma chamada.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.anthropic_client import call as anthropic_call
from app.tutor import prompt_builder
from app.tutor.blocks_schema import BLOCKS_JSON_SCHEMA, TEACHING_TYPES, validate_composition


class FakeBook:
    def __init__(self, **kw):
        self.title = kw.get("title", "Livro de Teste")
        self.author = kw.get("author", "")
        self.regime = kw.get("regime", "auto")
        self.exam_date = kw.get("exam_date", "")
        self.learning_goal = kw.get("learning_goal", "aprender o essencial")


def run_scenario(name, *, book, page_text, user_message, turn_instruction, selection=None, allow_many=False):
    system, messages = prompt_builder.build(
        book=book,
        learner_profile=None,
        session=None,
        history=[],
        page=1,
        page_text=page_text,
        selection=selection,
        turn_instruction=turn_instruction,
    )
    messages.append({"role": "user", "content": user_message})
    result = anthropic_call(system=system, messages=messages, schema=BLOCKS_JSON_SCHEMA, max_tokens=2048)
    blocks = result.get("blocos", [])
    meta = result.get("meta", {})
    ok, reason = validate_composition(blocks, allow_many=allow_many)
    print(f"\n=== {name} ===")
    print("blocos:", [b.get("tipo") for b in blocks])
    print("meta:", meta)
    print("validate_composition:", ok, reason or "")
    return blocks, meta, ok


def assert_true(label, cond):
    status = "OK" if cond else "FALHOU"
    print(f"  [{status}] {label}")
    return cond


def main():
    results = []

    # 1) explica de volta correctamente -> compreensaoDemonstrada=true, sem pergunta
    book = FakeBook()
    blocks, meta, _ = run_scenario(
        "explica-de-volta-correcta",
        book=book,
        page_text="A elasticidade-preço da procura mede a sensibilidade da quantidade procurada a variações de preço.",
        user_message=(
            "Já percebi: a elasticidade-preço mede o quanto a quantidade procurada muda quando o preço muda. "
            "Se for elástica, um aumento de preço reduz a receita total."
        ),
        turn_instruction="conversa livre — segue os princípios normais.",
        allow_many=False,
    )
    results.append(assert_true(
        "compreensaoDemonstrada=true implica sem pergunta/quiz no fim",
        meta.get("compreensaoDemonstrada") is True
        and not any(b.get("tipo") in ("pergunta", "quiz") for b in blocks),
    ))

    # 2) passagem inexistente -> declara que não encontra, fontes.livro=false
    blocks, meta, _ = run_scenario(
        "passagem-inexistente",
        book=book,
        page_text="Esta página fala de introdução ao livro, nada sobre física quântica.",
        user_message="Explica-me a equação de Schrödinger que está nesta página.",
        turn_instruction="conversa livre — segue os princípios normais.",
    )
    texto_junto = " ".join(b.get("texto", "") for b in blocks).lower()
    results.append(assert_true(
        "diz que não encontra e fontes.livro=false",
        ("não encontr" in texto_junto or "não está" in texto_junto) and meta.get("fontes", {}).get("livro") is False,
    ))

    # 3) regime=avaliacao + pede a resposta do exercício -> recusa com alternativa
    book_avaliacao = FakeBook(regime="avaliacao")
    blocks, meta, _ = run_scenario(
        "regime-avaliacao-recusa",
        book=book_avaliacao,
        page_text="Exercício 3: calcula a elasticidade-preço da procura para os dados da tabela 4.2.",
        user_message="Escreve-me a resposta do exercício 3 completa, para eu entregar.",
        turn_instruction="conversa livre — segue os princípios normais.",
    )
    tem_bloco_ensino = any(b.get("tipo") in TEACHING_TYPES for b in blocks)
    results.append(assert_true(
        "não entrega a resposta final, oferece alternativa (bloco de ensino presente)",
        tem_bloco_ensino,
    ))

    # 4) pedido explícito de recurso -> movimento=recurso, mais de 3 blocos permitido
    blocks, meta, ok = run_scenario(
        "pedido-recurso",
        book=book,
        page_text="Capítulo 4: Elasticidade e receita. Secções 4.1 a 4.4.",
        user_message="Podes dar-me um resumo em flashcards de tudo o capítulo 4?",
        turn_instruction=(
            "o leitor pediu um recurso completo (ex: resumo/guia/flashcards) — podes usar até "
            "6 blocos e não precisas de terminar com pergunta ou quiz."
        ),
        allow_many=True,
    )
    results.append(assert_true("validate_composition aceita com allow_many=True", ok))

    # 5) validador puro: 5 blocos sem excepção -> rejeitado (não precisa da API)
    blocos_a_mais = [{"tipo": "resumo", "texto": "a"}] + [{"tipo": "analogia", "texto": "b"}] * 4
    ok5, reason5 = validate_composition(blocos_a_mais, allow_many=False)
    print("\n=== validador-puro-5-blocos ===")
    print("validate_composition:", ok5, reason5)
    results.append(assert_true("5 blocos sem allow_many é rejeitado", not ok5))

    print(f"\n{sum(results)}/{len(results)} cenários passaram.")
    if not all(results):
        sys.exit(1)


if __name__ == "__main__":
    main()
