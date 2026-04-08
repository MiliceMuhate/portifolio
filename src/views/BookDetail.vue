<template>
  <div v-if="book" class="max-w-3xl space-y-6">
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Voltar
      </button>
      <h1 class="flex-1 text-xl font-bold text-text-1 truncate">{{ form.title }}</h1>
      <button @click="confirmDelete" class="btn-ghost text-red-400 hover:text-red-300 hover:bg-red-500/10">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        Eliminar
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="md:col-span-2 space-y-5">
        <div class="card space-y-4">
          <div>
            <label class="label">Título</label>
            <input v-model="form.title" @input="save" class="input font-medium" placeholder="Título do livro" />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Autor</label>
              <input v-model="form.author" @input="save" class="input" placeholder="Nome do autor" />
            </div>
            <div>
              <label class="label">Género</label>
              <input v-model="form.genre" @input="save" class="input" placeholder="Ex: Ficção, Técnico..." />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Data de início</label>
              <input v-model="form.startDate" @input="save" type="date" class="input" />
            </div>
            <div>
              <label class="label">Data de conclusão</label>
              <input v-model="form.finishDate" @input="save" type="date" class="input" />
            </div>
          </div>
          <div>
            <label class="label">Emoji / Capa</label>
            <input v-model="form.emoji" @input="save" class="input w-20 text-2xl text-center" maxlength="2" />
          </div>
        </div>

        <!-- Notes -->
        <div class="card space-y-3">
          <h3 class="text-text-1 font-medium text-sm">Notas & Anotações</h3>
          <textarea
            v-model="form.notes"
            @input="save"
            class="input resize-none font-mono text-xs leading-relaxed"
            rows="12"
            placeholder="Resumo, citações favoritas, pensamentos, aprendizagens..."
          />
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-4">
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

          <!-- Pages progress (if reading or read) -->
          <div v-if="form.status === 'lendo' || form.status === 'lido'">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="label">Pág. atual</label>
                <input v-model.number="form.currentPage" @input="save" type="number" min="0" class="input" />
              </div>
              <div>
                <label class="label">Total págs.</label>
                <input v-model.number="form.totalPages" @input="save" type="number" min="0" class="input" />
              </div>
            </div>
            <div v-if="form.totalPages > 0" class="mt-2">
              <ProgressBar :value="readingProgress" />
            </div>
          </div>

          <!-- Rating (if read) -->
          <div v-if="form.status === 'lido'">
            <label class="label">Avaliação</label>
            <div class="flex gap-1">
              <button
                v-for="i in 5"
                :key="i"
                @click="setRating(i)"
                class="text-2xl transition-transform hover:scale-110"
                :class="i <= form.rating ? 'text-yellow-400' : 'text-text-3'"
              >★</button>
            </div>
          </div>
        </div>

        <div class="card text-xs text-text-3 space-y-1">
          <p>Adicionado em {{ formatDate(book.createdAt) }}</p>
          <p>Atualizado {{ formatDate(book.updatedAt) }}</p>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Livro não encontrado
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import ProgressBar from '@/components/ProgressBar.vue'

const route = useRoute()
const router = useRouter()
const store = useBooksStore()

const book = computed(() => store.getById(route.params.id))

const form = reactive({
  title: '', author: '', genre: '', status: 'quero_ler',
  currentPage: 0, totalPages: 0, rating: 0,
  startDate: '', finishDate: '', notes: '', emoji: '📖'
})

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
  }
}, { immediate: true })

const readingProgress = computed(() => {
  if (!form.totalPages) return 0
  return Math.round((form.currentPage / form.totalPages) * 100)
})

let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    store.update(route.params.id, { ...form })
  }, 600)
}

function setRating(r) {
  form.rating = form.rating === r ? 0 : r
  save()
}

async function confirmDelete() {
  if (confirm(`Eliminar "${form.title}"?`)) {
    await store.remove(route.params.id)
    router.push('/livros')
  }
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
