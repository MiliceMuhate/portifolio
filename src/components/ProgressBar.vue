<template>
  <div>
    <div v-if="showLabel" class="flex justify-between items-center mb-1">
      <span class="text-xs text-text-3">Progresso</span>
      <span class="text-xs font-medium" :class="color">{{ value }}%</span>
    </div>
    <div class="h-1.5 bg-base-5 rounded-full overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-500"
        :class="barColor"
        :style="{ width: `${value}%` }"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  showLabel: { type: Boolean, default: true }
})

const color = computed(() => {
  if (props.value >= 80) return 'text-green-400'
  if (props.value >= 40) return 'text-yellow-400'
  return 'text-text-3'
})

const barColor = computed(() => {
  if (props.value >= 80) return 'bg-green-500'
  if (props.value >= 40) return 'bg-yellow-500'
  return 'bg-accent'
})
</script>
