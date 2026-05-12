import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../core/context/AuthContext";
import { GoalDoc } from "../../../types/goal.types";
import {
  addManualGoalSavings,
  allocateSavingsToGoal,
  createGoal,
  deleteGoal,
  listenToGoals,
  updateGoal,
} from "../services/goalService";

interface UseGoalsReturn {
  loading: boolean;
  goals: GoalDoc[];
  activeGoals: GoalDoc[];
  completedGoals: GoalDoc[];

  createNewGoal: (
    title: string,
    targetAmount: number,
    deadline?: any,
  ) => Promise<void>;

  updateExistingGoal: (
    goalId: string,
    updates: Partial<Pick<GoalDoc, "title" | "targetAmount" | "deadline">>,
  ) => Promise<void>;

  removeGoal: (goalId: string) => Promise<void>;

  addManualAmount: (goalId: string, amount: number) => Promise<void>;

  allocateFromSavings: (goalId: string, amount: number) => Promise<void>;
}

export const useGoals = (): UseGoalsReturn => {
  const { firebaseUser } = useAuth();

  const [goals, setGoals] = useState<GoalDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseUser?.uid) {
      setGoals([]);
      setLoading(false);
      return;
    }

    const unsubscribe = listenToGoals(firebaseUser.uid, (data) => {
      setGoals(data);
      setLoading(false);
    });

    return unsubscribe;
  }, [firebaseUser?.uid]);

  const activeGoals = useMemo(
    () => goals.filter((g) => g.status === "active"),
    [goals],
  );

  const completedGoals = useMemo(
    () => goals.filter((g) => g.status === "completed"),
    [goals],
  );

  const createNewGoal = async (
    title: string,
    targetAmount: number,
    deadline?: any,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    if (!title.trim()) return;
    if (targetAmount <= 0) return;

    await createGoal(firebaseUser.uid, {
      title,
      targetAmount,
      deadline: deadline ?? null,
    });
  };

  const updateExistingGoal = async (
    goalId: string,
    updates: Partial<Pick<GoalDoc, "title" | "targetAmount" | "deadline">>,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await updateGoal(firebaseUser.uid, goalId, updates);
  };

  const removeGoal = async (goalId: string) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await deleteGoal(firebaseUser.uid, goalId);
  };

  const addManualAmount = async (goalId: string, amount: number) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    if (amount <= 0) return;

    await addManualGoalSavings(firebaseUser.uid, goalId, amount);
  };

  const allocateFromSavings = async (goalId: string, amount: number) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    if (amount <= 0) return;

    await allocateSavingsToGoal(firebaseUser.uid, goalId, amount);
  };

  return {
    loading,
    goals,
    activeGoals,
    completedGoals,
    createNewGoal,
    updateExistingGoal,
    removeGoal,
    addManualAmount,
    allocateFromSavings,
  };
};
