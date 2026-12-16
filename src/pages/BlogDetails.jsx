import RichBlogContent from '../components/blog/RichBlogContent'

import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
    HiOutlineArrowLeft,
    HiOutlineArrowUpRight,
    HiOutlineBookOpen,
    HiOutlineClock,
    HiOutlineHeart,
} from 'react-icons/hi2'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { blogs } from '../data/blogs'
import { blogContent } from '../data/blogContent'
import SEO from '../components/seo/SEO'
import StructuredData from '../components/seo/StructuredData'
import BlogShare from '../components/blog/BlogShare'
import RelatedBlogs from '../components/blog/RelatedBlogs'
import NotFound from './NotFound'

gsap.registerPlugin(ScrollTrigger)

function BlogDetails() {
    const { slug } = useParams()

    const blog = blogs.find(
        (item) => item.slug === slug
    )

    const content = blog?.source === 'cms' ? blog.content : blogContent[slug]

    if (!blog || !content) {
        return <NotFound />
    }

    return (

        <BlogArticle
            key={slug}
            blog={blog}
            content={content}
        />
    )
}

function BlogArticle({ blog, content }) {
    const pageRef = useRef(null)

    const [imageError, setImageError] = useState(false)

    // Calculate estimated reading time
    const readableText = typeof content === 'string'
        ? content.replace(/<[^>]*>/g, ' ')
        : content.map(section =>
            [section.heading, ...section.paragraphs].join(' ')
          ).join(' ')

    const wordCount = readableText.trim().split(/\s+/).length

    const readTime = Math.max(
        1,
        Math.ceil(wordCount / 200)
    )

    // Page scroll and animation
    useEffect(() => {
        

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) return

        const ctx = gsap.context(() => {
            gsap.utils.toArray('.article-fade').forEach((element) => {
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

    return (
        <div ref={pageRef}>
            <SEO
                title={blog.seoTitle || blog.title}
                description={blog.seoDescription || blog.description}
                path={`/blog/${blog.slug}`}
                image={blog.image || undefined}
                imageAlt={blog.imageAlt || undefined}
                type="article"
            />
            <StructuredData blog={blog} />
            <article className="bg-[#f8f7fc] px-5 py-10 sm:px-8 lg:py-16">

                <div className="mx-auto max-w-7xl">

                    {/* Back Button */}
                    <Link
                        to="/blog"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
                    >
                        <HiOutlineArrowLeft aria-hidden="true" size={20} />

                        Back to Blog
                    </Link>

                    {/* Article Header */}
                    <header className="article-fade mx-auto max-w-4xl py-12 text-center lg:py-16">

                        <span className="inline-flex rounded-full border border-violet-200 bg-violet-100 px-5 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
                            {blog.category}
                        </span>

                        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
                            {blog.title}
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-xl">
                            {blog.description}
                        </p>

                        {/* Author and Reading Time */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-700">

                                    <HiOutlineBookOpen aria-hidden="true" size={22} />

                                </div>

                                <div className="text-left">

                                    <p className="text-sm font-bold text-slate-900">
                                        {blog.author}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        Community journal
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-500">

                                <HiOutlineClock aria-hidden="true" size={19} />

                                {readTime} min read

                            </div>

                        </div>

                    </header>

                    {/* Cover Image */}
                    <div className="article-fade aspect-[4/3] overflow-hidden rounded-[28px] bg-violet-100 sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[36px]">

                        {blog.image && !imageError ? (
                            <img
                                src={blog.image}
                                alt={blog.imageAlt}
                                onError={() => setImageError(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-violet-400">
                                <HiOutlineBookOpen aria-hidden="true" size={80} />
                            </div>
                        )}

                    </div>

                    {/* Article Body */}
                    <div className="mx-auto mt-10 max-w-3xl lg:mt-14">

                        <BlogShare blog={blog} />

                        <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 sm:p-10 lg:p-12">

                            {typeof content === 'string' ? (
                                <RichBlogContent content={content} />
                            ) : content.map((section, index) => (
                                <section
                                    key={section.heading}
                                    className={index === 0 ? '' : 'mt-12'}
                                >

                                    <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                                        {section.heading}
                                    </h2>

                                    {section.paragraphs.map((paragraph, i) => (
                                        <p
                                            key={i}
                                            className="mt-5 text-base leading-8 text-slate-600 md:text-lg md:leading-9"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}

                                </section>
                            ))}

                            {/* Article End */}
                            <div className="mt-12 flex items-center justify-center gap-2 border-t border-slate-100 pt-8 text-sm font-semibold text-violet-700">

                                <HiOutlineHeart aria-hidden="true" size={22} />

                                Every story matters.

                            </div>

                        </div>

                        {/* Explore CTA */}
                        <div className="article-fade mt-8 rounded-[28px] bg-[#11101e] p-7 text-white sm:p-10">

                            <h2 className="text-2xl font-extrabold sm:text-3xl">
                                Keep learning. Keep connecting.
                            </h2>

                            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                                Explore sign languages and discover
                                learning resources from around the world.
                            </p>

                            <Link
                                to="/explore"
                                className="mt-6 inline-flex items-center gap-3 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-violet-700"
                            >
                                Explore sign languages

                                <HiOutlineArrowUpRight aria-hidden="true" size={18} />
                            </Link>

                        </div>

                    </div>

                </div>

            </article>

            {/* Related Articles */}
            <RelatedBlogs currentBlog={blog} />

        </div>
    )
}

export default BlogDetails


