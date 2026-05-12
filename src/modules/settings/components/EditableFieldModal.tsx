import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, useState } from "react";
import {
    Animated,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback
} from "react-native";

interface Props {
  visible: boolean;
  title: string;
  initialValue: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address";
  onClose: () => void;
  onSave: (value: string) => Promise<void> | void;
}

const EditableFieldModal: React.FC<Props> = ({
  visible,
  title,
  initialValue,
  placeholder,
  keyboardType = "default",
  onClose,
  onSave,
}) => {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(false);

  const slideAnim = useRef(new Animated.Value(300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setValue(initialValue);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(300);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  const handleSave = async () => {
    if (loading) return;

    try {
      setLoading(true);
      await onSave(value.trim());
      onClose();
    } catch (err) {
      console.error("Update error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal transparent visible={visible} animationType="none">
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : undefined}
              style={styles.sheetWrapper}
            >
              <Animated.View
                style={[
                  styles.sheet,
                  {
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <Text style={styles.title}>{title}</Text>

                <TextInput
                  style={styles.input}
                  placeholder={placeholder}
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  value={value}
                  onChangeText={setValue}
                  keyboardType={keyboardType}
                />

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleSave}
                  disabled={loading}
                >
                  <LinearGradient
                    colors={["#4F46E5", "#7C3AED"]}
                    style={styles.saveButton}
                  >
                    <Text style={styles.saveText}>
                      {loading ? "Saving..." : "Save Changes"}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default EditableFieldModal;

/* ----------------------------- */
/* 🎨 STYLES */
/* ----------------------------- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },

  sheetWrapper: {
    width: "100%",
  },

  sheet: {
    backgroundColor: "#111827",
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 40,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 18,
  },

  input: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 24,
  },

  saveButton: {
    height: 52,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  saveText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
