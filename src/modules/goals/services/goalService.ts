import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../../../core/firebase/firebaseFirestore";
import { CreateGoalPayload, GoalDoc } from "../../../types/goal.types";
import { logFinancialEvent } from "../../finance/services/financialEventService";
import { decrementSavings } from "../../savings/services/savingsService";

/**
 * Path helper
 */
const getGoalsCollectionRef = (uid: string) =>
  collection(db, "users", uid, "goals");

const getGoalDocRef = (uid: string, goalId: string) =>
  doc(db, "users", uid, "goals", goalId);

/**
 * Fetch all goals
 */
export const getGoals = async (uid: string): Promise<GoalDoc[]> => {
  const snapshot = await getDocs(getGoalsCollectionRef(uid));

  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as Omit<GoalDoc, "id">),
  }));
};

/**
 * Create goal
 */
export const createGoal = async (
  uid: string,
  payload: CreateGoalPayload,
): Promise<void> => {
  const goalRef = doc(getGoalsCollectionRef(uid));

  await setDoc(goalRef, {
    title: payload.title,
    targetAmount: payload.targetAmount,
    savedAmount: 0,
    deadline: payload.deadline ?? null,
    status: "active",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: "goal_created",
    referenceId: goalRef.id,
  });
};

/**
 * Update goal basic fields
 */
export const updateGoal = async (
  uid: string,
  goalId: string,
  updates: Partial<Pick<GoalDoc, "title" | "targetAmount" | "deadline">>,
): Promise<void> => {
  const goalRef = getGoalDocRef(uid, goalId);

  await updateDoc(goalRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
};

/**
 * Delete goal
 */
export const deleteGoal = async (
  uid: string,
  goalId: string,
): Promise<void> => {
  await deleteDoc(getGoalDocRef(uid, goalId));
};

/**
 * Add manual savings directly to goal
 * (Does NOT touch savings balance)
 */
export const addManualGoalSavings = async (
  uid: string,
  goalId: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  const goalRef = getGoalDocRef(uid, goalId);
  const snapshot = await getDoc(goalRef);

  if (!snapshot.exists()) {
    throw new Error("Goal not found.");
  }

  const goal = snapshot.data() as GoalDoc;
  const newSavedAmount = goal.savedAmount + amount;

  const isCompleted = newSavedAmount >= goal.targetAmount;

  await updateDoc(goalRef, {
    savedAmount: newSavedAmount,
    status: isCompleted ? "completed" : "active",
    updatedAt: serverTimestamp(),
  });

  await logFinancialEvent({
    uid,
    type: isCompleted ? "goal_completed" : "goal_allocation",
    amount,
    referenceId: goalId,
  });
};

/**
 * Allocate savings balance to goal
 */
export const allocateSavingsToGoal = async (
  uid: string,
  goalId: string,
  amount: number,
): Promise<void> => {
  if (amount <= 0) {
    throw new Error("Amount must be greater than zero.");
  }

  // 1️⃣ Decrease savings first (hard-block if insufficient)
  await decrementSavings(uid, amount);

  // 2️⃣ Update goal
  const goalRef = getGoalDocRef(uid, goalId);
  const snapshot = await getDoc(goalRef);

  if (!snapshot.exists()) {
    throw new Error("Goal not found.");
  }

  const goal = snapshot.data() as GoalDoc;
  const newSavedAmount = goal.savedAmount + amount;
  const isCompleted = newSavedAmount >= goal.targetAmount;

  await updateDoc(goalRef, {
    savedAmount: newSavedAmount,
    status: isCompleted ? "completed" : "active",
    updatedAt: serverTimestamp(),
  });

  // 3️⃣ Log event
  await logFinancialEvent({
    uid,
    type: isCompleted ? "goal_completed" : "goal_allocation",
    amount,
    referenceId: goalId,
  });
};

export const listenToGoals = (
  uid: string,
  callback: (goals: GoalDoc[]) => void,
) => {
  const ref = collection(db, "users", uid, "goals");

  return onSnapshot(ref, (snapshot) => {
    const goals = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<GoalDoc, "id">),
    }));

    callback(goals);
  });
};
