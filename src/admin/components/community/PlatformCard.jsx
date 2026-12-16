import {
  FaDiscord,
  FaTelegramPlane,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from 'react-icons/fa'

import {
  FiExternalLink,
  FiAlertCircle,
} from 'react-icons/fi'

import {
  validateCommunityUrl,
} from '../../config/communityConfig'

const icons = {
  discord: FaDiscord,
  telegram: FaTelegramPlane,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  youtube: FaYoutube,
  facebook: FaFacebookF,
}

export default function PlatformCard({
  platform,
  value,
  onChange,
  disabled = false,
}) {

  const Icon = icons[platform.id]

  let safeUrl = ''
  let error = ''

  try {

    safeUrl = validateCommunityUrl(
      platform.id,
      value.url
    )

  } catch (err) {

    error = err.message

  }

  function changeUrl(url) {

    onChange({
      ...value,
      url,
      enabled: url.trim() ? value.enabled : false,
    })
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-start gap-4">

        <div
          style={{ backgroundColor: platform.color }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
        >
          <Icon size={25} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">

          <h2 className="text-lg font-bold text-slate-900">
            {platform.name}
          </h2>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            {platform.description}
          </p>

          {platform.primary && (
            <span className="mt-2 inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              Primary Platform
            </span>
          )}

        </div>

        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
          value.enabled && safeUrl
            ? 'bg-green-100 text-green-700'
            : 'bg-slate-100 text-slate-500'
        }`}>

          {value.enabled && safeUrl
            ? 'Enabled'
            : 'Disabled'}

        </span>

      </div>

      <div className="mt-6">

        <label
          htmlFor={`${platform.id}-url`}
          className="text-sm font-semibold text-slate-700"
        >
          Official URL
        </label>

        <input
          id={`${platform.id}-url`}
          type="url"
          value={value.url}
          disabled={disabled}
          maxLength={2048}
          onChange={event => changeUrl(event.target.value)}
          placeholder={platform.placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${platform.id}-error` : undefined
          }
          className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-100 ${
            error
              ? 'border-red-300'
              : 'border-slate-200 focus:border-violet-500'
          }`}
        />

        {error && (
          <p
            id={`${platform.id}-error`}
            className="mt-2 flex items-start gap-2 text-xs text-red-600"
          >
            <FiAlertCircle className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}

      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">

          <input
            type="checkbox"
            checked={value.enabled}
            disabled={disabled || !safeUrl}
            onChange={event =>
              onChange({
                ...value,
                enabled: event.target.checked,
              })
            }
            className="h-4 w-4 accent-violet-600"
          />

          Enable public link

        </label>

        {safeUrl && (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-violet-700 hover:underline"
          >
            Test Link
            <FiExternalLink size={14} />
          </a>
        )}

      </div>

    </article>
  )
}
