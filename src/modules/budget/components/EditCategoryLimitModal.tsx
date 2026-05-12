import React, { useMemo, useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { CategoryLimits } from "../../../types/budget.types";
import { updateCategoryLimits } from "../services/budgetService";

interface Props {
  visible: boolean;
  uid: string;
  monthId: string;
  category: string;
  currentLimit: number;
  totalLimit: number;
  allCategoryLimits: CategoryLimits;
  onClose: () => void;
  onUpdated: () => Promise<void>;
}

const EditCategoryLimitModal: React.FC<Props> = ({
  visible,
  uid,
  monthId,
  category,
  currentLimit,
  totalLimit,
  allCategoryLimits,
  onClose,
  onUpdated,
}) => {
  const [newLimit, setNewLimit] = useState(String(currentLimit));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const parsedLimit = useMemo(() => {
    const num = Number(newLimit);
    return isNaN(num) ? 0 : num;
  }, [newLimit]);

  const handleSave = async () => {
    if (parsedLimit < 0) {
      setError("Limit cannot be negative.");
      return;
    }

    // Calculate new total allocation
    const otherCategoriesSum = Object.entries(allCategoryLimits)
      .filter(([key]) => key !== category)
      .reduce((sum, [, value]) => sum + (value || 0), 0);

    const newTotalAllocation = otherCategoriesSum + parsedLimit;

    if (newTotalAllocation > totalLimit) {
      setError("Total allocation exceeds monthly budget.");
      return;
    }

    setError(null);
    setSaving(true);

    const updatedLimits: CategoryLimits = {
      ...allCategoryLimits,
      [category]: parsedLimit,
    };

    try {
      await updateCategoryLimits(uid, monthId, updatedLimits);
      await onUpdated();
      onClose();
    } catch (error: any) {
      console.error("UpdateCategoryLimits Error:", error);
      setError(error?.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Edit {category} Allocation</Text>

          <Text style={styles.label}>
            Monthly Budget: ₹{totalLimit.toLocaleString("en-IN")}
          </Text>

          <TextInput
            style={styles.input}
            value={newLimit}
            onChangeText={(text) => {
              setNewLimit(text);
              setError(null);
            }}
            keyboardType="numeric"
            placeholder="Enter category limit"
            placeholderTextColor="rgba(255,255,255,0.4)"
          />

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSave}
            disabled={saving}
          >
            <Text style={styles.primaryButtonText}>
              {saving ? "Saving..." : "Save Allocation"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default EditCategoryLimitModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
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
  label: {
    marginTop: 8,
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
  },
  input: {
    marginTop: 20,
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    color: "#FFFFFF",
    fontSize: 16,
  },
  errorText: {
    marginTop: 12,
    fontSize: 13,
    color: "#7C3AED", // subtle purple (no red)
  },
  primaryButton: {
    marginTop: 24,
    backgroundColor: "#4F46E5",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  cancelText: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },
});
