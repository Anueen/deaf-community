import { useState } from 'react'
import { FiImage } from 'react-icons/fi'

import MediaPicker from './MediaPicker'

export default function MediaPickerButton({
  value = '',
  onChange,
  category = 'all',
  restrictCategory = false,
  disabled = false,
}) {

  const [open, setOpen] = useState(false)

  return (
    <>

      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-100 disabled:opacity-50"
      >

        <FiImage size={18} />

        Browse Media Library

      </button>

      {open && (

        <MediaPicker
          value={value}
          category={category}
          restrictCategory={restrictCategory}
          onSelect={onChange}
          onClose={() => setOpen(false)}
        />

      )}

    </>
  )
}
