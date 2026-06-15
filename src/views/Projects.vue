<template>
  <div class="space-y-5">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">Projetos</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ projects.length }} projeto{{ projects.length !== 1 ? 's' : '' }}</p>
      </div>
      <button @click="showModal = true" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Novo projeto
      </button>
    </div>

    <!-- Filter tabs -->
    <div class="flex gap-1 bg-base-2 p-1 rounded-lg w-fit max-w-full overflow-x-auto">
      <button
        v-for="f in filters"
        :key="f.value"
        @click="activeFilter = f.value"
        class="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 shrink-0 whitespace-nowrap"
        :class="activeFilter === f.value ? 'bg-base-4 text-text-1' : 'text-text-3 hover:text-text-2'"
      >{{ f.label }}</button>
    </div>

    <!-- Empty state -->
    <div v-if="filtered.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">💻</div>
      <p class="text-text-2 font-medium">Nenhum projeto aqui</p>
      <p class="text-text-3 text-sm mt-1">Clica em "Novo projeto" para começar</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <router-link
        v-for="p in filtered"
        :key="p.id"
        :to="`/projetos/${p.id}`"
        class="card-hover space-y-3"
      >
        <div class="flex items-start justify-between gap-2">
          <h3 class="text-text-1 font-semibold text-sm leading-snug">{{ p.title }}</h3>
          <StatusBadge :status="p.status" class="shrink-0" />
        </div>

        <p v-if="p.description" class="text-text-2 text-xs line-clamp-2">{{ p.description }}</p>

        <ProgressBar :value="p.progress || 0" />

        <div v-if="p.techStack && p.techStack.length" class="flex flex-wrap gap-1">
          <span
            v-for="tech in p.techStack.slice(0, 4)"
            :key="tech"
            class="text-xs px-2 py-0.5 rounded-md bg-base-5 text-text-2 font-mono"
          >{{ tech }}</span>
          <span v-if="p.techStack.length > 4" class="text-xs px-2 py-0.5 rounded-md bg-base-5 text-text-3">
            +{{ p.techStack.length - 4 }}
          </span>
        </div>
      </router-link>
    </div>

    <!-- New project modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-md p-6 space-y-4">
        <h2 class="text-text-1 font-semibold">Novo projeto</h2>
        <div>
          <label class="label">Nome *</label>
          <input v-model="form.title" class="input" placeholder="Nome do projeto" />
        </div>
        <div>
          <label class="label">Descrição</label>
          <textarea v-model="form.description" class="input resize-none" rows="2" placeholder="Breve descrição..." />
        </div>
        <div>
          <label class="label">Status</label>
          <select v-model="form.status" class="input">
            <option value="nao_iniciado">Não iniciado</option>
            <option value="em_andamento">Em andamento</option>
            <option value="pausado">Pausado</option>
            <option value="concluido">Concluído</option>
          </select>
        </div>
        <div class="flex gap-3 pt-2">
          <button @click="showModal = false" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="createProject" class="btn-primary flex-1 justify-center" :disabled="!form.title.trim()">Criar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectsStore } from '@/stores/projects'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const router = useRouter()
const store = useProjectsStore()
const activeFilter = ref('all')
const showModal = ref(false)
const form = reactive({ title: '', description: '', status: 'nao_iniciado' })

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'em_andamento', label: 'Em andamento' },
  { value: 'concluido', label: 'Concluídos' },
  { value: 'pausado', label: 'Pausados' },
  { value: 'nao_iniciado', label: 'Não iniciados' },
]

const projects = computed(() => store.projects)
const filtered = computed(() =>
  activeFilter.value === 'all' ? projects.value : projects.value.filter(p => p.status === activeFilter.value)
)

async function createProject() {
  if (!form.title.trim()) return
  const ref_ = await store.add({
    title: form.title.trim(),
    description: form.description,
    status: form.status,
    progress: 0,
    techStack: [],
    notes: '',
  })
  showModal.value = false
  form.title = ''
  form.description = ''
  form.status = 'nao_iniciado'
}
</script>
