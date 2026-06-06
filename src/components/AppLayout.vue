<template>
  <div class="flex h-screen overflow-hidden bg-base-0">
    <Sidebar />
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <AppHeader />
      <main class="flex-1 overflow-y-auto p-6">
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
import { onMounted, onUnmounted } from 'vue'

const projectsStore = useProjectsStore()
const booksStore = useBooksStore()
const studiesStore = useStudiesStore()
const todosStore = useTodosStore()
const quotesStore = useQuotesStore()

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
