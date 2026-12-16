import { useAuth } from "../context/auth";
import { hasPermission } from "../config/permissions";
import RecentActivity from "../components/dashboard/RecentActivity";
import { useEffect, useState } from "react";

import {
  FiFileText,
  FiCalendar,
  FiGlobe,
  FiUsers,
  FiLink,
  FiImage,
  FiRefreshCw,
  FiSettings,
  FiExternalLink,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import DashboardStatCard from "../components/dashboard/DashboardStatCard";

import {
  getDashboardStats,
} from "../services/dashboardService";

const modules = [
  {
    key: "blogs",
    title: "Blog Posts",
    icon: FiFileText,
    color: "bg-violet-100 text-violet-600",
    path: "/blogs",
    description: "Total blog posts",
  },
  {
    key: "events",
    title: "Events",
    icon: FiCalendar,
    color: "bg-blue-100 text-blue-600",
    path: "/events",
    description: "Total event records",
  },
  {
    key: "languages",
    title: "Sign Languages",
    icon: FiGlobe,
    color: "bg-orange-100 text-orange-600",
    path: "/languages",
    description: "Total sign languages",
  },
  {
    key: "team",
    title: "Team Members",
    icon: FiUsers,
    color: "bg-green-100 text-green-600",
    path: "/team",
    description: "Total team members",
  },
  {
    key: "community",
    title: "Community Links",
    icon: FiLink,
    color: "bg-cyan-100 text-cyan-600",
    path: "/community",
    description: "Enabled platforms",
  },
  {
    key: "media",
    title: "Media Library",
    icon: FiImage,
    color: "bg-pink-100 text-pink-600",
    path: "/media",
    description: "Local library images",
  },
];

export default function Dashboard() {
  const { admin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getDashboardStats(admin)
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [admin]);

  async function loadStats() {
    setLoading(true);
    setError("");

    try {
      const data = await getDashboardStats(admin);

      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">

      {/* Welcome */}

      <section className="rounded-3xl bg-gradient-to-br from-violet-700 to-indigo-900 p-6 text-white sm:p-8">

        <p className="text-sm text-violet-200">
          Deaf Community CMS
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Welcome back!
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-violet-100">
          Manage website content, events, sign languages,
          community members and publishing settings
          from one dashboard.
        </p>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium hover:bg-white/25"
        >
          View Public Website
          <FiExternalLink />
        </a>

      </section>

      {/* Statistics Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Website Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current CMS content statistics
          </p>
        </div>

        <button
          onClick={loadStats}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? "animate-spin" : ""}
          />

          {loading ? "Refreshing..." : "Refresh"}
        </button>

      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          Unable to refresh statistics: {error}
        </div>
      )}

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {modules.filter((module) => hasPermission(admin, module.key)).map((module) => (
          <DashboardStatCard
            key={module.key}
            {...module}
            value={stats?.[module.key]}
            breakdown={stats?.breakdown?.[module.key]}
            loading={loading}
          />
        ))}

      </div>

      {stats?.updatedAt && (
        <p className="text-xs text-slate-500">
          Last refreshed:{" "}
          {new Date(stats.updatedAt).toLocaleString()}
        </p>
      )}

      <RecentActivity />

      {/* Quick Actions */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6">

        <h2 className="text-lg font-semibold">
          Quick Actions
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "Manage Blogs",
              path: "/blogs",
              icon: FiFileText,
            },
            {
              title: "Manage Events",
              path: "/events",
              icon: FiCalendar,
            },
            {
              title: "SEO Settings",
              path: "/seo",
              icon: FiGlobe,
            },
            {
              title: "Settings",
              path: "/settings",
              icon: FiSettings,
            },
          ].filter(({ path }) => hasPermission(admin, path.slice(1))).map(({ title, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-medium hover:border-violet-300 hover:bg-violet-50"
            >
              <Icon
                size={20}
                className="text-violet-600"
              />

              {title}
            </Link>
          ))}

        </div>

      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        CMS changes require export, import and deployment
        before they appear on the public website.
      </section>

    </div>
  );
}
