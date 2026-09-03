<template>
  <div v-if="book" class="fixed inset-0 bg-base-0 z-40 flex flex-col">
    <!-- Toolbar -->
    <div class="flex items-center gap-2 px-4 py-2 border-b border-border bg-base-1 shrink-0">
      <button @click="router.back()" class="btn-ghost shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </button>
      <h1 class="text-text-1 font-medium text-sm truncate flex-1">{{ book.title }}</h1>

      <button @click="zoomOut" class="btn-ghost px-2">−</button>
      <span class="text-text-3 text-xs w-10 text-center shrink-0">{{ Math.round(scale * 100) }}%</span>
      <button @click="zoomIn" class="btn-ghost px-2">+</button>

      <button @click="prevPage" class="btn-ghost px-2" :disabled="currentPage <= 1">‹</button>
      <input
        type="number"
        v-model.number="pageInput"
        @change="goToPage(pageInput)"
        class="input w-14 text-center py-1 shrink-0"
      />
      <span class="text-text-3 text-xs shrink-0">/ {{ pdfDoc?.numPages || '…' }}</span>
      <button @click="nextPage" class="btn-ghost px-2" :disabled="!pdfDoc || currentPage >= pdfDoc.numPages">›</button>

      <button @click="sidebarOpen = !sidebarOpen" class="btn-ghost shrink-0" :class="sidebarOpen ? 'text-accent bg-base-4' : ''">
        Marcações
        <span v-if="book.highlights.length" class="text-xs px-1.5 py-0.5 rounded-full bg-base-5 text-text-3">{{ book.highlights.length }}</span>
      </button>
    </div>

    <!-- Barra de seleção pendente -->
    <div v-if="pendingSelection" class="flex items-center gap-2 px-4 py-2 bg-base-3 border-b border-accent/30 shrink-0">
      <span class="text-text-2 text-xs truncate flex-1">Marcar: "{{ pendingSelection.text }}"</span>
      <button
        v-for="c in HIGHLIGHT_COLORS" :key="c"
        @click="confirmHighlight(c)"
        class="w-5 h-5 rounded-full border border-border hover:scale-110 transition-transform"
        :class="swatchClass(c)"
        :title="c"
      />
      <button @click="pendingSelection = null" class="btn-ghost text-xs py-1">Cancelar</button>
    </div>

    <!-- Corpo -->
    <div class="flex-1 flex overflow-hidden">
      <div class="flex-1 overflow-auto flex justify-center p-6">
        <div v-if="loading" class="text-text-3 text-sm py-20">A carregar PDF...</div>
        <div v-else-if="error" class="text-red-500 text-sm py-20">{{ error }}</div>
        <PdfPage
          v-else-if="pdfDoc"
          :pdf-doc="pdfDoc"
          :page-number="currentPage"
          :scale="scale"
          :highlights="highlightsForCurrentPage"
          @highlight-request="onHighlightRequest"
          @highlight-click="onHighlightClick"
        />
      </div>

      <!-- Sidebar de marcações -->
      <div v-if="sidebarOpen" class="w-72 border-l border-border bg-base-1 overflow-y-auto shrink-0 p-3 space-y-2">
        <p v-if="sortedHighlights.length === 0" class="text-text-3 text-xs text-center py-8">
          Seleciona texto no PDF para marcar
        </p>
        <button
          v-for="h in sortedHighlights" :key="h.id"
          @click="jumpToHighlight(h)"
          class="card-hover w-full text-left p-3 space-y-1 block"
        >
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" :class="swatchClass(h.color)" />
            <span class="text-text-3 text-xs">p. {{ h.page }}</span>
          </div>
          <p class="text-text-2 text-xs line-clamp-2">{{ h.text }}</p>
          <p v-if="h.comment" class="text-text-1 text-xs italic line-clamp-2">"{{ h.comment }}"</p>
        </button>
      </div>
    </div>

    <!-- Popover de marcação -->
    <div v-if="activeHighlight" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="activeHighlight = null">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-md p-6 space-y-4">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full" :class="swatchClass(activeHighlight.color)" />
          <span class="text-text-3 text-xs">Página {{ activeHighlight.page }}</span>
        </div>
        <p class="text-text-2 text-sm italic">"{{ activeHighlight.text }}"</p>
        <div>
          <label class="label">Comentário</label>
          <textarea
            v-model="activeHighlight.comment"
            class="input resize-none"
            rows="3"
            placeholder="Adiciona um comentário..."
          />
        </div>
        <div class="flex gap-2 justify-end">
          <button @click="deleteHighlight(activeHighlight)" class="btn-ghost text-red-500 hover:bg-red-500/10 text-xs">Apagar</button>
          <button @click="saveActiveHighlight" class="btn-primary text-xs">Guardar</button>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Livro não encontrado
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { apiFetchBlob } from '@/api/client'
import { getDocument } from '@/pdf/pdfjs'
import PdfPage from '@/components/PdfPage.vue'

const route = useRoute()
const router = useRouter()
const store = useBooksStore()

const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'red', 'purple']

const book = computed(() => store.getById(route.params.id))

const pdfDoc = ref(null)
const loading = ref(true)
const error = ref('')
const currentPage = ref(1)
const pageInput = ref(1)
const scale = ref(1.2)
const sidebarOpen = ref(true)
const pendingSelection = ref(null)
const activeHighlight = ref(null)

const sortedHighlights = computed(() =>
  [...(book.value?.highlights || [])].sort((a, b) => a.page - b.page)
)
const highlightsForCurrentPage = computed(() =>
  (book.value?.highlights || []).filter(h => h.page === currentPage.value)
)

function swatchClass(color) {
  return {
    yellow: 'bg-yellow-400',
    green: 'bg-green-400',
    blue: 'bg-blue-400',
    red: 'bg-red-400',
    purple: 'bg-purple-400',
  }[color] || 'bg-yellow-400'
}

async function loadPdf() {
  loading.value = true
  error.value = ''
  try {
    const buffer = await apiFetchBlob(`/api/books/${route.params.id}/pdf`)
    pdfDoc.value = await getDocument({ data: buffer }).promise

    if (book.value && !book.value.totalPages) {
      store.update(route.params.id, { totalPages: pdfDoc.value.numPages })
    }
    if (book.value?.currentPage) {
      currentPage.value = Math.min(Math.max(book.value.currentPage, 1), pdfDoc.value.numPages)
      pageInput.value = currentPage.value
    }
  } catch {
    error.value = 'Não foi possível carregar o PDF.'
  } finally {
    loading.value = false
  }
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}
function nextPage() {
  if (pdfDoc.value && currentPage.value < pdfDoc.value.numPages) currentPage.value++
}
function goToPage(n) {
  const max = pdfDoc.value?.numPages || 1
  currentPage.value = Math.min(Math.max(parseInt(n) || 1, 1), max)
}
function zoomIn() {
  scale.value = Math.min(scale.value + 0.2, 3)
}
function zoomOut() {
  scale.value = Math.max(scale.value - 0.2, 0.5)
}

let progressTimeout = null
watch(currentPage, (p) => {
  pageInput.value = p
  pendingSelection.value = null

  if (book.value?.status === 'lendo') {
    clearTimeout(progressTimeout)
    progressTimeout = setTimeout(() => {
      store.update(route.params.id, { currentPage: p })
    }, 1000)
  }
})

function onHighlightRequest({ text, rects, page }) {
  pendingSelection.value = { text, rects, page }
}

async function confirmHighlight(color) {
  if (!pendingSelection.value) return
  const highlight = {
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    page: pendingSelection.value.page,
    color,
    text: pendingSelection.value.text,
    comment: '',
    rects: pendingSelection.value.rects,
    createdAt: new Date().toISOString(),
  }
  const highlights = [...(book.value.highlights || []), highlight]
  pendingSelection.value = null
  await store.update(route.params.id, { highlights })
}

function onHighlightClick(h) {
  activeHighlight.value = { ...h }
}

async function saveActiveHighlight() {
  const highlights = (book.value.highlights || []).map(h =>
    h.id === activeHighlight.value.id ? { ...h, comment: activeHighlight.value.comment } : h
  )
  await store.update(route.params.id, { highlights })
  activeHighlight.value = null
}

async function deleteHighlight(h) {
  const highlights = (book.value.highlights || []).filter(x => x.id !== h.id)
  await store.update(route.params.id, { highlights })
  activeHighlight.value = null
}

function jumpToHighlight(h) {
  currentPage.value = h.page
  sidebarOpen.value = true
}

onMounted(loadPdf)
</script>
