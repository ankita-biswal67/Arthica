// src/modules/growth/screens/GrowthScreen.tsx

import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "../../../core/context/AuthContext";
import { useGoals } from "../../goals/hooks/useGoals";
import { useLiabilities } from "../../liabilities/hooks/useLiabilities";
import { getSavingsBalance } from "../../savings/services/savingsService";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { GrowthStackParamList } from "../../../navigation/GrowthStack";

const GrowthScreen = () => {
  type NavigationProp = NativeStackNavigationProp<
    GrowthStackParamList,
    "GrowthHome"
  >;

  const navigation = useNavigation<NavigationProp>();
  const { firebaseUser, userDoc } = useAuth();

  const isStudent = userDoc?.mode === "student";

  const { goals } = useGoals();
  const { activeLiabilities } = useLiabilities();

  const [savings, setSavings] = useState(0);

  useEffect(() => {
    if (!firebaseUser?.uid) return;
    getSavingsBalance(firebaseUser.uid).then(setSavings);
  }, [firebaseUser?.uid]);

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.header}>Growth</Text>
        <Text style={styles.subtitle}>
          Manage long-term financial building blocks.
        </Text>

        {/* 🔹 Overview Snapshot */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{goals.length}</Text>
            <Text style={styles.metricLabel}>Active Goals</Text>
          </View>

          {!isStudent && (
            <View style={styles.metricCard}>
              <Text style={styles.metricValue}>{activeLiabilities.length}</Text>
              <Text style={styles.metricLabel}>Liabilities</Text>
            </View>
          )}

          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>₹{savings.toLocaleString()}</Text>
            <Text style={styles.metricLabel}>Savings</Text>
          </View>
        </View>

        {/* 🔹 Navigation Cards */}
        <TouchableOpacity
          style={styles.navCard}
          onPress={() => navigation.navigate("GoalsHome")}
        >
          <Text style={styles.navTitle}>Goals</Text>
          <Text style={styles.navSubtitle}>
            Create targets and build disciplined savings
          </Text>
        </TouchableOpacity>

        {!isStudent && (
          <TouchableOpacity
            style={styles.navCard}
            onPress={() => navigation.navigate("Liabilities")}
          >
            <Text style={styles.navTitle}>Liabilities</Text>
            <Text style={styles.navSubtitle}>
              Reduce obligations and strengthen stability
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default GrowthScreen;

/* ----------------------------------- */
/* 🎨 STYLES */
/* ----------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  content: {
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 120,
    gap: 20,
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

  metricsRow: {
    flexDirection: "row",
    gap: 12,
  },

  metricCard: {
    flex: 1,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 18,
    alignItems: "center",
  },

  metricValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  metricLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
  },

  navCard: {
    backgroundColor: "#111827",
    borderRadius: 22,
    padding: 22,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.12,
    shadowRadius: 15,
    elevation: 6,
  },

  navTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  navSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },
});
