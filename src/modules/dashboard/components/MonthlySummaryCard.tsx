// src/modules/dashboard/components/MonthlySummaryCard.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

const formatCurrency = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const MonthlySummaryCard: React.FC<Props> = ({
  totalIncome,
  totalExpense,
  netBalance,
}) => {
  const balanceColor = netBalance >= 0 ? "#4F46E5" : "#EF4444";

  return (
    <View style={styles.card}>
      <Text style={styles.title}>This Month</Text>

      <View style={styles.row}>
        <View>
          <Text style={styles.label}>Income</Text>
          <Text style={styles.income}>{formatCurrency(totalIncome)}</Text>
        </View>

        <View>
          <Text style={styles.label}>Expenses</Text>
          <Text style={styles.expense}>{formatCurrency(totalExpense)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Net Balance</Text>
        <Text style={[styles.balance, { color: balanceColor }]}>
          {formatCurrency(netBalance)}
        </Text>
      </View>
    </View>
  );
};

export default MonthlySummaryCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 22,
    padding: 22,

    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgba(255,255,255,0.8)",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 4,
  },
  income: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4F46E5",
  },
  expense: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginVertical: 16,
  },
  balanceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
  balance: {
    fontSize: 20,
    fontWeight: "700",
  },
});
