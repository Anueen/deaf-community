import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  FiX,
  FiCopy,
  FiCheck,
  FiImage,
  FiMaximize,
  FiMinimize,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiDownload,
} from 'react-icons/fi'

import {
  formatFileSize,
} from '../../config/mediaConfig'

export default function MediaPreview({
  image,
  images = [],
  onChange,
  onClose,
}) {

  const dialogRef = useRef(null)
  const viewerRef = useRef(null)

  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  const index = images.findIndex(
    item => item.id === image.id
  )

  const hasPrevious = index > 0

  const hasNext =
    index >= 0 && index < images.length - 1

  useEffect(() => {

    const dialog = dialogRef.current

    dialog.showModal()

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {

      dialog.close()

      document.body.style.overflow =
        previousOverflow

    }

  }, [])

  useEffect(() => {

    function handleFullscreenChange() {

      setFullscreen(
        document.fullscreenElement === viewerRef.current
      )

    }

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    )

    return () => {

      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      )

    }

  }, [])

  function navigate(direction) {

    const next = images[index + direction]

    if (!next) return

    setCopied(false)
    setError('')
    setImageError(false)

    onChange(next)

  }

  function handleKeyboard(event) {

    if (
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(
        event.target.tagName
      )
    ) return

    if (event.key === 'ArrowLeft') {

      event.preventDefault()
      navigate(-1)

    }

    if (event.key === 'ArrowRight') {

      event.preventDefault()
      navigate(1)

    }

  }

  async function copyPath() {

    try {

      await navigator.clipboard.writeText(image.url)

      setCopied(true)
      setError('')

    } catch {

      setError('Unable to copy image path.')

    }

  }

  async function toggleFullscreen() {

    try {

      if (document.fullscreenElement === viewerRef.current) {

        await document.exitFullscreen()

      } else {

        if (!viewerRef.current.requestFullscreen) {
          throw new Error('Fullscreen unavailable.')
        }

        await viewerRef.current.requestFullscreen()

      }

    } catch {

      setError('Fullscreen is unavailable in this browser.')

    }

  }

  async function closePreview() {

    if (document.fullscreenElement === viewerRef.current) {

      try {
        await document.exitFullscreen()
      } catch {
        // Continue closing the preview.
      }

    }

    onClose()

  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="media-preview-title"
      onKeyDown={handleKeyboard}
      onCancel={event => {
        event.preventDefault()
        closePreview()
      }}
      onClick={event => {
        if (event.target === dialogRef.current) {
          closePreview()
        }
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[95%] max-w-6xl overflow-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/75"
    >

      <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">

        <div className="min-w-0">

          <h2
            id="media-preview-title"
            className="truncate text-lg font-bold text-slate-900"
          >
            {image.name}
          </h2>

          <p className="mt-1 text-xs capitalize text-slate-500">
            {image.category} / {image.format.toUpperCase()}
          </p>

        </div>

        <button
          type="button"
          autoFocus
          aria-label="Close image preview"
          onClick={closePreview}
          className="rounded-xl p-3 text-slate-500 hover:bg-slate-100"
        >
          <FiX size={23} />
        </button>

      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">

        {/* Image Viewer */}

        <div
          ref={viewerRef}
          className="relative flex min-h-[320px] flex-col items-center justify-center bg-[#151421] p-5 sm:p-8"
        >

          <div className="absolute right-4 top-4 z-10">

            <button
              type="button"
              aria-label={
                fullscreen
                  ? 'Exit fullscreen'
                  : 'Enter fullscreen'
              }
              onClick={toggleFullscreen}
              className="rounded-xl bg-white/10 p-3 text-white hover:bg-white/20"
            >

              {fullscreen ? (
                <FiMinimize size={20} />
              ) : (
                <FiMaximize size={20} />
              )}

            </button>

          </div>

          <div className="flex w-full flex-1 items-center justify-center gap-2 sm:gap-4">

            <button
              type="button"
              aria-label="Previous image"
              disabled={!hasPrevious}
              onClick={() => navigate(-1)}
              className="shrink-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 disabled:opacity-20 sm:p-3"
            >
              <FiChevronLeft size={24} />
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-center">

              {imageError ? (

                <div className="py-20 text-center text-slate-400">

                  <FiImage
                    size={48}
                    className="mx-auto"
                  />

                  <p className="mt-4 text-sm">
                    Image unavailable
                  </p>

                </div>

              ) : (

                <img
                  key={image.url}
                  src={image.url}
                  alt={image.name}
                  onError={() => setImageError(true)}
                  className={`w-full object-contain ${
                    fullscreen
                      ? 'max-h-[80dvh]'
                      : 'max-h-[480px]'
                  }`}
                />

              )}

            </div>

            <button
              type="button"
              aria-label="Next image"
              disabled={!hasNext}
              onClick={() => navigate(1)}
              className="shrink-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 disabled:opacity-20 sm:p-3"
            >
              <FiChevronRight size={24} />
            </button>

          </div>

          <p
            aria-live="polite"
            className="mt-5 text-xs font-medium text-slate-300"
          >
            {index >= 0 ? index + 1 : 1} / {images.length || 1}
          </p>

        </div>

        {/* Image Details */}

        <aside className="space-y-5 border-t border-slate-200 p-5 lg:border-l lg:border-t-0">

          <h3 className="font-bold text-slate-900">
            Image Details
          </h3>

          <dl className="grid grid-cols-2 gap-4">

            {[
              ['Dimensions', `${image.width} x ${image.height} px`],
              ['File Size', formatFileSize(image.size)],
              ['Format', image.format.toUpperCase()],
              ['Category', image.category],
              ['Animation', image.animated ? 'Yes' : 'No'],
              ['Aspect Ratio', (image.width / image.height).toFixed(2) + ':1'],
            ].map(([label, value]) => (

              <div key={label}>

                <dt className="text-xs text-slate-500">
                  {label}
                </dt>

                <dd className="mt-1 text-sm font-semibold capitalize text-slate-900">
                  {value}
                </dd>

              </div>

            ))}

          </dl>

          <div className="border-t border-slate-100 pt-4">

            <p className="text-xs text-slate-500">
              Last Modified
            </p>

            <p className="mt-1 text-sm font-medium text-slate-800">

              {new Date(image.updatedAt).toLocaleString(
                'en-IN',
                {
                  timeZone: 'Asia/Kolkata',
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }
              )} IST

            </p>

          </div>

          <div className="border-t border-slate-100 pt-4">

            <label
              htmlFor="media-image-path"
              className="text-xs font-medium text-slate-500"
            >
              Image Path
            </label>

            <input
              id="media-image-path"
              readOnly
              value={image.url}
              onFocus={event => event.target.select()}
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-700"
            />

            <button
              type="button"
              onClick={copyPath}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700"
            >

              {copied ? <FiCheck /> : <FiCopy />}

              {copied ? 'Path Copied' : 'Copy Image Path'}

            </button>

          </div>

          <div className="grid grid-cols-2 gap-2">

            <a
              href={image.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FiExternalLink />
              Open
            </a>

            <a
              href={image.url}
              download={image.name}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FiDownload />
              Download
            </a>

          </div>

          {error && (

            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-xs text-red-700"
            >
              {error}
            </p>

          )}

          <p className="text-xs leading-5 text-slate-400">
            Use the left and right arrow keys to browse
            images. Press Escape to close the preview.
          </p>

        </aside>

      </div>

    </dialog>
  )
}
