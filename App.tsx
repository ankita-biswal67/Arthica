import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { AuthProvider } from "./src/core/context/AuthContext";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
