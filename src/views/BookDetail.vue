<template>
  <div v-if="book" class="h-full">
    <!-- Ações da sessão, teleportadas para
    o cabeçalho global — ver #app-header-actions em AppHeader.vue -->
    <Teleport to="#app-header-actions">
      <template v-if="book.hasPdf">
        <button
          v-for="tab in RIGHT_TABS" :key="tab.key"
          :ref="el => setPillEl(tab.key, el)"
          @click="togglePill(tab.key)"
          type="button"
          class="tutor-pill"
          :class="rightTab === tab.key ? 'bg-delvis-teal text-white' : 'bg-delvis-surface text-delvis-mute hover:text-delvis-teal'"
          :style="rightTab === tab.key ? 'box-shadow: inset 0 0 0 2px rgba(255,255,255,.55)' : ''"
        >{{ tab.label }}</button>
      </template>
    </Teleport>

    <!-- Leitor de PDF + painel direito, full-bleed (anula o padding do <main>) -->
    <div v-if="book.hasPdf" class="h-full min-h-0 flex flex-col md:flex-row overflow-hidden">
      <div
        class="flex-1 min-w-0 min-h-0 flex flex-col bg-base-1 border border-border rounded-t-[18px] overflow-hidden"
        :class="isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''"
      >
        <!-- Ações aparecem junto ao trecho, sem deslocar o PDF. -->
        <div
          v-if="pendingSelection"
          @mousedown.stop
          @mouseup.stop
          class="selection-toolbar fixed z-[60] w-[min(320px,calc(100vw-24px))] p-2.5 rounded-xl bg-base-1 border border-border shadow-xl space-y-2"
          :style="selectionPosition"
        >
          <p class="text-text-2 text-xs italic line-clamp-1 px-1">“{{ pendingSelection.text }}”</p>

          <div class="flex flex-wrap gap-1">
            <button @click="askAiAboutSelection(AI_QUICK_ACTIONS[0])" class="btn-secondary text-xs py-1 px-2">✨ Explicar</button>
            <button @click="askAiAboutSelection(AI_QUICK_ACTIONS[1])" class="btn-ghost text-xs py-1 px-2">Dar exemplo</button>
            <button @click="showSelectionNote = !showSelectionNote" class="btn-ghost text-xs py-1 px-2">{{ showSelectionNote ? 'Fechar nota' : 'Anotar' }}</button>
            <button @click="confirmHighlight('yellow')" class="btn-ghost text-xs py-1 px-2">Destacar</button>
          </div>
          <template v-if="showSelectionNote">
            <textarea
              v-model="pendingComment"
              class="input resize-none text-xs"
              rows="2"
              placeholder="A tua nota sobre este trecho..."
            />
            <div class="flex items-center gap-2">
              <span class="text-text-3 text-xs shrink-0">Cor:</span>
              <button
                v-for="c in HIGHLIGHT_COLORS" :key="c"
                @click="confirmHighlight(c)"
                class="w-5 h-5 rounded-full border border-border hover:scale-110 transition-transform"
                :class="swatchClass(c)"
                :title="c"
              />
              <div class="flex-1"></div>
              <button
                @click="confirmHighlight(null)"
                class="btn-secondary text-xs py-1 px-2 shrink-0"
                :disabled="!pendingComment.trim()"
                title="Guardar só o comentário, sem escolher cor"
              >Comentar</button>
            </div>
          </template>
        </div>

        <!-- Corpo do leitor: scroll contínuo por todas as páginas -->
        <div ref="scrollArea" class="relative flex-1 min-h-0 overflow-auto bg-base-2">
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
              :default-size="defaultPageSize"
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

      <!-- Painel direito: folha de explicação do tutor, ou marcações/comentários -->
      <div
        v-if="rightTab === 'tutor'"
        class="fixed left-0 right-0 top-0 bottom-0 z-50 sm:top-auto sm:h-[72vh] sm:z-40 md:static md:inset-auto md:h-full md:w-[35%] md:max-w-[440px] md:z-auto md:shrink-0"
      >
        <TutorPanel
          ref="tutorPanelRef"
          :messages="tutorStore.messages"
          :loading="tutorStore.loading"
          :error="tutorStore.error"
          :current-page="currentPage"
          :offline="!pdfDoc"
          :overrides="chipOverrides"
          :learning-goal="book.learningGoal"
          :regime="book.regime"
          :exam-date="book.examDate"
          :session-closing="sessionClosing"
          @ask="sendTutorMessage"
          @close="closeTutor"
          @ir-pagina="goToPage"
          @regenerate="regenerateExplanation"
          @guardar="guardarNaMargem"
          @onboarding-update="updateOnboarding"
          @fechar-sessao="fecharSessao"
          @concluir-sessao="concluirSessao"
          @responder-quiz="responderQuiz"
        />
      </div>

      <div
        v-else-if="rightTab"
        class="md:w-[300px] md:shrink-0 overflow-y-auto max-h-[50vh] md:max-h-none bg-base-1 border-t md:border-t-0 md:border-l border-border p-3 space-y-3"
      >
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-text-1 font-semibold text-sm">Notas do livro</h2>
          <button @click="rightTab = null" class="btn-ghost text-xs" aria-label="Fechar notas">Fechar</button>
        </div>
        <div class="flex gap-1 border-b border-border pb-2" aria-label="Filtrar notas">
          <button v-for="filter in NOTES_FILTERS" :key="filter.key" @click="notesFilter = filter.key" class="btn-ghost text-xs py-1 px-2" :class="notesFilter === filter.key ? 'bg-base-3 text-text-1' : 'text-text-3'">{{ filter.label }}</button>
        </div>
        <template v-if="notesFilter !== 'comentarios'">
          <p v-if="sortedHighlights.length === 0" class="text-text-3 text-xs text-center py-8">
            Seleciona texto no documento para marcar
          </p>
          <div
            v-for="h in visibleHighlights" :key="h.id"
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

          <!-- Explicações do tutor guardadas na margem ("Guardar na margem") -->
          <div v-if="notesFilter !== 'destaques'"
            v-for="note in savedExplanations" :key="note.id"
            class="card w-full text-left p-3 space-y-2"
          >
            <div class="flex items-center gap-2">
              <span class="text-xs px-1.5 py-0.5 rounded-full font-medium shrink-0 bg-cyan-100 text-cyan-700">Explicação</span>
              <span class="text-text-3 text-xs flex-1">p. {{ note.pages }}</span>
              <button
                @click="goToPage(note.pages)"
                class="text-text-3 hover:text-accent shrink-0"
                title="Ir à página"
              >
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </button>
              <button @click="deleteNote(note.id)" class="text-text-3 hover:text-red-500 shrink-0" title="Apagar">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <p v-if="note.excerpt" class="text-text-2 text-xs italic line-clamp-2">"{{ note.excerpt }}"</p>
            <div class="space-y-1.5">
              <TutorBlock v-for="(block, i) in note.blocks" :key="i" :block="block" />
            </div>
          </div>

          <!-- "O que levas daqui?" de sessões fechadas (doc 02 §5.2) -->
          <div v-if="notesFilter !== 'destaques'"
            v-for="note in sessionSummaries" :key="note.id"
            class="card w-full text-left p-3 space-y-2"
          >
            <div class="flex items-center gap-2">
              <span class="text-xs px-1.5 py-0.5 rounded-full font-medium shrink-0 bg-blue-100 text-blue-700">Fecho de sessão</span>
              <span class="text-text-3 text-xs flex-1">p. {{ note.pages }} · {{ formatDate(note.createdAt) }}</span>
              <button @click="deleteNote(note.id)" class="text-text-3 hover:text-red-500 shrink-0" title="Apagar">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <p class="text-text-1 text-xs whitespace-pre-wrap">{{ note.content }}</p>
          </div>
        </template>

        <!-- Filtro de comentários dentro das notas -->
        <template v-else>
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
      </div>
    </div>

    <!-- Livro sem PDF: notas gerais + anotações por página -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
      <div class="card space-y-3">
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

      <div class="space-y-3">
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
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Livro não encontrado
  </div>
</template>

<script setup>
import { ref, shallowRef, reactive, watch, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useTutorStore } from '@/stores/tutor'
import { useSessionsStore } from '@/stores/sessions'
import { usePageHeaderStore } from '@/stores/pageHeader'
import { apiFetchBlob } from '@/api/client'
import { getDocument } from '@/pdf/pdfjs'
import PdfPage from '@/components/PdfPage.vue'
import TutorPanel from '@/components/tutor/TutorPanel.vue'
import TutorBlock from '@/components/tutor/TutorBlock.vue'

const route = useRoute()
const store = useBooksStore()
const tutorStore = useTutorStore()
const sessionsStore = useSessionsStore()
const pageHeader = usePageHeaderStore()
// Capturado uma vez (não `route.params.id` directamente) para uso em
// onUnmounted: o Vue Router já actualizou `route` para a rota nova antes
// de desmontar este componente, por isso `route.params.id` aí já não é
// fiável — usar sempre isto, nunca a leitura reactiva, na saída.
const bookId = route.params.id

const HIGHLIGHT_COLORS = ['yellow', 'green', 'blue', 'red', 'purple']
const RIGHT_TABS = [
  { key: 'tutor', label: 'Tutor' },
  { key: 'notas', label: 'Notas' },
]
const NOTES_FILTERS = [
  { key: 'tudo', label: 'Tudo' },
  { key: 'destaques', label: 'Destaques' },
  { key: 'comentarios', label: 'Comentários' },
]
const notesFilter = ref('tudo')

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
// Tamanho da página 1 à escala actual, passado a cada <PdfPage> como
// ponto de partida (ver PdfPage.vue `defaultSize`) — evita que um livro
// com muitas páginas monte todas a 300x400 e vá corrigindo uma a uma via
// pedidos assíncronos separados ao worker do pdf.js, o que empurrava o
// conteúdo por baixo do rato durante segundos logo após abrir ou saltar
// de página.
const defaultPageSize = shallowRef(null)
const pendingSelection = ref(null)
const pendingComment = ref('')
const scrollArea = ref(null)
const isFullscreen = ref(false)
const expandedHighlights = ref(new Set())
const commentDrafts = reactive({})
const rightTab = ref(null)
const noSelectableText = ref(false)
const showSelectionNote = ref(false)
const selectionPosition = ref({ top: '80px', left: '12px' })
const tutorPanelRef = ref(null)
// Tutor de IA v1.5 — verdadeiro entre clicar "Fechar sessão" e submeter o
// "o que levas daqui" (ver TutorPanel.vue, fecharSessao/concluirSessao).
const sessionClosing = ref(false)

// As 3 acções canónicas sobre um trecho seleccionado (ver
// .claude/ARCHITECTURE.md — Tutor IA): a pergunta é gerada a partir da
// intenção, o utilizador não escreve nada.
const AI_QUICK_ACTIONS = [
  { key: 'explicar', label: 'Explicar', prompt: text => `Explica isto, por favor: "${text}"` },
  { key: 'analogia', label: 'Analogia', prompt: text => `Dá-me uma analogia do quotidiano para isto: "${text}"` },
  { key: 'exercicio', label: 'Exercício', prompt: text => `Dá-me um exercício de prática sobre isto: "${text}"` },
]

const pillEls = new Map()
function setPillEl(key, el) {
  if (el) pillEls.set(key, el)
  else pillEls.delete(key)
}

function togglePill(tab) {
  rightTab.value = rightTab.value === tab ? null : tab
  if (rightTab.value === 'tutor') nextTick(() => tutorPanelRef.value?.focusInput())
}

// Esc/× no painel do tutor fecham-no e devolvem o foco ao pill que o abriu
// (ver .claude — spec de acessibilidade §6 da folha de explicação).
function closeTutor() {
  rightTab.value = null
  nextTick(() => pillEls.get('tutor')?.focus())
}

// Um clique simples fora da barra (sem seleccionar texto novo) cancela a
// marcação pendente. Isto corre no mouseup, não no mousedown: limpar já
// no mousedown fechava a barra (encolhendo o layout, já que ocupa espaço
// em fluxo normal por cima do leitor) a meio de um gesto de arrastar para
// seleccionar texto noutro sítio — o mouseup desse arrasto acabava a
// apanhar coordenadas já desactualizadas pelo encolher a meio do gesto,
// resultando numa seleção vazia. A barra em si tem @mouseup.stop, por
// isso cliques dentro dela (cores, botões) nunca chegam aqui.
function onDocumentMouseUp(event) {
  if (!pendingSelection.value) return
  if (event.target?.closest?.('.selection-toolbar')) return
  const sel = window.getSelection()
  if (sel && !sel.isCollapsed && sel.toString().trim()) return
  pendingSelection.value = null
  pendingComment.value = ''
  showSelectionNote.value = false
}
onMounted(() => document.addEventListener('mouseup', onDocumentMouseUp))
onUnmounted(() => document.removeEventListener('mouseup', onDocumentMouseUp))

function onKeydown(e) {
  if (e.key === 'Escape' && isFullscreen.value) {
    isFullscreen.value = false
    return
  }
  if (e.key === 'Escape' && rightTab.value === 'tutor') {
    closeTutor()
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && book.value?.hasPdf) {
    e.preventDefault()
    togglePill('tutor')
  }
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
    'explicacao': { label: 'Explicação', class: 'bg-cyan-100 text-cyan-700' },
  }
  return map[type] || map['nota']
}

// Explicações do tutor "guardadas na margem" (ver TutorPanel.vue) vivem em
// form.pageNotes como qualquer outra anotação, mas com os blocos
// estruturados preservados (não só texto achatado) — aparecem na aba
// Marcações, não na lista genérica de Anotações (essa é só para livros
// sem PDF).
const savedExplanations = computed(() =>
  [...form.pageNotes.filter(n => n.type === 'explicacao')].sort((a, b) => (parseInt(a.pages) || 0) - (parseInt(b.pages) || 0))
)

// "O que levas daqui?" do fecho de sessão (concluirSessao) — só existe em
// livros com PDF (as sessões são do tutor), por isso não colide com o tipo
// 'resumo' que a lista de Anotações genérica usa para livros sem PDF.
const sessionSummaries = computed(() =>
  [...form.pageNotes.filter(n => n.type === 'resumo' && book.value?.hasPdf)].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )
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

const book = computed(() => store.getById(route.params.id))

watch(() => book.value?.title, (title) => {
  pageHeader.setHeader({ title: title || 'Sem título', showBack: true })
}, { immediate: true })
onUnmounted(() => {
  pageHeader.clearHeader()
  tutorStore.clear()
  sessionsStore.clear()
  // A posição só era gravada 1s depois de parar de fazer scroll — se a
  // pessoa sair do livro dentro desse intervalo, a última página vista
  // nunca chegava a ser persistida. Ao sair, força já a gravação da
  // página corrente (currentPage já está sempre actualizado de forma
  // síncrona em onPageInView, mesmo que o guardar em si esteja pendente).
  if (progressTimeout) {
    clearTimeout(progressTimeout)
    // Não usar o `book` computed aqui — depende de route.params.id, que
    // já aponta para a rota nova a esta altura (mesmo bug do bookId).
    if (store.getById(bookId)?.status === 'lendo') {
      store.update(bookId, { currentPage: currentPage.value })
    }
  }
})

const sortedHighlights = computed(() =>
  [...(book.value?.highlights || [])].sort((a, b) => a.page - b.page)
)
const visibleHighlights = computed(() => notesFilter.value === 'destaques'
  ? sortedHighlights.value.filter(h => !h.comment)
  : sortedHighlights.value)
const commentedHighlights = computed(() =>
  sortedHighlights.value.filter(h => h.comment)
)
function highlightsForPage(n) {
  return (book.value?.highlights || []).filter(h => h.page === n)
}

const form = reactive({
  notes: '',
  pageNotes: [],
  // Onboarding do livro — tutor de IA v1.5 (.claude/tutor/02 §1, 12)
  learningGoal: '',
  regime: 'auto',
  examDate: '',
})

watch(book, (b) => {
  if (b) {
    form.notes = b.notes || ''
    form.pageNotes = b.pageNotes ? JSON.parse(JSON.stringify(b.pageNotes)) : []
    form.learningGoal = b.learningGoal || ''
    form.regime = b.regime || 'auto'
    form.examDate = b.examDate || ''
  }
}, { immediate: true })

// Carrega o documento automaticamente assim que o livro o tiver
watch(() => book.value?.hasPdf, (hasPdf) => {
  if (hasPdf && !pdfDoc.value) loadPdf()
  if (hasPdf) {
    tutorStore.loadMessages(route.params.id).catch(() => {})
    // Retoma a sessão activa (se houver) para que "Fechar sessão" continue
    // a funcionar depois de reabrir o livro — ver stores/sessions.js.
    sessionsStore.resume(route.params.id).catch(() => {})
  }
}, { immediate: true })

async function loadPdf() {
  pdfLoading.value = true
  pdfError.value = ''
  noSelectableText.value = false
  try {
    const buffer = await apiFetchBlob(`/api/books/${route.params.id}/pdf`)
    const doc = await getDocument({ data: buffer }).promise

    const firstPage = await doc.getPage(1)
    const viewport = firstPage.getViewport({ scale: scale.value })
    defaultPageSize.value = { width: viewport.width, height: viewport.height }

    // Só agora exposto ao template (o <PdfPage v-for> reage a isto) — para
    // que `defaultPageSize` já esteja pronto quando as N páginas montarem
    // todas de uma vez, em vez de só chegar depois via uma actualização
    // reactiva da prop (que não retroactiva os refs de tamanho já
    // inicializados em cada uma).
    pdfDoc.value = doc
    // O <PdfPage v-for> só existe no template quando pdfLoading é false
    // (antes disso mostra "A carregar documento...") — tem de ficar false
    // AQUI, antes do salto de retomar a leitura mais abaixo, e não só no
    // `finally` no fim da função: um goToPage() chamado com as páginas
    // ainda por montar não encontra o elemento e não faz nada.
    pdfLoading.value = false

    if (book.value && !book.value.totalPages) {
      store.update(route.params.id, { totalPages: pdfDoc.value.numPages })
    }
    if (book.value?.currentPage) {
      currentPage.value = Math.min(Math.max(book.value.currentPage, 1), pdfDoc.value.numPages)
      pageInput.value = currentPage.value
      // Só actualizar os refs não retomava a leitura de facto — o leitor
      // ficava sempre a mostrar a página 1, com o número da página a
      // dizer outra coisa. Espera que as páginas montem (v-for reage a
      // pdfDoc) antes de tentar saltar para lá.
      if (currentPage.value > 1) {
        // A página 1 está sempre visível por omissão antes deste salto —
        // o observer de "página visível" do PdfPage.vue dispara para ela
        // quase de imediato, e sem isto onPageInView(1) sobrepunha logo
        // currentPage de volta a 1 (e chegava a gravá-lo assim no
        // servidor), perdendo a posição retomada antes mesmo do salto
        // acontecer. Ignora esses avisos até a página-alvo confirmar.
        resumingToPage = currentPage.value
        // Rede de segurança: se por alguma razão a página-alvo nunca
        // confirmar (ex: elemento não encontrado), não bloquear o
        // acompanhamento da leitura para sempre.
        setTimeout(() => { resumingToPage = null }, 3000)
        await nextTick()
        goToPage(currentPage.value)
      }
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
  // Instantâneo, não 'smooth': um scroll animado deixa uma janela em que as
  // coordenadas do texto ainda estão a mudar — seleccionar texto (ou o
  // próprio teste automatizado) durante essa animação agarra a página
  // errada ou nada, porque o alvo do rato já não está onde estava.
  if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
}
function zoomIn() {
  scale.value = Math.min(scale.value + 0.2, 3)
}
function zoomOut() {
  scale.value = Math.max(scale.value - 0.2, 0.5)
}

// Atualizado pelo scroll contínuo: cada página avisa quando entra na vista
let progressTimeout = null
// Ver loadPdf(): enquanto não for null, ignora avisos de páginas que não
// sejam esta — evita que a página 1 (sempre visível antes do salto de
// retomar a leitura) sobreponha currentPage antes de lá chegarmos.
let resumingToPage = null
function onPageInView(n) {
  if (resumingToPage !== null) {
    if (n !== resumingToPage) return
    resumingToPage = null
  }
  currentPage.value = n
  pageInput.value = n
  // Só descarta a seleção pendente quando o utilizador saiu mesmo da
  // página onde a fez — o observer de "página visível" (threshold 0.5)
  // pode disparar de novo para a MESMA página (ex: scroll residual logo
  // a seguir a uma seleção) e estava a apagar a barra de seleção que
  // acabara de aparecer, mesmo sem o utilizador ter mudado de página.
  if (pendingSelection.value && pendingSelection.value.page !== n) {
    pendingSelection.value = null
    pendingComment.value = ''
  }

  if (book.value?.status === 'lendo') {
    clearTimeout(progressTimeout)
    progressTimeout = setTimeout(() => {
      store.update(route.params.id, { currentPage: n })
    }, 1000)
  }
}

function onHighlightRequest({ text, rects, page }) {
  pendingSelection.value = { text, rects, page }
  showSelectionNote.value = false
  const range = window.getSelection()?.rangeCount ? window.getSelection().getRangeAt(0) : null
  const box = range?.getBoundingClientRect()
  const x = box?.left ?? window.innerWidth / 2
  const y = box?.bottom ?? 70
  selectionPosition.value = {
    left: `${Math.max(12, Math.min(x, window.innerWidth - 332))}px`,
    top: `${Math.max(12, Math.min(y + 10, window.innerHeight - 230))}px`,
  }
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

// Tutor de IA v1.5 (.claude/tutor/02 §3, 12): uma study_session cobre toda
// a conversa livre deste livro até ser fechada explicitamente ("Fechar
// sessão") — criada lazily na primeira mensagem, não ao abrir a folha.
async function ensureSession() {
  if (!sessionsStore.current) {
    await sessionsStore.start(route.params.id, { goal: 'livre' })
  }
  return sessionsStore.current?.id
}

async function sendTutorMessage(content) {
  if (!content || !pdfDoc.value) return
  // Continua a conversa visível na folha (a mesma página/trecho que a
  // originou) em vez da página onde o leitor possa entretanto ter avançado
  // a leitura enquanto lia a resposta anterior — só quando não há nenhuma
  // conversa activa (folha vazia) é que a página actual é o contexto certo.
  const activeQuestion = tutorPanelRef.value?.activeQuestion
  const page = activeQuestion?.page ?? currentPage.value
  const excerpt = activeQuestion?.excerpt
  const pageText = await extractPageText(page)
  try {
    const sessionId = await ensureSession()
    await tutorStore.sendMessage(route.params.id, { content, page, pageText, excerpt, sessionId })
  } catch {
    // o erro já fica visível via tutorStore.error
  }
}

// "Fechar sessão": pede ao tutor um turno de fecho (resumo + "o que levas
// daqui?"); a resposta aparece como um turno normal na folha, e por baixo
// dela aparece o campo dedicado (ver TutorPanel.vue `sessionClosing`).
async function fecharSessao() {
  sessionClosing.value = true
  const pageText = await extractPageText(currentPage.value)
  try {
    // ensureSession() (não sessionsStore.current?.id directamente): reabrir
    // o livro só retoma a sessão activa (ver sessionsStore.resume()) depois
    // de o pedido resolver — sem isto, clicar em "Fechar sessão" antes de
    // enviar qualquer mensagem nesta visita não tinha sessão nenhuma para
    // fechar e o botão não fazia nada.
    const sessionId = await ensureSession()
    await tutorStore.sendMessage(route.params.id, {
      content: '(fechar sessão)',
      page: currentPage.value,
      pageText,
      sessionId,
      action: 'fechar_sessao',
    })
  } catch {
    sessionClosing.value = false
  }
}

// Submete o "o que levas desta sessão?" — grava como pageNotes tipo
// 'resumo' (doc 02 §5.2, reaproveita a estrutura já existente) e fecha a
// study_session com esse texto como próximo passo.
async function concluirSessao(text) {
  const sessionId = sessionsStore.current?.id
  form.pageNotes.push({
    id: Date.now().toString(),
    title: '',
    pages: String(currentPage.value),
    type: 'resumo',
    content: text,
    createdAt: new Date().toISOString(),
  })
  save()
  if (sessionId) {
    try {
      await sessionsStore.close(sessionId, { nextStep: text })
    } catch {
      // sessão fica por fechar no servidor; a próxima mensagem cria uma nova
    }
  }
  sessionClosing.value = false
}

// Resposta a um bloco quiz ("Testa-te") — TutorPanel.vue já actualizou o
// bloco em memória para feedback imediato; isto só persiste no backend
// para que a escolha não se perca ao trocar de chip ou recarregar a
// página (ver routers/tutor.py `PATCH .../quiz-answer`).
async function responderQuiz({ messageId, blockIndex, escolhida }) {
  try {
    await tutorStore.answerQuiz(route.params.id, messageId, blockIndex, escolhida)
  } catch {
    // fica respondido só localmente nesta sessão se a gravação falhar
  }
}

// Versões extra pedidas sobre uma explicação já existente ("Mais
// simples"/"Dar exercício") — por questionId, ver TutorPanel.vue
// `overrides`. Não passam por tutorStore.messages: o backend grava a
// pergunta/resposta na mesma (conta para o histórico da conversa), mas
// no cliente acrescentam-se por baixo da explicação original em vez de
// a substituírem — trocar o conteúdo todo a cada pedido tornava
// impossível seguir um raciocínio único (o utilizador via sempre outra
// coisa onde estava a ler).
const chipOverrides = reactive({})

const REGENERATE_PROMPTS = {
  simples: 'Explica de forma mais simples o que acabaste de dizer sobre isto.',
  exercicio: 'Dá-me um exercício de prática sobre isto.',
}
const REGENERATE_LABELS = {
  simples: 'Mais simples',
  exercicio: 'Exercício',
}

async function regenerateExplanation(question, tipo) {
  if (!pdfDoc.value) return
  const page = question.page || currentPage.value
  if (!chipOverrides[question.id]) chipOverrides[question.id] = { loading: false, error: '', extra: [] }
  const entry = chipOverrides[question.id]
  entry.loading = true
  entry.error = ''
  try {
    const pageText = await extractPageText(page)
    const sessionId = await ensureSession()
    const reply = await tutorStore.regenerate(route.params.id, { content: REGENERATE_PROMPTS[tipo], page, pageText, sessionId })
    entry.extra.push({ id: reply.id, label: REGENERATE_LABELS[tipo], blocks: reply.blocks })
  } catch (err) {
    entry.error = err.message || 'Não foi possível gerar mais conteúdo.'
  } finally {
    entry.loading = false
  }
}

// "Guardar na margem": promove a explicação activa a anotação permanente
// do livro (aba Marcações), com os blocos preservados para poder
// voltar a renderizá-la por inteiro (não só o texto achatado).
function guardarNaMargem(blocks, page, excerpt) {
  form.pageNotes.push({
    id: Date.now().toString(),
    title: '',
    pages: String(page || currentPage.value),
    type: 'explicacao',
    content: blocks.find(b => b.tipo === 'resumo')?.texto || '',
    excerpt: excerpt || '',
    blocks: JSON.parse(JSON.stringify(blocks)),
    createdAt: new Date().toISOString(),
  })
  save()
}

// Pergunta rápida ao tutor de IA sobre o trecho selecionado (ver a barra
// de seleção pendente) — abre logo a folha do tutor para a pessoa ver a
// conversa a acontecer.
async function askAiAboutSelection(action) {
  if (!pendingSelection.value) return
  const { text, page } = pendingSelection.value

  pendingSelection.value = null
  pendingComment.value = ''
  showSelectionNote.value = false
  window.getSelection()?.removeAllRanges()
  rightTab.value = 'tutor'

  const pageText = await extractPageText(page)
  try {
    const sessionId = await ensureSession()
    await tutorStore.sendMessage(route.params.id, { content: action.prompt(text), page, pageText, excerpt: text, sessionId })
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
      learningGoal: form.learningGoal,
      regime: form.regime,
      examDate: form.examDate,
    })
  }, 600)
}

// Onboarding do livro (formulário na folha do tutor) — mesmo padrão de
// auto-save 600ms que o resto do BookDetail.
function updateOnboarding({ learningGoal, regime, examDate }) {
  form.learningGoal = learningGoal
  form.regime = regime
  form.examDate = examDate
  save()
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
