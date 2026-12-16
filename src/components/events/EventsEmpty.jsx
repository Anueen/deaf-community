import {
  FiCalendar,
  FiSearch,
  FiRefreshCw,
} from 'react-icons/fi'

export default function EventsEmpty({
  hasEvents = false,
  hasFilters = false,
  phase = 'upcoming',
  onReset,
}) {
  const isFiltered = hasEvents && hasFilters

  const Icon = isFiltered ? FiSearch : FiCalendar

  const titles = {
    upcoming: 'No upcoming events yet',
    ongoing: 'No ongoing events right now',
    past: 'No past events available',
    all: 'No events published yet',
  }

  const title = isFiltered
    ? 'No matching events found'
    : titles[phase] || titles.all

  const description = isFiltered
    ? 'Try a different search, country, category or sign language.'
    : 'We are building a directory of verified Deaf community events. New events will appear here when published.'

  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center sm:py-24">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-100 text-4xl text-violet-600">
        <Icon aria-hidden="true" />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        {description}
      </p>

      {hasFilters && (
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
        >
          <FiRefreshCw aria-hidden="true" />
          Clear Filters
        </button>
      )}

    </div>
  )
}
