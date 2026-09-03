import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '@/firebase/config'
import { onAuthStateChanged } from 'firebase/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { public: true }
  },
  {
    path: '/',
    component: () => import('@/components/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue')
      },
      {
        path: 'projetos',
        name: 'Projects',
        component: () => import('@/views/Projects.vue')
      },
      {
        path: 'projetos/:id',
        name: 'ProjectDetail',
        component: () => import('@/views/ProjectDetail.vue')
      },
      {
        path: 'livros',
        name: 'Books',
        component: () => import('@/views/Books.vue')
      },
      {
        path: 'livros/:id',
        name: 'BookDetail',
        component: () => import('@/views/BookDetail.vue')
      },
      {
        path: 'livros/:id/ler',
        name: 'BookReader',
        component: () => import('@/views/BookReader.vue')
      },
      {
        path: 'estudos',
        name: 'Studies',
        component: () => import('@/views/Studies.vue')
      },
      {
        path: 'estudos/:id',
        name: 'StudyDetail',
        component: () => import('@/views/StudyDetail.vue')
      },
      {
        path: 'todos',
        name: 'Todos',
        component: () => import('@/views/Todos.vue')
      },
      {
        path: 'frases',
        name: 'Frases',
        component: () => import('@/views/Frases.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Auth guard
let authReady = false
let resolveAuth

const authReadyPromise = new Promise(resolve => {
  resolveAuth = resolve
})

onAuthStateChanged(auth, () => {
  if (!authReady) {
    authReady = true
    resolveAuth()
  }
})

router.beforeEach(async (to) => {
  await authReadyPromise
  const user = auth.currentUser

  if (to.meta.requiresAuth && !user) {
    return { name: 'Login' }
  }
  if (to.meta.public && user) {
    return { name: 'Dashboard' }
  }
})

export default router
