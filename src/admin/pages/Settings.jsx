import ChangePassword from "../components/settings/ChangePassword";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiShield,
  FiKey,
  FiCopy,
  FiCheck,
  FiLogOut,
  FiRefreshCw,
} from "react-icons/fi";

import {
  sendEmailVerification,
  sendPasswordResetEmail,
  reload,
} from "firebase/auth";

import { auth } from "../config/firebase";
import { useAuth } from "../context/auth";

import {
  getRoleLabel,
  hasPermission,
  PERMISSIONS,
} from "../config/permissions";

const modules = [
  ["Dashboard", PERMISSIONS.DASHBOARD],
  ["Blog Posts", PERMISSIONS.BLOGS],
  ["Events", PERMISSIONS.EVENTS],
  ["Sign Languages", PERMISSIONS.LANGUAGES],
  ["Team Members", PERMISSIONS.TEAM],
  ["Community Links", PERMISSIONS.COMMUNITY],
  ["Media Library", PERMISSIONS.MEDIA],
  ["SEO Settings", PERMISSIONS.SEO],
  ["User Management", PERMISSIONS.USERS],
  ["Settings", PERMISSIONS.SETTINGS],
];

export default function Settings() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  const [verified, setVerified] = useState(
    auth.currentUser?.emailVerified === true
  );

  const email = auth.currentUser?.email || "";
  const uid = admin?.uid || "";

  async function runAction(action, callback) {
    if (busy) return;

    setBusy(action);
    setError("");
    setSuccess("");

    try {
      const message = await callback();

      if (message) {
        setSuccess(message);
      }
    } catch (err) {
      const messages = {
        "auth/too-many-requests":
          "Too many requests. Please try again later.",

        "auth/network-request-failed":
          "Network error. Check your connection.",

        "auth/requires-recent-login":
          "Please sign out and sign in again.",
      };

      setError(
        messages[err.code] ||
        err.message ||
        "Something went wrong."
      );
    } finally {
      setBusy("");
    }
  }

  function verifyEmail() {
    return runAction("verify", async () => {
      const user = auth.currentUser;

      if (!user) {
        throw new Error("Please sign in again.");
      }

      await sendEmailVerification(user);

      return "Verification email requested. Check your inbox.";
    });
  }

  function refreshVerification() {
    return runAction("refresh", async () => {
      const user = auth.currentUser;

      if (!user) {
        throw new Error("Please sign in again.");
      }

      await reload(user);

      setVerified(user.emailVerified);

      return user.emailVerified
        ? "Your email is verified."
        : "Email verification is still pending.";
    });
  }

  function resetPassword() {
    if (!window.confirm(
      "Request a password reset email for your account?"
    )) return;

    return runAction("reset", async () => {
      if (!email) {
        throw new Error("Account email unavailable.");
      }

      await sendPasswordResetEmail(auth, email);

      return "Password reset request submitted. Check your inbox.";
    });
  }

  async function copyUid() {
    try {
      await navigator.clipboard.writeText(uid);
      setCopied(true);
    } catch {
      setError("Unable to copy account ID.");
    }
  }

  function handleLogout() {
    if (!window.confirm(
      "Are you sure you want to sign out?"
    )) return;

    return runAction("logout", async () => {
      await logout();

      navigate("/login", {
        replace: true,
      });
    });
  }

  const cardClass =
    "rounded-2xl border border-slate-200 bg-white p-6";

  const buttonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50";

  return (
    <section className="space-y-6">

      <title>Settings | Deaf Community Admin</title>

      {/* Page Header */}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your personal account and security.
        </p>
      </div>

      {/* Messages */}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {success}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-2">

        {/* Personal Profile */}

        <article className={cardClass}>

          <div className="mb-6 flex items-center gap-2">
            <FiUser className="text-violet-600" />

            <h2 className="font-bold text-slate-900">
              Personal Profile
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-3xl font-bold text-violet-600">
              {admin?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="flex-1">

              <h3 className="text-xl font-bold text-slate-900">
                {admin?.name || "User"}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Deaf Community
              </p>

              <span className="mt-2 inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                {getRoleLabel(admin?.role)}
              </span>

            </div>

            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
              admin?.active
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}>
              {admin?.active ? "Active" : "Disabled"}
            </span>

          </div>

          <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Full Name
              </p>

              <p className="mt-2 font-medium text-slate-800">
                {admin?.name || "Unavailable"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Email Address
              </p>

              <p className="mt-2 break-all font-medium text-slate-800">
                {email || "Unavailable"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Account ID
              </p>

              <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-50 p-3">

                <code className="flex-1 break-all text-xs text-slate-600">
                  {uid}
                </code>

                <button
                  type="button"
                  onClick={copyUid}
                  disabled={!uid}
                  aria-label="Copy account ID"
                  className="rounded-lg p-2 text-violet-600 hover:bg-violet-100"
                >
                  {copied ? <FiCheck /> : <FiCopy />}
                </button>

              </div>
            </div>

          </div>

        </article>

        {/* Permissions */}

        <article className={cardClass}>

          <div className="mb-2 flex items-center gap-2">
            <FiShield className="text-violet-600" />

            <h2 className="font-bold text-slate-900">
              Role & Permissions
            </h2>
          </div>

          <p className="mb-5 text-sm text-slate-500">
            Your current workspace permissions.
          </p>

          <div className="divide-y divide-slate-100">

            {modules.map(([label, permission]) => {
              const allowed = hasPermission(
                admin,
                permission
              );

              return (
                <div
                  key={permission}
                  className="flex items-center justify-between gap-3 py-3"
                >

                  <span className="text-sm text-slate-700">
                    {label}
                  </span>

                  <span className={`text-xs font-semibold ${
                    allowed
                      ? "text-emerald-600"
                      : "text-slate-400"
                  }`}>
                    {allowed ? "Allowed" : "Restricted"}
                  </span>

                </div>
              );
            })}

          </div>

        </article>

      </div>

      {/* Account Security */}

      <article className={cardClass}>

        <div className="mb-6 flex items-center gap-2">
          <FiShield className="text-violet-600" />

          <h2 className="font-bold text-slate-900">
            Account Security
          </h2>
        </div>

        <div className="divide-y divide-slate-200">

          {/* Email Verification */}

          <div className="flex flex-wrap items-center gap-4 pb-6">

            <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
              <FiMail size={22} />
            </div>

            <div className="min-w-48 flex-1">

              <h3 className="text-sm font-semibold text-slate-900">
                Email Verification
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {verified
                  ? "Your email address is verified."
                  : "Your email address is not verified."}
              </p>

            </div>

            {!verified && (
              <button
                onClick={verifyEmail}
                disabled={Boolean(busy)}
                className={buttonClass}
              >
                {busy === "verify"
                  ? "Please wait..."
                  : "Verify Email"}
              </button>
            )}

            <button
              onClick={refreshVerification}
              disabled={Boolean(busy)}
              aria-label="Refresh verification status"
              className={buttonClass}
            >
              <FiRefreshCw
                className={
                  busy === "refresh"
                    ? "animate-spin"
                    : ""
                }
              />
              Refresh
            </button>

          </div>

          {/* Password Reset */}

          <div className="flex flex-wrap items-center gap-4 pt-6">

            <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
              <FiKey size={22} />
            </div>

            <div className="min-w-48 flex-1">

              <h3 className="text-sm font-semibold text-slate-900">
                Password Reset
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Request a secure password reset email.
              </p>

            </div>

            <button
              onClick={resetPassword}
              disabled={Boolean(busy)}
              className={buttonClass}
            >
              {busy === "reset"
                ? "Please wait..."
                : "Reset Password"}
            </button>

          </div>

        </div>

      </article>

      <ChangePassword />

      {/* Current Session */}

      <article className={cardClass}>

        <div className="flex flex-wrap items-center gap-4">

          <div className="rounded-xl bg-red-100 p-3 text-red-600">
            <FiLogOut size={22} />
          </div>

          <div className="flex-1">

            <h2 className="font-bold text-slate-900">
              Current Session
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Sign out of your current admin session.
            </p>

          </div>

          <button
            onClick={handleLogout}
            disabled={Boolean(busy)}
            className="rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
          >
            {busy === "logout"
              ? "Signing out..."
              : "Sign Out"}
          </button>

        </div>

      </article>

    </section>
  );
}
