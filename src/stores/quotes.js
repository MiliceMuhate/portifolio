import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

export const useQuotesStore = defineStore('quotes', () => {
  const quotes = ref([])
  const loading = ref(false)

  function sortByCreatedAtDesc() {
    quotes.value.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  async function subscribe() {
    loading.value = true
    quotes.value = await apiFetch('/api/quotes')
    loading.value = false
  }

  function unsubscribeAll() {
    quotes.value = []
  }

  async function add(data) {
    const quote = await apiFetch('/api/quotes', { method: 'POST', body: data })
    quotes.value.unshift(quote)
    return quote
  }

  async function update(id, data) {
    const quote = await apiFetch(`/api/quotes/${id}`, { method: 'PATCH', body: data })
    const index = quotes.value.findIndex(q => q.id === id)
    if (index !== -1) quotes.value[index] = quote
    sortByCreatedAtDesc()
    return quote
  }

  async function remove(id) {
    await apiFetch(`/api/quotes/${id}`, { method: 'DELETE' })
    quotes.value = quotes.value.filter(q => q.id !== id)
  }

  return { quotes, loading, subscribe, unsubscribeAll, add, update, remove }
})
