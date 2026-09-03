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
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineEmits(['toggle-sidebar'])

const route = useRoute()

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
