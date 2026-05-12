// src/modules/auth/screens/PersonalProfileScreen.tsx

import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import { updatePersonalProfile } from "../../../core/services/onboardingService";

const PersonalProfileScreen = () => {
  const { firebaseUser, completeProfileSetup } = useAuth();

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [occupation, setOccupation] = useState<string>("");
  const [incomeRange, setIncomeRange] = useState<string>("");
  const [confidence, setConfidence] = useState<"low" | "medium" | "high" | "">(
    "",
  );

  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!fullName.trim()) {
      Alert.alert("Full name required");
      return false;
    }

    if (!dob.trim()) {
      Alert.alert("Date of birth required (YYYY-MM-DD)");
      return false;
    }

    if (!occupation.trim()) {
      Alert.alert("Select your occupation type");
      return false;
    }

    if (!incomeRange.trim()) {
      Alert.alert("Select your monthly income range");
      return false;
    }

    if (!confidence) {
      Alert.alert("Select your financial confidence level");
      return false;
    }

    return true;
  };

  const handleFinish = async () => {
    if (!firebaseUser) return;
    if (!validate()) return;

    try {
      setLoading(true);

      await updatePersonalProfile(firebaseUser.uid, {
        fullName: fullName.trim(),
        dateOfBirth: dob.trim(),
        occupationType: occupation,
        monthlyIncomeRange: incomeRange,
        financialConfidenceLevel: confidence as "low" | "medium" | "high",
      });

      await completeProfileSetup();
    } catch (err) {
      console.error("Personal onboarding error:", err);
      Alert.alert("Failed to complete onboarding");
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Personal Profile</Text>
          <Text style={styles.subtitle}>
            Help us understand your financial starting point.
          </Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={fullName}
            onChangeText={setFullName}
            style={styles.input}
          />

          <TextInput
            placeholder="Date of Birth (YYYY-MM-DD)"
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={dob}
            onChangeText={setDob}
            style={styles.input}
          />

          <Text style={styles.sectionLabel}>Occupation Type</Text>
          <View style={styles.optionContainer}>
            {["student", "salaried", "freelancer", "other"].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.optionButton,
                  occupation === type && styles.optionSelected,
                ]}
                onPress={() => setOccupation(type)}
              >
                <Text style={styles.optionText}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Monthly Income Range</Text>
          <View style={styles.optionContainer}>
            {[
              "Below ₹25,000",
              "₹25,000 – ₹50,000",
              "₹50,000 – ₹1,00,000",
              "Above ₹1,00,000",
            ].map((range) => (
              <TouchableOpacity
                key={range}
                style={[
                  styles.optionButton,
                  incomeRange === range && styles.optionSelected,
                ]}
                onPress={() => setIncomeRange(range)}
              >
                <Text style={styles.optionText}>{range}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Financial Confidence Level</Text>

          <View style={styles.confidenceContainer}>
            {["low", "medium", "high"].map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.confidenceButton,
                  confidence === level && styles.confidenceSelected,
                ]}
                onPress={() =>
                  setConfidence(level as "low" | "medium" | "high")
                }
              >
                <Text style={styles.confidenceText}>
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleFinish}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Finish</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default PersonalProfileScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  container: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 60,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 28,
  },

  input: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    color: "#FFFFFF",
    marginBottom: 18,
    fontSize: 14,
  },

  sectionLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 10,
    marginBottom: 10,
  },

  optionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 18,
  },

  optionButton: {
    backgroundColor: "#1E293B",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 10,
  },

  optionSelected: {
    backgroundColor: "#4F46E5",
  },

  optionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  confidenceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  confidenceButton: {
    flex: 1,
    backgroundColor: "#1E293B",
    paddingVertical: 14,
    borderRadius: 16,
    marginHorizontal: 4,
    alignItems: "center",
  },

  confidenceSelected: {
    backgroundColor: "#4F46E5",
  },

  confidenceText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  primaryButton: {
    height: 52,
    borderRadius: 20,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
