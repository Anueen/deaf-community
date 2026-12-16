import { useState } from 'react'
import DOMPurify from 'dompurify'

import {
  FiMonitor,
  FiTablet,
  FiSmartphone,
  FiCalendar,
  FiMapPin,
  FiGlobe,
  FiExternalLink,
  FiX,
} from 'react-icons/fi'

import { eventAccessibility } from '../../config/eventConfig'
import { toEventISO } from '../../services/eventDate'
import { formatEventDate } from '../../services/eventService'

function safeUrl(value) {
  try {
    const url = new URL(value)

    return url.protocol === 'https:'
      && !url.username
      && !url.password
      ? url.href
      : ''
  } catch {
    return ''
  }
}

function safeImage(value) {
  if (!value) return ''

  if (
    /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(value)
    && !value.includes('..')
  ) {
    return value
  }

  return safeUrl(value)
}

function displayDate(value, timezone) {
  if (!value) return 'Not specified'

  try {
    const date = typeof value === 'string'
      && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)
      ? toEventISO(value, timezone)
      : value

    return formatEventDate(date, timezone)
  } catch {
    return 'Invalid date or time'
  }
}

function cleanContent(value) {
  return DOMPurify.sanitize(value || '', {
    ALLOWED_TAGS: [
      'p', 'br', 'h1', 'h2', 'h3',
      'strong', 'b', 'em', 'i', 'u', 's',
      'ul', 'ol', 'li', 'blockquote',
      'hr', 'pre', 'code',
    ],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  })
}

export default function EventPreview({
  form,
  onClose,
}) {
  const [device, setDevice] = useState('desktop')
  const [failedImage, setFailedImage] = useState('')

  const devices = [
    {
      id: 'desktop',
      label: 'Desktop',
      icon: FiMonitor,
      width: '100%',
    },
    {
      id: 'tablet',
      label: 'Tablet',
      icon: FiTablet,
      width: '768px',
    },
    {
      id: 'mobile',
      label: 'Mobile',
      icon: FiSmartphone,
      width: '390px',
    },
  ]

  const width = devices.find(
    (item) => item.id === device
  ).width

  const image = safeImage(form.image)
  const registration = safeUrl(form.registrationUrl)
  const source = safeUrl(form.sourceUrl)

  const features = eventAccessibility.filter(
    (item) => form.accessibility?.includes(item.id)
  )

  const content = cleanContent(form.content)

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-slate-100 p-4 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Event Preview
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Private preview before public publishing.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm"
        >
          <FiX />
          Close Preview
        </button>

      </div>

      <div className="flex flex-wrap justify-center gap-2">

        {devices.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={device === item.id}
            onClick={() => setDevice(item.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
              device === item.id
                ? 'bg-violet-600 text-white'
                : 'bg-white text-slate-600'
            }`}
          >
            <item.icon />
            {item.label}
          </button>
        ))}

      </div>

      <article
        style={{ width, maxWidth: '100%' }}
        className="mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white"
      >

        {form.showImage && image && failedImage !== image && (
          <img
            src={image}
            alt={form.imageAlt || ''}
            onError={() => setFailedImage(image)}
            referrerPolicy="no-referrer"
            className="max-h-[650px] w-full bg-slate-100 object-contain"
          />
        )}

        {form.showImage && image && failedImage === image && (
          <p className="bg-slate-100 p-5 text-center text-sm text-slate-500">
            Event poster unavailable.
          </p>
        )}

        <div className="space-y-6 p-5 sm:p-8">

          <div className="flex flex-wrap gap-2">

            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              {form.category || 'Event'}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize text-slate-600">
              {form.format}
            </span>

            {form.verificationStatus === 'verified' && (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
                Admin Verified
              </span>
            )}

            {form.status === 'cancelled' && (
              <span className="rounded-full bg-red-100 px-3 py-1 text-xs text-red-700">
                Cancelled
              </span>
            )}

          </div>

          <div>
            <h2 className="break-words text-3xl font-extrabold text-slate-900">
              {form.title || 'Untitled Event'}
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Organized by {form.organizer || 'Not specified'}
            </p>

            <p className="mt-4 break-words leading-relaxed text-slate-600">
              {form.excerpt}
            </p>
          </div>

          <div className="space-y-4 rounded-2xl bg-slate-50 p-5">

            <div className="flex items-start gap-3">
              <FiCalendar className="mt-1 shrink-0 text-violet-600" />

              <div className="text-sm">
                <p className="font-bold">Event Schedule</p>

                <p>
                  Start: {displayDate(form.startAt, form.timezone)}
                </p>

                <p>
                  End: {displayDate(form.endAt, form.timezone)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FiGlobe className="mt-1 shrink-0 text-violet-600" />

              <div className="text-sm">
                <p className="font-bold">Timezone</p>
                <p>{form.timezone || 'Not specified'}</p>
              </div>
            </div>

            {form.format !== 'online' && (
              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-violet-600" />

                <div className="break-words text-sm">
                  <p className="font-bold">Location</p>
                  <p>{form.venue || 'Venue not specified'}</p>
                  <p>
                    {[form.city, form.country].filter(Boolean).join(', ')}
                  </p>
                </div>
              </div>
            )}

            {form.format !== 'in-person' && (
              <div className="text-sm">
                <p className="font-bold">Online Platform</p>
                <p>{form.onlinePlatform || 'Not specified'}</p>
              </div>
            )}

          </div>

          <section className="space-y-3">

            <h3 className="text-xl font-bold">
              About This Event
            </h3>

            {content ? (
              <div
                className="break-words leading-relaxed text-slate-700 [&_p]:mb-4 [&_h2]:my-4 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:pl-4"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : (
              <p className="text-sm text-slate-500">
                No event description yet.
              </p>
            )}

          </section>

          <section className="space-y-3 border-t border-slate-200 pt-6">

            <h3 className="text-xl font-bold">
              Accessibility
            </h3>

            <p className="text-sm">
              Sign language: {form.signLanguage || 'Not confirmed'}
            </p>

            <div className="flex flex-wrap gap-2">
              {features.map((item) => (
                <span
                  key={item.id}
                  className="rounded-full bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700"
                >
                  {item.label}
                </span>
              ))}
            </div>

            {!features.length && (
              <p className="text-sm text-slate-500">
                Accessibility features not yet confirmed.
              </p>
            )}

            <p className="whitespace-pre-wrap break-words text-sm text-slate-600">
              {form.accessibilityNotes}
            </p>

          </section>

          <section className="space-y-4 rounded-2xl bg-violet-50 p-5">

            <h3 className="font-bold">
              Registration & Tickets
            </h3>

            <p className="text-sm font-semibold">
              {form.priceType === 'free'
                ? 'Free Event'
                : form.priceType === 'paid'
                  ? form.priceDetails || 'Paid Event'
                  : 'Price not confirmed'}
            </p>

            {form.registrationDeadline && (
              <p className="text-sm">
                Registration deadline: {form.registrationDeadline}
              </p>
            )}

            {registration && form.status !== 'cancelled' ? (
              <a
                href={registration}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-bold text-white"
              >
                Official Registration
                <FiExternalLink />
              </a>
            ) : (
              <p className="text-sm text-slate-600">
                {form.status === 'cancelled'
                  ? 'Event cancelled.'
                  : 'Registration link not available.'}
              </p>
            )}

            <p className="text-xs text-slate-500">
              Registration and payments are handled by the official organizer.
            </p>

          </section>

          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 break-words text-sm font-semibold text-violet-700"
            >
              Original Event Announcement
              <FiExternalLink />
            </a>
          )}

        </div>

      </article>

    </section>
  )
}
