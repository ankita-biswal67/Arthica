// src/navigation/AppStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import { useAuth } from "../core/context/AuthContext";
import MainAppLayout from "./MainAppLayout";
import SettingsStack from "./SettingsStack";

const Stack = createNativeStackNavigator();

const AppStack: React.FC = () => {
  const { userDoc, loading } = useAuth();

  if (loading) return null;
  if (!userDoc?.mode) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainApp" component={MainAppLayout} />
      <Stack.Screen name="Settings" component={SettingsStack} />
    </Stack.Navigator>
  );
};

export default AppStack;
