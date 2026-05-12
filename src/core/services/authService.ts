import {
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    reload,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    User,
} from "firebase/auth";
import { auth } from "../firebase/firebaseAuth";

export const signUp = async (email: string, password: string) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  if (userCredential.user) {
    await sendEmailVerification(userCredential.user);
  }

  return userCredential.user;
};

export const signIn = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return userCredential.user;
};

export const signOut = async () => {
  await firebaseSignOut(auth);
};

export const resendVerificationEmail = async (user: User) => {
  await sendEmailVerification(user);
};

export const reloadUser = async (user: User) => {
  await reload(user);
  return auth.currentUser;
};

export const getCurrentUser = () => {
  return auth.currentUser;
};

export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};
