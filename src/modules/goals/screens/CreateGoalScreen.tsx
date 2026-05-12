import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../hooks/useGoals";

const CreateGoalScreen = () => {
  const navigation = useNavigation();
  const { createNewGoal } = useGoals();

  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");

  const handleCreate = async () => {
    if (!title || !targetAmount) return;

    await createNewGoal(title, Number(targetAmount));
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.inner}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Text style={styles.header}>Create Goal</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Goal Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Emergency Fund"
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[styles.label, { marginTop: 20 }]}>Target Amount</Text>
          <TextInput
            style={styles.input}
            placeholder="50000"
            placeholderTextColor="rgba(255,255,255,0.5)"
            keyboardType="numeric"
            value={targetAmount}
            onChangeText={setTargetAmount}
          />
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
          <Text style={styles.primaryButtonText}>Create Goal</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateGoalScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  inner: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
  },
  label: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  input: {
    marginTop: 8,
    backgroundColor: "#111827",
    borderRadius: 14,
    padding: 16,
    color: "#FFFFFF",
  },
  primaryButton: {
    marginTop: 30,
    backgroundColor: "#4F46E5",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});
