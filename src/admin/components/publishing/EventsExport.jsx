import { useState } from 'react'

import {
  FiDownload,
  FiShield,
  FiCheckCircle,
  FiRefreshCw,
  FiAlertCircle,
  FiGlobe,
} from 'react-icons/fi'

import {
  prepareEventsExport,
  downloadEventsExport,
} from '../../services/eventExportService'

export default function EventsExport() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function prepareExport() {
    setLoading(true)
    setError('')
    setMessage('')
    setResult(null)

    try {
      const data = await prepareEventsExport()

      setResult(data)
    } catch (error) {
      setError(
        error.message || 'Unable to prepare event export.'
      )
    } finally {
      setLoading(false)
    }
  }

  function downloadExport() {
    if (!result) return

    if (
      result.count === 0 &&
      !window.confirm(
        'No published events. Exporting this snapshot can remove all public event listings after deployment. Continue?'
      )
    ) {
      return
    }

    downloadEventsExport(result)

    setMessage('Event export download requested.')
  }

  return (
    <section className="rounded-2xl border border-violet-100 bg-white p-5 sm:p-6">

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xl text-violet-700">
            <FiGlobe aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Public Website Publishing
            </h2>

            <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500">
              Prepare verified and published events
              for the public Deaf Community website.
            </p>
          </div>

        </div>

        <button
          type="button"
          disabled={loading}
          onClick={prepareExport}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? 'animate-spin' : ''}
            aria-hidden="true"
          />

          {loading
            ? 'Preparing...'
            : 'Prepare Export'}
        </button>

      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl bg-emerald-50 p-4">

        <FiShield
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-emerald-700"
        />

        <p className="text-xs leading-relaxed text-emerald-800">
          Only verified and published events are exported.
          Drafts, cancelled events, admin accounts and
          private CMS metadata are excluded.
        </p>

      </div>

      {result && (
        <div className="mt-5 rounded-xl border border-slate-200 p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Events ready for export
              </p>

              <p className="mt-2 text-3xl font-extrabold text-violet-700">
                {result.count}
              </p>
            </div>

            <button
              type="button"
              onClick={downloadExport}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <FiDownload aria-hidden="true" />
              Download JSON
            </button>

          </div>

          <p className="mt-4 text-xs text-slate-500">
            Snapshot prepared:
            {' '}
            {new Date(result.exportedAt).toLocaleString()}
          </p>

          {result.count === 0 && (
            <p className="mt-3 text-sm text-amber-700">
              No verified published events are available.
            </p>
          )}

          <p className="mt-3 text-xs text-slate-500">
            Prepare a fresh export after changing any events.
            Downloading does not deploy the public website.
          </p>

        </div>
      )}

      {error && (
        <div role="alert" className="mt-5 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <FiAlertCircle className="shrink-0" />
          {error}
        </div>
      )}

      {message && (
        <div role="status" className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <FiCheckCircle />
          {message}
        </div>
      )}

    </section>
  )
}
