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
import { useGoals } from "../hooks/useGoals";

const GoalsScreen = () => {
  const {
  loading,
  activeGoals,
  createNewGoal,
  addManualAmount,
  allocateFromSavings,
  removeGoal,
} = useGoals();

  const [createVisible, setCreateVisible] = useState(false);
  const [addMoneyVisible, setAddMoneyVisible] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [amountToAdd, setAmountToAdd] = useState("");

  const handleCreateGoal = async () => {
    if (!title.trim()) return;
    if (Number(targetAmount) <= 0) return;

    await createNewGoal(title, Number(targetAmount));

    setCreateVisible(false);
    setTitle("");
    setTargetAmount("");
  };

  const handleAddMoney = async () => {
    if (!selectedGoalId) return;
    if (Number(amountToAdd) <= 0) return;

    await addManualAmount(selectedGoalId, Number(amountToAdd));

    setAddMoneyVisible(false);
    setAmountToAdd("");
  };

  const handleAddFromSavings = async () => {
  if (!selectedGoalId) return;
  if (Number(amountToAdd) <= 0) return;

  await allocateFromSavings(selectedGoalId, Number(amountToAdd));

  setAddMoneyVisible(false);
  setAmountToAdd("");
};

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <Text style={styles.loading}>Loading goals...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.header}>Goals</Text>

        <Text style={styles.subtitle}>
          Build discipline. Turn income into intention.
        </Text>

        {activeGoals.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No Goals Yet</Text>
            <Text style={styles.emptySubtitle}>
              Start building your future today.
            </Text>
          </View>
        )}

        {activeGoals.map((goal) => {
          const progress = (goal.savedAmount / goal.targetAmount) * 100;

          const percent = Math.min(progress, 100);

          return (
            <View key={goal.id} style={styles.card}>
              <View style={styles.cardTopRow}>
                <Text style={styles.goalTitle}>{goal.title}</Text>

                <View style={styles.percentBadge}>
                  <Text style={styles.percentText}>{percent.toFixed(0)}%</Text>
                </View>
              </View>

              <Text style={styles.goalAmount}>
                ₹{goal.savedAmount.toLocaleString()} / ₹
                {goal.targetAmount.toLocaleString()}
              </Text>

              <View style={styles.progressContainer}>
                <View style={[styles.progressFill, { width: `${percent}%` }]} />
              </View>

              <View style={styles.cardActions}>
                <TouchableOpacity onPress={() => removeGoal(goal.id!)}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => {
                    setSelectedGoalId(goal.id!);
                    setAddMoneyVisible(true);
                  }}
                >
                  <Text style={styles.addButtonText}>Add Money</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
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
                <Text style={styles.modalTitle}>Create Goal</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Goal title"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={title}
                  onChangeText={setTitle}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Target amount"
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={targetAmount}
                  onChangeText={setTargetAmount}
                />

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handleCreateGoal}
                >
                  <Text style={styles.primaryButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* ADD MONEY MODAL */}
      <Modal visible={addMoneyVisible} transparent animationType="slide">
        <TouchableWithoutFeedback onPress={() => setAddMoneyVisible(false)}>
          <View style={styles.overlay}>
            <TouchableWithoutFeedback>
              <View style={styles.sheet}>
                <Text style={styles.modalTitle}>Add Money</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Amount"
                  keyboardType="numeric"
                  placeholderTextColor="rgba(255,255,255,0.5)"
                  value={amountToAdd}
                  onChangeText={setAmountToAdd}
                />

                {/* Add Manually */}
<TouchableOpacity
  style={styles.primaryButton}
  onPress={handleAddMoney}
>
  <Text style={styles.primaryButtonText}>Add Manually</Text>
</TouchableOpacity>

{/* Use Savings */}
<TouchableOpacity
  style={styles.secondaryButton}
  onPress={handleAddFromSavings}
>
  <Text style={styles.secondaryButtonText}>Use Savings</Text>
</TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default GoalsScreen;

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
  goalTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  percentBadge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  percentText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  goalAmount: {
    marginTop: 8,
    color: "rgba(255,255,255,0.7)",
  },
  progressContainer: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    marginTop: 14,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F46E5",
  },
  cardActions: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteText: {
    color: "#EF4444",
    fontSize: 13,
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 14,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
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
});
