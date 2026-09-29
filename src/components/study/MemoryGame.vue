<template>
  <div class="card space-y-4">
    <!-- Cabeçalho: título, nível e capítulo -->
    <div class="flex flex-wrap items-center gap-3">
      <div class="flex-1 min-w-0">
        <h3 class="font-display text-text-1 text-sm tracking-wide uppercase">Jogo de memória</h3>
        <p v-if="gameStore.game" class="text-text-3 text-xs mt-0.5">
          {{ gameStore.game.totalCards }} cart{{ gameStore.game.totalCards === 1 ? 'ão' : 'ões' }}
          · {{ gameStore.game.masteredCards }} dominado{{ gameStore.game.masteredCards === 1 ? '' : 's' }}
          <template v-if="gameStore.game.dueCards"> · {{ gameStore.game.dueCards }} para rever</template>
        </p>
      </div>
      <select
        v-if="study.chapters.length"
        :value="chapterValue"
        @change="changeChapter($event.target.value)"
        :disabled="gameStore.loading"
        class="input w-auto text-xs py-1.5"
        aria-label="Capítulo"
      >
        <option value="">Todos os capítulos</option>
        <option v-for="ch in study.chapters" :key="ch.id" :value="ch.id">{{ ch.title || '(sem título)' }}</option>
      </select>
      <select
        v-if="gameStore.game"
        :value="gameStore.game.level"
        @change="changeLevel(Number($event.target.value))"
        :disabled="gameStore.loading"
        class="input w-auto text-xs py-1.5"
        aria-label="Nível"
      >
        <option v-for="l in LEVELS" :key="l.value" :value="l.value">Nível {{ l.value }} · {{ l.label }}</option>
      </select>
    </div>

    <!-- A preparar ronda -->
    <div v-if="gameStore.loading" class="py-10 text-center space-y-2">
      <div class="w-6 h-6 mx-auto rounded-full border-2 border-accent/30 border-t-accent animate-spin"></div>
      <p class="text-text-2 text-sm">A preparar a ronda…</p>
      <p class="text-text-3 text-xs">Se faltarem cartões, a IA gera novos sobre este tema e nível.</p>
    </div>

    <!-- Erro -->
    <div v-else-if="gameStore.error" class="py-8 text-center space-y-3">
      <p class="text-red-600 text-sm">{{ gameStore.error }}</p>
      <button @click="newRound" class="btn-secondary text-xs py-1.5">Tentar de novo</button>
    </div>

    <!-- Fim da ronda -->
    <div v-else-if="finished" class="py-6 text-center space-y-3">
      <p class="font-display text-3xl text-text-1">{{ score }}/{{ results.length }}</p>
      <p class="text-text-2 text-sm">{{ finishMessage }}</p>
      <p v-if="levelChange" class="text-sm font-medium" :class="levelChange === 'subiu' ? 'text-green-600' : 'text-text-2'">
        {{ levelChange === 'subiu'
          ? `Subiste para o nível ${gameStore.game.level} · ${gameStore.game.levelLabel}.`
          : `Voltaste ao nível ${gameStore.game.level} · ${gameStore.game.levelLabel} para consolidar.` }}
      </p>
      <button @click="newRound" class="btn-primary text-xs py-1.5">Nova ronda</button>
    </div>

    <!-- Cartão actual -->
    <div v-else-if="current" class="space-y-4">
      <p v-if="gameStore.warning" class="text-xs text-yellow-700 bg-yellow-100 rounded-lg px-3 py-2">{{ gameStore.warning }}</p>

      <div class="flex items-center gap-2">
        <div class="flex gap-1 flex-1">
          <span
            v-for="(c, i) in gameStore.cards" :key="c.id"
            class="h-1.5 flex-1 rounded-full transition-colors"
            :class="dotClass(i)"
          ></span>
        </div>
        <span class="text-text-3 text-xs shrink-0">{{ index + 1 }} de {{ gameStore.cards.length }}</span>
      </div>

      <div class="rounded-2xl bg-base-2 border border-border p-5 space-y-4">
        <div class="flex items-center gap-2">
          <span class="text-[10px] px-2 py-1 rounded-md font-medium leading-none uppercase tracking-wide"
            :class="current.kind === 'flashcard' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'"
          >{{ current.kind === 'flashcard' ? 'Flashcard' : 'Escolha múltipla' }}</span>
          <span class="text-[10px] px-2 py-1 rounded-md font-medium leading-none uppercase tracking-wide"
            :class="current.timesSeen ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'"
          >{{ current.timesSeen ? 'Revisão' : 'Novo' }}</span>
        </div>

        <p class="text-text-1 text-base font-medium leading-relaxed whitespace-pre-wrap">{{ current.front }}</p>

        <!-- Flashcard -->
        <template v-if="current.kind === 'flashcard'">
          <button v-if="!revealed" @click="revealed = true" class="btn-secondary w-full justify-center">
            Mostrar resposta
          </button>
          <div v-else class="space-y-3">
            <div class="border-t border-border pt-3">
              <p class="text-text-1 text-sm leading-relaxed whitespace-pre-wrap">{{ current.back }}</p>
              <p v-if="current.explanation" class="text-text-2 text-xs leading-relaxed mt-2">{{ current.explanation }}</p>
            </div>
            <div v-if="answered === null" class="grid grid-cols-2 gap-2">
              <button @click="answerFlashcard(false)" :disabled="submitting" class="btn-secondary justify-center">Não sabia</button>
              <button @click="answerFlashcard(true)" :disabled="submitting" class="btn-primary justify-center">Sabia</button>
            </div>
          </div>
        </template>

        <!-- Escolha múltipla -->
        <template v-else>
          <div class="space-y-2">
            <button
              v-for="(opt, i) in current.options" :key="i"
              @click="answerChoice(i)"
              :disabled="answered !== null || submitting"
              class="w-full text-left text-sm px-4 py-3 rounded-xl border transition-colors"
              :class="optionClass(i)"
            >{{ opt }}</button>
          </div>
          <p v-if="answered !== null && current.explanation" class="text-text-2 text-xs leading-relaxed">
            {{ current.explanation }}
          </p>
        </template>
      </div>

      <div class="flex items-center justify-between">
        <button @click="removeCurrent" class="text-text-3 hover:text-red-500 text-xs transition-colors">
          Remover este cartão
        </button>
        <button v-if="answered !== null" @click="next" :disabled="submitting" class="btn-primary text-xs py-1.5">
          {{ index + 1 < gameStore.cards.length ? 'Seguinte' : 'Ver resultado' }}
        </button>
      </div>
    </div>

    <!-- Sem cartões -->
    <div v-else class="py-8 text-center space-y-3">
      <p class="text-text-2 text-sm">Ainda não há cartões para esta ronda.</p>
      <button @click="newRound" class="btn-secondary text-xs py-1.5">Gerar cartões</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { useStudyGameStore } from '@/stores/studyGame'

const props = defineProps({
  study: { type: Object, required: true },
})

// Espelha app/study_game.LEVELS (Bloom) — só os nomes; a descrição que
// orienta a IA vive no backend.
const LEVELS = [
  { value: 1, label: 'Iniciante' },
  { value: 2, label: 'Básico' },
  { value: 3, label: 'Intermédio' },
  { value: 4, label: 'Avançado' },
  { value: 5, label: 'Especialista' },
]

const gameStore = useStudyGameStore()

const index = ref(0)
const revealed = ref(false)
const answered = ref(null)     // null | índice escolhido (escolha múltipla) | true/false (flashcard)
const submitting = ref(false)
const results = ref([])        // [bool] por cartão respondido nesta ronda
const levelChange = ref(null)

const current = computed(() => gameStore.cards[index.value] || null)
const finished = computed(() => gameStore.cards.length > 0 && results.value.length >= gameStore.cards.length && answered.value === null)
const score = computed(() => results.value.filter(Boolean).length)
const chapterValue = computed(() => gameStore.game?.chapterId ?? '')

const finishMessage = computed(() => {
  const ratio = results.value.length ? score.value / results.value.length : 0
  if (ratio === 1) return 'Tudo certo. Os cartões voltam mais tarde, com intervalos cada vez maiores.'
  if (ratio >= 0.6) return 'Bom trabalho. O que falhaste volta daqui a pouco para rever.'
  return 'Os cartões que falhaste voltam em breve — é a repetição que fixa.'
})

function resetRound() {
  index.value = 0
  revealed.value = false
  answered.value = null
  results.value = []
  levelChange.value = null
}

async function newRound() {
  resetRound()
  await gameStore.startRound(props.study.id)
}

watch(() => props.study.id, (id) => {
  gameStore.clear()
  if (id) newRound()
}, { immediate: true })

onUnmounted(() => gameStore.clear())

async function submit(body, localCorrect) {
  submitting.value = true
  try {
    const res = await gameStore.answer(props.study.id, current.value.id, body)
    results.value.push(res.correct)
    if (res.levelChange) levelChange.value = res.levelChange
  } catch (err) {
    // Falha a gravar: conta localmente para a ronda continuar.
    results.value.push(localCorrect)
    gameStore.warning = `Não foi possível guardar a resposta (${err.message}).`
  } finally {
    submitting.value = false
  }
}

function answerChoice(i) {
  if (answered.value !== null) return
  answered.value = i
  submit({ choice: i }, i === current.value.correctIndex)
}

function answerFlashcard(knew) {
  answered.value = knew
  submit({ correct: knew }, knew)
}

function next() {
  answered.value = null
  revealed.value = false
  index.value++
}

async function removeCurrent() {
  if (!confirm('Remover este cartão? Não volta a aparecer.')) return
  const card = current.value
  // Se já foi respondido, a resposta desta ronda deixa de contar.
  if (answered.value !== null) results.value.pop()
  answered.value = null
  revealed.value = false
  await gameStore.removeCard(props.study.id, card.id)
}

async function changeChapter(chapterId) {
  await gameStore.updateGame(props.study.id, { chapterId })
  newRound()
}

async function changeLevel(level) {
  await gameStore.updateGame(props.study.id, { level })
  newRound()
}

function dotClass(i) {
  if (i < results.value.length) return results.value[i] ? 'bg-green-500' : 'bg-red-400'
  if (i === index.value) return 'bg-accent'
  return 'bg-base-5'
}

function optionClass(i) {
  if (answered.value === null) return 'bg-base-3 border-border hover:border-accent hover:bg-base-4 text-text-1'
  if (i === current.value.correctIndex) return 'bg-green-100 border-green-500 text-green-700'
  if (i === answered.value) return 'bg-red-100 border-red-400 text-red-700'
  return 'bg-base-3 border-border text-text-3'
}
</script>
