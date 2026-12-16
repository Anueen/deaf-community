import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  doc,
  getDocFromServer,
} from "firebase/firestore";

import { auth, db } from "../config/firebase";
import { isValidRole } from "../config/permissions";

export async function checkAdmin(user) {
  if (!user) return null;

  const snapshot = await getDocFromServer(
    doc(db, "admins", user.uid)
  );

  if (!snapshot.exists()) return null;

  const admin = snapshot.data();

  if (
    admin.active !== true ||
    !isValidRole(admin.role)
  ) {
    return null;
  }

  return {
    uid: user.uid,
    email: user.email,
    name: admin.name,
    role: admin.role,
    active: admin.active,
  };
}

export async function loginAdmin(email, password) {
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  try {
    const admin = await checkAdmin(credential.user);

    if (!admin) {
      throw new Error("Admin access denied.");
    }

    return admin;
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}

export function logoutAdmin() {
  return signOut(auth);
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
