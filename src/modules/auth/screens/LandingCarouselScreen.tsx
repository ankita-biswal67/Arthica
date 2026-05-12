import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const Logo = require("../../../../assets/logo/icon.png");

const { width, height } = Dimensions.get("window");

const slides = [
  {
    title: "Understand your money clearly.",
    description:
      "AI-powered insights that turn financial confusion into clarity.",
  },
  {
    title: "Track expenses automatically.",
    description: "Categorised transactions and spending patterns in one place.",
  },
  {
    title: "Make smarter financial decisions.",
    description: "Clear explanations. Intelligent suggestions. Full control.",
  },
];

const LandingCarouselScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withTiming(-10, {
        duration: 2500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
  }, []);

  const animatedLogoStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  const goNext = () => {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: activeIndex + 1,
      });
    } else {
      navigation.navigate("Signup");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Glow Layers */}
      <View style={styles.purpleGlow} />
      <View style={styles.indigoGlow} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Animated.Image
            source={Logo}
            style={[styles.logo, animatedLogoStyle]}
          />
        </View>

        <FlatList
          ref={flatListRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          renderItem={({ item, index }) => (
            <View style={styles.slide}>
              <View style={styles.mockCard}>
                <Text style={styles.mockText}>
                  {index === 0
                    ? "₹ 52,430 Total Balance"
                    : index === 1
                      ? "Domino’s ₹397\nUber ₹240\nAmazon ₹1,299"
                      : "You spent 18% more on food this month."}
                </Text>
              </View>

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          )}
        />

        {/* Bottom */}
        <View style={styles.bottomSection}>
          <View style={styles.dotsContainer}>
            {slides.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, activeIndex === index && styles.activeDot]}
              />
            ))}
          </View>

          <TouchableOpacity onPress={goNext}>
            <LinearGradient
              colors={["#4F46E5", "#7C3AED"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                {activeIndex === slides.length - 1 ? "GET STARTED" : "CONTINUE"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {activeIndex === slides.length - 1 && (
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginText}>
                Already have an account? Login
              </Text>
            </TouchableOpacity>
          )}

          <Text style={styles.termsText}>
            By continuing you agree to our Terms of Service & Privacy Policy
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LandingCarouselScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  purpleGlow: {
    position: "absolute",
    top: -100,
    left: -100,
    width: 300,
    height: 300,
    backgroundColor: "#7C3AED",
    opacity: 0.2,
    borderRadius: 150,
  },

  indigoGlow: {
    position: "absolute",
    bottom: -120,
    right: -120,
    width: 300,
    height: 300,
    backgroundColor: "#4F46E5",
    opacity: 0.2,
    borderRadius: 150,
  },

  container: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 28,
    paddingVertical: 12,
  },

  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
  },

  slide: {
    width,
    alignItems: "center",
    paddingHorizontal: 28,
    paddingTop: height * 0.08,
  },

  mockCard: {
    width: width * 0.75,
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#1E293B",
    marginBottom: 40,
  },

  mockText: {
    color: "#FFFFFF",
    fontSize: 15,
    lineHeight: 22,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 14,
  },

  description: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 320,
  },

  bottomSection: {
    marginTop: "auto",
    paddingHorizontal: 28,
    paddingBottom: 28,
  },

  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 18,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.4)",
    marginHorizontal: 4,
  },

  activeDot: {
    width: 16,
    backgroundColor: "#7C3AED",
  },

  primaryButton: {
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 16,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 1,
  },

  loginText: {
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 10,
    fontSize: 14,
  },

  termsText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    lineHeight: 16,
  },
});
