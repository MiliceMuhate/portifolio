<template>
  <div class="flex h-screen overflow-hidden bg-base-0">
    <!-- Backdrop (mobile) -->
    <transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 bg-black/60 z-30 lg:hidden"
        @click="sidebarOpen = false"
      ></div>
    </transition>

    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <AppHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
      <main class="flex-1 overflow-y-auto p-4 sm:p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import AppHeader from './AppHeader.vue'
import { useProjectsStore } from '@/stores/projects'
import { useBooksStore } from '@/stores/books'
import { useStudiesStore } from '@/stores/studies'
import { useTodosStore } from '@/stores/todos'
import { useQuotesStore } from '@/stores/quotes'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const projectsStore = useProjectsStore()
const booksStore = useBooksStore()
const studiesStore = useStudiesStore()
const todosStore = useTodosStore()
const quotesStore = useQuotesStore()

const route = useRoute()
// Desktop começa com a sidebar aberta; mobile começa fechada (drawer)
const sidebarOpen = ref(window.matchMedia('(min-width: 1024px)').matches)

watch(() => route.name, () => {
  if (window.matchMedia('(max-width: 1023px)').matches) {
    // Mobile: fecha sempre o drawer ao navegar
    sidebarOpen.value = false
  } else if (route.name === 'BookDetail') {
    // Desktop: fecha automaticamente ao abrir um livro, para maximizar o espaço de leitura
    sidebarOpen.value = false
  }
})

onMounted(() => {
  projectsStore.subscribe()
  booksStore.subscribe()
  studiesStore.subscribe()
  todosStore.subscribe()
  quotesStore.subscribe()
})

onUnmounted(() => {
  projectsStore.unsubscribeAll()
  booksStore.unsubscribeAll()
  studiesStore.unsubscribeAll()
  todosStore.unsubscribeAll()
  quotesStore.unsubscribeAll()
})
</script>
