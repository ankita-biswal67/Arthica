// src/modules/dashboard/screens/DashboardScreen.tsx

import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../../core/context/AuthContext";
import { useMonthLifecycle } from "../../../core/hooks/useMonthLifecycle";
import { confirmSurplusAllocation } from "../../../core/services/monthLifecycleService";
import { useDashboardData } from "../hooks/useDashboardData";

import SurplusBanner from "../../shared/components/SurplusBanner";

import CategoryBreakdownList from "../components/CategoryBreakdownList";
import DashboardGreeting from "../components/DashboardGreeting";
import FinancialHealthCard from "../components/FinancialHealthCard";
import MonthlySummaryCard from "../components/MonthlySummaryCard";
import TrendSnapshotCard from "../components/TrendSnapshotCard";
import UnderstandingBlock from "../components/UnderstandingBlock";

import BudgetSetupCard from "../../budget/components/BudgetSetupCard";
import BudgetSummaryCard from "../../budget/components/BudgetSummaryCard";

const DashboardScreen: React.FC = () => {
  const { firebaseUser } = useAuth();

  const {
    data,
    budget,
    computation,
    goalsProgress,
    liabilitySnapshot, 
    debtPressure,
    loading,
    error,
  } = useDashboardData();

  const { pendingSurplus } = useMonthLifecycle();

  const handleConfirmSurplus = async () => {
    if (!firebaseUser?.uid) return;
    await confirmSurplusAllocation(firebaseUser.uid);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>
          Something went wrong. Please try again.
        </Text>
      </View>
    );
  }

  const goalPercent =
    goalsProgress.target > 0
      ? Math.min((goalsProgress.saved / goalsProgress.target) * 100, 100)
      : 0;

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {pendingSurplus > 0 && (
          <View style={styles.cardWrapper}>
            <SurplusBanner
              amount={pendingSurplus}
              onConfirm={handleConfirmSurplus}
            />
          </View>
        )}

        <DashboardGreeting />

        {/* Monthly Summary */}
        <View style={styles.cardWrapper}>
          <MonthlySummaryCard
            totalIncome={data.summary.totalIncome}
            totalExpense={data.summary.totalExpense}
            netBalance={data.summary.netBalance}
          />
        </View>

        {/* Goals Progress */}
        {goalsProgress.target > 0 && (
          <View style={styles.cardWrapper}>
            <View style={styles.insightCard}>
              <View style={styles.insightHeader}>
                <Text style={styles.insightTitle}>Goals Progress</Text>
                <Text style={styles.insightPercent}>
                  {goalPercent.toFixed(0)}%
                </Text>
              </View>

              <Text style={styles.insightAmount}>
                ₹{goalsProgress.saved.toLocaleString()} / ₹
                {goalsProgress.target.toLocaleString()}
              </Text>

              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${goalPercent}%` as any },
                  ]}
                />
              </View>
            </View>
          </View>
        )}

        {/* Liabilities Overview */}
{liabilitySnapshot.total > 0 && (
  <View style={styles.cardWrapper}>
    <View style={styles.insightCard}>
      <View style={styles.insightHeader}>
        <Text style={styles.insightTitle}>Liabilities Overview</Text>
        <Text style={styles.insightPercent}>
          {liabilitySnapshot.count}
        </Text>
      </View>

      <Text style={styles.insightAmount}>
        Total Active: ₹{liabilitySnapshot.total.toLocaleString()}
      </Text>

      <Text style={[styles.insightAmount, { marginTop: 6 }]}>
        Largest: ₹{liabilitySnapshot.highest.toLocaleString()}
      </Text>
    </View>
  </View>
)}

        {/* Debt Pressure */}
        {debtPressure && (
          <View style={styles.cardWrapper}>
            <View style={styles.insightCard}>
              <View style={styles.insightHeader}>
                <Text style={styles.insightTitle}>Debt Pressure</Text>
                <Text
                  style={[
                    styles.badge,
                    debtPressure.level === "low"
                      ? styles.low
                      : debtPressure.level === "moderate"
                        ? styles.moderate
                        : styles.high,
                  ]}
                >
                  {debtPressure.level.toUpperCase()}
                </Text>
              </View>

              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${debtPressure.percent}%` as any,
                      backgroundColor:
                        debtPressure.level === "low"
                          ? "#10B981"
                          : debtPressure.level === "moderate"
                            ? "#F59E0B"
                            : "#EF4444",
                    },
                  ]}
                />
              </View>

              <Text style={styles.debtText}>
                {debtPressure.percent.toFixed(0)}% covered by savings
              </Text>
            </View>
          </View>
        )}

        {/* Budget */}
        <View style={styles.cardWrapper}>
          {budget && computation ? (
            <BudgetSummaryCard
              totalLimit={budget.totalLimit}
              totalSpent={computation.totalSpent}
              remaining={computation.remaining}
              percentUsed={computation.percentUsed}
            />
          ) : (
            <BudgetSetupCard />
          )}
        </View>

        {/* Financial Health */}
        <View style={styles.cardWrapper}>
          <FinancialHealthCard
            status={data.health.status}
            savingsRatio={data.health.savingsRatio}
          />
        </View>

        {/* Breakdown */}
        <View style={styles.cardWrapper}>
          <CategoryBreakdownList categories={data.categoryBreakdown} />
        </View>

        {/* Trend */}
        <View style={styles.cardWrapper}>
          <TrendSnapshotCard
            incomeChangePercent={data.trend.incomeChangePercent}
            expenseChangePercent={data.trend.expenseChangePercent}
          />
        </View>

        {/* Understanding */}
        <View style={styles.cardWrapper}>
          <UnderstandingBlock
            status={data.health.status}
            incomeChangePercent={data.trend.incomeChangePercent}
            expenseChangePercent={data.trend.expenseChangePercent}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120,
  },

  cardWrapper: {
    marginBottom: 22,
  },

  insightCard: {
    backgroundColor: "#1E293B",
    borderRadius: 22,
    padding: 22,

    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 8,
  },

  insightHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  insightTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  insightPercent: {
    fontSize: 16,
    fontWeight: "700",
    color: "#8B5CF6",
  },

  insightAmount: {
    marginTop: 8,
    color: "rgba(255,255,255,0.7)",
  },

  progressContainer: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    marginTop: 14,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#6366F1",
  },

  debtText: {
    marginTop: 10,
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  low: { backgroundColor: "#10B981" },
  moderate: { backgroundColor: "#F59E0B" },
  high: { backgroundColor: "#EF4444" },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#0B1020",
    justifyContent: "center",
    alignItems: "center",
  },

  errorText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
});
