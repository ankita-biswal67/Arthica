import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  monthId: string;
}

const InsightHeader: React.FC<Props> = ({ monthId }) => {
  return (
    <View style={styles.headerSection}>
      <Text style={styles.monthText}>{monthId}</Text>
      <Text style={styles.screenTitle}>AI Monthly Insight</Text>
    </View>
  );
};

export default InsightHeader;

const styles = StyleSheet.create({
  headerSection: {
    marginBottom: 24,
  },

  monthText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
    marginBottom: 4,
  },

  screenTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});