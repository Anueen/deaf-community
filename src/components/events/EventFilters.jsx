import { FiSearch, FiX } from 'react-icons/fi'

const selectClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-600">
        {label}
      </span>

      <select
        value={value}
        onChange={event => onChange(event.target.value)}
        className={selectClass}
      >
        <option value="all">All {label}</option>

        {options.map(option => {
          const item =
            typeof option === 'string'
              ? { value: option, label: option }
              : option

          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          )
        })}
      </select>
    </label>
  )
}

export default function EventFilters({
  filters,
  onChange,
  onReset,
  countries = [],
  categories = [],
  languages = [],
  counts = {},
}) {
  const tabs = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'past', label: 'Past Events' },
    { value: 'all', label: 'All Events' },
  ]

  return (
    <div className="space-y-6">

      <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">

        <div className="relative">
          <FiSearch
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400"
          />

          <input
            type="search"
            aria-label="Search events"
            placeholder="Search events, organizers, locations..."
            value={filters.search}
            onChange={event =>
              onChange('search', event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <FilterSelect
            label="Countries"
            value={filters.country}
            options={countries}
            onChange={value => onChange('country', value)}
          />

          <FilterSelect
            label="Formats"
            value={filters.format}
            options={[
              { value: 'online', label: 'Online' },
              { value: 'in-person', label: 'In Person' },
              { value: 'hybrid', label: 'Hybrid' },
            ]}
            onChange={value => onChange('format', value)}
          />

          <FilterSelect
            label="Sign Languages"
            value={filters.signLanguage}
            options={languages}
            onChange={value =>
              onChange('signLanguage', value)
            }
          />

          <FilterSelect
            label="Categories"
            value={filters.category}
            options={categories}
            onChange={value => onChange('category', value)}
          />

        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={filters.freeOnly}
              onChange={event =>
                onChange('freeOnly', event.target.checked)
              }
              className="h-4 w-4 accent-violet-600"
            />
            Free events only
          </label>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50"
          >
            <FiX />
            Clear Filters
          </button>

        </div>
      </div>

      <div
        role="group"
        aria-label="Filter events by schedule"
        className="flex flex-wrap gap-2"
      >
        {tabs.map(tab => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={filters.phase === tab.value}
            onClick={() => onChange('phase', tab.value)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${
              filters.phase === tab.value
                ? 'bg-violet-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-violet-50'
            }`}
          >
            {tab.label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                filters.phase === tab.value
                  ? 'bg-white/20'
                  : 'bg-slate-100'
              }`}
            >
              {counts[tab.value] ?? 0}
            </span>
          </button>
        ))}
      </div>

    </div>
  )
}
