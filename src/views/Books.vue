<template>
  <div class="space-y-5">
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">Livros</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ books.length }} livro{{ books.length !== 1 ? 's' : '' }} · {{ readCount }} lidos</p>
      </div>
      <button @click="openCreateModal" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Novo livro
      </button>
    </div>

    <div class="flex items-center justify-between gap-3">
      <!-- Filter -->
      <div class="flex gap-1 bg-base-2 p-1 rounded-lg w-fit max-w-full overflow-x-auto">
        <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
          class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 shrink-0 whitespace-nowrap"
          :class="activeFilter === f.value ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
        >{{ f.label }}</button>
      </div>

      <!-- View mode toggle -->
      <div class="flex items-center gap-1 bg-base-2 p-1 rounded-lg shrink-0">
        <button
          @click="setViewMode('grid')"
          class="p-1.5 rounded-md transition-colors"
          :class="viewMode === 'grid' ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
          title="Grelha"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
        </button>
        <button
          @click="setViewMode('list')"
          class="p-1.5 rounded-md transition-colors"
          :class="viewMode === 'list' ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
          title="Lista"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </div>

    <div v-if="filtered.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">📚</div>
      <p class="text-text-2 font-medium">Nenhum livro aqui</p>
      <p class="text-text-3 text-sm mt-1">Adiciona o teu primeiro livro</p>
    </div>

    <!-- Grid view -->
    <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <router-link
        v-for="b in filtered"
        :key="b.id"
        :to="`/livros/${b.id}`"
        class="card-hover relative flex flex-col gap-3"
      >
        <button
          @click.stop.prevent="toggleMenu(b.id)"
          class="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-base-1/80 hover:bg-base-4 text-text-2 hover:text-text-1 transition-colors"
          aria-label="Opções"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 100-4 2 2 0 000 4zM10 12a2 2 0 100-4 2 2 0 000 4zM10 18a2 2 0 100-4 2 2 0 000 4z"/></svg>
        </button>
        <div
          v-if="openMenuId === b.id"
          class="absolute top-10 right-2 z-20 bg-base-3 border border-border rounded-xl shadow-lg py-1 w-40"
          @click.stop.prevent
        >
          <button @click.stop.prevent="openEditModal(b)" class="w-full text-left px-3 py-2 text-sm text-text-1 hover:bg-base-4">Editar detalhes</button>
          <button @click.stop.prevent="removeBook(b)" class="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-500/10">Eliminar</button>
        </div>

        <!-- Book cover placeholder -->
        <div class="w-full aspect-[3/4] bg-gradient-to-br rounded-lg flex items-center justify-center text-4xl"
          :class="coverGradient(b.status)"
        >
          {{ b.emoji || '📖' }}
        </div>
        <div class="space-y-1.5">
          <h3 class="text-text-1 font-semibold text-sm leading-snug line-clamp-2">{{ b.title }}</h3>
          <p class="text-text-3 text-xs">{{ b.author }}</p>
          <StatusBadge :status="b.status" />
          <div v-if="b.status === 'lendo' && b.totalPages" class="mt-1">
            <ProgressBar
              :value="Math.round(((b.currentPage || 0) / b.totalPages) * 100)"
              :show-label="false"
            />
            <p class="text-text-3 text-xs mt-1">Pág. {{ b.currentPage || 0 }} / {{ b.totalPages }}</p>
          </div>
          <!-- Stars for read books -->
          <div v-if="b.status === 'lido' && b.rating" class="flex gap-0.5">
            <span v-for="i in 5" :key="i" class="text-sm" :class="i <= b.rating ? 'text-amber-500' : 'text-text-3'">★</span>
          </div>
        </div>
      </router-link>
    </div>

    <!-- List view -->
    <div v-else class="card p-0 divide-y divide-border overflow-hidden">
      <router-link
        v-for="b in filtered"
        :key="b.id"
        :to="`/livros/${b.id}`"
        class="relative flex items-center gap-3 px-4 py-3 hover:bg-base-4 transition-colors"
      >
        <div class="text-2xl shrink-0 w-8 text-center">{{ b.emoji || '📖' }}</div>
        <div class="min-w-0 flex-1">
          <p class="text-text-1 font-medium text-sm truncate">{{ b.title }}</p>
          <p class="text-text-3 text-xs truncate">{{ b.author }}</p>
        </div>
        <StatusBadge :status="b.status" class="shrink-0 hidden sm:inline-flex" />
        <div v-if="b.status === 'lendo' && b.totalPages" class="w-28 shrink-0 hidden md:block">
          <ProgressBar
            :value="Math.round(((b.currentPage || 0) / b.totalPages) * 100)"
            :show-label="false"
          />
        </div>
        <div v-if="b.status === 'lido' && b.rating" class="flex gap-0.5 shrink-0">
          <span v-for="i in 5" :key="i" class="text-xs" :class="i <= b.rating ? 'text-amber-500' : 'text-text-3'">★</span>
        </div>

        <button
          @click.stop.prevent="toggleMenu(b.id)"
          class="shrink-0 p-1.5 rounded-full hover:bg-base-5 text-text-2 hover:text-text-1 transition-colors"
          aria-label="Opções"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 100-4 2 2 0 000 4zM10 12a2 2 0 100-4 2 2 0 000 4zM10 18a2 2 0 100-4 2 2 0 000 4z"/></svg>
        </button>
        <div
          v-if="openMenuId === b.id"
          class="absolute top-10 right-4 z-20 bg-base-3 border border-border rounded-xl shadow-lg py-1 w-40"
          @click.stop.prevent
        >
          <button @click.stop.prevent="openEditModal(b)" class="w-full text-left px-3 py-2 text-sm text-text-1 hover:bg-base-4">Editar detalhes</button>
          <button @click.stop.prevent="removeBook(b)" class="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-500/10">Eliminar</button>
        </div>
      </router-link>
    </div>

    <!-- Modal: criar / editar -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="closeModal">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-sm p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <h2 class="text-text-1 font-semibold">{{ editingBook ? 'Editar livro' : 'Novo livro' }}</h2>

        <div class="flex items-center gap-3">
          <input
            v-model="form.emoji"
            class="input text-center w-14 text-xl"
            maxlength="2"
          />
          <input v-model="form.title" class="input flex-1" placeholder="Título do livro *" />
        </div>
        <div>
          <label class="label">Autor</label>
          <input v-model="form.author" class="input" placeholder="Nome do autor" />
        </div>
        <div>
          <label class="label">Género</label>
          <input v-model="form.genre" class="input" placeholder="Género" />
        </div>
        <div>
          <label class="label">Status</label>
          <select v-model="form.status" class="input">
            <option value="quero_ler">Quero ler</option>
            <option value="lendo">Lendo</option>
            <option value="lido">Lido</option>
            <option value="pausado">Pausado</option>
          </select>
        </div>

        <div v-if="form.status === 'lendo' || form.status === 'lido'" class="grid grid-cols-2 gap-3">
          <div>
            <label class="label">Página atual</label>
            <input v-model.number="form.currentPage" type="number" min="0" class="input" />
          </div>
          <div>
            <label class="label">Total de páginas</label>
            <input v-model.number="form.totalPages" type="number" min="0" class="input" />
          </div>
        </div>

        <div v-if="form.status === 'lido'">
          <label class="label">Avaliação</label>
          <div class="flex gap-1">
            <button
              v-for="i in 5" :key="i" type="button"
              @click="form.rating = form.rating === i ? 0 : i"
              class="text-2xl transition-transform hover:scale-110"
              :class="i <= form.rating ? 'text-amber-500' : 'text-text-3'"
            >★</button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="label">Início</label>
            <input v-model="form.startDate" type="date" class="input text-xs" />
          </div>
          <div>
            <label class="label">Conclusão</label>
            <input v-model="form.finishDate" type="date" class="input text-xs" />
          </div>
        </div>

        <div>
          <label class="label">Documento (PDF)</label>
          <p v-if="editingBook?.hasPdf" class="text-text-3 text-xs mb-1.5 truncate">Atual: {{ editingBook.pdfOriginalName }}</p>
          <input
            type="file"
            accept="application/pdf"
            @change="onPdfSelected"
            class="input text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-accent file:text-white file:text-xs file:font-medium file:cursor-pointer hover:file:bg-accent-light"
          />
          <p v-if="editingBook?.hasPdf" class="text-text-3 text-xs mt-1">Carregar um novo ficheiro substitui o atual.</p>
        </div>

        <div class="flex gap-3 pt-2">
          <button @click="closeModal" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="saveBook" class="btn-primary flex-1 justify-center" :disabled="!form.title.trim() || saving">
            {{ saving ? 'A guardar...' : (editingBook ? 'Guardar' : 'Adicionar') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'
import { useBooksStore } from '@/stores/books'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const VIEW_MODE_KEY = 'mytracker-books-view'

const store = useBooksStore()
const activeFilter = ref('all')
const showModal = ref(false)
const saving = ref(false)
const editingBook = ref(null)
const openMenuId = ref(null)
const pdfFile = ref(null)
const viewMode = ref(localStorage.getItem(VIEW_MODE_KEY) === 'list' ? 'list' : 'grid')

const form = reactive({
  emoji: '📖', title: '', author: '', genre: '', status: 'quero_ler',
  currentPage: 0, totalPages: 0, rating: 0, startDate: '', finishDate: '',
})

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'lendo', label: 'A ler' },
  { value: 'lido', label: 'Lidos' },
  { value: 'quero_ler', label: 'Quero ler' },
  { value: 'pausado', label: 'Pausados' },
]

const books = computed(() => store.books)
const readCount = computed(() => books.value.filter(b => b.status === 'lido').length)
const filtered = computed(() =>
  activeFilter.value === 'all' ? books.value : books.value.filter(b => b.status === activeFilter.value)
)

function setViewMode(mode) {
  viewMode.value = mode
  localStorage.setItem(VIEW_MODE_KEY, mode)
}

function coverGradient(status) {
  return {
    'lendo':     'from-cyan-100 to-cyan-50',
    'lido':      'from-green-100 to-green-50',
    'quero_ler': 'from-purple-100 to-purple-50',
    'pausado':   'from-gray-200 to-gray-100',
  }[status] || 'from-base-4 to-base-5'
}

function toggleMenu(id) {
  openMenuId.value = openMenuId.value === id ? null : id
}
function closeMenu() {
  openMenuId.value = null
}
function onDocumentClick() {
  if (openMenuId.value !== null) closeMenu()
}
onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))

function onPdfSelected(e) {
  pdfFile.value = e.target.files[0] || null
}

function resetForm() {
  form.emoji = '📖'
  form.title = ''
  form.author = ''
  form.genre = ''
  form.status = 'quero_ler'
  form.currentPage = 0
  form.totalPages = 0
  form.rating = 0
  form.startDate = ''
  form.finishDate = ''
  pdfFile.value = null
}

function openCreateModal() {
  editingBook.value = null
  resetForm()
  showModal.value = true
}

function openEditModal(book) {
  closeMenu()
  editingBook.value = book
  form.emoji = book.emoji || '📖'
  form.title = book.title || ''
  form.author = book.author || ''
  form.genre = book.genre || ''
  form.status = book.status || 'quero_ler'
  form.currentPage = book.currentPage || 0
  form.totalPages = book.totalPages || 0
  form.rating = book.rating || 0
  form.startDate = book.startDate || ''
  form.finishDate = book.finishDate || ''
  pdfFile.value = null
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingBook.value = null
  resetForm()
}

async function saveBook() {
  if (!form.title.trim()) return
  saving.value = true
  try {
    const payload = {
      emoji: form.emoji,
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      status: form.status,
      currentPage: form.currentPage,
      totalPages: form.totalPages,
      rating: form.rating,
      startDate: form.startDate,
      finishDate: form.finishDate,
    }

    const bookId = editingBook.value
      ? (await store.update(editingBook.value.id, payload)).id
      : (await store.add({ ...payload, notes: '' })).id

    if (pdfFile.value) {
      await store.uploadPdf(bookId, pdfFile.value)
    }
    closeModal()
  } catch (err) {
    alert(err.message || 'Erro ao guardar o livro')
  } finally {
    saving.value = false
  }
}

async function removeBook(book) {
  closeMenu()
  if (confirm(`Eliminar "${book.title}"?`)) {
    await store.remove(book.id)
  }
}
</script>
