// src/components/navigation/ActionModal.tsx

import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const ActionModal: React.FC<Props> = ({ visible, onClose }) => {
  const navigation = useNavigation<any>();

  const handleAddTransaction = () => {
    onClose();

    navigation.navigate("MainApp", {
      screen: "Transactions",
      params: {
        screen: "AddTransaction",
      },
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Quick Actions</Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleAddTransaction}
          >
            <Text style={styles.actionText}>Add Transaction</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.disabled]}>
            <Text style={styles.actionText}>Scan UPI (Coming Soon)</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
};

export default ActionModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
  },
  actionText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  disabled: {
    backgroundColor: "#334155",
  },
});
