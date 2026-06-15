import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'mytracker-theme'

export const useThemeStore = defineStore('theme', () => {
  // 'dark' | 'light' — lê o valor persistido (padrão: escuro)
  const theme = ref(localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark')

  function apply() {
    document.documentElement.classList.toggle('light', theme.value === 'light')
  }

  function setTheme(value) {
    theme.value = value === 'light' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_KEY, theme.value)
    apply()
  }

  function toggle() {
    setTheme(theme.value === 'light' ? 'dark' : 'light')
  }

  // Garante que a classe no <html> reflete o estado (o index.html já a aplica no arranque)
  function init() {
    apply()
  }

  return { theme, setTheme, toggle, init }
})
