import { auth } from '@/firebase/config'

// '' (string vazia) é um valor válido: significa "mesma origem" (produção,
// atrás do proxy /api/ do Nginx) — por isso usa-se `??`, não `||`.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export async function apiFetch(path, { method = 'GET', body } = {}) {
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let detail = res.statusText
    try {
      const data = await res.json()
      detail = data.detail || detail
    } catch {
      // resposta sem corpo JSON
    }
    throw new Error(detail)
  }

  if (res.status === 204) return null
  return res.json()
}

// Para conteúdo binário (ex: PDFs) — pdfjsLib.getDocument(url) não consegue
// enviar o Authorization: Bearer, por isso buscamos os bytes nós mesmos.
export async function apiFetchBlob(path) {
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null

  const res = await fetch(`${API_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })

  if (!res.ok) throw new Error(res.statusText)
  return res.arrayBuffer()
}

// Upload multipart — não definir Content-Type manualmente, o browser trata
// do boundary sozinho.
export async function apiUpload(path, file) {
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  })

  if (!res.ok) {
    let detail = res.statusText
    try {
      const data = await res.json()
      detail = data.detail || detail
    } catch {
      // resposta sem corpo JSON
    }
    throw new Error(detail)
  }

  return res.json()
}
