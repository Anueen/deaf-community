import { useState } from 'react'

import {
  FiDownload,
  FiFileText,
  FiRefreshCw,
  FiShield,
  FiCheckCircle,
} from 'react-icons/fi'

import {
  prepareCommunityExport,
  downloadCommunityExport,
} from '../../services/communityExportService'

export default function CommunityExport({
  disabled = false,
}) {

  const [snapshot, setSnapshot] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleExport(download = false) {

    setLoading(true)
    setError('')
    setSnapshot(null)

    try {

      const data = await prepareCommunityExport()

      setSnapshot(data)

      if (download) {

        if (
          data.count === 0 &&
          !window.confirm(
            'No enabled community links. Continue with an empty export?'
          )
        ) return

        downloadCommunityExport(data)
      }

    } catch (error) {

      setError(
        error.message || 'Unable to export community links.'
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
              Export saved and enabled community links.
              Disabled links remain private in Firebase.
            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            disabled={loading || disabled}
            onClick={() => handleExport(false)}
            className="flex items-center gap-2 rounded-xl border border-violet-200 px-4 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50 disabled:opacity-50"
          >

            <FiRefreshCw
              className={loading ? 'animate-spin' : ''}
            />

            Prepare Export

          </button>

          <button
            type="button"
            disabled={!snapshot || loading || disabled}
            onClick={() => handleExport(true)}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >

            <FiDownload size={18} />

            Download JSON

          </button>

        </div>

      </div>

      {disabled && (

        <p className="mt-4 text-sm text-amber-700">
          Save your changes before exporting.
        </p>

      )}

      {snapshot && !disabled && (

        <div
          role="status"
          className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4"
        >

          <div className="flex items-center gap-2 font-semibold text-green-800">

            <FiCheckCircle size={18} />

            Export Ready

          </div>

          <p className="mt-2 text-sm text-green-700">
            {snapshot.count} enabled community links.
          </p>

          <p className="mt-1 text-xs text-green-700">
            community-links-export.json
          </p>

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

        Exports use fresh Firebase settings.
        Downloading JSON does not deploy the website.

      </div>

    </section>
  )
}
