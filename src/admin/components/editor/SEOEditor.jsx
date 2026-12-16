import { siteConfig } from '../../../data/siteConfig'

export default function SEOEditor({
  form,
  onChange,
  basePath = '/blog',
}) {
  const title = form.seoTitle || form.title || ''
  const description = form.seoDescription || form.excerpt || ''

  const domain = siteConfig.url.trim().replace(/\/+$/, '')
    || 'https://your-domain.com'

  const url = `${domain}${basePath}/${form.slug || 'page-name'}`

  const inputClass =
    'w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-600'

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div>
        <h3 className="font-bold text-slate-900">
          SEO Settings
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Optimize how this page appears in search results.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          SEO Title
        </span>

        <input
          value={form.seoTitle || ''}
          maxLength={70}
          onChange={(e) =>
            onChange('seoTitle', e.target.value)
          }
          placeholder={form.title || 'Page title'}
          className={inputClass}
        />

        <span className="block text-right text-xs text-slate-500">
          {(form.seoTitle || '').length}/70
        </span>
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          Meta Description
        </span>

        <textarea
          rows={4}
          maxLength={160}
          value={form.seoDescription || ''}
          onChange={(e) =>
            onChange('seoDescription', e.target.value)
          }
          placeholder={form.excerpt || 'Page description'}
          className={inputClass}
        />

        <span className="block text-right text-xs text-slate-500">
          {(form.seoDescription || '').length}/160
        </span>
      </label>

      <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-5">

        <p className="text-xs font-bold text-slate-500">
          SEARCH RESULT PREVIEW
        </p>

        <p className="break-all text-xs text-slate-600">
          {url}
        </p>

        <p className="break-words text-lg font-medium text-blue-800">
          {title || 'Your page title'}
        </p>

        <p className="break-words text-sm leading-relaxed text-slate-600">
          {description.slice(0, 160) || 'Your page description'}
        </p>

      </div>

      <p className="text-xs text-slate-500">
        Search engines may display different titles and descriptions.
      </p>

    </section>
  )
}
