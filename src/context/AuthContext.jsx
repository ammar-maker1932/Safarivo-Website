import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "../firebase.js";

const AuthContext = createContext(null);

const AUTH_ERRORS = {
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password. Try again.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/popup-closed-by-user": "Google sign-in popup was closed before completing.",
  "auth/operation-not-allowed": "This sign-in method is not enabled in your Firebase project.",
};

export function getAuthErrorMessage(err) {
  if (!err) return "Something went wrong. Please try again.";
  if (err.code && AUTH_ERRORS[err.code]) return AUTH_ERRORS[err.code];
  return err.message || "Authentication failed. Please try again.";
}

async function saveUserProfile(user, fallbackName = "") {
  if (!db || !user) return;
  try {
    await setDoc(
      doc(db, "users", user.uid),
      {
        uid: user.uid,
        name: user.displayName || fallbackName || "",
        email: user.email || "",
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    // Do not block authentication if Firestore security rules restrict /users writes
    console.warn("Could not sync user profile to Firestore:", err.message);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const requireAuth = () => {
    if (!auth) {
      throw new Error("Firebase is not set up. Add your Firebase keys in .env and restart the dev server.");
    }
  };

  const signup = async (name, email, password) => {
    requireAuth();
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const cleanName = name.trim();
    if (cleanName) {
      await updateProfile(cred.user, { displayName: cleanName });
    }
    await saveUserProfile(cred.user, cleanName);
    setUser(auth.currentUser || cred.user);
    return cred.user;
  };

  const login = async (email, password) => {
    requireAuth();
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await saveUserProfile(cred.user);
    return cred.user;
  };

  const loginWithGoogle = async () => {
    requireAuth();
    const cred = await signInWithPopup(auth, googleProvider);
    await saveUserProfile(cred.user);
    return cred.user;
  };

  const resetPassword = async (email) => {
    requireAuth();
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, loginWithGoogle, resetPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
