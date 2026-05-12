import { Timestamp } from "firebase/firestore";

export type CategoryLimits = Record<string, number>;

export interface MonthlyBudgetDoc {
  id?: string; // Firestore doc id (YYYY-MM)
  monthId: string; // "2026-02"
  totalLimit: number;
  categoryLimits: CategoryLimits;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BudgetComputation {
  totalSpent: number;
  categorySpent: Record<string, number>;
  remaining: number;
  percentUsed: number;
  overspentCategories: string[];
  nearLimitCategories: string[];
  surplus: number;
}
