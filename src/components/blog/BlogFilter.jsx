
import {
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
} from 'react-icons/hi2'

import { blogCategories } from '../../data/blogs'

function BlogFilter({
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

      {/* Search */}
      <div className="relative">

        <HiOutlineMagnifyingGlass
          size={24}
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-violet-600"
        />

        <input
          id="blog-search" type="search"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search articles..."
          aria-label="Search blog articles"
          className="w-full rounded-2xl border border-slate-200 bg-[#f8f7fc] py-4 pl-14 pr-14 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-600 sm:text-base [&::-webkit-search-cancel-button]:hidden"
        />

        {search && (
          <button
            type="button"
            onClick={() => { document.getElementById('blog-search')?.focus(); setSearch('') }}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-violet-100 hover:text-violet-700"
          >
            <HiOutlineXMark aria-hidden="true" size={22} />
          </button>
        )}

      </div>

      {/* Categories */}
      <div className="mt-6">

        <h3 className="mb-4 text-sm font-bold text-slate-700">
          Browse by category
        </h3>

        <div
          role="group"
          aria-label="Blog categories"
          className="flex flex-wrap gap-2"
        >

          {blogCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-11 cursor-pointer rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 sm:text-sm ${
                category === item
                  ? 'border-violet-600 bg-violet-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700'
              }`}
            >
              {item === 'All' ? 'All stories' : item}
            </button>
          ))}

        </div>

      </div>

    </div>
  )
}

export default BlogFilter


