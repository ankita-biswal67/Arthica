// src/modules/dashboard/components/DashboardGreeting.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../core/context/AuthContext";

const DashboardGreeting: React.FC = () => {
  const { firebaseUser, userDoc } = useAuth();

  const displayName =
    userDoc?.displayName ||
    firebaseUser?.displayName ||
    firebaseUser?.email?.split("@")[0] ||
    "there";

  const mode = userDoc?.mode;

  const getSubtitle = () => {
    if (mode === "student") {
      return "You're building financial confidence one step at a time.";
    }

    return "Here’s your financial overview for this month.";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hey {displayName} 👋</Text>

      <Text style={styles.subtitle}>{getSubtitle()}</Text>
    </View>
  );
};

export default DashboardGreeting;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 28,
    marginTop: 24,
    marginBottom: 16,
  },
  greeting: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
  },
});
