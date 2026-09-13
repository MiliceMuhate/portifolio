<template>
  <!-- Resumo: sempre o bloco de abertura, frase-resumo em destaque -->
  <div v-if="block.tipo === 'resumo'" class="tutor-block">
    <span class="tutor-block-label">Resumo</span>
    <p class="font-sans font-semibold text-[14.5px] leading-[1.5] text-delvis-ink">{{ block.texto }}</p>
  </div>

  <!-- Lista / escada: pares chave-valor -->
  <div v-else-if="block.tipo === 'lista' || block.tipo === 'escada'" class="tutor-block">
    <span class="tutor-block-label">{{ block.tipo === 'escada' ? 'Passo a passo' : 'Pontos-chave' }}</span>
    <dl class="space-y-2.5">
      <div v-for="(item, i) in block.itens" :key="i">
        <dt class="font-display font-semibold text-[11px] uppercase tracking-wide text-delvis-teal">{{ item.chave }}</dt>
        <dd class="font-sans font-medium text-[12.5px] leading-[1.6] text-delvis-ink break-words">{{ item.valor }}</dd>
      </div>
    </dl>
  </div>

  <!-- Analogia -->
  <div v-else-if="block.tipo === 'analogia'" class="tutor-block">
    <span class="tutor-block-label">Analogia</span>
    <p class="font-sans font-medium text-[12.5px] leading-[1.6] text-delvis-ink">{{ block.texto }}</p>
  </div>

  <!-- Código: cartão escuro, Copiar / Correr -->
  <div v-else-if="block.tipo === 'codigo'" class="rounded-[20px] p-4 bg-delvis-ink border" style="border-color: rgba(124,198,212,.45)">
    <div class="flex items-center justify-between mb-2">
      <span class="tutor-block-label !text-delvis-cyan-400 !mb-0">Código{{ block.linguagem ? ` · ${block.linguagem}` : '' }}</span>
      <div class="flex items-center gap-1.5">
        <button @click="copyCode" class="tutor-pill bg-white/15 text-delvis-tint hover:bg-white/25 !py-1">
          {{ copied ? 'Copiado' : 'Copiar' }}
        </button>
        <button
          class="tutor-pill bg-delvis-cyan/40 text-delvis-tint !py-1 opacity-50 cursor-not-allowed"
          disabled
          title="Sem sandbox de execução disponível nesta versão."
        >Correr</button>
      </div>
    </div>
    <pre class="overflow-x-auto text-[12px] leading-[1.75] font-mono text-delvis-tint"><code>{{ block.fonte }}</code></pre>
  </div>

  <!-- Quiz: sempre o último bloco, opcional -->
  <div v-else-if="block.tipo === 'quiz'" class="rounded-[20px] p-4 bg-delvis-teal-mid" style="box-shadow: inset 0 0 0 2px rgba(255,255,255,.55)">
    <span class="tutor-block-label !text-white/80 !mb-2">Testa-te</span>
    <p class="font-sans font-semibold text-[13px] text-white mb-3">{{ block.pergunta }}</p>
    <div class="flex flex-wrap gap-1.5 mb-2">
      <button
        v-for="(opcao, i) in block.opcoes" :key="i"
        @click="escolher(i)"
        type="button"
        class="tutor-pill"
        :class="escolhida === i ? 'bg-white text-delvis-teal' : 'bg-white/18 text-white hover:bg-white/28'"
      >{{ opcao }}</button>
    </div>
    <p v-if="escolhida !== null" class="font-sans text-xs font-medium text-white" aria-live="polite">
      {{ escolhida === block.correta ? 'Certo.' : `Não é essa — a resposta certa é "${block.opcoes[block.correta]}".` }}
    </p>
  </div>

  <!-- Referências: páginas do livro para ler mais -->
  <div v-else-if="block.tipo === 'referencias'" class="tutor-block">
    <span class="tutor-block-label">Referências</span>
    <ul class="space-y-1">
      <li v-for="(item, i) in block.itens" :key="i">
        <button
          @click="$emit('ir-pagina', item.page ?? item.pagina)"
          type="button"
          class="font-sans text-xs font-medium text-delvis-teal hover:text-delvis-cyan underline underline-offset-2"
        >Pág. {{ item.page ?? item.pagina }}{{ item.titulo ? ` · ${item.titulo}` : '' }}</button>
      </li>
    </ul>
  </div>

  <!-- Pergunta: o passo do turno — a resposta vem pelo input normal, não aqui -->
  <div v-else-if="block.tipo === 'pergunta'" class="rounded-[20px] p-4 bg-delvis-teal-mid" style="box-shadow: inset 0 0 0 2px rgba(255,255,255,.55)">
    <span class="tutor-block-label !text-white/80 !mb-2">Pergunta</span>
    <p class="font-sans font-semibold text-[13px] text-white">{{ block.texto }}</p>
    <button
      v-if="block.dica && !dicaVisivel"
      @click="dicaVisivel = true"
      type="button"
      class="tutor-pill bg-white/18 text-white hover:bg-white/28 mt-2.5"
    >Ver dica</button>
    <p v-if="dicaVisivel" class="font-sans text-xs text-white/90 italic mt-2">{{ block.dica }}</p>
  </div>

  <!-- Feedback: as três partes obrigatórias (certo / falta / próximo) -->
  <div v-else-if="block.tipo === 'feedback'" class="tutor-block">
    <span class="tutor-block-label" :class="feedbackLabelClass">{{ feedbackLabel }}</span>
    <dl class="space-y-2">
      <div>
        <dt class="font-display font-semibold text-[10px] uppercase tracking-wide text-delvis-mute">Certo</dt>
        <dd class="font-sans text-[12.5px] leading-[1.6] text-delvis-ink">{{ block.certo }}</dd>
      </div>
      <div v-if="block.falta">
        <dt class="font-display font-semibold text-[10px] uppercase tracking-wide text-delvis-mute">Falta</dt>
        <dd class="font-sans text-[12.5px] leading-[1.6] text-delvis-ink">{{ block.falta }}</dd>
      </div>
      <div v-if="block.proximo">
        <dt class="font-display font-semibold text-[10px] uppercase tracking-wide text-delvis-mute">A seguir</dt>
        <dd class="font-sans text-[12.5px] leading-[1.6] text-delvis-ink">{{ block.proximo }}</dd>
      </div>
    </dl>
  </div>

  <!-- Citação: passagem-âncora do turno, clicável para ir à página -->
  <div v-else-if="block.tipo === 'citacao'" class="tutor-block">
    <span class="tutor-block-label">Citação</span>
    <p class="font-sans italic text-[12.5px] leading-[1.6] text-delvis-ink">"{{ block.excerto }}"</p>
    <div class="flex items-center gap-2 mt-1.5">
      <button
        @click="$emit('ir-pagina', block.page)"
        type="button"
        class="font-sans text-xs font-medium text-delvis-teal hover:text-delvis-cyan underline underline-offset-2"
      >Pág. {{ block.page }}</button>
      <span v-if="block.comentario" class="font-sans text-xs text-delvis-mute">— {{ block.comentario }}</span>
    </div>
  </div>

  <!-- Tipos desconhecidos são ignorados (o renderer não deve rebentar) -->
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
})
const emit = defineEmits(['ir-pagina', 'responder-quiz'])

const dicaVisivel = ref(false)

const FEEDBACK_LABELS = {
  correcto: 'Certo',
  parcial: 'Quase lá',
  errado: 'Não é isso',
}
const feedbackLabel = computed(() => FEEDBACK_LABELS[props.block.resultado] || 'Feedback')
const feedbackLabelClass = computed(() => {
  if (props.block.resultado === 'correcto') return '!text-green-600'
  if (props.block.resultado === 'errado') return '!text-red-600'
  return ''
})

const copied = ref(false)
async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.block.fonte || '')
    copied.value = true
    setTimeout(() => { copied.value = false }, 1500)
  } catch {
    // clipboard indisponível (ex: contexto não seguro) — falha silenciosa
  }
}

// `escolhida` deriva sempre de `block.escolhida` (persistido no backend,
// ver routers/tutor.py `PATCH .../quiz-answer`) em vez de um ref só
// inicializado uma vez — senão, sempre que este componente é reutilizado
// (troca de chip, reload) sem ser destruído/recriado, a escolha guardada
// no bloco não chegava a aparecer e o quiz voltava a pedir resposta.
const localChoice = ref(null)
const escolhida = computed(() => props.block.escolhida ?? localChoice.value)
function escolher(i) {
  if (escolhida.value !== null) return
  localChoice.value = i
  emit('responder-quiz', i)
}
</script>
