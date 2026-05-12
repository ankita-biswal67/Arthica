// src/navigation/OnboardingStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import OnboardingModeScreen from "../modules/auth/screens/OnboardingModeScreen";
import PersonalProfileScreen from "../modules/auth/screens/PersonalProfileScreen";
import StudentProfileScreen from "../modules/auth/screens/StudentProfileScreen";

export type OnboardingStackParamList = {
  OnboardingMode: undefined;
  StudentProfile: undefined;
  PersonalProfile: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

const OnboardingStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnboardingMode" component={OnboardingModeScreen} />
      <Stack.Screen name="StudentProfile" component={StudentProfileScreen} />
      <Stack.Screen name="PersonalProfile" component={PersonalProfileScreen} />
    </Stack.Navigator>
  );
};

export default OnboardingStack;
