import BlogExport from '../components/blog/BlogExport'
import { useEffect, useMemo, useState } from 'react'

import {
  FiPlus,
  FiSearch,
  FiFileText,
  FiCheckCircle,
  FiEdit3,
  FiStar,
  FiEye,
  FiTrash2,
  FiImage,
  FiRefreshCw,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from 'react-icons/fi'

import BlogForm from '../components/BlogForm'
import ArticlePreview from '../components/editor/ArticlePreview'

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../services/blogService'

const PAGE_SIZE = 10

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

function normalizeBlog(blog) {
  return {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    author: '',
    image: '',
    imageAlt: '',
    showImage: true,
    country: 'Global',
    signLanguage: 'All Sign Languages',
    tags: [],
    featured: false,
    seoTitle: '',
    seoDescription: '',
    status: 'draft',
    ...blog,
  }
}

function getTime(value) {
  if (!value) return 0

  if (typeof value.toMillis === 'function') {
    return value.toMillis()
  }

  return new Date(value).getTime() || 0
}

function formatDate(value) {
  const time = getTime(value)

  if (!time) return '-'

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(time))
}

function BlogThumbnail({ blog }) {
  const [failed, setFailed] = useState(false)



  const validImage =
    /^https:\/\/[^\s]+$/.test(blog.image) ||
    (
      /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(blog.image) &&
      !blog.image.includes('..')
    )

  return (
    <div className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">

      {blog.showImage && validImage && !failed ? (
        <img
          src={blog.image}
          alt={blog.imageAlt || ''}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <FiImage size={25} className="text-slate-400" />
      )}

    </div>
  )
}

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between gap-3">

        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={20} />
        </div>

      </div>

      <p className="mt-3 text-3xl font-extrabold text-slate-900">
        {value}
      </p>

    </div>
  )
}

function ActionButton({ icon: Icon, label, onClick, danger, disabled }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg p-2.5 transition disabled:opacity-40 ${
        danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
      }`}
    >
      <Icon size={18} />
    </button>
  )
}

export default function Blogs() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [country, setCountry] = useState('all')
  const [featured, setFeatured] = useState('all')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [preview, setPreview] = useState(null)
  const [deleting, setDeleting] = useState(null)

  async function loadBlogs() {
    setLoading(true)
    setError('')

    try {
      const data = await getBlogs()
      setBlogs(data.map(normalizeBlog))
    } catch {
      setError('Unable to load articles. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    getBlogs()
      .then((data) => {
        if (active) setBlogs(data.map(normalizeBlog))
      })
      .catch(() => {
        if (active) setError('Unable to load articles.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const stats = {
    total: blogs.length,
    published: blogs.filter(
      (blog) => blog.status === 'published'
    ).length,
    drafts: blogs.filter(
      (blog) => blog.status === 'draft'
    ).length,
    featured: blogs.filter(
      (blog) => blog.featured && blog.status === 'published'
    ).length,
  }

  const categories = [...new Set(
    blogs.map((blog) => blog.category).filter(Boolean)
  )].sort()

  const countries = [...new Set(
    blogs.map((blog) => blog.country).filter(Boolean)
  )].sort()

  const filteredBlogs = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return blogs.filter((blog) => {
      const searchable = [
        blog.title,
        blog.author,
        blog.category,
        blog.country,
        blog.signLanguage,
        ...(blog.tags || []),
      ].join(' ').toLowerCase()

      return (
        searchable.includes(keyword) &&
        (status === 'all' || blog.status === status) &&
        (category === 'all' || blog.category === category) &&
        (country === 'all' || blog.country === country) &&
        (
          featured === 'all' ||
          (featured === 'yes' && blog.featured) ||
          (featured === 'no' && !blog.featured)
        )
      )
    }).sort((a, b) => {
      if (sort === 'oldest') {
        return getTime(a.createdAt) - getTime(b.createdAt)
      }

      if (sort === 'title') {
        return a.title.localeCompare(b.title)
      }

      if (sort === 'updated') {
        return getTime(b.updatedAt) - getTime(a.updatedAt)
      }

      return getTime(b.createdAt) - getTime(a.createdAt)
    })
  }, [blogs, search, status, category, country, featured, sort])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBlogs.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleBlogs = filteredBlogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function changeFilter(setter, value) {
    setter(value)
    setPage(1)
  }

  function clearFilters() {
    setSearch('')
    setStatus('all')
    setCategory('all')
    setCountry('all')
    setFeatured('all')
    setSort('newest')
    setPage(1)
  }

  function openCreate() {
    setEditing(null)
    setMessage('')
    setShowForm(true)
  }

  function openEdit(blog) {
    setEditing(blog)
    setMessage('')
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
  }

  async function handleSave(data) {
    if (editing) {
      await updateBlog(editing.id, data)
    } else {
      await createBlog(data)
    }

    closeForm()

    setMessage(
      data.status === 'published'
        ? 'Article marked as published in the CMS.'
        : 'Draft saved successfully.'
    )

    await loadBlogs()
  }

  async function handleDelete(blog) {
    if (!window.confirm(
      `Permanently delete "${blog.title}"?`
    )) return

    setDeleting(blog.id)
    setError('')
    setMessage('')

    try {
      await deleteBlog(blog.id)
      setMessage('Article deleted from the CMS.')
      await loadBlogs()
    } catch {
      setError('Unable to delete article.')
    } finally {
      setDeleting(null)
    }
  }

  if (showForm) {
    return (
      <BlogForm
        key={editing?.id || 'new-article'}
        blog={editing}
        onSave={handleSave}
        onClose={closeForm}
      />
    )
  }

  if (preview) {
    return (
      <ArticlePreview
        form={preview}
        onClose={() => setPreview(null)}
      />
    )
  }

  return (
    <section className="space-y-6">

      <title>Blog Management | Deaf Community Admin</title>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Blog Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage stories, news and knowledge for the global Deaf community.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={loadBlogs}
            disabled={loading}
            aria-label="Refresh articles"
            className="rounded-xl border border-slate-300 bg-white p-3 text-slate-600"
          >
            <FiRefreshCw
              size={20}
              className={loading ? 'animate-spin' : ''}
            />
          </button>

          <button
            type="button"
            onClick={openCreate}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <FiPlus size={20} />
            New Article
          </button>

        </div>

      </div>

      <BlogExport />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        <StatCard
          label="Total Articles"
          value={loading ? '-' : stats.total}
          icon={FiFileText}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          label="Published"
          value={loading ? '-' : stats.published}
          icon={FiCheckCircle}
          color="bg-emerald-100 text-emerald-700"
        />

        <StatCard
          label="Drafts"
          value={loading ? '-' : stats.drafts}
          icon={FiEdit3}
          color="bg-amber-100 text-amber-700"
        />

        <StatCard
          label="Featured Published"
          value={loading ? '-' : stats.featured}
          icon={FiStar}
          color="bg-violet-100 text-violet-700"
        />

      </div>

      {message && (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {message}

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setMessage('')}
          >
            <FiX size={18} />
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">

        <div className="relative">

          <FiSearch
            size={20}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            value={search}
            aria-label="Search articles"
            placeholder="Search title, author, country, tags..."
            onChange={(event) =>
              changeFilter(setSearch, event.target.value)
            }
            className={`${inputClass} pl-12`}
          />

        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">

          <select
            aria-label="Filter by status"
            value={status}
            onChange={(event) =>
              changeFilter(setStatus, event.target.value)
            }
            className={inputClass}
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) =>
              changeFilter(setCategory, event.target.value)
            }
            className={inputClass}
          >
            <option value="all">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            aria-label="Filter by country"
            value={country}
            onChange={(event) =>
              changeFilter(setCountry, event.target.value)
            }
            className={inputClass}
          >
            <option value="all">All Countries</option>

            {countries.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            aria-label="Filter featured articles"
            value={featured}
            onChange={(event) =>
              changeFilter(setFeatured, event.target.value)
            }
            className={inputClass}
          >
            <option value="all">All Articles</option>
            <option value="yes">Featured</option>
            <option value="no">Not Featured</option>
          </select>

          <select
            aria-label="Sort articles"
            value={sort}
            onChange={(event) =>
              changeFilter(setSort, event.target.value)
            }
            className={inputClass}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="updated">Recently Updated</option>
            <option value="title">Title A-Z</option>
          </select>

        </div>

        <div className="flex items-center justify-between gap-3">

          <p className="text-xs text-slate-500">
            {filteredBlogs.length} matching articles
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-violet-700 hover:underline"
          >
            Clear Filters
          </button>

        </div>

      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        {loading ? (
          <div role="status" className="p-12 text-center text-sm text-slate-500">
            Loading articles...
          </div>
        ) : visibleBlogs.length === 0 ? (
          <div className="p-12 text-center">

            <FiFileText size={42} className="mx-auto mb-4 text-slate-300" />

            <h3 className="font-bold text-slate-800">
              No articles found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {blogs.length
                ? 'Try changing your search or filters.'
                : 'Create your first article for the Deaf community.'}
            </p>

          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">

                <tr>
                  <th scope="col" className="p-4">Article</th>
                  <th scope="col" className="p-4">Country</th>
                  <th scope="col" className="p-4">Status</th>
                  <th scope="col" className="p-4">Updated</th>
                  <th scope="col" className="p-4 text-right">Actions</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {visibleBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-slate-50">

                    <td className="p-4">

                      <div className="flex items-center gap-4">

                        <BlogThumbnail key={blog.image} blog={blog} />

                        <div className="max-w-xs">

                          <div className="flex items-center gap-2">

                            <p className="line-clamp-2 text-sm font-bold text-slate-900">
                              {blog.title}
                            </p>

                            {blog.featured && (
                              <FiStar
                                title="Featured article"
                                className="shrink-0 fill-amber-400 text-amber-500"
                              />
                            )}

                          </div>

                          <p className="mt-1 text-xs text-violet-600">
                            {blog.category}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            By {blog.author}
                          </p>

                        </div>

                      </div>

                    </td>

                    <td className="p-4">

                      <p className="text-sm font-medium">
                        {blog.country}
                      </p>

                      <p className="mt-1 max-w-40 text-xs text-slate-500">
                        {blog.signLanguage}
                      </p>

                    </td>

                    <td className="p-4">

                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        blog.status === 'published'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {blog.status === 'published'
                          ? 'Published'
                          : 'Draft'}
                      </span>

                    </td>

                    <td className="whitespace-nowrap p-4 text-xs text-slate-500">
                      {formatDate(blog.updatedAt)}
                    </td>

                    <td className="p-4">

                      <div className="flex justify-end gap-1">

                        <ActionButton
                          icon={FiEye}
                          label={`Preview ${blog.title}`}
                          onClick={() => setPreview(blog)}
                        />

                        <ActionButton
                          icon={FiEdit3}
                          label={`Edit ${blog.title}`}
                          onClick={() => openEdit(blog)}
                        />

                        <ActionButton
                          icon={FiTrash2}
                          label={`Delete ${blog.title}`}
                          danger
                          disabled={deleting !== null}
                          onClick={() => handleDelete(blog)}
                        />

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4">

          <p className="text-xs text-slate-500">
            Showing {filteredBlogs.length
              ? (currentPage - 1) * PAGE_SIZE + 1
              : 0} to {Math.min(
                currentPage * PAGE_SIZE,
                filteredBlogs.length
              )} of {filteredBlogs.length} articles
          </p>

          <div className="flex items-center gap-3">

            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => setPage(currentPage - 1)}
              className="rounded-lg border border-slate-200 p-2 disabled:opacity-30"
            >
              <FiChevronLeft size={18} />
            </button>

            <span className="text-xs font-medium">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="rounded-lg border border-slate-200 p-2 disabled:opacity-30"
            >
              <FiChevronRight size={18} />
            </button>

          </div>

        </div>

      </div>

      <p className="text-xs text-slate-500">
        Published status reflects CMS data. Public website updates require synchronization.
      </p>

    </section>
  )
}
