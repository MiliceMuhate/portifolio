<template>
  <!-- Resumo: sempre o bloco de abertura, frase-resumo em destaque -->
  <div v-if="block.tipo === 'resumo'" class="tutor-block">
    <span class="tutor-block-label">Resumo</span>
    <p class="font-sans font-semibold text-[14.5px] leading-[1.5] text-delvis-ink">{{ block.texto }}</p>
  </div>

  <!-- Lista / escada: pares chave-valor -->
  <div v-else-if="block.tipo === 'lista' || block.tipo === 'escada'" class="tutor-block">
    <span class="tutor-block-label">{{ block.tipo === 'escada' ? 'Passo a passo' : 'Pontos-chave' }}</span>
    <dl class="grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-1.5 items-baseline">
      <template v-for="(item, i) in block.itens" :key="i">
        <dt class="font-display font-semibold text-[11px] uppercase tracking-wide text-delvis-teal whitespace-nowrap">{{ item.chave }}</dt>
        <dd class="min-w-0 font-sans font-medium text-[12.5px] leading-[1.6] text-delvis-ink break-words">{{ item.valor }}</dd>
      </template>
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

  <!-- Referências: páginas do livro já discutidas -->
  <div v-else-if="block.tipo === 'referencias'" class="tutor-block">
    <span class="tutor-block-label">Referências</span>
    <ul class="space-y-1">
      <li v-for="(item, i) in block.itens" :key="i">
        <button
          @click="$emit('ir-pagina', item.pagina)"
          type="button"
          class="font-sans text-xs font-medium text-delvis-teal hover:text-delvis-cyan underline underline-offset-2"
        >Pág. {{ item.pagina }}{{ item.ponto ? ` · ponto ${item.ponto}` : '' }}{{ item.titulo ? ` · ${item.titulo}` : '' }}</button>
      </li>
    </ul>
  </div>

  <!-- Tipos desconhecidos são ignorados (o renderer não deve rebentar) -->
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  block: { type: Object, required: true },
})
defineEmits(['ir-pagina'])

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

const escolhida = ref(null)
function escolher(i) {
  if (escolhida.value !== null) return
  escolhida.value = i
}
</script>
