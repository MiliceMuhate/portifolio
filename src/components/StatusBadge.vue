<template>
  <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium" :class="config.class">
    <span class="w-1.5 h-1.5 rounded-full" :class="config.dot"></span>
    {{ config.label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
  type: { type: String, default: 'project' } // project | book | study
})

const statusConfigs = {
  // Projects
  em_andamento: { label: 'Em andamento', class: 'bg-yellow-500/15 text-yellow-400', dot: 'bg-yellow-400' },
  concluido:    { label: 'Concluído',    class: 'bg-green-500/15 text-green-400',  dot: 'bg-green-400' },
  pausado:      { label: 'Pausado',      class: 'bg-gray-500/15 text-gray-400',   dot: 'bg-gray-400' },
  nao_iniciado: { label: 'Não iniciado', class: 'bg-blue-500/15 text-blue-400',   dot: 'bg-blue-400' },
  // Books
  lendo:        { label: 'Lendo',        class: 'bg-cyan-500/15 text-cyan-400',   dot: 'bg-cyan-400' },
  lido:         { label: 'Lido',         class: 'bg-green-500/15 text-green-400', dot: 'bg-green-400' },
  quero_ler:    { label: 'Quero ler',    class: 'bg-purple-500/15 text-purple-400', dot: 'bg-purple-400' },
  // Studies
  estudando:    { label: 'Estudando',    class: 'bg-amber-500/15 text-amber-400', dot: 'bg-amber-400' },
}

const config = computed(() =>
  statusConfigs[props.status] || { label: props.status, class: 'bg-base-4 text-text-2', dot: 'bg-text-2' }
)
</script>
