import { useNavigation } from "@react-navigation/native";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../../core/context/AuthContext";
import { Transaction } from "../../../types/transaction.types";
import TransactionList from "../components/TransactionList";
import TransactionSummaryCard from "../components/TransactionSummaryCard";
import { getStudentCategoryEmoji } from "../constants/categories";
import { useTransactions } from "../hooks/useTransactions";

const TransactionsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { userDoc } = useAuth();
  const mode = userDoc?.mode;

  const { transactions, loading, summary, deleteTransaction } =
    useTransactions();

  const handleEdit = (transaction: Transaction) => {
    navigation.navigate("EditTransaction", {
      transaction,
    });
  };

  // 🎓 Add emoji only in student mode
  const decoratedTransactions = useMemo(() => {
    if (mode !== "student") return transactions;

    return transactions.map((txn) => ({
      ...txn,
      category: `${getStudentCategoryEmoji(txn.category)} ${txn.category}`,
    }));
  }, [transactions, mode]);

  const title = mode === "student" ? "Your Spending 💸" : "Transactions";

  const subtitle =
    mode === "student"
      ? "Track where your money goes and build better habits."
      : "Track your monthly financial activity";

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      {/* HEADER SECTION */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <TransactionSummaryCard summary={summary} />
      </View>

      {/* LIST SECTION */}
      <View style={styles.listWrapper}>
        <TransactionList
          transactions={decoratedTransactions}
          loading={loading}
          onEdit={handleEdit}
          onDelete={deleteTransaction}
        />
      </View>
    </SafeAreaView>
  );
};

export default TransactionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  headerContainer: {
    paddingHorizontal: 28,
    paddingTop: 20, // balanced top spacing
    paddingBottom: 12, // spacing before list starts
  },
  listWrapper: {
    flex: 1,
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 18,
  },
});
