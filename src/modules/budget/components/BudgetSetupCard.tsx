import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const BudgetSetupCard: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.badge}>💎 Premium Insight</Text>

        <Text style={styles.title}>Unlock Budget Intelligence</Text>

        <Text style={styles.subtitle}>
          Set your monthly budget to activate smart tracking, category alerts,
          and health analysis.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Budget")}
        >
          <Text style={styles.buttonText}>Set Monthly Budget</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BudgetSetupCard;

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 22,
    padding: 2,
    backgroundColor: "#4F46E5",
    shadowColor: "#4F46E5",
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  card: {
    backgroundColor: "#111827",
    borderRadius: 22,
    padding: 24,
  },
  badge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#7C3AED",
    marginBottom: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 20,
  },
  button: {
    marginTop: 18,
    backgroundColor: "#4F46E5",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
