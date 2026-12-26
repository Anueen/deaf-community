export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.protocol === 'http:') {
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }

    const pathname = url.pathname

    const isAdmin =
      pathname === '/admin' ||
      pathname.startsWith('/admin/')

    let assetRequest = request

    if (isAdmin) {
      if (!['GET', 'HEAD'].includes(request.method)) {
        return new Response('Method Not Allowed', {
          status: 405,
          headers: {
            Allow: 'GET, HEAD',
            'Cache-Control': 'no-store'
          }
        })
      }

      const assetUrl = new URL(request.url)

      assetUrl.pathname = '/admin/'
      assetUrl.search = ''

      assetRequest = new Request(assetUrl, {
        method: request.method
      })
    }

    const response = await env.ASSETS.fetch(assetRequest)
    const headers = new Headers(response.headers)

    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('X-Frame-Options', 'DENY')
    headers.set(
      'Referrer-Policy',
      'strict-origin-when-cross-origin'
    )

    headers.set(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
    )

    const connectSources = isAdmin
      ? [
          "'self'",
          'https://identitytoolkit.googleapis.com',
          'https://securetoken.googleapis.com',
          'https://firestore.googleapis.com',
          'https://www.googleapis.com'
        ].join(' ')
      : "'self' https://firestore.googleapis.com"

    const contentSecurityPolicy = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      "img-src 'self' data: blob: https:",
      `connect-src ${connectSources}`,
      "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "upgrade-insecure-requests"
    ].join('; ')

    headers.set(
      'Content-Security-Policy',
      contentSecurityPolicy
    )

    if (isAdmin) {
      headers.set('Cache-Control', 'no-store')
      headers.set('X-Robots-Tag', 'noindex, nofollow')
    } else if (response.ok) {
      if (pathname.startsWith('/assets/')) {
        headers.set(
          'Cache-Control',
          'public, max-age=31536000, immutable'
        )
      } else if (
        pathname.startsWith('/images/') ||
        pathname === '/favicon.svg'
      ) {
        headers.set(
          'Cache-Control',
          'public, max-age=86400'
        )
      } else if (pathname === '/robots.txt') {
        headers.set(
          'Cache-Control',
          'public, max-age=300'
        )
      } else if (pathname === '/sitemap.xml') {
        headers.set(
          'Cache-Control',
          'public, max-age=3600'
        )
      }
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  }
}