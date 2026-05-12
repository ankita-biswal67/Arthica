// src/modules/ai/screens/AskAIScreen.tsx

import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import ChatBubble from "../components/ChatBubble";
import ChatInput from "../components/ChatInput";
import TypingIndicator from "../components/TypingIndicator";
import { askAI } from "../services/aiService";

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

const AskAIScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const flatListRef = useRef<FlatList>(null);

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

  const handleSend = async (textOverride?: string) => {
    const finalText = textOverride ?? input;
    if (!finalText.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: finalText.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const reply = await askAI(userMessage.text);

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: "ai",
          text: "Unable to connect to Arthica insights.",
        },
      ]);
    }

    setLoading(false);

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const suggestions = [
    "Why did my spending increase?",
    "How can I save more this month?",
    "Explain budgeting simply.",
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 10}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>AI Coach</Text>
        <Text style={styles.subtitle}>
          Get clear, structured financial guidance.
        </Text>
      </View>

      {/* CHAT */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatBubble role={item.role} text={item.text} />
        )}
        contentContainerStyle={styles.chatContainer}
        keyboardShouldPersistTaps="handled"
      />

      {/* EMPTY STATE */}
      {messages.length === 0 && (
        <View style={styles.suggestionContainer}>
          {suggestions.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.suggestionChip}
              onPress={() => handleSend(item)}
              activeOpacity={0.85}
            >
              <Text style={styles.suggestionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {loading && <TypingIndicator />}

      {/* INPUT */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={() => handleSend()}
        disabled={loading}
      />
    </KeyboardAvoidingView>
  );
};

export default AskAIScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },

  header: {
    paddingHorizontal: 28,
    paddingTop: 40,
    marginBottom: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },

  chatContainer: {
    paddingHorizontal: 28,
    paddingBottom: 20,
  },

  suggestionContainer: {
    paddingHorizontal: 28,
    marginBottom: 16,
  },

  suggestionChip: {
    backgroundColor: "#1E293B",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 10,
  },

  suggestionText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
  },
});
