import { FiX, FiGlobe, FiExternalLink } from 'react-icons/fi'
import { getSafeUrl } from '../../../utils/eventUtils'

export default function LanguagePreview({ form, onClose }) {
  const sourceUrl = getSafeUrl(form.sourceUrl)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            Language Preview
          </h2>
          <p className="text-sm text-slate-500">
            Preview before publishing
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="rounded-lg bg-slate-100 p-3"
        >
          <FiX />
        </button>
      </div>

      <div className="rounded-3xl bg-violet-50 p-6 sm:p-10">

        <div className="flex flex-wrap items-center gap-3">

          {form.flag && (
            <span
              className={`fi fi-${form.flag} text-3xl`}
              aria-label={form.country}
            />
          )}

          <span className={`rounded-full px-4 py-2 text-sm font-bold ${form.color}`}>
            {form.code || 'CODE'}
          </span>

          {form.featured && (
            <span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-700">
              Featured
            </span>
          )}

        </div>

        <h1 className="mt-5 text-3xl font-extrabold text-slate-900 sm:text-5xl">
          {form.name || 'Language Name'}
        </h1>

        <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <FiGlobe />
          {[form.country, form.region].filter(Boolean).join(' - ')}
        </p>

        <p className="mt-5 leading-relaxed text-slate-600">
          {form.description || 'Language description will appear here.'}
        </p>

      </div>

      <div className="mt-8 space-y-8">

        <section>
          <h2 className="text-xl font-bold">
            About the Language
          </h2>

          <p className="mt-3 whitespace-pre-wrap leading-relaxed text-slate-600">
            {form.introduction || 'Introduction not added.'}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">
            Deaf Culture & Community
          </h2>

          <p className="mt-3 whitespace-pre-wrap leading-relaxed text-slate-600">
            {form.culture || 'Culture information not added.'}
          </p>
        </section>

        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Visit Reference Source
            <FiExternalLink />
          </a>
        )}

      </div>

    </div>
  )
}
