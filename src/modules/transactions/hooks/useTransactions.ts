// src/modules/transactions/hooks/useTransactions.ts

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../core/context/AuthContext"; // adjust if your path differs
import {
    addTransaction,
    calculateMonthlySummary,
    deleteTransaction,
    generateMonthKey,
    listenToMonthlyTransactions,
    updateTransaction,
} from "../services/transactionService";

import { MonthlySummary, Transaction } from "../../../types/transaction.types";

// ----------------------------------------------------
// 🧠 Custom Hook: useTransactions
// ----------------------------------------------------
export function useTransactions() {
  const { firebaseUser } = useAuth();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // ----------------------------------------------------
  // 📆 Current Month Key
  // ----------------------------------------------------
  const currentMonthKey = useMemo(() => {
    return generateMonthKey(new Date());
  }, []);

  // ----------------------------------------------------
  // 👂 Realtime Listener
  // ----------------------------------------------------
  useEffect(() => {
    if (!firebaseUser?.uid) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = listenToMonthlyTransactions(
      firebaseUser.uid,
      currentMonthKey,
      (data) => {
        setTransactions(data);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [firebaseUser?.uid, currentMonthKey]);

  // ----------------------------------------------------
  // 📊 Monthly Summary
  // ----------------------------------------------------
  const summary: MonthlySummary = useMemo(() => {
    return calculateMonthlySummary(transactions);
  }, [transactions]);

  // ----------------------------------------------------
  // ➕ Add Wrapper
  // ----------------------------------------------------
  const handleAddTransaction = async (
    input: Omit<Parameters<typeof addTransaction>[0], "uid">,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    return addTransaction({
      uid: firebaseUser.uid,
      ...input,
    });
  };

  // ----------------------------------------------------
  // ✏️ Update Wrapper
  // ----------------------------------------------------
  const handleUpdateTransaction = async (
    input: Omit<Parameters<typeof updateTransaction>[0], "uid">,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    return updateTransaction({
      uid: firebaseUser.uid,
      ...input,
    });
  };

  // ----------------------------------------------------
  // 🗑 Delete Wrapper
  // ----------------------------------------------------
  const handleDeleteTransaction = async (transactionId: string) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    return deleteTransaction(firebaseUser.uid, transactionId);
  };

  // ----------------------------------------------------
  // 📦 Return Clean API
  // ----------------------------------------------------
  return {
    transactions,
    loading,
    summary,
    currentMonthKey,

    addTransaction: handleAddTransaction,
    updateTransaction: handleUpdateTransaction,
    deleteTransaction: handleDeleteTransaction,
  };
}
