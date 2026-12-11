
import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaDiscord } from 'react-icons/fa'
import {
    HiOutlineHandRaised,
    HiOutlineArrowUpRight,
    HiOutlineBars3,
    HiOutlineXMark,
} from 'react-icons/hi2'
import gsap from 'gsap'

const links = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
]

function Header() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const headerRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll)

        const ctx = gsap.context(() => {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                gsap.from(headerRef.current, {
                    y: -40,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                })
            }
        })

        return () => {
            window.removeEventListener('scroll', handleScroll)
            ctx.revert()
        }
    }, [])

    return (
        <header
            ref={headerRef}
            className="sticky top-0 z-50 px-4 py-4 md:px-8"
        >
            <nav
                aria-label="Main navigation"
                className={`relative mx-auto flex max-w-7xl items-center
        justify-between rounded-full border border-white/80
        px-5 py-3 backdrop-blur-xl transition-all duration-300
        md:px-7 ${scrolled
                        ? 'bg-white/90 shadow-lg shadow-black/5'
                        : 'bg-white/70 shadow-sm'
                    }`}
            >
                {/* Logo */}
                <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                        <HiOutlineHandRaised size={25} />
                    </div>

                    <span className="text-lg font-extrabold tracking-tight text-slate-900 md:text-xl">
                        deaf<span className="text-violet-600">community.</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-1 lg:flex">
                    {links.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            className={({ isActive }) =>
                                `rounded-full px-5 py-2.5 text-sm font-semibold
                transition-all duration-300 ${isActive
                                    ? 'bg-violet-100 text-violet-700'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-violet-600'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop Discord Button */}
                <a
                    href="https://discord.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hidden items-center gap-2 rounded-full
          bg-slate-950 px-5 py-3 text-sm font-semibold text-white
          transition-all duration-300 hover:bg-[#5865F2]
          hover:shadow-lg lg:flex"
                >
                    <FaDiscord size={20} />
                    Join Discord

                    <HiOutlineArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                </a>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    className="flex h-11 w-11 items-center justify-center
          rounded-full bg-slate-100 text-slate-900 lg:hidden"
                >
                    {open ? (
                        <HiOutlineXMark size={25} />
                    ) : (
                        <HiOutlineBars3 size={25} />
                    )}
                </button>

                {/* Mobile Navigation */}
                {open && (
                    <div
                        id="mobile-menu"
                        className="absolute left-0 right-0 top-[calc(100%+12px)]
            flex flex-col gap-2 rounded-3xl border border-slate-100
            bg-white p-5 shadow-xl lg:hidden"
                    >
                        {links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === '/'}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `rounded-xl px-5 py-3 font-medium transition-colors ${isActive
                                        ? 'bg-violet-100 text-violet-700'
                                        : 'text-slate-700 hover:bg-slate-100'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <a
                            href="https://discord.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 flex items-center justify-center gap-3
              rounded-full bg-slate-950 px-5 py-4 font-semibold
              text-white hover:bg-[#5865F2]"
                        >
                            <FaDiscord size={22} />
                            Join Discord
                            <HiOutlineArrowUpRight size={17} />
                        </a>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Header
