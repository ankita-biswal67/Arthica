import React, { useState } from "react";
import { StyleSheet, View, Platform } from "react-native";
import ActionCenterButton from "../components/navigation/ActionCenterButton";
import ActionModal from "../components/navigation/ActionModal";

const FloatingActionLayer: React.FC = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <View pointerEvents="box-none" style={styles.wrapper}>
        <ActionCenterButton onPress={() => setVisible(true)} />
      </View>

      <ActionModal
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </>
  );
};

export default FloatingActionLayer;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 85 : 80, // slightly above footer
    right: 28, // global padding aligned
  },
});