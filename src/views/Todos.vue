<template>
  <div class="space-y-5">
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

    <div v-if="lists.length === 0" class="card text-center py-16">
      <div class="text-4xl mb-3">✅</div>
      <p class="text-text-2 font-medium">Nenhuma lista ainda</p>
      <p class="text-text-3 text-sm mt-1">Cria uma lista para organizar as tuas tarefas</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="list in lists" :key="list.id" class="card space-y-3">
        <!-- List header -->
        <div class="flex items-center gap-2">
          <div v-if="editingListId === list.id" class="flex-1 flex gap-2">
            <input
              v-model="editingTitle"
              @keydown.enter="saveListTitle(list.id)"
              @keydown.escape="editingListId = null"
              class="input flex-1 py-1"
              autofocus
            />
            <button @click="saveListTitle(list.id)" class="btn-primary py-1 px-2 text-xs">OK</button>
          </div>
          <h3 v-else class="flex-1 text-text-1 font-semibold text-sm cursor-pointer hover:text-accent transition-colors"
            @click="startEditTitle(list)">
            {{ list.title }}
          </h3>
          <span class="text-xs text-text-3 bg-base-2 px-2 py-0.5 rounded-full shrink-0">
            {{ pendingCount(list) }}/{{ (list.items || []).length }}
          </span>
          <button @click="deleteList(list)" class="text-text-3 hover:text-red-400 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>

        <!-- Progress bar -->
        <div v-if="(list.items || []).length > 0">
          <div class="h-1 bg-base-5 rounded-full overflow-hidden">
            <div
              class="h-full bg-green-500 rounded-full transition-all duration-500"
              :style="{ width: `${completionPercent(list)}%` }"
            />
          </div>
        </div>

        <!-- Items -->
        <div class="space-y-1 max-h-64 overflow-y-auto pr-1">
          <div
            v-for="item in list.items || []"
            :key="item.id"
            class="flex items-start gap-2.5 group py-1"
          >
            <button
              @click="store.toggleItem(list.id, item.id)"
              class="w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-all duration-150"
              :class="item.done ? 'bg-green-500 border-green-500' : 'border-border hover:border-accent'"
            >
              <svg v-if="item.done" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
              </svg>
            </button>
            <span
              class="flex-1 text-sm leading-relaxed transition-colors"
              :class="item.done ? 'text-text-3 line-through' : 'text-text-1'"
            >{{ item.text }}</span>
            <button
              @click="store.removeItem(list.id, item.id)"
              class="text-text-3 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all shrink-0 mt-0.5"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- Add item -->
        <div class="flex gap-2 pt-1 border-t border-border">
          <input
            v-model="newItems[list.id]"
            @keydown.enter="addItem(list.id)"
            class="input flex-1 py-1.5 text-sm"
            placeholder="Nova tarefa..."
          />
          <button
            @click="addItem(list.id)"
            class="btn-ghost py-1.5 px-2"
            :disabled="!(newItems[list.id] || '').trim()"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- New list modal -->
    <div v-if="showNewList" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" @click.self="showNewList = false">
      <div class="bg-base-3 border border-border rounded-2xl w-full max-w-sm p-6 space-y-4">
        <h2 class="text-text-1 font-semibold">Nova lista</h2>
        <div>
          <label class="label">Nome da lista *</label>
          <input
            v-model="newListTitle"
            @keydown.enter="createList"
            class="input"
            placeholder="Ex: Trabalho, Pessoal, Compras..."
            autofocus
          />
        </div>
        <div class="flex gap-3 pt-2">
          <button @click="showNewList = false" class="btn-secondary flex-1 justify-center">Cancelar</button>
          <button @click="createList" class="btn-primary flex-1 justify-center" :disabled="!newListTitle.trim()">Criar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useTodosStore } from '@/stores/todos'

const store = useTodosStore()
const showNewList = ref(false)
const newListTitle = ref('')
const newItems = reactive({})
const editingListId = ref(null)
const editingTitle = ref('')

const lists = computed(() => store.lists)
const totalPending = computed(() =>
  lists.value.reduce((acc, l) => acc + (l.items || []).filter(i => !i.done).length, 0)
)

function pendingCount(list) {
  return (list.items || []).filter(i => !i.done).length
}

function completionPercent(list) {
  const items = list.items || []
  if (!items.length) return 0
  return Math.round((items.filter(i => i.done).length / items.length) * 100)
}

async function createList() {
  if (!newListTitle.value.trim()) return
  await store.addList(newListTitle.value.trim())
  newListTitle.value = ''
  showNewList.value = false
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
</script>
