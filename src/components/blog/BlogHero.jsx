
import { useEffect, useRef } from 'react'
import {
  HiOutlineBookOpen,
  HiOutlineChatBubbleLeftRight,
  HiOutlineHeart,
} from 'react-icons/hi2'
import gsap from 'gsap'

function BlogHero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.fromTo(
        '.blog-hero-fade',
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
      ref={heroRef}
      className="relative isolate overflow-hidden bg-[#f8f7fc] px-5 py-16 sm:px-8 md:py-24"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-200/50 blur-[100px]"
      />

      {/* Decorative Icons */}
      <HiOutlineBookOpen
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[25%] -z-10 hidden -rotate-12 text-[140px] text-violet-200/50 lg:block"
      />

      <HiOutlineChatBubbleLeftRight
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[35%] -z-10 hidden rotate-12 text-[140px] text-violet-200/50 lg:block"
      />

      <div className="blog-hero-fade mx-auto max-w-5xl text-center">

        {/* Label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

          <HiOutlineBookOpen
            size={18}
            aria-hidden="true"
          />

          <span className="text-xs font-bold uppercase tracking-widest">
            The community journal
          </span>

        </div>

        {/* Main Heading */}
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">

          Stories beyond words.

          <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
            Connections beyond borders.
          </span>

        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg md:leading-8">

          Explore Deaf culture, discover sign
          languages, celebrate accessibility and
          connect through stories from around
          the world.

        </p>

        {/* Bottom Message */}
        <div className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-violet-700">

          <HiOutlineHeart
            size={20}
            aria-hidden="true"
            className="shrink-0"
          />

          <span>
            Every story matters. Every voice belongs.
          </span>

        </div>

      </div>

    </section>
  )
}

export default BlogHero
