
import {
  HiOutlineHeart,
  HiOutlineHandRaised,
  HiOutlineGlobeAlt,
  HiOutlineBookOpen,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from 'react-icons/hi2'

const values = [
  {
    icon: HiOutlineHeart,
    title: 'Inclusion',
    description:
      'Everyone deserves to feel welcomed, respected and included, regardless of their background.',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    icon: HiOutlineHandRaised,
    title: 'Deaf Culture',
    description:
      'We celebrate Deaf identities, sign languages and the diversity of Deaf cultures.',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Global Connection',
    description:
      'We encourage meaningful friendships and cultural understanding across countries.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: HiOutlineBookOpen,
    title: 'Shared Learning',
    description:
      'We believe in sharing knowledge, learning from others and growing together.',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Respect & Safety',
    description:
      'We aim to create welcoming spaces built on kindness, respect and responsible communication.',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    icon: HiOutlineUserGroup,
    title: 'Community First',
    description:
      'We value collaboration, mutual support and meaningful community participation.',
    color: 'bg-indigo-100 text-indigo-700',
  },
]

function CommunityValues() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="about-fade mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
            What we believe in
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

            Different people.

            <span className="block text-violet-700">
              Shared values.
            </span>

          </h2>

          <p className="mt-5 leading-relaxed text-slate-600">
            The principles that guide our community
            and help us build meaningful connections.
          </p>

        </div>

        {/* Value Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {values.map((value) => {
            const Icon = value.icon

            return (
              <article
                key={value.title}
                className="about-fade group rounded-[28px] border border-slate-200 bg-white p-7 transition-[border-color,box-shadow] duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 sm:p-9"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${value.color}`}
                >
                  <Icon
                    size={32}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-7 text-2xl font-extrabold tracking-tight text-slate-950">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {value.description}
                </p>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default CommunityValues
