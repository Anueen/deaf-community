import { useState } from 'react'

import {
  FiDownload,
  FiRefreshCw,
  FiCheckCircle,
  FiShield,
} from 'react-icons/fi'

import {
  prepareLanguageExport,
  downloadLanguageExport,
} from '../../services/languageExportService'

export default function LanguageExport() {
  const [snapshot, setSnapshot] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handlePrepare() {
    setLoading(true)
    setError('')
    setSnapshot(null)

    try {
      const data = await prepareLanguageExport()

      if (!data.count) {
        throw new Error(
          'Publish at least one language before exporting.'
        )
      }

      setSnapshot(data)

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  function handleDownload() {
    try {
      downloadLanguageExport(snapshot)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <section className="rounded-2xl border border-violet-200 bg-violet-50 p-5 sm:p-6">

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div className="flex items-start gap-4">

          <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
            <FiDownload size={24} />
          </div>

          <div>

            <h2 className="font-bold text-slate-900">
              Public Website Publishing
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              Export published sign languages for the public website.
            </p>

            <p className="mt-2 flex items-center gap-2 text-xs text-violet-700">
              <FiShield />
              Drafts and private database metadata are excluded.
            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={handlePrepare}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-violet-700 disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? 'animate-spin' : ''}
          />

          {loading ? 'Preparing...' : 'Prepare Export'}

        </button>

      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {snapshot && (

        <div className="mt-5 rounded-xl border border-violet-100 bg-white p-5">

          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">

            <FiCheckCircle />

            {snapshot.count} published languages ready

          </div>

          <div className="mt-4 flex flex-wrap gap-2">

            {snapshot.languages.map(language => (

              <span
                key={language.slug}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold"
              >

                <span
                  className={`fi fi-${language.flag}`}
                  aria-hidden="true"
                />

                {language.code}

              </span>

            ))}

          </div>

          <p className="mt-4 text-xs text-slate-500">
            Prepared: {
              new Date(snapshot.exportedAt).toLocaleString('en-IN')
            }
          </p>

          <button
            type="button"
            onClick={handleDownload}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <FiDownload />
            Download JSON
          </button>

          <p className="mt-3 text-xs text-slate-500">
            Prepare a fresh export after making CMS changes.
            Downloading does not automatically deploy the website.
          </p>

        </div>

      )}

    </section>
  )
}
