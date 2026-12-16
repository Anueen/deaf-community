import { useState } from 'react'
import { FiImage, FiX } from 'react-icons/fi'

import MediaPickerButton from '../media/MediaPickerButton'

export default function EditorMediaButton({ editor }) {

  const [open, setOpen] = useState(false)
  const [image, setImage] = useState('')
  const [alt, setAlt] = useState('')

  function close() {

    setOpen(false)
    setImage('')
    setAlt('')

  }

  function insertImage() {

    if (!editor || !image || !alt.trim()) return

    const inserted = editor.chain()
      .focus()
      .setImage({
        src: image,
        alt: alt.trim(),
      })
      .run()

    if (inserted) {
      close()
    }

  }

  if (!editor) return null

  return (
    <div className="w-full">

      <button
        type="button"
        aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-100"
      >

        <FiImage size={16} />

        Insert from Media Library

      </button>

      {open && (

        <div className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-white p-4">

          <div className="flex items-center justify-between">

            <h3 className="text-sm font-bold text-slate-900">
              Insert Article Image
            </h3>

            <button
              type="button"
              aria-label="Cancel image insertion"
              onClick={close}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <FiX size={18} />
            </button>

          </div>

          {image && (

            <img
              src={image}
              alt="Selected image preview"
              className="max-h-64 w-full rounded-xl bg-slate-50 object-contain"
            />

          )}

          <MediaPickerButton
            value={image}
            category="all"
            onChange={url => {
              setImage(url)
              setAlt('')
            }}
          />

          {image && (

            <p className="break-all text-xs text-slate-500">
              {image}
            </p>

          )}

          <div>

            <label
              htmlFor="editor-media-alt"
              className="text-sm font-semibold text-slate-700"
            >
              Alternative Text
            </label>

            <input
              id="editor-media-alt"
              type="text"
              maxLength={250}
              value={alt}
              onChange={event => setAlt(event.target.value)}
              placeholder="Describe what is shown in the image"
              className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />

            <p className="mt-2 text-xs text-slate-500">
              Required for accessible article images.
            </p>

          </div>

          <div className="flex flex-wrap gap-2">

            <button
              type="button"
              disabled={!image || !alt.trim()}
              onClick={insertImage}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Insert Image
            </button>

            <button
              type="button"
              onClick={close}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </div>
  )
}
