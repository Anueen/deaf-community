
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowUpRight,
  HiOutlineBookOpen,
  HiOutlineArrowRight,
} from 'react-icons/hi2'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const articles = [
  {
    id: 1, slug: 'understanding-deaf-culture',
    category: 'Deaf Culture',
    title: 'Understanding Deaf culture',
    description:
      'Discover the rich identity, traditions and experiences that make Deaf culture unique.',
    image: '/images/blog/deaf-culture.webp',
    alt: 'Community members communicating in sign language',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    id: 2, slug: 'your-first-steps-into-signing',
    category: 'Sign Language',
    title: 'Your first steps into signing',
    description:
      'Explore how to begin learning sign language and build confidence in visual communication.',
    image: '/images/blog/learn-sign-language.webp',
    alt: 'A person practising sign language',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 3, slug: 'connecting-beyond-borders',
    category: 'Community',
    title: 'Connecting beyond borders',
    description:
      'Discover how communities bring people together across different languages and cultures.',
    image: '/images/blog/global-community.webp',
    alt: 'Friends spending time together at a community gathering',
    color: 'bg-orange-100 text-orange-700',
  },
]

function BlogSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (
        window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
      ) return

      gsap.utils.toArray('.blog-fade').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 95%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="blog-heading"
      className="bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="blog-fade flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            {/* Section Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100/70 px-4 py-2 text-violet-700">

              <HiOutlineBookOpen
                size={18}
                aria-hidden="true"
              />

              <span className="text-xs font-bold uppercase tracking-widest">
                Stories that connect us
              </span>

            </div>

            {/* Heading */}
            <h2
              id="blog-heading"
              className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Beyond the signs.

              <span className="block bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-transparent">
                Stories that matter.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              Discover perspectives, experiences and
              ideas from the world of sign languages
              and Deaf culture.
            </p>

          </div>

          {/* View Blog Button */}
          <div className="shrink-0">

            <Link
              to="/blog"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition-colors hover:border-violet-300 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
            >
              View All Articles

              <HiOutlineArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Link>

          </div>

        </div>

        {/* Blog Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.slug}`}
              aria-label={`Read ${article.title}`}
              className="blog-fade group flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-900/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
            >

              {/* Article Image */}
              <div className="relative m-3 aspect-[16/10] overflow-hidden rounded-[20px] bg-violet-100">

                {/* Image Fallback */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-violet-100 to-purple-200 text-violet-500"
                >
                  <HiOutlineBookOpen size={64} />
                </div>

                <img
                  src={article.image}
                  alt={article.alt}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true
                  }}
                  className="relative h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />

                {/* Arrow */}
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 backdrop-blur-md transition-colors group-hover:bg-violet-600 group-hover:text-white">

                  <HiOutlineArrowUpRight
                    size={20}
                    aria-hidden="true"
                  />

                </div>

              </div>

              {/* Article Content */}
              <div className="flex flex-1 flex-col px-6 pb-6 pt-3">

                {/* Category */}
                <div>

                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${article.color}`}
                  >
                    {article.category}
                  </span>

                </div>

                {/* Article Title */}
                <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-violet-700 sm:text-2xl">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {article.description}
                </p>

                {/* Read Article */}
                <div className="mt-auto pt-6">

                  <div className="flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-semibold text-violet-700">

                    Read article

                    <HiOutlineArrowRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform motion-safe:group-hover:translate-x-1"
                    />

                  </div>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  )
}

export default BlogSection

