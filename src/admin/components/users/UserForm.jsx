import { useState } from "react";

import {
  FiUserPlus,
  FiEye,
  FiEyeOff,
  FiX,
  FiAlertCircle,
} from "react-icons/fi";

import {
  emptyUser,
  userRoles,
  validateNewUser,
  getUserError,
} from "../../config/userConfig";

import {
  createManagedUser,
  recoverManagedUser,
} from "../../services/userService";

const inputClass =
  "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-100";

export default function UserForm({
  onClose,
  onCreated,
}) {
  const [form, setForm] = useState({
    ...emptyUser,
  });

  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [partialAccount, setPartialAccount] = useState(null);

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving || partialAccount) return;

    const validation = validateNewUser(form);

    setErrors(validation);
    setError("");

    if (Object.keys(validation).length > 0) {
      return;
    }

    setSaving(true);

    let account;

    try {
      account = await createManagedUser(form);
    } catch (err) {
      setError(getUserError(err));

      if (err.code === "users/assignment-failed") {
        setPartialAccount({
          uid: err.uid,
          email: err.email,
        });

        setForm((previous) => ({
          ...previous,
          password: "",
          confirmPassword: "",
        }));
      }

      setSaving(false);
      return;
    }

    setForm({ ...emptyUser });
    setSaving(false);

    onCreated?.(account);
  }

  async function handleRecovery() {
    if (saving || !partialAccount) return;

    setSaving(true);
    setError("");

    let account;

    try {
      account = await recoverManagedUser(
        partialAccount,
        form
      );
    } catch (err) {
      setError(getUserError(err));
      setSaving(false);
      return;
    }

    setPartialAccount(null);
    setForm({ ...emptyUser });
    setSaving(false);

    onCreated?.(account);
  }

  function fieldError(name) {
    return errors[name] ? (
      <p className="mt-1 text-xs text-red-600">
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <section
      aria-labelledby="add-user-title"
      className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-sm"
    >

      {/* Header */}

      <div className="flex items-center gap-3 border-b border-slate-200 p-6">

        <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
          <FiUserPlus size={24} />
        </div>

        <div className="flex-1">
          <h2
            id="add-user-title"
            className="text-xl font-bold text-slate-900"
          >
            Add New User
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Create a team account and assign permissions.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          aria-label="Close user form"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <FiX size={22} />
        </button>

      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 p-6"
      >

        {/* Error Message */}

        {error && (
          <div
            role="alert"
            className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <FiAlertCircle className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Partial Account Recovery */}

        {partialAccount && (
          <div
            role="alert"
            className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <p className="font-semibold">
              Account requires recovery
            </p>

            <p>Email: {partialAccount.email}</p>

            <p className="break-all">
              UID: {partialAccount.uid}
            </p>

            <p>
              Do not create this account again.
              Retry permission assignment below.
            </p>

            <button
              type="button"
              onClick={handleRecovery}
              disabled={saving}
              className="mt-3 rounded-xl bg-amber-600 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
            >
              {saving
                ? "Recovering..."
                : "Retry Permission Assignment"}
            </button>
          </div>
        )}

        <fieldset
          disabled={saving || Boolean(partialAccount)}
          className="space-y-5"
        >

          {/* Full Name */}

          <div>
            <label
              htmlFor="user-name"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Full Name *
            </label>

            <input
              id="user-name"
              value={form.name}
              onChange={(event) =>
                updateField("name", event.target.value)
              }
              placeholder="Enter full name"
              autoComplete="off"
              maxLength={100}
              required
              aria-invalid={Boolean(errors.name)}
              className={inputClass}
            />

            {fieldError("name")}
          </div>

          {/* Email */}

          <div>
            <label
              htmlFor="user-email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email Address *
            </label>

            <input
              id="user-email"
              type="email"
              value={form.email}
              onChange={(event) =>
                updateField("email", event.target.value)
              }
              placeholder="name@example.com"
              autoComplete="off"
              maxLength={254}
              required
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
            />

            {fieldError("email")}
          </div>

          {/* Password */}

          <div>
            <label
              htmlFor="user-password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Temporary Password *
            </label>

            <div className="relative">

              <input
                id="user-password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(event) =>
                  updateField("password", event.target.value)
                }
                placeholder="Enter secure password"
                autoComplete="new-password"
                maxLength={128}
                required
                aria-invalid={Boolean(errors.password)}
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="absolute inset-y-0 right-0 px-4 text-slate-500"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>

            </div>

            <p className="mt-2 text-xs text-slate-500">
              Use at least 12 characters with uppercase,
              lowercase, numbers and symbols.
            </p>

            {fieldError("password")}
          </div>

          {/* Confirm Password */}

          <div>
            <label
              htmlFor="user-confirm-password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Confirm Password *
            </label>

            <div className="relative">

              <input
                id="user-confirm-password"
                type={showConfirm ? "text" : "password"}
                value={form.confirmPassword}
                onChange={(event) =>
                  updateField(
                    "confirmPassword",
                    event.target.value
                  )
                }
                placeholder="Confirm password"
                autoComplete="new-password"
                maxLength={128}
                required
                aria-invalid={Boolean(errors.confirmPassword)}
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={
                  showConfirm
                    ? "Hide confirmation password"
                    : "Show confirmation password"
                }
                className="absolute inset-y-0 right-0 px-4 text-slate-500"
              >
                {showConfirm ? <FiEyeOff /> : <FiEye />}
              </button>

            </div>

            {fieldError("confirmPassword")}
          </div>

          {/* Role Selection */}

          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-slate-700">
              Assign Role *
            </legend>

            <div className="grid gap-3 sm:grid-cols-2">

              {userRoles.map((role) => (
                <label
                  key={role.value}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    form.role === role.value
                      ? "border-violet-500 bg-violet-50"
                      : "border-slate-200 hover:border-violet-300"
                  }`}
                >

                  <div className="flex items-center gap-2">

                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={form.role === role.value}
                      onChange={() =>
                        updateField("role", role.value)
                      }
                      className="accent-violet-600"
                    />

                    <span className="text-sm font-semibold">
                      {role.label}
                    </span>

                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {role.description}
                  </p>

                </label>
              ))}

            </div>

            {fieldError("role")}
          </fieldset>

          {/* Account Status */}

          <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">

            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) =>
                updateField("active", event.target.checked)
              }
              className="mt-1 h-4 w-4 accent-violet-600"
            />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Enable account immediately
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Allow this user to access the admin workspace.
              </p>
            </div>

          </label>

        </fieldset>

        {/* Footer */}

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving || Boolean(partialAccount)}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            <FiUserPlus />

            {saving ? "Creating User..." : "Create User"}
          </button>

        </div>

      </form>

    </section>
  );
}
