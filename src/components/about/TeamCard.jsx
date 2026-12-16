import { useState } from 'react'

import {
  HiOutlineUser,
  HiOutlineGlobeAlt,
  HiOutlineStar,
  HiOutlineHandRaised,
} from 'react-icons/hi2'

import {
  FiInstagram,
  FiLinkedin,
  FiYoutube,
} from 'react-icons/fi'

import {
  getSafeTeamUrl,
  getSafeTeamImage,
} from '../../utils/teamUtils'

const socialPlatforms = [
  {
    field: 'website',
    label: 'Website',
    icon: HiOutlineGlobeAlt,
  },
  {
    field: 'instagram',
    label: 'Instagram',
    icon: FiInstagram,
  },
  {
    field: 'linkedin',
    label: 'LinkedIn',
    icon: FiLinkedin,
  },
  {
    field: 'youtube',
    label: 'YouTube',
    icon: FiYoutube,
  },
]

function TeamCard({ member }) {

  const [imageError, setImageError] = useState(false)

  const image = getSafeTeamImage(member.image)

  const socialLinks = socialPlatforms
    .map(platform => ({
      ...platform,
      url: getSafeTeamUrl(member[platform.field]),
    }))
    .filter(platform => platform.url)

  return (
    <article className="about-fade group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5">

      {/* Profile Image */}

      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-gradient-to-br from-violet-100 to-purple-200">

        {image && !imageError ? (

          <img
            src={image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />

        ) : (

          <div className="flex h-full items-center justify-center text-violet-400">

            <HiOutlineUser
              size={90}
              aria-hidden="true"
            />

          </div>

        )}

        {/* Featured Member */}

        {member.featured && (

          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-violet-700 shadow-sm">

            <HiOutlineStar
              size={15}
              aria-hidden="true"
            />

            Featured

          </span>

        )}

        {/* Team Role */}

        <span className="absolute bottom-4 left-4 right-auto max-w-[90%] rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm">

          {member.role}

        </span>

      </div>

      {/* Member Information */}

      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <h3 className="break-words text-xl font-extrabold tracking-tight text-slate-950">

          {member.name}

        </h3>

        {/* Country */}

        {member.country && (

          <div className="mt-3 flex items-center gap-2">

            {/^[a-z]{2}$/.test(member.flag || '') && (

              <span
                aria-hidden="true"
                className={`fi fi-${member.flag} rounded-sm text-lg`}
              />

            )}

            <span className="text-sm text-slate-500">

              {member.country}

            </span>

          </div>

        )}

        {/* Sign Languages */}

        {member.signLanguage && (

          <div className="mt-4 flex items-start gap-2 text-sm font-semibold text-violet-700">

            <HiOutlineHandRaised
              size={19}
              aria-hidden="true"
              className="shrink-0"
            />

            <span className="break-words">

              {member.signLanguage}

            </span>

          </div>

        )}

        {/* Biography */}

        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">

          {member.description}

        </p>

        {/* Social Links */}

        {socialLinks.length > 0 && (

          <div className="mt-auto pt-6">

            <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">

              {socialLinks.map(({
                field,
                label,
                icon: Icon,
                url,
              }) => (

                <a
                  key={field}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} - ${label} (opens in a new tab)`}
                  title={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700 transition-colors hover:bg-violet-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
                >

                  <Icon
                    size={19}
                    aria-hidden="true"
                  />

                </a>

              ))}

            </div>

          </div>

        )}

      </div>

    </article>
  )
}

export default TeamCard

