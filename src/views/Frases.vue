<template>
  <div class="max-w-2xl space-y-6">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="section-title">Frases motivacionais</h1>
        <p class="text-text-3 text-sm mt-0.5">{{ store.quotes.length }} frase{{ store.quotes.length !== 1 ? 's' : '' }} guardada{{ store.quotes.length !== 1 ? 's' : '' }}</p>
      </div>
      <button @click="openCreate" class="btn-primary">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
        Nova frase
      </button>
    </div>

    <!-- Empty state -->
    <div v-if="store.quotes.length === 0" class="card text-center py-16">
      <div class="text-5xl mb-4">✨</div>
      <p class="text-text-1 font-medium">Nenhuma frase ainda</p>
      <p class="text-text-3 text-sm mt-1">Adiciona frases que te inspiram e motivam</p>
      <button @click="openCreate" class="btn-primary mt-5 mx-auto">Adicionar primeira frase</button>
    </div>

    <!-- Quotes list -->
    <div v-else class="space-y-3">
      <div
        v-for="quote in store.quotes"
        :key="quote.id"
        class="card group relative overflow-hidden"
      >
        <!-- Decorative quote mark -->
        <div class="absolute top-2 left-3 text-5xl text-accent/10 font-serif leading-none select-none pointer-events-none">"</div>

        <div class="relative pl-5 pr-16">
          <p class="text-text-1 text-sm leading-relaxed italic">{{ quote.text }}</p>
          <p v-if="quote.author" class="text-text-3 text-xs mt-2 font-medium">— {{ quote.author }}</p>
        </div>

        <!-- Actions (hover) -->
        <div class="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            @click="openEdit(quote)"
            class="btn-ghost text-xs py-1 px-2"
            title="Editar"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>
          <button
            @click="remove(quote.id)"
            class="btn-ghost text-xs py-1 px-2 text-red-400 hover:bg-red-500/10"
            title="Eliminar"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal (criar / editar) -->
  <div v-if="showModal" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" @click.self="closeModal">
    <div class="bg-base-3 border border-border rounded-2xl p-6 w-full max-w-md space-y-4">
      <h2 class="text-text-1 font-semibold">{{ editing ? 'Editar frase' : 'Nova frase' }}</h2>

      <div>
        <label class="label">Frase *</label>
        <textarea
          v-model="form.text"
          class="input resize-none"
          rows="4"
          placeholder="Escreve a frase que te inspira..."
          autofocus
        />
      </div>

      <div>
        <label class="label">Autor (opcional)</label>
        <input v-model="form.author" class="input" placeholder="Ex: Steve Jobs, Epicteto..." />
      </div>

      <div class="flex gap-3 justify-end pt-1">
        <button @click="closeModal" class="btn-secondary">Cancelar</button>
        <button @click="save" class="btn-primary" :disabled="!form.text.trim()">
          {{ editing ? 'Guardar' : 'Adicionar' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useQuotesStore } from '@/stores/quotes'

const store = useQuotesStore()

const showModal = ref(false)
const editing = ref(null) // id da frase em edição, ou null se for nova
const form = reactive({ text: '', author: '' })

function openCreate() {
  editing.value = null
  form.text = ''
  form.author = ''
  showModal.value = true
}

function openEdit(quote) {
  editing.value = quote.id
  form.text = quote.text
  form.author = quote.author || ''
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editing.value = null
  form.text = ''
  form.author = ''
}

async function save() {
  if (!form.text.trim()) return
  if (editing.value) {
    await store.update(editing.value, { text: form.text.trim(), author: form.author.trim() })
  } else {
    await store.add({ text: form.text.trim(), author: form.author.trim() })
  }
  closeModal()
}

async function remove(id) {
  if (confirm('Eliminar esta frase?')) {
    await store.remove(id)
  }
}
</script>
