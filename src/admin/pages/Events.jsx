import EventsExport from '../components/publishing/EventsExport'
import { useEffect, useState } from 'react'

import {
  FiCalendar,
  FiPlus,
  FiSearch,
  FiRefreshCw,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiShield,
  FiArchive,
} from 'react-icons/fi'

import EventForm from '../components/events/EventForm'
import EventPreview from '../components/events/EventPreview'

import {
  eventCategories,
  eventCountries,
} from '../config/eventConfig'

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventPhase,
  formatEventDate,
} from '../services/eventService'

const PAGE_SIZE = 10

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

const statusColors = {
  published: 'bg-emerald-50 text-emerald-700',
  draft: 'bg-amber-50 text-amber-700',
  cancelled: 'bg-red-50 text-red-700',
  verified: 'bg-emerald-50 text-emerald-700',
  pending: 'bg-amber-50 text-amber-700',
  rejected: 'bg-red-50 text-red-700',
  upcoming: 'bg-blue-50 text-blue-700',
  ongoing: 'bg-violet-50 text-violet-700',
  past: 'bg-slate-100 text-slate-600',
}

function StatusBadge({ value }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        statusColors[value] || 'bg-slate-100 text-slate-600'
      }`}
    >
      {value || 'Unknown'}
    </span>
  )
}

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
        <Icon size={22} />
      </div>

      <p className="text-3xl font-extrabold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-500">
        {title}
      </p>

    </div>
  )
}

function Filter({ label, value, onChange, options }) {
  return (
    <label className="block space-y-2">

      <span className="text-xs font-semibold text-slate-600">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      >
        <option value="all">All {label}</option>

        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

    </label>
  )
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  danger = false,
  disabled = false,
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition disabled:opacity-40 ${
        danger
          ? 'border-red-200 text-red-600 hover:bg-red-50'
          : 'border-slate-200 text-slate-600 hover:bg-violet-50 hover:text-violet-700'
      }`}
    >
      <Icon size={16} />
    </button>
  )
}

function getTime(value) {
  const time = value?.toMillis?.()
    ?? new Date(value).getTime()

  return Number.isFinite(time) ? time : 0
}

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [search, setSearch] = useState('')
  const [country, setCountry] = useState('all')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [format, setFormat] = useState('all')
  const [phase, setPhase] = useState('all')
  const [verification, setVerification] = useState('all')
  const [sort, setSort] = useState('soonest')
  const [page, setPage] = useState(1)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [preview, setPreview] = useState(null)
  const [deleting, setDeleting] = useState(null)

  async function loadEvents() {
    setLoading(true)
    setError('')

    try {
      const result = await getEvents()
      setEvents(result)
    } catch (loadError) {
      setError(
        loadError.message || 'Unable to load events.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getEvents()
      .then((result) => {
        if (active) setEvents(result)
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError.message || 'Unable to load events.'
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  const stats = {
    total: events.length,

    published: events.filter(
      (item) => item.status === 'published'
    ).length,

    drafts: events.filter(
      (item) => item.status === 'draft'
    ).length,

    upcoming: events.filter(
      (item) => getEventPhase(item, now) === 'upcoming'
    ).length,

    verified: events.filter(
      (item) => item.verificationStatus === 'verified'
    ).length,

    past: events.filter(
      (item) => getEventPhase(item, now) === 'past'
    ).length,
  }

  const filtered = events.filter((item) => {
    const keyword = search.trim().toLowerCase()

    const searchable = [
      item.title,
      item.organizer,
      item.country,
      item.city,
      item.venue,
      item.category,
      item.signLanguage,
    ].filter(Boolean).join(' ').toLowerCase()

    return (
      (!keyword || searchable.includes(keyword))

      && (country === 'all' || item.country === country)

      && (category === 'all' || item.category === category)

      && (status === 'all' || item.status === status)

      && (format === 'all' || item.format === format)

      && (
        phase === 'all'
        || getEventPhase(item, now) === phase
      )

      && (
        verification === 'all'
        || item.verificationStatus === verification
      )
    )
  })

  filtered.sort((a, b) => {
    if (sort === 'latest') {
      return getTime(b.startAt) - getTime(a.startAt)
    }

    if (sort === 'updated') {
      return getTime(b.updatedAt) - getTime(a.updatedAt)
    }

    if (sort === 'title') {
      return (a.title || '').localeCompare(b.title || '')
    }

    return getTime(a.startAt) - getTime(b.startAt)
  })

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleEvents = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function changeFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function clearFilters() {
    setSearch('')
    setCountry('all')
    setCategory('all')
    setStatus('all')
    setFormat('all')
    setPhase('all')
    setVerification('all')
    setSort('soonest')
    setPage(1)
  }

  function openCreate() {
    setEditing(null)
    setMessage('')
    setShowForm(true)
  }

  function openEdit(item) {
    setEditing(item)
    setMessage('')
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
  }

  async function handleSave(data) {
    if (editing) {
      await updateEvent(editing.id, data)
    } else {
      await createEvent(data)
    }

    closeForm()

    setMessage(
      data.status === 'published'
        ? 'Event published in CMS successfully.'
        : data.status === 'cancelled'
          ? 'Event marked as cancelled.'
          : 'Event draft saved successfully.'
    )

    await loadEvents()
  }

  async function handleDelete(item) {
    if (deleting) return

    if (!window.confirm(
      `Permanently delete "${item.title}"? This cannot be undone.`
    )) return

    setDeleting(item.id)
    setError('')
    setMessage('')

    try {
      await deleteEvent(item.id)

      setEvents((previous) =>
        previous.filter((event) => event.id !== item.id)
      )

      setMessage('Event deleted successfully.')
    } catch (deleteError) {
      setError(
        deleteError.message || 'Unable to delete event.'
      )
    } finally {
      setDeleting(null)
    }
  }

  if (showForm) {
    return (
      <EventForm
        key={editing?.id || 'new'}
        event={editing}
        onSave={handleSave}
        onClose={closeForm}
      />
    )
  }

  if (preview) {
    return (
      <EventPreview
        form={preview}
        onClose={() => setPreview(null)}
      />
    )
  }

  return (
    <section className="space-y-6">

      <title>Events Management | Deaf Community Admin</title>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Events Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage genuine Deaf community events worldwide.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700"
        >
          <FiPlus size={20} />
          Create Event
        </button>

      </div>

      <EventsExport />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">

        <StatCard
          title="Total Events"
          value={loading ? '-' : stats.total}
          icon={FiCalendar}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          title="Published"
          value={loading ? '-' : stats.published}
          icon={FiCheckCircle}
          color="bg-emerald-100 text-emerald-700"
        />

        <StatCard
          title="Upcoming"
          value={loading ? '-' : stats.upcoming}
          icon={FiClock}
          color="bg-blue-100 text-blue-700"
        />

        <StatCard
          title="Drafts"
          value={loading ? '-' : stats.drafts}
          icon={FiFileText}
          color="bg-amber-100 text-amber-700"
        />

        <StatCard
          title="Verified"
          value={loading ? '-' : stats.verified}
          icon={FiShield}
          color="bg-teal-100 text-teal-700"
        />

        <StatCard
          title="Past Events"
          value={loading ? '-' : stats.past}
          icon={FiArchive}
          color="bg-slate-100 text-slate-600"
        />

      </div>

      {message && (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {message}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

        <div className="relative">

          <FiSearch className="absolute left-4 top-4 text-slate-400" />

          <input
            type="search"
            aria-label="Search events"
            value={search}
            onChange={(e) =>
              changeFilter(setSearch, e.target.value)
            }
            placeholder="Search events, organizers, countries or cities..."
            className={`${inputClass} pl-11`}
          />

        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          <Filter
            label="Countries"
            value={country}
            onChange={(value) =>
              changeFilter(setCountry, value)
            }
            options={[...new Set(eventCountries)]}
          />

          <Filter
            label="Categories"
            value={category}
            onChange={(value) =>
              changeFilter(setCategory, value)
            }
            options={eventCategories}
          />

          <Filter
            label="Statuses"
            value={status}
            onChange={(value) =>
              changeFilter(setStatus, value)
            }
            options={['draft', 'published', 'cancelled']}
          />

          <Filter
            label="Formats"
            value={format}
            onChange={(value) =>
              changeFilter(setFormat, value)
            }
            options={['online', 'in-person', 'hybrid']}
          />

          <Filter
            label="Event Phases"
            value={phase}
            onChange={(value) =>
              changeFilter(setPhase, value)
            }
            options={['upcoming', 'ongoing', 'past']}
          />

          <Filter
            label="Verification"
            value={verification}
            onChange={(value) =>
              changeFilter(setVerification, value)
            }
            options={['pending', 'verified', 'rejected']}
          />

          <label className="block space-y-2">

            <span className="text-xs font-semibold text-slate-600">
              Sort Events
            </span>

            <select
              value={sort}
              onChange={(e) =>
                changeFilter(setSort, e.target.value)
              }
              className={inputClass}
            >
              <option value="soonest">Earliest Event Date</option>
              <option value="latest">Latest Event Date</option>
              <option value="updated">Recently Updated</option>
              <option value="title">Title A-Z</option>
            </select>

          </label>

          <div className="flex items-end">

            <button
              type="button"
              onClick={clearFilters}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-600"
            >
              Clear Filters
            </button>

          </div>

        </div>

      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <div className="flex items-center justify-between border-b border-slate-200 p-5">

          <div>
            <h2 className="font-bold text-slate-900">
              All Events
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {filtered.length} matching events
            </p>
          </div>

          <button
            type="button"
            onClick={loadEvents}
            disabled={loading || Boolean(deleting)}
            className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-40"
          >
            <FiRefreshCw />
            Refresh
          </button>

        </div>

        {loading ? (
          <div
            role="status"
            className="p-12 text-center text-sm text-slate-500"
          >
            Loading events...
          </div>
        ) : error && !events.length ? (
          <div className="p-12 text-center text-sm text-red-600">
            Unable to retrieve events. Please try Refresh.
          </div>
        ) : !visibleEvents.length ? (
          <div className="flex flex-col items-center gap-4 p-12 text-center">

            <FiCalendar size={48} className="text-slate-300" />

            <h3 className="font-bold text-slate-900">
              {events.length ? 'No matching events' : 'No events yet'}
            </h3>

            <p className="text-sm text-slate-500">
              {events.length
                ? 'Try changing your search or filters.'
                : 'Create your first genuine Deaf community event.'}
            </p>

            <button
              type="button"
              onClick={events.length ? clearFilters : openCreate}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white"
            >
              {events.length ? 'Clear Filters' : 'Create Event'}
            </button>

          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1050px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">

                <tr>
                  <th className="p-4">Event</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Schedule</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Verification</th>
                  <th className="p-4">Actions</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {visibleEvents.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50"
                  >

                    <td className="max-w-[280px] p-4">

                      <p className="break-words font-bold text-slate-900">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.organizer}
                      </p>

                      <p className="mt-1 text-xs text-violet-600">
                        {item.category}
                      </p>

                      {item.featured && (
                        <span className="mt-2 inline-block text-xs font-semibold text-amber-600">
                          Featured
                        </span>
                      )}

                    </td>

                    <td className="p-4">

                      <p className="font-medium">
                        {item.country || 'Global'}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.city || ''}
                      </p>

                      <p className="mt-1 text-xs capitalize text-violet-600">
                        {item.format}
                      </p>

                    </td>

                    <td className="p-4">

                      <p className="font-medium">
                        {formatEventDate(
                          item.startAt,
                          item.timezone
                        )}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.timezone}
                      </p>

                      <div className="mt-2">
                        <StatusBadge
                          value={getEventPhase(item, now)}
                        />
                      </div>

                    </td>

                    <td className="p-4">
                      <StatusBadge value={item.status} />
                    </td>

                    <td className="p-4">
                      <StatusBadge
                        value={item.verificationStatus}
                      />
                    </td>

                    <td className="p-4">

                      <div className="flex gap-2">

                        <ActionButton
                          icon={FiEye}
                          label="Preview event"
                          onClick={() => setPreview(item)}
                          disabled={Boolean(deleting)}
                        />

                        <ActionButton
                          icon={FiEdit2}
                          label="Edit event"
                          onClick={() => openEdit(item)}
                          disabled={Boolean(deleting)}
                        />

                        <ActionButton
                          icon={FiTrash2}
                          label="Delete event"
                          danger
                          disabled={Boolean(deleting)}
                          onClick={() => handleDelete(item)}
                        />

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-5">

            <p className="text-xs text-slate-500">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex gap-2">

              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>

            </div>

          </div>
        )}

      </section>

      <p className="text-xs text-slate-500">
        Published events remain in the CMS until public website synchronization is completed.
      </p>

    </section>
  )
}

