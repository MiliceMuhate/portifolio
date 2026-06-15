<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="section-title text-xl">To-do Lists</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ totalPending }} tarefa{{ totalPending !== 1 ? 's' : '' }} pendente{{ totalPending !== 1 ? 's' : '' }}</p>
      </div>
      <button @click="showNewList = true" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Nova lista
      </button>
    </div>

    <!-- Filter -->
    <div v-if="store.lists.length > 0 && projectsStore.projects.length > 0" class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
      <label class="label mb-0 shrink-0">Filtrar por projeto</label>
      <select v-model="activeFilter" class="input w-full sm:w-56">
        <option value="all">Todos os projetos</option>
        <option v-for="p in projectsStore.projects" :key="p.id" :value="p.id">{{ p.title }}</option>
        <option value="__none__">Sem projeto</option>
      </select>
    </div>

    <!-- Empty state -->
    <div v-if="store.lists.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">✅</div>
      <p class="text-text-2 font-medium">Nenhuma lista ainda</p>
      <p class="text-text-3 text-sm mt-1">Cria uma lista para organizar as tuas tarefas</p>
    </div>

    <!-- Empty state for active filter -->
    <div v-if="activeFilter !== 'all' && visibleActiveGroups.length === 0 && store.lists.length > 0" class="card text-center py-10">
      <p class="text-text-2 font-medium text-sm">Nenhuma lista associada a este projeto</p>
      <p class="text-text-3 text-xs mt-1">Cria uma nova lista e seleciona o projeto, ou altera o projeto de uma lista existente.</p>
    </div>

    <!-- Active groups -->
    <div class="space-y-8">
      <div v-for="group in visibleActiveGroups" :key="group.projectId || '__none__'">
        <!-- Group header -->
        <div class="flex items-center gap-3 mb-3">
          <router-link
            v-if="group.project"
            :to="`/projetos/${group.project.id}`"
            class="text-text-1 text-sm font-semibold hover:text-accent transition-colors"
          >{{ group.project.title }}</router-link>
          <span v-else-if="!group.projectId" class="text-text-2 text-sm font-semibold">Sem projeto</span>
          <span v-else class="text-yellow-400 text-sm font-semibold">ID: {{ group.projectId }}</span>
          <div class="flex-1 h-px bg-border"></div>
          <span class="text-text-3 text-xs shrink-0">{{ group.lists.length }} lista{{ group.lists.length !== 1 ? 's' : '' }}</span>
        </div>

        <!-- Horizontal scroll row -->
        <div class="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1" style="scrollbar-width: thin;">
          <div
            v-for="list in group.lists"
            :key="list.id"
            class="card space-y-3 shrink-0 w-72"
          >
            <!-- Card header -->
            <div class="flex items-center gap-2">
              <div v-if="editingListId === list.id" class="flex-1 flex gap-2">
                <input v-model="editingTitle" @keydown.enter="saveListTitle(list.id)" @keydown.escape="editingListId = null" class="input flex-1 py-1" autofocus />
                <button @click="saveListTitle(list.id)" class="btn-primary py-1 px-2 text-xs">OK</button>
              </div>
              <h3 v-else class="flex-1 text-text-1 font-semibold text-sm cursor-pointer hover:text-accent transition-colors truncate" @click="startEditTitle(list)">
                {{ list.title }}
              </h3>
              <span class="text-xs text-text-3 bg-base-2 px-2 py-0.5 rounded-full shrink-0">
                {{ pendingCount(list) }}/{{ (list.items || []).length }}
              </span>
              <button @click="deleteList(list)" class="text-text-3 hover:text-red-400 transition-colors shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div>

            <!-- Project badge -->
            <div class="flex items-center gap-1.5">
              <svg class="w-3 h-3 text-text-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7a2 2 0 012-2h3.586a1 1 0 01.707.293L10.414 6.4A2 2 0 0011 7h8a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>
              <select
                :value="list.projectId || ''"
                @change="changeListProject(list.id, $event.target.value)"
                class="text-xs bg-transparent border-none outline-none text-text-3 hover:text-text-2 cursor-pointer py-0 leading-none"
              >
                <option value="">Sem projeto</option>
                <option v-for="p in projectsStore.projects" :key="p.id" :value="p.id">{{ p.title }}</option>
              </select>
            </div>

            <!-- Progress bar -->
            <div v-if="(list.items || []).length > 0">
              <div class="h-1 bg-base-5 rounded-full overflow-hidden">
                <div class="h-full bg-green-500 rounded-full transition-all duration-500" :style="{ width: `${completionPercent(list)}%` }" />
              </div>
            </div>

            <!-- Items -->
            <div class="space-y-1 max-h-64 overflow-y-auto pr-1">
              <div v-for="item in list.items || []" :key="item.id" class="flex items-start gap-2.5 group py-1">
                <button
                  @click="store.toggleItem(list.id, item.id)"
                  class="w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-all duration-150"
                  :class="item.done ? 'bg-green-500 border-green-500' : 'border-border hover:border-accent'"
                >
                  <svg v-if="item.done" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                </button>
                <span class="flex-1 text-sm leading-relaxed transition-colors" :class="item.done ? 'text-text-3 line-through' : 'text-text-1'">{{ item.text }}</span>
                <button @click="store.removeItem(list.id, item.id)" class="text-text-3 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all shrink-0 mt-0.5">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
            </div>

            <!-- Add item -->
            <div class="flex gap-2 pt-1 border-t border-border">
              <input v-model="newItems[list.id]" @keydown.enter="addItem(list.id)" class="input flex-1 py-1.5 text-sm" placeholder="Nova tarefa..." />
              <button @click="addItem(list.id)" class="btn-ghost py-1.5 px-2 shrink-0" :disabled="!(newItems[list.id] || '').trim()">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Completed section -->
    <div v-if="visibleCompletedLists.length > 0" class="space-y-4">
      <button @click="showCompleted = !showCompleted" class="flex items-center gap-2 w-full">
        <div class="flex-1 h-px bg-border"></div>
        <span class="text-text-3 text-xs font-medium flex items-center gap-1.5 shrink-0 px-2">
          <svg class="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Concluídas ({{ visibleCompletedLists.length }})
          <svg class="w-3 h-3 transition-transform duration-200" :class="showCompleted ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </span>
        <div class="flex-1 h-px bg-border"></div>
      </button>

      <div v-if="showCompleted" class="space-y-8">
        <div v-for="group in visibleCompletedGroups" :key="group.projectId || '__none__'">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-text-2 text-sm font-semibold">{{ group.project ? group.project.title : 'Sem projeto' }}</span>
            <div class="flex-1 h-px bg-border"></div>
          </div>

          <div class="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1" style="scrollbar-width: thin;">
            <div v-for="list in group.lists" :key="list.id" class="card space-y-3 shrink-0 w-72 opacity-60 hover:opacity-100 transition-opacity border-green-500/20">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <h3 class="flex-1 text-text-2 font-semibold text-sm truncate">{{ list.title }}</h3>
                <span class="text-xs text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full shrink-0">
                  {{ (list.items || []).length }}/{{ (list.items || []).length }}
                </span>
                <button @click="deleteList(list)" class="text-text-3 hover:text-red-400 transition-colors shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
              <div class="h-1 bg-green-500 rounded-full"></div>
              <div class="space-y-1 max-h-40 overflow-y-auto pr-1">
                <div v-for="item in list.items || []" :key="item.id" class="flex items-start gap-2.5 py-0.5">
                  <div class="w-4 h-4 rounded bg-green-500 border-green-500 border mt-0.5 shrink-0 flex items-center justify-center">
                    <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <span class="flex-1 text-sm text-text-3 line-through leading-relaxed">{{ item.text }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- New list modal -->
    <div v-if="showNewList" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="closeModal">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-sm p-6 space-y-4">
        <h2 class="text-text-1 font-semibold">Nova lista</h2>
        <div>
          <label class="label">Nome da lista *</label>
          <input v-model="newListTitle" class="input" placeholder="Ex: Trabalho, Pessoal, Compras..." autofocus />
        </div>
        <div>
          <label class="label">Projeto (opcional)</label>
          <select ref="projectSelectRef" class="input">
            <option value="">Sem projeto</option>
            <option v-for="p in projectsStore.projects" :key="p.id" :value="p.id">{{ p.title }}</option>
          </select>
        </div>
        <div class="flex gap-3 pt-2">
          <button @click="closeModal" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="createList" class="btn-primary flex-1 justify-center" :disabled="!newListTitle.trim()">Criar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useTodosStore } from '@/stores/todos'
import { useProjectsStore } from '@/stores/projects'

const store = useTodosStore()
const projectsStore = useProjectsStore()

const showNewList = ref(false)
const showCompleted = ref(false)
const activeFilter = ref('all') // 'all' = todos, projectId = projeto específico, '__none__' = sem projeto
const newListTitle = ref('')
const newListProjectId = ref('')
const newItems = reactive({})
const editingListId = ref(null)
const editingTitle = ref('')
const projectSelectRef = ref(null)

function isComplete(list) {
  const items = list.items || []
  return items.length > 0 && items.every(i => i.done)
}

const activeLists = computed(() => store.lists.filter(l => !isComplete(l)))
const completedLists = computed(() => store.lists.filter(l => isComplete(l)))

const totalPending = computed(() =>
  store.lists.reduce((acc, l) => acc + (l.items || []).filter(i => !i.done).length, 0)
)

function matchesFilter(list) {
  if (activeFilter.value === 'all') return true
  if (activeFilter.value === '__none__') return !list.projectId
  return list.projectId === activeFilter.value
}

function groupByProject(lists) {
  const map = new Map()
  for (const list of lists) {
    const key = list.projectId || null
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(list)
  }

  const groups = []
  for (const [projectId, projectLists] of map.entries()) {
    if (!projectId) continue
    const project = projectsStore.projects.find(p => p.id === projectId) || null
    groups.push({ projectId, project, lists: [...projectLists].reverse() })
  }
  groups.sort((a, b) => (a.project?.title || '').localeCompare(b.project?.title || ''))
  if (map.has(null)) {
    groups.push({ projectId: null, project: null, lists: [...map.get(null)].reverse() })
  }
  return groups
}

const visibleActiveGroups = computed(() =>
  groupByProject(activeLists.value.filter(matchesFilter))
)

const visibleCompletedLists = computed(() =>
  completedLists.value.filter(matchesFilter)
)

const visibleCompletedGroups = computed(() =>
  groupByProject(visibleCompletedLists.value)
)

function pendingCount(list) {
  return (list.items || []).filter(i => !i.done).length
}

function completionPercent(list) {
  const items = list.items || []
  if (!items.length) return 0
  return Math.round((items.filter(i => i.done).length / items.length) * 100)
}

function closeModal() {
  showNewList.value = false
  newListTitle.value = ''
  newListProjectId.value = ''
}

async function createList() {
  if (!newListTitle.value.trim()) return
  const projectId = projectSelectRef.value?.value || null
  const listId = await store.addList(newListTitle.value.trim())
  if (projectId && listId) {
    await store.updateList(listId, { projectId })
  }
  closeModal()
}

async function addItem(listId) {
  const text = (newItems[listId] || '').trim()
  if (!text) return
  await store.addItem(listId, text)
  newItems[listId] = ''
}

function startEditTitle(list) {
  editingListId.value = list.id
  editingTitle.value = list.title
}

async function saveListTitle(id) {
  if (editingTitle.value.trim()) {
    await store.updateList(id, { title: editingTitle.value.trim() })
  }
  editingListId.value = null
}

async function deleteList(list) {
  if (confirm(`Eliminar a lista "${list.title}"?`)) {
    await store.removeList(list.id)
  }
}

async function changeListProject(listId, projectId) {
  await store.updateList(listId, { projectId: projectId || null })
}
</script>
