import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import TransactionForm from "../components/TransactionForm";
import { useTransactions } from "../hooks/useTransactions";

const AddTransactionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { userDoc } = useAuth();
  const { addTransaction } = useTransactions();

  const mode = userDoc?.mode === "student" ? "student" : "personal";

  const handleSubmit = async (data: {
    amount: number;
    type: "income" | "expense";
    category: string;
    paymentMethod?: "upi" | "cash" | "card" | "bank";
    note?: string;
  }) => {
    await addTransaction(data);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TransactionForm mode={mode} onSubmit={handleSubmit} />
    </View>
  );
};

export default AddTransactionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
    paddingTop: 20,
  },
});
