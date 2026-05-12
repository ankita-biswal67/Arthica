// src/modules/dashboard/components/TrendSnapshotCard.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  incomeChangePercent: number;
  expenseChangePercent: number;
}

const formatPercent = (value: number) => {
  const rounded = Math.round(value);
  const sign = rounded > 0 ? "+" : "";
  return `${sign}${rounded}%`;
};

const TrendSnapshotCard: React.FC<Props> = ({
  incomeChangePercent,
  expenseChangePercent,
}) => {
  const incomePositive = incomeChangePercent >= 0;
  const expensePositive = expenseChangePercent >= 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Monthly Trend</Text>

      <View style={styles.row}>
        <View style={styles.item}>
          <Text style={styles.label}>Income</Text>
          <Text
            style={[
              styles.value,
              { color: incomePositive ? "#4F46E5" : "#EF4444" },
            ]}
          >
            {formatPercent(incomeChangePercent)}
          </Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.label}>Expenses</Text>
          <Text
            style={[
              styles.value,
              { color: expensePositive ? "#EF4444" : "#4F46E5" },
            ]}
          >
            {formatPercent(expenseChangePercent)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TrendSnapshotCard;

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
  item: {
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
  },
});
