// src/modules/auth/screens/StudentProfileScreen.tsx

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
import { updateStudentProfile } from "../../../core/services/onboardingService";

const StudentProfileScreen = () => {
  const { firebaseUser, completeProfileSetup } = useAuth();

  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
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

    if (!collegeName.trim()) {
      Alert.alert("College / School name required");
      return false;
    }

    if (!graduationYear.trim()) {
      Alert.alert("Graduation year required");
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

      await updateStudentProfile(firebaseUser.uid, {
        fullName: fullName.trim(),
        dateOfBirth: dob.trim(),
        collegeName: collegeName.trim(),
        graduationYear: Number(graduationYear),
        financialConfidenceLevel: confidence as "low" | "medium" | "high",
      });

      await completeProfileSetup();
    } catch (err) {
      console.error("Student onboarding error:", err);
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
          <Text style={styles.title}>Student Profile</Text>
          <Text style={styles.subtitle}>
            Help us personalize your financial journey.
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

          <TextInput
            placeholder="College / School Name"
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={collegeName}
            onChangeText={setCollegeName}
            style={styles.input}
          />

          <TextInput
            placeholder="Graduation Year (e.g. 2027)"
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={graduationYear}
            onChangeText={setGraduationYear}
            keyboardType="numeric"
            style={styles.input}
          />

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

export default StudentProfileScreen;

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
    marginBottom: 10,
    marginTop: 10,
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
