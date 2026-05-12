import {
    doc,
    getDoc,
    increment,
    serverTimestamp,
    setDoc,
    updateDoc,
} from "firebase/firestore";
import { db } from "../../../core/firebase/firebaseFirestore";
import { SavingsMetaDoc } from "../../../types/savings.types";

/**
 * Path helper:
 * users/{uid}/meta/finance
 */
const getSavingsDocRef = (uid: string) => {
  return doc(db, "users", uid, "meta", "finance");
};

/**
 * Initialize savings document if it does not exist.
 * This should be called safely during first savings interaction.
 */
export const initializeSavings = async (uid: string): Promise<void> => {
  const ref = getSavingsDocRef(uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    await setDoc(ref, {
      savingsBalance: 0,
      updatedAt: serverTimestamp(),
    });
  }
};

/**
 * Get current savings balance.
 */
export const getSavingsBalance = async (uid: string): Promise<number> => {
  const ref = getSavingsDocRef(uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return 0;
  }

  const data = snapshot.data() as SavingsMetaDoc;
  return data.savingsBalance ?? 0;
};

/**
 * Increase savings balance.
 */
export const incrementSavings = async (
  uid: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Increment amount must be greater than zero.");
  }

  const ref = getSavingsDocRef(uid);
  await initializeSavings(uid);

  await updateDoc(ref, {
    savingsBalance: increment(amount),
    updatedAt: serverTimestamp(),
  });
};

/**
 * Decrease savings balance.
 * Hard-block if insufficient funds.
 */
export const decrementSavings = async (
  uid: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Decrement amount must be greater than zero.");
  }

  const ref = getSavingsDocRef(uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    throw new Error("Savings not initialized.");
  }

  const currentBalance =
    (snapshot.data() as SavingsMetaDoc).savingsBalance ?? 0;

  if (currentBalance < amount) {
    throw new Error("Insufficient savings balance.");
  }

  await updateDoc(ref, {
    savingsBalance: increment(-amount),
    updatedAt: serverTimestamp(),
  });
};
