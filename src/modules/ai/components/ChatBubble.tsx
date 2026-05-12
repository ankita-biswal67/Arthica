import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  role: "user" | "ai";
  text: string;
}

const ChatBubble: React.FC<Props> = ({ role, text }) => {
  const isUser = role === "user";

  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.aiBubble,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default ChatBubble;

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "80%",
    padding: 14,
    borderRadius: 18,
    marginBottom: 16,
  },

  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#4F46E5",
  },

  aiBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#1E293B",
  },

  text: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 15,
    lineHeight: 20,
  },
});
