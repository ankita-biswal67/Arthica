import { onAuthStateChanged, User } from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
import { AppUser, UserMode } from "../../types/user";
import { auth } from "../firebase/firebaseAuth";
import {
  reloadUser,
  resendVerificationEmail,
  resetPassword as resetPasswordService,
  signIn as signInService,
  signOut as signOutService,
  signUp as signUpService,
} from "../services/authService";
import {
  createUserDocument,
  getUserDocument,
  markOnboardingComplete,
  updateUserMode,
} from "../services/userService";

interface AuthContextType {
  firebaseUser: User | null;
  userDoc: AppUser | null;
  loading: boolean;

  resetPassword: (email: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resendVerification: () => Promise<void>;
  checkVerification: () => Promise<boolean>;

  setUserMode: (mode: UserMode) => Promise<void>;
  completeProfileSetup: () => Promise<void>;

  // 🔥 NEW
  refreshUserDoc: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userDoc, setUserDoc] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const resetPassword = async (email: string) => {
    await resetPasswordService(email);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);

      if (!user) {
        setFirebaseUser(null);
        setUserDoc(null);
        setLoading(false);
        return;
      }

      setFirebaseUser(user);

      if (user.emailVerified) {
        const doc = await getUserDocument(user.uid);
        setUserDoc(doc);
      } else {
        setUserDoc(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async (email: string, password: string) => {
    const user = await signUpService(email, password);
    if (user) {
      await createUserDocument(user.uid, user.email);
    }
  };

  const signIn = async (email: string, password: string) => {
    await signInService(email, password);
  };

  const signOut = async () => {
    await signOutService();
  };

  const resendVerification = async () => {
    if (firebaseUser) {
      await resendVerificationEmail(firebaseUser);
    }
  };

  const checkVerification = async () => {
    if (!firebaseUser) return false;

    const updatedUser = await reloadUser(firebaseUser);

    if (updatedUser?.emailVerified) {
      const doc = await getUserDocument(updatedUser.uid);
      setUserDoc(doc);
      return true;
    }

    return false;
  };

  const setUserMode = async (mode: UserMode) => {
    if (!firebaseUser) return;

    await updateUserMode(firebaseUser.uid, mode);

    const updatedDoc = await getUserDocument(firebaseUser.uid);
    setUserDoc(updatedDoc);
  };

  const completeProfileSetup = async () => {
    if (!firebaseUser) return;

    await markOnboardingComplete(firebaseUser.uid);

    const updatedDoc = await getUserDocument(firebaseUser.uid);
    setUserDoc(updatedDoc);
  };

  /* ----------------------------------- */
  /* 🔁 NEW: Manual Refresh              */
  /* ----------------------------------- */
  const refreshUserDoc = async () => {
    if (!firebaseUser) return;

    const updatedDoc = await getUserDocument(firebaseUser.uid);
    setUserDoc(updatedDoc);
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        userDoc,
        loading,
        signUp,
        signIn,
        signOut,
        resendVerification,
        checkVerification,
        resetPassword,
        setUserMode,
        completeProfileSetup,
        refreshUserDoc, // 🔥 exposed
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
