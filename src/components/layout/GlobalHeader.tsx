// src/components/layout/GlobalHeader.tsx

import { Ionicons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import {
  useNavigation,
  useNavigationState,
} from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const GlobalHeader: React.FC = () => {
  const navigation = useNavigation<any>();

  // 🔥 Detect current top-level route
  const currentRoute = useNavigationState(
    (state) => state.routes[state.index]?.name
  );

  const isAI = currentRoute === "AI";

  return (
    <View style={styles.container}>
      {/* LEFT: LOGO (AI ENTRY WITH GLOW) */}
      <TouchableOpacity
        activeOpacity={isAI ? 1 : 0.8}
        style={styles.logoWrapper}
      >
        {/* Glow */}
        <View
          style={[
            styles.glow,
            isAI && styles.disabledGlow, // subtle state change
          ]}
        />

        <Image
          source={require("../../../assets/logo/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* CENTER: BRAND NAME */}
      <View style={styles.centerContainer}>
        <MaskedView maskElement={<Text style={styles.brandText}>Arthica</Text>}>
          <LinearGradient
            colors={["#22D3EE", "#8B5CF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.brandText, { opacity: 0 }]}>Arthica</Text>
          </LinearGradient>
        </MaskedView>
      </View>

      {/* RIGHT: SETTINGS */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Settings")}
        style={styles.iconButton}
        activeOpacity={0.7}
      >
        <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

export default GlobalHeader;

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: "#0B1020",
    paddingHorizontal: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logoWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },

  glow: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#7C3AED",
    opacity: 0.18,
  },

  disabledGlow: {
    opacity: 0.1, // slightly reduced glow when inside AI
  },

  logo: {
    width: 30,
    height: 30,
  },

  centerContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },

  brandText: {
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  iconButton: {
    padding: 6,
  },
});
