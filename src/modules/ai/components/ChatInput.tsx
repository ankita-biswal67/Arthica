import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

const ChatInput: React.FC<Props> = ({
  value,
  onChange,
  onSend,
  disabled,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Ask Arthica..."
        placeholderTextColor="rgba(255,255,255,0.4)"
        style={styles.input}
        multiline
      />

      <TouchableOpacity
        style={styles.button}
        onPress={onSend}
        disabled={disabled}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ChatInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    backgroundColor: "#111827",
  },

  input: {
    flex: 1,
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    fontSize: 15,
  },

  button: {
    marginLeft: 12,
    paddingHorizontal: 20,
    justifyContent: "center",
    backgroundColor: "#7C3AED",
    borderRadius: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
