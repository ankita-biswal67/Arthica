import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import LandingCarouselScreen from "../modules/auth/screens/LandingCarouselScreen";
import LoginScreen from "../modules/auth/screens/LoginScreen";
import ResetPasswordScreen from "../modules/auth/screens/ResetPasswordScreen";
import SignupScreen from "../modules/auth/screens/SignupScreen";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Landing" component={LandingCarouselScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;
