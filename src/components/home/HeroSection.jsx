
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaDiscord } from 'react-icons/fa'
import {
    HiOutlineArrowUpRight,
    HiOutlineGlobeAlt,
    HiOutlineHandRaised,
    HiOutlineUserGroup,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { communityLinks } from '../../data/communityLinks'

const languages = [
    { flag: 'us', name: 'ASL', fullName: 'American Sign Language', slug: 'american-sign-language' },
    { flag: 'in', name: 'ISL', fullName: 'Indian Sign Language', slug: 'indian-sign-language' },
    { flag: 'ph', name: 'FSL', fullName: 'Filipino Sign Language', slug: 'filipino-sign-language' },
    { flag: 'jp', name: 'JSL', fullName: 'Japanese Sign Language', slug: 'japanese-sign-language' },
]

function HeroSection() {
    const heroRef = useRef(null)
    const [imageError, setImageError] = useState(false)

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (
                window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches
            ) return

            const tl = gsap.timeline({
                defaults: {
                    duration: 0.8,
                    ease: 'power3.out',
                },
            })

            tl.from('.hero-reveal', {
                y: 30,
                opacity: 0,
                stagger: 0.12,
            })
                .from(
                    '.hero-image',
                    {
                        y: 40,
                        scale: 0.96,
                        opacity: 0,
                    },
                    '-=0.7'
                )
                .from(
                    '.hero-card',
                    {
                        y: 30,
                        opacity: 0,
                        stagger: 0.15,
                    },
                    '-=0.5'
                )
                .from(
                    '.hero-language',
                    {
                        y: 15,
                        opacity: 0,
                        stagger: 0.08,
                    },
                    '-=0.4'
                )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={heroRef}
            aria-labelledby="hero-heading"
            className="relative overflow-hidden
      bg-[#f8f7fc] px-5 pb-12 pt-12
      sm:px-8 md:pt-10 lg:pb-16"
        >
            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
        -left-40 top-10 h-96 w-96 rounded-full
        bg-violet-300/20 blur-[120px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute
        -right-40 bottom-0 h-96 w-96 rounded-full
        bg-purple-300/20 blur-[120px]"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Main Hero Grid */}
                <div
                    className="grid items-start gap-10
                    lg:grid-cols-2 lg:items-center lg:gap-12"
                >

                    {/* Left Content */}
                    <div>

                        {/* Community Label */}
                        <div
                            className="hero-reveal inline-flex items-center
              gap-2 rounded-full border border-violet-200
              bg-violet-100/70 px-4 py-2"
                        >
                            <HiOutlineGlobeAlt aria-hidden="true"
                                size={18}
                                className="text-violet-600"
                            />

                            <span
                                className="text-[10px] font-bold uppercase
                tracking-widest text-violet-700 sm:text-xs"
                            >
                                A global Deaf community
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1
                            id="hero-heading"
                            className="hero-reveal mt-7
              text-[clamp(2.7rem,5vw,4.8rem)]
              font-extrabold leading-[1.1]
              tracking-[-0.055em] text-slate-950"
                        >
                            One world.

                            <span className="block">
                                Many signs.
                            </span>

                            <span
                                className="block bg-gradient-to-r
                from-violet-700 to-purple-500
                bg-clip-text text-transparent"
                            >
                                One community.
                            </span>
                        </h1>

                        {/* Description */}
                        <p
                            className="hero-reveal mt-7 max-w-lg
              text-base leading-relaxed text-slate-600
              md:text-lg md:leading-8"
                        >
                            Discover sign languages, celebrate Deaf
                            culture and build meaningful connections
                            beyond borders. A place where every
                            language and every person belongs.
                        </p>

                        {/* Action Buttons */}
                        <div
                            className="hero-reveal mt-9 flex flex-wrap
              items-center gap-4"
                        >
                            <Link
                                to="/explore"
                                className="group inline-flex items-center
                justify-center gap-3 rounded-full
                bg-violet-600 px-7 py-4
                text-sm font-semibold text-white
                shadow-lg shadow-violet-600/20
                transition-all duration-300
                hover:bg-violet-700
                hover:shadow-violet-600/30"
                            >
                                Start Exploring

                                <HiOutlineArrowUpRight aria-hidden="true"
                                    size={18}
                                    className="transition-transform
                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5"
                                />
                            </Link>

                            {communityLinks.discord ? (
                                <a
                                    href={communityLinks.discord}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#4752C4] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#4752C4]"
                                >
                                    <FaDiscord aria-hidden="true" size={22} />
                                    Join Discord
                                </a>
                            ) : (
                                <span className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-100 px-7 py-4 text-sm font-bold text-violet-700">
                                    <FaDiscord aria-hidden="true" size={22} />
                                    Discord coming soon
                                </span>
                            )}
                        </div>

                        {/* Community Message */}
                        <div
                            className="hero-reveal mt-9 flex
              items-center gap-3"
                        >
                            <div
                                className="flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full bg-violet-100
                text-violet-600"
                            >
                                <HiOutlineUserGroup aria-hidden="true" size={23} />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-slate-800">
                                    Different languages. Equal voices.
                                </p>

                                <p className="mt-1 text-xs text-slate-600">
                                    Connecting people beyond borders.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Right Bento Grid */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Main Community Image */}
                        <div
                            className="hero-image group relative
              col-span-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden
              rounded-[32px] bg-violet-100
              shadow-xl shadow-violet-900/10"
                        >
                            {!imageError ? (
                                <img
                                    src="/images/hero-community.webp"
                                    alt="Deaf community members communicating
                  together using sign language"
                                    width={1200}
                                    height={900}
                                    loading="eager" fetchPriority="high"
                                    onError={() => setImageError(true)}
                                    className="h-full w-full object-cover object-top
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                  motion-reduce:transform-none"
                                />
                            ) : (
                                <div
                                    className="flex h-full flex-col
                  items-center justify-center gap-5
                  bg-gradient-to-br from-violet-200
                  to-purple-100 text-violet-600"
                                >
                                    <HiOutlineHandRaised aria-hidden="true" size={90} />

                                    <p className="text-xl font-bold">
                                        One global community
                                    </p>
                                </div>
                            )}

                            {/* Image Overlay */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0
                bg-gradient-to-t from-black/30
                via-transparent to-transparent"
                            />

                            {/* Floating Image Label */}
                            <div
                                className="absolute bottom-5 left-5
                right-5 flex items-center gap-3
                rounded-2xl border border-white/30
                bg-white/90 p-4 backdrop-blur-lg
                sm:bottom-6 sm:left-6 sm:right-auto"
                            >
                                <div
                                    className="flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl bg-violet-100
                  text-violet-600"
                                >
                                    <HiOutlineHandRaised aria-hidden="true" size={25} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-slate-900">
                                        Communication without barriers
                                    </p>

                                    <p className="mt-1 text-xs text-slate-600">
                                        Everyone belongs here.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sign Language Card */}
                        <Link
                            to="/explore"
                            className="hero-card group relative
              flex min-h-48 flex-col justify-between
              overflow-hidden rounded-[28px]
              bg-violet-100 p-5
              transition-colors duration-300
              hover:bg-violet-200 sm:p-7"
                        >
                            <div
                                className="flex items-start justify-between"
                            >
                                <div
                                    className="flex h-12 w-12
                  items-center justify-center
                  rounded-2xl bg-white
                  text-violet-600"
                                >
                                    <HiOutlineHandRaised aria-hidden="true" size={27} />
                                </div>

                                <HiOutlineArrowUpRight aria-hidden="true"
                                    size={20}
                                    className="text-violet-600
                  transition-transform
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1"
                                />
                            </div>

                            <div className="mt-7">
                                <h2
                                    className="text-xl font-extrabold
                  leading-tight tracking-tight
                  text-violet-950 sm:text-2xl"
                                >
                                    Learn. Sign.
                                    <span className="block">
                                        Connect.
                                    </span>
                                </h2>

                                <p
                                    className="mt-3 text-xs font-medium
                  text-violet-700"
                                >
                                    ASL &middot; ISL &middot; FSL &middot; JSL
                                </p>
                            </div>
                        </Link>

                        {/* Global Community Card */}
                        <Link
                            to="/about"
                            className="hero-card group relative
              flex min-h-48 flex-col justify-between
              overflow-hidden rounded-[28px]
              bg-[#11101e] p-5 text-white
              transition-colors duration-300
              hover:bg-[#242039] sm:p-7"
                        >
                            <div
                                aria-hidden="true"
                                className="absolute -right-12 -top-12
                h-40 w-40 rounded-full
                bg-violet-600/30 blur-[60px]"
                            />

                            <div
                                className="relative flex items-start
                justify-between"
                            >
                                <div
                                    className="flex h-12 w-12
                  items-center justify-center
                  rounded-2xl bg-white/10
                  text-violet-300"
                                >
                                    <HiOutlineGlobeAlt aria-hidden="true" size={28} />
                                </div>

                                <HiOutlineArrowUpRight aria-hidden="true"
                                    size={20}
                                    className="text-violet-300
                  transition-transform
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1"
                                />
                            </div>

                            <div className="relative mt-7">
                                <h2
                                    className="text-xl font-extrabold
                  leading-tight tracking-tight
                  sm:text-2xl"
                                >
                                    Beyond
                                    <span className="block text-violet-300">
                                        borders.
                                    </span>
                                </h2>

                                <p className="mt-3 text-xs text-slate-300">
                                    One global community.
                                </p>
                            </div>
                        </Link>

                    </div>
                </div>

                {/* Language Strip */}
                <div
                    className="mt-14 flex flex-col items-center
          justify-between gap-6 border-t
          border-violet-200/60 pt-8
          lg:mt-16 lg:flex-row"
                >
                    <div className="text-center lg:text-left">
                        <p
                            className="text-xs font-bold uppercase
              tracking-[0.2em] text-violet-600"
                        >
                            Explore sign languages
                        </p>

                        <p className="mt-2 text-sm text-slate-600">
                            Different signs. Endless connections.
                        </p>
                    </div>

                    <div
                        className="flex flex-wrap items-center
            justify-center gap-3"
                    >
                        {languages.map((language) => (
                            <Link
                                key={language.name}
                                title={language.fullName}
                                aria-label={language.fullName}
                                to={`/explore/${language.slug}`}
                                className="hero-language flex items-center
                gap-2 rounded-full border border-slate-200
                bg-white px-5 py-3 text-sm font-semibold
                text-slate-700 transition-colors
                hover:border-violet-300
                hover:text-violet-600"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`fi fi-${language.flag} rounded-sm text-xl`}
                                />

                                {language.name}

                            </Link>
                        ))}

                        <Link
                            to="/explore"
                            className="hero-language flex items-center
              gap-2 rounded-full bg-violet-100
              px-5 py-3 text-sm font-semibold
              text-violet-700 transition-colors
              hover:bg-violet-200"
                        >
                            View all

                            <HiOutlineArrowUpRight aria-hidden="true" size={16} />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default HeroSection



