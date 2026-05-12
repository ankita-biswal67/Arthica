// src/modules/dashboard/components/UnderstandingBlock.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../core/context/AuthContext";
import { HealthStatus } from "../types/dashboard.types";

interface Props {
  status: HealthStatus;
  incomeChangePercent: number;
  expenseChangePercent: number;
}

const UnderstandingBlock: React.FC<Props> = ({
  status,
  incomeChangePercent,
  expenseChangePercent,
}) => {
  const { userDoc } = useAuth();
  const mode = userDoc?.mode;

  const generateMessage = (): string => {
    // Student Mode Messaging
    if (mode === "student") {
      if (status === "stable") {
        return "You're managing your money well this month. Consistency like this builds strong financial habits.";
      }

      if (status === "caution") {
        return "Spending is slightly higher than ideal. A small adjustment can help you stay on track.";
      }

      return "Your expenses are close to or exceeding your income. Let's review where money is going and rebalance.";
    }

    // Personal Mode Messaging
    if (status === "stable") {
      return "Your savings ratio is healthy. Maintain this discipline for long-term stability.";
    }

    if (status === "caution") {
      return "Savings margin is tightening. Monitor discretionary spending.";
    }

    return "Current spending pattern is unsustainable. Immediate adjustment recommended.";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Understanding</Text>
      <Text style={styles.message}>{generateMessage()}</Text>
    </View>
  );
};

export default UnderstandingBlock;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 28,
    marginTop: 20,
    marginBottom: 40,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgba(255,255,255,0.8)",
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    color: "rgba(255,255,255,0.8)",
  },
});
