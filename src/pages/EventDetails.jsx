import EventStructuredData from '../components/seo/EventStructuredData'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  FiArrowLeft,
  FiCheckCircle,
  FiCalendar,
  FiGlobe,
  FiStar,
} from 'react-icons/fi'

import SEO from '../components/seo/SEO'
import NotFound from './NotFound'

import EventInformation from '../components/events/EventInformation'
import EventAccessibility from '../components/events/EventAccessibility'
import EventRegistration from '../components/events/EventRegistration'
import EventShare from '../components/events/EventShare'

import { events } from '../data/events'

import {
  getPublicEvents,
  getEventPhase,
  getSafeImage,
  getFormatLabel,
} from '../utils/eventUtils'

import {
  getEventDescription,
} from '../utils/eventContent'

const publicEvents = getPublicEvents(events)

function EventArticle({ event }) {
  const [now, setNow] = useState(null)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const refreshTime = () => setNow(Date.now())

    refreshTime()

    const timer = setInterval(refreshTime, 60000)

    return () => clearInterval(timer)
  }, [])

  const phase = now === null
    ? null
    : getEventPhase(event, now)

  const image = event.showImage
    ? getSafeImage(event.image)
    : ''

  const description = getEventDescription(event.content)

  return (
    <>
      <SEO
        title={
          event.seoTitle ||
          event.title
        }
        description={
          event.seoDescription || event.excerpt
        }
        path={`/events/${event.slug}`}
        image={image || undefined}
      />

      <EventStructuredData event={event} />
      <section className="px-5 pb-24 pt-32 sm:pt-36">
        <div className="mx-auto max-w-7xl">

          <Link
            to="/events"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
          >
            <FiArrowLeft aria-hidden="true" />
            Back to Events
          </Link>

          <header className="rounded-[32px] bg-[#f0ebff] p-6 sm:p-10 lg:p-14">

            <div className="flex flex-wrap items-center gap-3">

              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-violet-700">
                {event.category}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-800">
                <FiCheckCircle aria-hidden="true" />
                Verified Event
              </span>

              {event.featured && (
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-800">
                  <FiStar aria-hidden="true" />
                  Featured
                </span>
              )}

              {phase && phase !== 'unknown' && (
                <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold capitalize text-slate-700">
                  {phase}
                </span>
              )}

            </div>

            <h1 className="mt-6 max-w-5xl break-words text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {event.title}
            </h1>

            <p className="mt-4 text-sm text-slate-600">
              Organized by
              {' '}
              <span className="font-bold text-slate-900">
                {event.organizer}
              </span>
            </p>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {event.excerpt}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-700">
              <FiGlobe aria-hidden="true" />
              {getFormatLabel(event.format)}
            </div>

          </header>

          {image && !imageError && (
            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">

              <img
                src={image}
                alt={event.imageAlt || ''}
                decoding="async"
                onError={() => setImageError(true)}
                className="mx-auto max-h-[650px] w-full object-contain"
              />

            </div>
          )}

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">

            <div className="min-w-0 space-y-8">

              <EventInformation event={event} />

              <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">

                <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
                  <FiCalendar
                    aria-hidden="true"
                    className="text-violet-600"
                  />
                  About this event
                </h2>

                <div className="mt-6 whitespace-pre-wrap break-words text-base leading-8 text-slate-600">
                  {description || event.excerpt}
                </div>

              </article>

              <EventAccessibility event={event} />

            </div>

            <div className="min-w-0 space-y-6 lg:sticky lg:top-28">

              <EventRegistration
                event={event}
                now={now}
              />

              <EventShare event={event} />

              <div className="rounded-2xl bg-violet-50 p-5">

                <h2 className="text-sm font-bold text-violet-900">
                  Event Information Notice
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-violet-800">
                  Event details may change. Always confirm
                  schedules, accessibility and registration
                  with the official organizer before attending.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>
    </>
  )
}

export default function EventDetails() {
  const { slug } = useParams()

  const event = publicEvents.find(
    item => item.slug === slug
  )

  if (!event) {
    return <NotFound />
  }

  return (
    <EventArticle
      key={event.slug}
      event={event}
    />
  )
}


