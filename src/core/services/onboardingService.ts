// src/core/services/onboardingService.ts

import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { auth } from "../firebase/firebaseAuth";
import { db } from "../firebase/firebaseFirestore";

interface StudentProfilePayload {
  fullName: string;
  dateOfBirth: string;
  collegeName: string;
  graduationYear: number;
  financialConfidenceLevel: "low" | "medium" | "high";
}

interface PersonalProfilePayload {
  fullName: string;
  dateOfBirth: string;
  occupationType: string;
  monthlyIncomeRange: string;
  financialConfidenceLevel: "low" | "medium" | "high";
}

/**
 * 🔒 Utility: Validate ISO date (YYYY-MM-DD)
 */
const isValidISODate = (value: string) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(value);
};

/**
 * 🔒 Update Student Profile
 */
export const updateStudentProfile = async (
  uid: string,
  payload: StudentProfilePayload,
) => {
  if (!uid) throw new Error("User ID missing");

  const {
    fullName,
    dateOfBirth,
    collegeName,
    graduationYear,
    financialConfidenceLevel,
  } = payload;

  if (!fullName.trim()) throw new Error("Full name required");
  if (!isValidISODate(dateOfBirth))
    throw new Error("Invalid date format (YYYY-MM-DD required)");
  if (!collegeName.trim()) throw new Error("College name required");
  if (!graduationYear || graduationYear < new Date().getFullYear())
    throw new Error("Invalid graduation year");
  if (!financialConfidenceLevel) throw new Error("Confidence level required");

  // 🔥 Sync displayName in Firebase Auth
  if (auth.currentUser) {
    await updateProfile(auth.currentUser, {
      displayName: fullName.trim(),
    });
  }

  // 🔥 Update Firestore
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    displayName: fullName.trim(),
    dateOfBirth,
    collegeName: collegeName.trim(),
    graduationYear,
    financialConfidenceLevel,
    updatedAt: new Date(),
  });
};

/**
 * 🔒 Update Personal Profile
 */
export const updatePersonalProfile = async (
  uid: string,
  payload: PersonalProfilePayload,
) => {
  if (!uid) throw new Error("User ID missing");

  const {
    fullName,
    dateOfBirth,
    occupationType,
    monthlyIncomeRange,
    financialConfidenceLevel,
  } = payload;

  if (!fullName.trim()) throw new Error("Full name required");
  if (!isValidISODate(dateOfBirth))
    throw new Error("Invalid date format (YYYY-MM-DD required)");
  if (!occupationType) throw new Error("Occupation required");
  if (!monthlyIncomeRange) throw new Error("Income range required");
  if (!financialConfidenceLevel) throw new Error("Confidence level required");

  // 🔥 Sync displayName in Firebase Auth
  if (auth.currentUser) {
    await updateProfile(auth.currentUser, {
      displayName: fullName.trim(),
    });
  }

  // 🔥 Update Firestore
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, {
    displayName: fullName.trim(),
    dateOfBirth,
    occupationType,
    monthlyIncomeRange,
    financialConfidenceLevel,
    updatedAt: new Date(),
  });
};
