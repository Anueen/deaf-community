import { useState } from 'react'

import {
  FiImage,
  FiEye,
  FiCopy,
  FiCheck,
} from 'react-icons/fi'

import {
  formatFileSize,
} from '../../config/mediaConfig'

export default function MediaCard({
  image,
  onPreview,
}) {

  const [imageError, setImageError] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  async function copyPath() {

    setCopyError('')

    try {

      await navigator.clipboard.writeText(image.url)

      setCopied(true)

      setTimeout(() => setCopied(false), 1800)

    } catch {

      setCopyError('Unable to copy image path.')

    }
  }

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">

      <button
        type="button"
        onClick={() => onPreview(image)}
        aria-label={`Preview ${image.name}`}
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-slate-100"
      >

        {imageError ? (

          <FiImage
            size={44}
            className="text-slate-400"
          />

        ) : (

          <img
            src={image.url}
            alt={image.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />

        )}

        <span className="absolute right-3 top-3 rounded-lg bg-slate-950/75 px-2.5 py-1 text-xs font-bold uppercase text-white">

          {image.format}

        </span>

      </button>

      <div className="p-4">

        <h2
          title={image.name}
          className="truncate text-sm font-bold text-slate-900"
        >
          {image.name}
        </h2>

        <p className="mt-2 text-xs capitalize text-slate-500">
          {image.category}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">

          <span>
            {image.width} x {image.height}
          </span>

          <span>
            {formatFileSize(image.size)}
          </span>

        </div>

        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">

          <button
            type="button"
            onClick={() => onPreview(image)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet-50 px-3 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
          >
            <FiEye size={16} />
            Preview
          </button>

          <button
            type="button"
            onClick={copyPath}
            aria-label={`Copy path for ${image.name}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >

            {copied ? (
              <FiCheck className="text-green-600" />
            ) : (
              <FiCopy />
            )}

            {copied ? 'Copied' : 'Copy'}

          </button>

        </div>

        {copyError && (
          <p role="alert" className="mt-2 text-xs text-red-600">
            {copyError}
          </p>
        )}

      </div>

    </article>
  )
}
