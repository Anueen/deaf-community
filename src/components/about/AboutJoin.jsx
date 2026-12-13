
import {
  FaDiscord,
  FaTelegramPlane,
  FaWhatsapp,
} from 'react-icons/fa'

import {
  HiOutlineGlobeAlt,
  HiOutlineArrowUpRight,
  HiOutlineHeart,
} from 'react-icons/hi2'

import { communityLinks } from '../../data/communityLinks'

const platforms = [
  {
    name: 'Discord',
    icon: FaDiscord,
    url: communityLinks.discord,
    description: 'Our main community',
    color: 'bg-[#4752C4] hover:bg-[#3944A8]',
  },
  {
    name: 'Telegram',
    icon: FaTelegramPlane,
    url: communityLinks.telegram,
    description: 'Stay connected',
    color: 'bg-[#0369A1] hover:bg-[#075985]',
  },
  {
    name: 'WhatsApp',
    icon: FaWhatsapp,
    url: communityLinks.whatsapp,
    description: 'Community conversations',
    color: 'bg-[#15803d] hover:bg-[#166534]',
  },
]

function AboutJoin() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">

      <div className="about-fade relative isolate mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#11101e] px-6 py-14 text-white sm:px-12 lg:rounded-[40px] lg:py-20">

        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-600/30 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 -z-10 h-[500px] w-[500px] rounded-full border border-white/5"
        />

        {/* Heading */}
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

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

            The world is better

            <span className="block text-violet-300">
              when we connect.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">

            Find your people, share your experiences
            and be part of a community that celebrates
            sign languages and meaningful connections.

          </p>

        </div>

        {/* Community Platforms */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">

          {platforms.map((platform) => {
            const Icon = platform.icon

            return (
              <div
                key={platform.name}
                className="rounded-[24px] border border-white/10 bg-white/5 p-6 text-center"
              >

                <Icon
                  size={38}
                  aria-hidden="true"
                  className="mx-auto text-white"
                />

                <h3 className="mt-4 text-xl font-extrabold">
                  {platform.name}
                </h3>

                <p className="mt-2 text-xs text-slate-300">
                  {platform.description}
                </p>

                {platform.url ? (

                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${platform.color}`}
                  >

                    Join {platform.name}

                    <HiOutlineArrowUpRight
                      size={18}
                      aria-hidden="true"
                    />

                  </a>

                ) : (

                  <div className="mt-6 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-slate-300">

                    Invitation coming soon

                  </div>

                )}

              </div>
            )
          })}

        </div>

        {/* Bottom Message */}
        <div className="mt-10 flex items-center justify-center gap-2 text-center text-sm font-medium text-violet-300">

          <HiOutlineHeart
            size={21}
            aria-hidden="true"
            className="shrink-0"
          />

          Different signs. One global community.

        </div>

      </div>

    </section>
  )
}

export default AboutJoin

