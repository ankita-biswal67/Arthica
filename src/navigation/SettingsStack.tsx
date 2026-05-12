// src/navigation/SettingsStack.tsx

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import SettingsScreen from "../modules/settings/screens/SettingsScreen";
// Future:
// import EditProfileScreen from "../modules/settings/screens/EditProfileScreen";

export type SettingsStackParamList = {
  SettingsMain: undefined;
  // EditProfile: undefined;
};

const Stack = createNativeStackNavigator<SettingsStackParamList>();

const SettingsStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0B1020",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "600",
        },
        contentStyle: {
          backgroundColor: "#0B1020",
        },
      }}
    >
      <Stack.Screen
        name="SettingsMain"
        component={SettingsScreen}
        options={{
          title: "Settings",
        }}
      />

      {/*
      Future screens go here:

      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          title: "Edit Profile",
        }}
      />
      */}
    </Stack.Navigator>
  );
};

export default SettingsStack;
