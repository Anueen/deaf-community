
import { useState, useEffect, useRef } from 'react'
import {
  HiOutlineMagnifyingGlass,
  HiOutlineArrowPath,
} from 'react-icons/hi2'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import BlogHero from '../components/blog/BlogHero'
import FeaturedBlog from '../components/blog/FeaturedBlog'
import BlogFilter from '../components/blog/BlogFilter'
import BlogCard from '../components/blog/BlogCard'

import { blogs } from '../data/blogs'
import SEO from '../components/seo/SEO'
gsap.registerPlugin(ScrollTrigger)

function Blog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const pageRef = useRef(null)
  const gridRef = useRef(null)

  // Featured article
  const featuredBlog = blogs.find(
    (blog) => blog.featured
  )

  // Search and category filtering
  const filteredBlogs = blogs.filter((blog) => {
    const searchText = search.trim().toLowerCase()

    const matchesSearch =
      blog.title.toLowerCase().includes(searchText) ||
      blog.description.toLowerCase().includes(searchText) ||
      blog.category.toLowerCase().includes(searchText)

    const matchesCategory =
      category === 'All' ||
      blog.category === category

    return matchesSearch && matchesCategory
  })

  // Reset filters
  function resetFilters() {
    document.getElementById('blog-search')?.focus()
    setSearch('')
    setCategory('All')
  }

  // Section fade animation
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.blog-fade').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: element,
              start: 'top 95%',
              once: true,
            },
          }
        )
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  // Fade filtered articles
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-card',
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
  }, [search, category])

  return (
    <div ref={pageRef}>
      <SEO
        title="Blog"
        description="Explore stories about Deaf culture, sign languages, accessibility and global community connections."
        path="/blog"
      />
      {/* Blog Hero */}
      <BlogHero />

      {/* Featured Article */}
      <FeaturedBlog blog={featuredBlog} />

      {/* Blog Directory */}
      <section className="bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="blog-fade mb-10">

            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Explore our journal
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

              Discover more

              <span className="text-violet-700">
                {' '}stories.
              </span>

            </h2>

            <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
              Explore stories about sign languages,
              Deaf culture, accessibility and our
              global community.
            </p>

          </div>

          {/* Search and Filters */}
          <BlogFilter
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
          />

          {/* Results Count */}
          <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-4">

            <p
              aria-live="polite"
              className="text-sm text-slate-500 sm:text-base"
            >
              Showing{' '}

              <span className="font-bold text-violet-700">
                {filteredBlogs.length}
              </span>

              {' '}of {blogs.length} articles
            </p>

            {(search || category !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 items-center cursor-pointer gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
              >

                <HiOutlineArrowPath aria-hidden="true" size={18} />

                Reset filters

              </button>
            )}

          </div>

          {/* Blog Cards */}
          <div ref={gridRef}>

            {filteredBlogs.length > 0 ? (

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {filteredBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="blog-card"
                  >
                    <BlogCard blog={blog} />
                  </div>
                ))}

              </div>

            ) : (

              /* Empty State */
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white px-6 py-16 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600">

                  <HiOutlineMagnifyingGlass
                    size={36}
                    aria-hidden="true"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-extrabold text-slate-950">
                  No articles found
                </h3>

                <p className="mt-3 text-sm text-slate-600 sm:text-base">
                  Try another search or select a different category.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
                >

                  <HiOutlineArrowPath aria-hidden="true" size={18} />

                  Clear filters

                </button>

              </div>

            )}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Blog


