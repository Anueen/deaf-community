import { useAuth } from "../../context/auth";
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  FiFileText,
  FiCalendar,
  FiGlobe,
  FiUsers,
  FiClock,
  FiRefreshCw,
  FiChevronRight,
} from "react-icons/fi";

import {
  getRecentActivity,
} from "../../services/activityService";

const types = {
  blog: {
    icon: FiFileText,
    color: "bg-violet-100 text-violet-600",
  },
  event: {
    icon: FiCalendar,
    color: "bg-blue-100 text-blue-600",
  },
  language: {
    icon: FiGlobe,
    color: "bg-orange-100 text-orange-600",
  },
  team: {
    icon: FiUsers,
    color: "bg-green-100 text-green-600",
  },
};

const statusColors = {
  published: "bg-green-50 text-green-700",
  draft: "bg-amber-50 text-amber-700",
  cancelled: "bg-red-50 text-red-700",
};

function formatDate(value) {
  if (!value) return "Unknown date";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function RecentActivity() {
  const { admin } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getRecentActivity(admin)
      .then((data) => {
        if (active) setActivities(data);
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

  async function loadActivity() {
    setLoading(true);
    setError("");

    try {
      const data = await getRecentActivity(admin);

      setActivities(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

      {/* Header */}

      <div className="flex items-center justify-between gap-4">

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest CMS content updates
          </p>
        </div>

        <button
          type="button"
          onClick={loadActivity}
          disabled={loading}
          aria-label="Refresh recent activity"
          className="rounded-xl border border-slate-200 p-3 hover:bg-slate-50 disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? "animate-spin" : ""}
          />
        </button>

      </div>

      {/* Error */}

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          Unable to load activity: {error}
        </div>
      )}

      {/* Loading */}

      {loading && (
        <div className="mt-5 space-y-4">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-slate-100"
            />
          ))}

        </div>
      )}

      {/* Empty State */}

      {!loading && !error && activities.length === 0 && (
        <div className="py-12 text-center">

          <FiClock
            size={32}
            className="mx-auto text-slate-300"
          />

          <p className="mt-3 font-medium text-slate-600">
            No recent activity
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Content updates will appear here.
          </p>

        </div>
      )}

      {/* Activity List */}

      {!loading && !error && (
        <div className="mt-5 divide-y divide-slate-100">

          {activities.map((activity) => {
            const config = types[activity.type];
            const Icon = config.icon;

            return (
              <Link
                key={activity.id}
                to={activity.path}
                className="flex items-center gap-3 rounded-lg px-2 py-4 transition hover:bg-slate-50 sm:gap-4"
              >

                <div className={`shrink-0 rounded-xl p-3 ${config.color}`}>
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-semibold text-slate-800">
                    {activity.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {activity.label}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(activity.updatedAt)}
                  </p>

                </div>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                    statusColors[activity.status] ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {activity.status}
                </span>

                <FiChevronRight className="hidden shrink-0 text-slate-400 sm:block" />

              </Link>
            );
          })}

        </div>
      )}

    </section>
  );
}
