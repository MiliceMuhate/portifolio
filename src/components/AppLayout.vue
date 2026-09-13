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
      <main class="flex-1 min-h-0 overflow-y-auto" :class="readerFullBleed ? '' : 'p-4 sm:p-6'">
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
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const projectsStore = useProjectsStore()
const booksStore = useBooksStore()
const studiesStore = useStudiesStore()
const todosStore = useTodosStore()
const quotesStore = useQuotesStore()

const route = useRoute()
// Desktop começa com a sidebar aberta; mobile começa fechada (drawer)
const sidebarOpen = ref(window.matchMedia('(min-width: 1024px)').matches)

// O leitor de PDF (BookDetail.vue, livros com PDF) é full-bleed — precisa
// do <main> sem padding para poder encostar a topbar/painel às bordas e
// ocupar 100% da altura disponível sem sobra. Só este caso remove o
// padding — todas as outras páginas (incluindo livros sem PDF) mantêm-no.
const readerFullBleed = computed(() =>
  route.name === 'BookDetail' && !!booksStore.getById(route.params.id)?.hasPdf
)

// O utilizador é que fecha o menu quando quiser (clique no ✕, no
// backdrop, ou no botão de alternar) — a única exceção é abrir um
// livro, que fecha automaticamente para maximizar o espaço de leitura.
watch(() => route.name, () => {
  if (route.name === 'BookDetail') sidebarOpen.value = false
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
