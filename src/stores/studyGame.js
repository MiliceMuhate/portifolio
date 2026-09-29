import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiFetch } from '@/api/client'

// Jogo de memória do estudo aberto — sob demanda, como stores/tutor.js (sem
// subscribe() global): os cartões crescem sem limite e só interessam ao
// estudo que está aberto em StudyDetail.vue.
export const useStudyGameStore = defineStore('studyGame', () => {
  const studyId = ref(null)
  const game = ref(null)       // { level, levelLabel, chapterId, totalCards, masteredCards, dueCards }
  const cards = ref([])        // cartões da ronda actual
  const loading = ref(false)
  const error = ref(null)
  const warning = ref(null)

  async function startRound(id) {
    studyId.value = id
    loading.value = true
    error.value = null
    warning.value = null
    try {
      const res = await apiFetch(`/api/studies/${id}/game/round`, { method: 'POST' })
      // O leitor pode ter saído para outro estudo enquanto a IA gerava.
      if (studyId.value !== id) return
      game.value = res.game
      cards.value = res.cards
      warning.value = res.warning
    } catch (err) {
      if (studyId.value === id) error.value = err.message
    } finally {
      if (studyId.value === id) loading.value = false
    }
  }

  async function updateGame(id, data) {
    game.value = await apiFetch(`/api/studies/${id}/game`, { method: 'PATCH', body: data })
  }

  async function answer(id, cardId, body) {
    const res = await apiFetch(`/api/studies/${id}/cards/${cardId}/answer`, { method: 'POST', body })
    game.value = res.game
    return res
  }

  async function removeCard(id, cardId) {
    await apiFetch(`/api/studies/${id}/cards/${cardId}`, { method: 'DELETE' })
    cards.value = cards.value.filter(c => c.id !== cardId)
  }

  function clear() {
    studyId.value = null
    game.value = null
    cards.value = []
    loading.value = false
    error.value = null
    warning.value = null
  }

  return { studyId, game, cards, loading, error, warning, startRound, updateGame, answer, removeCard, clear }
})
