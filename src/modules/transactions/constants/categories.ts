// src/modules/transactions/constants/categories.ts

export type UserMode = "student" | "personal";

export interface StudentCategory {
  label: string;
  emoji: string;
}

// ----------------------------------------------------
// 🎓 STUDENT MODE CATEGORIES (With Emoji)
// ----------------------------------------------------

const STUDENT_INCOME: StudentCategory[] = [
  { label: "Internship", emoji: "💼" },
  { label: "Stipend", emoji: "💰" },
  { label: "Pocket Money", emoji: "💸" },
  { label: "Scholarship", emoji: "🎓" },
  { label: "Part-time Job", emoji: "🧑‍💻" },
  { label: "Gift", emoji: "🎁" },
  { label: "Refund", emoji: "💳" },
  { label: "Other", emoji: "📦" },
];

const STUDENT_EXPENSE: StudentCategory[] = [
  { label: "Food", emoji: "🍔" },
  { label: "Cafes", emoji: "☕" },
  { label: "Transport", emoji: "🚕" },
  { label: "Shopping", emoji: "🛍" },
  { label: "Entertainment", emoji: "🎮" },
  { label: "Subscriptions", emoji: "📱" },
  { label: "Education", emoji: "📚" },
  { label: "Travel", emoji: "✈️" },
  { label: "Health", emoji: "💊" },
  { label: "Other", emoji: "📦" },
];

// ----------------------------------------------------
// 👤 PERSONAL MODE CATEGORIES (No Emoji)
// ----------------------------------------------------

const PERSONAL_INCOME = [
  "Salary",
  "Freelance",
  "Business Income",
  "Rental Income",
  "Investment Return",
  "Bonus",
  "Refund",
  "Other",
];

const PERSONAL_EXPENSE = [
  "Rent",
  "Utilities",
  "Insurance",
  "EMI / Loan",
  "Groceries",
  "Transport",
  "Food",
  "Shopping",
  "Entertainment",
  "Health",
  "Investments",
  "Other",
];

// ----------------------------------------------------
// 📦 Public Functions
// ----------------------------------------------------

export function getIncomeCategories(mode: UserMode): string[] {
  if (mode === "student") {
    return STUDENT_INCOME.map((c) => c.label);
  }
  return PERSONAL_INCOME;
}

export function getExpenseCategories(mode: UserMode): string[] {
  if (mode === "student") {
    return STUDENT_EXPENSE.map((c) => c.label);
  }
  return PERSONAL_EXPENSE;
}

// ----------------------------------------------------
// 🎨 Helper: Get Emoji For Student Category
// ----------------------------------------------------

export function getStudentCategoryEmoji(label: string): string {
  const all = [...STUDENT_INCOME, ...STUDENT_EXPENSE];
  const match = all.find((c) => c.label === label);
  return match?.emoji ?? "📦";
}
