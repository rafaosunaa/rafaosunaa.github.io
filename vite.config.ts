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
      if (url === '/index.html' || url === '/404.html' || url === '/privacidad.html' || !['GET', 'HEAD'].includes(req.method ?? '')) return next()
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
  build: { rolldownOptions: { input: ['index.html', '404.html', 'privacidad.html'] } },
  plugins: [
    {
      name: 'search-console',
      transformIndexHtml(_, context) {
        const id = process.env.GOOGLE_SITE_VERIFICATION
        if (!id || context.path !== '/index.html') return
        if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error('Invalid Google verification value')
        return [{ tag: 'meta', attrs: { name: 'google-site-verification', content: id }, injectTo: 'head' }]
      },
    },
    react(),
    tailwindcss(),
    { name: 'local-not-found', configureServer: localNotFound, configurePreviewServer: localNotFound },
  ],
})
