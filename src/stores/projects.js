import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref([])
  const loading = ref(false)

  function sortByUpdatedAtDesc() {
    projects.value.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  }

  async function subscribe() {
    loading.value = true
    projects.value = await apiFetch('/api/projects')
    loading.value = false
  }

  function unsubscribeAll() {
    projects.value = []
  }

  async function add(data) {
    const project = await apiFetch('/api/projects', { method: 'POST', body: data })
    projects.value.unshift(project)
    return project
  }

  async function update(id, data) {
    const project = await apiFetch(`/api/projects/${id}`, { method: 'PATCH', body: data })
    const index = projects.value.findIndex(p => p.id === id)
    if (index !== -1) projects.value[index] = project
    sortByUpdatedAtDesc()
    return project
  }

  async function remove(id) {
    await apiFetch(`/api/projects/${id}`, { method: 'DELETE' })
    projects.value = projects.value.filter(p => p.id !== id)
  }

  function getById(id) {
    return projects.value.find(p => p.id === id)
  }

  return { projects, loading, subscribe, unsubscribeAll, add, update, remove, getById }
})
