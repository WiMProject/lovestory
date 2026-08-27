// ============================================
// LoveStory — useAuth Hook
// ============================================

import { useState, useEffect } from "react";
import type { User as FirebaseUser } from "firebase/auth";
import { onAuthChange, ensureUserProfile } from "@/firebase/auth";
import { subscribeUserProfile, subscribeCouple, subscribeLovePage } from "@/firebase/firestore";
import { useAppStore } from "@/store/useAppStore";

export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { setCurrentUser, setCouple, setLovePage, reset } = useAppStore();

  useEffect(() => {
    let unsubscribeUser: (() => void) | null = null;
    let unsubscribeCouple: (() => void) | null = null;
    let unsubscribeLovePage: (() => void) | null = null;

    const unsubscribeAuth = onAuthChange(async (fbUser) => {
      setFirebaseUser(fbUser);

      // Clean up previous listeners
      if (unsubscribeUser) { unsubscribeUser(); unsubscribeUser = null; }
      if (unsubscribeCouple) { unsubscribeCouple(); unsubscribeCouple = null; }
      if (unsubscribeLovePage) { unsubscribeLovePage(); unsubscribeLovePage = null; }

      if (fbUser) {
        try {
          // 1. Ensure user profile exists & load it immediately
          const initialProfile = await ensureUserProfile(fbUser);
          setCurrentUser(initialProfile);

          // 2. Realtime listener for user profile changes
          unsubscribeUser = subscribeUserProfile(fbUser.uid, (profile) => {
            if (!profile) return;
            setCurrentUser(profile);

            // Active couple
            if (profile.coupleId) {
              if (unsubscribeCouple) unsubscribeCouple();
              if (unsubscribeLovePage) unsubscribeLovePage();

              unsubscribeCouple = subscribeCouple(profile.coupleId, (coupleData) => {
                setCouple(coupleData);
              });

              unsubscribeLovePage = subscribeLovePage(profile.coupleId, (lpData) => {
                setLovePage(lpData);
              });
            }
            // Pending couple invite
            else if (profile.pendingCoupleId) {
              if (unsubscribeCouple) unsubscribeCouple();
              unsubscribeLovePage?.();
              setLovePage(null);

              unsubscribeCouple = subscribeCouple(profile.pendingCoupleId, (coupleData) => {
                setCouple(coupleData);
              });
            }
            // No couple
            else {
              if (unsubscribeCouple) { unsubscribeCouple(); unsubscribeCouple = null; }
              if (unsubscribeLovePage) { unsubscribeLovePage(); unsubscribeLovePage = null; }
              setCouple(null);
              setLovePage(null);
            }
          });
        } catch (err) {
          console.error("Auth initialization error:", err);
        }
      } else {
        reset();
      }

      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeUser) unsubscribeUser();
      if (unsubscribeCouple) unsubscribeCouple();
      if (unsubscribeLovePage) unsubscribeLovePage();
    };
  }, [setCurrentUser, setCouple, setLovePage, reset]);

  return {
    firebaseUser,
    loading,
    isAuthenticated: !!firebaseUser,
  };
}

