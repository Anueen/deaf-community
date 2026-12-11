
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
    FaDiscord,
    FaTelegramPlane,
    FaWhatsapp,
} from 'react-icons/fa'
import {
    HiOutlineHandRaised,
    HiOutlineArrowUpRight,
    HiOutlineArrowUp,
} from 'react-icons/hi2'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const links = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
]

const socials = [
    {
        name: 'Discord',
        url: 'https://discord.com/',
        icon: FaDiscord,
    },
    {
        name: 'Telegram',
        url: 'https://telegram.org/',
        icon: FaTelegramPlane,
    },
    {
        name: 'WhatsApp',
        url: 'https://whatsapp.com/',
        icon: FaWhatsapp,
    },
]

function Footer() {
    const footerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (
                window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches
            ) return

            gsap.from('.footer-reveal', {
                y: 35,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top 90%',
                    once: true,
                },
            })

            gsap.from('.footer-title', {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.footer-title',
                    start: 'top 95%',
                    once: true,
                },
            })
        }, footerRef)

        return () => ctx.revert()
    }, [])

    const scrollToTop = () => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'instant' : 'smooth',
        })
    }

    return (
        <footer
            ref={footerRef}
            className="mt-20 w-full overflow-hidden bg-[#11101e] text-white"
        >
            <div className="mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-10">

                {/* Community CTA */}
                <div
                    className="footer-reveal relative overflow-hidden
          rounded-[28px] border border-white/10
          bg-gradient-to-br from-violet-950
          via-[#242039] to-[#171526]
          p-7 md:p-12"
                >
                    {/* Background decoration */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute
            -right-20 -top-20 h-72 w-72 rounded-full
            bg-violet-500/20 blur-[100px]"
                    />

                    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                        <div className="max-w-xl">
                            <span
                                className="text-xs font-semibold uppercase
                tracking-[0.2em] text-violet-300"
                            >
                                A community without barriers
                            </span>

                            <h2
                                className="mt-4 text-3xl font-bold
                leading-tight tracking-tight
                md:text-5xl"
                            >
                                Different signs.
                                <span className="block text-violet-300">
                                    One community.
                                </span>
                            </h2>

                            <p className="mt-5 leading-relaxed text-slate-300">
                                Connect, learn and grow with Deaf people
                                around the world.
                            </p>
                        </div>

                        <a
                            href={socials[0].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex w-fit items-center
              justify-center gap-3 rounded-full
              bg-violet-600 px-6 py-4 font-semibold
              transition-colors duration-300
              hover:bg-violet-500"
                        >
                            <FaDiscord size={24} />
                            Join our Discord

                            <HiOutlineArrowUpRight
                                size={18}
                                className="transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1"
                            />
                        </a>

                    </div>
                </div>

                {/* Main Footer */}
                <div
                    className="grid grid-cols-2 gap-10 py-14
          lg:grid-cols-[2fr_1fr_1fr]"
                >

                    {/* Brand */}
                    <div className="footer-reveal col-span-2 lg:col-span-1">

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3"
                        >
                            <div
                                className="flex h-12 w-12 items-center
                justify-center rounded-2xl
                bg-violet-500/15 text-violet-300"
                            >
                                <HiOutlineHandRaised size={27} />
                            </div>

                            <span className="text-xl font-extrabold tracking-tight">
                                deaf
                                <span className="text-violet-400">
                                    community.
                                </span>
                            </span>
                        </Link>

                        <p
                            className="mt-5 max-w-sm text-sm
              leading-7 text-slate-300"
                        >
                            Celebrating sign languages, Deaf culture
                            and meaningful connections across the world.
                            A place where everyone belongs.
                        </p>

                        {/* Social Icons */}
                        <div className="mt-6 flex items-center gap-3">
                            {socials.map(({ name, url, icon: Icon }) => (
                                <a
                                    key={name}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={name}
                                    className="flex h-11 w-11 items-center
                  justify-center rounded-full
                  border border-white/10 text-violet-300
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-violet-500
                  hover:bg-violet-600 hover:text-white"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="footer-reveal">
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest">
                            Explore
                        </h3>

                        <nav
                            aria-label="Footer navigation"
                            className="flex flex-col gap-4"
                        >
                            {links.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="w-fit text-sm text-slate-300
                  transition-colors hover:text-violet-300"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Community Links */}
                    <div className="footer-reveal">
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest">
                            Community
                        </h3>

                        <div className="flex flex-col gap-4">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex w-fit items-center
                  gap-2 text-sm text-slate-300
                  transition-colors hover:text-violet-300"
                                >
                                    {social.name}

                                    <HiOutlineArrowUpRight
                                        size={13}
                                        className="transition-transform
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Oversized Typography */}
                <div className="overflow-hidden border-y border-white/10 py-8">

                    <div
                        aria-hidden="true"
                        className="footer-title select-none
            text-center text-[clamp(1.5rem,6.5vw,7rem)]
            font-extrabold leading-none tracking-tighter
            bg-gradient-to-b from-violet-300
            via-violet-400 to-violet-700
            bg-clip-text text-transparent"
                    >
                        DEAF COMMUNITY
                    </div>

                    <p
                        className="mt-5 text-center text-[10px]
            font-medium uppercase tracking-[0.3em]
            text-violet-300 md:text-xs"
                    >
                        One world. Many signs.
                    </p>

                </div>

                {/* Bottom Footer */}
                <div
                    className="flex flex-col items-center
          justify-between gap-5 pt-8 md:flex-row"
                >
                    <p className="text-center text-xs text-slate-300">
                        © {new Date().getFullYear()} Deaf Community.
                        All rights reserved.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group flex items-center gap-3
            text-sm text-slate-300
            transition-colors hover:text-white"
                    >
                        Back to top

                        <span
                            className="flex h-10 w-10 items-center
              justify-center rounded-full
              border border-white/10
              bg-white/5 text-violet-300
              transition-colors group-hover:bg-violet-600
              group-hover:text-white"
                        >
                            <HiOutlineArrowUp size={18} />
                        </span>
                    </button>
                </div>

                <p className="mt-8 text-center text-xs text-violet-300/80">
                    Made with ♡ for the global Deaf community.
                </p>

            </div>
        </footer>
    )
}

export default Footer
