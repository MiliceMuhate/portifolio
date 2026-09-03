<template>
  <div class="min-h-screen bg-gradient-to-br from-accent/5 via-base-0 to-purple-100/60 flex items-center justify-center p-4">
    <div class="w-full max-w-sm">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4 glow-accent">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-text-1">MyTracker</h1>
        <p class="text-text-2 text-sm mt-1">{{ isRegister ? 'Cria a tua conta' : 'Bem-vindo de volta' }}</p>
      </div>

      <!-- Form -->
      <div class="card">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="input"
              placeholder="teu@email.com"
              required
              autocomplete="email"
            />
          </div>
          <div>
            <label class="label">Senha</label>
            <input
              v-model="form.password"
              type="password"
              class="input"
              placeholder="••••••••"
              required
              autocomplete="current-password"
            />
          </div>

          <div v-if="authStore.error" class="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {{ authStore.error }}
          </div>

          <button type="submit" class="btn-primary w-full justify-center" :disabled="loading">
            <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            {{ isRegister ? 'Criar conta' : 'Entrar' }}
          </button>

          <div class="flex items-center gap-3">
            <div class="flex-1 h-px bg-border"></div>
            <span class="text-text-3 text-xs">ou</span>
            <div class="flex-1 h-px bg-border"></div>
          </div>

          <button
            type="button"
            @click="handleGoogle"
            class="w-full flex items-center justify-center gap-3 bg-base-2 hover:bg-base-4 border border-border text-text-1 font-medium px-4 py-2.5 rounded-lg transition-all duration-200 text-sm"
            :disabled="loadingGoogle"
          >
            <svg v-if="loadingGoogle" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" class="w-4 h-4 shrink-0">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continuar com Google
          </button>
        </form>
      </div>

      <p class="text-center text-text-3 text-sm mt-4">
        {{ isRegister ? 'Já tens conta?' : 'Não tens conta?' }}
        <button @click="isRegister = !isRegister" class="text-accent hover:text-accent-light transition-colors ml-1">
          {{ isRegister ? 'Entrar' : 'Registar' }}
        </button>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const isRegister = ref(false)
const loading = ref(false)
const loadingGoogle = ref(false)
const form = reactive({ email: '', password: '' })

async function handleSubmit() {
  loading.value = true
  try {
    if (isRegister.value) {
      await authStore.register(form.email, form.password)
    } else {
      await authStore.login(form.email, form.password)
    }
    router.push('/')
  } catch {
    // error shown via authStore.error
  } finally {
    loading.value = false
  }
}

async function handleGoogle() {
  loadingGoogle.value = true
  try {
    await authStore.loginWithGoogle()
    router.push('/')
  } catch {
    // error shown via authStore.error
  } finally {
    loadingGoogle.value = false
  }
}
</script>
