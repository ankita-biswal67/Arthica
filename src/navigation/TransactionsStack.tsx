// src/navigation/TransactionsStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import AddTransactionScreen from "../modules/transactions/screens/AddTransactionScreen";
import EditTransactionScreen from "../modules/transactions/screens/EditTransactionScreen";
import TransactionsScreen from "../modules/transactions/screens/TransactionsScreen";

const Stack = createNativeStackNavigator();

const TransactionsStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TransactionsMain" component={TransactionsScreen} />
      <Stack.Screen name="AddTransaction" component={AddTransactionScreen} />
      <Stack.Screen name="EditTransaction" component={EditTransactionScreen} />
    </Stack.Navigator>
  );
};

export default TransactionsStack;
