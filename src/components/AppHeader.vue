<template>
  <header class="h-14 bg-base-1 border-b border-border flex items-center gap-2 px-4 sm:px-6 shrink-0">
    <!-- Toggle do menu (apenas mobile) -->
    <button
      @click="$emit('toggle-sidebar')"
      class="lg:hidden text-text-2 hover:text-text-1 transition-colors p-1 -ml-1 shrink-0"
      aria-label="Abrir menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>

    <div class="flex items-center gap-2 text-sm text-text-2 min-w-0 overflow-hidden">
      <span
        v-for="(crumb, i) in breadcrumbs"
        :key="i"
        class="flex items-center gap-2 shrink-0 last:min-w-0"
      >
        <span v-if="i > 0" class="text-text-3">/</span>
        <router-link
          v-if="crumb.path"
          :to="crumb.path"
          class="hover:text-text-1 transition-colors"
        >{{ crumb.label }}</router-link>
        <span v-else class="text-text-1 font-medium truncate">{{ crumb.label }}</span>
      </span>
    </div>

    <!-- Alternar tema -->
    <button
      @click="themeStore.toggle()"
      class="ml-auto shrink-0 text-text-2 hover:text-text-1 hover:bg-base-4 rounded-lg p-2 transition-colors"
      :title="themeStore.theme === 'light' ? 'Mudar para modo escuro' : 'Mudar para modo claro'"
      aria-label="Alternar tema"
    >
      <!-- Sol (visível no escuro → mudar para claro) -->
      <svg v-if="themeStore.theme === 'dark'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
      <!-- Lua (visível no claro → mudar para escuro) -->
      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
    </button>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

defineEmits(['toggle-sidebar'])

const route = useRoute()
const themeStore = useThemeStore()

const routeMap = {
  Dashboard: { label: 'Dashboard', path: null },
  Projects: { label: 'Projetos', parent: null },
  ProjectDetail: { label: 'Detalhe', parent: { label: 'Projetos', path: '/projetos' } },
  Books: { label: 'Livros', parent: null },
  BookDetail: { label: 'Detalhe', parent: { label: 'Livros', path: '/livros' } },
  Studies: { label: 'Estudos', parent: null },
  StudyDetail: { label: 'Detalhe', parent: { label: 'Estudos', path: '/estudos' } },
  Todos: { label: 'To-do Lists', parent: null },
}

const breadcrumbs = computed(() => {
  const current = routeMap[route.name] || { label: route.name }
  const crumbs = [{ label: 'MyTracker', path: '/' }]
  if (current.parent) crumbs.push(current.parent)
  crumbs.push({ label: current.label, path: null })
  return crumbs
})
</script>
