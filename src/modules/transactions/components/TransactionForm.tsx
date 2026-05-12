// src/modules/transactions/components/TransactionForm.tsx

import React, { useEffect, useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import {
    PaymentMethod,
    Transaction,
    TransactionType,
} from "../../../types/transaction.types";

import {
    getExpenseCategories,
    getIncomeCategories,
    getStudentCategoryEmoji,
} from "../constants/categories";

interface TransactionFormProps {
  mode: "student" | "personal";
  initialValues?: Transaction;
  onSubmit: (data: {
    amount: number;
    type: TransactionType;
    category: string;
    paymentMethod?: PaymentMethod;
    note?: string;
  }) => Promise<void>;
}

const TransactionForm: React.FC<TransactionFormProps> = ({
  mode,
  initialValues,
  onSubmit,
}) => {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    PaymentMethod | undefined
  >();
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  // ----------------------------------------------------
  // Prefill for Edit
  // ----------------------------------------------------
  useEffect(() => {
    if (initialValues) {
      setAmount(initialValues.amount.toString());
      setType(initialValues.type);
      setCategory(initialValues.category);
      setPaymentMethod(initialValues.paymentMethod);
      setNote(initialValues.note ?? "");
    }
  }, [initialValues]);

  // ----------------------------------------------------
  // Category List Based On Mode + Type
  // ----------------------------------------------------
  const categories =
    type === "income" ? getIncomeCategories(mode) : getExpenseCategories(mode);

  // ----------------------------------------------------
  // Submit Handler
  // ----------------------------------------------------
  const handleSubmit = async () => {
    if (!amount || Number(amount) <= 0) {
      return;
    }

    if (!category) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        amount: Number(amount),
        type,
        category,
        paymentMethod,
        note: note || undefined,
      });

      if (!initialValues) {
        setAmount("");
        setCategory("");
        setNote("");
        setPaymentMethod(undefined);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* TYPE TOGGLE */}
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeButton, type === "income" && styles.activeType]}
          onPress={() => setType("income")}
        >
          <Text style={styles.typeText}>Income</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeButton, type === "expense" && styles.activeType]}
          onPress={() => setType("expense")}
        >
          <Text style={styles.typeText}>Expense</Text>
        </TouchableOpacity>
      </View>

      {/* AMOUNT */}
      <TextInput
        placeholder="Amount"
        placeholderTextColor="rgba(255,255,255,0.5)"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      {/* CATEGORY */}
      <View style={styles.categoryContainer}>
        {categories.map((cat) => {
          const emoji =
            mode === "student" ? getStudentCategoryEmoji(cat) : null;

          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                category === cat && styles.activeCategory,
              ]}
              onPress={() => setCategory(cat)}
            >
              <Text style={styles.categoryText}>
                {emoji ? `${emoji} ` : ""}
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* PAYMENT METHOD */}
      {!(mode === "student" && type === "income") && (
        <View style={styles.row}>
          {["upi", "cash", "card", "bank"].map((method) => (
            <TouchableOpacity
              key={method}
              style={[
                styles.methodButton,
                paymentMethod === method && styles.activeCategory,
              ]}
              onPress={() => setPaymentMethod(method as PaymentMethod)}
            >
              <Text style={styles.categoryText}>{method}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* NOTE */}
      <TextInput
        placeholder="Add note (optional)"
        placeholderTextColor="rgba(255,255,255,0.5)"
        value={note}
        onChangeText={setNote}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      {/* SUBMIT */}
      <TouchableOpacity
        style={styles.submitButton}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.submitText}>
          {initialValues ? "Update Transaction" : "Add Transaction"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TransactionForm;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: "#111827",
    alignItems: "center",
  },
  activeType: {
    backgroundColor: "#4F46E5",
  },
  typeText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 16,
    color: "#FFFFFF",
    marginBottom: 16,
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: "#111827",
  },
  activeCategory: {
    backgroundColor: "#7C3AED",
  },
  categoryText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  methodButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: "#111827",
    alignItems: "center",
  },
  submitButton: {
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 22,
    backgroundColor: "#4F46E5",
    alignItems: "center",
  },
  submitText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});
