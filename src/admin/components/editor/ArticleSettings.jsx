import { useState } from 'react'
import { FiTag, FiGlobe, FiStar, FiX } from 'react-icons/fi'

import {
  blogCategories,
  blogCountries,
  blogSignLanguages,
} from '../../config/blogConfig'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

export default function ArticleSettings({ form, onChange }) {
  const [tag, setTag] = useState('')
  const [error, setError] = useState('')

  function addTag() {
    const value = tag.trim()

    if (!value) return

    if (value.length > 40) {
      setError('Each tag must be 40 characters or fewer.')
      return
    }

    if (form.tags.length >= 10) {
      setError('Maximum 10 tags allowed.')
      return
    }

    if (form.tags.some(
      (item) => item.toLowerCase() === value.toLowerCase()
    )) {
      setError('This tag already exists.')
      return
    }

    onChange('tags', [...form.tags, value])
    setTag('')
    setError('')
  }

  function removeTag(value) {
    onChange('tags', form.tags.filter((item) => item !== value))
    setError('')
  }

  function renderSelect(name, label, options) {
    const values = [...new Set([
      ...options,
      ...(form[name] ? [form[name]] : []),
    ])]

    return (
      <div>
        <label
          htmlFor={`article-${name}`}
          className="mb-2 block text-sm font-semibold"
        >
          {label}
        </label>

        <select
          id={`article-${name}`}
          value={form[name]}
          onChange={(event) =>
            onChange(name, event.target.value)
          }
          className={inputClass}
        >
          {values.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
    )
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">

      <div className="flex items-center gap-3">
        <FiGlobe size={23} className="text-violet-600" />

        <div>
          <h3 className="font-bold">Article Settings</h3>

          <p className="mt-1 text-xs text-slate-500">
            Help the global Deaf community discover your article.
          </p>
        </div>
      </div>

      {renderSelect('category', 'Category', blogCategories)}

      <div className="grid gap-4 sm:grid-cols-2">
        {renderSelect('country', 'Country / Region', blogCountries)}

        {renderSelect(
          'signLanguage',
          'Sign Language',
          blogSignLanguages
        )}
      </div>

      <div className="space-y-3">

        <label
          htmlFor="article-tag"
          className="flex items-center gap-2 text-sm font-semibold"
        >
          <FiTag />
          Article Tags
        </label>

        <div className="flex flex-wrap gap-2">

          {form.tags.map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 rounded-lg bg-violet-100 px-3 py-2 text-xs font-medium text-violet-700"
            >
              {item}

              <button
                type="button"
                aria-label={`Remove tag ${item}`}
                onClick={() => removeTag(item)}
              >
                <FiX size={15} />
              </button>
            </span>
          ))}

        </div>

        <div className="flex gap-2">

          <input
            id="article-tag"
            value={tag}
            maxLength={40}
            placeholder="Example: Deaf Awareness"
            onChange={(event) => setTag(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                addTag()
              }
            }}
            className={inputClass}
          />

          <button
            type="button"
            onClick={addTag}
            className="rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white"
          >
            Add
          </button>

        </div>

        <p className="text-xs text-slate-500">
          {form.tags.length}/10 tags
        </p>

        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-5">

        <div className="flex items-center gap-3">

          <FiStar size={23} className="text-violet-600" />

          <div>
            <h4 className="text-sm font-bold">Featured Article</h4>

            <p className="mt-1 text-xs text-slate-500">
              Highlight this article when published.
            </p>
          </div>

        </div>

        <button
          type="button"
          role="switch"
          aria-label="Featured article"
          aria-checked={form.featured}
          onClick={() => onChange('featured', !form.featured)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition ${
            form.featured ? 'bg-violet-600' : 'bg-slate-400'
          }`}
        >
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
            form.featured ? 'left-6' : 'left-1'
          }`} />
        </button>

      </div>

    </section>
  )
}
