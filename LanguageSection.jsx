import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowUpRight,
  HiOutlineArrowRight,
  HiOutlineMapPin,
  HiOutlineGlobeAlt,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const languages = [
  {
    code: 'ASL',
    name: 'American Sign Language',
    country: 'United States',
    flag: '🇺🇸',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    code: 'ISL',
    name: 'Indian Sign Language',
    country: 'India',
    flag: '🇮🇳',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    code: 'FSL',
    name: 'Filipino Sign Language',
    country: 'Philippines',
    flag: '🇵🇭',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    code: 'JSL',
    name: 'Japanese Sign Language',
    country: 'Japan',
    flag: '🇯🇵',
    color: 'bg-pink-100 text-pink-700',
  },
]

function LanguageSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.from('.language-heading', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.language-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.language-grid',
          start: 'top 90%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="language-heading"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="language-heading mx-auto
          max-w-3xl text-center">

          <div className="inline-flex items-center
            gap-2 rounded-full bg-violet-100
            px-4 py-2 text-violet-700">

            <HiOutlineGlobeAlt size={18} />

            <span className="text-xs font-bold
              uppercase tracking-widest">
              Discover a world of signs
            </span>
          </div>

          <h2
            id="language-heading"
            className="mt-6 text-4xl font-extrabold
            leading-tight tracking-tight
            text-slate-950 md:text-5xl lg:text-6xl"
          >
            Different languages.

            <span className="block text-violet-600">
              Endless connections.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl
            text-base leading-relaxed
            text-slate-600 md:text-lg">

            Explore sign languages, discover new
            cultures and connect with communities
            around the world.
          </p>
        </div>

        {/* Language Cards */}
        <div className="language-grid mt-12 grid
          grid-cols-1 gap-5 sm:grid-cols-2
          lg:grid-cols-4">

          {languages.map((language) => (
            <Link
              key={language.code}
              to="/explore"
              className="language-card group
              flex flex-col rounded-[28px]
              border border-slate-200 bg-white
              p-4 transition-all duration-300
              hover:border-violet-300
              hover:shadow-xl
              hover:shadow-violet-900/5"
            >

              {/* Colored Card */}
              <div className={`${language.color}
                flex min-h-40 flex-col
                justify-between rounded-[20px] p-5`}>

                <div className="flex items-center
                  justify-between">

                  <span
                    aria-hidden="true"
                    className="text-4xl"
                  >
                    {language.flag}
                  </span>

                  <div className="flex h-9 w-9
                    items-center justify-center
                    rounded-full bg-white/70">

                    <HiOutlineArrowUpRight
                      size={18}
                      className="transition-transform
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5"
                    />
                  </div>
                </div>

                <span className="text-5xl
                  font-extrabold tracking-tight">
                  {language.code}
                </span>
              </div>

              {/* Card Information */}
              <div className="flex flex-1 flex-col
                px-2 pb-2 pt-5">

                <h3 className="text-lg font-bold
                  leading-tight text-slate-900">
                  {language.name}
                </h3>

                <div className="mt-3 flex items-center
                  gap-2 text-sm text-slate-500">

                  <HiOutlineMapPin size={17} />

                  {language.country}
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-center
                    justify-between border-t
                    border-slate-100 pt-4
                    text-sm font-semibold
                    text-violet-700">

                    Explore language

                    <HiOutlineArrowRight
                      size={18}
                      className="transition-transform
                      group-hover:translate-x-1"
                    />
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>

        {/* Explore All Button */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/explore"
            className="inline-flex items-center
            gap-3 rounded-full bg-[#11101e]
            px-7 py-4 text-sm font-semibold
            text-white transition-colors
            hover:bg-violet-600"
          >
            Explore All Languages

            <HiOutlineArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default LanguageSection