// src/navigation/BottomTabs.tsx

import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";

import DashboardScreen from "../modules/dashboard/screens/DashboardScreen";
import BudgetStack from "./BudgetStack";
import GrowthStack from "./GrowthStack";
import TransactionsStack from "./TransactionsStack";
import AIStack from "./AIStack";

const Tab = createBottomTabNavigator();

const BottomTabs: React.FC = () => {

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,

          // 🔥 CHANGE #1 — Dynamic spacing per route
          

          tabBarActiveTintColor: "#6366F1",
          tabBarInactiveTintColor: "rgba(255,255,255,0.5)",

          tabBarIcon: ({ color, focused }) => {
            const size = focused ? 24 : 22;

            if (route.name === "Dashboard") {
              return (
                <Ionicons
                  name={focused ? "home" : "home-outline"}
                  size={size}
                  color={color}
                />
              );
            }

            if (route.name === "Transactions") {
              return (
                <Ionicons
                  name={focused ? "receipt" : "receipt-outline"}
                  size={size}
                  color={color}
                />
              );
            }

            if (route.name === "Budget") {
              return (
                <Ionicons
                  name={focused ? "wallet" : "wallet-outline"}
                  size={size}
                  color={color}
                />
              );
            }

            if (route.name === "Growth") {
              return (
                <Ionicons
                  name={focused ? "trending-up" : "trending-up-outline"}
                  size={size}
                  color={color}
                />
              );
            }

            // 🚫 No icon for AI tab
            if (route.name === "AI") {
              return null;
            }

            return null;
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Transactions" component={TransactionsStack} />
        <Tab.Screen name="Budget" component={BudgetStack} />
        <Tab.Screen name="Growth" component={GrowthStack} />
        <Tab.Screen
  name="AI"
  component={AIStack}
  options={{
    tabBarIcon: ({ color, focused }) => (
      <Ionicons
        name={focused ? "sparkles" : "sparkles-outline"}
        size={focused ? 24 : 22}
        color={color}
      />
    ),
  }}
/>

      </Tab.Navigator>
    </View>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    height: 65,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 15 : 8,
    backgroundColor: "#0F172A",
    borderTopWidth: 0,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
  },

  tabItem: {
    paddingTop: 6,
  },

  centerButtonWrapper: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 65 : 60,
    left: "50%",
    transform: [{ translateX: -32 }],
  },
});
