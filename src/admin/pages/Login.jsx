import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiArrowLeft,
} from 'react-icons/fi'
import { FaHands } from 'react-icons/fa'

import { useAuth } from '../context/auth'

export default function Login() {
  const { admin, loading, login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSubmitting(true)

    try {
      await login(email, password)
    } catch {
      setError(
        'Unable to sign in. Check your credentials and admin permissions.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (admin && !loading) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-violet-50 px-5 py-10">

      <title>Admin Login | Deaf Community</title>
      <meta name="robots" content="noindex, nofollow" />

      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-2xl text-white">
            <FaHands aria-hidden="true" />
          </div>

          <p className="text-xl font-bold text-slate-900">
            deafcommunity.
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Administration portal
          </p>
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back
        </h1>

        <p className="mb-6 mt-2 text-sm text-slate-600">
          Sign in to manage your community.
        </p>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <div className="relative">
              <FiMail
                aria-hidden="true"
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <div className="relative">
              <FiLock
                aria-hidden="true"
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-12 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-4 text-slate-500"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || loading}
            className="w-full rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign in to dashboard'}
          </button>

        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-600">
          <FiShield className="text-green-600" />
          Authorized administrators only
        </div>

        <a
          href="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-violet-700"
        >
          <FiArrowLeft />
          Back to website
        </a>

      </div>
    </main>
  )
}

