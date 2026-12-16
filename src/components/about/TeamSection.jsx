import {
  HiOutlineUserGroup,
  HiOutlineHeart,
} from 'react-icons/hi2'

import TeamCard from './TeamCard'

import {
  getPublicTeam,
} from '../../utils/teamUtils'

function TeamSection() {

  const members = getPublicTeam()

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-28 bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24"
    >

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="about-fade mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-violet-700">

            <HiOutlineUserGroup
              size={19}
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest">

              Our People

            </span>

          </div>

          <h2
            id="team-heading"
            className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >

            Meet the people behind

            <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">

              the community.

            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">

            Different countries. Shared purpose.
            One community. Meet the people helping
            build a more connected and inclusive world.

          </p>

        </div>

        {/* Dynamic Team Members */}

        {members.length > 0 ? (

          <div className="mt-8 flex flex-wrap justify-center gap-6 lg:mt-10">

            {members.map(member => (

              <div
                key={`${member.id}-${member.image}`}
                className="w-full max-w-[320px] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >

                <TeamCard member={member} />

              </div>

            ))}

          </div>

        ) : (

          /* Empty State */

          <div className="about-fade mx-auto mt-12 max-w-3xl rounded-[28px] border border-dashed border-violet-200 bg-white px-6 py-14 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600">

              <HiOutlineUserGroup
                size={36}
                aria-hidden="true"
              />

            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-950">

              Our team is growing.

            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600 sm:text-base">

              We look forward to introducing the people
              behind our global Deaf community.

            </p>

          </div>

        )}

        {/* Closing Message */}

        <div className="about-fade mt-12 flex items-center justify-center gap-2 text-center text-sm font-semibold text-violet-700">

          <HiOutlineHeart
            size={22}
            aria-hidden="true"
            className="shrink-0"
          />

          Together, we make every connection matter.

        </div>

      </div>

    </section>
  )
}

export default TeamSection

