import { useState } from 'react'

import {
  FiImage,
  FiTrash2,
  FiInfo,
} from 'react-icons/fi'

import MediaPickerButton from '../media/MediaPickerButton'

export default function FeaturedImage({
  form,
  onChange,
  category = 'blog',
}) {

  const [failedImage, setFailedImage] = useState('')

  function selectImage(url) {

    setFailedImage('')

    onChange('image', url)

    if (url !== form.image) {
      onChange('imageAlt', '')
    }

  }

  function removeImage() {

    selectImage('')
    onChange('imageAlt', '')

  }

  const imageError =
    failedImage === form.image && Boolean(form.image)

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center justify-between gap-4">

        <div>

          <h3 className="font-bold text-slate-900">
            Featured Image
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Manage your cover image.
          </p>

        </div>

        <button
          type="button"
          role="switch"
          aria-label="Show featured image"
          aria-checked={form.showImage}
          onClick={() =>
            onChange('showImage', !form.showImage)
          }
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
            form.showImage
              ? 'bg-violet-600'
              : 'bg-slate-400'
          }`}
        >

          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
            form.showImage ? 'left-6' : 'left-1'
          }`} />

        </button>

      </div>

      {!form.showImage ? (

        <div className="rounded-xl bg-slate-50 p-5 text-center">

          <FiImage
            size={30}
            className="mx-auto text-slate-400"
          />

          <p className="mt-3 text-sm font-semibold">
            Featured image hidden
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Your saved image will be retained.
          </p>

        </div>

      ) : (

        <>

          {/* Image Preview */}

          <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">

            {form.image && !imageError ? (

              <img
                key={form.image}
                src={form.image}
                alt={form.imageAlt || 'Featured image preview'}
                onError={() => setFailedImage(form.image)}
                className="h-full w-full object-contain"
              />

            ) : (

              <div className="text-center text-slate-400">

                <FiImage
                  size={40}
                  className="mx-auto"
                />

                <p className="mt-3 text-sm">

                  {imageError
                    ? 'Unable to load image'
                    : 'No image selected'}

                </p>

              </div>

            )}

          </div>

          {/* Media Library */}

          <div className="flex flex-wrap gap-3">

            <MediaPickerButton
              value={form.image}
              category={category}
              onChange={selectImage}
            />

            {form.image && (

              <button
                type="button"
                onClick={removeImage}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
              >

                <FiTrash2 />

                Remove

              </button>

            )}

          </div>

          {/* Image URL */}

          <div>

            <label
              htmlFor="featured-image-url"
              className="text-sm font-semibold text-slate-700"
            >
              Image URL or Local Path
            </label>

            <input
              id="featured-image-url"
              type="text"
              value={form.image}
              onChange={event =>
                selectImage(event.target.value)
              }
              placeholder="/images/blog/example.webp"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />

          </div>

          {/* Alternative Text */}

          <div>

            <label
              htmlFor="featured-image-alt"
              className="text-sm font-semibold text-slate-700"
            >
              Image Alt Text
            </label>

            <input
              id="featured-image-alt"
              type="text"
              maxLength={250}
              value={form.imageAlt}
              onChange={event =>
                onChange('imageAlt', event.target.value)
              }
              placeholder="Describe the image"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />

            <div className="mt-2 flex justify-between gap-3 text-xs text-slate-500">

              <span>
                Helps screen reader users understand the image.
              </span>

              <span>
                {form.imageAlt?.length || 0}/250
              </span>

            </div>

          </div>

          <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-4">

            <FiInfo className="mt-1 shrink-0 text-violet-600" />

            <div className="text-xs leading-6 text-violet-700">

              Add new images to public/images/{category}/
              and run:

              <code className="mt-1 block font-semibold">
                npm run media:scan
              </code>

            </div>

          </div>

        </>

      )}

    </section>
  )
}
