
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
        code: 'ASL', slug: 'american-sign-language',
        name: 'American Sign Language',
        country: 'United States',
        flag: 'us',
        color: 'bg-violet-100 text-violet-700',
    },
    {
        code: 'ISL', slug: 'indian-sign-language',
        name: 'Indian Sign Language',
        country: 'India',
        flag: 'in',
        color: 'bg-orange-100 text-orange-700',
    },
    {
        code: 'FSL', slug: 'filipino-sign-language',
        name: 'Filipino Sign Language',
        country: 'Philippines',
        flag: 'ph',
        color: 'bg-blue-100 text-blue-700',
    },
    {
        code: 'JSL', slug: 'japanese-sign-language',
        name: 'Japanese Sign Language',
        country: 'Japan',
        flag: 'jp',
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

            // Heading Fade
            gsap.from('.language-heading', {
                opacity: 0,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.language-heading',
                    start: 'top 90%',
                    once: true,
                },
            })

            // Individual Card Fade
            gsap.utils.toArray('.language-card').forEach((card) => {
                gsap.from(card, {
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 95%',
                        once: true,
                    },
                })
            })

            // Button Fade
            gsap.from('.language-button', {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.language-button',
                    start: 'top 95%',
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
                <div className="language-heading mx-auto max-w-3xl text-center">

                    {/* Section Label */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

                        <HiOutlineGlobeAlt
                            size={18}
                            aria-hidden="true"
                        />

                        <span className="text-[10px] font-bold uppercase tracking-widest sm:text-xs">
                            Discover a world of signs
                        </span>

                    </div>

                    {/* Heading */}
                    <h2
                        id="language-heading"
                        className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl"
                    >
                        Different languages.

                        <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
                            Endless connections.
                        </span>
                    </h2>

                    {/* Description */}
                    <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                        Explore sign languages, discover new
                        cultures and connect with communities
                        around the world.
                    </p>

                </div>

                {/* Language Cards */}
                <div className="language-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {languages.map((language) => (
                        <Link
                            key={language.code}
                            to={`/explore/${language.slug}`}
                            aria-label={`Explore ${language.name}`}
                            className="language-card group flex flex-col rounded-[28px] border border-slate-200 bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
                        >

                            {/* Colored Card */}
                            <div
                                className={`${language.color} flex min-h-44 flex-col justify-between rounded-[20px] p-5`}
                            >

                                {/* Flag and Arrow */}
                                <div className="flex items-center justify-between">

                                    {/* Actual SVG Country Flag */}
                                    <span
                                        aria-hidden="true"
                                        className={`fi fi-${language.flag} rounded-md text-4xl shadow-sm`}
                                    />

                                    {/* Arrow Icon */}
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70">

                                        <HiOutlineArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                            className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                                        />

                                    </div>

                                </div>

                                {/* Language Code */}
                                <span className="mt-6 text-5xl font-extrabold tracking-tight">
                                    {language.code}
                                </span>

                            </div>

                            {/* Card Information */}
                            <div className="flex flex-1 flex-col px-2 pb-2 pt-5">

                                {/* Language Name */}
                                <h3 className="text-lg font-bold leading-tight text-slate-900">
                                    {language.name}
                                </h3>

                                {/* Country */}
                                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">

                                    <HiOutlineMapPin
                                        size={17}
                                        aria-hidden="true"
                                        className="shrink-0"
                                    />

                                    {language.country}

                                </div>

                                {/* Explore Link */}
                                <div className="mt-auto pt-6">

                                    <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-violet-700">

                                        Explore language

                                        <HiOutlineArrowRight
                                            size={18}
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                                        />

                                    </div>

                                </div>

                            </div>

                        </Link>
                    ))}

                </div>

                {/* Explore All Button */}
                <div className="language-button mt-10 flex justify-center">

                    <Link
                        to="/explore"
                        className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#11101e] px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
                    >
                        Explore All Languages

                        <HiOutlineArrowUpRight
                            size={18}
                            aria-hidden="true"
                            className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                        />

                    </Link>

                </div>

            </div>
        </section>
    )
}

export default LanguageSection

