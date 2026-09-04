import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// Em alguns Windows, o registo do sistema associa mal o tipo MIME de
// .js/.mjs, e o servidor de dev do Vite acaba a servir esses ficheiros
// como application/octet-stream — o browser recusa-os como módulo ES
// ("Failed to load module script"). Isto afeta sobretudo ficheiros
// estáticos servidos tal-qual (ex: o worker do pdfjs-dist via `?url`).
// Este middleware força o Content-Type certo, só em desenvolvimento.
function fixJsMimeType() {
  return {
    name: 'fix-js-mime-type',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        if (url.endsWith('.mjs') || url.endsWith('.js')) {
          res.setHeader('Content-Type', 'text/javascript')
        }
        next()
      })
    }
  }
}

export default defineConfig({
  plugins: [vue(), fixJsMimeType()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
