<template>
  <div class="space-y-5">
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">Estudos</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ studies.length }} matéria{{ studies.length !== 1 ? 's' : '' }}</p>
      </div>
      <button @click="openCreateModal" class="btn-primary">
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
        class="card-hover relative space-y-3"
      >
        <button
          @click.stop.prevent="toggleMenu(s.id)"
          type="button"
          class="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-base-1/90 hover:bg-base-4 text-text-2 hover:text-text-1"
          :aria-label="`Opções de ${s.title}`"
          :aria-expanded="openMenuId === s.id"
        >⋮</button>
        <div v-if="openMenuId === s.id" class="absolute top-10 right-2 z-20 bg-base-3 border border-border rounded-xl shadow-lg py-1 w-40" @click.stop.prevent>
          <button @click.stop.prevent="openEditModal(s)" class="w-full text-left px-3 py-2 text-sm text-text-1 hover:bg-base-4">Editar detalhes</button>
          <button @click.stop.prevent="removeStudy(s)" class="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-500/10">Eliminar</button>
        </div>
        <div class="flex items-start justify-between gap-2">
          <h3 class="text-text-1 font-semibold text-sm leading-snug pr-7">{{ s.title }}</h3>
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

    <!-- Configuração da matéria fica na listagem; a página da matéria é para estudar. -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="closeModal">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-md p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <h2 class="text-text-1 font-semibold">{{ editingStudy ? 'Editar matéria' : 'Nova matéria' }}</h2>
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
        <div>
          <div class="flex justify-between mb-1"><label class="label mb-0">Progresso</label><span class="text-text-2 text-xs">{{ form.progress }}%</span></div>
          <input v-model.number="form.progress" type="range" min="0" max="100" class="w-full accent-indigo-500" />
        </div>
        <div>
          <label class="label">Data de início</label>
          <input v-model="form.startDate" type="date" class="input" />
        </div>
        <div class="border-t border-border pt-3 space-y-2">
          <label class="label">Recursos</label>
          <div v-for="(resource, index) in form.resources" :key="index" class="flex items-center gap-2 text-sm text-text-2 bg-base-2 rounded-lg p-2">
            <span class="truncate flex-1">{{ resource.title }} · {{ resource.type }}</span>
            <button type="button" @click="form.resources.splice(index, 1)" class="text-red-500 text-xs" :aria-label="`Remover ${resource.title}`">Remover</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input v-model="newResource.title" class="input" placeholder="Título do recurso" aria-label="Título do recurso" />
            <select v-model="newResource.type" class="input" aria-label="Tipo de recurso">
              <option value="artigo">Artigo</option><option value="video">Vídeo</option><option value="curso">Curso</option>
              <option value="livro">Livro</option><option value="documentação">Documentação</option><option value="outro">Outro</option>
            </select>
          </div>
          <div class="flex gap-2">
            <input v-model="newResource.url" class="input flex-1 min-w-0" placeholder="URL (opcional)" aria-label="URL do recurso" />
            <button type="button" @click="addResource" class="btn-secondary" :disabled="!newResource.title.trim()">Adicionar</button>
          </div>
        </div>
        <div class="flex gap-3 pt-2">
          <button @click="closeModal" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="saveStudy" class="btn-primary flex-1 justify-center" :disabled="!form.title.trim() || saving">{{ saving ? 'A guardar...' : (editingStudy ? 'Guardar' : 'Criar') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'
import { useStudiesStore } from '@/stores/studies'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const store = useStudiesStore()
const activeFilter = ref('all')
const showModal = ref(false)
const saving = ref(false)
const editingStudy = ref(null)
const openMenuId = ref(null)
const form = reactive({ title: '', description: '', status: 'nao_iniciado', progress: 0, startDate: '', resources: [] })
const newResource = reactive({ title: '', type: 'artigo', url: '' })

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

function toggleMenu(id) {
  openMenuId.value = openMenuId.value === id ? null : id
}
function onDocumentClick() {
  openMenuId.value = null
}
onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))

function resetForm() {
  Object.assign(form, { title: '', description: '', status: 'nao_iniciado', progress: 0, startDate: '', resources: [] })
  Object.assign(newResource, { title: '', type: 'artigo', url: '' })
}
function openCreateModal() {
  editingStudy.value = null
  resetForm()
  showModal.value = true
}
function openEditModal(study) {
  openMenuId.value = null
  editingStudy.value = study
  Object.assign(form, {
    title: study.title || '', description: study.description || '',
    status: study.status || 'nao_iniciado', progress: study.progress || 0,
    startDate: study.startDate || '',
    resources: JSON.parse(JSON.stringify(study.resources || [])),
  })
  Object.assign(newResource, { title: '', type: 'artigo', url: '' })
  showModal.value = true
}
function closeModal() {
  showModal.value = false
  editingStudy.value = null
  resetForm()
}
function addResource() {
  if (!newResource.title.trim()) return
  form.resources.push({ title: newResource.title.trim(), type: newResource.type, url: newResource.url.trim() })
  Object.assign(newResource, { title: '', type: 'artigo', url: '' })
}

async function saveStudy() {
  if (!form.title.trim()) return
  saving.value = true
  try {
    const payload = {
      title: form.title.trim(), description: form.description.trim(), status: form.status,
      progress: form.progress, startDate: form.startDate,
      resources: JSON.parse(JSON.stringify(form.resources)),
    }
    if (editingStudy.value) await store.update(editingStudy.value.id, payload)
    else await store.add({ ...payload, chapters: [], notes: [] })
    closeModal()
  } catch (err) {
    alert(err.message || 'Não foi possível guardar a matéria')
  } finally {
    saving.value = false
  }
}
async function removeStudy(study) {
  openMenuId.value = null
  if (!confirm(`Eliminar "${study.title}" e as suas anotações?`)) return
  try {
    await store.remove(study.id)
  } catch (err) {
    alert(err.message || 'Não foi possível eliminar a matéria')
  }
}
</script>
