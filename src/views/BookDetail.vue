<template>
  <div v-if="book">
    <div class="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">

      <!-- Main: leitor de PDF (se houver documento) ou notas gerais -->
      <div
        v-if="book.hasPdf"
        class="card p-0 overflow-hidden flex flex-col"
        :class="isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''"
      >
        <!-- Seleção pendente: marcar, comentar, ou perguntar à IA -->
        <div
          v-if="pendingSelection"
          @mousedown.stop
          class="p-3 bg-base-2 border-b border-accent/30 shrink-0 space-y-2"
        >
          <p class="text-text-2 text-xs italic line-clamp-2">"{{ pendingSelection.text }}"</p>

          <template v-if="!showAiActions">
            <textarea
              v-model="pendingComment"
              class="input resize-none text-xs"
              rows="2"
              placeholder="Comentário (opcional)..."
            />
            <div class="flex items-center gap-2">
              <span class="text-text-3 text-xs shrink-0">Marcar com:</span>
              <button
                v-for="c in HIGHLIGHT_COLORS" :key="c"
                @click="confirmHighlight(c)"
                class="w-5 h-5 rounded-full border border-border hover:scale-110 transition-transform"
                :class="swatchClass(c)"
                :title="c"
              />
              <div class="flex-1"></div>
              <button
                @click="showAiActions = true"
                class="btn-secondary text-xs py-1 px-2 shrink-0"
              >🤖 Perguntar à IA</button>
              <button
                @click="confirmHighlight(null)"
                class="btn-secondary text-xs py-1 px-2 shrink-0"
                :disabled="!pendingComment.trim()"
                title="Guardar só o comentário, sem escolher cor"
              >Comentar</button>
            </div>
          </template>

          <!-- Perguntas rápidas ao tutor de IA sobre o trecho selecionado -->
          <div v-else class="space-y-1.5">
            <button @click="showAiActions = false" class="text-text-3 hover:text-text-2 text-xs">← Voltar</button>
            <button
              v-for="action in AI_QUICK_ACTIONS" :key="action.key"
              @click="askAiAboutSelection(action)"
              class="btn-ghost w-full justify-start text-xs py-1.5 bg-base-3"
            >{{ action.emoji }} {{ action.label }}</button>
          </div>
        </div>

        <!-- Corpo do leitor: scroll contínuo por todas as páginas -->
        <div
          ref="scrollArea"
          class="relative overflow-auto bg-base-2"
          :style="{ height: isFullscreen ? '100vh' : 'calc(100vh - 90px)' }"
        >
          <div v-if="pdfLoading" class="text-text-3 text-sm py-20 text-center">A carregar documento...</div>
          <div v-else-if="pdfError" class="text-red-500 text-sm py-20 text-center">{{ pdfError }}</div>
          <div v-else-if="pdfDoc" class="flex flex-col items-center gap-4 p-6">
            <p v-if="noSelectableText" class="w-full max-w-2xl text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              Este documento parece ser digitalizado (imagem), sem texto selecionável — não é possível marcar ou comentar trechos de texto nele.
            </p>
            <PdfPage
              v-for="n in pdfDoc.numPages"
              :key="n"
              :ref="el => setPageEl(n, el)"
              :pdf-doc="pdfDoc"
              :page-number="n"
              :scale="scale"
              :highlights="highlightsForPage(n)"
              @highlight-request="onHighlightRequest"
              @render-error="onRenderError"
              @in-view="onPageInView"
              @text-check="onTextCheck"
            />
          </div>

          <div class="sticky bottom-0 left-0 right-0 flex items-center gap-2 px-3 py-2 border-t border-border bg-base-1/95 backdrop-blur">
            <button @click="zoomOut" class="btn-ghost px-2 py-1">−</button>
            <span class="text-text-3 text-xs w-10 text-center shrink-0">{{ Math.round(scale * 100) }}%</span>
            <button @click="zoomIn" class="btn-ghost px-2 py-1">+</button>
            <div class="flex-1"></div>
            <span class="text-text-3 text-xs shrink-0">Página</span>
            <input
              type="number"
              v-model.number="pageInput"
              @change="goToPage(pageInput)"
              class="input w-14 text-center py-1 shrink-0"
            />
            <span class="text-text-3 text-xs shrink-0">/ {{ pdfDoc?.numPages || '…' }}</span>
            <button
              @click="isFullscreen = !isFullscreen"
              class="btn-ghost px-2 py-1 shrink-0"
              :title="isFullscreen ? 'Sair de ecrã inteiro' : 'Ecrã inteiro'"
            >
              <svg v-if="!isFullscreen" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-5v4m0-4h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 9V5m0 4H5m4 0L4 4m11 5V5m0 4h4m-4 0l5-5M9 15v4m0-4H5m4 0l-5 5m11-5v4m0-4h4m-4 0l5 5"/></svg>
            </button>
          </div>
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
          <div class="flex items-center justify-between">
            <div class="flex gap-1 bg-base-2 p-1 rounded-lg w-fit">
              <button
                @click="highlightTab = 'marcacoes'"
                class="px-2.5 py-1 rounded-md text-xs font-medium transition-colors"
                :class="highlightTab === 'marcacoes' ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
              >Marcações</button>
              <button
                @click="highlightTab = 'comentarios'"
                class="px-2.5 py-1 rounded-md text-xs font-medium transition-colors"
                :class="highlightTab === 'comentarios' ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
              >Comentários</button>
              <button
                @click="highlightTab = 'tutor'"
                class="px-2.5 py-1 rounded-md text-xs font-medium transition-colors"
                :class="highlightTab === 'tutor' ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
              >Tutor IA</button>
            </div>
          </div>

          <!-- Aba: todas as marcações (editar/apagar acontece só aqui) -->
          <template v-if="highlightTab === 'marcacoes'">
            <p v-if="sortedHighlights.length === 0" class="text-text-3 text-xs text-center py-8">
              Seleciona texto no documento para marcar
            </p>
            <div
              v-for="h in sortedHighlights" :key="h.id"
              class="card w-full text-left p-3 space-y-2"
            >
              <div class="flex items-center gap-2 cursor-pointer" @click="toggleHighlightExpand(h)">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" :class="swatchClass(h.color)" />
                <span class="text-text-3 text-xs flex-1">p. {{ h.page }}</span>
              </div>
              <p
                class="text-text-2 text-xs whitespace-pre-wrap cursor-pointer"
                @click="toggleHighlightExpand(h)"
                :class="{ 'line-clamp-2': !expandedHighlights.has(h.id) }"
              >{{ h.text }}</p>

              <template v-if="expandedHighlights.has(h.id)">
                <textarea
                  v-model="commentDrafts[h.id]"
                  class="input resize-none text-xs"
                  rows="2"
                  placeholder="Comentário..."
                />
                <div class="flex gap-2 justify-end">
                  <button @click="deleteHighlightById(h)" class="btn-ghost text-red-500 hover:bg-red-500/10 text-xs py-1">Apagar marcação</button>
                  <button @click="saveHighlightComment(h)" class="btn-primary text-xs py-1">Guardar comentário</button>
                </div>
              </template>
              <p v-else-if="h.comment" class="text-text-1 text-xs italic line-clamp-1 cursor-pointer" @click="toggleHighlightExpand(h)">"{{ h.comment }}"</p>
            </div>
          </template>

          <!-- Aba: só as marcações com comentário — clicar expande; o ícone leva à página -->
          <template v-else-if="highlightTab === 'comentarios'">
            <p v-if="commentedHighlights.length === 0" class="text-text-3 text-xs text-center py-8">
              Ainda não há comentários
            </p>
            <div
              v-for="h in commentedHighlights" :key="h.id"
              @click="toggleHighlightExpand(h)"
              class="card-hover w-full text-left p-3 space-y-1 cursor-pointer group"
            >
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" :class="swatchClass(h.color)" />
                <span class="text-text-3 text-xs flex-1">p. {{ h.page }}</span>
                <button
                  @click.stop="goToPage(h.page)"
                  class="opacity-0 group-hover:opacity-100 transition-opacity text-text-3 hover:text-accent shrink-0"
                  title="Ir à página"
                >
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </button>
              </div>
              <p class="text-text-1 text-xs italic whitespace-pre-wrap" :class="{ 'line-clamp-2': !expandedHighlights.has(h.id) }">"{{ h.comment }}"</p>
              <p class="text-text-3 text-xs whitespace-pre-wrap" :class="{ 'line-clamp-2': !expandedHighlights.has(h.id) }">{{ h.text }}</p>
            </div>
          </template>

          <!-- Aba: tutor de IA — conversa sobre a página atual do livro -->
          <template v-else>
            <div class="flex flex-col gap-2">
              <p v-if="tutorStore.messages.length === 0" class="text-text-3 text-xs text-center py-8">
                Pergunta o que quiseres sobre a página que estás a ler
              </p>
              <div
                v-for="m in tutorStore.messages" :key="m.id"
                class="max-w-[90%] rounded-xl px-3 py-2 text-xs"
                :class="m.role === 'user' ? 'self-end bg-accent/15 text-text-1 whitespace-pre-wrap' : 'self-start card'"
              >
                <div v-if="m.role === 'assistant'" class="tutor-markdown" v-html="renderMarkdown(m.content)" />
                <template v-else>{{ m.content }}</template>
              </div>
              <div v-if="tutorStore.loading" class="self-start card px-3 py-2 text-xs text-text-3 italic">A pensar...</div>
              <p v-if="tutorStore.error" class="text-red-500 text-xs">{{ tutorStore.error }}</p>
            </div>
            <div class="flex gap-2 items-end">
              <textarea
                v-model="tutorInput"
                @keydown.enter.exact.prevent="sendTutorMessage"
                class="input resize-none text-xs"
                rows="2"
                placeholder="Pergunta ao tutor de IA sobre esta página..."
              />
              <button
                @click="sendTutorMessage"
                class="btn-primary text-xs py-1.5 px-3 shrink-0"
                :disabled="!tutorInput.trim() || tutorStore.loading"
              >Perguntar</button>
            </div>
          </template>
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
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Livro não encontrado
  </div>
</template>

<script setup>
import { ref, shallowRef, reactive, watch, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useTutorStore } from '@/stores/tutor'
import { usePageHeaderStore } from '@/stores/pageHeader'
import { apiFetchBlob } from '@/api/client'
import { getDocument } from '@/pdf/pdfjs'
import PdfPage from '@/components/PdfPage.vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

// Respostas do tutor de IA vêm em Markdown (títulos, **negrito**, listas...) —
// sem isto, os símbolos apareciam literalmente no texto em vez de formatados.
marked.setOptions({ breaks: true })
function renderMarkdown(content) {
  return DOMPurify.sanitize(marked.parse(content || ''))
}

const route = useRoute()
const store = useBooksStore()
const tutorStore = useTutorStore()
const pageHeader = usePageHeaderStore()

const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'red', 'purple']

const editingNote = ref(null)
const expandedNotes = ref(new Set())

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
const pendingComment = ref('')
const scrollArea = ref(null)
const isFullscreen = ref(false)
const expandedHighlights = ref(new Set())
const commentDrafts = reactive({})
const highlightTab = ref('marcacoes')
const noSelectableText = ref(false)
const tutorInput = ref('')
const showAiActions = ref(false)

const AI_QUICK_ACTIONS = [
  { key: 'explicar', emoji: '💡', label: 'Explique', prompt: text => `Explica isto, por favor: "${text}"` },
  { key: 'exemplo', emoji: '🔍', label: 'Dê um exemplo', prompt: text => `Dá-me um exemplo prático relacionado com isto: "${text}"` },
  { key: 'simples', emoji: '🧒', label: 'Explique de forma simples', prompt: text => `Explica isto de forma simples, como se estivesses a explicar a um principiante: "${text}"` },
  { key: 'pergunta', emoji: '❓', label: 'Faça-me uma pergunta', prompt: text => `Faz-me uma pergunta sobre isto, para eu testar se percebi bem: "${text}"` },
]

// Clicar em qualquer sítio fora da barra de cores cancela a marcação
// pendente (a barra em si tem @mousedown.stop, por isso nunca chega aqui).
function onDocumentMouseDown() {
  if (pendingSelection.value) {
    pendingSelection.value = null
    pendingComment.value = ''
    showAiActions.value = false
    window.getSelection()?.removeAllRanges()
  }
}
onMounted(() => document.addEventListener('mousedown', onDocumentMouseDown))
onUnmounted(() => document.removeEventListener('mousedown', onDocumentMouseDown))

function onKeydown(e) {
  if (e.key === 'Escape' && isFullscreen.value) isFullscreen.value = false
}
onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))

function toggleHighlightExpand(h) {
  if (expandedHighlights.value.has(h.id)) {
    expandedHighlights.value.delete(h.id)
  } else {
    expandedHighlights.value.add(h.id)
    if (commentDrafts[h.id] === undefined) commentDrafts[h.id] = h.comment || ''
  }
}

async function saveHighlightComment(h) {
  const highlights = (book.value.highlights || []).map(x =>
    x.id === h.id ? { ...x, comment: (commentDrafts[h.id] || '').trim() } : x
  )
  await store.update(route.params.id, { highlights })
}

async function deleteHighlightById(h) {
  const highlights = (book.value.highlights || []).filter(x => x.id !== h.id)
  await store.update(route.params.id, { highlights })
  expandedHighlights.value.delete(h.id)
  delete commentDrafts[h.id]
}

const pageEls = new Map()
function setPageEl(n, componentInstance) {
  if (componentInstance) pageEls.set(n, componentInstance.$el)
  else pageEls.delete(n)
}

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

watch(() => book.value?.title, (title) => {
  pageHeader.setHeader({ title: title || 'Sem título', showBack: true })
}, { immediate: true })
onUnmounted(() => {
  pageHeader.clearHeader()
  tutorStore.clear()
})

const sortedHighlights = computed(() =>
  [...(book.value?.highlights || [])].sort((a, b) => a.page - b.page)
)
const commentedHighlights = computed(() =>
  sortedHighlights.value.filter(h => h.comment)
)
function highlightsForPage(n) {
  return (book.value?.highlights || []).filter(h => h.page === n)
}

const form = reactive({
  notes: '',
  pageNotes: []
})

watch(book, (b) => {
  if (b) {
    form.notes = b.notes || ''
    form.pageNotes = b.pageNotes ? JSON.parse(JSON.stringify(b.pageNotes)) : []
  }
}, { immediate: true })

// Carrega o documento automaticamente assim que o livro o tiver
watch(() => book.value?.hasPdf, (hasPdf) => {
  if (hasPdf && !pdfDoc.value) loadPdf()
  if (hasPdf) tutorStore.loadMessages(route.params.id).catch(() => {})
}, { immediate: true })

async function loadPdf() {
  pdfLoading.value = true
  pdfError.value = ''
  noSelectableText.value = false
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
    pdfError.value = 'Não foi possível carregar o documento.'
  } finally {
    pdfLoading.value = false
  }
}

function goToPage(n) {
  const max = pdfDoc.value?.numPages || 1
  const target = Math.min(Math.max(parseInt(n) || 1, 1), max)
  const el = pageEls.get(target)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function zoomIn() {
  scale.value = Math.min(scale.value + 0.2, 3)
}
function zoomOut() {
  scale.value = Math.max(scale.value - 0.2, 0.5)
}

// Atualizado pelo scroll contínuo: cada página avisa quando entra na vista
let progressTimeout = null
function onPageInView(n) {
  currentPage.value = n
  pageInput.value = n
  pendingSelection.value = null
  pendingComment.value = ''

  if (book.value?.status === 'lendo') {
    clearTimeout(progressTimeout)
    progressTimeout = setTimeout(() => {
      store.update(route.params.id, { currentPage: n })
    }, 1000)
  }
}

function onHighlightRequest({ text, rects, page }) {
  pendingSelection.value = { text, rects, page }
}

function onRenderError(err) {
  pdfError.value = `Não foi possível desenhar uma página do documento (${err?.message || 'erro desconhecido'}).`
}

// Verifica-se só a página 1: chega para distinguir um PDF de texto normal
// de um digitalizado/imagem, sem arriscar falsos positivos em páginas
// legitimamente em branco no meio do documento.
function onTextCheck({ page, hasText }) {
  if (page === 1 && !hasText) noSelectableText.value = true
}

// O tutor de IA vê, por agora, só o texto simples da página que está a
// ser lida — extraído aqui via getTextContent() (distinto do
// streamTextContent() que o PdfPage.vue já usa para a camada de texto
// invisível/seleção; este devolve só a string, sem montar DOM nenhum).
async function extractPageText(pageNumber) {
  if (!pdfDoc.value) return ''
  try {
    const page = await pdfDoc.value.getPage(pageNumber)
    const textContent = await page.getTextContent()
    return textContent.items.map(i => i.str).join(' ')
  } catch {
    // segue sem contexto de página se a extração falhar
    return ''
  }
}

async function sendTutorMessage() {
  const content = tutorInput.value.trim()
  if (!content || !pdfDoc.value) return
  tutorInput.value = ''

  const pageText = await extractPageText(currentPage.value)
  try {
    await tutorStore.sendMessage(route.params.id, { content, page: currentPage.value, pageText })
  } catch {
    // o erro já fica visível via tutorStore.error
  }
}

// Pergunta rápida ao tutor de IA sobre o trecho selecionado (ver a barra
// de seleção pendente) — muda logo para a aba do tutor para a pessoa ver
// a conversa a acontecer.
async function askAiAboutSelection(action) {
  if (!pendingSelection.value) return
  const { text, page } = pendingSelection.value

  pendingSelection.value = null
  pendingComment.value = ''
  showAiActions.value = false
  window.getSelection()?.removeAllRanges()
  highlightTab.value = 'tutor'

  const pageText = await extractPageText(page)
  try {
    await tutorStore.sendMessage(route.params.id, { content: action.prompt(text), page, pageText })
  } catch {
    // o erro já fica visível via tutorStore.error
  }
}

async function confirmHighlight(color) {
  if (!pendingSelection.value) return
  const highlight = {
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    page: pendingSelection.value.page,
    // "Comentar" (sem escolher cor) usa um tom neutro por omissão — o
    // ponto é não obrigar a decidir uma cor só para poder comentar.
    color: color || 'yellow',
    text: pendingSelection.value.text,
    comment: pendingComment.value.trim(),
    rects: pendingSelection.value.rects,
    createdAt: new Date().toISOString(),
  }
  const highlights = [...(book.value.highlights || []), highlight]
  pendingSelection.value = null
  pendingComment.value = ''
  window.getSelection()?.removeAllRanges()
  await store.update(route.params.id, { highlights })
}

// Sort notes by page number
const sortedNotes = computed(() => {
  return [...form.pageNotes].sort((a, b) => {
    const pageA = parseInt(a.pages.toString().split('-')[0]) || 0
    const pageB = parseInt(b.pages.toString().split('-')[0]) || 0
    return pageA - pageB
  })
})

let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    store.update(route.params.id, {
      notes: form.notes,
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

function formatDate(ts) {
  if (!ts) return '—'
  const d = typeof ts === 'string' ? new Date(ts) : ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
