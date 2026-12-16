import BulkExport from "../components/publishing/BulkExport";
import PublishingExport from "../components/publishing/PublishingExport";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FiFileText,
  FiCalendar,
  FiGlobe,
  FiUsers,
  FiLink,
  FiSearch,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
  FiUploadCloud,
  FiCopy,
  FiRefreshCw,
} from "react-icons/fi";

import { useAuth } from "../context/auth";
import { hasPermission } from "../config/permissions";

const modules = [
  {
    title: "Blog Posts",
    icon: FiFileText,
    path: "/blogs",
    permission: "blogs",
    description: "Manage published articles.",
    ready: true,
    command: "npm run cms:blogs",
    filename: "blogs-export.json",
  },
  {
    title: "Events",
    icon: FiCalendar,
    path: "/events",
    permission: "events",
    description: "Export verified published events.",
    ready: true,
    command: "npm run cms:events",
    filename: "deaf-community-events.json",
  },
  {
    title: "Sign Languages",
    icon: FiGlobe,
    path: "/languages",
    permission: "languages",
    description: "Export approved sign language content.",
    ready: true,
    command: "npm run cms:languages",
    filename: "languages-export.json",
  },
  {
    title: "Team Members",
    icon: FiUsers,
    path: "/team",
    permission: "team",
    description: "Export published team profiles.",
    ready: true,
    command: "npm run cms:team",
    filename: "team-export.json",
  },
  {
    title: "Community Links",
    icon: FiLink,
    path: "/community",
    permission: "community",
    description: "Export active community platforms.",
    ready: true,
    command: "npm run cms:community",
    filename: "community-links-export.json",
  },
  {
    title: "SEO Settings",
    icon: FiSearch,
    path: "/seo",
    permission: "seo",
    description: "Export website metadata and indexing settings.",
    ready: true,
    command: "npm run cms:seo",
    filename: "seo-export.json",
  },
];

const checklist = [
  "Review approved content in the CMS",
  "Download the required JSON exports",
  "Move exported files into cms-imports",
  "Run the corresponding import commands",
  "Import and review required media files",
  "Validate public website data",
  "Review the website locally",
  "Commit and deploy approved changes",
];

export default function Publishing() {
  const { admin } = useAuth();

  const [completed, setCompleted] = useState([]);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  const visibleModules = modules.filter((item) =>
    hasPermission(admin, item.permission)
  );

  const readyCount = visibleModules.filter(
    (item) => item.ready
  ).length;

  const progress = Math.round(
    (completed.length / checklist.length) * 100
  );

  function toggleStep(index) {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  async function copyCommand(command) {
    setError("");

    try {
      await navigator.clipboard.writeText(command);
      setCopied(command);
    } catch {
      setError("Unable to copy command.");
    }
  }

  return (
    <section className="space-y-6">

      <title>Publishing | Deaf Community Admin</title>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Publishing
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage content exports and public website updates.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <FiGlobe />
          View Website
        </a>

      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">

        <FiAlertCircle className="mt-1 shrink-0" />

        <div>
          <p className="font-semibold">
            Manual publishing workflow
          </p>

          <p className="mt-1 leading-relaxed">
            Saving content in Firebase does not automatically
            update the public website. Export, import and deploy
            approved content to publish changes.
          </p>
        </div>

      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Overview */}

      <div className="grid gap-4 sm:grid-cols-3">

        {[
          ["Content Modules", visibleModules.length],
          ["Export Modules Available", readyCount],
          ["Checklist Progress", `${progress}%`],
        ].map(([label, value]) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">
              {label}
            </p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {value}
            </p>
          </article>
        ))}

      </div>

      <BulkExport />

      {/* Export Modules */}

      <div>
        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Content Export Modules
        </h2>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

          {visibleModules.map((item) => (
            <article
              key={item.permission}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
            >

              <div className="mb-4 flex items-center justify-between gap-3">

                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  <item.icon size={22} />
                </div>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.ready
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}>
                  {item.ready
                    ? "Export Available"
                    : "Pending"}
                </span>

              </div>

              <h3 className="font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {item.description}
              </p>

              {item.ready && (
                <div className="my-4 space-y-2">

                  <p className="break-all text-xs text-slate-500">
                    {item.filename}
                  </p>

                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 p-3">

                    <code className="flex-1 break-all text-xs text-slate-700">
                      {item.command}
                    </code>

                    <button
                      type="button"
                      onClick={() => copyCommand(item.command)}
                      aria-label={`Copy ${item.title} import command`}
                      className="text-violet-600"
                    >
                      {copied === item.command
                        ? <FiCheckCircle />
                        : <FiCopy />}
                    </button>

                  </div>

                </div>
              )}

              {item.ready && <PublishingExport module={item} />}

              <Link
                to={item.path}
                className="mt-auto flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-600"
              >
                Open Module
                <FiArrowRight />
              </Link>

            </article>
          ))}

        </div>
      </div>

      {/* Publishing Checklist */}

      <article className="rounded-2xl border border-slate-200 bg-white p-6">

        <div className="mb-5 flex items-center justify-between gap-3">

          <div>
            <h2 className="font-bold text-slate-900">
              Publishing Checklist
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {completed.length} of {checklist.length} steps completed
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCompleted([])}
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-violet-600"
          >
            <FiRefreshCw />
            Reset
          </button>

        </div>

        <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">

          <div
            className="h-full rounded-full bg-violet-600 transition-all"
            style={{ width: `${progress}%` }}
          />

        </div>

        <div className="space-y-3">

          {checklist.map((item, index) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 p-4 hover:bg-slate-50"
            >

              <input
                type="checkbox"
                checked={completed.includes(index)}
                onChange={() => toggleStep(index)}
                className="h-4 w-4 accent-violet-600"
              />

              <span className={`text-sm ${
                completed.includes(index)
                  ? "text-slate-400 line-through"
                  : "text-slate-700"
              }`}>
                {item}
              </span>

            </label>
          ))}

        </div>

        <p className="mt-4 text-xs text-slate-500">
          This checklist is a manual guide, not an automated
          deployment status monitor.
        </p>

      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <FiUploadCloud size={24} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              Website Deployment
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              GitHub and Cloudflare deployment integration.
            </p>
          </div>

        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Deployment will remain manual until production
          integration and final security testing are complete.
        </p>

      </article>

    </section>
  );
}
