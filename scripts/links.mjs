import { createServer } from 'vite'
import { existsSync, readFileSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
const urls = new Set([...readFileSync('dist/privacidad.html', 'utf8').matchAll(/<a [^>]*href="(https:[^"]+)"/g)].map(match => match[1]))
try {
  const { entries } = await server.ssrLoadModule('/src/data/projects.ts')
  const { personal } = await server.ssrLoadModule('/src/data/personal.ts')
  for (const link of [personal.github, personal.linkedin]) if (link) urls.add(link)
  for (const item of entries) {
    for (const link of [item.thumbnail, item.github, item.demo, item.resource?.url, item.walkthrough, item.video, ...(item.gallery ?? []).map(image => image.src)]) {
      if (link) urls.add(link)
    }
  }
} finally {
  await server.close()
}
const queue = [...urls]
async function check() {
  while (queue.length) {
    const url = queue.shift()
    if (url.startsWith('/')) {
      if (!existsSync('dist' + url)) throw new Error('Recurso ausente ' + url)
      continue
    }
    const target = new URL(url)
    if (target.protocol !== 'https:') throw new Error('URL sin HTTPS ' + url)
    try {
      const { stdout } = await run('curl', ['-sSL', '--proto', '=https', '--max-time', '25', '--retry', '1',
        '-o', '/dev/null', '-w', '%{http_code}', '--', target.href])
      if (['401','403','429','999'].includes(stdout)) console.warn('::warning::Verificación manual ' + stdout + ' ' + url)
      else if (!stdout.startsWith('2')) {
        console.error('::error::HTTP ' + stdout + ' ' + url)
        process.exitCode = 1
      }
    } catch (error) {
      if (error.stderr?.includes('CONNECT tunnel failed, response 403')) {
        console.warn('::warning::El proxy bloqueó la verificación de ' + url)
        continue
      }
      console.error(error.message)
      process.exitCode = 1
    }
  }
}
await Promise.all(Array.from({length: 4}, check))
console.log(urls.size, 'enlaces y recursos revisados')
