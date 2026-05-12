import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../../../core/firebase/firebaseFirestore";
import {
  CreateLiabilityPayload,
  LiabilityDoc,
} from "../../../types/liability.types";
import { logFinancialEvent } from "../../finance/services/financialEventService";
import { decrementSavings } from "../../savings/services/savingsService";

/**
 * Path Helpers
 */
const getLiabilitiesCollectionRef = (uid: string) =>
  collection(db, "users", uid, "liabilities");

const getLiabilityDocRef = (uid: string, liabilityId: string) =>
  doc(db, "users", uid, "liabilities", liabilityId);

/**
 * Fetch all liabilities
 */
export const getLiabilities = async (uid: string): Promise<LiabilityDoc[]> => {
  const snapshot = await getDocs(getLiabilitiesCollectionRef(uid));

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();

    return {
      id: docSnap.id,
      ...data,
      dueDate: data.dueDate?.toDate?.() ?? null,
    } as LiabilityDoc;
  });
};

/**
 * Create liability
 */
export const createLiability = async (
  uid: string,
  payload: CreateLiabilityPayload,
): Promise<void> => {
  const liabilityRef = doc(getLiabilitiesCollectionRef(uid));

  await setDoc(liabilityRef, {
    name: payload.name,
    amount: payload.amount,            // remaining
    originalAmount: payload.amount,    // fixed principal
    interestRate: payload.interestRate,
    dueDate: payload.dueDate,
    status: "active",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "liability_created",
    referenceId: liabilityRef.id,
    amount: payload.amount,
  });
};

/**
 * Update liability fields
 */
export const updateLiability = async (
  uid: string,
  liabilityId: string,
  updates: Partial<
    Pick<LiabilityDoc, "name" | "amount" | "interestRate" | "dueDate">
  >,
): Promise<void> => {
  const liabilityRef = getLiabilityDocRef(uid, liabilityId);

  await updateDoc(liabilityRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Delete liability
 */
export const deleteLiability = async (
  uid: string,
  liabilityId: string,
): Promise<void> => {
  await deleteDoc(getLiabilityDocRef(uid, liabilityId));
};

/**
 * Allocate savings to liability
 * - Decrease savings first (hard block)
 * - Reduce liability amount
 * - Auto-close if amount <= 0
 * - Log events
 */
export const allocateSavingsToLiability = async (
  uid: string,
  liabilityId: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  // 1️⃣ Hard-block savings first
  await decrementSavings(uid, amount);

  // 2️⃣ Fetch liability
  const liabilityRef = getLiabilityDocRef(uid, liabilityId);
  const snapshot = await getDoc(liabilityRef);

  if (!snapshot.exists()) {
    throw new Error("Liability not found.");
  }

  const liability = snapshot.data() as LiabilityDoc;

  const newAmount = liability.amount - amount;
  const isClosed = newAmount <= 0;

  await updateDoc(liabilityRef, {
    amount: newAmount > 0 ? newAmount : 0,
    status: isClosed ? "closed" : "active",
    updatedAt: serverTimestamp(),
  });

  // 3️⃣ Log payment event
  await logFinancialEvent({
    uid,
    type: "liability_payment",
    referenceId: liabilityId,
    amount,
  });

  // 4️⃣ Log closure event separately (if closed)
  if (isClosed) {
    await logFinancialEvent({
      uid,
      type: "liability_closed",
      referenceId: liabilityId,
    });
  }
};

export const payLiabilityManually = async (
  uid: string,
  liabilityId: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  const liabilityRef = getLiabilityDocRef(uid, liabilityId);
  const snapshot = await getDoc(liabilityRef);

  if (!snapshot.exists()) {
    throw new Error("Liability not found.");
  }

  const liability = snapshot.data() as LiabilityDoc;

  const newAmount = liability.amount - amount;
  const isClosed = newAmount <= 0;

  await updateDoc(liabilityRef, {
    amount: newAmount > 0 ? newAmount : 0,
    status: isClosed ? "closed" : "active",
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "liability_payment",
    referenceId: liabilityId,
    amount,
  });

  if (isClosed) {
    await logFinancialEvent({
      uid,
      type: "liability_closed",
      referenceId: liabilityId,
    });
  }
};

export const listenToLiabilities = (
  uid: string,
  callback: (liabilities: LiabilityDoc[]) => void,
) => {
  const ref = collection(db, "users", uid, "liabilities");

  return onSnapshot(ref, (snapshot) => {
  const data = snapshot.docs.map((docSnap) => {
    const raw = docSnap.data();

    return {
      id: docSnap.id,
      ...raw,
      originalAmount: raw.originalAmount ?? raw.amount,
      dueDate: raw.dueDate?.toDate?.() ?? null,
    } as LiabilityDoc;
  });

  callback(data);
});
};