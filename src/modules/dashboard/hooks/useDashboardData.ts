// src/modules/dashboard/hooks/useDashboardData.ts

import { useEffect, useMemo, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { useAuth } from "../../../core/context/AuthContext";
import { db } from "../../../core/firebase/firebaseFirestore";
import { useBudget } from "../../budget/hooks/useBudget";
import { useGoals } from "../../goals/hooks/useGoals";
import { useLiabilities } from "../../liabilities/hooks/useLiabilities";
import { subscribeToMonthlyDashboardData } from "../services/dashboardService";
import { DashboardData } from "../types/dashboard.types";

interface UseDashboardDataResult {
  data: DashboardData | null;
  budget: ReturnType<typeof useBudget>["budget"];
  computation: ReturnType<typeof useBudget>["computation"];

  goalsProgress: {
    saved: number;
    target: number;
  };

  liabilitySnapshot: {
    total: number;
    count: number;
    highest: number;
  };

  debtPressure: {
    level: "low" | "moderate" | "high";
    percent: number;
  } | null;

  loading: boolean;
  error: string | null;
}

export const useDashboardData = (): UseDashboardDataResult => {
  const { firebaseUser, userDoc } = useAuth();
  const { budget, computation, loading: budgetLoading } = useBudget();
  const { goals } = useGoals();
  const { activeLiabilities } = useLiabilities();

  const [baseData, setBaseData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [savings, setSavings] = useState<number>(0);

  const isStudent = userDoc?.mode === "student";

  /* -----------------------------------
     🔁 Base Dashboard Subscription
  -----------------------------------*/
  useEffect(() => {
    if (!firebaseUser?.uid) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToMonthlyDashboardData(
      firebaseUser.uid,
      (dashboardData) => {
        setBaseData(dashboardData);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [firebaseUser?.uid]);

  /* -----------------------------------
     💰 Real-Time Savings Subscription
  -----------------------------------*/
  useEffect(() => {
    if (!firebaseUser?.uid) return;

    const savingsRef = doc(db, "users", firebaseUser.uid, "meta", "finance");

    const unsubscribe = onSnapshot(savingsRef, (snapshot) => {
      if (!snapshot.exists()) {
        setSavings(0);
        return;
      }

      const data = snapshot.data();
      setSavings(data.savingsBalance ?? 0);
    });

    return unsubscribe;
  }, [firebaseUser?.uid]);

  /* -----------------------------------
     🧠 Override Health Based on Budget
  -----------------------------------*/
  const data: DashboardData | null = useMemo(() => {
    if (!baseData) return null;

    let healthStatus = baseData.health.status;

    if (computation) {
      if (computation.percentUsed >= 100) {
        healthStatus = "risk";
      } else if (computation.percentUsed >= 80) {
        healthStatus = "caution";
      }
    }

    return {
      ...baseData,
      health: {
        ...baseData.health,
        status: healthStatus,
      },
    };
  }, [baseData, computation]);

  /* -----------------------------------
     🎯 Goals Snapshot
  -----------------------------------*/
  const goalsProgress = useMemo(() => {
    const target = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const saved = goals.reduce((sum, g) => sum + g.savedAmount, 0);

    return { saved, target };
  }, [goals]);

  /* -----------------------------------
     🧱 Liability Snapshot (Option C)
  -----------------------------------*/
  const liabilitySnapshot = useMemo(() => {
    const total = activeLiabilities.reduce(
      (sum, l) => sum + l.amount,
      0,
    );

    const count = activeLiabilities.length;

    const highest =
      activeLiabilities.length > 0
        ? Math.max(...activeLiabilities.map((l) => l.amount))
        : 0;

    return {
      total,
      count,
      highest,
    };
  }, [activeLiabilities]);

  /* -----------------------------------
     ⚠️ Debt Pressure
  -----------------------------------*/
  const debtPressure = useMemo<{
    level: "low" | "moderate" | "high";
    percent: number;
  } | null>(() => {
    if (isStudent) return null;

    const totalLiability = liabilitySnapshot.total;

    if (totalLiability === 0) {
      return null; // cleaner than forcing 100%
    }

    const percent = Math.min((savings / totalLiability) * 100, 100);

    let level: "low" | "moderate" | "high";

    if (savings >= totalLiability) {
      level = "low";
    } else if (savings >= totalLiability * 0.4) {
      level = "moderate";
    } else {
      level = "high";
    }

    return {
      level,
      percent,
    };
  }, [liabilitySnapshot.total, savings, isStudent]);

  return {
    data,
    budget,
    computation,
    goalsProgress,
    liabilitySnapshot,
    debtPressure,
    loading: loading || budgetLoading,
    error,
  };
};