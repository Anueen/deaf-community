
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'

import { siteConfig } from '../src/data/siteConfig.js'
import { languages } from '../src/data/languages.js'
import { blogs } from '../src/data/blogs.js'

const baseUrl = siteConfig.url.trim().replace(/\/+$/, '')

mkdirSync('dist', { recursive: true })

if (!baseUrl) {
  rmSync('dist/sitemap.xml', { force: true })

  writeFileSync(
    'dist/robots.txt',
    'User-agent: *\nDisallow: /\n'
  )

  console.warn(
    'SEO: Production URL missing. Sitemap skipped.'
  )

  console.warn(
    'SEO: Preview website crawling disabled.'
  )

  process.exit(0)
}

const domain = new URL(baseUrl)

if (
  domain.protocol !== 'https:' ||
  domain.pathname !== '/' ||
  domain.search ||
  domain.hash ||
  domain.username ||
  domain.password
) {
  throw new Error('Production URL must be a valid HTTPS origin')
}

const routes = [
  '/',
  '/explore',
  '/blog',
  '/about',

  ...languages.map(
    (language) => `/explore/${language.slug}`
  ),

  ...blogs.map(
    (blog) => `/blog/${blog.slug}`
  ),
]

const uniqueRoutes = [...new Set(routes)]

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

const urls = uniqueRoutes.map((route) => {
  const url = new URL(route, `${baseUrl}/`).href

  return `  <url>
    <loc>${escapeXml(url)}</loc>
  </url>`
})

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`

writeFileSync('dist/sitemap.xml', sitemap)
writeFileSync('dist/robots.txt', robots)

console.log('SEO: sitemap.xml generated')
console.log('SEO: robots.txt generated')
console.log(`SEO: ${uniqueRoutes.length} URLs included`)

