import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
  title: string;
  subtitle: string;
  onPress: () => void;
}

const AIOptionCard: React.FC<Props> = ({
  title,
  subtitle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <LinearGradient
        colors={["#4F46E5", "#7C3AED"]}
        style={styles.accentBar}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AIOptionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",
  },

  accentBar: {
    height: 4,
    width: "100%",
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 14,
    marginTop: 6,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 20,
  },
});
