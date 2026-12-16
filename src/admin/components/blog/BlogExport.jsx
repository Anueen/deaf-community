import { useState } from "react";
import {
  FiDownload,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import {
  prepareBlogExport,
  downloadBlogExport,
} from "../../services/blogExportService";

export default function BlogExport() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleExport() {
    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await prepareBlogExport();

      if (data.count === 0) {
        setError(
          "No published articles available. Publish an article first."
        );
        return;
      }

      downloadBlogExport(data);

      setSuccess(
        `${data.count} published article(s) exported successfully.`
      );
    } catch (err) {
      setError(err.message || "Blog export failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex flex-wrap items-center gap-4">

        <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
          <FiDownload size={24} />
        </div>

        <div className="flex-1">
          <h2 className="font-bold text-slate-900">
            Export Published Blogs
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Download published articles for the public website.
            Drafts are excluded.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          <FiDownload />

          {loading ? "Exporting..." : "Export JSON"}
        </button>

      </div>

      {success && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700"
        >
          <FiCheckCircle />
          {success}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          <FiAlertCircle />
          {error}
        </div>
      )}

    </article>
  );
}
