// src/modules/settings/screens/SettingsScreen.tsx

import React, { useState } from "react";
import {
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
} from "react-native";

import { useAuth } from "../../../core/context/AuthContext";
import { signOut } from "../../../core/services/authService";
import { updateUserProfile } from "../../../core/services/profileService";

import EditableFieldModal from "../components/EditableFieldModal";
import SettingsRow from "../components/SettingsRow";
import SettingsSection from "../components/SettingsSection";

const SettingsScreen: React.FC = () => {
  const { firebaseUser, userDoc, refreshUserDoc } = useAuth();

  const [editField, setEditField] = useState<
    "name" | "dob" | "confidence" | null
  >(null);

  /* ----------------------------------- */
  /* 🔐 Account Actions                  */
  /* ----------------------------------- */

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await signOut();
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action is permanent and cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => Alert.alert("Coming soon"),
        },
      ],
    );
  };

  /* ----------------------------------- */
  /* ✏️ Profile Updates                  */
  /* ----------------------------------- */

  const handleSave = async (value: string) => {
    if (!firebaseUser?.uid || !editField) return;

    try {
      if (editField === "name") {
        await updateUserProfile(firebaseUser.uid, {
          displayName: value,
        });
      }

      if (editField === "dob") {
        await updateUserProfile(firebaseUser.uid, {
          dateOfBirth: value,
        });
      }

      if (editField === "confidence") {
        await updateUserProfile(firebaseUser.uid, {
          financialConfidenceLevel: value as any,
        });
      }

      // 🔥 CRITICAL FIX — refresh user document
      await refreshUserDoc();

      setEditField(null);
    } catch (error: any) {
      Alert.alert("Update Failed", error.message || "Something went wrong.");
    }
  };

  const modeLabel =
    userDoc?.mode === "student"
      ? "Student"
      : userDoc?.mode === "personal"
        ? "Personal"
        : "";

  const confidenceLabel =
    userDoc?.financialConfidenceLevel?.toUpperCase() || "Not set";

  /* ----------------------------------- */
  /* 🎯 Render                           */
  /* ----------------------------------- */

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ---------------- PROFILE ---------------- */}
        <SettingsSection title="Profile">
          <SettingsRow
            label="Full Name"
            value={userDoc?.displayName || "Not set"}
            showArrow
            onPress={() => setEditField("name")}
          />

          <SettingsRow
            label="Date of Birth"
            value={userDoc?.dateOfBirth || "Not set"}
            showArrow
            onPress={() => setEditField("dob")}
          />

          <SettingsRow
            label="Financial Confidence"
            value={confidenceLabel}
            disabled
          />

          <SettingsRow
            label="Email"
            value={firebaseUser?.email || ""}
            disabled
          />

          <SettingsRow label="Mode" value={modeLabel} disabled />

          {/* Student Only */}
          {userDoc?.mode === "student" && (
            <>
              <SettingsRow
                label="College"
                value={userDoc.collegeName || "Not set"}
                disabled
              />
              <SettingsRow
                label="Graduation Year"
                value={
                  userDoc.graduationYear
                    ? String(userDoc.graduationYear)
                    : "Not set"
                }
                disabled
              />
            </>
          )}

          {/* Personal Only */}
          {userDoc?.mode === "personal" && (
            <>
              <SettingsRow
                label="Occupation"
                value={userDoc.occupationType || "Not set"}
                disabled
              />
              <SettingsRow
                label="Monthly Income"
                value={userDoc.monthlyIncomeRange || "Not set"}
                disabled
              />
            </>
          )}
        </SettingsSection>

        {/* ---------------- SUPPORT ---------------- */}
        <SettingsSection title="Connect With Us">
          <SettingsRow
            label="X (Twitter)"
            iconName="logo-twitter"
            showArrow
            onPress={() => Linking.openURL("https://x.com/ArthicaAI")}
          />

          <SettingsRow
            label="Instagram"
            iconName="logo-instagram"
            showArrow
            onPress={() =>
              Linking.openURL("https://www.instagram.com/arthica.ai")
            }
          />

          <SettingsRow
            label="Email"
            iconName="mail-outline"
            showArrow
            onPress={() => Linking.openURL("mailto:arthicaai@gmail.com")}
          />

          <SettingsRow label="Version" value="v1.0.0" disabled />
        </SettingsSection>

        {/* ---------------- ACCOUNT ---------------- */}
        <SettingsSection title="Account">
          <SettingsRow label="Logout" destructive onPress={handleLogout} />
          <SettingsRow
            label="Delete Account"
            destructive
            onPress={handleDeleteAccount}
          />
        </SettingsSection>
      </ScrollView>

      {/* ---------------- EDIT MODAL ---------------- */}
      <EditableFieldModal
        visible={editField !== null}
        title={
          editField === "name"
            ? "Edit Full Name"
            : editField === "dob"
              ? "Edit Date of Birth"
              : "Update Financial Confidence"
        }
        initialValue={
          editField === "name"
            ? userDoc?.displayName || ""
            : editField === "dob"
              ? userDoc?.dateOfBirth || ""
              : userDoc?.financialConfidenceLevel || ""
        }
        placeholder={editField === "dob" ? "YYYY-MM-DD" : undefined}
        onClose={() => setEditField(null)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
};

export default SettingsScreen;

/* ----------------------------------- */
/* 🎨 STYLES                           */
/* ----------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1020",
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 120,
  },
});
