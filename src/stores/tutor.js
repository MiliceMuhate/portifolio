import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

export const useTutorStore = defineStore('tutor', () => {
  const messages = ref([])
  const loading = ref(false)
  const error = ref('')

  async function loadMessages(bookId) {
    messages.value = await apiFetch(`/api/books/${bookId}/tutor/messages`)
  }

  function clear() {
    messages.value = []
    error.value = ''
  }

  async function sendMessage(bookId, { content, page, pageText }) {
    const userMessage = {
      id: `local-${Date.now()}`,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    }
    messages.value.push(userMessage)
    loading.value = true
    error.value = ''
    try {
      const reply = await apiFetch(`/api/books/${bookId}/tutor/messages`, {
        method: 'POST',
        body: { content, page, pageText },
      })
      messages.value.push(reply)
    } catch (err) {
      messages.value = messages.value.filter(m => m.id !== userMessage.id)
      error.value = err.message || 'Não foi possível falar com o tutor de IA.'
      throw err
    } finally {
      loading.value = false
    }
  }

  return { messages, loading, error, loadMessages, clear, sendMessage }
})
