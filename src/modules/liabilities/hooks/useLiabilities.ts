import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../core/context/AuthContext";
import { LiabilityDoc } from "../../../types/liability.types";
import {
  allocateSavingsToLiability,
  createLiability,
  deleteLiability,
  updateLiability,
  payLiabilityManually,
  listenToLiabilities,
} from "../services/liabilityService";

interface UseLiabilitiesReturn {
  loading: boolean;
  liabilities: LiabilityDoc[];
  activeLiabilities: LiabilityDoc[];
  closedLiabilities: LiabilityDoc[];
  createNewLiability: (
    name: string,
    amount: number,
    interestRate: number,
    dueDate: any,
  ) => Promise<void>;
  updateExistingLiability: (
    liabilityId: string,
    updates: Partial<
      Pick<LiabilityDoc, "name" | "amount" | "interestRate" | "dueDate">
    >,
  ) => Promise<void>;
  removeLiability: (liabilityId: string) => Promise<void>;
  allocateFromSavings: (liabilityId: string, amount: number) => Promise<void>;
  payManually: (liabilityId: string, amount: number) => Promise<void>;
}

export const useLiabilities = (): UseLiabilitiesReturn => {
  const { firebaseUser } = useAuth();

  const [liabilities, setLiabilities] = useState<LiabilityDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseUser?.uid) {
      setLiabilities([]);
      setLoading(false);
      return;
    }

    const unsubscribe = listenToLiabilities(firebaseUser.uid, (data) => {
      setLiabilities(data);
      setLoading(false);
    });

    return unsubscribe;
  }, [firebaseUser?.uid]);

  const activeLiabilities = useMemo(
    () => liabilities.filter((l) => l.status === "active"),
    [liabilities],
  );

  const closedLiabilities = useMemo(
    () => liabilities.filter((l) => l.status === "closed"),
    [liabilities],
  );

  const createNewLiability = async (
    name: string,
    amount: number,
    interestRate: number,
    dueDate: any,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await createLiability(firebaseUser.uid, {
      name,
      amount,
      interestRate,
      dueDate,
    });
  };

  const updateExistingLiability = async (
    liabilityId: string,
    updates: Partial<
      Pick<LiabilityDoc, "name" | "amount" | "interestRate" | "dueDate">
    >,
  ) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await updateLiability(firebaseUser.uid, liabilityId, updates);
  };

  const removeLiability = async (liabilityId: string) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await deleteLiability(firebaseUser.uid, liabilityId);
  };

  const allocateFromSavings = async (liabilityId: string, amount: number) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await allocateSavingsToLiability(firebaseUser.uid, liabilityId, amount);
  };

  const payManually = async (liabilityId: string, amount: number) => {
    if (!firebaseUser?.uid) throw new Error("User not authenticated");

    await payLiabilityManually(firebaseUser.uid, liabilityId, amount);
  };

  return {
    loading,
    liabilities,
    activeLiabilities,
    closedLiabilities,
    createNewLiability,
    updateExistingLiability,
    removeLiability,
    allocateFromSavings,
    payManually,
  };
};