import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch, apiUpload } from '@/api/client'

export const useBooksStore = defineStore('books', () => {
  const books = ref([])
  const loading = ref(false)

  function sortByUpdatedAtDesc() {
    books.value.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  }

  async function subscribe() {
    loading.value = true
    books.value = await apiFetch('/api/books')
    loading.value = false
  }

  function unsubscribeAll() {
    books.value = []
  }

  async function add(data) {
    const book = await apiFetch('/api/books', { method: 'POST', body: data })
    books.value.unshift(book)
    return book
  }

  async function update(id, data) {
    const book = await apiFetch(`/api/books/${id}`, { method: 'PATCH', body: data })
    const index = books.value.findIndex(b => b.id === id)
    if (index !== -1) books.value[index] = book
    sortByUpdatedAtDesc()
    return book
  }

  async function remove(id) {
    await apiFetch(`/api/books/${id}`, { method: 'DELETE' })
    books.value = books.value.filter(b => b.id !== id)
  }

  function getById(id) {
    return books.value.find(b => b.id === id)
  }

  async function uploadPdf(id, file) {
    const book = await apiUpload(`/api/books/${id}/pdf`, file)
    const index = books.value.findIndex(b => b.id === id)
    if (index !== -1) books.value[index] = book
    return book
  }

  async function removePdf(id) {
    const book = await apiFetch(`/api/books/${id}/pdf`, { method: 'DELETE' })
    const index = books.value.findIndex(b => b.id === id)
    if (index !== -1) books.value[index] = book
    return book
  }

  return { books, loading, subscribe, unsubscribeAll, add, update, remove, getById, uploadPdf, removePdf }
})
