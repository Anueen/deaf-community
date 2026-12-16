import { useState } from 'react'

import {
  FiImage,
  FiHardDrive,
  FiZap,
  FiFolder,
  FiRefreshCw,
  FiInfo,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'

import {
  getMediaStats,
  filterMediaImages,
} from '../services/mediaService'

import {
  formatFileSize,
} from '../config/mediaConfig'

import MediaCard from '../components/media/MediaCard'
import MediaFilters from '../components/media/MediaFilters'

const initialFilters = {
  search: '',
  category: 'all',
  format: 'all',
  sort: 'newest',
}

const pageSize = 12

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}) {

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>

        <Icon size={23} />

      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  )
}

export default function Media() {

  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(null)

  const stats = getMediaStats()

  const images = filterMediaImages(filters)

  const totalPages = Math.max(
    1,
    Math.ceil(images.length / pageSize)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleImages = images.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const counts = {
    all: stats.total,
    blog: stats.blog,
    events: stats.events,
    team: stats.team,
    general: stats.general,
  }

  function handleFilters(nextFilters) {

    setFilters(nextFilters)
    setPage(1)

  }

  return (
    <div className="space-y-6">

      {/* Heading */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Media Library
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Browse and manage your website image assets.
          </p>

        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <FiRefreshCw />
          Reload Library
        </button>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

        <StatCard
          label="Total Images"
          value={stats.total}
          icon={FiImage}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          label="Total Storage"
          value={formatFileSize(stats.totalSize)}
          icon={FiHardDrive}
          color="bg-blue-100 text-blue-700"
        />

        <StatCard
          label="WebP Images"
          value={stats.webp}
          icon={FiZap}
          color="bg-green-100 text-green-700"
        />

        <StatCard
          label="Categories"
          value={4}
          icon={FiFolder}
          color="bg-amber-100 text-amber-700"
        />

      </div>

      {/* Local Storage Information */}

      <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-5">

        <FiInfo
          size={22}
          className="shrink-0 text-violet-600"
        />

        <div>

          <h2 className="font-bold text-violet-900">
            Local Media Storage
          </h2>

          <p className="mt-2 text-sm leading-6 text-violet-700">

            Add new images to your public/images folder
            and run the media scanner to update this library.

          </p>

          <code className="mt-3 inline-block rounded-lg bg-violet-100 px-3 py-2 text-xs font-semibold text-violet-800">

            npm run media:scan

          </code>

        </div>

      </div>

      {/* Filters */}

      <MediaFilters
        filters={filters}
        onChange={handleFilters}
        counts={counts}
      />

      {/* Results */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <p className="text-sm font-medium text-slate-600">
          Showing {visibleImages.length} of {images.length} images
        </p>

        <p className="text-xs text-slate-500">

          Last scanned: {
            new Date(stats.generatedAt).toLocaleString(
              'en-IN',
              {
                timeZone: 'Asia/Kolkata',
                dateStyle: 'medium',
                timeStyle: 'short',
              }
            )
          } IST

        </p>

      </div>

      {/* Gallery */}

      {visibleImages.length > 0 ? (

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

          {visibleImages.map(image => (

            <MediaCard
              key={`${image.id}-${image.updatedAt}`}
              image={image}
              onPreview={setSelected}
            />

          ))}

        </div>

      ) : (

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

          <FiImage
            size={48}
            className="mx-auto text-slate-300"
          />

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            No images found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Try another search or change your filters.
          </p>

          <button
            type="button"
            onClick={() => handleFilters(initialFilters)}
            className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>

        </div>

      )}

      {/* Pagination */}

      {totalPages > 1 && (

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">

          <p className="text-sm text-slate-500">

            Page {currentPage} of {totalPages}

          </p>

          <div className="flex gap-2">

            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="rounded-lg border border-slate-200 p-3 disabled:opacity-40"
            >
              <FiChevronLeft />
            </button>

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="rounded-lg border border-slate-200 p-3 disabled:opacity-40"
            >
              <FiChevronRight />
            </button>

          </div>

        </div>

      )}

      {/* Basic Preview */}

      {selected && (

        <section
          aria-labelledby="media-preview-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5"
        >

          <div className="flex items-center justify-between gap-4">

            <h2
              id="media-preview-heading"
              className="min-w-0 break-all font-bold text-slate-900"
            >
              {selected.name}
            </h2>

            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
              className="rounded-lg p-3 hover:bg-slate-100"
            >
              <FiX size={22} />
            </button>

          </div>

          <img
            src={selected.url}
            alt={selected.name}
            className="mx-auto mt-5 max-h-[480px] max-w-full rounded-xl object-contain"
          />

          <p className="mt-4 break-all text-center text-sm text-slate-500">
            {selected.url}
          </p>

        </section>

      )}

    </div>
  )
}
