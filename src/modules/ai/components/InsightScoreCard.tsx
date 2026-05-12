import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  disciplineScore: number;
  riskScore: number;
  health: string;
}

const getHealthColor = (health: string) => {
  switch (health) {
    case "at_risk":
      return "#EF4444";
    case "stable":
      return "#F59E0B";
    case "strong":
      return "#22C55E";
    default:
      return "#4F46E5";
  }
};

const InsightScoreCard: React.FC<Props> = ({
  disciplineScore,
  riskScore,
  health,
}) => {
  const accentColor = getHealthColor(health);

  return (
    <View style={[styles.card, { borderLeftColor: accentColor }]}>
      <Text style={styles.disciplineScore}>{disciplineScore}</Text>
      <Text style={styles.disciplineLabel}>
        Discipline Score
      </Text>

      <View style={styles.metricsRow}>
        <Text style={styles.metricText}>
          Risk Score: {riskScore} / 10
        </Text>
        <Text style={[styles.metricText, { color: accentColor }]}>
          Health: {health}
        </Text>
      </View>
    </View>
  );
};

export default InsightScoreCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
  },

  disciplineScore: {
    fontSize: 42,
    fontWeight: "700",
    color: "#4F46E5",
  },

  disciplineLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 10,
  },

  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  metricText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
  },
});