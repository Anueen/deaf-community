import {
  FaDiscord,
  FaTelegramPlane,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from 'react-icons/fa'

import {
  FiX,
  FiExternalLink,
  FiUsers,
} from 'react-icons/fi'

import {
  communityPlatforms,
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

export default function CommunityPreview({
  links,
  onClose,
}) {

  const activePlatforms = communityPlatforms.flatMap(
    platform => {

      const item = links[platform.id]

      if (!item?.enabled) return []

      try {

        const url = validateCommunityUrl(
          platform.id,
          item.url
        )

        return url ? [{ ...platform, url }] : []

      } catch {

        return []

      }
    }
  )

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Community Preview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Preview enabled public community links.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="rounded-xl p-3 hover:bg-slate-100"
        >
          <FiX size={22} />
        </button>

      </div>

      <div className="rounded-[28px] bg-violet-50 px-5 py-12 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-white">
          <FiUsers size={30} />
        </div>

        <h3 className="mt-6 text-3xl font-extrabold text-slate-950">
          Find your community.
        </h3>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
          Connect, share and grow together with our
          global Deaf community.
        </p>

        {activePlatforms.length > 0 ? (

          <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">

            {activePlatforms.map(platform => {

              const Icon = icons[platform.id]

              return (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-violet-300"
                >

                  <div
                    style={{ backgroundColor: platform.color }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                  >
                    <Icon size={23} aria-hidden="true" />
                  </div>

                  <div className="flex-1">
                    <p className="font-bold text-slate-900">
                      {platform.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {platform.primary
                        ? 'Main community'
                        : 'Connect with us'}
                    </p>
                  </div>

                  <FiExternalLink
                    aria-hidden="true"
                    className="text-violet-600"
                  />

                </a>
              )
            })}

          </div>

        ) : (

          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed border-violet-200 bg-white p-8">

            <p className="font-bold text-slate-900">
              Community links coming soon.
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Official community platforms will be
              available here.
            </p>

          </div>

        )}

      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Preview only. Your public website has not changed.
      </p>

    </section>
  )
}
