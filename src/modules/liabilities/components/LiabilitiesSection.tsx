// src/modules/liabilities/components/LiabilitiesSection.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useLiabilities } from "../hooks/useLiabilities";

const LiabilitiesSection = () => {
  const { activeLiabilities, closedLiabilities } = useLiabilities();

  if (activeLiabilities.length === 0 && closedLiabilities.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Liabilities</Text>

      {activeLiabilities.map((liability) => (
        <View key={liability.id} style={styles.card}>
          <Text style={styles.name}>{liability.name}</Text>
          <Text style={styles.amount}>
            ₹{liability.amount.toLocaleString()}
          </Text>
        </View>
      ))}

      {closedLiabilities.length > 0 && (
        <>
          <Text style={styles.closedHeader}>Closed</Text>

          {closedLiabilities.map((liability) => (
            <View key={liability.id} style={styles.closedCard}>
              <Text style={styles.name}>{liability.name}</Text>
              <Text style={styles.closedText}>Closed</Text>
            </View>
          ))}
        </>
      )}
    </View>
  );
};

export default LiabilitiesSection;

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
  },
  closedCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  amount: {
    marginTop: 6,
    color: "rgba(255,255,255,0.7)",
  },
  closedHeader: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    color: "rgba(255,255,255,0.6)",
  },
  closedText: {
    marginTop: 4,
    color: "#7C3AED",
  },
});
