<template>
  <div v-if="book" class="max-w-6xl space-y-5">
    <!-- Header -->
    <div class="flex items-center gap-2 sm:gap-4">
      <button @click="router.back()" class="btn-ghost shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        <span class="hidden sm:inline">Voltar</span>
      </button>
      <h1 class="flex-1 text-xl font-bold text-text-1 truncate">{{ form.title || 'Sem título' }}</h1>
      <button
        @click="showInfo = !showInfo"
        class="btn-ghost shrink-0"
        :class="showInfo ? 'text-accent bg-base-4' : ''"
        :title="showInfo ? 'Ocultar detalhes do livro' : 'Mostrar detalhes do livro'"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span class="hidden sm:inline">Detalhes</span>
      </button>
      <button @click="confirmDelete" class="btn-ghost text-red-500 hover:text-red-600 hover:bg-red-500/10 shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        <span class="hidden sm:inline">Eliminar</span>
      </button>
    </div>

    <!-- Resumo compacto (quando os detalhes estão ocultos) -->
    <div v-if="!showInfo" class="card flex items-center gap-3 py-3">
      <div class="text-3xl shrink-0 leading-none">{{ form.emoji || '📖' }}</div>
      <div class="min-w-0 flex-1">
        <p class="text-text-1 font-semibold text-sm truncate">{{ form.title || 'Sem título' }}</p>
        <p v-if="form.author || form.genre" class="text-text-3 text-xs truncate">
          {{ [form.author, form.genre].filter(Boolean).join(' · ') }}
        </p>
      </div>
      <StatusBadge :status="form.status" class="shrink-0 hidden sm:inline-flex" />
      <span
        v-if="(form.status === 'lendo' || form.status === 'lido') && form.totalPages"
        class="text-text-3 text-xs shrink-0 hidden md:inline"
      >{{ readingProgress }}% · p.{{ form.currentPage }}/{{ form.totalPages }}</span>
      <div v-if="form.status === 'lido' && form.rating" class="hidden sm:flex gap-0.5 shrink-0">
        <span v-for="i in form.rating" :key="i" class="text-amber-500 text-xs">★</span>
      </div>
    </div>

    <div
      class="grid grid-cols-1 gap-5"
      :class="showInfo ? 'lg:grid-cols-[280px_1fr_320px]' : 'lg:grid-cols-[1fr_320px]'"
    >

      <!-- Left sidebar: detalhes do livro -->
      <div v-if="showInfo" class="space-y-4">
        <!-- Cover + title -->
        <div class="card flex flex-col items-center text-center gap-3 py-6">
          <div class="text-6xl">{{ form.emoji || '📖' }}</div>
          <input
            v-model="form.emoji"
            @input="save"
            class="bg-transparent text-center text-xs text-text-3 hover:text-text-2 w-16 focus:outline-none"
            maxlength="2"
            title="Clica para mudar o emoji"
          />
          <div class="w-full space-y-2">
            <input v-model="form.title" @input="save" class="input text-center font-semibold" placeholder="Título" />
            <input v-model="form.author" @input="save" class="input text-center text-sm" placeholder="Autor" />
            <input v-model="form.genre" @input="save" class="input text-center text-xs" placeholder="Género" />
          </div>
        </div>

        <!-- Status + Progress + Rating -->
        <div class="card space-y-4">
          <div>
            <label class="label">Status</label>
            <select v-model="form.status" @change="save" class="input">
              <option value="quero_ler">Quero ler</option>
              <option value="lendo">Lendo</option>
              <option value="lido">Lido</option>
              <option value="pausado">Pausado</option>
            </select>
          </div>

          <div v-if="form.status === 'lendo' || form.status === 'lido'">
            <label class="label">Páginas</label>
            <div class="flex items-center gap-2">
              <input
                v-model.number="form.currentPage"
                @input="save"
                type="number" min="0"
                class="input text-center"
                placeholder="Atual"
              />
              <span class="text-text-3 text-sm shrink-0">/</span>
              <input
                v-model.number="form.totalPages"
                @input="save"
                type="number" min="0"
                class="input text-center"
                placeholder="Total"
              />
            </div>
            <div v-if="form.totalPages > 0" class="mt-2">
              <ProgressBar :value="readingProgress" />
            </div>
          </div>

          <div v-if="form.status === 'lido'">
            <label class="label">Avaliação</label>
            <div class="flex gap-1">
              <button
                v-for="i in 5" :key="i"
                @click="setRating(i)"
                class="text-2xl transition-transform hover:scale-110"
                :class="i <= form.rating ? 'text-amber-500' : 'text-text-3'"
              >★</button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="label">Início</label>
              <input v-model="form.startDate" @input="save" type="date" class="input text-xs" />
            </div>
            <div>
              <label class="label">Conclusão</label>
              <input v-model="form.finishDate" @input="save" type="date" class="input text-xs" />
            </div>
          </div>
        </div>

        <!-- Ficheiro PDF -->
        <div class="card space-y-3">
          <label class="label">Ficheiro PDF</label>
          <input
            ref="pdfInput"
            type="file"
            accept="application/pdf"
            class="hidden"
            @change="onPdfSelected"
          />
          <div v-if="!book.hasPdf">
            <button @click="pdfInput.click()" class="btn-secondary w-full justify-center" :disabled="uploadingPdf">
              {{ uploadingPdf ? 'A carregar...' : 'Carregar PDF' }}
            </button>
          </div>
          <div v-else class="space-y-2">
            <p class="text-text-2 text-xs truncate" :title="book.pdfOriginalName">{{ book.pdfOriginalName }}</p>
            <button @click="removePdf" class="btn-ghost text-red-500 hover:bg-red-500/10 text-xs w-full justify-center">Remover PDF</button>
          </div>
        </div>

        <!-- Meta -->
        <div class="card text-xs text-text-3 space-y-1.5">
          <div class="flex justify-between">
            <span>{{ book.hasPdf ? 'Marcações' : 'Anotações' }}</span>
            <span class="text-text-2 font-medium">{{ book.hasPdf ? (book.highlights || []).length : form.pageNotes.length }}</span>
          </div>
          <div class="flex justify-between">
            <span>Adicionado</span>
            <span>{{ formatDate(book.createdAt) }}</span>
          </div>
          <div class="flex justify-between">
            <span>Atualizado</span>
            <span>{{ formatDate(book.updatedAt) }}</span>
          </div>
        </div>
      </div>

      <!-- Main: leitor de PDF (se houver ficheiro) ou notas gerais -->
      <div v-if="book.hasPdf" class="card p-0 overflow-hidden flex flex-col">
        <!-- Toolbar do leitor -->
        <div class="flex items-center gap-2 px-3 py-2 border-b border-border shrink-0">
          <button @click="zoomOut" class="btn-ghost px-2 py-1">−</button>
          <span class="text-text-3 text-xs w-10 text-center shrink-0">{{ Math.round(scale * 100) }}%</span>
          <button @click="zoomIn" class="btn-ghost px-2 py-1">+</button>
          <div class="flex-1"></div>
          <button @click="prevPage" class="btn-ghost px-2 py-1" :disabled="currentPage <= 1">‹</button>
          <input
            type="number"
            v-model.number="pageInput"
            @change="goToPage(pageInput)"
            class="input w-14 text-center py-1 shrink-0"
          />
          <span class="text-text-3 text-xs shrink-0">/ {{ pdfDoc?.numPages || '…' }}</span>
          <button @click="nextPage" class="btn-ghost px-2 py-1" :disabled="!pdfDoc || currentPage >= pdfDoc.numPages">›</button>
        </div>

        <!-- Barra de seleção pendente -->
        <div v-if="pendingSelection" class="flex items-center gap-2 px-3 py-2 bg-base-2 border-b border-accent/30 shrink-0">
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

        <!-- Corpo do leitor -->
        <div class="flex justify-center p-6 bg-base-2 overflow-auto" style="max-height: 75vh;">
          <div v-if="pdfLoading" class="text-text-3 text-sm py-20">A carregar PDF...</div>
          <div v-else-if="pdfError" class="text-red-500 text-sm py-20">{{ pdfError }}</div>
          <PdfPage
            v-else-if="pdfDoc"
            :pdf-doc="pdfDoc"
            :page-number="currentPage"
            :scale="scale"
            :highlights="highlightsForCurrentPage"
            @highlight-request="onHighlightRequest"
            @highlight-click="onHighlightClick"
            @render-error="onRenderError"
          />
        </div>
      </div>

      <div v-else class="card space-y-3">
        <label class="label">Notas gerais</label>
        <p class="text-text-3 text-xs">Resumo geral, impressões, aprendizagens...</p>
        <textarea
          v-model="form.notes"
          @input="save"
          class="input resize-none font-mono text-sm leading-relaxed w-full"
          rows="20"
          placeholder="Escreve aqui as tuas notas gerais sobre o livro..."
        />
      </div>

      <!-- Painel lateral: marcações do PDF, ou anotações por página -->
      <div class="space-y-3">
        <template v-if="book.hasPdf">
          <h3 class="section-title text-sm">
            Marcações
            <span v-if="(book.highlights || []).length" class="text-xs px-1.5 py-0.5 rounded-full bg-accent/15 text-accent ml-1">{{ book.highlights.length }}</span>
          </h3>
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
        </template>

        <template v-else>
          <div class="flex items-center justify-between">
            <h3 class="section-title text-sm">
              Anotações
              <span v-if="form.pageNotes.length" class="text-xs px-1.5 py-0.5 rounded-full bg-accent/15 text-accent ml-1">{{ form.pageNotes.length }}</span>
            </h3>
            <button @click="openNewNote" class="btn-primary text-xs py-1.5 px-3">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              Nova
            </button>
          </div>

          <!-- New / Edit form -->
          <div v-if="editingNote !== null" class="card border-accent/40 space-y-3">
            <h3 class="text-text-1 text-sm font-medium">
              {{ editingNote.id ? 'Editar anotação' : 'Nova anotação' }}
            </h3>
            <div>
              <label class="label">Título</label>
              <input
                v-model="editingNote.title"
                class="input"
                placeholder="Ex: Definição de recursão (opcional)"
                autofocus
              />
            </div>
            <div>
              <label class="label">Página(s) *</label>
              <input
                v-model="editingNote.pages"
                class="input"
                placeholder="Ex: 42  ou  10-25"
              />
              <p class="text-text-3 text-xs mt-1">Página única ou intervalo (ex: 10-25)</p>
            </div>
            <div>
              <label class="label">Tipo</label>
              <select v-model="editingNote.type" class="input">
                <option v-for="t in noteTypes" :key="t.value" :value="t.value">{{ t.label }}</option>
              </select>
            </div>
            <div>
              <label class="label">Conteúdo *</label>
              <textarea
                v-model="editingNote.content"
                class="input resize-none leading-relaxed"
                rows="5"
                placeholder="Escreve a tua anotação, citação, resumo..."
              />
            </div>
            <div class="flex gap-2 justify-end">
              <button @click="editingNote = null" class="btn-secondary text-xs py-1.5">Cancelar</button>
              <button
                @click="saveNote"
                class="btn-primary text-xs py-1.5"
                :disabled="!editingNote.pages.trim() || !editingNote.content.trim()"
              >
                {{ editingNote.id ? 'Guardar' : 'Adicionar' }}
              </button>
            </div>
          </div>

          <!-- Empty state -->
          <div v-if="sortedNotes.length === 0 && editingNote === null" class="card text-center py-10">
            <div class="text-3xl mb-2">📝</div>
            <p class="text-text-2 text-sm">Começa a anotar o que leres</p>
            <p class="text-text-3 text-xs mt-1">Cita, resume ou anota dúvidas página a página</p>
          </div>

          <!-- Notes list -->
          <div v-else class="space-y-2">
            <div
              v-for="note in sortedNotes"
              :key="note.id"
              class="card group space-y-2"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                  <span class="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-base-5 text-text-2 leading-none shrink-0">
                    p. {{ note.pages }}
                  </span>
                  <span
                    class="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
                    :class="noteTypeConfig(note.type).class"
                  >{{ noteTypeConfig(note.type).label }}</span>
                </div>

                <div class="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
                  <button @click="startEdit(note)" class="btn-ghost text-xs py-1 px-1.5">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                  </button>
                  <button @click="deleteNote(note.id)" class="btn-ghost text-xs py-1 px-1.5 text-red-500 hover:bg-red-500/10">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                </div>
              </div>

              <p class="text-text-3 text-xs">{{ formatDate(note.createdAt) }}</p>
              <h4 v-if="note.title" class="text-text-1 text-sm font-semibold leading-snug">{{ note.title }}</h4>
              <p
                class="text-text-1 text-sm leading-relaxed whitespace-pre-wrap"
                :class="{ 'line-clamp-3': !expandedNotes.has(note.id) }"
              >{{ note.content }}</p>
              <button
                v-if="note.content.length > 150"
                @click="toggleExpand(note.id)"
                class="text-accent text-xs hover:text-accent-light transition-colors"
              >
                {{ expandedNotes.has(note.id) ? 'Mostrar menos' : 'Mostrar mais' }}
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Popover de marcação (highlight do PDF) -->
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
import { ref, shallowRef, reactive, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { apiFetchBlob } from '@/api/client'
import { getDocument } from '@/pdf/pdfjs'
import ProgressBar from '@/components/ProgressBar.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import PdfPage from '@/components/PdfPage.vue'

const route = useRoute()
const router = useRouter()
const store = useBooksStore()

const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'red', 'purple']

const editingNote = ref(null)
const expandedNotes = ref(new Set())
const pdfInput = ref(null)
const uploadingPdf = ref(false)
const showInfo = ref(false)

// Estado do leitor de PDF
// shallowRef (não `ref`): o PDFDocumentProxy do pdf.js usa campos
// privados (#algo) internamente — se o Vue o tornasse profundamente
// reativo (envolvendo-o num Proxy), o acesso a esses campos privados
// falha com "Cannot read from private field".
const pdfDoc = shallowRef(null)
const pdfLoading = ref(false)
const pdfError = ref('')
const currentPage = ref(1)
const pageInput = ref(1)
const scale = ref(1.2)
const pendingSelection = ref(null)
const activeHighlight = ref(null)

const noteTypes = [
  { value: 'nota',    label: 'Nota' },
  { value: 'citação', label: 'Citação' },
  { value: 'resumo',  label: 'Resumo' },
  { value: 'dúvida',  label: 'Dúvida' },
  { value: 'destaque',label: 'Destaque' },
]

function noteTypeConfig(type) {
  const map = {
    'nota':     { label: 'Nota',     class: 'bg-purple-100 text-purple-700' },
    'citação':  { label: 'Citação',  class: 'bg-yellow-100 text-yellow-700' },
    'resumo':   { label: 'Resumo',   class: 'bg-blue-100 text-blue-700' },
    'dúvida':   { label: 'Dúvida',   class: 'bg-red-100 text-red-700' },
    'destaque': { label: 'Destaque', class: 'bg-green-100 text-green-700' },
  }
  return map[type] || map['nota']
}

function swatchClass(color) {
  return {
    yellow: 'bg-yellow-400',
    green: 'bg-green-400',
    blue: 'bg-blue-400',
    red: 'bg-red-400',
    purple: 'bg-purple-400',
  }[color] || 'bg-yellow-400'
}

const book = computed(() => store.getById(route.params.id))

const sortedHighlights = computed(() =>
  [...(book.value?.highlights || [])].sort((a, b) => a.page - b.page)
)
const highlightsForCurrentPage = computed(() =>
  (book.value?.highlights || []).filter(h => h.page === currentPage.value)
)

const form = reactive({
  title: '', author: '', genre: '', status: 'quero_ler',
  currentPage: 0, totalPages: 0, rating: 0,
  startDate: '', finishDate: '', notes: '', emoji: '📖',
  pageNotes: []
})

let infoInitialized = false
watch(book, (b) => {
  if (b) {
    form.title = b.title || ''
    form.author = b.author || ''
    form.genre = b.genre || ''
    form.status = b.status || 'quero_ler'
    form.currentPage = b.currentPage || 0
    form.totalPages = b.totalPages || 0
    form.rating = b.rating || 0
    form.startDate = b.startDate || ''
    form.finishDate = b.finishDate || ''
    form.notes = b.notes || ''
    form.emoji = b.emoji || '📖'
    form.pageNotes = b.pageNotes ? JSON.parse(JSON.stringify(b.pageNotes)) : []

    // Começa com os detalhes ocultos se o livro já estiver preenchido (só na 1.ª carga)
    if (!infoInitialized) {
      showInfo.value = !(b.title && b.title.trim())
      infoInitialized = true
    }
  }
}, { immediate: true })

// Carrega o PDF automaticamente assim que o livro tiver um ficheiro
// (seja logo de início, seja porque acabou de ser carregado nesta página)
watch(() => book.value?.hasPdf, (hasPdf) => {
  if (hasPdf && !pdfDoc.value) loadPdf()
}, { immediate: true })

async function loadPdf() {
  pdfLoading.value = true
  pdfError.value = ''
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
    pdfError.value = 'Não foi possível carregar o PDF.'
  } finally {
    pdfLoading.value = false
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

function onRenderError(err) {
  pdfError.value = `Não foi possível desenhar esta página do PDF (${err?.message || 'erro desconhecido'}).`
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
}

// Sort notes by page number
const sortedNotes = computed(() => {
  return [...form.pageNotes].sort((a, b) => {
    const pageA = parseInt(a.pages.toString().split('-')[0]) || 0
    const pageB = parseInt(b.pages.toString().split('-')[0]) || 0
    return pageA - pageB
  })
})

const readingProgress = computed(() => {
  if (!form.totalPages) return 0
  return Math.round((form.currentPage / form.totalPages) * 100)
})

let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    store.update(route.params.id, {
      title: form.title,
      author: form.author,
      genre: form.genre,
      status: form.status,
      currentPage: form.currentPage,
      totalPages: form.totalPages,
      rating: form.rating,
      startDate: form.startDate,
      finishDate: form.finishDate,
      notes: form.notes,
      emoji: form.emoji,
      pageNotes: JSON.parse(JSON.stringify(form.pageNotes)),
    })
  }, 600)
}

function openNewNote() {
  editingNote.value = { id: null, title: '', pages: '', type: 'nota', content: '' }
}

function startEdit(note) {
  editingNote.value = { title: '', ...note }
}

function saveNote() {
  const n = editingNote.value
  if (!n.pages.trim() || !n.content.trim()) return

  if (n.id) {
    const idx = form.pageNotes.findIndex(x => x.id === n.id)
    if (idx !== -1) form.pageNotes[idx] = { ...n, title: n.title.trim(), pages: n.pages.trim(), content: n.content.trim() }
  } else {
    form.pageNotes.push({
      id: Date.now().toString(),
      title: n.title.trim(),
      pages: n.pages.trim(),
      type: n.type,
      content: n.content.trim(),
      createdAt: new Date().toISOString(),
    })
  }
  editingNote.value = null
  save()
}

function deleteNote(id) {
  form.pageNotes = form.pageNotes.filter(n => n.id !== id)
  save()
}

function toggleExpand(id) {
  if (expandedNotes.value.has(id)) {
    expandedNotes.value.delete(id)
  } else {
    expandedNotes.value.add(id)
  }
}

function setRating(r) {
  form.rating = form.rating === r ? 0 : r
  save()
}

async function onPdfSelected(e) {
  const file = e.target.files[0]
  if (!file) return
  uploadingPdf.value = true
  try {
    await store.uploadPdf(route.params.id, file)
  } catch (err) {
    alert(err.message || 'Erro ao carregar o PDF')
  } finally {
    uploadingPdf.value = false
    e.target.value = ''
  }
}

async function removePdf() {
  if (confirm('Remover o PDF deste livro?')) {
    await store.removePdf(route.params.id)
    pdfDoc.value = null
  }
}

async function confirmDelete() {
  if (confirm(`Eliminar "${form.title}"?`)) {
    await store.remove(route.params.id)
    router.push('/livros')
  }
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = typeof ts === 'string' ? new Date(ts) : ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
