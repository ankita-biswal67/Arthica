// src/modules/transactions/components/TransactionSummaryCard.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MonthlySummary } from "../../../types/transaction.types";

interface TransactionSummaryCardProps {
  summary: MonthlySummary;
}

const TransactionSummaryCard: React.FC<TransactionSummaryCardProps> = ({
  summary,
}) => {
  const { totalIncome, totalExpense, balance } = summary;

  const isPositive = balance >= 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>This Month</Text>

      <View style={styles.row}>
        <View style={styles.block}>
          <Text style={styles.label}>Income</Text>
          <Text style={[styles.value, styles.income]}>
            +₹{totalIncome.toLocaleString()}
          </Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Expense</Text>
          <Text style={[styles.value, styles.expense]}>
            -₹{totalExpense.toLocaleString()}
          </Text>
        </View>
      </View>

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text
          style={[
            styles.balanceValue,
            isPositive ? styles.positive : styles.negative,
          ]}
        >
          ₹{balance.toLocaleString()}
        </Text>
      </View>
    </View>
  );
};

export default TransactionSummaryCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  block: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
  },
  income: {
    color: "#22C55E",
  },
  expense: {
    color: "#EF4444",
  },
  balanceContainer: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  balanceLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  balanceValue: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 6,
  },
  positive: {
    color: "#22C55E",
  },
  negative: {
    color: "#EF4444",
  },
});
