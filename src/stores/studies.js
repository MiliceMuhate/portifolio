import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

export const useStudiesStore = defineStore('studies', () => {
  const studies = ref([])
  const loading = ref(false)

  function sortByUpdatedAtDesc() {
    studies.value.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  }

  async function subscribe() {
    loading.value = true
    studies.value = await apiFetch('/api/studies')
    loading.value = false
  }

  function unsubscribeAll() {
    studies.value = []
  }

  async function add(data) {
    const study = await apiFetch('/api/studies', { method: 'POST', body: data })
    studies.value.unshift(study)
    return study
  }

  async function update(id, data) {
    const study = await apiFetch(`/api/studies/${id}`, { method: 'PATCH', body: data })
    const index = studies.value.findIndex(s => s.id === id)
    if (index !== -1) studies.value[index] = study
    sortByUpdatedAtDesc()
    return study
  }

  async function remove(id) {
    await apiFetch(`/api/studies/${id}`, { method: 'DELETE' })
    studies.value = studies.value.filter(s => s.id !== id)
  }

  function getById(id) {
    return studies.value.find(s => s.id === id)
  }

  return { studies, loading, subscribe, unsubscribeAll, add, update, remove, getById }
})
