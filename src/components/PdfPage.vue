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
        class="absolute cursor-pointer mix-blend-multiply rounded-sm"
        :class="colorClass(h.color)"
        :style="rectStyle(rect)"
        :title="h.comment || h.text"
        @click.stop="$emit('highlight-click', h)"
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
})
const emit = defineEmits(['highlight-request', 'highlight-click', 'render-error', 'in-view'])

const pageWrapper = ref(null)
const canvasEl = ref(null)
const textLayerEl = ref(null)
const rendered = ref(false)
const pageWidth = ref(300)
const pageHeight = ref(400)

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
}

function onMouseUp() {
  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return
  const range = sel.getRangeAt(0)
  if (!textLayerEl.value.contains(range.commonAncestorContainer)) return

  const text = sel.toString().trim()
  if (!text) return

  const wrapperRect = pageWrapper.value.getBoundingClientRect()
  const rects = Array.from(range.getClientRects())
    .filter(r => r.width > 0 && r.height > 0)
    .map(r => ({
      x: (r.left - wrapperRect.left) / wrapperRect.width,
      y: (r.top - wrapperRect.top) / wrapperRect.height,
      width: r.width / wrapperRect.width,
      height: r.height / wrapperRect.height,
    }))
  if (!rects.length) return

  emit('highlight-request', { text, rects, page: props.pageNumber })
  sel.removeAllRanges()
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
