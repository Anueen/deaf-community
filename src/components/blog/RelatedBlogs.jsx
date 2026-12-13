
import { Link } from 'react-router-dom'
import { HiOutlineArrowUpRight } from 'react-icons/hi2'

import BlogCard from './BlogCard'
import { blogs } from '../../data/blogs'

function RelatedBlogs({ currentBlog }) {
  const relatedBlogs = blogs
    .filter((blog) => blog.id !== currentBlog.id)
    .sort((a, b) =>
      Number(b.category === currentBlog.category) -
      Number(a.category === currentBlog.category)
    )
    .slice(0, 3)

  if (relatedBlogs.length === 0) return null

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        <div className="article-fade mb-10 flex flex-wrap items-end justify-between gap-6">

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Keep exploring
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              More stories.

              <span className="block text-violet-700">
                More connections.
              </span>
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-violet-200 px-6 py-3 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-50"
          >
            View all articles

            <HiOutlineArrowUpRight aria-hidden="true" size={18} />
          </Link>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {relatedBlogs.map((blog) => (
            <div
              key={blog.id}
              className="article-fade"
            >
              <BlogCard blog={blog} />
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default RelatedBlogs

