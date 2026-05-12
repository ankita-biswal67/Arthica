// src/modules/dashboard/services/dashboardService.ts

import {
    collection,
    onSnapshot,
    query,
    Unsubscribe,
    where,
} from "firebase/firestore";
import { db } from "../../../core/firebase/firebaseFirestore";

import {
    CategoryBreakdownItem,
    DashboardData,
    HealthStatus,
} from "../types/dashboard.types";

/**
 * Utility: Get current month key (YYYY-MM)
 */
const getCurrentMonthKey = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

/**
 * Utility: Get previous month key (YYYY-MM)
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
 * 🔥 REAL-TIME Dashboard Listener
 */
export const subscribeToMonthlyDashboardData = (
  uid: string,
  callback: (data: DashboardData) => void,
): Unsubscribe => {
  const currentMonthKey = getCurrentMonthKey();
  const previousMonthKey = getPreviousMonthKey(currentMonthKey);

  const transactionsRef = collection(db, "users", uid, "transactions");

  const currentQuery = query(
    transactionsRef,
    where("monthKey", "==", currentMonthKey),
  );

  const previousQuery = query(
    transactionsRef,
    where("monthKey", "==", previousMonthKey),
  );

  let previousIncome = 0;
  let previousExpense = 0;

  /**
   * Listen to PREVIOUS month (for trend)
   */
  const unsubscribePrevious = onSnapshot(previousQuery, (previousSnap) => {
    previousIncome = 0;
    previousExpense = 0;

    previousSnap.forEach((doc) => {
      const data = doc.data();
      const amount = Number(data.amount) || 0;

      if (data.type === "income") previousIncome += amount;
      if (data.type === "expense") previousExpense += amount;
    });
  });

  /**
   * Listen to CURRENT month (main dashboard)
   */
  const unsubscribeCurrent = onSnapshot(currentQuery, (currentSnap) => {
    let totalIncome = 0;
    let totalExpense = 0;
    const expenseMap: Record<string, number> = {};

    currentSnap.forEach((doc) => {
      const data = doc.data();
      const amount = Number(data.amount) || 0;
      const type = data.type;
      const category = data.category || "Uncategorized";

      if (type === "income") {
        totalIncome += amount;
      } else if (type === "expense") {
        totalExpense += amount;

        if (!expenseMap[category]) {
          expenseMap[category] = 0;
        }

        expenseMap[category] += amount;
      }
    });

    const netBalance = totalIncome - totalExpense;

    /**
     * Category Breakdown
     */
    let categoryBreakdown: CategoryBreakdownItem[] = [];

    if (totalExpense > 0) {
      categoryBreakdown = Object.entries(expenseMap)
        .map(([category, amount]) => ({
          category,
          amount,
          percentage: (amount / totalExpense) * 100,
        }))
        .sort((a, b) => b.amount - a.amount);
    }

    /**
     * Trend calculation
     */
    const calculateChangePercent = (
      current: number,
      previous: number,
    ): number => {
      if (previous === 0) {
        if (current > 0) return 100;
        return 0;
      }

      return ((current - previous) / previous) * 100;
    };

    const incomeChangePercent = calculateChangePercent(
      totalIncome,
      previousIncome,
    );

    const expenseChangePercent = calculateChangePercent(
      totalExpense,
      previousExpense,
    );

    /**
     * Financial Health
     */
    let savingsRatio = 0;

    if (totalIncome > 0) {
      savingsRatio = netBalance / totalIncome;
    }

    let status: HealthStatus = "stable";

    if (savingsRatio >= 0.2) status = "stable";
    else if (savingsRatio >= 0.05) status = "caution";
    else status = "risk";

    if (totalIncome === 0 && totalExpense === 0) {
      status = "stable";
      savingsRatio = 0;
    }

    callback({
      summary: {
        totalIncome,
        totalExpense,
        netBalance,
      },
      categoryBreakdown,
      trend: {
        incomeChangePercent,
        expenseChangePercent,
      },
      health: {
        status,
        savingsRatio,
      },
    });
  });

  /**
   * Return unified unsubscribe
   */
  return () => {
    unsubscribeCurrent();
    unsubscribePrevious();
  };
};
