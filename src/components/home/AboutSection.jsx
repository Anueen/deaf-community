
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineGlobeAlt,
  HiOutlineHandRaised,
  HiOutlineHeart,
  HiOutlineUserGroup,
  HiOutlineArrowUpRight,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    icon: HiOutlineGlobeAlt,
    title: 'Global connections',
    description: 'Connecting people beyond borders.',
  },
  {
    icon: HiOutlineHandRaised,
    title: 'Celebrate Deaf culture',
    description: 'Respecting every sign language and identity.',
  },
  {
    icon: HiOutlineHeart,
    title: 'Inclusive community',
    description: 'Creating a welcoming space for everyone.',
  },
]

function AboutSection() {
  const sectionRef = useRef(null)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.utils.toArray('.about-fade').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          duration: 0.7,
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
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-200/30 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Left Image Section */}
        <div className="about-fade">

          <div className="group relative aspect-[4/4] overflow-hidden rounded-[32px] bg-violet-100 sm:aspect-[5/4] lg:aspect-[4/4]">

            {!imageError ? (
              <img
                src="/images/about-community.webp"
                alt="Community members sharing a conversation in sign language"
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-violet-200 to-purple-100 text-violet-700">

                <HiOutlineUserGroup
                  size={90}
                  aria-hidden="true"
                />

                <p className="text-xl font-bold">
                  Stronger together.
                </p>

              </div>
            )}

          </div>

          {/* Community Card */}
          <div className="relative mx-4 -mt-12 flex items-center gap-4 rounded-[24px] border border-white/10 bg-[#11101e] p-5 text-white shadow-xl sm:mx-8 sm:p-6">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">

              <HiOutlineUserGroup
                size={30}
                aria-hidden="true"
              />

            </div>

            <div>
              <h3 className="text-base font-bold sm:text-lg">
                Built around community.
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                Different signs. One community.
              </p>
            </div>

          </div>

        </div>

        {/* Right Content */}
        <div>

          {/* Section Label */}
          <div className="about-fade inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

            <HiOutlineHeart
              size={18}
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest">
              Who we are
            </span>

          </div>

          {/* Heading */}
          <h2
            id="about-heading"
            className="about-fade mt-6 text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            More than signs.

            <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
              A place to belong.
            </span>
          </h2>

          {/* Description */}
          <p className="about-fade mt-6 text-base leading-relaxed text-slate-600 md:text-lg md:leading-8">
            We believe communication should never
            be a barrier to friendship, learning or
            belonging. Deaf Community is a space
            to discover sign languages, celebrate
            Deaf culture and build meaningful
            connections across the world.
          </p>

          {/* Community Values */}
          <div className="mt-8 space-y-4">

            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="about-fade group flex items-center gap-4 rounded-2xl border border-violet-100 bg-white/70 p-4 transition-colors duration-300 hover:bg-white"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white">

                    <Icon
                      size={25}
                      aria-hidden="true"
                    />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      {value.title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {value.description}
                    </p>

                  </div>

                </div>
              )
            })}

          </div>

          {/* About Button */}
          <div className="about-fade mt-8">

            <Link
              to="/about"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/15 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
            >
              More About Us

              <HiOutlineArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Link>

          </div>

        </div>

      </div>

    </section>
  )
}

export default AboutSection

