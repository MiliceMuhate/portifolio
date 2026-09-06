<template>
  <header class="h-14 bg-base-1 border-b border-border flex items-center gap-2 px-4 sm:px-6 shrink-0">
    <button
      @click="$emit('toggle-sidebar')"
      class="text-text-2 hover:text-text-1 transition-colors p-1 -ml-1 shrink-0"
      aria-label="Alternar menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </header>
</template>

<script setup>
defineEmits(['toggle-sidebar'])
</script>
