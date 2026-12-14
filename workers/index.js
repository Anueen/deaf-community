export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.protocol === 'http:') {
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }
    const response = await env.ASSETS.fetch(request)
    const headers = new Headers(response.headers)
    const pathname = new URL(request.url).pathname

    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('X-Frame-Options', 'DENY')
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

    headers.set(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
    )

    headers.set(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests"
    )

    if (response.ok) {
      if (pathname.startsWith('/assets/')) {
        headers.set(
          'Cache-Control',
          'public, max-age=31536000, immutable'
        )
      } else if (
        pathname.startsWith('/images/') ||
        pathname === '/favicon.svg'
      ) {
        headers.set('Cache-Control', 'public, max-age=86400')
      } else if (pathname === '/robots.txt') {
        headers.set('Cache-Control', 'public, max-age=300')
      } else if (pathname === '/sitemap.xml') {
        headers.set('Cache-Control', 'public, max-age=3600')
      }
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  }
}
