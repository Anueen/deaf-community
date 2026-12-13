
import { useState, useEffect, useSyncExternalStore } from 'react'
import { siteConfig } from '../../data/siteConfig'
import {
  FaWhatsapp,
  FaTelegramPlane,
} from 'react-icons/fa'

import {
  HiOutlineLink,
  HiOutlineShare,
  HiOutlineCheck,
} from 'react-icons/hi2'

function subscribe(callback) {
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}

function getBrowserUrl() {
  return window.location.href
}

function getServerUrl() {
  return ''
}

function BlogShare({ blog }) {
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const baseUrl = siteConfig.url.replace(/\/+$/, '')
  const browserUrl = useSyncExternalStore(
    subscribe,
    getBrowserUrl,
    getServerUrl
  )

  const url = baseUrl
    ? `${baseUrl}/blog/${blog.slug}`
    : browserUrl

  const shareText = `${blog.title}\n${url}`

  const whatsappUrl =
    `https://wa.me/?text=${encodeURIComponent(shareText)}`

  const telegramUrl =
    `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(blog.title)}`

  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      setMessage('')
      setCopied(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [message])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)

      setCopied(true)
      setMessage('Link copied successfully.')
    } catch {
      setCopied(false)
      setMessage('Unable to copy. Copy the URL from your browser.')
    }
  }

  async function shareArticle() {
    if (!navigator.share) {
      await copyLink()
      return
    }

    try {
      await navigator.share({
        title: blog.title,
        text: blog.description,
        url,
      })
    } catch (error) {
      if (error.name !== 'AbortError') {
        await copyLink()
      }
    }
  }

  const buttonStyle =
    'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="text-sm font-bold text-slate-950">
            Share this story
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Spread knowledge and connection.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className={`${buttonStyle} text-green-600 hover:bg-green-50`}
          >
            <FaWhatsapp aria-hidden="true" size={21} />
          </a>

          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Telegram"
            className={`${buttonStyle} text-sky-600 hover:bg-sky-50`}
          >
            <FaTelegramPlane aria-hidden="true" size={20} />
          </a>

          <button
            type="button"
            onClick={copyLink}
            aria-label="Copy article link"
            className={`${buttonStyle} text-violet-700 hover:bg-violet-50`}
          >
            {copied ? (
              <HiOutlineCheck aria-hidden="true" size={22} />
            ) : (
              <HiOutlineLink aria-hidden="true" size={22} />
            )}
          </button>

          <button
            type="button"
            onClick={shareArticle}
            aria-label="Share article"
            className={`${buttonStyle} text-slate-600 hover:bg-slate-100`}
          >
            <HiOutlineShare aria-hidden="true" size={22} />
          </button>

        </div>

      </div>

      <p
        role="status"
        className="mt-2 text-xs font-medium text-violet-700"
      >
        {message}
      </p>

    </div>
  )
}

export default BlogShare



