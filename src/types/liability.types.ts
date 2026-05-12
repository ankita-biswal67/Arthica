import { Timestamp } from "firebase/firestore";

export type LiabilityStatus = "active" | "closed";

export interface LiabilityDoc {
  id?: string;
  name: string;

  amount: number;            // remaining balance (unchanged)
  originalAmount: number;    // NEW (immutable principal)

  interestRate: number;
  dueDate: Date | null;
  status: LiabilityStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateLiabilityPayload {
  name: string;
  amount: number;
  interestRate: number;
  dueDate: Timestamp;
}