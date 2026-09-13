import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

// O backend guarda o trecho seleccionado como `selection` (ver
// schemas.py TutorMessageRead), mas o resto do frontend (TutorPanel.vue,
// BookDetail.vue) sempre leu `.excerpt` — nome herdado de quando este
// campo só existia localmente, antes de ser persistido a sério. Sem esta
// normalização, uma mensagem vinda do servidor (reload, ou a resposta de
// answerQuiz) perdia o trecho original de vista mesmo continuando a
// existir na BD.
function normalizeMessage(m) {
  return m.selection && !m.excerpt ? { ...m, excerpt: m.selection } : m
}

export const useTutorStore = defineStore('tutor', () => {
  const messages = ref([])
  const loading = ref(false)
  const error = ref('')

  async function loadMessages(bookId) {
    const rows = await apiFetch(`/api/books/${bookId}/tutor/messages`)
    messages.value = rows.map(normalizeMessage)
  }

  function clear() {
    messages.value = []
    error.value = ''
  }

  async function sendMessage(bookId, { content, page, pageText, excerpt, sessionId, action }) {
    const userMessage = {
      id: `local-${Date.now()}`,
      role: 'user',
      content,
      page,
      // Trecho original seleccionado no documento (só quando a pergunta
      // nasce de uma seleção, ver askAiAboutSelection em BookDetail.vue) —
      // permite à folha de explicação mostrar de que texto se trata, já
      // que `content` pode ser sempre a mesma frase-molde. Tutor v1.5:
      // agora vai também para o backend como `selection` (persistido a
      // sério — antes só existia neste objecto local, perdido a cada
      // reload).
      excerpt,
      sessionId,
      createdAt: new Date().toISOString(),
    }
    messages.value.push(userMessage)
    loading.value = true
    error.value = ''
    try {
      const reply = await apiFetch(`/api/books/${bookId}/tutor/messages`, {
        method: 'POST',
        body: { content, page, pageText, selection: excerpt, sessionId, action },
      })
      messages.value.push(normalizeMessage(reply))
      return reply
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
  async function regenerate(bookId, { content, page, pageText, sessionId }) {
    return apiFetch(`/api/books/${bookId}/tutor/messages`, {
      method: 'POST',
      body: { content, page, pageText, sessionId },
    })
  }

  // Persiste a escolha de um bloco quiz já gravado (ver TutorBlock.vue,
  // TutorPanel.vue `onResponderQuiz`) — sem isto o quiz "esquece-se" a
  // cada reload e volta sempre a pedir resposta. Actualiza também a cópia
  // em `messages`, se essa mensagem ainda estiver carregada aqui (nem
  // sempre está: versões regeneradas só vivem em `chipOverrides`, ver
  // BookDetail.vue).
  async function answerQuiz(bookId, messageId, blockIndex, escolhida) {
    const updated = await apiFetch(`/api/books/${bookId}/tutor/messages/${messageId}/quiz-answer`, {
      method: 'PATCH',
      body: { blockIndex, escolhida },
    })
    const idx = messages.value.findIndex(m => m.id === messageId)
    if (idx !== -1) messages.value[idx] = normalizeMessage(updated)
    return updated
  }

  return { messages, loading, error, loadMessages, clear, sendMessage, regenerate, answerQuiz }
})
