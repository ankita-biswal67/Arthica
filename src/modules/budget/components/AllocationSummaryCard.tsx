import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  totalAllocated: number;
  totalLimit: number;
}

const AllocationSummaryCard: React.FC<Props> = ({
  totalAllocated,
  totalLimit,
}) => {
  const unallocated = totalLimit - totalAllocated;

  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Allocation Overview</Text>

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Allocated</Text>
            <Text style={styles.value}>{formatCurrency(totalAllocated)}</Text>
          </View>

          <View style={styles.rightBlock}>
            <Text style={styles.label}>Unallocated</Text>
            <Text
              style={[
                styles.value,
                unallocated === 0 && styles.zeroUnallocated,
              ]}
            >
              {formatCurrency(unallocated)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AllocationSummaryCard;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 2,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 6,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 22,
  },
  title: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
  },
  row: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 4,
  },
  rightBlock: {
    alignItems: "flex-end",
  },
  zeroUnallocated: {
    color: "#7C3AED",
  },
});
