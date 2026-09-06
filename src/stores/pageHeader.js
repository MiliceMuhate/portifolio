import { defineStore } from 'pinia'
import { ref } from 'vue'

// Estado partilhado para o AppHeader mostrar um título de página e um
// botão de voltar contextuais, sem cada view precisar do seu próprio
// cabeçalho duplicado.
export const usePageHeaderStore = defineStore('pageHeader', () => {
  const title = ref('')
  const showBack = ref(false)

  function setHeader({ title: t = '', showBack: b = false } = {}) {
    title.value = t
    showBack.value = b
  }

  function clearHeader() {
    title.value = ''
    showBack.value = false
  }

  return { title, showBack, setHeader, clearHeader }
})
