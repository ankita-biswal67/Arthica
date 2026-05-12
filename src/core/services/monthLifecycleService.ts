// src/core/services/monthLifecycleService.ts

import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

import { generateMonthKey } from "../../modules/transactions/services/transactionService";
import { db } from "../firebase/firebaseFirestore";

/**
 * Utility: Get previous month key
 */
const getPreviousMonthKey = (currentKey: string): string => {
  const [yearStr, monthStr] = currentKey.split("-");
  let year = parseInt(yearStr, 10);
  let month = parseInt(monthStr, 10);

  month -= 1;

  if (month === 0) {
    month = 12;
    year -= 1;
  }

  return `${year}-${String(month).padStart(2, "0")}`;
};

/**
 * 🔥 Runs once when month changes
 */
export const runMonthLifecycleCheck = async (uid: string): Promise<void> => {
  const currentMonth = generateMonthKey(new Date());
  const previousMonth = getPreviousMonthKey(currentMonth);

  const lifecycleRef = doc(db, "users", uid, "savings", "lifecycle");
  const previousBudgetRef = doc(
    db,
    "users",
    uid,
    "monthlyBudgets",
    previousMonth,
  );

  const lifecycleSnap = await getDoc(lifecycleRef);
  const previousBudgetSnap = await getDoc(previousBudgetRef);

  const lastProcessedMonth = lifecycleSnap.exists()
    ? lifecycleSnap.data().lastProcessedMonth
    : null;

  // Already processed → exit
  if (lastProcessedMonth === previousMonth) {
    return;
  }

  // No previous budget → just mark processed
  if (!previousBudgetSnap.exists()) {
    await setDoc(
      lifecycleRef,
      {
        lastProcessedMonth: previousMonth,
      },
      { merge: true },
    );
    return;
  }

  const previousBudget = previousBudgetSnap.data();

  const totalLimit = previousBudget.totalLimit ?? 0;
  const totalSpent = previousBudget.totalSpent ?? 0;

  const surplus = totalLimit - totalSpent;

  if (surplus > 0) {
    await setDoc(
      lifecycleRef,
      {
        lastProcessedMonth: previousMonth,
        pendingSurplus: surplus,
        pendingMonth: previousMonth,
      },
      { merge: true },
    );
  } else {
    await setDoc(
      lifecycleRef,
      {
        lastProcessedMonth: previousMonth,
      },
      { merge: true },
    );
  }
};

/**
 * 🔥 User confirms surplus allocation
 */
export const confirmSurplusAllocation = async (uid: string): Promise<void> => {
  const lifecycleRef = doc(db, "users", uid, "savings", "lifecycle");
  const savingsRef = doc(db, "users", uid, "savings", "main");

  const lifecycleSnap = await getDoc(lifecycleRef);

  if (!lifecycleSnap.exists()) return;

  const pendingSurplus = lifecycleSnap.data().pendingSurplus ?? 0;

  if (pendingSurplus <= 0) return;

  const savingsSnap = await getDoc(savingsRef);

  const currentBalance = savingsSnap.exists()
    ? (savingsSnap.data().balance ?? 0)
    : 0;

  await setDoc(
    savingsRef,
    {
      balance: currentBalance + pendingSurplus,
    },
    { merge: true },
  );

  await updateDoc(lifecycleRef, {
    pendingSurplus: 0,
  });
};
