
import { useState } from 'react'
import {
    HiOutlineArrowUpRight,
    HiOutlineBookOpen,
    HiOutlineSparkles,
} from 'react-icons/hi2'
import { Link } from 'react-router-dom'
function FeaturedBlog({ blog }) {
    const [imageError, setImageError] = useState(false)

    if (!blog) return null

    return (
        <section className="blog-fade bg-white px-5 py-12 sm:px-8 lg:py-16">

            <div className="mx-auto max-w-7xl">

                <div className="grid overflow-hidden rounded-[32px] border border-slate-200 bg-[#f8f7fc] lg:grid-cols-2">

                    {/* Featured Image */}
                    <div className="relative min-h-64 overflow-hidden bg-violet-100 sm:min-h-80 lg:min-h-[440px]">

                        {blog.image && !imageError ? (
                            <img
                                src={blog.image}
                                alt={blog.imageAlt}
                                onError={() => setImageError(true)}
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-violet-400">
                                <HiOutlineBookOpen aria-hidden="true" size={80} />
                            </div>
                        )}

                        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm">

                            <HiOutlineSparkles aria-hidden="true" size={18} />

                            Featured story

                        </div>

                    </div>

                    {/* Featured Content */}
                    <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">

                        <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
                            {blog.category}
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                            {blog.title}
                        </h2>

                        <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
                            {blog.description}
                        </p>

                        {/* Author */}
                        <div className="mt-7 flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                                <HiOutlineBookOpen aria-hidden="true" size={22} />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-slate-900">
                                    {blog.author}
                                </p>

                                <p className="text-xs text-slate-500">
                                    Community journal
                                </p>
                            </div>

                        </div>

                        {/* Article Status */}
                        {/* Read Article */}
                        <div className="mt-8">

                            <Link
                                to={`/blog/${blog.slug}`}
                                className="inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-700"
                            >

                                Read featured article

                                <HiOutlineArrowUpRight aria-hidden="true" size={18} />

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default FeaturedBlog

