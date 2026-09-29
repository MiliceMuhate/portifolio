<template>
  <div v-if="study" class="max-w-3xl space-y-6">
    <div class="flex items-center gap-4">
      <button @click="router.back()" class="btn-ghost">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Voltar
      </button>
      <h1 class="flex-1 text-xl font-bold text-text-1 truncate">{{ form.title }}</h1>
      <button @click="confirmDelete" class="btn-ghost text-red-500 hover:text-red-600 hover:bg-red-500/10">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        Eliminar
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="md:col-span-2 space-y-5">
        <MemoryGame :study="study" />

        <div class="card space-y-4">
          <div>
            <label class="label">Nome da matéria</label>
            <input v-model="form.title" @input="save" class="input font-medium" placeholder="Nome da matéria" />
          </div>
          <div>
            <label class="label">Descrição</label>
            <textarea v-model="form.description" @input="save" class="input resize-none" rows="2" placeholder="O que estás a estudar?" />
          </div>
          <div>
            <label class="label">Data de início</label>
            <input v-model="form.startDate" @input="save" type="date" class="input w-40" />
          </div>
        </div>

        <!-- Resources -->
        <div class="card space-y-3">
          <h3 class="text-text-1 font-medium text-sm">Recursos</h3>
          <div v-if="form.resources.length === 0" class="text-text-3 text-xs py-2">
            Nenhum recurso adicionado
          </div>
          <div v-else class="space-y-2">
            <div v-for="(r, i) in form.resources" :key="i"
              class="flex items-center gap-3 p-2.5 rounded-lg bg-base-2 group"
            >
              <span class="text-base shrink-0">{{ resourceIcon(r.type) }}</span>
              <div class="flex-1 min-w-0">
                <p class="text-text-1 text-sm truncate">{{ r.title }}</p>
                <a v-if="r.url" :href="r.url" target="_blank" class="text-accent text-xs hover:text-accent-light truncate block">
                  {{ r.url }}
                </a>
              </div>
              <span class="text-text-3 text-xs shrink-0">{{ r.type }}</span>
              <button @click="removeResource(i)" class="text-text-3 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all ml-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <!-- Add resource form -->
          <div class="border-t border-border pt-3 space-y-2">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="label text-xs">Título</label>
                <input v-model="newResource.title" class="input" placeholder="Nome do recurso" />
              </div>
              <div>
                <label class="label text-xs">Tipo</label>
                <select v-model="newResource.type" class="input">
                  <option value="artigo">Artigo</option>
                  <option value="video">Vídeo</option>
                  <option value="curso">Curso</option>
                  <option value="livro">Livro</option>
                  <option value="documentação">Documentação</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
            </div>
            <div class="flex gap-2">
              <input v-model="newResource.url" class="input flex-1" placeholder="URL (opcional)" />
              <button @click="addResource" class="btn-secondary shrink-0" :disabled="!newResource.title.trim()">
                Adicionar
              </button>
            </div>
          </div>
        </div>

        <!-- Chapters & Notes -->
        <div class="space-y-3">
          <!-- Header -->
          <div class="flex items-center justify-between">
            <p class="text-text-3 text-xs">
              {{ form.notes.length === 0 ? 'Nenhuma nota ainda' : `${form.notes.length} nota${form.notes.length === 1 ? '' : 's'}` }}
            </p>
            <div class="flex items-center gap-2">
              <button @click="openAddChapter" class="btn-secondary text-xs py-1.5 px-3">
                + Capítulo
              </button>
              <button @click="openNewNote" class="btn-primary text-xs py-1.5 px-3" :disabled="form.chapters.length === 0">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                Nova nota
              </button>
            </div>
          </div>

          <!-- Add chapter inline form -->
          <div v-if="addingChapter" class="card border-accent/40 space-y-3">
            <h3 class="text-text-1 text-sm font-medium">Novo capítulo</h3>
            <div>
              <label class="label">Título do capítulo *</label>
              <input
                v-model="newChapterTitle"
                class="input"
                placeholder="Ex: Introdução, Cap. 3 — Variáveis..."
                autofocus
                @keydown.enter="saveChapter"
                @keydown.escape="addingChapter = false"
              />
            </div>
            <div class="flex gap-2 justify-end">
              <button @click="addingChapter = false" class="btn-secondary text-xs py-1.5">Cancelar</button>
              <button @click="saveChapter" class="btn-primary text-xs py-1.5" :disabled="!newChapterTitle.trim()">Adicionar</button>
            </div>
          </div>

          <!-- New / Edit note form -->
          <div v-if="editingNote !== null" class="card border-accent/40 space-y-3">
            <h3 class="text-text-1 text-sm font-medium">
              {{ editingNote.id ? 'Editar nota' : 'Nova nota' }}
            </h3>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="label">Capítulo *</label>
                <select v-model="editingNote.chapterId" class="input">
                  <option v-for="ch in form.chapters" :key="ch.id" :value="ch.id">{{ ch.title || '(sem título)' }}</option>
                </select>
              </div>
              <div>
                <label class="label">Tipo</label>
                <select v-model="editingNote.type" class="input">
                  <option v-for="t in noteTypes" :key="t.value" :value="t.value">{{ t.label }}</option>
                </select>
              </div>
            </div>
            <div>
              <label class="label">Conteúdo *</label>
              <textarea
                v-model="editingNote.content"
                class="input resize-none leading-relaxed"
                rows="5"
                placeholder="Escreve a tua nota, citação, resumo..."
              />
            </div>
            <div class="flex gap-2 justify-end">
              <button @click="editingNote = null" class="btn-secondary text-xs py-1.5">Cancelar</button>
              <button
                @click="saveNote"
                class="btn-primary text-xs py-1.5"
                :disabled="!editingNote.chapterId || !editingNote.content.trim()"
              >
                {{ editingNote.id ? 'Guardar' : 'Adicionar' }}
              </button>
            </div>
          </div>

          <!-- Empty state -->
          <div v-if="form.chapters.length === 0 && !addingChapter" class="card text-center py-10">
            <div class="text-3xl mb-2">📚</div>
            <p class="text-text-2 text-sm">Começa por adicionar um capítulo</p>
            <p class="text-text-3 text-xs mt-1">Cada capítulo pode ter várias notas</p>
          </div>

          <div v-else-if="form.notes.length === 0 && form.chapters.length > 0 && editingNote === null" class="card text-center py-8">
            <div class="text-3xl mb-2">📝</div>
            <p class="text-text-2 text-sm">Nenhuma nota ainda</p>
            <p class="text-text-3 text-xs mt-1">Clica em "Nova nota" para começar</p>
          </div>

          <!-- Notes grouped by chapter -->
          <div v-else class="space-y-5">
            <div v-for="chapter in form.chapters" :key="chapter.id">
              <!-- Chapter label -->
              <div class="flex items-center gap-2 mb-2 group">
                <span class="text-xs font-semibold text-text-2 tracking-wide uppercase">{{ chapter.title || '(sem título)' }}</span>
                <div class="flex-1 h-px bg-border"></div>
                <button @click="removeChapter(chapter.id)" class="text-text-3 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>

              <!-- Notes of this chapter -->
              <div class="space-y-2">
                <div v-if="notesForChapter(chapter.id).length === 0" class="text-text-3 text-xs py-1 pl-1">
                  Nenhuma nota neste capítulo
                </div>
                <div
                  v-for="note in notesForChapter(chapter.id)"
                  :key="note.id"
                  class="card group space-y-2"
                >
                  <div class="flex items-start gap-3">
                    <!-- Type badge -->
                    <div class="shrink-0 pt-0.5">
                      <span
                        class="text-xs px-2 py-1 rounded-md font-medium leading-none"
                        :class="noteTypeConfig(note.type).class"
                      >{{ noteTypeConfig(note.type).label }}</span>
                    </div>

                    <!-- Content -->
                    <div class="flex-1 min-w-0">
                      <p class="text-text-3 text-xs mb-1">{{ formatDate(note.createdAt) }}</p>
                      <p
                        class="text-text-1 text-sm leading-relaxed whitespace-pre-wrap"
                        :class="{ 'line-clamp-3': !expandedNotes.has(note.id) }"
                      >{{ note.content }}</p>
                      <button
                        v-if="note.content.length > 150"
                        @click="toggleExpand(note.id)"
                        class="text-accent text-xs mt-1 hover:text-accent-light transition-colors"
                      >
                        {{ expandedNotes.has(note.id) ? 'Mostrar menos' : 'Mostrar mais' }}
                      </button>
                    </div>

                    <!-- Actions -->
                    <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      <button @click="startEditNote(note)" class="btn-ghost text-xs py-1 px-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                      </button>
                      <button @click="deleteNote(note.id)" class="btn-ghost text-xs py-1 px-2 text-red-500 hover:bg-red-500/10">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-4">
        <div class="card space-y-4">
          <div>
            <label class="label">Status</label>
            <select v-model="form.status" @change="save" class="input">
              <option value="nao_iniciado">Não iniciado</option>
              <option value="estudando">Estudando</option>
              <option value="pausado">Pausado</option>
              <option value="concluido">Concluído</option>
            </select>
          </div>
          <div>
            <div class="flex justify-between mb-2">
              <label class="label mb-0">Progresso</label>
              <span class="text-text-1 text-sm font-semibold">{{ form.progress }}%</span>
            </div>
            <input v-model.number="form.progress" @input="save" type="range" min="0" max="100"
              class="w-full accent-indigo-500 cursor-pointer" />
            <ProgressBar :value="form.progress" :show-label="false" class="mt-2" />
          </div>
        </div>

        <div class="card text-xs text-text-3 space-y-1.5">
          <div class="flex justify-between">
            <span>Recursos</span>
            <span class="text-text-2 font-medium">{{ form.resources.length }}</span>
          </div>
          <div class="flex justify-between">
            <span>Capítulos</span>
            <span class="text-text-2 font-medium">{{ form.chapters.length }}</span>
          </div>
          <div class="flex justify-between">
            <span>Notas</span>
            <span class="text-text-2 font-medium">{{ form.notes.length }}</span>
          </div>
          <div class="flex justify-between pt-1 border-t border-border">
            <span>Criado em</span>
            <span>{{ formatDate(study.createdAt) }}</span>
          </div>
          <div class="flex justify-between">
            <span>Atualizado</span>
            <span>{{ formatDate(study.updatedAt) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex items-center justify-center h-64 text-text-3">
    Matéria não encontrada
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStudiesStore } from '@/stores/studies'
import ProgressBar from '@/components/ProgressBar.vue'
import MemoryGame from '@/components/study/MemoryGame.vue'

const route = useRoute()
const router = useRouter()
const store = useStudiesStore()

const study = computed(() => store.getById(route.params.id))

const form = reactive({
  title: '', description: '', status: 'nao_iniciado',
  progress: 0, resources: [], chapters: [], notes: [], startDate: ''
})

const newResource = reactive({ title: '', type: 'artigo', url: '' })

// Chapter form state
const addingChapter = ref(false)
const newChapterTitle = ref('')

// Note form state
const editingNote = ref(null)
const expandedNotes = ref(new Set())

const noteTypes = [
  { value: 'nota',     label: 'Nota' },
  { value: 'citação',  label: 'Citação' },
  { value: 'resumo',   label: 'Resumo' },
  { value: 'dúvida',   label: 'Dúvida' },
  { value: 'destaque', label: 'Destaque' },
]

function noteTypeConfig(type) {
  const map = {
    'nota':     { label: 'Nota',     class: 'bg-purple-100 text-purple-700' },
    'citação':  { label: 'Citação',  class: 'bg-yellow-100 text-yellow-700' },
    'resumo':   { label: 'Resumo',   class: 'bg-blue-100 text-blue-700' },
    'dúvida':   { label: 'Dúvida',   class: 'bg-red-100 text-red-700' },
    'destaque': { label: 'Destaque', class: 'bg-green-100 text-green-700' },
  }
  return map[type] || map['nota']
}

function notesForChapter(chapterId) {
  return form.notes.filter(n => n.chapterId === chapterId)
}

watch(study, (s) => {
  if (s) {
    form.title = s.title || ''
    form.description = s.description || ''
    form.status = s.status || 'nao_iniciado'
    form.progress = s.progress || 0
    form.resources = s.resources ? JSON.parse(JSON.stringify(s.resources)) : []
    form.chapters = s.chapters ? JSON.parse(JSON.stringify(s.chapters)) : []
    form.notes = s.notes ? JSON.parse(JSON.stringify(s.notes)) : []
    form.startDate = s.startDate || ''
  }
}, { immediate: true })

let saveTimeout = null
function save() {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    store.update(route.params.id, {
      title: form.title,
      description: form.description,
      status: form.status,
      progress: form.progress,
      resources: JSON.parse(JSON.stringify(form.resources)),
      chapters: JSON.parse(JSON.stringify(form.chapters)),
      notes: JSON.parse(JSON.stringify(form.notes)),
      startDate: form.startDate,
    })
  }, 600)
}

function addResource() {
  if (!newResource.title.trim()) return
  form.resources.push({ ...newResource })
  newResource.title = ''
  newResource.url = ''
  newResource.type = 'artigo'
  save()
}

function removeResource(i) {
  form.resources.splice(i, 1)
  save()
}

function openAddChapter() {
  addingChapter.value = true
  newChapterTitle.value = ''
}

function saveChapter() {
  if (!newChapterTitle.value.trim()) return
  form.chapters.push({ id: Date.now().toString(), title: newChapterTitle.value.trim() })
  addingChapter.value = false
  newChapterTitle.value = ''
  save()
}

function removeChapter(chapterId) {
  form.chapters = form.chapters.filter(c => c.id !== chapterId)
  form.notes = form.notes.filter(n => n.chapterId !== chapterId)
  save()
}

function openNewNote() {
  editingNote.value = {
    id: null,
    chapterId: form.chapters[0]?.id || '',
    type: 'nota',
    content: ''
  }
}

function startEditNote(note) {
  editingNote.value = { ...note }
}

function saveNote() {
  const n = editingNote.value
  if (!n.chapterId || !n.content.trim()) return

  if (n.id) {
    const idx = form.notes.findIndex(x => x.id === n.id)
    if (idx !== -1) form.notes[idx] = { ...n }
  } else {
    form.notes.push({
      id: Date.now().toString(),
      chapterId: n.chapterId,
      type: n.type,
      content: n.content.trim(),
      createdAt: new Date().toISOString(),
    })
  }
  editingNote.value = null
  save()
}

function deleteNote(id) {
  form.notes = form.notes.filter(n => n.id !== id)
  save()
}

function toggleExpand(id) {
  if (expandedNotes.value.has(id)) {
    expandedNotes.value.delete(id)
  } else {
    expandedNotes.value.add(id)
  }
}

function resourceIcon(type) {
  const icons = {
    artigo: '📄', video: '🎬', curso: '🎓', livro: '📚',
    'documentação': '📖', outro: '🔗'
  }
  return icons[type] || '🔗'
}

async function confirmDelete() {
  if (confirm(`Eliminar "${form.title}"?`)) {
    await store.remove(route.params.id)
    router.push('/estudos')
  }
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = typeof ts === 'string' ? new Date(ts) : ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
