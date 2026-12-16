import { publicRoutes } from './public-routes.mjs'
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
} from 'node:fs'

import { dirname, join } from 'node:path'

import { render } from '../dist-ssr/entry-server.js'



const template = readFileSync('dist/index.html', 'utf8')

// ========================================
// ADMIN APPLICATION SHELL
// ========================================

const adminShell = template
  .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '')
  .replace(/<meta\b[^>]*name=["']robots["'][^>]*>/gi, '')
  .replace(
    '</head>',
    '<title>Deaf Community Admin</title>' +
    '<meta name="robots" content="noindex,nofollow">' +
    '</head>'
  )

mkdirSync('dist/admin', { recursive: true })

writeFileSync(
  'dist/admin/index.html',
  adminShell,
  'utf8'
)

console.log('PASS Admin application shell')

const routes = [...publicRoutes]

const uniqueRoutes = [...new Set(routes)]

const templateHead = template.match(
  /<head>([\s\S]*?)<\/head>/
)?.[1]

const templateBody = template.match(
  /<body>([\s\S]*?)<\/body>/
)?.[1]

if (templateHead === undefined || templateBody === undefined) {
  throw new Error('Invalid Vite HTML template')
}

const clientScripts = templateBody.replace(
  /<div id="root"><\/div>/,
  ''
)

async function generate(route, outputPath) {
  let html = await render(route)

  if (
    !html.includes('id="root"') ||
    !html.includes('<title>') ||
    !/<h1(?:\s|>)/.test(html) ||
    html.includes('Loading page...')
  ) {
    console.log('Route:', route)
console.log('HTML length:', html.length)
console.log('Root:', html.includes('id="root"'))
console.log('Title:', /<title(?:\s|>)/.test(html))
console.log('H1:', /<h1(?:\s|>)/.test(html))
console.log('Loading fallback:', html.includes('Loading page...'))

writeFileSync('ssr-debug.html', html, 'utf8')

throw new Error(`Incomplete prerender: ${route}`)
  }

  html = html.replace(
    '<head>',
    () => `<head>${templateHead}`
  )

  html = html.replace(
    '</body>',
    () => `${clientScripts}</body>`
  )

  mkdirSync(dirname(outputPath), {
    recursive: true,
  })

  writeFileSync(outputPath, html, 'utf8')

  console.log(`PASS ${route} -> ${outputPath}`)
}

console.log('\nSTATIC HTML GENERATION\n')

for (const route of uniqueRoutes) {
  const outputPath = route === '/'
    ? 'dist/index.html'
    : join('dist', route.slice(1), 'index.html')

  await generate(route, outputPath)
}

await generate('/test-not-found', 'dist/404.html')

rmSync('dist/_redirects', { force: true })

console.log('\n==============================')
console.log(`Pages generated: ${uniqueRoutes.length}`)
console.log('Custom 404 generated: Yes')
console.log('STATIC PRERENDER COMPLETED')
console.log('==============================')


