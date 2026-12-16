import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './flags.css'
import './index.css'

import App from './App.jsx'

const root = document.getElementById('root')

const pathname = window.location.pathname

const isAdmin =
  pathname === '/admin' ||
  pathname.startsWith('/admin/')

async function bootstrap() {
  if (isAdmin) {
    const { default: AdminRoutes } = await import(
      './admin/AdminRoutes.jsx'
    )

    createRoot(root).render(
      <StrictMode>
        <BrowserRouter basename="/admin">
          <AdminRoutes />
        </BrowserRouter>
      </StrictMode>
    )

    return
  }

  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  )

  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}

bootstrap().catch((error) => {
  console.error('Application startup failed:', error)

  if (isAdmin) {
    root.textContent =
      'Unable to load administration portal. Please try again.'
  }
})
