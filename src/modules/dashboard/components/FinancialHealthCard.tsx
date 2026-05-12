// src/modules/dashboard/components/FinancialHealthCard.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../core/context/AuthContext";
import { HealthStatus } from "../types/dashboard.types";

interface Props {
  status: HealthStatus;
  savingsRatio: number;
}

const FinancialHealthCard: React.FC<Props> = ({ status, savingsRatio }) => {
  const { userDoc } = useAuth();
  const mode = userDoc?.mode;

  const getStatusLabel = (): string => {
    if (mode === "student") {
      if (status === "stable") return "Growing 🌱";
      if (status === "caution") return "Adjusting ⚖️";
      return "Needs Attention ⚠️";
    }

    if (status === "stable") return "Stable";
    if (status === "caution") return "Caution";
    return "Risk";
  };

  const getStatusColor = (): string => {
    if (status === "stable") return "#4F46E5";
    if (status === "caution") return "#F59E0B";
    return "#EF4444";
  };

  const formattedPercentage = `${Math.round(savingsRatio * 100)}%`;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Financial Health</Text>

      <View style={styles.row}>
        <Text style={[styles.status, { color: getStatusColor() }]}>
          {getStatusLabel()}
        </Text>

        <Text style={styles.ratio}>{formattedPercentage} saved</Text>
      </View>
    </View>
  );
};

export default FinancialHealthCard;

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
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  status: {
    fontSize: 18,
    fontWeight: "700",
  },
  ratio: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
  },
});
