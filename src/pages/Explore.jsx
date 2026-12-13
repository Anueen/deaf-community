
import { useState, useEffect, useRef } from 'react'
import {
  HiOutlineMagnifyingGlass,
  HiOutlineArrowPath,
} from 'react-icons/hi2'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SEO from '../components/seo/SEO'
import ExploreHero from '../components/explore/ExploreHero'
import LanguageFilter from '../components/explore/LanguageFilter'
import LanguageCard from '../components/explore/LanguageCard'

import { languages } from '../data/languages'

gsap.registerPlugin(ScrollTrigger)

function Explore() {
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')

  const gridRef = useRef(null)

  // Filter languages
  const filteredLanguages = languages.filter((language) => {
    const searchText = search.trim().toLowerCase()

    const matchesSearch =
      language.name.toLowerCase().includes(searchText) ||
      language.code.toLowerCase().includes(searchText) ||
      language.country.toLowerCase().includes(searchText)

    const matchesRegion =
      region === 'All' || language.region === region

    return matchesSearch && matchesRegion
  })

  // Reset filters
  function resetFilters() {
    document.getElementById('language-search')?.focus()
    setSearch('')
    setRegion('All')
  }

  // Fade animation on filtered results
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.explore-card',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'opacity',
        }
      )
    }, gridRef)

    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [search, region])

  return (
    <>
      <SEO
        title="Explore Sign Languages"
        description="Discover American, Indian, Filipino, Japanese, British and Australian sign languages. Explore Deaf cultures and learning resources."
        path="/explore"
      />
      <ExploreHero />

      <section
        aria-label="Sign language directory"
        className="bg-white px-5 pb-16 pt-10 sm:px-8 lg:pb-24"
      >

        <div className="mx-auto max-w-7xl">

          {/* Search and Filters */}
          <LanguageFilter
            search={search}
            setSearch={setSearch}
            region={region}
            setRegion={setRegion}
          />

          {/* Results Information */}
          <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-4">

            <p
              aria-live="polite"
              className="text-sm text-slate-500 sm:text-base"
            >
              Showing{' '}

              <span className="font-bold text-violet-700">
                {filteredLanguages.length}
              </span>

              {' '}of {languages.length} languages
            </p>

            {(search || region !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
              >

                <HiOutlineArrowPath size={18} aria-hidden="true" />

                Reset filters

              </button>
            )}

          </div>

          {/* Results Grid */}
          <div ref={gridRef}>

            {filteredLanguages.length > 0 ? (

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {filteredLanguages.map((language) => (
                  <div
                    key={language.id}
                    className="explore-card"
                  >

                    <LanguageCard language={language} />

                  </div>
                ))}

              </div>

            ) : (

              /* Empty State */
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-[#f8f7fc] px-6 py-16 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600">

                  <HiOutlineMagnifyingGlass
                    size={36}
                    aria-hidden="true"
                  />

                </div>

                <h2 className="mt-6 text-2xl font-extrabold text-slate-950">
                  No languages found
                </h2>

                <p className="mt-3 text-sm text-slate-600 sm:text-base">
                  Try another search or select a different region.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                >

                  <HiOutlineArrowPath size={18} aria-hidden="true" />

                  Clear filters

                </button>

              </div>

            )}

          </div>

        </div>

      </section>

    </>
  )
}

export default Explore

