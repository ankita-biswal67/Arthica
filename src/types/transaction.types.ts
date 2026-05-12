// src/types/transaction.types.ts

export type TransactionType = "income" | "expense";

export type PaymentMethod = "upi" | "cash" | "card" | "bank";

/**
 * Core Transaction Domain Model
 * This is the single source of truth for all financial entries in Arthica v1.
 */
export interface Transaction {
  id: string;

  amount: number;

  type: TransactionType;

  /**
   * Display category label (mode-aware).
   * Example: "Salary", "Internship", "Food", "Rent"
   */
  category: string;

  /**
   * Optional payment method used by the user.
   * Infrastructure providers (e.g., Razorpay) are NOT stored here.
   */
  paymentMethod?: PaymentMethod;

  /**
   * Optional user note or description.
   */
  note?: string;

  /**
   * Firestore Timestamp converted to JS Date in app layer.
   */
  createdAt: Date;

  /**
   * Format: "YYYY-MM"
   * Used for monthly querying and budget cycle logic.
   */
  monthKey: string;
}

/**
 * Monthly summary result returned by service layer.
 */
export interface MonthlySummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
