<template>
  <div class="space-y-5">
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">Estudos</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ studies.length }} matéria{{ studies.length !== 1 ? 's' : '' }}</p>
      </div>
      <button @click="showModal = true" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Nova matéria
      </button>
    </div>

    <div class="flex gap-1 bg-base-2 p-1 rounded-lg w-fit max-w-full overflow-x-auto">
      <button v-for="f in filters" :key="f.value" @click="activeFilter = f.value"
        class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 shrink-0 whitespace-nowrap"
        :class="activeFilter === f.value ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
      >{{ f.label }}</button>
    </div>

    <div v-if="filtered.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">🎓</div>
      <p class="text-text-2 font-medium">Nenhuma matéria aqui</p>
      <p class="text-text-3 text-sm mt-1">Adiciona uma matéria que estás a estudar</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <router-link
        v-for="s in filtered"
        :key="s.id"
        :to="`/estudos/${s.id}`"
        class="card-hover space-y-3"
      >
        <div class="flex items-start justify-between gap-2">
          <h3 class="text-text-1 font-semibold text-sm leading-snug">{{ s.title }}</h3>
          <StatusBadge :status="s.status" />
        </div>

        <p v-if="s.description" class="text-text-2 text-xs line-clamp-2">{{ s.description }}</p>

        <ProgressBar :value="s.progress || 0" />

        <div class="flex items-center gap-3 text-text-3 text-xs">
          <span class="flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
            </svg>
            {{ (s.resources || []).length }} recurso{{ (s.resources || []).length !== 1 ? 's' : '' }}
          </span>
          <span v-if="s.startDate">· Desde {{ s.startDate }}</span>
        </div>
      </router-link>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-sm p-6 space-y-4">
        <h2 class="text-text-1 font-semibold">Nova matéria</h2>
        <div>
          <label class="label">Nome *</label>
          <input v-model="form.title" class="input" placeholder="Ex: Vue.js, Algoritmos, Inglês..." />
        </div>
        <div>
          <label class="label">Descrição</label>
          <textarea v-model="form.description" class="input resize-none" rows="2" placeholder="O que vais aprender?" />
        </div>
        <div>
          <label class="label">Status</label>
          <select v-model="form.status" class="input">
            <option value="nao_iniciado">Não iniciado</option>
            <option value="estudando">Estudando</option>
            <option value="pausado">Pausado</option>
            <option value="concluido">Concluído</option>
          </select>
        </div>
        <div class="flex gap-3 pt-2">
          <button @click="showModal = false" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="createStudy" class="btn-primary flex-1 justify-center" :disabled="!form.title.trim()">Criar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useStudiesStore } from '@/stores/studies'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const store = useStudiesStore()
const activeFilter = ref('all')
const showModal = ref(false)
const form = reactive({ title: '', description: '', status: 'nao_iniciado' })

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'estudando', label: 'Estudando' },
  { value: 'concluido', label: 'Concluídos' },
  { value: 'pausado', label: 'Pausados' },
  { value: 'nao_iniciado', label: 'Não iniciados' },
]

const studies = computed(() => store.studies)
const filtered = computed(() =>
  activeFilter.value === 'all' ? studies.value : studies.value.filter(s => s.status === activeFilter.value)
)

async function createStudy() {
  if (!form.title.trim()) return
  await store.add({
    title: form.title.trim(),
    description: form.description,
    status: form.status,
    progress: 0,
    resources: [],
    chapters: [],
    notes: [],
    startDate: '',
  })
  showModal.value = false
  form.title = ''
  form.description = ''
  form.status = 'nao_iniciado'
}
</script>
