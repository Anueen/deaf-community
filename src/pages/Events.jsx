import { useEffect, useState } from 'react'

import SEO from '../components/seo/SEO'
import EventsHero from '../components/events/EventsHero'
import EventFilters from '../components/events/EventFilters'
import EventCard from '../components/events/EventCard'
import EventsEmpty from '../components/events/EventsEmpty'

import { events } from '../data/events'

import {
  getPublicEvents,
  getEventPhase,
} from '../utils/eventUtils'

const initialFilters = {
  search: '',
  country: 'all',
  format: 'all',
  signLanguage: 'all',
  category: 'all',
  phase: 'upcoming',
  freeOnly: false,
}

const publicEvents = getPublicEvents(events)

function getOptions(field) {
  return [...new Set(
    publicEvents
      .map(event => event[field])
      .filter(Boolean)
  )].sort((a, b) => a.localeCompare(b))
}

const countries = getOptions('country')
const categories = getOptions('category')
const languages = getOptions('signLanguage')

export default function Events() {
  const [filters, setFilters] = useState(initialFilters)
  const [now, setNow] = useState(null)

  useEffect(() => {
    const refreshTime = () => setNow(Date.now())

    refreshTime()

    const timer = setInterval(refreshTime, 60000)

    return () => clearInterval(timer)
  }, [])

  function handleChange(name, value) {
    setFilters(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  function resetFilters() {
    setFilters({ ...initialFilters })
  }

  const hasFilters =
    filters.search.trim() !== '' ||
    filters.country !== 'all' ||
    filters.format !== 'all' ||
    filters.signLanguage !== 'all' ||
    filters.category !== 'all' ||
    filters.freeOnly

  const search = filters.search.trim().toLowerCase()

  const matchingEvents = publicEvents.filter(event => {
    const searchableText = [
      event.title,
      event.excerpt,
      event.organizer,
      event.country,
      event.city,
      event.venue,
      event.category,
      event.signLanguage,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return (
      (!search || searchableText.includes(search)) &&

      (filters.country === 'all' ||
        event.country === filters.country) &&

      (filters.format === 'all' ||
        event.format === filters.format) &&

      (filters.signLanguage === 'all' ||
        event.signLanguage === filters.signLanguage) &&

      (filters.category === 'all' ||
        event.category === filters.category) &&

      (!filters.freeOnly || event.priceType === 'free')
    )
  })

  const counts = {
    upcoming: 0,
    ongoing: 0,
    past: 0,
    all: matchingEvents.length,
  }

  if (now !== null) {
    matchingEvents.forEach(event => {
      const phase = getEventPhase(event, now)

      if (phase in counts) {
        counts[phase] += 1
      }
    })
  }

  const visibleEvents = matchingEvents
    .filter(event =>
      now === null ||
      filters.phase === 'all' ||
      getEventPhase(event, now) === filters.phase
    )
    .sort((a, b) => {
      const first = new Date(a.startAt).getTime()
      const second = new Date(b.startAt).getTime()

      if (filters.phase === 'past') {
        return second - first
      }

      return first - second
    })

  return (
    <>
      <SEO
        title="Global Deaf Events"
        description="Discover verified Deaf events, sign language workshops, conferences and community gatherings in India and around the world."
        path="/events"
      />

      <EventsHero />

      <section
        id="discover-events"
        className="scroll-mt-28 px-5 pb-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Explore Worldwide
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Discover Events
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Find community gatherings, workshops,
              conferences and accessible events across
              different countries and sign languages.
            </p>
          </div>

          <EventFilters
            filters={filters}
            onChange={handleChange}
            onReset={resetFilters}
            countries={countries}
            categories={categories}
            languages={languages}
            counts={counts}
          />

          <div className="mb-5 mt-8 flex flex-wrap items-center justify-between gap-3">

            <p
              aria-live="polite"
              className="text-sm text-slate-600"
            >
              <span className="font-bold text-slate-900">
                {visibleEvents.length}
              </span>
              {' '}
              {visibleEvents.length === 1
                ? 'event'
                : 'events'} found
            </p>

            <span className="text-xs font-medium text-slate-500">
              Verified event listings
            </span>

          </div>

          {visibleEvents.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleEvents.map(event => (
                <EventCard
                  key={event.slug}
                  event={event}
                  now={now ?? 0}
                />
              ))}
            </div>
          ) : (
            <EventsEmpty
              hasEvents={publicEvents.length > 0}
              hasFilters={hasFilters}
              phase={filters.phase}
              onReset={resetFilters}
            />
          )}

          <div className="mt-10 rounded-2xl border border-violet-100 bg-violet-50 p-5 sm:p-6">
            <h3 className="font-bold text-violet-900">
              About event listings
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-violet-800">
              Event information is reviewed against official
              sources before publication. Please confirm
              schedules, accessibility arrangements and
              registration details directly with the organizer
              before attending.
            </p>
          </div>

        </div>
      </section>
    </>
  )
}

