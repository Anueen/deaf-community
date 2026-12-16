import { FiMenu, FiExternalLink } from 'react-icons/fi'
import { useAuth } from '../context/auth'

export default function AdminHeader({ onMenuClick }) {
  const { admin } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">

      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={22} />
        </button>

        <div>
          <p className="font-semibold text-slate-900">
            Admin Panel
          </p>
          <p className="hidden text-xs text-slate-500 sm:block">
            Community management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 text-sm font-medium text-violet-700 sm:flex"
        >
          View Website
          <FiExternalLink />
        </a>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            {admin?.name?.charAt(0).toUpperCase() || 'A'}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">
              {admin?.name || 'Admin'}
            </p>
            <p className="text-xs capitalize text-slate-500">
              {admin?.role}
            </p>
          </div>
        </div>
      </div>

    </header>
  )
}
