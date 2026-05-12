import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import CreateGoalScreen from "../modules/goals/screens/CreateGoalScreen";
import GoalsScreen from "../modules/goals/screens/GoalsScreen";
import GrowthScreen from "../modules/growth/screens/GrowthScreen";
import LiabilitiesScreen from "../modules/liabilities/screens/LiabilitiesScreen";

export type GrowthStackParamList = {
  GrowthHome: undefined;
  GoalsHome: undefined;
  CreateGoal: undefined;
  Liabilities: undefined;
};

const Stack = createNativeStackNavigator<GrowthStackParamList>();

const GrowthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="GrowthHome" component={GrowthScreen} />
      <Stack.Screen name="GoalsHome" component={GoalsScreen} />
      <Stack.Screen name="CreateGoal" component={CreateGoalScreen} />
      <Stack.Screen name="Liabilities" component={LiabilitiesScreen} />
    </Stack.Navigator>
  );
};

export default GrowthStack;
