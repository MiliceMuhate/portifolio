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
  em_andamento: { label: 'Em andamento', class: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
  concluido:    { label: 'Concluído',    class: 'bg-green-100 text-green-700',  dot: 'bg-green-500' },
  pausado:      { label: 'Pausado',      class: 'bg-gray-100 text-gray-600',   dot: 'bg-gray-400' },
  nao_iniciado: { label: 'Não iniciado', class: 'bg-blue-100 text-blue-700',   dot: 'bg-blue-500' },
  // Books
  lendo:        { label: 'Lendo',        class: 'bg-cyan-100 text-cyan-700',   dot: 'bg-cyan-500' },
  lido:         { label: 'Lido',         class: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  quero_ler:    { label: 'Quero ler',    class: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  // Studies
  estudando:    { label: 'Estudando',    class: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
}

const config = computed(() =>
  statusConfigs[props.status] || { label: props.status, class: 'bg-base-4 text-text-2', dot: 'bg-text-2' }
)
</script>
