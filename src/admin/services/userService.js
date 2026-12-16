import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import {
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth, db } from "../config/firebase";
import { isOwner } from "../config/permissions";
import { withNewAuthUser } from "../config/secondaryAuth";
import { validateNewUser } from "../config/userConfig";

const usersCollection = collection(db, "admins");

async function requireOwner() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in again.");
  }

  const snapshot = await getDocFromServer(
    doc(usersCollection, user.uid)
  );

  if (
    !snapshot.exists() ||
    !isOwner(snapshot.data())
  ) {
    throw new Error("Owner access required.");
  }

  return user;
}

function validateRole(role) {
  if (!["admin", "editor"].includes(role)) {
    throw new Error("Invalid user role.");
  }
}

function validateName(value) {
  const name = String(value || "").trim();

  if (!name || name.length > 100) {
    throw new Error("Invalid user name.");
  }

  return name;
}

// READ USERS

export async function getUsers() {
  const owner = await requireOwner();

  const snapshot = await getDocsFromServer(
    usersCollection
  );

  return snapshot.docs
    .map((document) => {
      const data = document.data();

      return {
        ...data,
        uid: document.id,
        email:
          document.id === owner.uid
            ? owner.email
            : data.email || "",
      };
    })
    .sort((a, b) => {
      if (a.role === "owner") return -1;
      if (b.role === "owner") return 1;

      return (a.name || "").localeCompare(
        b.name || ""
      );
    });
}

// ASSIGN NEW ACCOUNT PERMISSIONS

async function assignUserPermissions(account, form) {
  const owner = await requireOwner();

  if (account.uid === owner.uid) {
    throw new Error("Cannot modify Owner access.");
  }

  const reference = doc(
    usersCollection,
    account.uid
  );

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(reference);

    if (snapshot.exists()) {
      throw new Error("User permissions already exist.");
    }

    transaction.set(reference, {
      name: validateName(form.name),
      email: account.email,
      role: form.role,
      active: form.active,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
}

// CREATE REAL USER

export async function createManagedUser(form) {
  await requireOwner();

  const errors = validateNewUser(form);

  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }

  return withNewAuthUser(
    form.email.trim(),
    form.password,
    async (account) => {
      await assignUserPermissions(account, form);
    }
  );
}

// UPDATE USER DETAILS

export async function updateManagedUser(uid, changes) {
  const owner = await requireOwner();

  if (!uid || uid === owner.uid) {
    throw new Error("Owner account is protected.");
  }

  const reference = doc(usersCollection, uid);

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(reference);

    if (!snapshot.exists()) {
      throw new Error("User not found.");
    }

    const current = snapshot.data();

    if (current.role === "owner") {
      throw new Error("Owner account is protected.");
    }

    if (!current.email || !current.createdAt) {
      throw new Error(
        "Legacy user requires account migration."
      );
    }

    const name = validateName(
      changes.name ?? current.name
    );

    const role = changes.role ?? current.role;
    const active = changes.active ?? current.active;

    validateRole(role);

    if (typeof active !== "boolean") {
      throw new Error("Invalid account status.");
    }

    transaction.update(reference, {
      name,
      role,
      active,
      updatedAt: serverTimestamp(),
    });
  });
}

// ENABLE OR DISABLE CMS ACCESS

export async function setUserActive(uid, active) {
  if (typeof active !== "boolean") {
    throw new Error("Invalid account status.");
  }

  return updateManagedUser(uid, { active });
}

// CHANGE USER ROLE

export async function changeUserRole(uid, role) {
  validateRole(role);

  return updateManagedUser(uid, { role });
}

// SEND PASSWORD RESET EMAIL

export async function resetUserPassword(uid) {
  const owner = await requireOwner();

  if (!uid || uid === owner.uid) {
    throw new Error(
      "Use account settings to reset your own password."
    );
  }

  const snapshot = await getDocFromServer(
    doc(usersCollection, uid)
  );

  if (!snapshot.exists()) {
    throw new Error("User not found.");
  }

  const user = snapshot.data();

  if (user.role === "owner") {
    throw new Error("Owner account is protected.");
  }

  if (!user.email) {
    throw new Error("User email is unavailable.");
  }

  await sendPasswordResetEmail(
    auth,
    user.email
  );
}

export async function recoverManagedUser(account, form) {
  await requireOwner();

  if (!account?.uid || !account?.email) {
    throw new Error("Account recovery details are missing.");
  }

  validateName(form.name);
  validateRole(form.role);

  if (typeof form.active !== "boolean") {
    throw new Error("Invalid account status.");
  }

  const reference = doc(
    usersCollection,
    account.uid
  );

  const snapshot = await getDocFromServer(reference);

  if (snapshot.exists()) {
    const existing = snapshot.data();

    if (
      existing.email === account.email &&
      existing.role === form.role &&
      existing.name === form.name.trim() &&
      existing.active === form.active
    ) {
      return account;
    }

    throw new Error(
      "Existing permissions differ. Review the account in User Management."
    );
  }

  await assignUserPermissions(account, form);

  return account;
}
