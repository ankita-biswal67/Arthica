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

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  const { signUp } = useAuth(); // 👈 move here

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getPasswordStrength = () => {
    if (password.length < 6) return { label: "Weak", color: "#EF4444" };
    if (password.length < 10) return { label: "Medium", color: "#F59E0B" };
    return { label: "Strong", color: "#10B981" };
  };

  const handleSignup = async () => {
    setError(null);

    if (!email || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await signUp(email, password);

      // ❌ REMOVE manual navigation
      // navigation.navigate("EmailVerification");

      // Do nothing.
      // RootNavigator will automatically render EmailVerificationScreen
      // because firebaseUser.emailVerified === false
    } catch (err: any) {
      setError(err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const strength = getPasswordStrength();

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

            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>
              Start your financial clarity journey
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

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              {password.length > 0 && (
                <Text style={[styles.strengthText, { color: strength.color }]}>
                  Strength: {strength.label}
                </Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.primaryButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginText}>
                Already have an account? Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;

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

  title: {
    fontSize: 26,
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

  strengthText: {
    marginTop: 6,
    fontSize: 12,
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

  loginText: {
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
});
