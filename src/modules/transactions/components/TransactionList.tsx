// src/modules/transactions/components/TransactionList.tsx

import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Transaction } from "../../../types/transaction.types";
import TransactionItem from "./TransactionItem";

interface TransactionListProps {
  transactions: Transaction[];
  loading: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transactionId: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  loading,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.infoText}>Loading transactions...</Text>
      </View>
    );
  }

  if (!loading && transactions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.infoText}>No transactions yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={transactions}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TransactionItem
          transaction={item}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item.id)}
        />
      )}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default TransactionList;

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: 100,
  },
  center: {
    paddingVertical: 40,
    alignItems: "center",
  },
  infoText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 14,
  },
});
