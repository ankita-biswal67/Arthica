// src/components/navigation/ActionCenterButton.tsx

import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  onPress: () => void;
}

const ActionCenterButton: React.FC<Props> = ({ onPress }) => {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1600,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, []);

  const glowSize = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [70, 92],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.45],
  });

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <View style={styles.container}>
        {/* Animated Glow */}
        <Animated.View
          style={[
            styles.glow,
            {
              width: glowSize,
              height: glowSize,
              opacity: glowOpacity,
            },
          ]}
        />

        {/* Gradient Ring */}
        <LinearGradient
          colors={["#6366F1", "#8B5CF6", "#EC4899"]}
          style={styles.gradientRing}
        >
          <View style={styles.innerCircle}>
            <Image
              source={require("../../../assets/logo/icon.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

export default ActionCenterButton;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  glow: {
    position: "absolute",
    backgroundColor: "rgba(139,92,246,0.4)",
    borderRadius: 100,
  },

  gradientRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#8B5CF6",
    shadowOpacity: 0.6,
    shadowRadius: 25,
    elevation: 25,
  },

  innerCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#0B1020",
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 32,
    height: 32,
  },
});
