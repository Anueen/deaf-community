import { useCommunity } from '../hooks/useCommunity'

import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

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
  { name: 'Events', path: '/events' },
  { name: 'Blog', path: '/blog' },
  { name: 'About', path: '/about' },
]

function DiscordButton({ mobile = false }) {
  const { getLink } = useCommunity()
  const className = `
    inline-flex items-center justify-center gap-2
    rounded-full bg-[#11101e] px-5 py-3
    text-sm font-bold text-white
    transition-colors hover:bg-[#5865F2]
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-violet-600
    ${mobile ? 'w-full' : ''}
  `

  if (!getLink('discord')) {
    return (
      <span
        title="Discord invitation coming soon"
        className={`${className} opacity-60`}
      >
        <FaDiscord size={21} aria-hidden="true" />

        Discord coming soon
      </span>
    )
  }

  return (
    <a
      href={getLink('discord')}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <FaDiscord size={21} aria-hidden="true" />

      Join Discord

      <HiOutlineArrowUpRight size={17} aria-hidden="true" />
    </a>
  )
}

function HeaderContent() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  const headerRef = useRef(null)
  const navRef = useRef(null)
  const menuButtonRef = useRef(null)



  // Smart scroll behavior
  useEffect(() => {
    let lastScroll = Math.max(0, window.scrollY)

    function handleScroll() {
      const currentScroll = Math.max(0, window.scrollY)

      setScrolled(currentScroll > 20)

      const hasKeyboardFocus =
        headerRef.current?.contains(document.activeElement) &&
        document.activeElement?.matches(':focus-visible')

      if (currentScroll <= 80 || open || hasKeyboardFocus) {
        setHidden(false)
      } else if (currentScroll - lastScroll > 8) {
        setHidden(true)
      } else if (lastScroll - currentScroll > 8) {
        setHidden(false)
      }

      if (Math.abs(currentScroll - lastScroll) > 8) {
        lastScroll = currentScroll
      }
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [open])

  // Entrance animation
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      )
    }, headerRef)

    return () => ctx.revert()
  }, [])

  // Close mobile menu with Escape or outside click
  useEffect(() => {
    if (!open) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function handleOutsideClick(event) {
      if (!headerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      )
    }
  }, [open])

  // Close mobile menu on desktop
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')

    function handleResize(event) {
      if (event.matches) {
        setOpen(false)
      }
    }

    desktop.addEventListener('change', handleResize)

    return () => {
      desktop.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => setHidden(false)}
      className={`
        sticky top-0 z-50 px-4 py-4 md:px-8
        transition-transform duration-300
        motion-reduce:transition-none focus-within:translate-y-0
        ${hidden && !open
          ? '-translate-y-full'
          : 'translate-y-0'}
      `}
    >

      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`
          relative mx-auto flex max-w-7xl
          items-center justify-between
          rounded-full border border-white/80
          px-4 py-3 backdrop-blur-xl
          transition-[background-color,box-shadow]
          duration-300 sm:px-5 md:px-7
          ${scrolled
            ? 'bg-white/95 shadow-lg shadow-black/5'
            : 'bg-white/75 shadow-sm'}
        `}
      >

        {/* Logo */}
        <Link
          to="/"
          aria-label="Deaf Community home"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white sm:h-11 sm:w-11">

            <HiOutlineHandRaised
              size={24}
              aria-hidden="true"
            />

          </div>

          <span className="text-base font-extrabold tracking-tight text-slate-950 sm:text-xl">

            deaf<span className="text-violet-700">community.</span>

          </span>

        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `
                rounded-full px-5 py-2.5
                text-sm font-semibold transition-colors
                focus-visible:outline-2
                focus-visible:outline-violet-600
                ${isActive
                  ? 'bg-violet-100 text-violet-700'
                  : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'}
              `}
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Desktop Discord */}
        <div className="hidden lg:block">
          <DiscordButton />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls={open ? 'mobile-navigation' : undefined}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-violet-100 text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600 lg:hidden"
        >

          {open ? (
            <HiOutlineXMark size={25} aria-hidden="true" />
          ) : (
            <HiOutlineBars3 size={25} aria-hidden="true" />
          )}

        </button>

        {/* Mobile Navigation */}
        {open && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full mt-3 max-h-[calc(100dvh-120px)] overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-4 shadow-xl shadow-black/10 lg:hidden"
          >

            <div className="flex flex-col gap-2">

              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `
                    rounded-2xl px-5 py-4
                    text-sm font-semibold transition-colors
                    ${isActive
                      ? 'bg-violet-100 text-violet-700'
                      : 'text-slate-600 hover:bg-violet-50'}
                  `}
                >
                  {link.name}
                </NavLink>
              ))}

            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <DiscordButton mobile />
            </div>

          </div>
        )}

      </nav>

    </header>
  )
}

function Header() {
  const { pathname } = useLocation()

  return <HeaderContent key={pathname} />
}

export default Header



