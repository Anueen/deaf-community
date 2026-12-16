import UserActions from "../components/users/UserActions";
import { useEffect, useState } from "react";

import {
  FiUsers,
  FiUserPlus,
  FiUserCheck,
  FiUserX,
  FiRefreshCw,
  FiSearch,

  FiShield,
} from "react-icons/fi";

import { getUsers } from "../services/userService";
import { getRoleLabel } from "../config/permissions";
import { getUserError } from "../config/userConfig";
import UserForm from "../components/users/UserForm";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const result = await getUsers();
      setUsers(result);
    } catch (err) {
      setError(getUserError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    getUsers()
      .then((result) => {
        if (active) setUsers(result);
      })
      .catch((err) => {
        if (active) setError(getUserError(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: FiUsers,
      color: "bg-violet-100 text-violet-600",
    },
    {
      label: "Active Users",
      value: users.filter(
        (user) => user.active === true
      ).length,
      icon: FiUserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Disabled Users",
      value: users.filter(
        (user) => user.active !== true
      ).length,
      icon: FiUserX,
      color: "bg-red-100 text-red-600",
    },
  ];

  const filteredUsers = users.filter((user) => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch = [
      user.name,
      user.email,
      user.uid,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(keyword)
    );

    const matchesRole =
      role === "all" || user.role === role;

    const matchesStatus =
      status === "all" ||
      (status === "active" && user.active === true) ||
      (status === "disabled" && user.active !== true);

    return (
      matchesSearch &&
      matchesRole &&
      matchesStatus
    );
  });

  async function handleCreated(account) {
    setShowForm(false);

    setSuccess(
      `Account created successfully: ${account.email}`
    );

    await loadUsers();
  }

  const selectClass =
    "rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500";

  return (
    <section className="space-y-6">

      <title>User Management | Deaf Community Admin</title>

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            User Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage team accounts, roles and permissions.
          </p>
        </div>

        {!showForm && (
          <div className="flex gap-3">

            <button
              onClick={loadUsers}
              disabled={loading}
              aria-label="Refresh users"
              className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              <FiRefreshCw
                className={loading ? "animate-spin" : ""}
              />
            </button>

            <button
              onClick={() => {
                setSuccess("");
                setShowForm(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
            >
              <FiUserPlus />
              Add User
            </button>

          </div>
        )}

      </div>

      {/* Success Message */}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {success}
        </div>
      )}

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Add User Form */}

      {showForm ? (
        <UserForm
          onClose={() => setShowForm(false)}
          onCreated={handleCreated}
        />
      ) : (
        <>

          {/* Statistics */}

          <div className="grid gap-4 sm:grid-cols-3">

            {stats.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >

                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${item.color}`}
                >
                  <item.icon size={22} />
                </div>

                <p className="text-3xl font-bold text-slate-900">
                  {loading || error ? "--" : item.value}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {item.label}
                </p>

              </article>
            ))}

          </div>

          {/* User Table */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

            {/* Filters */}

            <div className="flex flex-wrap gap-3 border-b border-slate-200 p-4">

              <div className="relative min-w-48 flex-1">

                <FiSearch className="absolute left-4 top-4 text-slate-400" />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search name, email or UID..."
                  aria-label="Search users"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500"
                />

              </div>

              <select
                value={role}
                onChange={(event) =>
                  setRole(event.target.value)
                }
                aria-label="Filter by role"
                className={selectClass}
              >
                <option value="all">All Roles</option>
                <option value="owner">Owner</option>
                <option value="admin">Administrator</option>
                <option value="editor">Editor</option>
              </select>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value)
                }
                aria-label="Filter by status"
                className={selectClass}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="disabled">Disabled</option>
              </select>

            </div>

            {loading ? (
              <p
                role="status"
                className="p-12 text-center text-sm text-slate-500"
              >
                Loading users...
              </p>
            ) : error ? (
              <p className="p-12 text-center text-sm text-slate-500">
                Unable to load users. Please refresh.
              </p>
            ) : filteredUsers.length === 0 ? (
              <div className="p-12 text-center">

                <FiUsers
                  size={36}
                  className="mx-auto mb-3 text-slate-300"
                />

                <p className="font-semibold text-slate-700">
                  No users found
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>

              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[650px] text-left text-sm">

                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Member</th>
                      <th className="px-5 py-4">Role</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {filteredUsers.map((user) => (
                      <tr
                        key={user.uid}
                        className="hover:bg-slate-50"
                      >

                        <td className="px-5 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-600">
                              {user.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-900">
                                {user.name || "Unnamed User"}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {user.email || "Email unavailable"}
                              </p>
                            </div>

                          </div>

                        </td>

                        <td className="px-5 py-4">

                          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "owner"
                              ? "bg-violet-100 text-violet-700"
                              : user.role === "admin"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-slate-100 text-slate-700"
                          }`}>

                            {user.role === "owner" && (
                              <FiShield />
                            )}

                            {getRoleLabel(user.role)}

                          </span>

                        </td>

                        <td className="px-5 py-4">

                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.active === true
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}>
                            {user.active === true
                              ? "Active"
                              : "Disabled"}
                          </span>

                        </td>

                        <td className="px-5 py-4">

                          <UserActions
                            user={user}
                            onUpdated={loadUsers}
                          />

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

            <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500">
              {loading || error
                ? "User count unavailable"
                : `Showing ${filteredUsers.length} of ${users.length} users`}
            </div>

          </div>

        </>
      )}

    </section>
  );
}
