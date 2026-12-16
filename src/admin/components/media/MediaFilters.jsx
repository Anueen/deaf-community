import {
  FiSearch,
  FiX,
} from 'react-icons/fi'

import {
  mediaCategories,
  mediaFormats,
} from '../../config/mediaConfig'

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

export default function MediaFilters({
  filters,
  onChange,
  counts,
}) {

  function update(name, value) {

    onChange({
      ...filters,
      [name]: value,
    })

  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">

        <div className="relative">

          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />

          <input
            type="search"
            aria-label="Search images"
            value={filters.search}
            onChange={event =>
              update('search', event.target.value)
            }
            placeholder="Search images..."
            className={`${inputClass} pl-11`}
          />

        </div>

        <select
          aria-label="Filter image format"
          value={filters.format}
          onChange={event =>
            update('format', event.target.value)
          }
          className={inputClass}
        >

          <option value="all">
            All Formats
          </option>

          {mediaFormats.map(format => (
            <option key={format} value={format}>
              {format.toUpperCase()}
            </option>
          ))}

        </select>

        <select
          aria-label="Sort images"
          value={filters.sort}
          onChange={event =>
            update('sort', event.target.value)
          }
          className={inputClass}
        >

          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>
          <option value="largest">Largest File</option>
          <option value="smallest">Smallest File</option>

        </select>

      </div>

      <div className="flex flex-wrap items-center gap-2">

        {mediaCategories.map(category => (

          <button
            key={category.id}
            type="button"
            aria-pressed={filters.category === category.id}
            onClick={() => update('category', category.id)}
            className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
              filters.category === category.id
                ? 'bg-violet-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-violet-50'
            }`}
          >

            {category.name}

            <span className="ml-2 opacity-75">
              {counts[category.id] || 0}
            </span>

          </button>

        ))}

        <button
          type="button"
          onClick={() => onChange({
            search: '',
            category: 'all',
            format: 'all',
            sort: 'newest',
          })}
          className="ml-auto inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-violet-700"
        >
          <FiX />
          Clear Filters
        </button>

      </div>

    </section>
  )
}
