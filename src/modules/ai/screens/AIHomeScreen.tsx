// src/modules/ai/screens/AIHomeScreen.tsx

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AIOptionCard from "../components/AIOptionCard";

const AIHomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      
      {/* Header Section */}
      <View style={styles.headerSection}>
        <Text style={styles.title}>AI Intelligence</Text>
        <Text style={styles.subtitle}>
          Your personal financial intelligence engine.
        </Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        <AIOptionCard
          title="Ask AI Coach"
          subtitle="Get instant financial clarity and guidance"
          onPress={() => navigation.navigate("AskAI")}
        />

        <AIOptionCard
          title="AI Insights"
          subtitle="View your monthly intelligence report"
          onPress={() => navigation.navigate("AIInsights")}
        />
      </View>
    </View>
  );
};

export default AIHomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
    paddingHorizontal: 28,
    paddingTop: 40,
  },

  headerSection: {
    marginBottom: 36,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 20,
  },

  optionsContainer: {
    marginTop: 10,
  },
});
