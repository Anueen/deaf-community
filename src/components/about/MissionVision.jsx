
import {
  HiOutlineFlag,
  HiOutlineEye,
  HiOutlineArrowUpRight,
} from 'react-icons/hi2'

const goals = [
  {
    icon: HiOutlineFlag,
    label: 'Our mission',
    title: 'Connect. Educate. Empower.',
    description:
      'To create an accessible space where people can discover sign languages, share knowledge, celebrate Deaf culture and build meaningful community connections.',
    color: 'bg-violet-100 text-violet-700',
    background: 'bg-violet-50',
  },
  {
    icon: HiOutlineEye,
    label: 'Our vision',
    title: 'A world without communication barriers.',
    description:
      'A future where Deaf communities are respected, sign languages are celebrated and everyone has opportunities to participate and connect.',
    color: 'bg-blue-100 text-blue-700',
    background: 'bg-blue-50',
  },
]

function MissionVision() {
  return (
    <section className="bg-[#f8f7fc] px-5 py-16 sm:px-8 lg:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="about-fade mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
            Our purpose
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">

            Building a better

            <span className="block text-violet-700">
              connected world.
            </span>

          </h2>

          <p className="mt-5 leading-relaxed text-slate-600">
            Guided by inclusion, respect and
            a shared passion for communication.
          </p>

        </div>

        {/* Mission and Vision Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {goals.map((goal) => {
            const Icon = goal.icon

            return (
              <article
                key={goal.label}
                className={`about-fade relative overflow-hidden rounded-[32px] border border-slate-200 p-8 sm:p-12 ${goal.background}`}
              >

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${goal.color}`}
                  >
                    <Icon
                      size={32}
                      aria-hidden="true"
                    />
                  </div>

                  <HiOutlineArrowUpRight
                    size={28}
                    aria-hidden="true"
                    className="text-slate-400"
                  />

                </div>

                <span className="mt-10 block text-xs font-bold uppercase tracking-widest text-slate-600">
                  {goal.label}
                </span>

                <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                  {goal.title}
                </h3>

                <p className="mt-6 leading-8 text-slate-600">
                  {goal.description}
                </p>

              </article>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default MissionVision
