import { useState } from "react";
import {
  FiDownload,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import { useAuth } from "../../context/auth";

import {
  prepareModuleExport,
  downloadModuleExport,
} from "../../services/publishingService";

export default function PublishingExport({ module }) {
  const { admin } = useAuth();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleExport() {
    if (loading) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const snapshot = await prepareModuleExport(
        admin,
        module.permission
      );

      if (snapshot.empty) {
        throw new Error(
          "No approved content to export. Review the individual module."
        );
      }

      downloadModuleExport(admin, snapshot);

      setSuccess("Download requested successfully.");
    } catch (err) {
      setError(err.message || "Export failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-3 space-y-2">

      <button
        type="button"
        disabled={loading || !module.ready}
        onClick={handleExport}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
      >
        <FiDownload size={18} />

        {loading ? "Exporting..." : "Export JSON"}
      </button>

      {success && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700"
        >
          <FiCheckCircle className="shrink-0" />
          {success}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700"
        >
          <FiAlertCircle className="shrink-0" />
          {error}
        </p>
      )}

    </div>
  );
}
