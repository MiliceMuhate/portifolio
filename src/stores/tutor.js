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

  async function sendMessage(bookId, { content, page, pageText, excerpt }) {
    const userMessage = {
      id: `local-${Date.now()}`,
      role: 'user',
      content,
      page,
      // Trecho original seleccionado no documento (só quando a pergunta
      // nasce de uma seleção, ver askAiAboutSelection em BookDetail.vue) —
      // permite à folha de explicação mostrar de que texto se trata,
      // já que `content` é sempre a mesma frase-molde ("Explica isto,
      // por favor: ...") e não distingue perguntas entre si.
      excerpt,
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

  // Pede uma nova versão de uma explicação já existente (ex: "Mais
  // simples", "Dar exercício") sem a acrescentar a `messages` — o backend
  // grava-a na mesma (conta para o histórico de conversa de perguntas
  // futuras), mas no cliente ela substitui o conteúdo do chip de origem em
  // vez de criar um chip novo (ver TutorPanel.vue `overrides`).
  async function regenerate(bookId, { content, page, pageText }) {
    return apiFetch(`/api/books/${bookId}/tutor/messages`, {
      method: 'POST',
      body: { content, page, pageText },
    })
  }

  return { messages, loading, error, loadMessages, clear, sendMessage, regenerate }
})
