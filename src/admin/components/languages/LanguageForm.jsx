import { useState } from 'react'

import {
  FiX,
  FiSave,
  FiSend,
  FiEye,
  FiStar,
  FiGlobe,
} from 'react-icons/fi'

import {
  languageCountries,
  languageRegions,
  languageColors,
} from '../../config/languageConfig'

import {
  generateLanguageSlug,
} from '../../services/languageService'

import SEOEditor from '../editor/SEOEditor'
import LanguagePreview from './LanguagePreview'

const initialForm = {
  name: '',
  code: '',
  slug: '',
  country: 'India',
  region: 'Asia',
  flag: 'in',
  color: 'bg-violet-100 text-violet-700',
  description: '',
  introduction: '',
  culture: '',
  sourceUrl: '',
  seoTitle: '',
  seoDescription: '',
  featured: false,
  status: 'draft',
}

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

function getInitialForm(language) {
  if (!language) return { ...initialForm }

  return Object.fromEntries(
    Object.entries(initialForm).map(
      ([key, value]) => [
        key,
        language[key] ?? value,
      ]
    )
  )
}

function Field({
  label,
  value,
  onChange,
  maxLength,
  required = false,
  readOnly = false,
  type = 'text',
  placeholder = '',
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700">

      {label}

      {required && (
        <span className="ml-1 text-red-500">*</span>
      )}

      <input
        type={type}
        value={value}
        onChange={event => onChange(event.target.value)}
        maxLength={maxLength}
        required={required}
        readOnly={readOnly}
        placeholder={placeholder}
        className={`${inputClass} ${readOnly ? 'bg-slate-50' : ''}`}
      />

    </label>
  )
}

function TextArea({
  label,
  value,
  onChange,
  maxLength,
  rows = 5,
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700">

      {label}

      <textarea
        value={value}
        onChange={event => onChange(event.target.value)}
        maxLength={maxLength}
        rows={rows}
        className={`${inputClass} resize-y`}
      />

      <span className="mt-1 block text-right text-xs font-normal text-slate-400">
        {value.length}/{maxLength}
      </span>

    </label>
  )
}

export default function LanguageForm({
  language,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState(
    () => getInitialForm(language)
  )

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(false)

  function handleChange(name, value) {
    setForm(previous => {

      const next = {
        ...previous,
        [name]: value,
      }

      if (name === 'name' && !language) {
        next.slug = generateLanguageSlug(value)
      }

      return next
    })
  }

  function handleCountry(code) {
    const country = languageCountries.find(
      item => item.code === code
    )

    if (!country) return

    setForm(previous => ({
      ...previous,
      country: country.name,
      flag: country.code,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (saving) return

    setError('')

    const status =
      event.nativeEvent.submitter?.value || 'draft'

    const data = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        typeof value === 'string'
          ? value.trim()
          : value,
      ])
    )

    data.status = status

    if (!data.name || !data.code) {
      setError('Language name and code are required.')
      return
    }

    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)
    ) {
      setError('Please enter a valid URL slug.')
      return
    }

    if (data.sourceUrl) {
      try {
        const url = new URL(data.sourceUrl)

        if (
          url.protocol !== 'https:' ||
          url.username ||
          url.password
        ) {
          throw new Error('Invalid URL')
        }
      } catch {
        setError('Enter a valid HTTPS source URL.')
        return
      }
    }

    if (status === 'published') {

      if (
        !data.country ||
        !data.description ||
        !data.introduction ||
        !data.culture ||
        !data.sourceUrl
      ) {
        setError(
          'Complete all language content and reference information before publishing.'
        )
        return
      }

      if (!window.confirm(
        'Have you checked the language information and reference source? Publish to CMS?'
      )) {
        return
      }

    }

    if (
      language?.status === 'published' &&
      status === 'draft' &&
      !window.confirm(
        'Move this published language back to draft?'
      )
    ) {
      return
    }

    setSaving(true)

    try {
      await onSave(data)
    } catch (error) {
      setError(
        error.message || 'Unable to save language.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (preview) {
    return (
      <LanguagePreview
        form={form}
        onClose={() => setPreview(false)}
      />
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {language ? 'Edit Sign Language' : 'Add Sign Language'}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage language information and public content.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold"
        >
          <FiX />
          Close
        </button>

      </div>

      {/* Basic Information */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

        <h2 className="text-lg font-bold">
          Basic Information
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">

          <Field
            label="Language name"
            value={form.name}
            onChange={value => handleChange('name', value)}
            maxLength={150}
            required
            placeholder="Indian Sign Language"
          />

          <Field
            label="Language code"
            value={form.code}
            onChange={value => handleChange('code', value)}
            maxLength={20}
            required
            placeholder="ISL"
          />

          <label className="block text-sm font-semibold text-slate-700">

            Primary Country

            <div className="mt-2 flex items-center gap-3">

              <span
                className={`fi fi-${form.flag} shrink-0 text-2xl`}
                aria-hidden="true"
              />

              <select
                value={form.flag}
                onChange={event => handleCountry(event.target.value)}
                className={`${inputClass} mt-0`}
                required
              >
                {languageCountries.map(country => (
                  <option
                    key={country.code}
                    value={country.code}
                  >
                    {country.name}
                  </option>
                ))}
              </select>

            </div>

          </label>

          <label className="block text-sm font-semibold text-slate-700">

            Region

            <select
              value={form.region}
              onChange={event => handleChange('region', event.target.value)}
              className={inputClass}
              required
            >
              {languageRegions.map(region => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

          </label>

          <div className="sm:col-span-2">

            <Field
              label="URL slug"
              value={form.slug}
              onChange={value => handleChange('slug', value)}
              maxLength={160}
              readOnly={Boolean(language)}
              required
            />

            <p className="mt-2 break-all text-xs text-slate-500">
              /explore/{form.slug || 'language-name'}
            </p>

          </div>

        </div>

        <fieldset className="mt-6">

          <legend className="text-sm font-semibold">
            Language Card Color
          </legend>

          <div className="mt-3 flex flex-wrap gap-3">

            {languageColors.map(color => (
              <button
                key={color.value}
                type="button"
                aria-pressed={form.color === color.value}
                onClick={() => handleChange('color', color.value)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${color.value} ${
                  form.color === color.value
                    ? 'ring-2 ring-violet-600 ring-offset-2'
                    : ''
                }`}
              >
                {color.name}
              </button>
            ))}

          </div>

        </fieldset>

      </section>

      {/* Language Content */}

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

        <h2 className="text-lg font-bold">
          Language Content
        </h2>

        <TextArea
          label="Short description"
          value={form.description}
          onChange={value => handleChange('description', value)}
          maxLength={500}
          rows={3}
        />

        <TextArea
          label="Introduction"
          value={form.introduction}
          onChange={value => handleChange('introduction', value)}
          maxLength={10000}
          rows={7}
        />

        <TextArea
          label="Deaf Culture & Community"
          value={form.culture}
          onChange={value => handleChange('culture', value)}
          maxLength={10000}
          rows={7}
        />

        <Field
          label="Official or reliable reference URL"
          value={form.sourceUrl}
          onChange={value => handleChange('sourceUrl', value)}
          maxLength={2048}
          type="url"
          placeholder="https://..."
        />

        <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-4 text-sm text-violet-700">

          <FiGlobe className="mt-1 shrink-0" />

          <p>
            Use reliable Deaf-led organizations,
            educational institutions or official
            sign language references.
          </p>

        </div>

      </section>

      {/* Featured Language */}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">

        <label className="flex cursor-pointer items-center gap-4">

          <FiStar className="text-2xl text-amber-500" />

          <div className="flex-1">
            <p className="font-bold text-slate-900">
              Featured Language
            </p>

            <p className="text-sm text-slate-500">
              Highlight this language after public synchronization.
            </p>
          </div>

          <input
            type="checkbox"
            checked={form.featured}
            onChange={event => handleChange('featured', event.target.checked)}
            className="h-5 w-5 accent-violet-600"
          />

        </label>

      </section>

      {/* SEO */}

      <SEOEditor
        form={{
          ...form,
          title: form.name,
          excerpt: form.description,
        }}
        onChange={handleChange}
        basePath="/explore"
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5">

        <p className="mb-4 text-xs text-slate-500">
          Publishing saves this language to the CMS.
          Public website synchronization is a separate step.
        </p>

        <div className="flex flex-wrap justify-end gap-3">

          <button
            type="button"
            disabled={saving}
            onClick={() => setPreview(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold"
          >
            <FiEye />
            Preview
          </button>

          <button
            type="submit"
            value="draft"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold disabled:opacity-50"
          >
            <FiSave />
            {saving ? 'Saving...' : 'Save Draft'}
          </button>

          <button
            type="submit"
            value="published"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            <FiSend />
            {saving ? 'Saving...' : 'Publish Language'}
          </button>

        </div>

      </div>

    </form>
  )
}
