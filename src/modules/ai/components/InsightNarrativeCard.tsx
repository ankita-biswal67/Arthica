import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  headline: string;
  summary: string;
  focusArea: string;
}

const InsightNarrativeCard: React.FC<Props> = ({
  headline,
  summary,
  focusArea,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.headline}>
        {headline}
      </Text>

      <Text style={styles.summary}>
        {summary}
      </Text>

      <Text style={styles.focus}>
        Focus Area: {focusArea}
      </Text>
    </View>
  );
};

export default InsightNarrativeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
  },

  headline: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 10,
  },

  summary: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 20,
    marginBottom: 12,
  },

  focus: {
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
  },
});