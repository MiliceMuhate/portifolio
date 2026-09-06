<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 w-64 max-w-[80vw] bg-base-1 border-r border-border flex flex-col shrink-0 overflow-hidden transition-all duration-200 ease-out lg:static lg:z-auto lg:max-w-none"
    :class="open ? 'translate-x-0 lg:w-56' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:border-r-0'"
  >
    <!-- Logo -->
    <div class="px-4 py-5 border-b border-border flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <span class="font-semibold text-text-1 text-sm">MyTracker</span>
      </div>
      <!-- Botão fechar (apenas mobile) -->
      <button
        @click="$emit('close')"
        class="lg:hidden text-text-3 hover:text-text-1 transition-colors p-1 -mr-1"
        aria-label="Fechar menu"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
      <router-link
        v-for="item in navItems"
        :key="item.name"
        :to="item.path"
        @click="$emit('close')"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 group"
        :class="isActive(item.path)
          ? 'bg-accent/15 text-accent'
          : 'text-text-2 hover:text-text-1 hover:bg-base-4'"
      >
        <component :is="item.icon" class="w-4 h-4 shrink-0" />
        <span>{{ item.label }}</span>
        <span
          v-if="item.count !== undefined && item.count > 0"
          class="ml-auto text-xs px-1.5 py-0.5 rounded-full"
          :class="isActive(item.path) ? 'bg-accent/30 text-accent' : 'bg-base-4 text-text-3'"
        >{{ item.count }}</span>
      </router-link>
    </nav>

    <!-- User section -->
    <div class="px-2 py-3 border-t border-border">
      <div class="flex items-center gap-3 px-3 py-2 rounded-lg">
        <div class="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
          <span class="text-accent text-xs font-semibold">{{ userInitial }}</span>
        </div>
        <span class="text-text-2 text-xs flex-1 truncate">{{ userEmail }}</span>
        <button @click="logout" class="text-text-3 hover:text-red-400 transition-colors" title="Sair">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineProps({
  open: { type: Boolean, default: false }
})
defineEmits(['close'])
import { useAuthStore } from '@/stores/auth'
import { useProjectsStore } from '@/stores/projects'
import { useBooksStore } from '@/stores/books'
import { useStudiesStore } from '@/stores/studies'
import { useTodosStore } from '@/stores/todos'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const projectsStore = useProjectsStore()
const booksStore = useBooksStore()
const studiesStore = useStudiesStore()
const todosStore = useTodosStore()

const userEmail = computed(() => authStore.user?.email || '')
const userInitial = computed(() => userEmail.value.charAt(0).toUpperCase())

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

async function logout() {
  await authStore.logout()
  router.push('/login')
}

// Icon components inline
const IconDashboard = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/></svg>`
}
const IconProjects = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>`
}
const IconBooks = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
}
const IconStudies = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>`
}
const IconTodos = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`
}
const IconQuote = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/></svg>`
}

const navItems = computed(() => [
  { name: 'dashboard', label: 'Dashboard', path: '/', icon: IconDashboard },
  {
    name: 'projects', label: 'Projetos', path: '/projetos', icon: IconProjects,
    count: projectsStore.projects.filter(p => p.status === 'em_andamento').length
  },
  {
    name: 'books', label: 'Livros', path: '/livros', icon: IconBooks,
    count: booksStore.books.filter(b => b.status === 'lendo').length
  },
  {
    name: 'studies', label: 'Estudos', path: '/estudos', icon: IconStudies,
    count: studiesStore.studies.filter(s => s.status === 'estudando').length
  },
  {
    name: 'todos', label: 'To-do', path: '/todos', icon: IconTodos,
    count: todosStore.lists.reduce((acc, l) => acc + (l.items?.filter(i => !i.done).length || 0), 0)
  },
  { name: 'frases', label: 'Frases', path: '/frases', icon: IconQuote }
])
</script>
