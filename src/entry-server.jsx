import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <html lang="en">
      <head />
      <body>
        <div id="root">
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </div>
      </body>
    </html>,
    {
      signal: AbortSignal.timeout(30000),

      onError(error) {
        console.error(`Prerender error: ${url}`, error)
        throw error
      },
    }
  )

  const chunks = []

  for await (const chunk of prelude) {
    chunks.push(Buffer.from(chunk))
  }

  return Buffer.concat(chunks).toString('utf8')
}
