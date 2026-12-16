import LanguageExport from '../components/languages/LanguageExport'
import { useEffect, useState } from 'react'

import {
  FiGlobe,
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiRefreshCw,
  FiCheckCircle,
  FiFileText,
  FiStar,
  FiChevronLeft,
  FiChevronRight,
  FiAlertCircle,
} from 'react-icons/fi'

import {
  getLanguages,
  createLanguage,
  updateLanguage,
  deleteLanguage,
} from '../services/languageService'

import {
  languageRegions,
} from '../config/languageConfig'

import LanguageForm from '../components/languages/LanguageForm'
import LanguagePreview from '../components/languages/LanguagePreview'

const PAGE_SIZE = 10

const filterClass =
  'rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500'

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between gap-3">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={20} aria-hidden="true" />
        </div>

      </div>

      <p className="mt-3 text-3xl font-extrabold text-slate-900">
        {value}
      </p>

    </div>
  )
}

function ActionButton({
  label,
  icon: Icon,
  onClick,
  disabled = false,
  danger = false,
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg p-2.5 transition disabled:opacity-40 ${
        danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
      }`}
    >
      <Icon size={17} />
    </button>
  )
}

function getTime(value) {
  if (value?.toMillis) return value.toMillis()

  const time = new Date(value).getTime()

  return Number.isFinite(time) ? time : 0
}

function formatDate(value) {
  const time = getTime(value)

  if (!time) return '-'

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(time))
}

export default function Languages() {

  const [languages, setLanguages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('all')
  const [status, setStatus] = useState('all')
  const [featured, setFeatured] = useState('all')
  const [sort, setSort] = useState('name')
  const [page, setPage] = useState(1)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [preview, setPreview] = useState(null)
  const [deleting, setDeleting] = useState(null)

  async function loadLanguages() {
    setLoading(true)
    setError('')

    try {
      const data = await getLanguages()
      setLanguages(data)
    } catch (error) {
      setError(
        error.message || 'Unable to load languages.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getLanguages()
      .then(data => {
        if (active) setLanguages(data)
      })
      .catch(error => {
        if (active) {
          setError(
            error.message || 'Unable to load languages.'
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

  const stats = {
    total: languages.length,

    published: languages.filter(
      item => item.status === 'published'
    ).length,

    drafts: languages.filter(
      item => item.status === 'draft'
    ).length,

    featured: languages.filter(
      item =>
        item.featured &&
        item.status === 'published'
    ).length,
  }

  const keyword = search.trim().toLowerCase()

  const filtered = languages
    .filter(language => {

      const searchable = [
        language.name,
        language.code,
        language.country,
        language.region,
        language.slug,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return (
        (!keyword || searchable.includes(keyword)) &&

        (region === 'all' ||
          language.region === region) &&

        (status === 'all' ||
          language.status === status) &&

        (featured === 'all' ||
          Boolean(language.featured) ===
            (featured === 'yes'))
      )
    })
    .sort((a, b) => {

      if (sort === 'newest') {
        return getTime(b.createdAt) -
          getTime(a.createdAt)
      }

      if (sort === 'updated') {
        return getTime(b.updatedAt) -
          getTime(a.updatedAt)
      }

      if (sort === 'country') {
        return a.country.localeCompare(b.country)
      }

      return a.name.localeCompare(b.name)
    })

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function changeFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function clearFilters() {
    setSearch('')
    setRegion('all')
    setStatus('all')
    setFeatured('all')
    setSort('name')
    setPage(1)
  }

  function openCreate() {
    setEditing(null)
    setMessage('')
    setShowForm(true)
  }

  function openEdit(language) {
    setEditing(language)
    setMessage('')
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
  }

  async function handleSave(data) {

    if (editing) {
      await updateLanguage(editing.id, data)
    } else {
      await createLanguage(data)
    }

    closeForm()

    setMessage(
      data.status === 'published'
        ? 'Language published to CMS successfully.'
        : 'Language draft saved successfully.'
    )

    await loadLanguages()
  }

  async function handleDelete(language) {

    if (deleting) return

    const confirmed = window.confirm(
      `Permanently delete "${language.name}" from the CMS? Related public pages will change after synchronization.`
    )

    if (!confirmed) return

    setDeleting(language.id)
    setError('')
    setMessage('')

    try {

      await deleteLanguage(language.id)

      setLanguages(previous =>
        previous.filter(
          item => item.id !== language.id
        )
      )

      setMessage('Language deleted successfully.')

    } catch (error) {

      setError(
        error.message || 'Unable to delete language.'
      )

    } finally {

      setDeleting(null)

    }
  }

  if (showForm) {
    return (
      <LanguageForm
        key={editing?.id || 'new'}
        language={editing}
        onSave={handleSave}
        onClose={closeForm}
      />
    )
  }

  if (preview) {
    return (
      <LanguagePreview
        form={preview}
        onClose={() => setPreview(null)}
      />
    )
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            Sign Languages
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage sign languages and Deaf culture information worldwide.
          </p>

        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <FiPlus size={19} />
          Add Language
        </button>

      </div>

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Languages"
          value={loading ? '-' : stats.total}
          icon={FiGlobe}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          title="Published"
          value={loading ? '-' : stats.published}
          icon={FiCheckCircle}
          color="bg-emerald-100 text-emerald-700"
        />

        <StatCard
          title="Drafts"
          value={loading ? '-' : stats.drafts}
          icon={FiFileText}
          color="bg-orange-100 text-orange-700"
        />

        <StatCard
          title="Featured"
          value={loading ? '-' : stats.featured}
          icon={FiStar}
          color="bg-amber-100 text-amber-700"
        />

      </div>

      {/* Notifications */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          <FiAlertCircle className="shrink-0" />
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <FiCheckCircle className="shrink-0" />
          {message}
        </div>
      )}

      <LanguageExport />

      {/* Filters */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">

        <div className="relative">

          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="search"
            aria-label="Search languages"
            placeholder="Search language, code or country..."
            value={search}
            onChange={event =>
              changeFilter(setSearch, event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500"
          />

        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">

          <select
            aria-label="Filter by region"
            value={region}
            onChange={event =>
              changeFilter(setRegion, event.target.value)
            }
            className={filterClass}
          >
            <option value="all">All Regions</option>

            {languageRegions.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={event =>
              changeFilter(setStatus, event.target.value)
            }
            className={filterClass}
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <select
            aria-label="Filter featured languages"
            value={featured}
            onChange={event =>
              changeFilter(setFeatured, event.target.value)
            }
            className={filterClass}
          >
            <option value="all">All Languages</option>
            <option value="yes">Featured</option>
            <option value="no">Not Featured</option>
          </select>

          <select
            aria-label="Sort languages"
            value={sort}
            onChange={event =>
              changeFilter(setSort, event.target.value)
            }
            className={filterClass}
          >
            <option value="name">Name A-Z</option>
            <option value="country">Country A-Z</option>
            <option value="newest">Newest First</option>
            <option value="updated">Recently Updated</option>
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className="rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold hover:bg-slate-200"
          >
            Clear Filters
          </button>

        </div>

      </section>

      {/* Language Table */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5">

          <div>

            <h2 className="font-bold text-slate-900">
              All Sign Languages
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {filtered.length} languages found
            </p>

          </div>

          <button
            type="button"
            onClick={loadLanguages}
            disabled={loading || Boolean(deleting)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium disabled:opacity-50"
          >
            <FiRefreshCw
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>

        </div>

        {loading ? (

          <div
            role="status"
            className="flex items-center justify-center gap-3 py-20 text-sm text-slate-500"
          >
            <FiRefreshCw className="animate-spin" />
            Loading languages...
          </div>

        ) : visible.length === 0 ? (

          <div className="px-5 py-20 text-center">

            <FiGlobe
              size={42}
              className="mx-auto text-violet-300"
            />

            <h3 className="mt-4 font-bold text-slate-900">
              {error
                ? 'Unable to load languages'
                : languages.length
                  ? 'No matching languages'
                  : 'No sign languages yet'}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {error
                ? 'Please refresh and try again.'
                : languages.length
                  ? 'Try changing your search or filters.'
                  : 'Add your first language to the CMS.'}
            </p>

            {!error && (
              <button
                type="button"
                onClick={
                  languages.length
                    ? clearFilters
                    : openCreate
                }
                className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
              >
                {languages.length
                  ? 'Clear Filters'
                  : 'Add Language'}
              </button>
            )}

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">

                <tr>
                  <th scope="col" className="px-5 py-4">Language</th>
                  <th scope="col" className="px-5 py-4">Country / Region</th>
                  <th scope="col" className="px-5 py-4">Status</th>
                  <th scope="col" className="px-5 py-4">Updated</th>
                  <th scope="col" className="px-5 py-4">Actions</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {visible.map(language => (

                  <tr
                    key={language.id}
                    className="hover:bg-slate-50"
                  >

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <span
                          className={`fi fi-${language.flag} shrink-0 text-2xl`}
                          aria-hidden="true"
                        />

                        <div>

                          <p className="font-semibold text-slate-900">
                            {language.name}
                          </p>

                          <div className="mt-1 flex items-center gap-2">

                            <span className={`rounded-md px-2 py-1 text-xs font-bold ${language.color}`}>
                              {language.code}
                            </span>

                            {language.featured && (
                              <FiStar
                                className="text-amber-500"
                                aria-label="Featured language"
                              />
                            )}

                          </div>

                        </div>

                      </div>

                    </td>

                    <td className="px-5 py-4">

                      <p className="font-medium text-slate-700">
                        {language.country}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {language.region}
                      </p>

                    </td>

                    <td className="px-5 py-4">

                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        language.status === 'published'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {language.status === 'published'
                          ? 'Published'
                          : 'Draft'}
                      </span>

                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                      {formatDate(language.updatedAt)}
                    </td>

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-1">

                        <ActionButton
                          label={`Preview ${language.name}`}
                          icon={FiEye}
                          onClick={() => setPreview(language)}
                        />

                        <ActionButton
                          label={`Edit ${language.name}`}
                          icon={FiEdit2}
                          disabled={Boolean(deleting)}
                          onClick={() => openEdit(language)}
                        />

                        <ActionButton
                          label={`Delete ${language.name}`}
                          icon={FiTrash2}
                          danger
                          disabled={Boolean(deleting)}
                          onClick={() => handleDelete(language)}
                        />

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* Pagination */}

        {!loading && filtered.length > 0 && (

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 p-5">

            <p className="text-xs text-slate-500">

              Showing {(currentPage - 1) * PAGE_SIZE + 1}
              {' - '}
              {Math.min(currentPage * PAGE_SIZE, filtered.length)}
              {' of '}
              {filtered.length}

            </p>

            <div className="flex items-center gap-3">

              <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage <= 1}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
              >
                <FiChevronLeft />
              </button>

              <span className="text-sm font-medium">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                aria-label="Next page"
                disabled={currentPage >= totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
              >
                <FiChevronRight />
              </button>

            </div>

          </div>

        )}

      </section>

      <p className="text-xs text-slate-500">
        CMS changes do not update the public website until
        the publishing synchronization is completed.
      </p>

    </div>
  )
}

