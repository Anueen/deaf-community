import { getCommunityLink } from '../../utils/communityUtils'

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaDiscord } from 'react-icons/fa'
import {
  HiOutlineHandRaised,
  HiOutlineArrowUpRight,
  HiOutlineGlobeAlt,
  HiOutlineHeart,
  HiOutlineUserGroup,
  HiOutlineSparkles,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Add your actual Discord invitation URL
const discordUrl = getCommunityLink('discord')
const features = [
  {
    icon: HiOutlineGlobeAlt,
    text: 'Global community',
  },
  {
    icon: HiOutlineHandRaised,
    text: 'Different languages',
  },
  {
    icon: HiOutlineHeart,
    text: 'Everyone belongs',
  },
]

function JoinSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.utils.toArray('.join-fade').forEach((element) => {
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
      aria-labelledby="join-heading"
      className="bg-[#f8f7fc] px-5 py-12 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main CTA Container */}
        <div className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-800 via-violet-700 to-purple-600 px-6 py-14 text-white sm:rounded-[40px] sm:px-12 sm:py-20 lg:py-24">

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
          >
            {[300, 450, 600, 750, 900].map((size) => (
              <div
                key={size}
                style={{
                  width: size,
                  height: size,
                }}
                className="absolute shrink-0 rounded-full border border-white/10"
              />
            ))}
          </div>

          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-purple-400/30 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-indigo-400/30 blur-[100px]"
          />

          {/* Decorative Icons */}
          <HiOutlineSparkles
            aria-hidden="true"
            className="absolute left-[12%] top-[20%] hidden text-5xl text-white/20 md:block"
          />

          <HiOutlineGlobeAlt
            aria-hidden="true"
            className="absolute bottom-[20%] right-[10%] hidden text-7xl text-white/15 md:block"
          />

          <HiOutlineHeart
            aria-hidden="true"
            className="absolute bottom-[18%] left-[10%] hidden -rotate-12 text-5xl text-white/15 lg:block"
          />

          {/* Main Content */}
          <div className="relative mx-auto max-w-4xl text-center">

            {/* Community Icon */}
            <div className="join-fade mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] border border-white/20 bg-white/15 backdrop-blur-md sm:h-24 sm:w-24">

              <HiOutlineHandRaised
                size={48}
                aria-hidden="true"
              />

            </div>

            {/* Section Label */}
            <div className="join-fade mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">

              <HiOutlineUserGroup
                size={17}
                aria-hidden="true"
              />

              <span className="text-[10px] font-bold uppercase tracking-widest text-violet-100 sm:text-xs">
                Your journey starts here
              </span>

            </div>

            {/* Heading */}
            <h2
              id="join-heading"
              className="join-fade mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-7xl"
            >
              The world is better

              <span className="block text-violet-200">
                when we connect.
              </span>
            </h2>

            {/* Description */}
            <p className="join-fade mx-auto mt-6 max-w-xl text-base leading-relaxed text-violet-100 md:text-lg md:leading-8">
              Make new friends. Discover new signs.
              Celebrate who you are. There's a place
              for you in our global community.
            </p>

            {/* CTA Buttons */}
            <div className="join-fade mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* Discord Button */}
              {discordUrl ? (
                <a
                  href={discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-violet-700 shadow-lg transition-colors hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
                >
                  <FaDiscord
                    size={22}
                    aria-hidden="true"
                  />

                  Join Our Discord

                  <HiOutlineArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />

                </a>
              ) : (
                <span className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-white/15 px-7 py-4 text-sm font-semibold sm:w-auto">

                  <FaDiscord
                    size={22}
                    aria-hidden="true"
                  />

                  Invitation coming soon

                </span>
              )}

              {/* Explore Button */}
              <Link
                to="/explore"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              >
                Explore Languages

                <HiOutlineArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />

              </Link>

            </div>

            {/* Community Features */}
            <div className="join-fade mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/20 pt-8">

              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.text}
                    className="flex items-center gap-2 text-sm font-medium text-violet-100"
                  >
                    <Icon
                      size={20}
                      aria-hidden="true"
                    />

                    {feature.text}

                  </div>
                )
              })}

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default JoinSection

