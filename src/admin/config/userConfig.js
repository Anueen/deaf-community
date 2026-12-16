export const userRoles = [
  {
    value: "admin",
    label: "Administrator",
    description:
      "Manage all content and website settings.",
  },
  {
    value: "editor",
    label: "Editor",
    description:
      "Manage blogs, events and sign languages.",
  },
];

export const userStatuses = [
  {
    value: "all",
    label: "All Users",
  },
  {
    value: "active",
    label: "Active",
  },
  {
    value: "disabled",
    label: "Disabled",
  },
];

export const emptyUser = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "editor",
  active: true,
};

export function validateNewUser(form) {
  const errors = {};

  const name = String(form.name || "").trim();
  const email = String(form.email || "").trim();
  const password = String(form.password || "");

  if (!name || name.length > 100) {
    errors.name =
      "Enter a name between 1 and 100 characters.";
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254
  ) {
    errors.email =
      "Enter a valid email address.";
  }

  if (
    password.length < 12 ||
    password.length > 128
  ) {
    errors.password =
      "Password must contain 12 to 128 characters.";
  } else if (
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9\s]/.test(password)
  ) {
    errors.password =
      "Use uppercase, lowercase, numbers and symbols.";
  }

  if (password !== form.confirmPassword) {
    errors.confirmPassword =
      "Passwords do not match.";
  }

  if (!["admin", "editor"].includes(form.role)) {
    errors.role =
      "Select a valid user role.";
  }

  if (typeof form.active !== "boolean") {
    errors.active =
      "Select a valid account status.";
  }

  return errors;
}

export function getUserError(error) {
  const messages = {
    "auth/email-already-in-use":
      "This email address already has an account.",

    "auth/invalid-email":
      "Invalid email address.",

    "auth/weak-password":
      "Please choose a stronger password.",

    "auth/network-request-failed":
      "Network error. Please try again.",

    "auth/too-many-requests":
      "Too many requests. Please try again later.",

    "auth/operation-not-allowed":
      "Email/password account creation is unavailable.",

    "permission-denied":
      "You do not have permission to manage users.",

    "users/assignment-failed":
      "Account created, but CMS permission assignment could not be confirmed.",
  };

  return (
    messages[error?.code] ||
    error?.message ||
    "Something went wrong."
  );
}
