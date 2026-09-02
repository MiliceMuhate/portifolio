import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

export const useTodosStore = defineStore('todos', () => {
  const lists = ref([])
  const loading = ref(false)

  function sortByCreatedAtAsc() {
    lists.value.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  }

  async function subscribe() {
    loading.value = true
    lists.value = await apiFetch('/api/todos')
    loading.value = false
  }

  function unsubscribeAll() {
    lists.value = []
  }

  async function addList(title) {
    const list = await apiFetch('/api/todos', { method: 'POST', body: { title } })
    lists.value.push(list)
    return list.id
  }

  async function updateList(id, data) {
    const list = await apiFetch(`/api/todos/${id}`, { method: 'PATCH', body: data })
    const index = lists.value.findIndex(l => l.id === id)
    if (index !== -1) lists.value[index] = list
    sortByCreatedAtAsc()
  }

  async function removeList(id) {
    await apiFetch(`/api/todos/${id}`, { method: 'DELETE' })
    lists.value = lists.value.filter(l => l.id !== id)
  }

  async function addItem(listId, text) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = [...(list.items || []), {
      id: Date.now().toString(),
      text,
      done: false,
      createdAt: new Date().toISOString()
    }]
    await updateList(listId, { items })
  }

  async function toggleItem(listId, itemId) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = list.items.map(i =>
      i.id === itemId ? { ...i, done: !i.done } : i
    )
    await updateList(listId, { items })
  }

  async function removeItem(listId, itemId) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = list.items.filter(i => i.id !== itemId)
    await updateList(listId, { items })
  }

  return {
    lists, loading, subscribe, unsubscribeAll,
    addList, updateList, removeList, addItem, toggleItem, removeItem
  }
})
