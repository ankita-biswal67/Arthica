import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/firebaseFirestore";
import { runMonthLifecycleCheck } from "../services/monthLifecycleService";

export const useMonthLifecycle = () => {
  const { firebaseUser } = useAuth();

  const [pendingSurplus, setPendingSurplus] = useState<number>(0);
  const [pendingMonth, setPendingMonth] = useState<string | null>(null);

  useEffect(() => {
    if (!firebaseUser?.uid) return;

    const initializeLifecycle = async () => {
      await runMonthLifecycleCheck(firebaseUser.uid);

      const lifecycleRef = doc(
        db,
        "users",
        firebaseUser.uid,
        "savings",
        "lifecycle",
      );

      const snap = await getDoc(lifecycleRef);

      if (snap.exists()) {
        const data = snap.data();

        setPendingSurplus(data.pendingSurplus ?? 0);
        setPendingMonth(data.pendingMonth ?? null);
      }
    };

    initializeLifecycle();
  }, [firebaseUser?.uid]);

  return {
    pendingSurplus,
    pendingMonth,
  };
};
