import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="px-6 py-24 text-center">
      <h1 className="text-7xl font-bold">404</h1>
      <p className="my-5">Page not found.</p>

      <Link
        to="/"
        className="rounded-lg bg-[#5865F2] px-6 py-3 text-white"
      >
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound