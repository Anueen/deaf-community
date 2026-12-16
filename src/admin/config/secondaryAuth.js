import {
  initializeApp,
  deleteApp,
} from "firebase/app";

import {
  initializeAuth,
  inMemoryPersistence,
  createUserWithEmailAndPassword,
  signOut,

} from "firebase/auth";

import { auth } from "./firebase";

export async function withNewAuthUser(
  email,
  password,
  assignPermissions
) {
  const appName =
    `user-creation-${crypto.randomUUID()}`;

  const secondaryApp = initializeApp(
    auth.app.options,
    appName
  );

  let secondaryAuth;
  let createdUser;

  try {
    secondaryAuth = initializeAuth(
      secondaryApp,
      {
        persistence: inMemoryPersistence,
      }
    );

    const credential =
      await createUserWithEmailAndPassword(
        secondaryAuth,
        email.trim(),
        password
      );

    createdUser = credential.user;

    const account = {
      uid: createdUser.uid,
      email: createdUser.email,
    };

    try {
      await assignPermissions(account);
    } catch (error) {
      // Do not delete the identity automatically:
      // the Firestore write outcome may be uncertain.

      const failure = new Error(
        "Authentication account created, but CMS access could not be confirmed."
      );

      failure.code = "users/assignment-failed";
      failure.uid = account.uid;
      failure.email = account.email;
      failure.cause = error;

      throw failure;
    }

    return account;

  } finally {
    if (secondaryAuth) {
      await signOut(secondaryAuth).catch(() => {});
    }

    await deleteApp(secondaryApp).catch(() => {});
  }
}
