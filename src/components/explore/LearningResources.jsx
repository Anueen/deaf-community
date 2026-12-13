
import {
  HiOutlineBookOpen,
  HiOutlineVideoCamera,
  HiOutlineGlobeAlt,
  HiOutlineArrowUpRight,
  HiOutlineInformationCircle,
} from 'react-icons/hi2'

import { learningResources } from '../../data/learningResources'

const icons = {
  book: HiOutlineBookOpen,
  video: HiOutlineVideoCamera,
  globe: HiOutlineGlobeAlt,
}

const iconColors = {
  book: 'bg-violet-100 text-violet-700',
  video: 'bg-blue-100 text-blue-700',
  globe: 'bg-emerald-100 text-emerald-700',
}

function LearningResources({ language }) {
  const resources =
    learningResources[language.slug] || []

  return (
    <section
      aria-labelledby="learning-resources-heading"
      className="pb-16 lg:pb-20"
    >

      {/* Section Heading */}
      <div className="detail-fade mx-auto max-w-3xl text-center">

        <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
          Learning resources
        </span>

        <h2
          id="learning-resources-heading"
          className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
        >
          Learn from the community.

          <span className="block text-violet-700">
            Grow with every sign.
          </span>
        </h2>

        <p className="mt-5 leading-relaxed text-slate-600">
          Discover educational websites, dictionaries
          and learning resources for {language.name}.
        </p>

      </div>

      {/* Resource Cards */}
      {resources.length > 0 ? (

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {resources.map((resource) => {
            const Icon =
              icons[resource.icon] || HiOutlineGlobeAlt

            return (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${resource.name} (opens in a new tab)`}
                className="detail-fade group flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 sm:p-9"
              >

                {/* Resource Icon */}
                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconColors[resource.icon] || iconColors.globe}`}
                  >
                    <Icon
                      size={28}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors group-hover:bg-violet-100 group-hover:text-violet-700">

                    <HiOutlineArrowUpRight
                      size={20}
                      aria-hidden="true"
                    />

                  </div>

                </div>

                {/* Resource Type */}
                <span className="mt-6 text-xs font-bold uppercase tracking-wider text-violet-700">
                  {resource.type}
                </span>

                {/* Resource Name */}
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 group-hover:text-violet-700">
                  {resource.name}
                </h3>

                {/* Provider */}
                <p className="mt-2 text-xs font-medium text-slate-500">
                  By {resource.provider}
                </p>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {resource.description}
                </p>

                {/* External Link */}
                <div className="mt-auto pt-6">

                  <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5">

                    <span className="text-sm font-bold text-violet-700">
                      Visit resource
                    </span>

                    <span className="text-xs text-slate-500">
                      Opens in new tab
                    </span>

                  </div>

                </div>

              </a>
            )
          })}

        </div>

      ) : (

        /* Empty State */
        <div className="detail-fade mt-10 rounded-[28px] border border-dashed border-violet-200 bg-white p-10 text-center">

          <HiOutlineBookOpen
            size={40}
            aria-hidden="true"
            className="mx-auto text-violet-500"
          />

          <h3 className="mt-4 text-xl font-bold text-slate-950">
            Resources coming soon
          </h3>

          <p className="mt-3 text-sm text-slate-600">
            We are working to discover more useful
            learning resources for this language.
          </p>

        </div>

      )}

      {/* Learning Information */}
      <div className="detail-fade mt-8 flex items-start gap-4 rounded-2xl border border-violet-100 bg-violet-50 p-5 sm:p-6">

        <HiOutlineInformationCircle
          size={25}
          aria-hidden="true"
          className="shrink-0 text-violet-700"
        />

        <div>

          <h3 className="text-sm font-bold text-violet-900">
            Learn respectfully
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-violet-800">
            Support Deaf educators and learn from
            fluent signers whenever possible.
            Dictionaries are useful for vocabulary,
            but real conversations and language
            instruction are important too.
          </p>

          <p className="mt-2 text-xs leading-relaxed text-violet-700">
            These are independent external resources.
            Some platforms may require registration
            or payment for certain features.
          </p>

        </div>

      </div>

    </section>
  )
}

export default LearningResources
