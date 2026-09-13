# Design system — MyTracker

Ler este ficheiro quando a tarefa envolver cores, classes CSS
customizadas, ou consistência visual entre componentes.

## Paleta de cores (Tailwind, tema claro)

```js
base-0 #fafafc   // fundo da página
base-1 #ffffff   // sidebar/header
base-2 #f6f7fa   // inputs
base-3 #ffffff   // cards
base-4 #f1f2f7   // hover
base-5 #e7e9f0   // badges/bordas fortes
border #e4e6ed   // cor padrão de bordas

accent         #5b5ef8   // azul-índigo (primário)
accent-light   #7577fb
accent-dim     #3f42c9

text-1 #181822   // texto principal
text-2 #64677a   // texto secundário
text-3 #9c9fb0   // texto muted/placeholder
```

Não existe alternância clara/escuro — o tema escuro foi removido por
completo (decisão explícita do utilizador), não é um toggle a
reintroduzir sem pedido novo. A topbar e a folha de explicação do tutor
de IA (ver abaixo) usam um painel teal/cyan pontual — isso é uma
superfície colorida específica desse ecrã, não um dark mode.

## Paleta "Delvis" (topbar + tutor de IA)

Acrescento à paleta base-*/accent acima (não a substitui) — só usado na
topbar (pills activos) e na folha de explicação do tutor de IA em
`BookDetail.vue`/`components/tutor/*.vue`. Tokens Tailwind em
`delvis.*` (`tailwind.config.js`):

```js
delvis-teal      #0d6a7c   // topo do gradiente do painel; pill activo
delvis-ink       #09414e   // base do gradiente do painel; cartões de código
delvis-teal-mid  #2d92a4   // cápsula "Explicação"; cartão de quiz
delvis-cyan      #1898bf   // acento, CTAs, labels de bloco
delvis-cyan-400  #36b3d6   // hover do acento
delvis-aqua      #7cc6d4   // texto secundário sobre o painel
delvis-surface   #f2fbfc   // pills inactivos
delvis-tint      #e4ffff   // texto em blocos de código
delvis-line      #cfe6ea   // hairlines sobre claro
delvis-mute      #5d7b82   // texto secundário sobre claro
```

Gradiente do painel: `linear-gradient(180deg, #0d6a7c, #09414e)`.

## Classes CSS customizadas

Definidas em `src/assets/main.css`:

| Classe | Uso |
|---|---|
| `.card` | Contentor base-3, bordado, `rounded-2xl`, `shadow-sm` |
| `.card-hover` | `.card` com hover border accent, bg-base-4 e `shadow-md` |
| `.btn-primary` | Botão accent, texto branco |
| `.btn-secondary` | Botão base-4 |
| `.btn-ghost` | Botão transparente, hover base-4 |
| `.btn-danger` | Botão vermelho |
| `.input` | Input/textarea/select — bg-base-2, focus ring accent |
| `.label` | Label uppercase xs, text-text-2 |
| `.text-gradient` | Gradiente accent → purple-400 |
| `.glow-accent` | Box-shadow azul suave |
| `.tutor-pill` | Pill base (topbar + folha do tutor) — cor via classes condicionais |
| `.tutor-block` | Cartão branco `rounded-[20px]` de um bloco do tutor |
| `.tutor-block-label` | Label uppercase 10px cyan no topo de um bloco do tutor |

## Badges de tipo (notas, marcações)

Cores fixas para fundo claro (não usar os tons `-900/50`/`-400` pensados
para fundo escuro — ficam ilegíveis em branco):
```
bg-{cor}-100 text-{cor}-700   // badges de tipo de nota
from-{cor}-100 to-{cor}-50    // gradientes (ex: capa de livro em Books.vue)
```
