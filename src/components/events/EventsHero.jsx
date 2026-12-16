import {
  FiCalendar,
  FiGlobe,
  FiUsers,
  FiArrowDown,
} from 'react-icons/fi'

export default function EventsHero() {
  return (
    <section className="px-5 pb-12 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[32px] bg-[#f0ebff] px-6 py-16 sm:px-12 lg:px-20 lg:py-24">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-200/60 blur-3xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-violet-700">
                <FiGlobe />
                Global Deaf Events
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Connect.
                <br />
                Participate.
                <br />
                <span className="text-violet-600">
                  Belong.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover Deaf events, sign language workshops,
                conferences and community gatherings from
                India and around the world.
              </p>

              <a
                href="#discover-events"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
              >
                Discover Events
                <FiArrowDown />
              </a>
            </div>

            <div className="grid gap-4">
              {[
                {
                  icon: FiGlobe,
                  title: 'Worldwide Events',
                  description: 'Explore events across countries.',
                },
                {
                  icon: FiCalendar,
                  title: 'Verified Information',
                  description: 'Find events with official sources.',
                },
                {
                  icon: FiUsers,
                  title: 'Community Connection',
                  description: 'Meet, learn and connect together.',
                },
              ].map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-white bg-white/80 p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xl text-violet-700">
                    <Icon aria-hidden="true" />
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-900">
                      {title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
