# Padrões recorrentes e convenções — MyTracker

Ler este ficheiro quando for escrever uma nova view, store ou rota, para
seguir os padrões já estabelecidos em vez de inventar um novo.

## Auto-save com debounce (600 ms)

Usado em ProjectDetail, BookDetail e StudyDetail. Todos os `@input` e
`@change` chamam `save()`:
```js
let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => store.update(id, { ...form }), 600)
}
```

## Modal de criação

Overlay `fixed inset-0 bg-black/60 z-50` com `@click.self` a fechar.
Padrão usado em Projects, Books, Studies e Todos.

## Stores Pinia (padrão CRUD)

Cada store de recurso principal expõe: `subscribe()` (fetch único via
`apiFetch`, sem tempo real), `unsubscribeAll()` (limpa o array local),
`add()`, `update()`, `remove()`, `getById()`. `add`/`update` actualizam o
array local a partir da resposta do servidor (sem refetch) e reordenam
pelo mesmo campo do `ORDER BY` do backend (`updatedAt desc` em
books/projects/studies, `createdAt desc` em quotes, `createdAt asc` em
todos). `AppLayout.vue` chama `subscribe()` no `onMounted` e
`unsubscribeAll()` no `onUnmounted`.

**Exceção**: recursos que crescem sem limite e são scoped a um único
item aberto de cada vez (ex: `stores/tutor.js`, mensagens do tutor de IA
por livro) não seguem este padrão — usam `loadMessages(parentId)` /
`clear()` em vez de `subscribe()`/`unsubscribeAll()` globais, carregados
sob demanda pela view que os usa (`BookDetail.vue`), não por
`AppLayout.vue`.

## Filtros nas listas

`computed` que filtra pelo `status` seleccionado. Opção `'all'` devolve
tudo.

## Notas por página (livros) vs. notas por capítulo (estudos)

O padrão é o mesmo: lista plana de notas com badge de tipo colorido,
conteúdo com `line-clamp-3` + "Mostrar mais", botões editar/apagar
visíveis só no hover, formulário inline para criar/editar.

## Backend: posse de um recurso (ownership)

Toda rota que opera sobre um recurso de um utilizador usa o mesmo
helper, `get_owned_book()` (em `app/deps.py`, partilhado entre
`routers/books.py` e `routers/tutor.py`) — filtra por `id` **e**
`user_id == uid` na mesma query, devolvendo 404 tanto para "não existe"
como para "não é teu" (nunca um 403 separado). Ao adicionar um recurso
novo com o mesmo padrão de posse, seguir este helper como modelo.

## Convenções gerais

- Língua da UI: **Português (PT)**
- Datas formatadas com `toLocaleDateString('pt-PT', { day:'2-digit', month:'short', year:'numeric' })`
- IDs gerados client-side com `Date.now().toString()` (apenas para itens
  dentro de arrays; os registos das tabelas usam UUIDs gerados pelo
  backend)
- Confirmações de eliminação com `confirm()` nativo
- Sem testes automatizados no frontend — verificar funcionalidades no
  browser após alterações
- Backend: sem suite de testes por omissão; verificar via `/docs`
  (Swagger UI) e o percurso manual no browser (ver `backend/README.md`)
- **Excepção deliberada**: `backend/scripts/eval_tutor.py` — cenários fixos
  corridos à mão (nunca em CI) sempre que se altera
  `constitution.py`/`prompt_builder.py`/`orchestrator.py`/
  `blocks_schema.py`. Justificação: o tutor de IA é a funcionalidade
  central da app (ver CLAUDE.md); mudar o prompt sem verificar regressões
  de comportamento é o único risco que compensa quebrar a convenção
  "sem testes" (.claude/tutor/04 §9, 11 C10).
- **Eventos em lote, sem tempo real**: `learner_events` só se insere,
  nunca se edita, e não há endpoint para os consultar ainda — regista-se
  o `meta` de cada turno do tutor (`app/tutor/meta.py`) de forma
  best-effort (nunca falha o pedido principal se a escrita falhar). Segue
  o mesmo espírito de "sem tempo real" do resto da app: nada aqui espera
  por um consumidor em directo.
