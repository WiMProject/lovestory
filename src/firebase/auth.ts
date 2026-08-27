// ============================================
// LoveStory — Firebase Auth Functions
// ============================================

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config";
import type { User } from "@/types";
import { generateInviteCode } from "@/lib/utils";

// Register new user
export async function registerUser(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName });

  const inviteCode = generateInviteCode();

  const userData: Record<string, any> = {
    uid: user.uid,
    email: user.email || email,
    displayName: displayName || "User",
    createdAt: new Date().toISOString(),
    inviteCode,
  };
  if (user.photoURL) {
    userData.photoURL = user.photoURL;
  }

  await setDoc(doc(db, "users", user.uid), {
    ...userData,
    createdAt: serverTimestamp(),
  });

  return userData as User;
}

// Login existing user
export async function loginUser(email: string, password: string): Promise<FirebaseUser> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

// Logout
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

// Get user profile from Firestore
export async function getUserProfile(uid: string): Promise<User | null> {
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) return null;
    return snap.data() as User;
  } catch (err) {
    console.error("Error getting user profile:", err);
    return null;
  }
}

// Ensure user profile exists in Firestore (auto-heal if missing)
export async function ensureUserProfile(fbUser: FirebaseUser): Promise<User> {
  try {
    const existing = await getUserProfile(fbUser.uid);
    if (existing) {
      // If inviteCode is missing for some reason, generate one
      if (!existing.inviteCode) {
        const inviteCode = generateInviteCode();
        await updateDoc(doc(db, "users", fbUser.uid), { inviteCode });
        existing.inviteCode = inviteCode;
      }
      return existing;
    }

    // Auto-create user document
    const inviteCode = generateInviteCode();
    const displayName = fbUser.displayName || fbUser.email?.split("@")[0] || "User";
    const userData: Record<string, any> = {
      uid: fbUser.uid,
      email: fbUser.email || "",
      displayName,
      createdAt: new Date().toISOString(),
      inviteCode,
    };
    if (fbUser.photoURL) {
      userData.photoURL = fbUser.photoURL;
    }

    await setDoc(doc(db, "users", fbUser.uid), {
      ...userData,
      createdAt: serverTimestamp(),
    });

    return userData as User;
  } catch (err) {
    console.error("Error ensuring user profile:", err);
    return {
      uid: fbUser.uid,
      email: fbUser.email || "",
      displayName: fbUser.displayName || fbUser.email?.split("@")[0] || "User",
      createdAt: new Date().toISOString(),
      inviteCode: generateInviteCode(),
    };
  }
}

// Update user profile
export async function updateUserProfile(
  uid: string,
  data: Partial<User>
): Promise<void> {
  await updateDoc(doc(db, "users", uid), data);
}

// Listen to auth state changes
export function onAuthChange(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(auth, callback);
}
