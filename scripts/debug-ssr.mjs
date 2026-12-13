import { render } from '../dist-ssr/entry-server.js'
import { writeFileSync } from 'node:fs'

const html = await render('/')

writeFileSync('ssr-debug.html', html, 'utf8')

console.log('HTML length:', html.length)
console.log('Root exists:', html.includes('id="root"'))
console.log('Title exists:', /<title(?:\s|>)/.test(html))
console.log('Main exists:', html.includes('id="main-content"'))
console.log('H1 exists:', /<h1(?:\s|>)/.test(html))
console.log('Loading fallback:', html.includes('Loading page...'))
console.log('Head exists:', html.includes('<head>'))
console.log('Body exists:', html.includes('<body>'))

console.log('\nFIRST 2000 CHARACTERS:\n')
console.log(html.slice(0, 2000))
