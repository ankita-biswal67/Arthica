import { useEffect, useState, useCallback } from "react";
import { getAuth } from "firebase/auth";
import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../../../core/firebase/firebaseFirestore";
import { getMonthlyInsight } from "../services/aiService";

/**
 * ================================
 * Types
 * ================================
 */

export interface MonthlyInsight {
  monthId: string;
  publicInsight: {
    headline: string;
    summary: string;
    priority: "low" | "medium" | "high";
    focusArea: string;
    confidenceScore: number;
  };
  metrics: {
    disciplineScore: number;
    riskScore: number;
    financialHealthLevel: string;
    dominantRisk?: string | null;
    dominantStrength?: string | null;
    mode?: "student" | "personal";
  };
  generatedAt: string;
}

/**
 * ================================
 * Utility: Get Current Month Key
 * Format: YYYY-MM
 * ================================
 */
const getCurrentMonthKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

/**
 * ================================
 * Premium Hybrid Insight Hook
 * ================================
 */
export const useMonthlyInsight = () => {
  const [insight, setInsight] = useState<MonthlyInsight | null>(null);
  const [mode, setMode] = useState<"student" | "personal" | null>(null);

  const [initialLoading, setInitialLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);

  const [error, setError] = useState<string | null>(null);

  /**
   * Core loader
   */
  const loadInsight = useCallback(async () => {
    try {
      setError(null);

      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        throw new Error("User not authenticated");
      }

      const monthKey = getCurrentMonthKey();

      /**
       * 1️⃣ Fetch user mode
       */
      const userDocRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userDocRef);

      if (!userSnap.exists()) {
        throw new Error("User document not found");
      }

      const userData = userSnap.data();
      const userMode = userData.mode || "student";
      setMode(userMode);

      /**
       * 2️⃣ Check Firestore for existing insight
       */
      const insightRef = doc(
        db,
        "users",
        user.uid,
        "monthlyInsights",
        monthKey
      );

      const insightSnap = await getDoc(insightRef);

      if (insightSnap.exists()) {
        setInsight(insightSnap.data() as MonthlyInsight);
        return;
      }

      /**
       * 3️⃣ If not exists → call backend
       */
      await getMonthlyInsight();

      /**
       * 4️⃣ Fetch again
       */
      const refreshedSnap = await getDoc(insightRef);

      if (refreshedSnap.exists()) {
        setInsight(refreshedSnap.data() as MonthlyInsight);
      } else {
        throw new Error("Insight generation failed");
      }

    } catch (err: any) {
      console.error("useMonthlyInsight Error:", err);
      setError(err.message || "Failed to load insight");
    }
  }, []);

  /**
   * Initial Load
   */
  useEffect(() => {
    const init = async () => {
      setInitialLoading(true);
      await loadInsight();
      setInitialLoading(false);
    };

    init();
  }, [loadInsight]);

  /**
   * Manual Regeneration (Premium Controlled)
   */
  const regenerate = async () => {
    try {
      setRegenerating(true);
      setError(null);

      await getMonthlyInsight();   // force backend regeneration
      await loadInsight();         // refresh local state

    } catch (err: any) {
      console.error("Regeneration failed:", err);
      setError("Failed to regenerate insight");
    } finally {
      setRegenerating(false);
    }
  };

  return {
    insight,
    mode,
    loading: initialLoading,
    regenerating,
    error,
    regenerate,
  };
};