
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
    HiOutlineBookOpen,
    HiOutlineArrowUpRight,
} from 'react-icons/hi2'

const categoryColors = {
    'Deaf Culture': 'bg-violet-100 text-violet-700',
    'Sign Language': 'bg-blue-100 text-blue-700',
    Community: 'bg-emerald-100 text-emerald-700',
    Accessibility: 'bg-orange-100 text-orange-700',
}

function BlogCard({ blog }) {
    const [imageError, setImageError] = useState(false)

    return (
        <Link
            to={`/blog/${blog.slug}`}
            aria-label={`Read ${blog.title}`}
            className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-3 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
        >

            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-violet-100">

                {!imageError ? (
                    <img
                        src={blog.image}
                        alt={blog.imageAlt}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-violet-400">
                        <HiOutlineBookOpen size={56} />
                    </div>
                )}

                <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${categoryColors[blog.category] ||
                        'bg-slate-100 text-slate-700'
                        }`}
                >
                    {blog.category}
                </span>

            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">

                <h3 className="text-xl font-extrabold leading-tight tracking-tight text-slate-950 group-hover:text-violet-700 sm:text-2xl">
                    {blog.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {blog.description}
                </p>

                <div className="mt-auto pt-6">

                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">

                        <HiOutlineBookOpen size={17} />

                        {blog.author}

                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">

                        <span className="text-sm font-bold text-violet-700">
                            <Link to={`/blog/${blog.slug}`}>
                                Read article
                            </Link>            </span>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white">

                            <HiOutlineArrowUpRight size={18} />

                        </div>

                    </div>

                </div>

            </div>

        </Link>
    )
}

export default BlogCard
