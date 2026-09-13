<template>
  <header class="h-14 bg-base-1 border-b border-border flex items-center gap-2 px-4 sm:px-6 shrink-0">
    <button
      @click="$emit('toggle-sidebar')"
      class="text-text-2 hover:text-text-1 transition-colors p-1 -ml-1 shrink-0"
      aria-label="Alternar menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>

    <button
      v-if="pageHeader.showBack"
      @click="router.back()"
      class="text-text-2 hover:text-text-1 transition-colors p-1 shrink-0"
      aria-label="Voltar"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
    </button>

    <h1 v-if="pageHeader.title" class="font-display uppercase tracking-wide text-[15px] font-semibold text-text-1 truncate">{{ pageHeader.title }}</h1>

    <!-- Alvo de Teleport para acções contextuais da página actual (ex: os
    pills Marcações/Comentários/Tutor IA em BookDetail.vue) -->
    <div id="app-header-actions" class="ml-auto flex items-center gap-2 shrink-0"></div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { usePageHeaderStore } from '@/stores/pageHeader'

defineEmits(['toggle-sidebar'])

const router = useRouter()
const pageHeader = usePageHeaderStore()
</script>
