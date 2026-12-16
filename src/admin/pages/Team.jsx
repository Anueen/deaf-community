import TeamExport from '../components/publishing/TeamExport'
import { useEffect, useState } from 'react'

import {
  FiUsers,
  FiUser,
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiRefreshCw,
  FiCheckCircle,
  FiFileText,
  FiStar,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'

import {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../services/teamService'

import { teamRoles } from '../config/teamConfig'

import TeamForm from '../components/team/TeamForm'
import TeamPreview from '../components/team/TeamPreview'

const PAGE_SIZE = 10

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
        <Icon size={23} />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  )
}

function MemberAvatar({ member }) {

  const [failed, setFailed] = useState(false)

  const safeImage =
    /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
      .test(member.image || '')

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-100 text-violet-500">

      {safeImage && !failed ? (
        <img
          src={member.image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <FiUser size={23} />
      )}

    </div>
  )
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  danger = false,
  disabled = false,
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg p-2.5 transition-colors disabled:opacity-50 ${
        danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
      }`}
    >
      <Icon size={17} />
    </button>
  )
}

function getTime(value) {
  return value?.toMillis?.() || 0
}

function formatDate(value) {

  if (!value?.toDate) return '-'

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(value.toDate())
}

export default function Team() {

  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')
  const [status, setStatus] = useState('all')
  const [featured, setFeatured] = useState('all')
  const [sort, setSort] = useState('order')
  const [page, setPage] = useState(1)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [preview, setPreview] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {

    let active = true

    getTeamMembers()
      .then(data => {
        if (active) setMembers(data)
      })
      .catch(error => {
        if (active) setError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }

  }, [])

  async function loadMembers() {

    setLoading(true)
    setError('')

    try {

      const data = await getTeamMembers()
      setMembers(data)

    } catch (error) {

      setError(error.message || 'Unable to load members.')

    } finally {

      setLoading(false)

    }
  }

  function openCreate() {

    setEditing(null)
    setMessage('')
    setShowForm(true)

  }

  function openEdit(member) {

    setEditing(member)
    setMessage('')
    setShowForm(true)

  }

  function closeForm() {

    setShowForm(false)
    setEditing(null)

  }

  async function handleSave(data) {

    if (editing) {

      await updateTeamMember(editing.id, data)

      setMessage(
        `${data.name} updated successfully.`
      )

    } else {

      await createTeamMember(data)

      setMessage(
        `${data.name} created successfully.`
      )

    }

    closeForm()

    await loadMembers()
  }

  async function handleDelete(member) {

    if (deleting) return

    const confirmed = window.confirm(
      `Delete ${member.name}? This action cannot be undone. Public website changes require a new export and deployment.`
    )

    if (!confirmed) return

    setDeleting(member.id)
    setError('')
    setMessage('')

    try {

      await deleteTeamMember(member.id)

      setMembers(previous =>
        previous.filter(item => item.id !== member.id)
      )

      setMessage(
        `${member.name} deleted successfully.`
      )

    } catch (error) {

      setError(error.message || 'Unable to delete member.')

    } finally {

      setDeleting(null)

    }
  }

  function resetFilters() {

    setSearch('')
    setRole('all')
    setStatus('all')
    setFeatured('all')
    setSort('order')
    setPage(1)

  }

  const stats = {
    total: members.length,

    published: members.filter(
      item => item.status === 'published'
    ).length,

    drafts: members.filter(
      item => item.status === 'draft'
    ).length,

    featured: members.filter(
      item =>
        item.featured &&
        item.status === 'published'
    ).length,
  }

  const keyword = search.trim().toLowerCase()

  const filtered = members
    .filter(member => {

      const matchesSearch = [
        member.name,
        member.role,
        member.country,
        member.signLanguage,
      ].some(value =>
        String(value || '')
          .toLowerCase()
          .includes(keyword)
      )

      const matchesRole =
        role === 'all' || member.role === role

      const matchesStatus =
        status === 'all' || member.status === status

      const matchesFeatured =
        featured === 'all' ||
        (featured === 'yes' && member.featured) ||
        (featured === 'no' && !member.featured)

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesFeatured
      )
    })
    .sort((a, b) => {

      if (sort === 'name') {
        return a.name.localeCompare(b.name)
      }

      if (sort === 'newest') {
        return getTime(b.createdAt) - getTime(a.createdAt)
      }

      if (sort === 'updated') {
        return getTime(b.updatedAt) - getTime(a.updatedAt)
      }

      return (
        a.displayOrder - b.displayOrder ||
        a.name.localeCompare(b.name)
      )
    })

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleMembers = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  if (showForm) {
    return (
      <TeamForm
        key={editing?.id || 'new-member'}
        member={editing}
        onSave={handleSave}
        onClose={closeForm}
      />
    )
  }

  if (preview) {
    return (
      <TeamPreview
        key={preview.id}
        member={preview}
        onClose={() => setPreview(null)}
      />
    )
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Team Members
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your global Deaf community team.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button
            type="button"
            onClick={loadMembers}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            <FiRefreshCw
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreate}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            <FiPlus size={18} />
            Add Member
          </button>

        </div>

      </div>

      {/* Messages */}

      {message && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

        <StatCard
          label="Total Members"
          value={loading ? '-' : stats.total}
          icon={FiUsers}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          label="Published"
          value={loading ? '-' : stats.published}
          icon={FiCheckCircle}
          color="bg-green-100 text-green-700"
        />

        <StatCard
          label="Drafts"
          value={loading ? '-' : stats.drafts}
          icon={FiFileText}
          color="bg-amber-100 text-amber-700"
        />

        <StatCard
          label="Featured"
          value={loading ? '-' : stats.featured}
          icon={FiStar}
          color="bg-blue-100 text-blue-700"
        />

      </div>

      <TeamExport />

      {/* Filters */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5">

        <div className="relative">

          <FiSearch
            aria-hidden="true"
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search team members"
            value={search}
            onChange={event => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search name, country, role or sign language..."
            className={`${inputClass} pl-11`}
          />

        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <select
            aria-label="Filter by role"
            value={role}
            onChange={event => {
              setRole(event.target.value)
              setPage(1)
            }}
            className={inputClass}
          >

            <option value="all">All Roles</option>

            {teamRoles.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={event => {
              setStatus(event.target.value)
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <select
            aria-label="Filter featured members"
            value={featured}
            onChange={event => {
              setFeatured(event.target.value)
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="all">All Members</option>
            <option value="yes">Featured</option>
            <option value="no">Not Featured</option>
          </select>

          <select
            aria-label="Sort team members"
            value={sort}
            onChange={event => {
              setSort(event.target.value)
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="order">Display Order</option>
            <option value="name">Name A-Z</option>
            <option value="newest">Newest First</option>
            <option value="updated">Recently Updated</option>
          </select>

        </div>

        <div className="mt-4 flex items-center justify-between">

          <p className="text-sm text-slate-500">
            {filtered.length} members found
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-semibold text-violet-700 hover:underline"
          >
            Clear Filters
          </button>

        </div>

      </div>

      {/* Members table */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        {loading ? (

          <div className="flex flex-col items-center py-20 text-slate-500">

            <FiRefreshCw
              size={28}
              className="animate-spin text-violet-600"
            />

            <p className="mt-4 text-sm">
              Loading team members...
            </p>

          </div>

        ) : error && members.length === 0 ? (

          <div className="p-10 text-center">

            <p className="font-semibold text-slate-700">
              Unable to load team members.
            </p>

            <button
              type="button"
              onClick={loadMembers}
              className="mt-4 text-sm font-semibold text-violet-700"
            >
              Try Again
            </button>

          </div>

        ) : visibleMembers.length === 0 ? (

          <div className="px-5 py-20 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-violet-600">
              <FiUsers size={36} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">

              {members.length === 0
                ? 'No team members yet'
                : 'No matching members'}

            </h2>

            <p className="mt-2 text-sm text-slate-500">

              {members.length === 0
                ? 'Add your first approved community member.'
                : 'Try changing your search or filters.'}

            </p>

            <button
              type="button"
              onClick={
                members.length === 0
                  ? openCreate
                  : resetFilters
              }
              className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
            >

              {members.length === 0
                ? 'Add Member'
                : 'Clear Filters'}

            </button>

          </div>

        ) : (

          <>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[950px] text-left text-sm">

                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">

                  <tr>

                    <th scope="col" className="px-5 py-4">Member</th>
                    <th scope="col" className="px-5 py-4">Role</th>
                    <th scope="col" className="px-5 py-4">Country</th>
                    <th scope="col" className="px-5 py-4">Order</th>
                    <th scope="col" className="px-5 py-4">Status</th>
                    <th scope="col" className="px-5 py-4">Updated (IST)</th>
                    <th scope="col" className="px-5 py-4">Actions</th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {visibleMembers.map(member => (

                    <tr
                      key={member.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <MemberAvatar
                            key={`${member.id}-${member.image}`}
                            member={member}
                          />

                          <div className="min-w-0">

                            <div className="flex items-center gap-2">

                              <p className="font-semibold text-slate-900">
                                {member.name}
                              </p>

                              {member.featured && (
                                <FiStar
                                  aria-label="Featured member"
                                  className="shrink-0 fill-amber-400 text-amber-400"
                                />
                              )}

                            </div>

                            <p className="mt-1 text-xs text-slate-500">
                              {member.signLanguage || 'No sign language specified'}
                            </p>

                          </div>

                        </div>

                      </td>

                      <td className="px-5 py-4">

                        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                          {member.role}
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2">

                          <span
                            aria-hidden="true"
                            className={`fi fi-${member.flag}`}
                          />

                          <span>{member.country}</span>

                        </div>

                      </td>

                      <td className="px-5 py-4">
                        {member.displayOrder}
                      </td>

                      <td className="px-5 py-4">

                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          member.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>

                          {member.status === 'published'
                            ? 'Published'
                            : 'Draft'}

                        </span>

                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDate(member.updatedAt)}
                      </td>

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-1">

                          <ActionButton
                            icon={FiEye}
                            label={`Preview ${member.name}`}
                            onClick={() => setPreview(member)}
                          />

                          <ActionButton
                            icon={FiEdit2}
                            label={`Edit ${member.name}`}
                            onClick={() => openEdit(member)}
                            disabled={deleting === member.id}
                          />

                          <ActionButton
                            icon={FiTrash2}
                            label={`Delete ${member.name}`}
                            onClick={() => handleDelete(member)}
                            danger
                            disabled={deleting !== null}
                          />

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Pagination */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-5 py-4">

              <p className="text-xs text-slate-500">

                Showing {(currentPage - 1) * PAGE_SIZE + 1}
                {' - '}
                {Math.min(currentPage * PAGE_SIZE, filtered.length)}
                {' of '}
                {filtered.length}

              </p>

              <div className="flex items-center gap-3">

                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <FiChevronLeft size={18} />
                </button>

                <span className="text-sm text-slate-600">
                  {currentPage} / {totalPages}
                </span>

                <button
                  type="button"
                  aria-label="Next page"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <FiChevronRight size={18} />
                </button>

              </div>

            </div>

          </>

        )}

      </div>

      {/* Publishing notice */}

      <div className="rounded-xl border border-violet-200 bg-violet-50 p-5">

        <h3 className="text-sm font-bold text-violet-900">
          Public Website Synchronization
        </h3>

        <p className="mt-2 text-sm leading-6 text-violet-700">
          Published members are saved securely in Firebase.
          Export and import the approved team profiles before
          deploying changes to the public About page.
        </p>

      </div>

    </div>
  )
}

