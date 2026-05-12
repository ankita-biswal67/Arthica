// src/modules/settings/components/SettingsRow.tsx

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  label: string;
  value?: string;
  iconName?: any;
  onPress?: () => void;
  showArrow?: boolean;
  destructive?: boolean;
  disabled?: boolean;
}

const SettingsRow: React.FC<Props> = ({
  label,
  value,
  iconName,
  onPress,
  showArrow = false,
  destructive = false,
  disabled = false,
}) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.row, disabled && { opacity: 0.5 }]}
    >
      <View style={styles.left}>
        {iconName && (
          <Ionicons
            name={iconName}
            size={18}
            color="rgba(255,255,255,0.7)"
            style={{ marginRight: 12 }}
          />
        )}

        <Text style={[styles.label, destructive && styles.destructiveText]}>
          {label}
        </Text>
      </View>

      <View style={styles.right}>
        {value && <Text style={styles.value}>{value}</Text>}

        {showArrow && !disabled && (
          <Ionicons
            name="chevron-forward"
            size={18}
            color="rgba(255,255,255,0.5)"
            style={{ marginLeft: 6 }}
          />
        )}
      </View>
    </Container>
  );
};

export default SettingsRow;

const styles = StyleSheet.create({
  row: {
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  value: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
  },

  destructiveText: {
    color: "#EF4444",
  },
});
