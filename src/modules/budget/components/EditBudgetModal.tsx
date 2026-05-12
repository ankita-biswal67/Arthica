// src/modules/budget/components/EditBudgetModal.tsx

import React, { useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import { updateMonthlyBudget } from "../services/budgetService";

interface Props {
  visible: boolean;
  onClose: () => void;
  budget: any;
}

const EditBudgetModal: React.FC<Props> = ({ visible, onClose, budget }) => {
  const { firebaseUser } = useAuth();

  const [totalLimit, setTotalLimit] = useState(String(budget.totalLimit));

  const handleSave = async () => {
    if (!firebaseUser) return;

    await updateMonthlyBudget(
      firebaseUser.uid,
      budget.monthId,
      Number(totalLimit),
      budget.categoryLimits,
    );

    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Edit Budget</Text>

          <TextInput
            style={styles.input}
            value={totalLimit}
            onChangeText={setTotalLimit}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default EditBudgetModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    backgroundColor: "#111827",
    padding: 28,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  input: {
    marginTop: 20,
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    color: "#FFFFFF",
  },
  button: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
