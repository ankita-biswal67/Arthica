// src/types/user.ts

import { Timestamp } from "firebase/firestore";

export type UserMode = "student" | "personal";

export type FinancialConfidenceLevel = "low" | "medium" | "high";

export interface AppUser {
  uid: string;
  email: string | null;

  mode: UserMode | null; // null ONLY before mode selection
  onboardingCompleted: boolean;

  displayName?: string;
  dateOfBirth?: string;

  // Student
  collegeName?: string;
  graduationYear?: number;

  // Personal
  occupationType?: string;
  monthlyIncomeRange?: string;

  // Shared
  financialConfidenceLevel?: FinancialConfidenceLevel;

  createdAt: Timestamp | null;
  updatedAt?: Timestamp | null;
}
