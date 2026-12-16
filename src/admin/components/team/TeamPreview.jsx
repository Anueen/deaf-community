import { useState } from 'react'

import {
  FiX,
  FiUser,
  FiGlobe,
  FiInstagram,
  FiLinkedin,
  FiYoutube,
} from 'react-icons/fi'

const socialLinks = [
  { field: 'website', label: 'Website', icon: FiGlobe },
  { field: 'instagram', label: 'Instagram', icon: FiInstagram },
  { field: 'linkedin', label: 'LinkedIn', icon: FiLinkedin },
  { field: 'youtube', label: 'YouTube', icon: FiYoutube },
]

function safeUrl(value) {
  try {
    const url = new URL(value)

    return url.protocol === 'https:' &&
      !url.username &&
      !url.password
      ? url.href
      : ''
  } catch {
    return ''
  }
}

export default function TeamPreview({ member, onClose }) {

  const [imageError, setImageError] = useState(false)

  const safeImage =
    /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
      .test(member.image || '')

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Member Preview
          </h2>

          <p className="text-sm text-slate-500">
            Preview your public team profile.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="rounded-lg p-3 hover:bg-slate-100"
        >
          <FiX size={22} />
        </button>

      </div>

      <div className="rounded-3xl bg-violet-50 p-6">

        <article className="mx-auto max-w-sm rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">

          <div className="relative aspect-square overflow-hidden rounded-[20px] bg-violet-100">

            {safeImage && !imageError ? (
              <img
                src={member.image}
                alt={member.name || 'Team member'}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-violet-400">
                <FiUser size={90} />
              </div>
            )}

            <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700">
              {member.role}
            </span>

          </div>

          <div className="p-4">

            <h3 className="break-words text-2xl font-extrabold text-slate-950">
              {member.name || 'Member Name'}
            </h3>

            <div className="mt-3 flex items-center gap-2">

              <span
                aria-hidden="true"
                className={`fi fi-${member.flag}`}
              />

              <span className="text-sm text-slate-500">
                {member.country}
              </span>

            </div>

            {member.signLanguage && (
              <p className="mt-3 text-sm font-medium text-violet-700">
                {member.signLanguage}
              </p>
            )}

            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
              {member.description || 'Member biography.'}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">

              {socialLinks.map(({ field, label, icon: Icon }) => {

                const url = safeUrl(member[field])

                if (!url) return null

                return (
                  <a
                    key={field}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="rounded-xl bg-violet-50 p-3 text-violet-700 hover:bg-violet-100"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}

            </div>

          </div>

        </article>

      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Preview only. Changes are not published.
      </p>

    </div>
  )
}
