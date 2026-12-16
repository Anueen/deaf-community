import { Link } from "react-router-dom";
import { FiShield, FiArrowLeft } from "react-icons/fi";

export default function AccessDenied() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">

      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <FiShield size={30} />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Access Denied
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Your account does not have permission to access
          this module. Please contact the website owner
          if you require additional access.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <FiArrowLeft />
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}
