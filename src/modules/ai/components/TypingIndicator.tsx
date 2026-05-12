import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

const TypingIndicator = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator color="#7C3AED" />
    </View>
  );
};

export default TypingIndicator;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    alignItems: "center",
  },
});
