import { defineStore } from 'pinia'
import { ref } from 'vue'
import { auth } from '@/firebase/config'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const loading = ref(true)
  const error = ref(null)

  onAuthStateChanged(auth, (u) => {
    user.value = u
    loading.value = false
  })

  async function login(email, password) {
    error.value = null
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (e) {
      error.value = friendlyError(e.code)
      throw e
    }
  }

  async function register(email, password) {
    error.value = null
    try {
      await createUserWithEmailAndPassword(auth, email, password)
    } catch (e) {
      error.value = friendlyError(e.code)
      throw e
    }
  }

  async function loginWithGoogle() {
    error.value = null
    try {
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user') {
        error.value = friendlyError(e.code)
      }
      throw e
    }
  }

  async function logout() {
    await signOut(auth)
  }

  function friendlyError(code) {
    const msgs = {
      'auth/user-not-found': 'Utilizador não encontrado.',
      'auth/wrong-password': 'Senha incorreta.',
      'auth/email-already-in-use': 'Este email já está em uso.',
      'auth/invalid-email': 'Email inválido.',
      'auth/weak-password': 'Senha fraca. Mínimo 6 caracteres.',
      'auth/invalid-credential': 'Email ou senha incorretos.',
    }
    return msgs[code] || 'Ocorreu um erro. Tenta novamente.'
  }

  return { user, loading, error, login, register, loginWithGoogle, logout }
})
