// src/modules/dashboard/components/CategoryBreakdownList.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { CategoryBreakdownItem } from "../types/dashboard.types";

interface Props {
  categories: CategoryBreakdownItem[];
}

const formatCurrency = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const CategoryBreakdownList: React.FC<Props> = ({ categories }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Spending Breakdown</Text>

      {!categories || categories.length === 0 ? (
        <Text style={styles.emptyText}>No expenses recorded this month.</Text>
      ) : (
        categories.map((item) => (
          <View key={item.category} style={styles.itemContainer}>
            <View style={styles.itemHeader}>
              <Text style={styles.categoryName}>{item.category}</Text>
              <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
            </View>

            <View style={styles.progressBackground}>
              <View
                style={[styles.progressFill, { width: `${item.percentage}%` }]}
              />
            </View>

            <Text style={styles.percentageText}>
              {Math.round(item.percentage)}%
            </Text>
          </View>
        ))
      )}
    </View>
  );
};

export default CategoryBreakdownList;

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

  emptyText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },

  itemContainer: {
    marginBottom: 20,
  },

  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  categoryName: {
    fontSize: 14,
    color: "#FFFFFF",
  },

  amount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#7C3AED",
  },

  progressBackground: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 8,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#4F46E5",
    borderRadius: 8,
  },

  percentageText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginTop: 6,
    textAlign: "right",
  },
});
