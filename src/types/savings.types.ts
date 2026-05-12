import { Timestamp } from "firebase/firestore";

export interface SavingsMetaDoc {
  savingsBalance: number;
  updatedAt: Timestamp;
}
