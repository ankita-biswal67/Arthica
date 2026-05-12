import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import { useMonthlyInsight } from "../hooks/useMonthlyInsight";

import InsightHeader from "../components/InsightHeader";
import InsightScoreCard from "../components/InsightScoreCard";
import InsightNarrativeCard from "../components/InsightNarrativeCard";
import InsightRefreshCard from "../components/InsightRefreshCard";

const AIInsightsScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const {
    insight,
    mode,
    loading,
    regenerating,
    error,
    regenerate,
  } = useMonthlyInsight();

  // 🔥 Hide bottom tabs while inside AskAI
    useEffect(() => {
      const parent = navigation.getParent();
  
      parent?.setOptions({
        tabBarStyle: { display: "none" },
      });
  
      return () => {
        parent?.setOptions({
          tabBarStyle: {
            position: "absolute",
            height: 65,
            paddingTop: 12,
            paddingBottom: Platform.OS === "ios" ? 15 : 8,
            backgroundColor: "#0F172A",
            borderTopWidth: 0,
          },
        });
      };
    }, []);

  /**
   * ============================
   * Loading State (Initial Only)
   * ============================
   */
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#7C3AED" />
        <Text style={styles.loadingText}>
          Preparing your financial intelligence report...
        </Text>
      </View>
    );
  }

  /**
   * ============================
   * Error State
   * ============================
   */
  if (error || !insight) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorTitle}>Insight Unavailable</Text>
        <Text style={styles.errorText}>
          We couldn’t load your monthly insight.
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={regenerate}
          activeOpacity={0.85}
        >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  /**
   * ============================
   * Success State
   * ============================
   */

  const {
    monthId,
    publicInsight,
    metrics,
    generatedAt,
  } = insight;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={regenerating}
          onRefresh={regenerate}
          tintColor="#7C3AED"
        />
      }
    >
      {/* Header */}
      <InsightHeader monthId={monthId} />

      {/* Last Updated */}
      <Text style={styles.updatedText}>
        Last updated: {new Date(generatedAt).toLocaleString()}
      </Text>

      {/* Score Card */}
      <InsightScoreCard
        disciplineScore={metrics.disciplineScore}
        riskScore={metrics.riskScore}
        health={metrics.financialHealthLevel}
      />

      {/* Narrative Card */}
      <InsightNarrativeCard
        headline={publicInsight.headline}
        summary={publicInsight.summary}
        focusArea={publicInsight.focusArea}
      />

      {/* Premium Refresh Card */}
      <InsightRefreshCard
        onPress={regenerate}
        loading={regenerating}
      />
    </ScrollView>
  );
};

export default AIInsightsScreen;

/**
 * =====================================
 * Styles (Premium Dark System)
 * =====================================
 */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 50,
    paddingBottom: 40,
  },

  centerContainer: {
    flex: 1,
    backgroundColor: "#0B1020",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
  },

  loadingText: {
    marginTop: 16,
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    textAlign: "center",
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  errorText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 20,
    textAlign: "center",
  },

  retryButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 18,
  },

  retryText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  updatedText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.4)",
    marginBottom: 18,
  },
});