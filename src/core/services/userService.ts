import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { AppUser, UserMode } from "../../types/user";
import { db } from "../firebase/firebaseFirestore";

export const createUserDocument = async (uid: string, email: string | null) => {
  const userRef = doc(db, "users", uid);

  const userData = {
    uid,
    email,
    mode: null,
    onboardingCompleted: false,
    createdAt: serverTimestamp(),
  };

  await setDoc(userRef, userData);
};

export const getUserDocument = async (uid: string) => {
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) return null;

  return snapshot.data() as AppUser;
};

export const updateUserMode = async (uid: string, mode: UserMode) => {
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    mode,
  });
};

export const markOnboardingComplete = async (uid: string) => {
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    onboardingCompleted: true,
  });
};
