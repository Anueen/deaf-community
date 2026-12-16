import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  FiCalendar,
  FiMapPin,
  FiGlobe,
  FiClock,
  FiCheckCircle,
  FiArrowRight,
  FiStar,
} from 'react-icons/fi'

import {
  getEventPhase,
  formatEventDate,
  getFormatLabel,
  getPriceLabel,
  getEventLocation,
  getSafeImage,
} from '../../utils/eventUtils'

const phaseColors = {
  upcoming: 'bg-violet-50 text-violet-700',
  ongoing: 'bg-emerald-50 text-emerald-700',
  past: 'bg-slate-100 text-slate-600',
  unknown: 'bg-slate-100 text-slate-600',
}

const accessibilityLabels = {
  interpreters: 'Sign Language Interpreters',
  captions: 'Live Captions',
  deafLed: 'Deaf-led',
  wheelchair: 'Wheelchair Accessible',
  visualAlerts: 'Visual Announcements',
  accessibleMaterials: 'Accessible Materials',
}

export default function EventCard({ event, now }) {
  const [imageError, setImageError] = useState(false)

  const phase = getEventPhase(event, now)

  const image = event.showImage
    ? getSafeImage(event.image)
    : ''

  const location = getEventLocation(event)

  const accessibility = (event.accessibility || [])
    .map(item => accessibilityLabels[item])
    .filter(Boolean)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">

      <div className="relative aspect-[16/10] overflow-hidden bg-violet-50">

        {image && !imageError ? (
          <img
            src={image}
            alt={event.imageAlt || ''}
            loading="lazy"
            decoding="async"
            width="640"
            height="400"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-50 to-violet-100 text-violet-400">
            <FiCalendar
              aria-hidden="true"
              className="text-5xl"
            />
            <span className="text-xs font-semibold uppercase tracking-widest">
              Deaf Community Events
            </span>
          </div>
        )}

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm">
            {getFormatLabel(event.format)}
          </span>
        </div>

        {event.featured && (
          <div className="absolute right-4 top-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800">
              <FiStar />
              Featured
            </span>
          </div>
        )}

      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">

        <div className="flex flex-wrap items-center gap-2">

          <span className="text-xs font-bold uppercase tracking-wide text-violet-700">
            {event.category}
          </span>

          {event.verificationStatus === 'verified' && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <FiCheckCircle aria-hidden="true" />
              Verified
            </span>
          )}

        </div>

        <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900">
          <Link
            to={`/events/${event.slug}`}
            className="transition-colors hover:text-violet-700"
          >
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 text-xs text-slate-500">
          Organized by {event.organizer}
        </p>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {event.excerpt}
        </p>

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">

          <div className="flex items-start gap-3 text-sm text-slate-600">
            <FiCalendar
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-violet-600"
            />

            <div>
              <time dateTime={event.startAt}>
                {formatEventDate(event.startAt, event.timezone)}
              </time>

              <p className="mt-1 text-xs text-slate-500">
                {event.timezone}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 text-sm text-slate-600">
            {event.format === 'online' ? (
              <FiGlobe className="mt-0.5 shrink-0 text-violet-600" />
            ) : (
              <FiMapPin className="mt-0.5 shrink-0 text-violet-600" />
            )}

            <span>{location || 'Location not confirmed'}</span>
          </div>

          <div className="flex items-center gap-3">
            <FiClock
              aria-hidden="true"
              className="text-violet-600"
            />

            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${phaseColors[phase]}`}>
              {phase}
            </span>
          </div>

        </div>

        {event.signLanguage && (
          <div className="mt-4 text-xs text-slate-600">
            <span className="font-semibold">
              Sign language:
            </span>
            {' '}{event.signLanguage}
          </div>
        )}

        {accessibility.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {accessibility.slice(0, 3).map(label => (
              <span
                key={label}
                className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700"
              >
                {label}
              </span>
            ))}

            {accessibility.length > 3 && (
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                +{accessibility.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">

            <span className={`text-sm font-bold ${
              event.priceType === 'free'
                ? 'text-emerald-700'
                : 'text-slate-700'
            }`}>
              {getPriceLabel(event)}
            </span>

            <Link
              to={`/events/${event.slug}`}
              aria-label={`View event: ${event.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2.5 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-600 hover:text-white"
            >
              View Event
              <FiArrowRight aria-hidden="true" />
            </Link>

          </div>
        </div>

      </div>

    </article>
  )
}
