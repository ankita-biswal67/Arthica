// src\modules\auth\components\LandingSlide.tsx

import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

interface LandingSlideProps {
  title: string;
  description?: string;
  highlightWord?: string;
}

const LandingSlide: React.FC<LandingSlideProps> = ({
  title,
  description,
  highlightWord,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {highlightWord && title.includes(highlightWord) ? (
          <>
            {title.split(highlightWord)[0]}
            <Text style={styles.highlight}>{highlightWord}</Text>
            {title.split(highlightWord)[1]}
          </>
        ) : (
          title
        )}
      </Text>

      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
};

export default LandingSlide;

const styles = StyleSheet.create({
  container: {
    width,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  highlight: {
    color: "#38BDF8",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "rgba(255,255,255,0.75)",
    lineHeight: 22,
  },
});
