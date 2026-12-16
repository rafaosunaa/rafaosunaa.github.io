import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Mirror GitHub Pages after Vite has resolved static files and directory indexes.
function localNotFound(server: ViteDevServer | PreviewServer) {
  const dev = 'transformIndexHtml' in server ? server : null
  const path = resolve(server.config.root, dev ? '.' : server.config.build.outDir, '404.html')
  return () => {
    server.middlewares.use(async (req, res, next) => {
      const url = req.url?.split('?')[0]
      if (url === '/index.html' || url === '/404.html' || !['GET', 'HEAD'].includes(req.method ?? '')) return next()
      if (req.headers.accept && !/text\/html|\*\/\*/.test(req.headers.accept)) return next()
      try {
        const source = await readFile(path, 'utf8')
        const html = dev ? await dev.transformIndexHtml('/404.html', source) : source
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(html)
      } catch (error) {
        next(error)
      }
    })
  }
}

export default defineConfig({
  base: '/',
  appType: 'mpa',
  build: { rolldownOptions: { input: ['index.html', '404.html'] } },
  plugins: [
    react(),
    tailwindcss(),
    { name: 'local-not-found', configureServer: localNotFound, configurePreviewServer: localNotFound },
  ],
})
