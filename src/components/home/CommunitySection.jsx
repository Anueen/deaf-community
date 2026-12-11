
import { useEffect, useRef } from 'react'
import {
  FaDiscord,
  FaTelegramPlane,
  FaWhatsapp,
} from 'react-icons/fa'
import {
  HiOutlineArrowUpRight,
  HiOutlineUserGroup,
  HiOutlineHeart,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Replace these with your actual community invitation links
const communityLinks = {
  discord: '',
  telegram: '',
  whatsapp: '',
}

const platforms = [
  {
    name: 'Telegram',
    icon: FaTelegramPlane,
    description:
      'Stay connected with community updates, announcements and discussions.',
    button: 'Join Telegram',
    url: communityLinks.telegram,
    color: 'bg-sky-50 border-sky-100',
    iconColor: 'bg-sky-500 text-white',
    textColor: 'text-sky-700',
    hoverColor: 'hover:border-sky-300',
  },
  {
    name: 'WhatsApp',
    icon: FaWhatsapp,
    description:
      'Connect with others, share experiences and receive community announcements.',
    button: 'Join WhatsApp',
    url: communityLinks.whatsapp,
    color: 'bg-green-50 border-green-100',
    iconColor: 'bg-green-500 text-white',
    textColor: 'text-green-700',
    hoverColor: 'hover:border-green-300',
  },
]

function CommunitySection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.utils.toArray('.community-fade').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 95%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="community-heading"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="community-fade mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

            <HiOutlineUserGroup
              size={18}
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest">
              Connect with us
            </span>

          </div>

          <h2
            id="community-heading"
            className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Your community.

            <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
              Your way to connect.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            Meet new people, share experiences and
            build meaningful friendships across
            the world.
          </p>

        </div>

        {/* Community Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">

          {/* Featured Discord Card */}
          <div className="community-fade relative isolate flex min-h-96 flex-col justify-between overflow-hidden rounded-[32px] bg-[#5865F2] p-7 text-white sm:p-10 lg:row-span-2">

            {/* Decorative Background */}
            <FaDiscord
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-12 -z-10 rotate-[-12deg] text-[280px] text-white/10 sm:text-[360px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-violet-300/30 blur-[90px]"
            />

            {/* Discord Icon and Label */}
            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 sm:h-20 sm:w-20">

                <FaDiscord
                  size={40}
                  aria-hidden="true"
                />

              </div>

              <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold">
                Main community
              </span>

            </div>

            {/* Discord Content */}
            <div className="mt-12">

              <p className="text-sm font-semibold uppercase tracking-widest text-white/90">
                Discord
              </p>

              <h3 className="mt-4 max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Find your people on Discord.
              </h3>

              <p className="mt-5 max-w-md text-base leading-relaxed text-white/90">
                Join conversations, meet new friends,
                exchange sign languages and connect
                with our global community.
              </p>

              {/* Discord Button */}
              {communityLinks.discord ? (
                <a
                  href={communityLinks.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#414dcc] transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <FaDiscord size={20} aria-hidden="true" />

                  Join Discord

                  <HiOutlineArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              ) : (
                <span className="mt-8 inline-flex rounded-full bg-white/15 px-7 py-4 text-sm font-semibold">
                  Invitation coming soon
                </span>
              )}

            </div>

          </div>

          {/* Telegram and WhatsApp Cards */}
          {platforms.map((platform) => {
            const Icon = platform.icon

            return (
              <div
                key={platform.name}
                className={`community-fade group relative isolate overflow-hidden rounded-[32px] border p-7 transition-colors duration-300 sm:p-8 ${platform.color} ${platform.hoverColor}`}
              >

                {/* Decorative Platform Icon */}
                <Icon
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-8 -right-8 -z-10 rotate-[-12deg] text-[180px] opacity-[0.06] ${platform.textColor}`}
                />

                <div className="flex items-start gap-5">

                  {/* Platform Icon */}
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm sm:h-16 sm:w-16 ${platform.iconColor}`}
                  >
                    <Icon
                      size={30}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Platform Information */}
                  <div className="min-w-0 flex-1">

                    <h3 className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${platform.textColor}`}>
                      {platform.name}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base">
                      {platform.description}
                    </p>

                    {/* Platform Link */}
                    {platform.url ? (
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-5 inline-flex items-center gap-2 rounded-md text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 ${platform.textColor}`}
                      >
                        {platform.button}

                        <HiOutlineArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      <span className={`mt-5 inline-block text-sm font-semibold ${platform.textColor}`}>
                        Invitation coming soon
                      </span>
                    )}

                  </div>

                </div>

              </div>
            )
          })}

        </div>

        {/* Bottom Community Message */}
        <div className="community-fade mt-10 flex items-center justify-center gap-3 text-center">

          <HiOutlineHeart
            size={22}
            aria-hidden="true"
            className="shrink-0 text-violet-600"
          />

          <p className="text-sm font-medium text-slate-600">
            Different platforms. One connected community.
          </p>

        </div>

      </div>
    </section>
  )
}

export default CommunitySection
