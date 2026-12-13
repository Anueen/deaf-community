
import {
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
  HiOutlineGlobeAlt,
} from 'react-icons/hi2'

import { regions } from '../../data/languages'

function LanguageFilter({
  search,
  setSearch,
  region,
  setRegion,
}) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

      {/* Search Input */}
      <div className="relative">

        <HiOutlineMagnifyingGlass
          size={24}
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-violet-600"
        />

        <input
          id="language-search" type="search"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search language or country..."
          aria-label="Search sign languages"
          className="w-full rounded-2xl border border-slate-200 bg-[#f8f7fc] py-4 pl-14 pr-14 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-600 sm:text-base [&::-webkit-search-cancel-button]:hidden"
        />

        {search && (
          <button
            type="button"
            onClick={() => { document.getElementById('language-search')?.focus(); setSearch('') }}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-violet-100 hover:text-violet-700"
          >
            <HiOutlineXMark size={22} aria-hidden="true" />
          </button>
        )}

      </div>

      {/* Filter Heading */}
      <div className="mb-4 mt-6 flex items-center gap-2">

        <HiOutlineGlobeAlt
          size={20}
          aria-hidden="true"
          className="text-violet-600"
        />

        <h2 className="text-sm font-bold text-slate-700">
          Filter by region
        </h2>

      </div>

      {/* Region Filters */}
      <div
        role="group"
        aria-label="Filter by region"
        className="flex flex-wrap gap-2"
      >

        {regions.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={region === item}
            onClick={() => setRegion(item)}
            className={`min-h-11 cursor-pointer rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 sm:text-sm ${
              region === item
                ? 'border-violet-600 bg-violet-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700'
            }`}
          >
            {item === 'All' ? 'All regions' : item}
          </button>
        ))}

      </div>

    </div>
  )
}

export default LanguageFilter

