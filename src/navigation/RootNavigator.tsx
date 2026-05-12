import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../core/context/AuthContext";
import EmailVerificationScreen from "../modules/auth/screens/EmailVerificationScreen";
import AppStack from "./AppStack";
import AuthStack from "./AuthStack";
import OnboardingStack from "./OnboardingStack";

const RootNavigator = () => {
  const { firebaseUser, userDoc, loading } = useAuth();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0B1020",
        }}
      >
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  // Not authenticated
  if (!firebaseUser) {
    return <AuthStack />;
  }

  // Authenticated but not verified
  if (!firebaseUser.emailVerified) {
    return <EmailVerificationScreen />;
  }

  // Verified but onboarding not complete
  if (!userDoc?.onboardingCompleted) {
    return <OnboardingStack />;
  }

  // Fully verified + onboarded
  return <AppStack />;
};

export default RootNavigator;
