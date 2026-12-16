import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  FiImage,
  FiSearch,
  FiX,
  FiCheck,
} from 'react-icons/fi'

import {
  filterMediaImages,
} from '../../services/mediaService'

import {
  formatFileSize,
  mediaCategories,
} from '../../config/mediaConfig'

export default function MediaPicker({
  value = '',
  onSelect,
  onClose,
  category = 'all',
  restrictCategory = false,
}) {

  const dialogRef = useRef(null)

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState(category)
  const [selected, setSelected] = useState(value)

  const images = filterMediaImages({
    search,
    category: restrictCategory
      ? category
      : activeCategory,
    sort: 'newest',
  }).filter(image => {

    if (restrictCategory && category === 'team') {

      return /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/.test(image.url)

    }

    return true

  })

  const selectedImage = images.find(
    image => image.url === selected
  )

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

  function confirmSelection() {

    if (!selectedImage) return

    onSelect(selectedImage.url)

    onClose()

  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="media-picker-title"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[95%] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-950/70"
    >

      <div className="flex max-h-[90dvh] flex-col">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-200 p-5">

          <div>

            <h2
              id="media-picker-title"
              className="text-xl font-bold text-slate-900"
            >
              Select Image
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Choose an image from your Media Library.
            </p>

          </div>

          <button
            type="button"
            aria-label="Close image picker"
            onClick={onClose}
            className="rounded-xl p-3 hover:bg-slate-100"
          >
            <FiX size={22} />
          </button>

        </div>

        {/* Search and Filters */}

        <div className="space-y-4 border-b border-slate-200 p-5">

          <div className="relative">

            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              autoFocus
              type="search"
              aria-label="Search library images"
              placeholder="Search images..."
              value={search}
              onChange={event => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500"
            />

          </div>

          {!restrictCategory && (

            <div className="flex flex-wrap gap-2">

              {mediaCategories.map(item => (

                <button
                  key={item.id}
                  type="button"
                  aria-pressed={activeCategory === item.id}
                  onClick={() => setActiveCategory(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    activeCategory === item.id
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.name}
                </button>

              ))}

            </div>

          )}

          <p className="text-xs text-slate-500">
            {images.length} images available
          </p>

        </div>

        {/* Gallery */}

        <div className="min-h-0 flex-1 overflow-y-auto p-5">

          {images.length ? (

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

              {images.map(image => (

                <button
                  key={image.id}
                  type="button"
                  aria-pressed={selected === image.url}
                  onClick={() => setSelected(image.url)}
                  className={`relative min-w-0 overflow-hidden rounded-xl border-2 text-left ${
                    selected === image.url
                      ? 'border-violet-600 bg-violet-50'
                      : 'border-slate-200 bg-white hover:border-violet-300'
                  }`}
                >

                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">

                    <img
                      src={image.url}
                      alt={image.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />

                  </div>

                  {selected === image.url && (

                    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-white">

                      <FiCheck size={17} />

                    </span>

                  )}

                  <div className="p-3">

                    <p
                      title={image.name}
                      className="truncate text-xs font-bold text-slate-900"
                    >
                      {image.name}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      {formatFileSize(image.size)}
                    </p>

                  </div>

                </button>

              ))}

            </div>

          ) : (

            <div className="py-16 text-center">

              <FiImage
                size={44}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-bold text-slate-900">
                No images found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Add images to your project and run the media scanner.
              </p>

            </div>

          )}

        </div>

        {/* Footer */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-5">

          <div className="min-w-0 flex-1">

            <p className="text-xs text-slate-500">
              Selected Image
            </p>

            <p className="mt-1 truncate text-sm font-semibold text-slate-900">
              {selectedImage?.name || 'No image selected'}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!selectedImage}
            onClick={confirmSelection}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Use Image
          </button>

        </div>

      </div>

    </dialog>
  )
}

