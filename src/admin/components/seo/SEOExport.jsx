import { useState } from "react";
import { FiDownload } from "react-icons/fi";

import {
  prepareSeoExport,
  downloadSeoExport,
} from "../../services/seoExportService";

export default function SEOExport({ disabled = false }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleExport() {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await prepareSeoExport();

      downloadSeoExport(data);

      setSuccess("SEO configuration exported.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">

      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Publish SEO Configuration
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Export saved SEO settings for the public website.
        </p>
      </div>

      <button
        type="button"
        disabled={disabled || loading}
        onClick={handleExport}
        className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
      >
        <FiDownload size={18} />

        {loading ? "Exporting..." : "Export SEO Settings"}
      </button>

      {disabled && (
        <p className="text-sm text-amber-600">
          Save your changes before exporting.
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="text-sm text-green-600">
          {success}
        </p>
      )}

      <p className="text-xs text-slate-500">
        Exporting does not automatically deploy the website.
      </p>

    </section>
  );
}
