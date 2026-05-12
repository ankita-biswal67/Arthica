// src/modules/transactions/services/transactionService.ts

import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    Timestamp,
    updateDoc,
    where,
} from "firebase/firestore";

import { db } from "../../../core/firebase/firebaseFirestore";

import {
    MonthlySummary,
    PaymentMethod,
    Transaction,
    TransactionType,
} from "../../../types/transaction.types";

// ----------------------------------------------------
// 🔹 Utility: Generate Month Key (YYYY-MM)
// ----------------------------------------------------
export function generateMonthKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

// ----------------------------------------------------
// ➕ Add Transaction
// ----------------------------------------------------
interface AddTransactionInput {
  uid: string;
  amount: number;
  type: TransactionType;
  category: string;
  paymentMethod?: PaymentMethod;
  note?: string;
}

export async function addTransaction({
  uid,
  amount,
  type,
  category,
  paymentMethod,
  note,
}: AddTransactionInput): Promise<void> {
  if (!uid) throw new Error("User not authenticated");
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  const now = new Date();
  const monthKey = generateMonthKey(now);

  const transactionsRef = collection(db, "users", uid, "transactions");

  await addDoc(transactionsRef, {
    amount,
    type,
    category,
    paymentMethod: paymentMethod ?? null,
    note: note ?? null,
    createdAt: serverTimestamp(),
    monthKey,
  });
}

// ----------------------------------------------------
// 👂 Listen To Monthly Transactions (Realtime)
// ----------------------------------------------------
export function listenToMonthlyTransactions(
  uid: string,
  monthKey: string,
  callback: (transactions: Transaction[]) => void,
) {
  const transactionsRef = collection(db, "users", uid, "transactions");

  const q = query(
    transactionsRef,
    where("monthKey", "==", monthKey),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(q, (snapshot) => {
    const transactions: Transaction[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();

      return {
        id: docSnap.id,
        amount: data.amount,
        type: data.type,
        category: data.category,
        paymentMethod: data.paymentMethod ?? undefined,
        note: data.note ?? undefined,
        createdAt: (data.createdAt as Timestamp)?.toDate(),
        monthKey: data.monthKey,
      };
    });

    callback(transactions);
  });
}

// ----------------------------------------------------
// ✏️ Update Transaction
// ----------------------------------------------------
interface UpdateTransactionInput {
  uid: string;
  transactionId: string;
  amount?: number;
  category?: string;
  paymentMethod?: PaymentMethod;
  note?: string;
}

export async function updateTransaction({
  uid,
  transactionId,
  amount,
  category,
  paymentMethod,
  note,
}: UpdateTransactionInput): Promise<void> {
  if (!uid) throw new Error("User not authenticated");

  const transactionRef = doc(db, "users", uid, "transactions", transactionId);

  const updatePayload: Record<string, unknown> = {};

  if (amount !== undefined) {
    if (amount <= 0) throw new Error("Amount must be greater than 0");
    updatePayload.amount = amount;
  }

  if (category !== undefined) updatePayload.category = category;
  if (paymentMethod !== undefined) updatePayload.paymentMethod = paymentMethod;
  if (note !== undefined) updatePayload.note = note;

  await updateDoc(transactionRef, updatePayload);
}

// ----------------------------------------------------
// 🗑 Delete Transaction
// ----------------------------------------------------
export async function deleteTransaction(
  uid: string,
  transactionId: string,
): Promise<void> {
  if (!uid) throw new Error("User not authenticated");

  const transactionRef = doc(db, "users", uid, "transactions", transactionId);

  await deleteDoc(transactionRef);
}

// ----------------------------------------------------
// 📊 Calculate Monthly Summary
// ----------------------------------------------------
export function calculateMonthlySummary(
  transactions: Transaction[],
): MonthlySummary {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const txn of transactions) {
    if (txn.type === "income") {
      totalIncome += txn.amount;
    } else {
      totalExpense += txn.amount;
    }
  }

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}
