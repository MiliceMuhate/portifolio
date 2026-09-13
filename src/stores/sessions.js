import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

// Sessões de estudo — tutor de IA v1.5 (.claude/tutor/02 §3/§5, 11, 12).
// Sob demanda como stores/tutor.js (não subscribe()/unsubscribeAll()
// globais): uma sessão pertence ao livro aberto de cada vez.
export const useSessionsStore = defineStore('sessions', () => {
  const current = ref(null)
  const loading = ref(false)

  // Retoma a sessão activa (não fechada) deste livro, se existir — chamado
  // ao abrir o livro, para que "Fechar sessão" continue a funcionar depois
  // de um reload (sem isto, `current` ficava sempre `null` até a próxima
  // mensagem, e o botão não tinha nenhuma sessão para fechar).
  async function resume(bookId) {
    current.value = await apiFetch(`/api/books/${bookId}/tutor/session`)
    return current.value
  }

  async function start(bookId, { goal = 'livre', mode = 'leitura_acompanhada', plannedMinutes } = {}) {
    loading.value = true
    try {
      current.value = await apiFetch('/api/sessions', {
        method: 'POST',
        body: { bookId, goal, mode, plannedMinutes },
      })
      return current.value
    } finally {
      loading.value = false
    }
  }

  async function close(sessionId, summary) {
    const closed = await apiFetch(`/api/sessions/${sessionId}`, {
      method: 'PATCH',
      body: { summary },
    })
    if (current.value?.id === sessionId) current.value = null
    return closed
  }

  function clear() {
    current.value = null
  }

  return { current, loading, resume, start, close, clear }
})
