<template>
  <div class="space-y-6">
    <!-- Greeting -->
    <div>
      <h1 class="text-2xl font-bold text-text-1">Olá, {{ firstName }} 👋</h1>
      <p class="text-text-2 text-sm mt-1">{{ today }}</p>
    </div>

    <!-- Quote of the day -->
    <div v-if="randomQuote" class="relative overflow-hidden rounded-xl border border-accent/20 bg-gradient-to-br from-accent/8 via-base-3 to-purple-500/5 p-6">
      <div class="absolute -top-1 left-4 text-7xl text-accent/15 font-serif leading-none select-none pointer-events-none">"</div>
      <div class="relative pl-6">
        <p class="text-text-1 text-base font-medium italic leading-relaxed">{{ randomQuote.text }}</p>
        <p v-if="randomQuote.author" class="text-text-2 text-sm mt-2.5 font-medium">— {{ randomQuote.author }}</p>
      </div>
      <div class="absolute bottom-3 right-4 flex items-center gap-3">
        <button
          @click="shuffleQuote"
          class="text-text-3 hover:text-accent transition-colors"
          title="Outra frase"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
        </button>
        <router-link to="/frases" class="text-text-3 hover:text-accent text-xs transition-colors">Gerir →</router-link>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="stat in stats" :key="stat.label" class="card">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-text-3 text-xs font-medium uppercase tracking-wider">{{ stat.label }}</p>
            <p class="text-3xl font-bold text-text-1 mt-1">{{ stat.value }}</p>
          </div>
          <div class="p-2 rounded-lg" :class="stat.iconBg">
            <component :is="stat.icon" class="w-5 h-5" :class="stat.iconColor" />
          </div>
        </div>
        <p class="text-text-3 text-xs mt-2">{{ stat.sub }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Active Projects -->
      <div class="card space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="section-title">Projetos ativos</h2>
          <router-link to="/projetos" class="text-accent text-xs hover:text-accent-light transition-colors">Ver todos →</router-link>
        </div>
        <div v-if="activeProjects.length === 0" class="text-text-3 text-sm py-4 text-center">
          Nenhum projeto ativo
        </div>
        <div v-else class="space-y-3">
          <router-link
            v-for="p in activeProjects"
            :key="p.id"
            :to="`/projetos/${p.id}`"
            class="flex items-center gap-3 p-3 rounded-lg bg-base-2 hover:bg-base-4 transition-colors group"
          >
            <div class="w-2 h-2 rounded-full shrink-0 bg-yellow-400"></div>
            <div class="flex-1 min-w-0">
              <p class="text-text-1 text-sm font-medium truncate">{{ p.title }}</p>
              <div class="mt-1">
                <ProgressBar :value="p.progress || 0" :show-label="false" />
              </div>
            </div>
            <span class="text-text-3 text-xs shrink-0">{{ p.progress || 0 }}%</span>
          </router-link>
        </div>
      </div>

      <!-- Reading now -->
      <div class="card space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="section-title">A ler agora</h2>
          <router-link to="/livros" class="text-accent text-xs hover:text-accent-light transition-colors">Ver todos →</router-link>
        </div>
        <div v-if="readingBooks.length === 0" class="text-text-3 text-sm py-4 text-center">
          Nenhum livro em leitura
        </div>
        <div v-else class="space-y-3">
          <router-link
            v-for="b in readingBooks"
            :key="b.id"
            :to="`/livros/${b.id}`"
            class="flex items-center gap-3 p-3 rounded-lg bg-base-2 hover:bg-base-4 transition-colors"
          >
            <div class="w-8 h-10 bg-base-5 rounded flex items-center justify-center shrink-0 text-lg">📖</div>
            <div class="flex-1 min-w-0">
              <p class="text-text-1 text-sm font-medium truncate">{{ b.title }}</p>
              <p class="text-text-3 text-xs">{{ b.author }}</p>
              <div v-if="b.totalPages" class="mt-1">
                <ProgressBar :value="Math.round(((b.currentPage || 0) / b.totalPages) * 100)" :show-label="false" />
              </div>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Studying now -->
      <div class="card space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="section-title">A estudar</h2>
          <router-link to="/estudos" class="text-accent text-xs hover:text-accent-light transition-colors">Ver todos →</router-link>
        </div>
        <div v-if="studyingNow.length === 0" class="text-text-3 text-sm py-4 text-center">
          Nenhuma matéria em estudo
        </div>
        <div v-else class="space-y-3">
          <router-link
            v-for="s in studyingNow"
            :key="s.id"
            :to="`/estudos/${s.id}`"
            class="flex items-center gap-3 p-3 rounded-lg bg-base-2 hover:bg-base-4 transition-colors"
          >
            <div class="w-2 h-2 rounded-full shrink-0 bg-amber-400"></div>
            <div class="flex-1 min-w-0">
              <p class="text-text-1 text-sm font-medium truncate">{{ s.title }}</p>
              <div class="mt-1">
                <ProgressBar :value="s.progress || 0" :show-label="false" />
              </div>
            </div>
            <span class="text-text-3 text-xs shrink-0">{{ s.progress || 0 }}%</span>
          </router-link>
        </div>
      </div>

      <!-- Pending todos -->
      <div class="card space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="section-title">To-dos pendentes</h2>
          <router-link to="/todos" class="text-accent text-xs hover:text-accent-light transition-colors">Ver todos →</router-link>
        </div>
        <div v-if="pendingLists.length === 0" class="text-text-3 text-sm py-4 text-center">
          Tudo feito! 🎉
        </div>
        <div v-else class="space-y-3">
          <router-link
            v-for="list in pendingLists"
            :key="list.id"
            to="/todos"
            class="flex items-center justify-between p-3 rounded-lg bg-base-2 hover:bg-base-4 transition-colors"
          >
            <div>
              <p class="text-text-1 text-sm font-medium">{{ list.title }}</p>
              <p class="text-text-3 text-xs mt-0.5">{{ list.pending }} pendente{{ list.pending > 1 ? 's' : '' }}</p>
            </div>
            <span class="text-red-400 text-xs font-medium bg-red-500/10 px-2 py-0.5 rounded-full">{{ list.pending }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useProjectsStore } from '@/stores/projects'
import { useBooksStore } from '@/stores/books'
import { useStudiesStore } from '@/stores/studies'
import { useTodosStore } from '@/stores/todos'
import { useQuotesStore } from '@/stores/quotes'
import ProgressBar from '@/components/ProgressBar.vue'

const authStore = useAuthStore()
const projectsStore = useProjectsStore()
const booksStore = useBooksStore()
const studiesStore = useStudiesStore()
const todosStore = useTodosStore()
const quotesStore = useQuotesStore()

// Random quote
const quoteIndex = ref(0)
watch(() => quotesStore.quotes.length, (len) => {
  if (len > 0) quoteIndex.value = Math.floor(Math.random() * len)
}, { immediate: true })
const randomQuote = computed(() => quotesStore.quotes[quoteIndex.value] ?? null)
function shuffleQuote() {
  if (quotesStore.quotes.length < 2) return
  let next
  do { next = Math.floor(Math.random() * quotesStore.quotes.length) } while (next === quoteIndex.value)
  quoteIndex.value = next
}

const firstName = computed(() => {
  const email = authStore.user?.email || ''
  return email.split('@')[0]
})

const today = computed(() => {
  return new Date().toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
})

const activeProjects = computed(() =>
  projectsStore.projects.filter(p => p.status === 'em_andamento').slice(0, 4)
)

const readingBooks = computed(() =>
  booksStore.books.filter(b => b.status === 'lendo').slice(0, 3)
)

const studyingNow = computed(() =>
  studiesStore.studies.filter(s => s.status === 'estudando').slice(0, 4)
)

const pendingLists = computed(() =>
  todosStore.lists
    .map(l => ({ ...l, pending: (l.items || []).filter(i => !i.done).length }))
    .filter(l => l.pending > 0)
    .slice(0, 4)
)

const totalPending = computed(() =>
  todosStore.lists.reduce((acc, l) => acc + (l.items?.filter(i => !i.done).length || 0), 0)
)

// Stat icons
const IconCode = { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>` }
const IconBook = { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>` }
const IconAcademic = { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>` }
const IconCheck = { template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>` }

const stats = computed(() => [
  {
    label: 'Projetos', value: projectsStore.projects.length,
    sub: `${projectsStore.projects.filter(p => p.status === 'em_andamento').length} em andamento`,
    icon: IconCode, iconBg: 'bg-accent/10', iconColor: 'text-accent'
  },
  {
    label: 'Livros', value: booksStore.books.length,
    sub: `${booksStore.books.filter(b => b.status === 'lendo').length} a ler`,
    icon: IconBook, iconBg: 'bg-cyan-500/10', iconColor: 'text-cyan-400'
  },
  {
    label: 'Estudos', value: studiesStore.studies.length,
    sub: `${studiesStore.studies.filter(s => s.status === 'estudando').length} ativos`,
    icon: IconAcademic, iconBg: 'bg-amber-500/10', iconColor: 'text-amber-400'
  },
  {
    label: 'To-dos', value: totalPending.value,
    sub: `em ${todosStore.lists.length} lista${todosStore.lists.length !== 1 ? 's' : ''}`,
    icon: IconCheck, iconBg: 'bg-red-500/10', iconColor: 'text-red-400'
  }
])
</script>
