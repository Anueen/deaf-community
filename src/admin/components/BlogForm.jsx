import { useState } from 'react'
import DOMPurify from 'dompurify'

import {
  FiEye,
  FiSave,
  FiSend,
  FiX,
} from 'react-icons/fi'

import RichTextEditor from './editor/RichTextEditor'
import FeaturedImage from './editor/FeaturedImage'
import ArticlePreview from './editor/ArticlePreview'
import SEOEditor from './editor/SEOEditor'
import ArticleSettings from './editor/ArticleSettings'

import { generateSlug } from '../services/blogService'

const initialForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'Deaf Culture',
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
}

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

function getInitialForm(blog) {
  return Object.fromEntries(
    Object.entries(initialForm).map(([key, value]) => [
      key,
      blog?.[key] ?? value,
    ])
  )
}

export default function BlogForm({ blog, onSave, onClose }) {
  const [form, setForm] = useState(() => getInitialForm(blog))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  function handleChange(name, value) {
    setForm((previous) => {
      const next = {
        ...previous,
        [name]: value,
      }

      if (name === 'title' && !blog) {
        next.slug = generateSlug(value)
      }

      return next
    })

    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (saving) return

    const status =
      event.nativeEvent.submitter?.value || form.status

    const data = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        typeof value === 'string' ? value.trim() : value,
      ])
    )

    data.status = status

    if (!data.title || !data.slug || !data.author) {
      setError('Title, slug and author are required.')
      return
    }

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.slug)) {
      setError('Please enter a valid article slug.')
      return
    }

    if (data.title.length > 150 || data.slug.length > 160) {
      setError('Article title or slug is too long.')
      return
    }

    if (data.content.length > 100000) {
      setError('Article content is too long.')
      return
    }

    if (data.image) {
      const localImage =
        /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(data.image)
        && !data.image.includes('..')

      let remoteImage = false

      try {
        const url = new URL(data.image)

        remoteImage =
          url.protocol === 'https:' &&
          !url.username &&
          !url.password
      } catch {
        remoteImage = false
      }

      if (!localImage && !remoteImage) {
        setError('Use a valid HTTPS image URL or project image.')
        return
      }
    }

    if (status === 'published') {
      const cleanText = DOMPurify.sanitize(data.content, {
        ALLOWED_TAGS: [],
        ALLOWED_ATTR: [],
      })

      const articleText = new DOMParser()
        .parseFromString(cleanText, 'text/html')
        .body.textContent.trim()

      if (!articleText || !data.excerpt) {
        setError('Article content and excerpt are required to publish.')
        return
      }

      if (data.showImage && data.image && !data.imageAlt) {
        setError('Please provide featured image alt text.')
        return
      }

      const confirmed = window.confirm(
        'Mark this article as published in the CMS?'
      )

      if (!confirmed) return
    }

    if (
      blog?.status === 'published' &&
      status === 'draft' &&
      !window.confirm('Move this article back to draft?')
    ) {
      return
    }

    setSaving(true)
    setError('')

    try {
      await onSave(data)
    } catch (err) {
      setError(err.message || 'Unable to save article.')
    } finally {
      setSaving(false)
    }
  }

  function renderInput(name, label, maxLength, required = false) {
    return (
      <div>
        <label
          htmlFor={`blog-${name}`}
          className="mb-2 block text-sm font-semibold"
        >
          {label}
        </label>

        <input
          id={`blog-${name}`}
          value={form[name]}
          maxLength={maxLength}
          required={required}
          readOnly={name === 'slug' && Boolean(blog)}
          onChange={(event) =>
            handleChange(name, event.target.value)
          }
          className={`${inputClass} ${
            name === 'slug' && blog ? 'bg-slate-100' : ''
          }`}
        />
      </div>
    )
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {blog ? 'Edit Article' : 'Create Article'}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Share knowledge with the global Deaf community.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            blog?.status === 'published'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
          }`}>
            {blog?.status === 'published' ? 'Published' : 'Draft'}
          </span>

          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Close article editor"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <FiX size={22} />
          </button>

        </div>

      </div>

      <button
        type="button"
        disabled={saving}
        onClick={() => setShowPreview(!showPreview)}
        className="flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-5 py-3 text-sm font-semibold text-violet-700"
      >
        <FiEye size={18} />
        {showPreview ? 'Back to Editor' : 'Preview Article'}
      </button>

      {showPreview && (
        <ArticlePreview
          form={form}
          onClose={() => setShowPreview(false)}
        />
      )}

      <form
        onSubmit={handleSubmit}
        className={showPreview ? 'hidden' : 'space-y-6'}
      >

        <fieldset disabled={saving} className="min-w-0 space-y-6">

          {renderInput('title', 'Article Title', 150, true)}

          <div className="grid gap-4 sm:grid-cols-2">
            {renderInput('slug', 'Article Slug', 160, true)}
            {renderInput('author', 'Author Name', 100, true)}
          </div>

          <FeaturedImage category="blog"
            form={form}
            onChange={handleChange}
          />

          <div>
            <label
              htmlFor="article-excerpt"
              className="mb-2 block text-sm font-semibold"
            >
              Article Excerpt
            </label>

            <textarea
              id="article-excerpt"
              rows={4}
              maxLength={500}
              value={form.excerpt}
              onChange={(event) =>
                handleChange('excerpt', event.target.value)
              }
              placeholder="Write a short introduction to your article."
              className={inputClass}
            />

            <p className="mt-1 text-right text-xs text-slate-500">
              {form.excerpt.length}/500 characters
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">
              Article Content
            </p>

            <RichTextEditor
              value={form.content}
              onChange={(value) =>
                handleChange('content', value)
              }
            />
          </div>

          <ArticleSettings
            form={form}
            onChange={handleChange}
          />

          <SEOEditor
            form={form}
            onChange={handleChange}
          />

        </fieldset>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">

          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
          >
            Cancel
          </button>

          <button
            type="submit"
            value="draft"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-5 py-3 text-sm font-semibold text-violet-700 disabled:opacity-50"
          >
            <FiSave />

            {saving
              ? 'Saving...'
              : blog?.status === 'published'
                ? 'Move to Draft'
                : 'Save Draft'}
          </button>

          <button
            type="submit"
            value="published"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            <FiSend />

            {saving
              ? 'Saving...'
              : blog?.status === 'published'
                ? 'Update Article'
                : 'Publish Article'}
          </button>

        </div>

        <p className="text-right text-xs text-slate-500">
          Published articles require website synchronization
          before becoming publicly visible.
        </p>

      </form>

    </section>
  )
}

