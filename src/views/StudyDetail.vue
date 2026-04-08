<template>
  <div v-if="study" class="max-w-3xl space-y-6">
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Voltar
      </button>
      <h1 class="flex-1 text-xl font-bold text-text-1 truncate">{{ form.title }}</h1>
      <button @click="confirmDelete" class="btn-ghost text-red-400 hover:text-red-300 hover:bg-red-500/10">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        Eliminar
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="md:col-span-2 space-y-5">
        <div class="card space-y-4">
          <div>
            <label class="label">Nome da matéria</label>
            <input v-model="form.title" @input="save" class="input font-medium" placeholder="Nome da matéria" />
          </div>
          <div>
            <label class="label">Descrição</label>
            <textarea v-model="form.description" @input="save" class="input resize-none" rows="2" placeholder="O que estás a estudar?" />
          </div>
          <div>
            <label class="label">Data de início</label>
            <input v-model="form.startDate" @input="save" type="date" class="input w-40" />
          </div>
        </div>

        <!-- Resources -->
        <div class="card space-y-3">
          <h3 class="text-text-1 font-medium text-sm">Recursos</h3>
          <div v-if="form.resources.length === 0" class="text-text-3 text-xs py-2">
            Nenhum recurso adicionado
          </div>
          <div v-else class="space-y-2">
            <div v-for="(r, i) in form.resources" :key="i"
              class="flex items-center gap-3 p-2.5 rounded-lg bg-base-2 group"
            >
              <span class="text-base shrink-0">{{ resourceIcon(r.type) }}</span>
              <div class="flex-1 min-w-0">
                <p class="text-text-1 text-sm truncate">{{ r.title }}</p>
                <a v-if="r.url" :href="r.url" target="_blank" class="text-accent text-xs hover:text-accent-light truncate block">
                  {{ r.url }}
                </a>
              </div>
              <span class="text-text-3 text-xs shrink-0">{{ r.type }}</span>
              <button @click="removeResource(i)" class="text-text-3 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all ml-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <!-- Add resource form -->
          <div class="border-t border-border pt-3 space-y-2">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="label text-xs">Título</label>
                <input v-model="newResource.title" class="input" placeholder="Nome do recurso" />
              </div>
              <div>
                <label class="label text-xs">Tipo</label>
                <select v-model="newResource.type" class="input">
                  <option value="artigo">Artigo</option>
                  <option value="video">Vídeo</option>
                  <option value="curso">Curso</option>
                  <option value="livro">Livro</option>
                  <option value="documentação">Documentação</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
            </div>
            <div class="flex gap-2">
              <input v-model="newResource.url" class="input flex-1" placeholder="URL (opcional)" />
              <button @click="addResource" class="btn-secondary shrink-0" :disabled="!newResource.title.trim()">
                Adicionar
              </button>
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
            placeholder="Resumos, conceitos importantes, dúvidas, exercícios..."
          />
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-4">
        <div class="card space-y-4">
          <div>
            <label class="label">Status</label>
            <select v-model="form.status" @change="save" class="input">
              <option value="nao_iniciado">Não iniciado</option>
              <option value="estudando">Estudando</option>
              <option value="pausado">Pausado</option>
              <option value="concluido">Concluído</option>
            </select>
          </div>
          <div>
            <div class="flex justify-between mb-2">
              <label class="label mb-0">Progresso</label>
              <span class="text-text-1 text-sm font-semibold">{{ form.progress }}%</span>
            </div>
            <input v-model.number="form.progress" @input="save" type="range" min="0" max="100"
              class="w-full accent-indigo-500 cursor-pointer" />
            <ProgressBar :value="form.progress" :show-label="false" class="mt-2" />
          </div>
        </div>

        <div class="card text-xs text-text-3 space-y-1">
          <p>{{ (form.resources || []).length }} recurso{{ form.resources.length !== 1 ? 's' : '' }}</p>
          <p>Criado em {{ formatDate(study.createdAt) }}</p>
          <p>Atualizado {{ formatDate(study.updatedAt) }}</p>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Matéria não encontrada
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStudiesStore } from '@/stores/studies'
import ProgressBar from '@/components/ProgressBar.vue'

const route = useRoute()
const router = useRouter()
const store = useStudiesStore()

const study = computed(() => store.getById(route.params.id))

const form = reactive({
  title: '', description: '', status: 'nao_iniciado',
  progress: 0, resources: [], notes: '', startDate: ''
})

const newResource = reactive({ title: '', type: 'artigo', url: '' })

watch(study, (s) => {
  if (s) {
    form.title = s.title || ''
    form.description = s.description || ''
    form.status = s.status || 'nao_iniciado'
    form.progress = s.progress || 0
    form.resources = s.resources ? JSON.parse(JSON.stringify(s.resources)) : []
    form.notes = s.notes || ''
    form.startDate = s.startDate || ''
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
      resources: JSON.parse(JSON.stringify(form.resources)),
      notes: form.notes,
      startDate: form.startDate,
    })
  }, 600)
}

function addResource() {
  if (!newResource.title.trim()) return
  form.resources.push({ ...newResource })
  newResource.title = ''
  newResource.url = ''
  newResource.type = 'artigo'
  save()
}

function removeResource(i) {
  form.resources.splice(i, 1)
  save()
}

function resourceIcon(type) {
  const icons = {
    artigo: '📄', video: '🎬', curso: '🎓', livro: '📚',
    'documentação': '📖', outro: '🔗'
  }
  return icons[type] || '🔗'
}

async function confirmDelete() {
  if (confirm(`Eliminar "${form.title}"?`)) {
    await store.remove(route.params.id)
    router.push('/estudos')
  }
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
