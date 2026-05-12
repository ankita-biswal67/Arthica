import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
  onPress: () => void;
  loading: boolean;
}

const InsightRefreshCard: React.FC<Props> = ({
  onPress,
  loading,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      disabled={loading}
      style={styles.wrapper}
    >
      <LinearGradient
        colors={["#4F46E5", "#7C3AED"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Text style={styles.title}>
              Update Financial Insight
            </Text>
            <Text style={styles.subtitle}>
              Re-run AI analysis with latest data
            </Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default InsightRefreshCard;

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 10,
    borderRadius: 18,
    overflow: "hidden",
  },

  gradient: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 18,
  },

  title: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
    marginBottom: 4,
  },

  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
});