// src/modules/transactions/components/TransactionItem.tsx

import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Transaction } from "../../../types/transaction.types";

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: () => void;
  onDelete: () => void;
}

// ----------------------------------------------------
// 🔎 Extract Emoji From Category (if present)
// ----------------------------------------------------
function extractEmojiAndLabel(category: string) {
  const parts = category.split(" ");
  if (parts.length > 1 && parts[0].length <= 3) {
    return {
      emoji: parts[0],
      label: parts.slice(1).join(" "),
    };
  }

  return {
    emoji: null,
    label: category,
  };
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onEdit,
  onDelete,
}) => {
  const isIncome = transaction.type === "income";

  const { emoji, label } = extractEmojiAndLabel(transaction.category);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        {/* LEFT SIDE */}
        <View style={styles.leftContainer}>
          {emoji && (
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{emoji}</Text>
            </View>
          )}

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{label}</Text>

            <Text style={styles.date}>
              {transaction.createdAt?.toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* RIGHT SIDE */}
        <View style={styles.rightContainer}>
          <Text
            style={[styles.amount, isIncome ? styles.income : styles.expense]}
          >
            {isIncome ? "+" : "-"}₹{transaction.amount.toLocaleString()}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onEdit}>
              <Text style={styles.actionText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onDelete}>
              <Text style={[styles.actionText, styles.delete]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TransactionItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  // LEFT
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  date: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginTop: 4,
  },

  // RIGHT
  rightContainer: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
  },
  income: {
    color: "#22C55E",
  },
  expense: {
    color: "#EF4444",
  },
  actions: {
    flexDirection: "row",
    marginTop: 8,
    gap: 12,
  },
  actionText: {
    fontSize: 13,
    color: "#4F46E5",
  },
  delete: {
    color: "#EF4444",
  },
});
