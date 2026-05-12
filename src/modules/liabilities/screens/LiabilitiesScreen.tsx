import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLiabilities } from "../hooks/useLiabilities";

const LiabilitiesScreen = () => {
  const {
    loading,
    activeLiabilities,
    closedLiabilities,
    createNewLiability,
    allocateFromSavings,
    payManually,
    removeLiability,
  } = useLiabilities();

  const [createVisible, setCreateVisible] = useState(false);
  const [allocateVisible, setAllocateVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [interest, setInterest] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");

  const handleCreate = async () => {
    if (!name.trim()) return;
    if (Number(amount) <= 0) return;

    await createNewLiability(
      name,
      Number(amount),
      Number(interest) || 0,
      new Date(dueDate),
    );

    setCreateVisible(false);
    setName("");
    setAmount("");
    setInterest("");
    setDueDate("");
  };

  const handleAllocate = async () => {
    if (!selectedId) return;
    if (Number(paymentAmount) <= 0) return;

    await allocateFromSavings(selectedId, Number(paymentAmount));

    setAllocateVisible(false);
    setPaymentAmount("");
  };

  const handleManualPayment = async () => {
  if (!selectedId) return;
  if (Number(paymentAmount) <= 0) return;

  await payManually(selectedId, Number(paymentAmount));

  setAllocateVisible(false);
  setPaymentAmount("");
};

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <Text style={styles.loading}>Loading liabilities...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.header}>Liabilities</Text>

        <Text style={styles.subtitle}>
          Track obligations. Eliminate pressure.
        </Text>

        {activeLiabilities.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No Active Liabilities</Text>
            <Text style={styles.emptySubtitle}>
              Stay debt-free. Stay disciplined.
            </Text>
          </View>
        )}

        {activeLiabilities.map((liability) => {
  const percentPaid =
    liability.originalAmount > 0
      ? 100 - (liability.amount / liability.originalAmount) * 100
      : 0;

  return (
    <View key={liability.id} style={styles.card}>
      <View style={styles.cardTopRow}>
        <Text style={styles.title}>{liability.name}</Text>

        <TouchableOpacity onPress={() => removeLiability(liability.id!)}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>

      {/* Remaining Amount */}
      <Text style={styles.amount}>
        ₹{liability.amount.toLocaleString()}
      </Text>

      {/* Original Context */}
      <Text style={styles.originalText}>
        of ₹{liability.originalAmount.toLocaleString()}
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressFill,
            { width: `${percentPaid}%` },
          ]}
        />
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>
          {liability.interestRate}% interest
        </Text>
        <Text style={styles.meta}>
          Due: {liability.dueDate?.toLocaleDateString() ?? "-"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.payButton}
        onPress={() => {
          setSelectedId(liability.id!);
          setAllocateVisible(true);
        }}
      >
        <Text style={styles.payButtonText}>Make Payment</Text>
      </TouchableOpacity>
    </View>
  );
})}

        {closedLiabilities.length > 0 && (
          <>
            <Text style={styles.closedHeader}>Closed</Text>

            {closedLiabilities.map((liability) => (
              <View key={liability.id} style={styles.closedCard}>
                <Text style={styles.title}>{liability.name}</Text>
                <Text style={styles.closedText}>Cleared</Text>
              </View>
            ))}
          </>
        )}
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setCreateVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* CREATE MODAL */}
      <Modal visible={createVisible} transparent animationType="slide">
        <TouchableWithoutFeedback onPress={() => setCreateVisible(false)}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View style={styles.sheet}>
                <Text style={styles.modalTitle}>Add Liability</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Name"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={name}
                  onChangeText={setName}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Amount"
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={amount}
                  onChangeText={setAmount}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Interest %"
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={interest}
                  onChangeText={setInterest}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Due Date (YYYY-MM-DD)"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={dueDate}
                  onChangeText={setDueDate}
                />

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleCreate}
                >
                  <Text style={styles.primaryButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* PAYMENT MODAL */}
      <Modal visible={allocateVisible} transparent animationType="slide">
        <TouchableWithoutFeedback onPress={() => setAllocateVisible(false)}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View style={styles.sheet}>
                <Text style={styles.modalTitle}>Make Payment</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Amount"
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={paymentAmount}
                  onChangeText={setPaymentAmount}
                />

                {/* Pay from Savings */}
<TouchableOpacity
  style={styles.primaryButton}
  onPress={handleAllocate}
>
  <Text style={styles.primaryButtonText}>Pay from Savings</Text>
</TouchableOpacity>

{/* Pay Manually */}
<TouchableOpacity
  style={styles.secondaryButton}
  onPress={handleManualPayment}
>
  <Text style={styles.secondaryButtonText}>Pay Manually</Text>
</TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default LiabilitiesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120,
    gap: 18,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  emptySubtitle: {
    marginTop: 6,
    color: "rgba(255,255,255,0.6)",
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 22,
    padding: 20,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  deleteText: {
    color: "#EF4444",
    fontSize: 13,
    fontWeight: "600",
  },
  amount: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  metaRow: {
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  meta: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
  },
  payButton: {
    marginTop: 16,
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: "center",
  },
  payButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  closedHeader: {
    marginTop: 30,
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  closedCard: {
    backgroundColor: "#111827",
    padding: 18,
    borderRadius: 18,
  },
  closedText: {
    marginTop: 4,
    color: "#7C3AED",
  },
  fab: {
    position: "absolute",
    bottom: 90,
    right: 24,
    backgroundColor: "#4F46E5",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  fabText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    backgroundColor: "#111827",
    padding: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  input: {
    marginTop: 20,
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    color: "#FFFFFF",
  },
  primaryButton: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  loading: {
    marginTop: 40,
    textAlign: "center",
    color: "#FFFFFF",
  },
  secondaryButton: {
  marginTop: 12,
  borderRadius: 18,
  paddingVertical: 14,
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#4F46E5",
},
secondaryButtonText: {
  color: "#4F46E5",
  fontWeight: "700",
},
originalText: {
  marginTop: 4,
  fontSize: 13,
  color: "rgba(255,255,255,0.6)",
},
progressContainer: {
  height: 8,
  backgroundColor: "rgba(255,255,255,0.1)",
  borderRadius: 8,
  marginTop: 12,
  overflow: "hidden",
},
progressFill: {
  height: "100%",
  backgroundColor: "#4F46E5",
},
});
