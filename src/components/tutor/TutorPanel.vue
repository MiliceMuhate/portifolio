<template>
  <div
    role="complementary"
    aria-label="Tutor IA"
    class="tutor-sheet flex flex-col h-full"
    style="background: linear-gradient(180deg, #0d6a7c, #09414e)"
    @keydown.esc="$emit('close')"
  >
    <!-- Cabeçalho: cápsula EXPLICAÇÃO + contexto + fechar -->
    <div class="flex items-center gap-2.5 px-5 pt-4 pb-3 shrink-0">
      <span
        class="tutor-pill bg-delvis-teal-mid text-white"
        style="box-shadow: inset 0 0 0 2px rgba(255,255,255,.55)"
      >Explicação</span>
      <span class="font-sans font-medium text-[11.5px] text-delvis-aqua flex-1 min-w-0 truncate">
        {{ offline ? 'Sem ligação ao tutor' : `Página ${currentPage || '—'}` }}
      </span>
      <button
        v-if="pairs.length && !sessionClosing"
        @click="$emit('fechar-sessao')"
        type="button"
        class="tutor-pill bg-white/14 text-white hover:bg-white/24 shrink-0"
      >Fechar sessão</button>
      <button
        ref="closeBtn"
        @click="$emit('close')"
        type="button"
        aria-label="Fechar o tutor de IA"
        class="w-[26px] h-[26px] rounded-full flex items-center justify-center text-white transition-colors shrink-0 active:scale-[.97]"
        style="background: rgba(255,255,255,.14)"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Onboarding do livro: porquê este livro / regime — .claude/tutor/02 §1.
    Expandido enquanto não houver objectivo; depois colapsa a uma linha
    editável (o mesmo padrão de auto-save 600ms que o resto da app). -->
    <div class="px-5 pb-2.5 shrink-0">
      <button
        v-if="learningGoal && !onboardingOpen"
        @click="onboardingOpen = true"
        type="button"
        class="w-full text-left font-sans text-[11px] text-delvis-aqua truncate hover:text-white transition-colors"
      >Objectivo: {{ learningGoal }} · {{ regime === 'avaliacao' ? 'avaliado' : 'por ti' }}<span v-if="examDate"> · até {{ examDate }}</span></button>
      <div v-else class="tutor-block space-y-2">
        <span class="tutor-block-label">Porquê este livro</span>
        <textarea
          v-model="onboardingForm.learningGoal"
          @input="emitOnboarding"
          rows="2"
          class="input resize-none text-xs w-full"
          placeholder="O que queres conseguir com este livro?"
        />
        <div class="flex items-center gap-3 flex-wrap">
          <label class="flex items-center gap-1.5 font-sans text-xs text-delvis-ink">
            <input type="radio" value="auto" v-model="onboardingForm.regime" @change="emitOnboarding" /> Por ti
          </label>
          <label class="flex items-center gap-1.5 font-sans text-xs text-delvis-ink">
            <input type="radio" value="avaliacao" v-model="onboardingForm.regime" @change="emitOnboarding" /> Avaliado
          </label>
          <input
            v-if="onboardingForm.regime === 'avaliacao'"
            type="date"
            v-model="onboardingForm.examDate"
            @change="emitOnboarding"
            class="input text-xs w-auto"
          />
        </div>
        <button
          v-if="learningGoal"
          @click="onboardingOpen = false"
          type="button"
          class="tutor-pill bg-delvis-cyan text-white hover:bg-delvis-cyan-400 !py-1"
        >Fechar</button>
      </div>
    </div>

    <!-- Histórico: botão que abre a lista vertical de conversas anteriores
    deste livro — chips numa fila horizontal ficavam sempre cortados a meio
    (sem indicação de que dava para arrastar), uma lista vertical lê-se
    inteira. -->
    <div v-if="pairs.length" class="px-5 pb-2.5 shrink-0" :class="{ 'opacity-40 pointer-events-none': offline }">
      <button
        @click="historyOpen = !historyOpen"
        type="button"
        class="tutor-pill bg-white/12 text-delvis-tint hover:bg-white/20 inline-flex items-center gap-1.5"
      >
        Histórico
        <span class="font-sans font-semibold text-[10px] bg-white/20 rounded-full px-1.5 py-0.5">{{ pairs.length }}</span>
      </button>
      <div v-if="historyOpen" class="mt-2 rounded-2xl bg-white/10 max-h-48 overflow-y-auto divide-y divide-white/10">
        <button
          v-for="(pair, i) in pairs" :key="pair.question.id"
          @click="selectPair(i)"
          type="button"
          class="w-full text-left px-3 py-2 font-sans text-[12.5px] transition-colors"
          :class="i === activeIndex ? 'bg-white/20 text-white font-semibold' : 'text-delvis-tint hover:bg-white/10'"
        >
          <span class="line-clamp-1">{{ truncate(pair.question.excerpt || pair.question.content, 60) }}</span>
          <span v-if="pair.question.page" class="text-[10.5px] text-delvis-aqua"> · p. {{ pair.question.page }}</span>
        </button>
      </div>
    </div>

    <!-- Corpo: grelha de blocos ou estados vazio/a carregar/erro -->
    <div class="flex-1 min-h-0 overflow-y-auto px-5 pb-3" aria-live="polite">
      <!-- Vazio -->
      <div v-if="!pairs.length && !isActiveLoading" class="tutor-block">
        <span class="tutor-block-label">Explicação</span>
        <p class="font-sans text-[12.5px] text-delvis-mute mb-3">Pergunta o que quiseres sobre esta página.</p>
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="sug in SUGESTOES" :key="sug"
            @click="$emit('ask', sug)"
            type="button"
            class="tutor-pill bg-white text-delvis-cyan border border-delvis-cyan/40 hover:bg-delvis-surface"
          >{{ sug }}</button>
        </div>
      </div>

      <!-- A carregar -->
      <div v-else-if="isActiveLoading" class="grid grid-cols-2 gap-[11px]">
        <div class="tutor-block col-span-2 animate-pulse">
          <span class="tutor-block-label">Resumo</span>
          <div class="space-y-2">
            <div class="h-3 rounded bg-delvis-line/70 w-full"></div>
            <div class="h-3 rounded bg-delvis-line/70 w-2/3"></div>
          </div>
        </div>
        <div class="tutor-block animate-pulse">
          <span class="tutor-block-label">&nbsp;</span>
          <div class="h-3 rounded bg-delvis-line/70 w-full mb-2"></div>
          <div class="h-3 rounded bg-delvis-line/70 w-4/5"></div>
        </div>
      </div>

      <!-- Erro -->
      <div v-else-if="error && activeIndex === pairs.length - 1" class="tutor-block">
        <span class="tutor-block-label !text-delvis-mute">Sem resposta</span>
        <p class="font-sans text-[12.5px] text-delvis-ink mb-3">{{ error }}</p>
        <button @click="retry" type="button" class="tutor-pill bg-delvis-cyan text-white hover:bg-delvis-cyan-400">Tentar de novo</button>
      </div>

      <!-- Blocos da resposta -->
      <template v-else-if="activeBlocks">
        <!-- Trecho original seleccionado, quando a pergunta nasceu de uma
        seleção — sem isto não há como saber depois de que texto se trata,
        já que a pergunta em si é sempre a mesma frase-molde. -->
        <p v-if="activePair.question.excerpt" class="font-sans text-[12px] italic text-delvis-aqua mb-2 line-clamp-2">
          "{{ activePair.question.excerpt }}"
        </p>
        <div class="grid grid-cols-2 gap-[11px]">
          <div
            v-for="(block, i) in activeBlocks.base" :key="i"
            class="min-w-0"
            :class="isWide(block.tipo) ? 'col-span-2' : 'col-span-2 sm:col-span-1'"
          >
            <TutorBlock
              :block="block"
              @ir-pagina="p => $emit('ir-pagina', p)"
              @responder-quiz="escolhida => onResponderQuiz(activeBlocks.base, i, escolhida, activePair.assistant.id)"
            />
          </div>
        </div>

        <!-- Versões extra ("Mais simples"/"Dar exercício") acrescentam-se
        por baixo, cada uma com o seu separador — nunca substituem o que já
        lá estava, para não quebrar o fio de raciocínio a meio da leitura. -->
        <div v-for="(group, gi) in activeBlocks.groups" :key="gi" class="mt-3">
          <div class="flex items-center gap-2 mb-2">
            <div class="h-px flex-1 bg-white/15"></div>
            <span class="font-sans font-bold uppercase tracking-[.18em] text-[10px] text-delvis-aqua shrink-0">{{ group.label }}</span>
            <div class="h-px flex-1 bg-white/15"></div>
          </div>
          <div class="grid grid-cols-2 gap-[11px]">
            <div
              v-for="(block, i) in group.blocks" :key="i"
              class="min-w-0"
              :class="isWide(block.tipo) ? 'col-span-2' : 'col-span-2 sm:col-span-1'"
            >
              <TutorBlock
                :block="block"
                @ir-pagina="p => $emit('ir-pagina', p)"
                @responder-quiz="escolhida => onResponderQuiz(group.blocks, i, escolhida, group.id)"
              />
            </div>
          </div>
        </div>

        <!-- Fecho de sessão (.claude/tutor/02 §5): em vez das acções
        normais, um campo dedicado para o "o que levas daqui" — grava
        pageNotes e fecha a study_session. -->
        <div v-if="sessionClosing && !activeOverride?.loading" class="mt-[11px] space-y-2">
          <textarea
            v-model="takeaway"
            rows="2"
            class="input resize-none text-xs w-full"
            placeholder="Em duas frases, o que levas desta sessão?"
          />
          <button
            @click="concluirSessao"
            type="button"
            class="tutor-pill bg-delvis-cyan text-white hover:bg-delvis-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed"
            :disabled="!takeaway.trim()"
          >Fechar sessão</button>
        </div>

        <!-- Acções sobre a explicação activa: mais uma versão (acrescenta
        por baixo) ou promover tudo a anotação permanente do livro -->
        <div v-else-if="!activeOverride?.loading" class="flex flex-wrap gap-1.5 mt-[11px]">
          <button
            @click="$emit('regenerate', activePair.question, 'simples')"
            type="button"
            class="tutor-pill bg-white/12 text-delvis-tint hover:bg-white/20"
          >Mais simples</button>
          <button
            @click="$emit('regenerate', activePair.question, 'exercicio')"
            type="button"
            class="tutor-pill bg-white/12 text-delvis-tint hover:bg-white/20"
          >Dar exercício</button>
          <button
            @click="$emit('guardar', allActiveBlocks, activePair.question.page, activePair.question.excerpt)"
            type="button"
            class="tutor-pill bg-delvis-cyan text-white hover:bg-delvis-cyan-400"
          >Guardar na margem</button>
        </div>
        <p v-else class="font-sans text-[11.5px] text-delvis-aqua mt-2 italic">A gerar mais conteúdo...</p>
        <p v-if="activeOverride?.error" class="font-sans text-[11.5px] text-red-200 mt-1">{{ activeOverride.error }}</p>
      </template>
    </div>

    <!-- Input -->
    <div class="shrink-0 px-6 pb-[18px] pt-2">
      <div class="flex items-end gap-2 rounded-[999px] px-4 py-2" style="background: rgba(255,255,255,.14)">
        <textarea
          ref="inputEl"
          v-model="draft"
          :disabled="offline"
          rows="1"
          class="flex-1 bg-transparent border-none outline-none resize-none font-sans text-sm text-white placeholder:text-delvis-aqua/70 py-1.5 max-h-24"
          :placeholder="offline ? 'Sem ligação ao tutor' : 'Pergunta ao tutor de IA...'"
          @keydown.enter.exact.prevent="submit"
          @keydown.esc="$emit('close')"
        />
        <button
          @click="submit"
          type="button"
          class="tutor-pill bg-delvis-cyan text-white hover:bg-delvis-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed"
          :disabled="!draft.trim() || offline"
        >Enviar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import TutorBlock from './TutorBlock.vue'

const props = defineProps({
  messages: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  currentPage: { type: Number, default: null },
  offline: { type: Boolean, default: false },
  // Versões regeneradas ("Mais simples"/"Dar exercício") por id da
  // pergunta de origem — ver BookDetail.vue `chipOverrides`. Substituem o
  // conteúdo do chip em vez de criarem um novo (a app não guarda um
  // histórico de versões: cada regeneração troca a anterior).
  overrides: { type: Object, default: () => ({}) },
  // Onboarding do livro — tutor de IA v1.5 (.claude/tutor/02 §1, 12)
  learningGoal: { type: String, default: '' },
  regime: { type: String, default: 'auto' },
  examDate: { type: String, default: '' },
  // Verdadeiro entre clicar em "Fechar sessão" e submeter o "o que levas
  // daqui" — troca as acções normais pelo campo dedicado de fecho.
  sessionClosing: { type: Boolean, default: false },
})
const emit = defineEmits([
  'ask', 'close', 'ir-pagina', 'regenerate', 'guardar',
  'onboarding-update', 'fechar-sessao', 'concluir-sessao', 'responder-quiz',
])

const onboardingOpen = ref(!props.learningGoal)
const onboardingForm = reactive({
  learningGoal: props.learningGoal,
  regime: props.regime,
  examDate: props.examDate,
})
watch(
  () => [props.learningGoal, props.regime, props.examDate],
  ([goal, regime, examDate]) => {
    onboardingForm.learningGoal = goal
    onboardingForm.regime = regime
    onboardingForm.examDate = examDate
  }
)
function emitOnboarding() {
  emit('onboarding-update', { ...onboardingForm })
}

const takeaway = ref('')
function concluirSessao() {
  const text = takeaway.value.trim()
  if (!text) return
  emit('concluir-sessao', text)
  takeaway.value = ''
}

const SUGESTOES = ['Explica isto de forma simples', 'Dá-me um exemplo', 'Faz-me uma pergunta sobre isto']
const WIDE_TYPES = new Set(['resumo', 'codigo', 'quiz'])
function isWide(tipo) {
  return WIDE_TYPES.has(tipo)
}

function truncate(text, max = 26) {
  const t = (text || '').trim()
  return t.length > max ? t.slice(0, max) + '…' : t
}

const draft = ref('')
const lastAsk = ref('')
const activeIndex = ref(-1)
const inputEl = ref(null)

const pairs = computed(() => {
  const result = []
  let current = null
  for (const m of props.messages) {
    if (m.role === 'user') {
      current = { question: m, assistant: null }
      result.push(current)
    } else if (m.role === 'assistant' && current) {
      current.assistant = m
    }
  }
  return result
})

watch(() => pairs.value.length, (n) => { activeIndex.value = n - 1 }, { immediate: true })

const historyOpen = ref(false)
function selectPair(i) {
  activeIndex.value = i
  historyOpen.value = false
}

const isActiveLoading = computed(() => props.loading && activeIndex.value === pairs.value.length - 1)

const activePair = computed(() => pairs.value[activeIndex.value])
const activeOverride = computed(() => {
  const id = activePair.value?.question?.id
  return id ? props.overrides[id] : null
})
// { base, groups } — a explicação original nunca é substituída; cada
// "Mais simples"/"Dar exercício" acrescenta um `group` novo por baixo
// (ver activeOverride.extra, preenchido em BookDetail.vue).
const activeBlocks = computed(() => {
  const a = activePair.value?.assistant
  if (!a) return null
  const base = Array.isArray(a.blocks) && a.blocks.length ? a.blocks : [{ tipo: 'resumo', texto: a.content || '' }]
  const groups = activeOverride.value?.extra || []
  return { base, groups }
})
const allActiveBlocks = computed(() => {
  if (!activeBlocks.value) return []
  return [...activeBlocks.value.base, ...activeBlocks.value.groups.flatMap(g => g.blocks)]
})

// Resposta a um bloco quiz: actualiza o array de blocos já em memória (a
// mesma referência do tutorStore/chipOverrides, para reflectir de imediato
// nesta e em qualquer outra vista que a partilhe) e pede ao componente pai
// para persistir no backend — sem `messageId` (ex: nota antiga sem id
// associado) fica só a actualização local, best-effort.
function onResponderQuiz(blocksArray, blockIndex, escolhida, messageId) {
  if (blocksArray[blockIndex]) blocksArray[blockIndex] = { ...blocksArray[blockIndex], escolhida }
  if (messageId) emit('responder-quiz', { messageId, blockIndex, escolhida })
}

function submit() {
  const text = draft.value.trim()
  if (!text || props.offline) return
  lastAsk.value = text
  draft.value = ''
  emit('ask', text)
}

function retry() {
  if (!lastAsk.value) return
  emit('ask', lastAsk.value)
}

function focusInput() {
  nextTick(() => inputEl.value?.focus())
}
// Exposto para BookDetail.vue: uma pergunta enviada pelo input de texto
// continua a conversa que está visível no ecrã (a mesma página/trecho que
// a originou), não a página onde o leitor possa entretanto ter avançado a
// leitura — ver `sendTutorMessage` em BookDetail.vue.
const activeQuestion = computed(() => activePair.value?.question || null)
defineExpose({ focusInput, activeQuestion })
</script>
