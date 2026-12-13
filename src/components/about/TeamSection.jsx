
import { useState } from 'react'
import {
  HiOutlineUser,
  HiOutlineUserGroup,
  HiOutlineHeart,
} from 'react-icons/hi2'

import { team } from '../../data/team'

function TeamCard({ member }) {
  const [imageError, setImageError] = useState(false)

  return (
    <article className="about-fade group overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5">

      {/* Profile Image */}
      <div className="relative aspect-square overflow-hidden rounded-[20px] bg-gradient-to-br from-violet-100 to-purple-200">

        {member.image && !imageError ? (
          <img
            src={member.image}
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

        {/* Role Badge */}
        <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm">
          {member.role}
        </span>

      </div>

      {/* Member Details */}
      <div className="p-4 sm:p-5">

        <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">
          {member.name}
        </h3>

        {member.country && (
          <div className="mt-3 flex items-center gap-2">

            {member.flag && (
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

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {member.description}
        </p>

      </div>

    </article>
  )
}

function TeamSection() {
  const publishedTeam = team.filter(
    (member) =>
      member.name?.trim() &&
      member.name.trim().toLowerCase() !== 'member name'
  )
  return (
    <section className="bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="about-fade mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-violet-700">

            <HiOutlineUserGroup
              size={19}
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest">
              The people behind the community
            </span>

          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

            Meet our

            <span className="text-violet-700">
              {' '}community team.
            </span>

          </h2>

          <p className="mt-5 leading-relaxed text-slate-600">
            Different talents, backgrounds and
            experiences. One shared purpose.
          </p>

        </div>

        {/* Team Members */}
        {publishedTeam.length > 0 ? (

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {publishedTeam.map((member) => (
              <TeamCard
                key={member.id}
                member={member}
              />
            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="about-fade mx-auto mt-12 max-w-3xl rounded-[32px] border border-dashed border-violet-200 bg-white px-6 py-14 text-center">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-violet-100 text-violet-600">

              <HiOutlineUserGroup
                size={48}
                aria-hidden="true"
              />

            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-950">
              Meet the team soon.
            </h3>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              We look forward to introducing the
              people who help our community grow
              and stay connected.
            </p>

          </div>

        )}

        {/* Bottom Message */}
        <div className="about-fade mt-10 flex items-center justify-center gap-2 text-sm font-semibold text-violet-700">

          <HiOutlineHeart
            size={22}
            aria-hidden="true"
            className="shrink-0"
          />

          Together, we make a difference.

        </div>

      </div>

    </section>
  )
}

export default TeamSection

