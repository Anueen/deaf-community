import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiList,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
  FiLink,
  FiImage,
  FiYoutube,
  FiCornerUpLeft,
  FiCornerUpRight,
  FiMinus,
} from 'react-icons/fi'

import {
  LuHeading1,
  LuHeading2,
  LuHeading3,
  LuListOrdered,
  LuQuote,
  LuStrikethrough,
} from 'react-icons/lu'

function ToolButton({
  icon: Icon,
  label,
  active,
  disabled,
  onClick,
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-lg
        transition disabled:opacity-30
        ${active
          ? 'bg-violet-100 text-violet-700'
          : 'text-slate-600 hover:bg-slate-200'}`}
    >
      <Icon size={17} />
    </button>
  )
}

export default function EditorToolbar({ editor }) {
  if (!editor) return null

  function addLink() {
    const previous = editor.getAttributes('link').href || ''
    const value = window.prompt('Enter HTTPS link', previous)

    if (value === null) return

    if (!value.trim()) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    try {
      const url = new URL(value)

      if (url.protocol !== 'https:') throw new Error()

      editor.chain().focus().extendMarkRange('link')
        .setLink({ href: url.href }).run()
    } catch {
      alert('Please enter a valid HTTPS URL.')
    }
  }

  function addImage() {
    const value = window.prompt('Enter image URL')

    if (!value) return

    const localImage = /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(value)
      && !value.includes('..')

    if (!localImage) {
      try {
        const url = new URL(value)
        if (url.protocol !== 'https:') throw new Error()
      } catch {
        alert('Use an HTTPS image URL or local /images/ path.')
        return
      }
    }

    const alt = window.prompt(
      'Describe the image for accessibility'
    )

    if (!alt?.trim()) return

    editor.chain().focus().setImage({
      src: value,
      alt: alt.trim(),
    }).run()
  }

  function addVideo() {
    const value = window.prompt('Enter YouTube video URL')

    if (!value) return

    try {
      const url = new URL(value)

      const allowed = [
        'youtube.com',
        'www.youtube.com',
        'youtu.be',
        'm.youtube.com',
      ]

      if (
        url.protocol !== 'https:' ||
        !allowed.includes(url.hostname)
      ) {
        throw new Error()
      }

      const inserted = editor.commands.setYoutubeVideo({
        src: url.href,
        width: 640,
        height: 360,
      })

      if (!inserted) {
        alert('Unable to insert this YouTube video.')
      }
    } catch {
      alert('Please enter a valid HTTPS YouTube URL.')
    }
  }

  const tools = [
    {
      icon: FiCornerUpLeft,
      label: 'Undo',
      disabled: !editor.can().undo(),
      onClick: () => editor.chain().focus().undo().run(),
    },
    {
      icon: FiCornerUpRight,
      label: 'Redo',
      disabled: !editor.can().redo(),
      onClick: () => editor.chain().focus().redo().run(),
    },
    ...[
      { level: 1, icon: LuHeading1 },
      { level: 2, icon: LuHeading2 },
      { level: 3, icon: LuHeading3 },
    ].map(({ level, icon }) => ({
      icon,
      label: `Heading ${level}`,
      active: editor.isActive('heading', { level }),
      onClick: () => editor.chain().focus()
        .toggleHeading({ level }).run(),
    })),
    {
      icon: FiBold,
      label: 'Bold',
      active: editor.isActive('bold'),
      onClick: () => editor.chain().focus().toggleBold().run(),
    },
    {
      icon: FiItalic,
      label: 'Italic',
      active: editor.isActive('italic'),
      onClick: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      icon: FiUnderline,
      label: 'Underline',
      active: editor.isActive('underline'),
      onClick: () => editor.chain().focus().toggleUnderline().run(),
    },
    {
      icon: LuStrikethrough,
      label: 'Strikethrough',
      active: editor.isActive('strike'),
      onClick: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      icon: FiAlignLeft,
      label: 'Align left',
      active: editor.isActive({ textAlign: 'left' }),
      onClick: () => editor.chain().focus().setTextAlign('left').run(),
    },
    {
      icon: FiAlignCenter,
      label: 'Align center',
      active: editor.isActive({ textAlign: 'center' }),
      onClick: () => editor.chain().focus().setTextAlign('center').run(),
    },
    {
      icon: FiAlignRight,
      label: 'Align right',
      active: editor.isActive({ textAlign: 'right' }),
      onClick: () => editor.chain().focus().setTextAlign('right').run(),
    },
    {
      icon: FiList,
      label: 'Bullet list',
      active: editor.isActive('bulletList'),
      onClick: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      icon: LuListOrdered,
      label: 'Numbered list',
      active: editor.isActive('orderedList'),
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      icon: LuQuote,
      label: 'Quote',
      active: editor.isActive('blockquote'),
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      icon: FiLink,
      label: 'Insert link',
      active: editor.isActive('link'),
      onClick: addLink,
    },
    {
      icon: FiImage,
      label: 'Insert image',
      onClick: addImage,
    },
    {
      icon: FiYoutube,
      label: 'Insert YouTube video',
      onClick: addVideo,
    },
    {
      icon: FiMinus,
      label: 'Horizontal divider',
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
    },
  ]

  return (
    <div
      role="group"
      aria-label="Article formatting tools"
      className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-3"
    >
      {tools.map((tool) => (
        <ToolButton key={tool.label} {...tool} />
      ))}
    </div>
  )
}
