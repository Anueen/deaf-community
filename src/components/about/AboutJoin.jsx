import {
  HiOutlineGlobeAlt,
  HiOutlineArrowUpRight,
  HiOutlineHeart,
} from 'react-icons/hi2'

import {
  getActiveCommunityPlatforms,
} from '../../utils/communityUtils'

import {
  communityIcons,
} from '../community/communityIcons'

function AboutJoin() {

  const platforms = getActiveCommunityPlatforms()

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">

      <div className="about-fade relative isolate mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#11101e] px-6 py-14 text-white sm:px-12 lg:rounded-[40px] lg:py-20">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-600/30 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]"
        />

        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] border border-white/10 bg-white/10 text-violet-300">

            <HiOutlineGlobeAlt
              size={44}
              aria-hidden="true"
            />

          </div>

          <span className="mt-8 block text-xs font-bold uppercase tracking-widest text-violet-300">
            Your community is waiting
          </span>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">

            Be part of something bigger.

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">

            Meet new people, share your experiences
            and help us build a more connected
            global Deaf community.

          </p>

          {platforms.length > 0 ? (

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              {platforms.map(platform => {

                const Icon = communityIcons[platform.id]

                return (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >

                    <Icon
                      size={23}
                      aria-hidden="true"
                    />

                    {platform.primary
                      ? `Join ${platform.name}`
                      : `Visit ${platform.name}`}

                    <HiOutlineArrowUpRight
                      size={17}
                      aria-hidden="true"
                    />

                  </a>
                )
              })}

            </div>

          ) : (

            <p className="mt-10 text-sm font-medium text-violet-300">
              Official community links coming soon.
            </p>

          )}

          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-400">

            <HiOutlineHeart
              size={20}
              aria-hidden="true"
            />

            Everyone belongs here.

          </div>

        </div>

      </div>

    </section>
  )
}

export default AboutJoin
