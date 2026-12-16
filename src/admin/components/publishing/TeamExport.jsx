import { useState } from 'react'

import {
  FiDownload,
  FiFileText,
  FiRefreshCw,
  FiCheckCircle,
  FiShield,
} from 'react-icons/fi'

import {
  prepareTeamExport,
  downloadTeamExport,
} from '../../services/teamExportService'

export default function TeamExport() {

  const [snapshot, setSnapshot] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handlePrepare() {

    setLoading(true)
    setError('')
    setSnapshot(null)

    try {

      const data = await prepareTeamExport()

      setSnapshot(data)

    } catch (error) {

      setError(
        error.message || 'Unable to prepare team export.'
      )

    } finally {

      setLoading(false)

    }
  }

  async function handleDownload() {

    setLoading(true)
    setError('')

    try {

      // Fetch fresh data before downloading.
      const latest = await prepareTeamExport()

      setSnapshot(latest)

      if (latest.count === 0) {

        const confirmed = window.confirm(
          'No published members found. Exporting an empty team may remove existing public profiles after import and deployment. Continue?'
        )

        if (!confirmed) return
      }

      downloadTeamExport(latest)

    } catch (error) {

      setError(
        error.message || 'Unable to download export.'
      )

    } finally {

      setLoading(false)

    }
  }

  return (
    <section className="rounded-2xl border border-violet-200 bg-white p-5 sm:p-6">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <FiFileText size={24} />
          </div>

          <div>

            <h2 className="text-lg font-bold text-slate-900">
              Publish to Website
            </h2>

            <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
              Export approved team members for the public
              About page. Drafts and private administrative
              fields are excluded.
            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={handlePrepare}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-violet-200 px-4 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
          >

            <FiRefreshCw
              className={loading ? 'animate-spin' : ''}
            />

            {loading ? 'Preparing...' : 'Prepare Export'}

          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!snapshot || loading}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            <FiDownload size={18} />

            Download JSON

          </button>

        </div>

      </div>

      {snapshot && (

        <div
          role="status"
          className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4"
        >

          <div className="flex items-center gap-2 font-semibold text-green-800">

            <FiCheckCircle size={18} />

            Export Ready

          </div>

          <p className="mt-2 text-sm text-green-700">
            {snapshot.count} approved team members available.
          </p>

          <p className="mt-1 text-xs text-green-700">
            File: team-export.json
          </p>

        </div>

      )}

      {snapshot?.count === 0 && (

        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">

          No published team members found. An empty export
          should only be imported when you intend to remove
          all public team profiles.

        </div>

      )}

      {error && (

        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>

      )}

      <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500">

        <FiShield
          size={16}
          className="mt-1 shrink-0 text-violet-600"
        />

        Only published profiles with confirmed consent
        are eligible for export. Downloading JSON does
        not automatically deploy the website.

      </div>

    </section>
  )
}
