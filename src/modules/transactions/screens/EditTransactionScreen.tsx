import { useNavigation, useRoute } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import { Transaction } from "../../../types/transaction.types";
import TransactionForm from "../components/TransactionForm";
import { useTransactions } from "../hooks/useTransactions";

const EditTransactionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { userDoc } = useAuth();
  const { updateTransaction } = useTransactions();

  const mode = userDoc?.mode === "student" ? "student" : "personal";

  const { transaction } = route.params as {
    transaction: Transaction;
  };

  const handleSubmit = async (data: {
    amount: number;
    type: "income" | "expense";
    category: string;
    paymentMethod?: "upi" | "cash" | "card" | "bank";
    note?: string;
  }) => {
    await updateTransaction({
      transactionId: transaction.id,
      ...data,
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TransactionForm
        mode={mode}
        initialValues={transaction}
        onSubmit={handleSubmit}
      />
    </View>
  );
};

export default EditTransactionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
    paddingTop: 20,
  },
});
