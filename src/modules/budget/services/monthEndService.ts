import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";

import { db } from "../../../core/firebase/firebaseFirestore";
import { logFinancialEvent } from "../../finance/services/financialEventService";
import { allocateSavingsToGoal } from "../../goals/services/goalService";
import { incrementSavings } from "../../savings/services/savingsService";
import { getMonthlyBudget } from "./budgetService";

/**
 * Utility: Get previous monthId
 */
export const getPreviousMonthId = (currentMonthId: string) => {
  const [yearStr, monthStr] = currentMonthId.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);

  const prevDate = new Date(year, month - 2); // month index fix
  const prevYear = prevDate.getFullYear();
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, "0");

  return `${prevYear}-${prevMonth}`;
};

/**
 * Check if month-end allocation is required
 */
export const checkMonthEndRequired = async (
  uid: string,
  currentMonthId: string,
): Promise<{ surplus: number; previousMonthId: string } | null> => {
  const previousMonthId = getPreviousMonthId(currentMonthId);

  const previousBudget = await getMonthlyBudget(uid, previousMonthId);

  if (!previousBudget) return null;

  const budgetRef = doc(db, "users", uid, "monthlyBudgets", previousMonthId);

  const snapshot = await getDoc(budgetRef);
  const data = snapshot.data();

  if (!data) return null;

  if (data.monthClosed === true) return null;

  const totalLimit = data.totalLimit ?? 0;
  const spent = data.totalSpent ?? 0; // IMPORTANT: We don’t store this
  // Since spent not stored, we recompute outside before calling this function

  return {
    surplus: 0, // Will be injected from computation layer
    previousMonthId,
  };
};

/**
 * Process allocation
 */
export const processMonthEndAllocation = async (
  uid: string,
  previousMonthId: string,
  surplus: number,
  goalAllocations: { goalId: string; amount: number }[],
): Promise<void> => {
  if (surplus <= 0) return;

  let allocatedTotal = 0;

  // 1️⃣ Allocate to goals
  for (const allocation of goalAllocations) {
    if (allocation.amount <= 0) continue;

    await allocateSavingsToGoal(uid, allocation.goalId, allocation.amount);
    allocatedTotal += allocation.amount;
  }

  // 2️⃣ Remaining → savings
  const remaining = surplus - allocatedTotal;

  if (remaining > 0) {
    await incrementSavings(uid, remaining);

    await logFinancialEvent({
      uid,
      type: "savings_added",
      amount: remaining,
      monthId: previousMonthId,
    });
  }

  // 3️⃣ Mark month as closed
  const budgetRef = doc(db, "users", uid, "monthlyBudgets", previousMonthId);

  await updateDoc(budgetRef, {
    monthClosed: true,
    closedAt: serverTimestamp(),
  });
};
