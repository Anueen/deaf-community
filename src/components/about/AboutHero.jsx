
import { useEffect, useRef, useState } from 'react'
import {
  HiOutlineHeart,
  HiOutlineGlobeAlt,
  HiOutlineUserGroup,
  HiOutlineHandRaised,
} from 'react-icons/hi2'

import gsap from 'gsap'

function AboutHero() {
  const heroRef = useRef(null)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.fromTo(
        '.about-hero-fade',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef} aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-[#f8f7fc] px-5 pb-16 pt-16 sm:px-8 lg:pb-24 lg:pt-24"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-200/50 blur-[120px]"
      />

      {/* Decorative Icons */}
      <HiOutlineGlobeAlt
        aria-hidden="true"
        className="absolute left-[7%] top-24 -z-10 hidden -rotate-12 text-[140px] text-violet-200/50 lg:block"
      />

      <HiOutlineHeart
        aria-hidden="true"
        className="absolute right-[7%] top-40 -z-10 hidden rotate-12 text-[140px] text-violet-200/50 lg:block"
      />

      <div className="mx-auto max-w-7xl">

        {/* Hero Content */}
        <div className="about-hero-fade mx-auto max-w-5xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

            <HiOutlineHeart
              size={18}
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest">
              Get to know us
            </span>

          </div>

          <h1 id="about-heading" className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">

            Different backgrounds.

            <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
              One shared community.
            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg md:leading-8">

            Connecting Deaf communities, celebrating
            sign languages and creating meaningful
            connections across cultures and borders.

          </p>

        </div>

        {/* Community Image */}
        <div className="about-hero-fade relative mt-12 overflow-hidden rounded-[28px] bg-violet-100 lg:mt-16 lg:rounded-[36px]">

          <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">

            {!imageError ? (
              <img
                src="/images/about-community.webp" loading="eager" decoding="async"
                alt="Community members connecting through visual communication"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-violet-400">

                <HiOutlineUserGroup
                  size={100}
                  aria-hidden="true"
                />

              </div>
            )}

          </div>

          {/* Image Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10 lg:p-12">

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-200">

              <HiOutlineHandRaised
                size={20}
                aria-hidden="true"
              />

              A community without barriers

            </div>

            <h2 className="mt-3 max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Everyone deserves to belong.
            </h2>

          </div>

        </div>

        {/* Community Highlights */}
        <div className="about-hero-fade mt-6 grid gap-4 sm:grid-cols-3">

          {[
            {
              icon: HiOutlineGlobeAlt,
              title: 'Beyond borders',
              description: 'Connecting across countries',
            },
            {
              icon: HiOutlineHandRaised,
              title: 'Many languages',
              description: 'Celebrating visual communication',
            },
            {
              icon: HiOutlineHeart,
              title: 'One community',
              description: 'Respect, inclusion and belonging',
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-[24px] border border-slate-200 bg-white p-5 sm:flex-col sm:items-start lg:flex-row lg:items-center"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">

                  <Icon
                    size={28}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="text-base font-extrabold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>

                </div>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default AboutHero

