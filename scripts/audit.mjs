import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const origin = 'http://127.0.0.1:' + server.httpServer.address().port
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const errors = []
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', r => {
    if (r.status() >= 400 && r.request().resourceType() !== 'document') errors.push(r.url())
  })
  for (const [path, status] of [['/',200], ['/privacidad.html',200], ['/audit/missing',404]]) {
    const response = await page.goto(origin + path)
    assert.equal(response.status(), status)
    await page.addScriptTag({path: axe})
    await page.evaluate(() => document.fonts.ready)
    const missing = await page.evaluate(async () => {
      const bad = []
      for (const a of document.links) {
        if (a.origin !== location.origin) continue
        if (a.pathname === location.pathname && a.hash) {
          if (!document.getElementById(a.hash.slice(1))) bad.push(a.href)
        } else if (!(await fetch(a.href, { method:'HEAD' })).ok) bad.push(a.href)
      }
      return bad
    })
    errors.push(...missing)
    for (const theme of ['light','dark']) {
      await page.evaluate(value => document.documentElement.dataset.theme = value, theme)
      await page.waitForTimeout(500)
      const failures = await page.evaluate(async () => {
        const {violations} = await window.axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})
        return violations.flatMap(v => v.nodes.map(n => [v.id, n.target, n.failureSummary]))
      })
      console.log(path, theme, failures.length)
      errors.push(...failures)
    }
    if (path === '/') {
      const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
      assert.equal(schema.mainEntity['@type'], 'Person')
      await page.keyboard.press('Tab')
      assert.equal(await page.locator(':focus').getAttribute('href'), '#contenido')
      await page.keyboard.press('Enter')
      await page.locator('#contenido:focus').waitFor({timeout:3000})
      await page.locator('.project-trigger').first().focus()
      await page.keyboard.press('Enter')
      await page.locator('.project-dialog[open]').waitFor()
      await page.keyboard.press('Escape')
      await page.locator('.project-trigger:focus').waitFor({timeout:3000})
    }
    if (path === '/privacidad.html') {
      await page.setViewportSize({width:320,height:680})
      for (const lang of ['fr','en','es']) {
        await page.locator('select').selectOption(lang)
        assert.equal(await page.locator('html').getAttribute('lang'),lang)
        assert.equal(await page.locator('article a[href^="mailto:"]').count(),1)
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth))
      }
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
