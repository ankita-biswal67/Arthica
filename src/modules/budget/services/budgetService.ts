import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../../core/firebase/firebaseFirestore";
import { CategoryLimits, MonthlyBudgetDoc } from "../../../types/budget.types";
import { logFinancialEvent } from "../../finance/services/financialEventService";

/**
 * Path helper:
 * users/{uid}/monthlyBudgets/{YYYY-MM}
 */
const getMonthlyBudgetDocRef = (uid: string, monthId: string) => {
  return doc(db, "users", uid, "monthlyBudgets", monthId);
};

/**
 * 🔁 Real-time subscription to monthly budget
 */
export const subscribeToMonthlyBudget = (
  uid: string,
  monthId: string,
  callback: (data: MonthlyBudgetDoc | null) => void,
) => {
  const ref = getMonthlyBudgetDocRef(uid, monthId);

  return onSnapshot(ref, (snapshot) => {
    if (!snapshot.exists()) {
      callback(null);
      return;
    }

    const data = snapshot.data();

    callback({
      id: snapshot.id,
      monthId,
      totalLimit: data.totalLimit,
      categoryLimits: data.categoryLimits ?? {},
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  });
};

/**
 * Get monthly budget (one-time fetch)
 */
export const getMonthlyBudget = async (
  uid: string,
  monthId: string,
): Promise<MonthlyBudgetDoc | null> => {
  const ref = getMonthlyBudgetDocRef(uid, monthId);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) return null;

  const data = snapshot.data();

  return {
    id: snapshot.id,
    monthId,
    totalLimit: data.totalLimit,
    categoryLimits: data.categoryLimits ?? {},
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};

/**
 * Create monthly budget
 */
export const createMonthlyBudget = async (
  uid: string,
  monthId: string,
  totalLimit: number,
  categoryLimits: CategoryLimits = {},
): Promise<void> => {
  if (totalLimit < 0) {
    throw new Error("Total limit must be zero or greater.");
  }

  const totalCategorySum = Object.values(categoryLimits).reduce(
    (sum, value) => sum + (value || 0),
    0,
  );

  if (totalCategorySum > totalLimit) {
    throw new Error("Category limits cannot exceed total limit.");
  }

  const ref = getMonthlyBudgetDocRef(uid, monthId);

  await setDoc(ref, {
    monthId,
    totalLimit,
    categoryLimits,
    monthClosed: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "budget_created",
    monthId,
  });
};

/**
 * Update total + category limits
 */
export const updateMonthlyBudget = async (
  uid: string,
  monthId: string,
  totalLimit: number,
  categoryLimits: CategoryLimits,
): Promise<void> => {
  if (totalLimit < 0) {
    throw new Error("Total limit must be zero or greater.");
  }

  const totalCategorySum = Object.values(categoryLimits).reduce(
    (sum, value) => sum + (value || 0),
    0,
  );

  if (totalCategorySum > totalLimit) {
    throw new Error("Category limits cannot exceed total limit.");
  }

  const ref = getMonthlyBudgetDocRef(uid, monthId);

  await updateDoc(ref, {
    totalLimit,
    categoryLimits,
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "budget_updated",
    monthId,
  });
};

/**
 * Update only category limits
 */
export const updateCategoryLimits = async (
  uid: string,
  monthId: string,
  categoryLimits: CategoryLimits,
): Promise<void> => {
  const existingBudget = await getMonthlyBudget(uid, monthId);

  if (!existingBudget) {
    throw new Error("Monthly budget does not exist.");
  }

  const totalCategorySum = Object.values(categoryLimits).reduce(
    (sum, value) => sum + (value || 0),
    0,
  );

  if (totalCategorySum > existingBudget.totalLimit) {
    throw new Error("Category limits cannot exceed total limit.");
  }

  const ref = getMonthlyBudgetDocRef(uid, monthId);

  await updateDoc(ref, {
    categoryLimits,
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "budget_updated",
    monthId,
  });
};
