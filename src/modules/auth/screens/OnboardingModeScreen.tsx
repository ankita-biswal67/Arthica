// src/modules/auth/screens/OnboardingModeScreen.tsx

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import { OnboardingStackParamList } from "../../../navigation/OnboardingStack";
import { UserMode } from "../../../types/user";

type NavigationProp = NativeStackNavigationProp<
  OnboardingStackParamList,
  "OnboardingMode"
>;

const OnboardingModeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { setUserMode } = useAuth();

  const [selected, setSelected] = useState<UserMode | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!selected) return;

    try {
      setLoading(true);

      // 🔒 Save mode only (do NOT complete onboarding yet)
      await setUserMode(selected);

      // Navigate to respective profile screen
      if (selected === "student") {
        navigation.navigate("StudentProfile");
      } else {
        navigation.navigate("PersonalProfile");
      }
    } catch (err) {
      console.error("Mode selection error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={["#0B1020", "#111827", "#1E1B4B"]}
        style={styles.container}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Choose your mode</Text>
          <Text style={styles.subtitle}>
            How will you primarily use Arthica?
          </Text>

          {/* STUDENT CARD */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelected("student")}
            style={[styles.card, selected === "student" && styles.cardSelected]}
          >
            <Text style={styles.cardTitle}>🎓 Student</Text>
            <Text style={styles.cardDescription}>
              Designed for students managing pocket money, savings goals, and
              building financial confidence.
            </Text>
          </TouchableOpacity>

          {/* PERSONAL CARD */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setSelected("personal")}
            style={[
              styles.card,
              selected === "personal" && styles.cardSelected,
            ]}
          >
            <Text style={styles.cardTitle}>👤 Personal</Text>
            <Text style={styles.cardDescription}>
              Full financial tracking with budgeting, spending insights, and
              intelligent financial analysis.
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.primaryButton, !selected && { opacity: 0.5 }]}
            disabled={!selected || loading}
            onPress={handleContinue}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Continue</Text>
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default OnboardingModeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  content: {
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginBottom: 36,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "transparent",
  },

  cardSelected: {
    borderColor: "#4F46E5",
    shadowColor: "#7C3AED",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  cardDescription: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 20,
  },

  primaryButton: {
    marginTop: 10,
    height: 52,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4F46E5",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
