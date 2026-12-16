import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const statuses = [
  {
    key: "published",
    label: "Published",
    color: "bg-green-500",
  },
  {
    key: "draft",
    label: "Draft",
    color: "bg-amber-500",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    color: "bg-red-500",
  },
];

export default function DashboardStatCard({
  title,
  value,
  icon: Icon,
  color,
  path,
  description,
  loading,
  breakdown,
}) {
  const availableStatuses = statuses.filter(
    (status) =>
      breakdown?.[status.key] !== undefined
  );

  const statusTotal = availableStatuses.reduce(
    (total, status) =>
      total + breakdown[status.key],
    0
  );

  return (
    <Link
      to={path}
      className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-violet-200 hover:shadow-lg"
    >
      <div className="flex items-center justify-between">

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>

        <FiArrowUpRight
          className="text-slate-400 group-hover:text-violet-600"
          size={20}
        />

      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {title}
      </p>

      {loading ? (
        <div className="mt-2 h-9 w-16 animate-pulse rounded-lg bg-slate-100" />
      ) : (
        <h2 className="mt-1 text-3xl font-bold text-slate-900">
          {value ?? "—"}
        </h2>
      )}

      <p className="mt-2 text-xs text-slate-500">
        {description}
      </p>

      {!loading && breakdown && (
        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

          <div
            aria-hidden="true"
            className="flex h-2 overflow-hidden rounded-full bg-slate-100"
          >
            {availableStatuses.map((status) => (
              <div
                key={status.key}
                className={status.color}
                style={{
                  width: `${
                    statusTotal > 0
                      ? breakdown[status.key] /
                        statusTotal * 100
                      : 0
                  }%`,
                }}
              />
            ))}
          </div>

          {availableStatuses.map((status) => (
            <div
              key={status.key}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">

                <span
                  className={`h-2 w-2 rounded-full ${status.color}`}
                />

                <span className="text-slate-500">
                  {status.label}
                </span>

              </div>

              <span className="font-semibold text-slate-800">
                {breakdown[status.key]}
              </span>

            </div>
          ))}

          {value !== statusTotal && (
            <p className="text-xs text-amber-600">
              Status counts differ from total.
              Refresh to check again.
            </p>
          )}

        </div>
      )}

    </Link>
  );
}
