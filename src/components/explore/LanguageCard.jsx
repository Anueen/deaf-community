
import { Link } from 'react-router-dom'
import {
  HiOutlineMapPin,
  HiOutlineArrowUpRight,
  HiOutlineArrowRight,
} from 'react-icons/hi2'

function LanguageCard({ language }) {
  return (
    <Link
      to={`/explore/${language.slug}`}
      aria-label={`Explore ${language.name}`}
      className="group flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
    >

      {/* Language Visual */}
      <div
        className={`flex min-h-44 flex-col justify-between rounded-[20px] p-6 ${language.color}`}
      >

        <div className="flex items-center justify-between">

          <span
            aria-hidden="true"
            className={`fi fi-${language.flag} rounded-md text-4xl shadow-sm`}
          />

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70">

            <HiOutlineArrowUpRight
              size={20}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />

          </div>

        </div>

        <span className="mt-8 text-5xl font-extrabold tracking-tight">
          {language.code}
        </span>

      </div>

      {/* Language Information */}
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">

        <h2 className="text-xl font-extrabold leading-tight text-slate-950 group-hover:text-violet-700">
          {language.name}
        </h2>

        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">

          <HiOutlineMapPin
            size={18}
            aria-hidden="true"
            className="shrink-0"
          />

          {language.country}

        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {language.description}
        </p>

        <div className="mt-auto pt-6">

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {language.region}
            </span>

            <span className="inline-flex items-center gap-2 text-xs font-bold text-violet-700">

              Explore language

              <HiOutlineArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-1"
              />

            </span>

          </div>

        </div>

      </div>

    </Link>
  )
}

export default LanguageCard

