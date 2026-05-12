// src/modules/dashboard/types/dashboard.types.ts

/**
 * Health status returned by dashboard logic.
 * Must remain deterministic and simple in Phase 4.
 */
export type HealthStatus = "stable" | "caution" | "risk";

/**
 * Summary of the current month.
 */
export interface MonthlySummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

/**
 * Category breakdown for expense distribution.
 */
export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number; // 0–100
}

/**
 * Month-over-month comparison data.
 */
export interface MonthlyTrend {
  incomeChangePercent: number;
  expenseChangePercent: number;
}

/**
 * Financial health calculation result.
 */
export interface FinancialHealth {
  status: HealthStatus;
  savingsRatio: number; // 0–1 (e.g., 0.2 = 20%)
}

/**
 * Final dashboard data contract returned from dashboardService.
 * This is the single source of truth for Phase 4.
 */
export interface DashboardData {
  summary: MonthlySummary;
  categoryBreakdown: CategoryBreakdownItem[];
  trend: MonthlyTrend;
  health: FinancialHealth;
}
