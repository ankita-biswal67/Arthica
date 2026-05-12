import { Timestamp } from "firebase/firestore";

export type FinancialEventType =
  | "budget_created"
  | "budget_updated"
  | "goal_created"
  | "goal_completed"
  | "savings_added"
  | "goal_allocation"
  | "liability_created"
  | "liability_payment"
  | "liability_closed";

export interface FinancialEventDoc {
  id?: string;
  type: FinancialEventType;
  amount?: number;
  referenceId?: string; // goalId or liabilityId
  monthId?: string;
  metadata?: Record<string, any>;
  createdAt: Timestamp;
}
