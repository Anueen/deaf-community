import { useState } from "react";

import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiCircle,
} from "react-icons/fi";

import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";

import { auth } from "../../config/firebase";

const initialForm = {
  current: "",
  password: "",
  confirm: "",
};

export default function ChangePassword() {
  const [form, setForm] = useState(initialForm);
  const [visible, setVisible] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const requirements = [
    {
      label: "12 to 128 characters",
      valid:
        form.password.length >= 12 &&
        form.password.length <= 128,
    },
    {
      label: "Uppercase and lowercase letters",
      valid:
        /[A-Z]/.test(form.password) &&
        /[a-z]/.test(form.password),
    },
    {
      label: "At least one number",
      valid: /[0-9]/.test(form.password),
    },
    {
      label: "At least one special character",
      valid: /[^A-Za-z0-9\s]/.test(form.password),
    },
  ];

  const validPassword = requirements.every(
    (item) => item.valid
  );

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setError("");
    setSuccess("");

    const user = auth.currentUser;

    if (!user?.email) {
      setError("Please sign in again.");
      return;
    }

    if (!form.current) {
      setError("Enter your current password.");
      return;
    }

    if (!validPassword) {
      setError("Complete all password requirements.");
      return;
    }

    if (form.password !== form.confirm) {
      setError("New passwords do not match.");
      return;
    }

    if (form.current === form.password) {
      setError(
        "New password must differ from your current password."
      );
      return;
    }

    setSaving(true);

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        form.current
      );

      await reauthenticateWithCredential(
        user,
        credential
      );

      await updatePassword(user, form.password);

      setForm({ ...initialForm });
      setVisible({});

      setSuccess(
        "Password updated successfully."
      );

    } catch (err) {
      const messages = {
        "auth/wrong-password":
          "Current password is incorrect.",

        "auth/invalid-credential":
          "Current password is incorrect or credentials are invalid.",

        "auth/weak-password":
          "New password does not meet Firebase requirements.",

        "auth/password-does-not-meet-requirements":
          "New password does not meet Firebase requirements.",

        "auth/too-many-requests":
          "Too many attempts. Please try again later.",

        "auth/network-request-failed":
          "Network error. Check your connection.",

        "auth/requires-recent-login":
          "Please sign in again before changing your password.",

        "auth/user-token-expired":
          "Your session expired. Please sign in again.",
      };

      setError(
        messages[err.code] ||
        "Unable to update password. Please try again."
      );

    } finally {
      setSaving(false);
    }
  }

  const fields = [
    {
      name: "current",
      label: "Current Password",
      autocomplete: "current-password",
    },
    {
      name: "password",
      label: "New Password",
      autocomplete: "new-password",
    },
    {
      name: "confirm",
      label: "Confirm New Password",
      autocomplete: "new-password",
    },
  ];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
          <FiLock size={22} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">
            Change Password
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Update your account password securely.
          </p>
        </div>

      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-5"
      >

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            {success}
          </div>
        )}

        <fieldset
          disabled={saving}
          className="space-y-5"
        >

          {fields.map((field) => (
            <div key={field.name}>

              <label
                htmlFor={`password-${field.name}`}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                {field.label}
              </label>

              <div className="relative">

                <input
                  id={`password-${field.name}`}
                  type={
                    visible[field.name]
                      ? "text"
                      : "password"
                  }
                  value={form[field.name]}
                  onChange={(event) =>
                    updateField(
                      field.name,
                      event.target.value
                    )
                  }
                  autoComplete={field.autocomplete}
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-4 pr-12 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />

                <button
                  type="button"
                  aria-label={`${
                    visible[field.name]
                      ? "Hide"
                      : "Show"
                  } ${field.label}`}
                  onClick={() =>
                    setVisible((previous) => ({
                      ...previous,
                      [field.name]:
                        !previous[field.name],
                    }))
                  }
                  className="absolute inset-y-0 right-0 px-4 text-slate-500"
                >
                  {visible[field.name]
                    ? <FiEyeOff />
                    : <FiEye />}
                </button>

              </div>

            </div>
          ))}

          <div className="space-y-2 rounded-xl bg-slate-50 p-4">

            <p className="mb-3 text-sm font-semibold text-slate-700">
              Password Requirements
            </p>

            {requirements.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 text-xs ${
                  item.valid
                    ? "text-emerald-600"
                    : "text-slate-500"
                }`}
              >
                {item.valid
                  ? <FiCheckCircle />
                  : <FiCircle />}

                {item.label}
              </div>
            ))}

          </div>

        </fieldset>

        <div className="flex flex-wrap justify-end gap-3">

          <button
            type="button"
            disabled={saving}
            onClick={() => {
              setForm({ ...initialForm });
              setVisible({});
              setError("");
              setSuccess("");
            }}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 disabled:opacity-50"
          >
            Clear
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {saving
              ? "Updating Password..."
              : "Update Password"}
          </button>

        </div>

      </form>

    </article>
  );
}
