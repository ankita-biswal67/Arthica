import React from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigationState } from "@react-navigation/native";

import GlobalHeader from "../components/layout/GlobalHeader";
import BottomTabs from "./BottomTabs";
import FloatingActionLayer from "./FloatingActionLayer";

const MainAppLayout: React.FC = () => {
  const routeName = useNavigationState((state) => {
    const main = state.routes.find((r) => r.name === "MainApp");
    if (!main || !main.state) return null;

    const tabState: any = main.state;
    const activeTab = tabState.routes[tabState.index];

    if (!activeTab.state) return activeTab.name;

    const nested = activeTab.state.routes[activeTab.state.index];
    return nested.name;
  });

  const hideFAB = routeName === "AskAI";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <GlobalHeader />

        <View style={{ flex: 1 }}>
          <BottomTabs />
        </View>

        {!hideFAB && <FloatingActionLayer />}
      </View>
    </SafeAreaView>
  );
};

export default MainAppLayout;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
});