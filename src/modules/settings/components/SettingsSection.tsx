// src/modules/settings/components/SettingsSection.tsx

import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
  children: React.ReactNode;
}

const SettingsSection: React.FC<Props> = ({ title, children }) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.card}>{children}</View>
    </View>
  );
};

export default SettingsSection;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 24,
  },

  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(255,255,255,0.6)",
    marginBottom: 10,
    paddingHorizontal: 4,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
});
