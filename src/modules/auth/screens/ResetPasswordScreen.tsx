import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../../core/context/AuthContext";

const ResetPasswordScreen = () => {
  const navigation = useNavigation<any>();
  const { resetPassword } = useAuth(); // ✅ Hook INSIDE component

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleReset = async () => {
    setError(null);
    setSuccess(false);

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      await resetPassword(email); // ✅ Using context
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to send reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Image
              source={require("../../../../assets/logo/icon.png")}
              style={styles.logo}
            />
            <Text style={styles.brandText}>Arthica</Text>

            <Text style={styles.title}>Reset your password</Text>
            <Text style={styles.subtitle}>
              Enter your email and we’ll send you reset instructions.
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}
            {success && (
              <Text style={styles.successText}>
                Password reset email sent successfully.
              </Text>
            )}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleReset}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.primaryButtonText}>Send Reset Link</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.backText}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ResetPasswordScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 28,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.15,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },

  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 8,
  },

  brandText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#7C3AED",
    textAlign: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 24,
    textAlign: "center",
  },

  inputContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    color: "#94A3B8",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#111827",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: "#FFFFFF",
    fontSize: 14,
  },

  primaryButton: {
    marginTop: 10,
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  backText: {
    marginTop: 18,
    textAlign: "center",
    color: "#7C3AED",
    fontSize: 14,
    fontWeight: "600",
  },

  errorText: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 10,
  },

  successText: {
    color: "#10B981",
    fontSize: 13,
    marginBottom: 10,
  },
});
