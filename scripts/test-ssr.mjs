import { render } from '../dist-ssr/entry-server.js'
import { languages } from '../src/data/languages.js'
import { blogs } from '../src/data/blogs.js'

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
  '/test-not-found',
]

let passed = 0
let failed = 0

console.log('\nSTATIC RENDERING TEST\n')

for (const route of routes) {
  try {
    const html = await render(route)

    const title = html.match(
      /<title>(.*?)<\/title>/s
    )?.[1]

    if (!title) {
      throw new Error('Page title missing')
    }

    if (!html.includes('id="main-content"')) {
      throw new Error('Main content missing')
    }

    if (!/<h1(?:\s|>)/.test(html)) {
      throw new Error('Page heading missing')
    }

    if (html.includes('Loading page...')) {
      throw new Error('Unresolved loading fallback')
    }

    console.log(`PASS ${route}`)
    console.log(`     ${title}`)

    passed++
  } catch (error) {
    console.error(`FAIL ${route}`)
    console.error(`     ${error.message}`)

    failed++
  }
}

console.log('\n==============================')
console.log(`Passed: ${passed}/${routes.length}`)
console.log(`Failed: ${failed}`)
console.log('==============================')

if (failed > 0) {
  process.exitCode = 1
}
