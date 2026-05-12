// src/modules/budget/components/BudgetSummaryCard.tsx

import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

interface Props {
  totalLimit: number;
  totalSpent: number;
  remaining: number;
  percentUsed: number;
}

const BudgetSummaryCard: React.FC<Props> = ({
  totalLimit,
  totalSpent,
  remaining,
  percentUsed,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percentUsed,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [percentUsed, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Monthly Budget</Text>

        <Text style={styles.amount}>
          ₹{totalSpent.toLocaleString()}
          <Text style={styles.limit}> / ₹{totalLimit.toLocaleString()}</Text>
        </Text>

        <View style={styles.progressContainer}>
          <Animated.View
            style={[styles.progressFill, { width: progressWidth }]}
          />
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.remaining}>
            ₹{remaining.toLocaleString()} remaining
          </Text>
          <Text style={styles.percent}>{percentUsed.toFixed(1)}%</Text>
        </View>
      </View>
    </View>
  );
};

export default BudgetSummaryCard;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 2,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
  },
  title: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },
  amount: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 8,
  },
  limit: {
    fontSize: 16,
    fontWeight: "400",
    color: "rgba(255,255,255,0.6)",
  },
  progressContainer: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    marginTop: 20,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F46E5",
  },
  bottomRow: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  remaining: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
  percent: {
    fontSize: 14,
    color: "#7C3AED",
    fontWeight: "600",
  },
});
