<template>
  <div v-if="project" class="max-w-3xl space-y-6">
    <!-- Header -->
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Voltar
      </button>
      <div class="flex-1 min-w-0">
        <h1 class="text-xl font-bold text-text-1 truncate">{{ form.title || 'Sem nome' }}</h1>
      </div>
      <button @click="confirmDelete" class="btn-ghost text-red-500 hover:text-red-600 hover:bg-red-500/10">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        Eliminar
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Main form -->
      <div class="md:col-span-2 space-y-5">
        <div class="card space-y-4">
          <div>
            <label class="label">Nome do projeto</label>
            <input v-model="form.title" @input="save" class="input text-base font-medium" placeholder="Nome do projeto" />
          </div>
          <div>
            <label class="label">Descrição</label>
            <textarea v-model="form.description" @input="save" class="input resize-none" rows="3" placeholder="Descreve o projeto..." />
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Data de início</label>
              <input v-model="form.startDate" @input="save" type="date" class="input" />
            </div>
            <div>
              <label class="label">URL do repo</label>
              <input v-model="form.repositoryUrl" @input="save" class="input" placeholder="https://github.com/..." />
            </div>
          </div>
          <div>
            <label class="label">URL do deploy</label>
            <input v-model="form.deployUrl" @input="save" class="input" placeholder="https://..." />
          </div>
        </div>

        <!-- Tech Stack -->
        <div class="card space-y-3">
          <h3 class="text-text-1 font-medium text-sm">Tech Stack</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in form.techStack"
              :key="tech"
              class="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-base-5 text-text-1 font-mono"
            >
              {{ tech }}
              <button @click="removeTech(tech)" class="text-text-3 hover:text-red-400 transition-colors ml-0.5">×</button>
            </span>
          </div>
          <div class="flex gap-2">
            <input
              v-model="newTech"
              @keydown.enter.prevent="addTech"
              class="input flex-1"
              placeholder="Ex: Vue.js, Firebase..."
            />
            <button @click="addTech" class="btn-secondary shrink-0">Adicionar</button>
          </div>
        </div>

        <!-- Todo Lists -->
        <div class="card space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-text-1 font-medium text-sm">Listas de tarefas</h3>
            <router-link to="/todos" class="text-accent text-xs hover:text-accent-light transition-colors">Gerir →</router-link>
          </div>
          <div v-if="projectTodos.length === 0" class="text-text-3 text-xs py-2">
            Nenhuma lista associada. Vai a
            <router-link to="/todos" class="text-accent hover:text-accent-light">To-do Lists</router-link>
            e associa este projeto ao criar uma nova lista.
          </div>
          <div v-else class="space-y-2">
            <div v-for="list in projectTodos" :key="list.id" class="rounded-lg bg-base-2 p-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-text-1 text-sm font-medium">{{ list.title }}</span>
                <span class="text-xs" :class="isListComplete(list) ? 'text-green-600' : 'text-text-3'">
                  {{ (list.items || []).filter(i => i.done).length }}/{{ (list.items || []).length }}
                </span>
              </div>
              <div class="h-1 bg-base-5 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-500"
                  :class="isListComplete(list) ? 'bg-green-500' : 'bg-accent'"
                  :style="{ width: `${listPercent(list)}%` }"
                />
              </div>
              <div class="space-y-1 max-h-32 overflow-y-auto">
                <div v-for="item in (list.items || [])" :key="item.id" class="flex items-center gap-2">
                  <button @click="todosStore.toggleItem(list.id, item.id)"
                    class="w-3.5 h-3.5 rounded border shrink-0 flex items-center justify-center transition-all"
                    :class="item.done ? 'bg-green-500 border-green-500' : 'border-border hover:border-accent'"
                  >
                    <svg v-if="item.done" class="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                  </button>
                  <span class="text-xs transition-colors" :class="item.done ? 'text-text-3 line-through' : 'text-text-1'">{{ item.text }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div class="card space-y-3">
          <h3 class="text-text-1 font-medium text-sm">Notas</h3>
          <textarea
            v-model="form.notes"
            @input="save"
            class="input resize-none font-mono text-xs leading-relaxed"
            rows="10"
            placeholder="Anotações, ideias, problemas encontrados, próximos passos..."
          />
        </div>
      </div>

      <!-- Sidebar info -->
      <div class="space-y-4">
        <div class="card space-y-4">
          <div>
            <label class="label">Status</label>
            <select v-model="form.status" @change="save" class="input">
              <option value="nao_iniciado">Não iniciado</option>
              <option value="em_andamento">Em andamento</option>
              <option value="pausado">Pausado</option>
              <option value="concluido">Concluído</option>
            </select>
          </div>
          <div>
            <div class="flex justify-between mb-2">
              <label class="label mb-0">Progresso</label>
              <span class="text-text-1 text-sm font-semibold">{{ form.progress }}%</span>
            </div>
            <input
              v-model.number="form.progress"
              @input="save"
              type="range"
              min="0" max="100"
              class="w-full accent-indigo-500 cursor-pointer"
            />
            <ProgressBar :value="form.progress" :show-label="false" class="mt-2" />
          </div>
        </div>

        <div class="card text-xs text-text-3 space-y-1">
          <p>Criado em {{ formatDate(project.createdAt) }}</p>
          <p>Atualizado {{ formatDate(project.updatedAt) }}</p>
        </div>

        <div v-if="form.deployUrl || form.repositoryUrl" class="card space-y-2">
          <a v-if="form.repositoryUrl" :href="form.repositoryUrl" target="_blank" class="btn-secondary w-full justify-center text-xs">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            Repositório
          </a>
          <a v-if="form.deployUrl" :href="form.deployUrl" target="_blank" class="btn-secondary w-full justify-center text-xs">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Ver online
          </a>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Projeto não encontrado
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProjectsStore } from '@/stores/projects'
import { useTodosStore } from '@/stores/todos'
import ProgressBar from '@/components/ProgressBar.vue'

const route = useRoute()
const router = useRouter()
const store = useProjectsStore()
const todosStore = useTodosStore()
const newTech = ref('')

const projectTodos = computed(() =>
  todosStore.lists.filter(l => l.projectId === route.params.id)
)

function isListComplete(list) {
  const items = list.items || []
  return items.length > 0 && items.every(i => i.done)
}

function listPercent(list) {
  const items = list.items || []
  if (!items.length) return 0
  return Math.round((items.filter(i => i.done).length / items.length) * 100)
}

const project = computed(() => store.getById(route.params.id))

const form = reactive({
  title: '',
  description: '',
  status: 'nao_iniciado',
  progress: 0,
  techStack: [],
  repositoryUrl: '',
  deployUrl: '',
  startDate: '',
  notes: '',
})

watch(project, (p) => {
  if (p) {
    form.title = p.title || ''
    form.description = p.description || ''
    form.status = p.status || 'nao_iniciado'
    form.progress = p.progress || 0
    form.techStack = p.techStack ? [...p.techStack] : []
    form.repositoryUrl = p.repositoryUrl || ''
    form.deployUrl = p.deployUrl || ''
    form.startDate = p.startDate || ''
    form.notes = p.notes || ''
  }
}, { immediate: true })

let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    store.update(route.params.id, {
      title: form.title,
      description: form.description,
      status: form.status,
      progress: form.progress,
      techStack: [...form.techStack],
      repositoryUrl: form.repositoryUrl,
      deployUrl: form.deployUrl,
      startDate: form.startDate,
      notes: form.notes,
    })
  }, 600)
}

function addTech() {
  const t = newTech.value.trim()
  if (t && !form.techStack.includes(t)) {
    form.techStack.push(t)
    save()
  }
  newTech.value = ''
}

function removeTech(tech) {
  form.techStack = form.techStack.filter(t => t !== tech)
  save()
}

async function confirmDelete() {
  if (confirm(`Eliminar "${form.title}"? Esta ação não pode ser desfeita.`)) {
    await store.remove(route.params.id)
    router.push('/projetos')
  }
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
