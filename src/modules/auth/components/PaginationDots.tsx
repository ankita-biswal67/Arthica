// src/modules/auth/components/PaginationDots.tsx

import React from "react";
import { StyleSheet, View } from "react-native";

interface PaginationDotsProps {
  total: number;
  activeIndex: number;
}

const PaginationDots: React.FC<PaginationDotsProps> = ({
  total,
  activeIndex,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[styles.dot, activeIndex === index && styles.activeDot]}
        />
      ))}
    </View>
  );
};

export default PaginationDots;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#38BDF8",
    width: 16,
  },
});
