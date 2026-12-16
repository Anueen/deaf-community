import {
  HiOutlineArrowUpRight,
  HiOutlineUserGroup,
  HiOutlineHeart,
} from 'react-icons/hi2'

import {
  getPrimaryCommunity,
  getSecondaryCommunities,
} from '../../utils/communityUtils'

import {
  communityIcons,
} from '../community/communityIcons'

function CommunitySection() {

  const primary = getPrimaryCommunity()

  const secondary = getSecondaryCommunities()

  const PrimaryIcon = primary
    ? communityIcons[primary.id]
    : HiOutlineUserGroup

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="scroll-mt-28 bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24"
    >

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
            Our Community
          </span>

          <h2
            id="community-heading"
            className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl"
          >
            Connect beyond borders.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            One community. Many ways to connect.
            Find friendships, share experiences and
            celebrate Deaf culture together.
          </p>

        </div>

        <div className="mt-10 grid gap-5 lg:mt-14">

          {primary && (

            <article className="relative isolate overflow-hidden rounded-[32px] bg-[#5865F2] p-7 text-white sm:p-10">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-white/10"
              />

              <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

                <div className="max-w-2xl">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">

                    <PrimaryIcon
                      size={34}
                      aria-hidden="true"
                    />

                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-indigo-100">
                    Main Community
                  </p>

                  <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                    Join us on {primary.name}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-50 sm:text-base">
                    Connect with others, share experiences
                    and build friendships in our global
                    Deaf community.
                  </p>

                </div>

                <a
                  href={primary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >

                  Join {primary.name}

                  <HiOutlineArrowUpRight
                    size={19}
                    aria-hidden="true"
                  />

                </a>

              </div>

            </article>

          )}

          {secondary.length > 0 && (

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {secondary.map(platform => {

                const Icon = communityIcons[platform.id]

                return (
                  <article
                    key={platform.id}
                    className="flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-6"
                  >

                    <div
                      style={{
                        backgroundColor: platform.color,
                      }}
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                    >

                      <Icon
                        size={28}
                        aria-hidden="true"
                      />

                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                      {platform.name}
                    </h3>

                    <p className="mb-6 mt-2 text-sm leading-6 text-slate-600">
                      {platform.description}
                    </p>

                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 font-semibold text-violet-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
                    >

                      Visit {platform.name}

                      <HiOutlineArrowUpRight
                        size={17}
                        aria-hidden="true"
                      />

                    </a>

                  </article>
                )
              })}

            </div>

          )}

          {!primary && secondary.length === 0 && (

            <div className="rounded-[28px] border border-dashed border-violet-200 bg-white p-10 text-center">

              <HiOutlineUserGroup
                size={42}
                className="mx-auto text-violet-600"
                aria-hidden="true"
              />

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                Community links coming soon.
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Our official platforms will be available here.
              </p>

            </div>

          )}

        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-slate-500">

          <HiOutlineHeart
            size={20}
            className="shrink-0 text-violet-600"
            aria-hidden="true"
          />

          A welcoming space for everyone.

        </div>

      </div>

    </section>
  )
}

export default CommunitySection
