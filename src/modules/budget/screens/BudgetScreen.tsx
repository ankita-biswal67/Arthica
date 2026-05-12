import React, { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../../core/context/AuthContext";
import {
  getExpenseCategories,
  getStudentCategoryEmoji,
} from "../../transactions/constants/categories";
import { generateMonthKey } from "../../transactions/services/transactionService";

import AllocationSummaryCard from "../components/AllocationSummaryCard";
import BudgetSummaryCard from "../components/BudgetSummaryCard";
import CategoryBudgetCard from "../components/CategoryBudgetCard";
import EditCategoryLimitModal from "../components/EditCategoryLimitModal";

import { useBudget } from "../hooks/useBudget";
import { createMonthlyBudget } from "../services/budgetService";

const BudgetScreen = () => {
  const { firebaseUser, userDoc } = useAuth();
  const { loading, budget, computation, refresh } = useBudget();

  const mode = userDoc?.mode ?? "personal";

  const [editingCategory, setEditingCategory] = useState<string | null>(null);

  const [initialBudget, setInitialBudget] = useState("");
  const [creating, setCreating] = useState(false);

  const expenseCategories = useMemo(() => {
    return getExpenseCategories(mode);
  }, [mode]);

  const totalAllocated = useMemo(() => {
    if (!budget) return 0;
    return expenseCategories.reduce(
      (sum, cat) => sum + (budget.categoryLimits[cat] ?? 0),
      0,
    );
  }, [budget, expenseCategories]);

  const handleCreateBudget = async () => {
    if (!firebaseUser?.uid) return;
    if (!initialBudget || Number(initialBudget) <= 0) return;

    setCreating(true);

    const monthKey = generateMonthKey(new Date());

    await createMonthlyBudget(
      firebaseUser.uid,
      monthKey,
      Number(initialBudget),
    );

    await refresh();

    setCreating(false);
    setInitialBudget("");
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <Text style={styles.loadingText}>Loading budget...</Text>
      </SafeAreaView>
    );
  }

  // 🔹 SETUP MODE
  if (!budget) {
    return (
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <View style={styles.content}>
          <Text style={styles.header}>Monthly Budget Setup</Text>

          <Text style={styles.subtitle}>
            Define your spending limit for this month.
          </Text>

          <View style={styles.setupCard}>
            <Text style={styles.label}>Monthly Budget Amount</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor="rgba(255,255,255,0.4)"
              keyboardType="numeric"
              value={initialBudget}
              onChangeText={setInitialBudget}
            />

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleCreateBudget}
              disabled={creating}
            >
              <Text style={styles.primaryButtonText}>
                {creating ? "Creating..." : "Create Budget"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // 🔹 MANAGE MODE
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Monthly Budget</Text>

        <BudgetSummaryCard
          totalLimit={budget.totalLimit}
          totalSpent={computation?.totalSpent ?? 0}
          remaining={computation?.remaining ?? 0}
          percentUsed={Math.min(computation?.percentUsed ?? 0, 100)}
        />

        <AllocationSummaryCard
          totalAllocated={totalAllocated}
          totalLimit={budget.totalLimit}
        />

        <Text style={styles.sectionTitle}>Category Allocation</Text>

        {expenseCategories.map((category) => {
          const limit = budget.categoryLimits[category] ?? 0;
          const spent = computation?.categorySpent[category] ?? 0;

          const displayLabel =
            mode === "student"
              ? `${getStudentCategoryEmoji(category)} ${category}`
              : category;

          return (
            <CategoryBudgetCard
              key={category}
              category={displayLabel}
              limit={limit}
              spent={spent}
              onEdit={() => setEditingCategory(category)}
            />
          );
        })}
      </ScrollView>

      {editingCategory && firebaseUser && (
        <EditCategoryLimitModal
          visible={!!editingCategory}
          uid={firebaseUser.uid}
          monthId={budget.monthId}
          category={editingCategory}
          currentLimit={budget.categoryLimits[editingCategory] ?? 0}
          totalLimit={budget.totalLimit}
          allCategoryLimits={budget.categoryLimits}
          onClose={() => setEditingCategory(null)}
          onUpdated={refresh}
        />
      )}
    </SafeAreaView>
  );
};

export default BudgetScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  content: {
    paddingHorizontal: 28,
    paddingVertical: 24,
    gap: 22,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginTop: 10,
  },
  setupCard: {
    marginTop: 28,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
  },
  label: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  input: {
    marginTop: 10,
    backgroundColor: "#111827",
    borderRadius: 14,
    padding: 16,
    color: "#FFFFFF",
  },
  primaryButton: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
});
