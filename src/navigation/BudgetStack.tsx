// src/navigation/BudgetStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import BudgetScreen from "../modules/budget/screens/BudgetScreen";

const Stack = createNativeStackNavigator();

const BudgetStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="BudgetHome" component={BudgetScreen} />
    </Stack.Navigator>
  );
};

export default BudgetStack;
