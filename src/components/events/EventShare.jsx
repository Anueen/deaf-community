import { useState } from 'react'
import {
  FiShare2,
  FiLink,
  FiCheck,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function EventShare({ event }) {
  const [message, setMessage] = useState('')

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      )

      setMessage('Link copied successfully')
    } catch {
      setMessage('Unable to copy. Copy the address manually.')
    }
  }

  async function shareEvent() {
    if (!navigator.share) {
      await copyLink()
      return
    }

    try {
      await navigator.share({
        title: event.title,
        text: event.excerpt,
        url: window.location.href,
      })
    } catch (error) {
      if (error.name !== 'AbortError') {
        await copyLink()
      }
    }
  }

  function shareWhatsApp() {
    const text = encodeURIComponent(
      `${event.title}\n${window.location.href}`
    )

    window.open(
      `https://wa.me/?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const buttonClass =
    'inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700'

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6">

      <h2 className="text-lg font-bold text-slate-900">
        Share this event
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Help more people discover this event.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">

        <button
          type="button"
          onClick={shareEvent}
          className={buttonClass}
        >
          <FiShare2 aria-hidden="true" />
          Share
        </button>

        <button
          type="button"
          onClick={copyLink}
          className={buttonClass}
        >
          {message === 'Link copied successfully'
            ? <FiCheck />
            : <FiLink />}
          Copy Link
        </button>

        <button
          type="button"
          onClick={shareWhatsApp}
          className={buttonClass}
        >
          <FaWhatsapp
            aria-hidden="true"
            className="text-emerald-600"
          />
          WhatsApp
        </button>

      </div>

      <p
        aria-live="polite"
        className="mt-3 text-xs text-slate-600"
      >
        {message}
      </p>

    </section>
  )
}
