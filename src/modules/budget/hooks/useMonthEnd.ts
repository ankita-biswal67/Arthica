import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../../core/context/AuthContext";
import { generateMonthKey, listenToMonthlyTransactions } from "../../transactions/services/transactionService";
import { getMonthlyBudget } from "../services/budgetService";
import {
    getPreviousMonthId,
    processMonthEndAllocation,
} from "../services/monthEndService";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../core/firebase/firebaseFirestore";
import { Transaction } from "../../../types/transaction.types";

interface MonthEndState {
  loading: boolean;
  shouldPrompt: boolean;
  surplus: number;
  previousMonthId: string | null;
  processAllocation: (
    goalAllocations: { goalId: string; amount: number }[],
  ) => Promise<void>;
}

export const useMonthEnd = (): MonthEndState => {
  const { firebaseUser } = useAuth();

  const [loading, setLoading] = useState(true);
  const [shouldPrompt, setShouldPrompt] = useState(false);
  const [surplus, setSurplus] = useState(0);
  const [previousMonthId, setPreviousMonthId] = useState<string | null>(null);

  const evaluateMonthEnd = useCallback(async () => {
    if (!firebaseUser?.uid) {
      setLoading(false);
      return;
    }

    const currentMonthId = generateMonthKey(new Date());
    const prevMonthId = getPreviousMonthId(currentMonthId);

    const budget = await getMonthlyBudget(firebaseUser.uid, prevMonthId);

    if (!budget) {
      setLoading(false);
      return;
    }

    const budgetRef = doc(
      db,
      "users",
      firebaseUser.uid,
      "monthlyBudgets",
      prevMonthId,
    );

    const snapshot = await getDoc(budgetRef);
    const data = snapshot.data();

    if (!data || data.monthClosed === true) {
      setLoading(false);
      return;
    }

    // Fetch previous month transactions once
    const transactionsPromise = new Promise<Transaction[]>((resolve) => {
      const unsubscribe = listenToMonthlyTransactions(
        firebaseUser.uid,
        prevMonthId,
        (txns) => {
          unsubscribe();
          resolve(txns);
        },
      );
    });

    const transactions = await transactionsPromise;

    const totalExpense = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + tx.amount, 0);

    const computedSurplus = budget.totalLimit - totalExpense;

    if (computedSurplus > 0) {
      setSurplus(computedSurplus);
      setPreviousMonthId(prevMonthId);
      setShouldPrompt(true);
    }

    setLoading(false);
  }, [firebaseUser?.uid]);

  useEffect(() => {
    evaluateMonthEnd();
  }, [evaluateMonthEnd]);

  const processAllocationWrapper = async (
    goalAllocations: { goalId: string; amount: number }[],
  ) => {
    if (!firebaseUser?.uid || !previousMonthId) return;

    await processMonthEndAllocation(
      firebaseUser.uid,
      previousMonthId,
      surplus,
      goalAllocations,
    );

    setShouldPrompt(false);
  };

  return {
    loading,
    shouldPrompt,
    surplus,
    previousMonthId,
    processAllocation: processAllocationWrapper,
  };
};
