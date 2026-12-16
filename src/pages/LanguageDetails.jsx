
import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
    HiOutlineArrowLeft,
    HiOutlineArrowUpRight,
    HiOutlineGlobeAlt,
    HiOutlineMapPin,
    HiOutlineHandRaised,
    HiOutlineVideoCamera,
    HiOutlineUserGroup,
    HiOutlineBookOpen,
    HiOutlineHeart,
} from 'react-icons/hi2'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { languages } from '../data/languages'
import { languageDetails } from '../data/languageDetails'
import LearningResources from '../components/explore/LearningResources'
import NotFound from './NotFound'
import SEO from '../components/seo/SEO'
gsap.registerPlugin(ScrollTrigger)

const learningSteps = [
    {
        icon: HiOutlineHandRaised,
        title: 'Learn the basics',
        description:
            'Start with everyday signs, greetings and introductions.',
    },
    {
        icon: HiOutlineVideoCamera,
        title: 'Visual learning',
        description:
            'Learn through videos and demonstrations from fluent signers.',
    },
    {
        icon: HiOutlineUserGroup,
        title: 'Connect and practice',
        description:
            'Build confidence through respectful conversations and practice.',
    },
]

function LanguageDetails() {
    const { slug } = useParams()
    const pageRef = useRef(null)

    const language = languages.find(
        (item) => item.slug === slug
    )

    const details = languageDetails[slug]

    useEffect(() => {
        

        if (!language || !details) return

        const ctx = gsap.context(() => {
            if (
                window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches
            ) return

            gsap.utils.toArray('.detail-fade').forEach((element) => {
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
        }, pageRef)

        return () => ctx.revert()
    }, [slug, language, details])

    // Invalid language URL
    if (!language || !details) {
        return <NotFound />
    }

    return (
        <div
            ref={pageRef}
            className="bg-[#f8f7fc] px-5 py-10 sm:px-8 lg:py-16"
        >
            <SEO
                title={language.seoTitle || `${language.name} (${language.code})`}
                description={language.seoDescription || language.description}
                path={`/explore/${language.slug}`}
            />
            <div className="mx-auto max-w-7xl">

                {/* Back Button */}
                <Link
                    to="/explore"
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900"
                >
                    <HiOutlineArrowLeft
                        size={20}
                        aria-hidden="true"
                        className="transition-transform motion-safe:group-hover:-translate-x-1"
                    />

                    Back to Explore
                </Link>

                {/* Language Hero */}
                <section
                    className={`detail-fade relative isolate mt-8 overflow-hidden rounded-[32px] p-7 sm:p-12 lg:p-16 ${language.color}`}
                >

                    {/* Decorative Icon */}
                    <HiOutlineGlobeAlt
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-20 -right-20 -z-10 text-[300px] opacity-10 lg:text-[500px]"
                    />

                    {/* Country Flag */}
                    <span
                        aria-hidden="true"
                        className={`fi fi-${language.flag} rounded-lg text-5xl shadow-sm sm:text-6xl`}
                    />

                    {/* Language Code */}
                    <div className="mt-8 text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                        {language.code}
                    </div>

                    {/* Language Name */}
                    <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl">
                        {language.name}
                    </h1>

                    {/* Country and Region */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold">

                            <HiOutlineMapPin
                                size={18}
                                aria-hidden="true"
                            />

                            {language.country}

                        </span>

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold">

                            <HiOutlineGlobeAlt
                                size={18}
                                aria-hidden="true"
                            />

                            {language.region}

                        </span>

                    </div>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 md:text-lg">
                        {language.description}
                    </p>

                </section>

                {/* About and Culture */}
                <div className="mt-8 grid gap-6 lg:grid-cols-2">

                    {/* About Language */}
                    <section className="detail-fade rounded-[28px] border border-slate-200 bg-white p-7 sm:p-9">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">

                            <HiOutlineBookOpen
                                size={28}
                                aria-hidden="true"
                            />

                        </div>

                        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                            About the language
                        </h2>

                        <p className="mt-4 leading-relaxed text-slate-600">
                            {details.introduction}
                        </p>

                    </section>

                    {/* Deaf Culture */}
                    <section className="detail-fade rounded-[28px] border border-slate-200 bg-white p-7 sm:p-9">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-700">

                            <HiOutlineHeart
                                size={28}
                                aria-hidden="true"
                            />

                        </div>

                        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                            Language and Deaf culture
                        </h2>

                        <p className="mt-4 leading-relaxed text-slate-600">
                            {details.culture}
                        </p>

                    </section>

                </div>

                {/* Learning Journey */}
                <section className="py-16 lg:py-20">

                    <div className="detail-fade mx-auto max-w-3xl text-center">

                        <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
                            Start learning
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                            Your learning journey.

                            <span className="block text-violet-700">
                                One sign at a time.
                            </span>
                        </h2>

                        <p className="mt-5 leading-relaxed text-slate-600">
                            Discover ways to build your confidence
                            and develop visual communication skills.
                        </p>

                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {learningSteps.map((step) => {
                            const Icon = step.icon

                            return (
                                <article
                                    key={step.title}
                                    className="detail-fade rounded-[28px] border border-slate-200 bg-white p-7 transition-colors hover:border-violet-300"
                                >

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">

                                        <Icon
                                            size={28}
                                            aria-hidden="true"
                                        />

                                    </div>

                                    <h3 className="mt-6 text-xl font-extrabold text-slate-950">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                        {step.description}
                                    </p>

                                </article>
                            )
                        })}

                    </div>

                </section>
                {/* Learning Resources */}
                <LearningResources language={language} />

                {/* Community CTA */}
                <section className="detail-fade rounded-[32px] bg-[#11101e] p-8 text-white sm:p-12">

                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                        <div className="max-w-2xl">

                            <HiOutlineUserGroup
                                size={38}
                                aria-hidden="true"
                                className="text-violet-300"
                            />

                            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Learning is better together.
                            </h2>

                            <p className="mt-4 leading-relaxed text-slate-300">
                                Connect with people who share your
                                interest in sign languages and
                                celebrate Deaf culture together.
                            </p>

                        </div>

                        <Link
                            to="/about"
                            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-700"
                        >
                            Explore our community

                            <HiOutlineArrowUpRight
                                size={18}
                                aria-hidden="true"
                            />

                        </Link>

                    </div>

                </section>

            </div>
        </div>
    )
}

export default LanguageDetails


