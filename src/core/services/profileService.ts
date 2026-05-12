// src/core/services/profileService.ts

import { updateProfile } from "firebase/auth";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { FinancialConfidenceLevel } from "../../types/user";
import { auth } from "../firebase/firebaseAuth";
import { db } from "../firebase/firebaseFirestore";

interface UpdateUserProfilePayload {
  displayName?: string;
  dateOfBirth?: string; // ISO YYYY-MM-DD
  financialConfidenceLevel?: FinancialConfidenceLevel;
}

/* ----------------------------------- */
/* 🔒 Utility: Validate ISO Date       */
/* ----------------------------------- */
const isValidISODate = (value: string): boolean => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(value);
};

/* ----------------------------------- */
/* 🔐 Update User Profile              */
/* ----------------------------------- */
/**
 * Rules:
 * - Cannot update mode
 * - Cannot update email
 * - Cannot update onboardingCompleted
 * - Only identity refinement fields allowed
 */
export const updateUserProfile = async (
  uid: string,
  payload: UpdateUserProfilePayload,
): Promise<void> => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  const updates: Partial<{
    displayName: string;
    dateOfBirth: string;
    financialConfidenceLevel: FinancialConfidenceLevel;
    updatedAt: any;
  }> = {};

  /* -----------------------------
     🧠 Display Name
  ------------------------------*/
  if (payload.displayName !== undefined) {
    const name = payload.displayName.trim();

    if (!name) {
      throw new Error("Display name cannot be empty.");
    }

    if (name.length < 2) {
      throw new Error("Display name must be at least 2 characters.");
    }

    updates.displayName = name;

    // Sync Firebase Auth displayName
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: name,
      });
    }
  }

  /* -----------------------------
     📅 Date of Birth
  ------------------------------*/
  if (payload.dateOfBirth !== undefined) {
    const dob = payload.dateOfBirth.trim();

    if (!isValidISODate(dob)) {
      throw new Error("Date of birth must be in YYYY-MM-DD format.");
    }

    updates.dateOfBirth = dob;
  }

  /* -----------------------------
     📊 Financial Confidence
  ------------------------------*/
  if (payload.financialConfidenceLevel !== undefined) {
    const allowed: FinancialConfidenceLevel[] = ["low", "medium", "high"];

    if (!allowed.includes(payload.financialConfidenceLevel)) {
      throw new Error("Invalid financial confidence level.");
    }

    updates.financialConfidenceLevel = payload.financialConfidenceLevel;
  }

  /* -----------------------------
     ⛔ No Updates Provided
  ------------------------------*/
  if (Object.keys(updates).length === 0) {
    return;
  }

  /* -----------------------------
     🗄 Firestore Update
  ------------------------------*/
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
};
