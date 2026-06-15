<template>
  <div class="space-y-5">
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">Livros</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ books.length }} livro{{ books.length !== 1 ? 's' : '' }} · {{ readCount }} lidos</p>
      </div>
      <button @click="showModal = true" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Novo livro
      </button>
    </div>

    <!-- Filter -->
    <div class="flex gap-1 bg-base-2 p-1 rounded-lg w-fit max-w-full overflow-x-auto">
      <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
        class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 shrink-0 whitespace-nowrap"
        :class="activeFilter === f.value ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
      >{{ f.label }}</button>
    </div>

    <div v-if="filtered.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">📚</div>
      <p class="text-text-2 font-medium">Nenhum livro aqui</p>
      <p class="text-text-3 text-sm mt-1">Adiciona o teu primeiro livro</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <router-link
        v-for="b in filtered"
        :key="b.id"
        :to="`/livros/${b.id}`"
        class="card-hover flex flex-col gap-3"
      >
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
            <span v-for="i in 5" :key="i" class="text-sm" :class="i <= b.rating ? 'text-yellow-400' : 'text-text-3'">★</span>
          </div>
        </div>
      </router-link>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-sm p-6 space-y-4">
        <h2 class="text-text-1 font-semibold">Novo livro</h2>
        <div>
          <label class="label">Título *</label>
          <input v-model="form.title" class="input" placeholder="Título do livro" />
        </div>
        <div>
          <label class="label">Autor</label>
          <input v-model="form.author" class="input" placeholder="Nome do autor" />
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
        <div class="flex gap-3 pt-2">
          <button @click="showModal = false" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="createBook" class="btn-primary flex-1 justify-center" :disabled="!form.title.trim()">Adicionar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useBooksStore } from '@/stores/books'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const store = useBooksStore()
const activeFilter = ref('all')
const showModal = ref(false)
const form = reactive({ title: '', author: '', status: 'quero_ler' })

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

function coverGradient(status) {
  return {
    'lendo':     'from-cyan-900/50 to-cyan-800/30',
    'lido':      'from-green-900/50 to-green-800/30',
    'quero_ler': 'from-purple-900/50 to-purple-800/30',
    'pausado':   'from-gray-800/50 to-gray-700/30',
  }[status] || 'from-base-4 to-base-5'
}

async function createBook() {
  if (!form.title.trim()) return
  await store.add({
    title: form.title.trim(),
    author: form.author.trim(),
    status: form.status,
    rating: 0,
    currentPage: 0,
    totalPages: 0,
    notes: '',
    genre: '',
    emoji: '📖',
  })
  showModal.value = false
  form.title = ''
  form.author = ''
  form.status = 'quero_ler'
}
</script>
