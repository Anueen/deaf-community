
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

import {
  HiOutlineHome,
  HiOutlineArrowUpRight,
  HiOutlineGlobeAlt,
  HiOutlineHandRaised,
  HiOutlineHeart,
  HiOutlineSparkles,
} from 'react-icons/hi2'
import SEO from '../components/seo/SEO'
import gsap from 'gsap'

function NotFound() {
  const pageRef = useRef(null)

  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.not-found-fade',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      )
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={pageRef}
      className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24"
    >
      <SEO
        title="Page Not Found"
        description="The requested page could not be found."
        noindex={true}
      />
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/60 blur-[120px]"
      />

      {/* Decorative Icons */}
      <HiOutlineGlobeAlt
        aria-hidden="true"
        className="absolute left-[10%] top-[20%] -z-10 hidden -rotate-12 text-[150px] text-violet-200/60 lg:block"
      />

      <HiOutlineHandRaised
        aria-hidden="true"
        className="absolute bottom-[15%] right-[10%] -z-10 hidden rotate-12 text-[150px] text-violet-200/60 lg:block"
      />

      <div className="not-found-fade mx-auto w-full max-w-4xl text-center">

        {/* Error Label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-4 py-2 text-violet-700">

          <HiOutlineSparkles
            size={18}
            aria-hidden="true"
          />

          <span className="text-xs font-bold uppercase tracking-widest">
            Page not found
          </span>

        </div>

        {/* Creative 404 */}
        <div className="relative mx-auto mt-6 w-fit">

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-full bg-violet-200/50 blur-3xl"
          />

          <span className="block bg-gradient-to-br from-violet-700 via-violet-600 to-purple-400 bg-clip-text text-[clamp(7rem,24vw,16rem)] font-black leading-none tracking-[-0.08em] text-transparent">

            404

          </span>

        </div>

        {/* Heading */}
        <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">

          Lost in

          <span className="text-violet-700">
            {' '}translation?
          </span>

        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">

          This page may have moved or no longer
          exists. But you're always welcome
          in our community.

        </p>

        {/* Navigation Buttons */}
        <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
          >

            <HiOutlineHome
              size={21}
              aria-hidden="true"
            />

            Back to Home

          </Link>

          <Link
            to="/explore"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-violet-200 bg-white px-7 py-4 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
          >

            Explore languages

            <HiOutlineArrowUpRight
              size={19}
              aria-hidden="true"
            />

          </Link>

        </div>

        {/* Community Message */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm font-semibold text-violet-700">

          <HiOutlineHeart
            size={22}
            aria-hidden="true"
            className="shrink-0"
          />

          Different signs. One community.

        </div>

      </div>

    </section>
  )
}

export default NotFound
