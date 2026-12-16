import { useMemo, useState } from 'react'
import DOMPurify from 'dompurify'

import {
  FiMonitor,
  FiTablet,
  FiSmartphone,
  FiEye,
  FiX,
  FiClock,
  FiUser,
} from 'react-icons/fi'

import './editor.css'

const devices = [
  { id: 'desktop', label: 'Desktop', icon: FiMonitor, width: '100%' },
  { id: 'tablet', label: 'Tablet', icon: FiTablet, width: '768px' },
  { id: 'mobile', label: 'Mobile', icon: FiSmartphone, width: '390px' },
]

function sanitizeContent(content) {
  if (!content) return ''

  const clean = DOMPurify.sanitize(content, {
    ALLOWED_TAGS: [
      'p', 'br', 'h1', 'h2', 'h3',
      'strong', 'b', 'em', 'i', 'u', 's',
      'ul', 'ol', 'li', 'blockquote',
      'a', 'img', 'hr', 'pre', 'code',
      'div', 'span', 'iframe',
    ],

    ALLOWED_ATTR: [
      'href', 'src', 'alt', 'title',
      'width', 'height', 'style',
    ],

    ALLOW_DATA_ATTR: false,
  })

  const document = new DOMParser()
    .parseFromString(clean, 'text/html')

  document.querySelectorAll('iframe').forEach((frame) => {
    try {
      const url = new URL(frame.getAttribute('src') || '')

      const allowed = [
        'www.youtube.com',
        'www.youtube-nocookie.com',
      ]

      if (
        url.protocol !== 'https:' ||
        !allowed.includes(url.hostname) ||
        !/^\/embed\/[a-zA-Z0-9_-]{11}$/.test(url.pathname)
      ) {
        frame.remove()
        return
      }

      frame.setAttribute('src',
        `https://www.youtube-nocookie.com${url.pathname}`
      )

      frame.setAttribute('title', 'Embedded article video')
      frame.setAttribute('loading', 'lazy')
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin')
      frame.setAttribute('allowfullscreen', '')
      frame.setAttribute('sandbox',
        'allow-scripts allow-same-origin allow-presentation'
      )
    } catch {
      frame.remove()
    }
  })

  document.querySelectorAll('img').forEach((image) => {
    const src = image.getAttribute('src') || ''

    if (
      !src.startsWith('https://') &&
      !/^\/images\/[a-zA-Z0-9/_\-.]+$/.test(src)
    ) {
      image.remove()
      return
    }

    if (src.includes('..')) {
      image.remove()
      return
    }

    image.setAttribute('loading', 'lazy')
    image.setAttribute('referrerpolicy', 'no-referrer')
  })

  document.querySelectorAll('[style]').forEach((element) => {
    const alignment = element.style.textAlign

    element.removeAttribute('style')

    if (['left', 'center', 'right'].includes(alignment)) {
      element.style.textAlign = alignment
    }
  })

  document.querySelectorAll('a').forEach((link) => {
    try {
      const url = new URL(link.getAttribute('href') || '')

      if (url.protocol !== 'https:') throw new Error()

      link.setAttribute('target', '_blank')
      link.setAttribute('rel', 'noopener noreferrer')
    } catch {
      link.removeAttribute('href')
    }
  })

  return document.body.innerHTML
}

export default function ArticlePreview({ form, onClose }) {
  const [device, setDevice] = useState('desktop')

  const content = useMemo(
    () => sanitizeContent(form.content),
    [form.content]
  )

  const text = useMemo(() => {
    return new DOMParser()
      .parseFromString(content, 'text/html')
      .body.textContent || ''
  }, [content])

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0

  const readingTime = Math.max(1, Math.ceil(words / 200))

  const currentDevice = devices.find(
    (item) => item.id === device
  )

  const validImage =
    /^https:\/\/[^\s]+$/.test(form.image) ||
    (
      /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(form.image) &&
      !form.image.includes('..')
    )

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <FiEye size={22} className="text-violet-600" />
          <h2 className="text-lg font-bold">Article Preview</h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="rounded-lg p-2 hover:bg-slate-100"
        >
          <FiX size={22} />
        </button>

      </div>

      <div className="flex flex-wrap justify-center gap-2">

        {devices.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            onClick={() => setDevice(id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
              device === id
                ? 'bg-violet-600 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}

      </div>

      <div className="rounded-xl bg-slate-100 p-3 sm:p-6">

        <article
          style={{ width: currentDevice.width }}
          className="mx-auto max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >

          <div className="border-b border-slate-100 px-5 py-4">
            <p className="font-bold text-violet-700">
              deafcommunity.
            </p>
          </div>

          <div className={`space-y-5 ${
            device === 'mobile' ? 'p-4' : 'p-5 sm:p-8'
          }`}>

            <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
              {form.category || 'Category'}
            </p>

            <h1 className={`font-extrabold leading-tight text-slate-900 ${
              device === 'mobile'
                ? 'text-2xl'
                : 'text-3xl sm:text-4xl'
            }`}>
              {form.title || 'Your article title'}
            </h1>

            <div className="flex flex-wrap gap-4 text-xs text-slate-500">

              <span className="flex items-center gap-2">
                <FiUser />
                {form.author || 'Deaf Community Team'}
              </span>

              <span className="flex items-center gap-2">
                <FiClock />
                {readingTime} min read
              </span>

            </div>

            {form.showImage && validImage && (
              <img
                src={form.image}
                alt={form.imageAlt || ''}
                referrerPolicy="no-referrer"
                className="aspect-video w-full rounded-2xl object-cover"
              />
            )}

            {form.excerpt && (
              <p className="text-lg font-medium leading-relaxed text-slate-600">
                {form.excerpt}
              </p>
            )}

            {content ? (
              <div
                className="deaf-blog-editor article-preview-content"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : (
              <p className="py-8 text-center text-sm text-slate-400">
                Your article content will appear here.
              </p>
            )}

          </div>

        </article>

      </div>

      <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500">
        <span>{words} words</span>
        <span>{readingTime} min read (estimated)</span>
        <span>Unsaved preview</span>
      </div>

    </section>
  )
}
