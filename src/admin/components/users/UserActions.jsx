import { useState } from "react";

import {
  FiEdit2,
  FiUserCheck,
  FiUserX,
  FiKey,
  FiX,
  FiLock,
} from "react-icons/fi";

import {
  updateManagedUser,
  setUserActive,
  resetUserPassword,
} from "../../services/userService";

import {
  getUserError,
  userRoles,
} from "../../config/userConfig";

export default function UserActions({
  user,
  onUpdated,
}) {
  const [action, setAction] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: user.name || "",
    role: user.role,
    active: user.active === true,
  });

  function openAction(type) {
    setError("");
    setSuccess("");

    setForm({
      name: user.name || "",
      role: user.role,
      active: user.active === true,
    });

    setAction(type);
  }

  function closeAction() {
    if (saving) return;

    setAction("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setError("");

    let message = "";

    try {
      if (action === "edit") {
        await updateManagedUser(user.uid, form);
        message = "User updated successfully.";
      }

      if (action === "status") {
        const active = !user.active;

        await setUserActive(user.uid, active);

        message = active
          ? "CMS access enabled."
          : "CMS access disabled.";
      }

      if (action === "reset") {
        await resetUserPassword(user.uid);

        message =
          "Password reset request submitted to Firebase.";
      }

      setAction("");
      setSuccess(message);

    } catch (err) {
      setError(getUserError(err));
      setSaving(false);
      return;
    }

    setSaving(false);

    if (action !== "reset") {
      await onUpdated?.();
    }
  }

  const buttonClass =
    "rounded-lg p-2 transition hover:bg-slate-100";

  const inputClass =
    "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500";

  if (user.role === "owner") {
    return (
      <span className="flex items-center gap-2 text-xs text-slate-500">
        <FiLock />
        Protected
      </span>
    );
  }

  return (
    <div>

      <div className="flex items-center gap-1">

        <button
          type="button"
          title="Edit user"
          aria-label={`Edit ${user.name}`}
          onClick={() => openAction("edit")}
          className={`${buttonClass} text-violet-600`}
        >
          <FiEdit2 size={17} />
        </button>

        <button
          type="button"
          title={
            user.active
              ? "Disable access"
              : "Enable access"
          }
          aria-label={
            user.active
              ? `Disable ${user.name}`
              : `Enable ${user.name}`
          }
          onClick={() => openAction("status")}
          className={`${buttonClass} ${
            user.active
              ? "text-red-600"
              : "text-emerald-600"
          }`}
        >
          {user.active
            ? <FiUserX size={18} />
            : <FiUserCheck size={18} />}
        </button>

        <button
          type="button"
          title="Reset password"
          aria-label={`Reset password for ${user.name}`}
          onClick={() => openAction("reset")}
          disabled={!user.email}
          className={`${buttonClass} text-slate-600 disabled:opacity-40`}
        >
          <FiKey size={17} />
        </button>

      </div>

      {success && (
        <p
          role="status"
          className="mt-2 text-xs text-emerald-600"
        >
          {success}
        </p>
      )}

      {action && (
        <ActionDialog
          onClose={closeAction}
          saving={saving}
        >

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="flex items-start justify-between gap-4">

              <div>
                <h2
                  id="user-action-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {action === "edit" && "Edit User"}
                  {action === "status" &&
                    (user.active
                      ? "Disable User"
                      : "Enable User")}
                  {action === "reset" &&
                    "Reset Password"}
                </h2>

                <p className="mt-1 break-all text-sm text-slate-500">
                  {user.email || user.name}
                </p>
              </div>

              <button
                type="button"
                onClick={closeAction}
                disabled={saving}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <FiX size={20} />
              </button>

            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <fieldset
              disabled={saving}
              className="space-y-4"
            >

              {action === "edit" && (
                <>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">
                      Full Name
                    </span>

                    <input
                      value={form.name}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          name: event.target.value,
                        })
                      }
                      required
                      maxLength={100}
                      className={inputClass}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">
                      Role
                    </span>

                    <select
                      value={form.role}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          role: event.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      {userRoles.map((role) => (
                        <option
                          key={role.value}
                          value={role.value}
                        >
                          {role.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">

                    <input
                      type="checkbox"
                      checked={form.active}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          active: event.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-violet-600"
                    />

                    <span className="text-sm font-medium">
                      Account active
                    </span>

                  </label>

                </>
              )}

              {action === "status" && (
                <div className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">

                  {user.active ? (
                    <>
                      Disable CMS access for
                      {" "}<strong>{user.name}</strong>?
                      This user will no longer be authorized
                      to access protected CMS data.
                    </>
                  ) : (
                    <>
                      Restore CMS access for
                      {" "}<strong>{user.name}</strong>?
                      Their existing role will be retained.
                    </>
                  )}

                </div>
              )}

              {action === "reset" && (
                <div className="rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                  Request a password reset email for
                  {" "}<strong>{user.email}</strong>.

                  Their current password will not change
                  until they complete the reset process.
                </div>
              )}

            </fieldset>

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4">

              <button
                type="button"
                onClick={closeAction}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className={`rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-50 ${
                  action === "status" && user.active
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-violet-600 hover:bg-violet-700"
                }`}
              >
                {saving
                  ? "Please wait..."
                  : action === "edit"
                    ? "Save Changes"
                    : action === "reset"
                      ? "Send Reset Email"
                      : user.active
                        ? "Disable User"
                        : "Enable User"}
              </button>

            </div>

          </form>

        </ActionDialog>
      )}

    </div>
  );
}

function ActionDialog({
  children,
  onClose,
  saving,
}) {
  return (
    <dialog
      ref={(element) => {
        if (element && !element.open) {
          element.showModal();
        }
      }}
      aria-labelledby="user-action-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!saving) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
    >
      {children}
    </dialog>
  );
}
