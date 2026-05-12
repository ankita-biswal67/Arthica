import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  category: string;
  limit: number;
  spent: number;
  isOver?: boolean;
  isNear?: boolean;
  onEdit: () => void;
}

const CategoryBudgetCard: React.FC<Props> = ({
  category,
  limit,
  spent,
  isOver = false,
  isNear = false,
  onEdit,
}) => {
  const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;

  const remaining = limit - spent;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onEdit}
      style={[
        styles.card,
        isOver && styles.overCard,
        !isOver && isNear && styles.nearCard,
      ]}
    >
      <View style={styles.row}>
        <Text style={styles.category}>{category}</Text>

        <Text style={styles.amount}>
          ₹{spent.toLocaleString("en-IN")} / ₹{limit.toLocaleString("en-IN")}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${percent}%`,
              backgroundColor: isOver ? "#7C3AED" : "#4F46E5",
            },
          ]}
        />
      </View>

      <View style={styles.bottomRow}>
        <Text style={[styles.remaining, isOver && styles.overText]}>
          {isOver
            ? `₹${Math.abs(remaining).toLocaleString("en-IN")} over`
            : `₹${Math.max(remaining, 0).toLocaleString("en-IN")} left`}
        </Text>

        <Text style={styles.percent}>{percent.toFixed(0)}%</Text>
      </View>
    </TouchableOpacity>
  );
};

export default CategoryBudgetCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 20,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },

  overCard: {
    borderWidth: 1,
    borderColor: "#7C3AED",
  },

  nearCard: {
    borderWidth: 1,
    borderColor: "rgba(79,70,229,0.4)",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  category: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  amount: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },

  progressContainer: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 6,
    marginTop: 14,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
  },

  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  remaining: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
  },

  overText: {
    color: "#7C3AED",
    fontWeight: "600",
  },

  percent: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
});
