import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../core/context/AuthContext";
import {
  BudgetComputation,
  MonthlyBudgetDoc,
} from "../../../types/budget.types";
import { useTransactions } from "../../transactions/hooks/useTransactions";
import { subscribeToMonthlyBudget } from "../services/budgetService";

interface UseBudgetReturn {
  loading: boolean;
  budget: MonthlyBudgetDoc | null;
  computation: BudgetComputation | null;
  refresh: () => Promise<void>; // kept for API compatibility
}

export const useBudget = (): UseBudgetReturn => {
  const { firebaseUser } = useAuth();

  const {
    transactions,
    loading: txLoading,
    currentMonthKey,
  } = useTransactions();

  const [budget, setBudget] = useState<MonthlyBudgetDoc | null>(null);
  const [loading, setLoading] = useState(true);

  /* -----------------------------------
     🔁 Real-Time Budget Subscription
  -----------------------------------*/
  useEffect(() => {
    if (!firebaseUser?.uid || !currentMonthKey) {
      setBudget(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = subscribeToMonthlyBudget(
      firebaseUser.uid,
      currentMonthKey,
      (data) => {
        setBudget(data);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [firebaseUser?.uid, currentMonthKey]);

  /* -----------------------------------
     🧠 Budget Computation Logic
  -----------------------------------*/
  const computation: BudgetComputation | null = useMemo(() => {
    if (!budget) return null;

    /**
     * 🔒 FROZEN LOGIC:
     * Only include expense transactions
     * EXCLUDE Investments category from budget impact
     */
    const expenseTransactions = transactions.filter(
      (tx) => tx.type === "expense" && tx.category !== "Investments",
    );

    const categorySpent: Record<string, number> = {};
    let totalSpent = 0;

    expenseTransactions.forEach((tx) => {
      totalSpent += tx.amount;

      if (!categorySpent[tx.category]) {
        categorySpent[tx.category] = 0;
      }

      categorySpent[tx.category] += tx.amount;
    });

    const percentUsed =
      budget.totalLimit > 0 ? (totalSpent / budget.totalLimit) * 100 : 0;

    const remaining = budget.totalLimit - totalSpent;

    const overspentCategories: string[] = [];
    const nearLimitCategories: string[] = [];

    Object.entries(budget.categoryLimits).forEach(([category, limit]) => {
      if (!limit || limit <= 0) return;

      const spent = categorySpent[category] || 0;

      if (spent >= limit) {
        overspentCategories.push(category);
      } else if (spent >= limit * 0.8) {
        nearLimitCategories.push(category);
      }
    });

    const surplus = remaining > 0 ? remaining : 0;

    return {
      totalSpent,
      categorySpent,
      remaining,
      percentUsed,
      overspentCategories,
      nearLimitCategories,
      surplus,
    };
  }, [budget, transactions]);

  return {
    loading: loading || txLoading,
    budget,
    computation,
    refresh: async () => Promise.resolve(), // no-op (subscription handles updates)
  };
};
