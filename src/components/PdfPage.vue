<template>
  <div
    ref="pageWrapper"
    class="relative bg-white shadow-lg mx-auto"
    :style="{ width: `${pageWidth}px`, height: `${pageHeight}px` }"
    @mouseup="onMouseUp"
  >
    <div v-if="!rendered" class="absolute inset-0 flex items-center justify-center text-text-3 text-xs">
      p. {{ pageNumber }}
    </div>
    <canvas v-show="rendered" ref="canvasEl" class="block" />
    <div v-show="rendered" ref="textLayerEl" class="textLayer" />
    <template v-for="h in highlights" :key="h.id">
      <div
        v-for="(rect, i) in h.rects"
        :key="`${h.id}-${i}`"
        class="absolute pointer-events-none mix-blend-multiply rounded-sm"
        :class="colorClass(h.color)"
        :style="rectStyle(rect)"
      />
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { TextLayer, RenderingCancelledException } from '@/pdf/pdfjs'

const props = defineProps({
  pdfDoc: { type: Object, required: true },
  pageNumber: { type: Number, required: true },
  scale: { type: Number, required: true },
  highlights: { type: Array, default: () => [] },
  // Tamanho por omissão (normalmente o da página 1, ver BookDetail.vue)
  // usado antes desta página em concreto medir a sua própria — sem isto,
  // cada uma das N páginas monta com um placeholder de 300x400 e só
  // corrige para o tamanho real depois de um round-trip próprio ao
  // worker do pdf.js; com muitas páginas de uma vez (um livro inteiro),
  // essas correcções ficam em fila e vão empurrando o conteúdo abaixo
  // durante vários segundos — exactamente quando selecionar texto fica
  // pouco fiável (as coordenadas mudam por baixo do rato).
  defaultSize: { type: Object, default: null },
})
const emit = defineEmits(['highlight-request', 'render-error', 'in-view', 'text-check'])

const pageWrapper = ref(null)
const canvasEl = ref(null)
const textLayerEl = ref(null)
const rendered = ref(false)
const pageWidth = ref(props.defaultSize?.width || 300)
const pageHeight = ref(props.defaultSize?.height || 400)

let page = null
let renderTask = null
let currentTextLayer = null
let observer = null

const COLOR_CLASS = {
  yellow: 'bg-yellow-400/40',
  green: 'bg-green-400/40',
  blue: 'bg-blue-400/40',
  red: 'bg-red-400/40',
  purple: 'bg-purple-400/40',
}
function colorClass(color) {
  return COLOR_CLASS[color] || COLOR_CLASS.yellow
}

function rectStyle(rect) {
  return {
    left: `${rect.x * 100}%`,
    top: `${rect.y * 100}%`,
    width: `${rect.width * 100}%`,
    height: `${rect.height * 100}%`,
  }
}

async function measure() {
  if (!page) page = await props.pdfDoc.getPage(props.pageNumber)
  const viewport = page.getViewport({ scale: props.scale })
  pageWidth.value = viewport.width
  pageHeight.value = viewport.height
  return viewport
}

let renderGeneration = 0

async function renderPage() {
  // Cada chamada tem uma "geração" própria — se entretanto começar uma
  // renderização mais recente (ex: mudaste o zoom antes desta acabar),
  // as chamadas antigas abortam-se sozinhas em vez de desenharem por
  // cima umas das outras.
  const myGeneration = ++renderGeneration

  if (renderTask) {
    renderTask.cancel()
    renderTask = null
  }
  if (currentTextLayer) {
    currentTextLayer.cancel()
    currentTextLayer = null
  }

  const viewport = await measure()
  if (myGeneration !== renderGeneration) return

  const canvas = canvasEl.value
  const ctx = canvas.getContext('2d')
  canvas.width = viewport.width
  canvas.height = viewport.height

  renderTask = page.render({ canvasContext: ctx, viewport })
  try {
    await renderTask.promise
  } catch (err) {
    if (!(err instanceof RenderingCancelledException)) {
      console.error('Erro ao desenhar a página do PDF:', err)
      emit('render-error', err)
    }
    return
  }
  if (myGeneration !== renderGeneration) return
  renderTask = null

  const textLayerDiv = textLayerEl.value
  textLayerDiv.innerHTML = ''
  textLayerDiv.style.width = `${viewport.width}px`
  textLayerDiv.style.height = `${viewport.height}px`

  // O CSS oficial do pdf.js (pdf_viewer.css) só define --scale-factor e
  // --total-scale-factor dentro de .pdfViewer/.pdfViewer .page — classes
  // que não usamos aqui (usamos a classe TextLayer diretamente, sem o
  // visualizador completo do pdf.js). Sem estas variáveis definidas
  // nalgum antepassado, o font-size calculado por span fica inválido e
  // cai para o valor por omissão (maior), desalinhando o texto invisível
  // em relação ao canvas — e por consequência as marcações.
  textLayerDiv.style.setProperty('--scale-factor', String(props.scale))
  textLayerDiv.style.setProperty('--total-scale-factor', String(props.scale))
  textLayerDiv.style.setProperty('--user-unit', '1')
  textLayerDiv.style.setProperty('--scale-round-x', '1px')
  textLayerDiv.style.setProperty('--scale-round-y', '1px')

  currentTextLayer = new TextLayer({
    textContentSource: page.streamTextContent(),
    container: textLayerDiv,
    viewport,
  })
  try {
    await currentTextLayer.render()
  } catch (err) {
    console.error('Erro ao desenhar a camada de texto do PDF:', err)
  }
  rendered.value = true

  // PDFs digitalizados/imagem não têm nenhum texto extraível — sem isto,
  // a marcação de texto simplesmente não faz nada nessas páginas, sem
  // explicação nenhuma ao utilizador.
  const hasText = [...textLayerDiv.querySelectorAll('span')].some(s => s.textContent.trim())
  emit('text-check', { page: props.pageNumber, hasText })
}

// Funde fragmentos de retângulos que pertencem à mesma linha (o
// getClientRects() de uma seleção devolve muitas vezes um rect por
// span/palavra, que se tocam ou sobrepõem ligeiramente nas bordas —
// sem isto, cada fragmento pintado por cima do outro com blend
// "multiply" escurecia essas zonas, dando o efeito de "vários tons").
function mergeLineRects(rects) {
  const sorted = [...rects].sort((a, b) => a.y - b.y)
  const merged = []
  for (const r of sorted) {
    const last = merged[merged.length - 1]
    if (last && r.y < last.y + last.height * 0.6) {
      const x0 = Math.min(last.x, r.x)
      const y0 = Math.min(last.y, r.y)
      const x1 = Math.max(last.x + last.width, r.x + r.width)
      const y1 = Math.max(last.y + last.height, r.y + r.height)
      last.x = x0
      last.y = y0
      last.width = x1 - x0
      last.height = y1 - y0
    } else {
      merged.push({ ...r })
    }
  }
  return merged
}

// Cada <span> do pdf.js corresponde a um "run" de texto (tipicamente uma
// linha inteira). O texto original do PDF costuma ter espaços em branco
// a seguir à última palavra visível antes de mudar de linha — e
// getClientRects() inclui a largura desses espaços na caixa devolvida,
// mesmo não havendo tinta ali, o que fazia a marcação ultrapassar
// visivelmente o texto. Por isso medimos span a span (não o range
// inteiro de uma vez) e aparamos espaços em branco nas pontas de cada
// pedaço antes de medir.
function getPreciseSelectionRects(range, textLayerEl) {
  const rects = []
  const spans = textLayerEl.querySelectorAll('span')
  for (const span of spans) {
    const textNode = span.firstChild
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) continue
    if (!textNode.textContent.trim()) continue
    if (!range.intersectsNode(span)) continue

    let start = 0
    let end = textNode.textContent.length
    if (textNode === range.startContainer) start = range.startOffset
    if (textNode === range.endContainer) end = range.endOffset

    const text = textNode.textContent
    while (start < end && /\s/.test(text[start])) start++
    while (end > start && /\s/.test(text[end - 1])) end--
    if (start >= end) continue

    const spanRange = document.createRange()
    spanRange.setStart(textNode, start)
    spanRange.setEnd(textNode, end)

    for (const r of spanRange.getClientRects()) {
      if (r.width > 0 && r.height > 0) rects.push(r)
    }
  }
  return rects
}

function onMouseUp() {
  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return
  const range = sel.getRangeAt(0)
  if (!textLayerEl.value.contains(range.commonAncestorContainer)) return

  const text = sel.toString().trim()
  if (!text) return

  const wrapperRect = pageWrapper.value.getBoundingClientRect()
  const rawRects = getPreciseSelectionRects(range, textLayerEl.value)
    .map(r => ({
      x: (r.left - wrapperRect.left) / wrapperRect.width,
      y: (r.top - wrapperRect.top) / wrapperRect.height,
      width: r.width / wrapperRect.width,
      height: r.height / wrapperRect.height,
    }))
  if (!rawRects.length) return

  // A seleção nativa do browser fica visível (não se limpa aqui) para o
  // utilizador ver exatamente o que marcou enquanto escolhe a cor — só é
  // limpa quando escolhe uma cor ou clica para fora (ver BookDetail.vue).
  emit('highlight-request', { text, rects: mergeLineRects(rawRects), page: props.pageNumber })
}

let viewObserver = null

onMounted(async () => {
  await measure()

  // Observer "largo": dispara a renderização com antecedência, para a
  // página já estar pronta quando o utilizador lá chegar a fazer scroll.
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !rendered.value) renderPage()
  }, { rootMargin: '800px 0px' })
  observer.observe(pageWrapper.value)

  // Observer "estrito": só conta como "página atual" (para a barra de
  // progresso e o indicador de página) quando está mesmo bem visível —
  // ao contrário do observer de cima, que dispararia para demasiadas
  // páginas ao mesmo tempo devido à margem grande.
  viewObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) emit('in-view', props.pageNumber)
  }, { threshold: 0.5 })
  viewObserver.observe(pageWrapper.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
  if (viewObserver) viewObserver.disconnect()
  if (renderTask) renderTask.cancel()
  if (currentTextLayer) currentTextLayer.cancel()
})

// Zoom: recalcula o tamanho sempre; volta a desenhar só se já tinha sido desenhada
watch(() => props.scale, async () => {
  await measure()
  if (rendered.value) renderPage()
})

defineExpose({ pageNumber: props.pageNumber })
</script>
