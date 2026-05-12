import React, { useState } from "react";
import {
    ActivityIndicator,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../../core/context/AuthContext";

const EmailVerificationScreen = () => {
  const { firebaseUser, resendVerification, checkVerification, signOut } =
    useAuth();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleResend = async () => {
    try {
      setLoading(true);
      await resendVerification();
      setMessage("Verification email sent again.");
    } catch (err: any) {
      setMessage(err.message || "Failed to resend email.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheck = async () => {
    try {
      setLoading(true);
      const verified = await checkVerification();

      if (!verified) {
        setMessage("Email not verified yet. Please check again.");
      }
    } catch (err: any) {
      setMessage("Verification check failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Image
            source={require("../../../../assets/logo/icon.png")}
            style={styles.logo}
          />
          <Text style={styles.brandText}>Arthica</Text>

          <Text style={styles.title}>Verify your email</Text>
          <Text style={styles.subtitle}>
            We’ve sent a verification link to:
          </Text>

          <Text style={styles.email}>{firebaseUser?.email}</Text>

          <Text style={styles.instructions}>
            Please check your inbox and click the verification link before
            continuing.
          </Text>

          {message && <Text style={styles.messageText}>{message}</Text>}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleCheck}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>
                I’ve Verified My Email
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleResend}
            disabled={loading}
          >
            <Text style={styles.secondaryText}>Resend Verification Email</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EmailVerificationScreen;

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

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 28,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.15,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
    alignItems: "center",
  },

  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 8,
  },

  brandText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 18,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 6,
    textAlign: "center",
  },

  email: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "600",
    marginBottom: 14,
  },

  instructions: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginBottom: 20,
  },

  messageText: {
    fontSize: 13,
    color: "#10B981",
    marginBottom: 10,
    textAlign: "center",
  },

  primaryButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: "center",
    width: "100%",
    marginBottom: 12,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  secondaryButton: {
    marginBottom: 16,
  },

  secondaryText: {
    color: "#7C3AED",
    fontSize: 14,
    fontWeight: "600",
  },

  logoutButton: {
    marginTop: 6,
  },

  logoutText: {
    color: "#EF4444",
    fontSize: 13,
  },
});
