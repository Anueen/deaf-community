import EditorMediaButton from './EditorMediaButton'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Youtube from '@tiptap/extension-youtube'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'

import EditorToolbar from './EditorToolbar'
import './editor.css'

export default function RichTextEditor({
  value = '',
  onChange,
}) {
  const initialContent = value.trim().startsWith('<')
    ? value
    : {
        type: 'doc',
        content: value.split('\n').map((line) => ({
          type: 'paragraph',
          ...(line ? {
            content: [{ type: 'text', text: line }],
          } : {}),
        })),
      }

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        link: {
          openOnClick: false,
          defaultProtocol: 'https',
          protocols: ['https'],
        },
      }),

      Image.configure({
        allowBase64: false,
      }),

      Youtube.configure({
        nocookie: true,
        controls: true,
        autoplay: false,
      }),

      Placeholder.configure({
        placeholder: 'Share your story with the global Deaf community...',
      }),

      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],

    content: initialContent,

    shouldRerenderOnTransaction: true,

    editorProps: {
      attributes: {
        class: 'deaf-blog-editor',
        'aria-label': 'Blog article content',
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.isEmpty ? '' : editor.getHTML())
    },
  })

  const text = editor?.getText().trim() || ''
  const words = text ? text.split(/\s+/).length : 0
  const readingTime = words ? Math.max(1, Math.ceil(words / 200)) : 0

  return (
    <div className="rounded-2xl border border-slate-300 bg-white">

      <EditorToolbar editor={editor} />

      <EditorMediaButton editor={editor} />

      <EditorContent editor={editor} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
        <span>{words} words</span>
        <span>{readingTime} min read (estimated)</span>
        <span>Rich-text editor</span>
      </div>

    </div>
  )
}

