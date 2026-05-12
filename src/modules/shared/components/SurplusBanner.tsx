import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  amount: number;
  onConfirm: () => void;
}

const SurplusBanner: React.FC<Props> = ({ amount, onConfirm }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          ₹{amount.toLocaleString()} available from last month
        </Text>

        <Text style={styles.subtitle}>Allocate it to your savings now.</Text>

        <TouchableOpacity style={styles.button} onPress={onConfirm}>
          <Text style={styles.buttonText}>Add to Savings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SurplusBanner;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#4F46E5",
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  button: {
    marginTop: 12,
    backgroundColor: "#4F46E5",
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
