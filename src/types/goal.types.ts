import { Timestamp } from "firebase/firestore";

export type GoalStatus = "active" | "completed";

export interface GoalDoc {
  id?: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  deadline: Timestamp | null;
  status: GoalStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CreateGoalPayload {
  title: string;
  targetAmount: number;
  deadline?: Timestamp | null;
}
