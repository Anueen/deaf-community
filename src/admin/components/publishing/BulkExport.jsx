import { useState } from "react";

import {
  FiDownload,
  FiPackage,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";

import { useAuth } from "../../context/auth";

import {
  prepareAllExports,
  downloadModuleExport,
} from "../../services/publishingService";

const labels = {
  blogs: "Blog Posts",
  events: "Events",
  languages: "Sign Languages",
  team: "Team Members",
  community: "Community Links",
  seo: "SEO Settings",
};

export default function BulkExport() {
  const { admin } = useAuth();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePrepare() {
    if (loading) return;

    setLoading(true);
    setResults([]);
    setError("");

    try {
      const data = await prepareAllExports(admin);
      setResults(data);
    } catch (err) {
      setError(err.message || "Unable to prepare exports.");
    } finally {
      setLoading(false);
    }
  }

  function handleDownload(result) {
    try {
      downloadModuleExport(admin, result.snapshot);

      setResults(previous =>
        previous.map(item =>
          item.module === result.module
            ? {
                ...item,
                status: "requested",
                message: "Download requested.",
              }
            : item
        )
      );
    } catch (err) {
      setError(err.message || "Download failed.");
    }
  }

  const ready = results.filter(
    item => item.status === "ready"
  ).length;

  const requested = results.filter(
    item => item.status === "requested"
  ).length;

  const skipped = results.filter(
    item => item.status === "empty"
  ).length;

  const failed = results.filter(
    item => item.status === "failed"
  ).length;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-4">

          <div className="rounded-xl bg-violet-100 p-4 text-violet-700">
            <FiPackage size={26} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Bulk Content Export
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Prepare all permitted content exports together.
            </p>
          </div>

        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handlePrepare}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {loading ? (
            <FiRefreshCw className="animate-spin" />
          ) : (
            <FiPackage />
          )}

          {loading ? "Preparing..." : "Prepare All Exports"}
        </button>

      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 space-y-5">

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {[
              ["Ready", ready, "text-violet-700"],
              ["Requested", requested, "text-emerald-700"],
              ["Skipped", skipped, "text-amber-700"],
              ["Failed", failed, "text-red-700"],
            ].map(([label, value, color]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 p-4"
              >
                <p className="text-xs text-slate-500">
                  {label}
                </p>

                <p className={`mt-2 text-2xl font-bold ${color}`}>
                  {value}
                </p>
              </div>
            ))}

          </div>

          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">

            {results.map(result => (
              <div
                key={result.module}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >

                <div className="flex items-center gap-3">

                  {["ready", "requested"].includes(result.status) ? (
                    <FiCheckCircle className="text-emerald-600" />
                  ) : (
                    <FiAlertCircle className="text-amber-600" />
                  )}

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {labels[result.module]}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {result.message}
                    </p>
                  </div>

                </div>

                {["ready", "requested"].includes(result.status) && (
                  <button
                    type="button"
                    onClick={() => handleDownload(result)}
                    className="flex items-center gap-2 rounded-lg border border-violet-200 px-3 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-50"
                  >
                    <FiDownload />

                    {result.status === "requested"
                      ? "Download Again"
                      : "Download JSON"}
                  </button>
                )}

              </div>
            ))}

          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            Exported snapshots reflect the content available when
            preparation started. Prepare again after editing content.
            Empty datasets are skipped to prevent accidental removal.
          </p>

        </div>
      )}

    </article>
  );
}
