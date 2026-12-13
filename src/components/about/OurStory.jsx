
import { Link } from 'react-router-dom'
import {
  HiOutlineArrowUpRight,
  HiOutlineChatBubbleLeftRight,
  HiOutlineHeart,
} from 'react-icons/hi2'

function OurStory() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Story Content */}
        <div className="about-fade">

          <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
            Our story
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

            More than a website.

            <span className="block text-violet-700">
              A place to belong.
            </span>

          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Deaf Community is a space designed to
            bring people together through sign
            languages, shared experiences and
            meaningful conversations.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Our goal is to help people discover
            different sign languages, appreciate
            Deaf cultures and build friendships
            across countries.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Whether you are a fluent signer or
            beginning your learning journey,
            we believe connection starts with
            respect and understanding.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-700"
          >

            Discover sign languages

            <HiOutlineArrowUpRight
              size={18}
              aria-hidden="true"
            />

          </Link>

        </div>

        {/* Creative Story Card */}
        <div className="about-fade relative isolate overflow-hidden rounded-[32px] bg-[#11101e] p-8 text-white sm:p-12">

          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-600/30 blur-[80px]"
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-violet-300">

            <HiOutlineChatBubbleLeftRight
              size={34}
              aria-hidden="true"
            />

          </div>

          <p className="mt-10 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">

            Communication connects us.

            <span className="mt-3 block text-violet-300">
              Community strengthens us.
            </span>

          </p>

          <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">

            <HiOutlineHeart
              size={24}
              aria-hidden="true"
              className="text-violet-300"
            />

            <span className="text-sm font-medium text-slate-300">
              Different signs. Equal voices.
            </span>

          </div>

        </div>

      </div>

    </section>
  )
}

export default OurStory
