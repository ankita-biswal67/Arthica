// src/navigation/AIStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import AIHomeScreen from "../modules/ai/screens/AIHomeScreen";
import AskAIScreen from "../modules/ai/screens/AskAIScreen";
import AIInsightsScreen from "../modules/ai/screens/AIInsightsScreen";

const Stack = createNativeStackNavigator();

const AIStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 🔹 AI Hub */}
      <Stack.Screen name="AIHome" component={AIHomeScreen} />

      {/* 🔹 Ask AI Coach */}
      <Stack.Screen
        name="AskAI"
        component={AskAIScreen}
        options={{ animation: "slide_from_right" }}
      />

      {/* 🔹 AI Insights */}
      <Stack.Screen
        name="AIInsights"
        component={AIInsightsScreen}
        options={{ animation: "slide_from_right" }}
      />
    </Stack.Navigator>
  );
};

export default AIStack;
