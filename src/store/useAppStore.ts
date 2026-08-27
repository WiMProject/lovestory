// ============================================
// LoveStory — Zustand Global Store
// ============================================

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Couple, LovePage, Language } from "@/types";
import { translations } from "@/i18n/translations";

interface AppState {
  // Auth
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;

  // Couple
  couple: Couple | null;
  setCouple: (couple: Couple | null) => void;

  // Love Page
  lovePage: LovePage | null;
  setLovePage: (lovePage: LovePage | null) => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (section: string, key: string) => string;

  // UI State
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Reset
  reset: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      currentUser: null,
      setCurrentUser: (user) => set({ currentUser: user }),

      // Couple
      couple: null,
      setCouple: (couple) => set({ couple }),

      // Love Page
      lovePage: null,
      setLovePage: (lovePage) => set({ lovePage }),

      // Language — default Indonesian
      language: "id",
      setLanguage: (language) => set({ language }),
      t: (section: string, key: string) => {
        const lang = get().language;
        const sectionData = (translations[lang] as Record<string, Record<string, string>>)[section];
        return sectionData?.[key] ?? key;
      },

      // UI
      isLoading: false,
      setIsLoading: (isLoading) => set({ isLoading }),

      // Reset on logout
      reset: () =>
        set({
          currentUser: null,
          couple: null,
          lovePage: null,
          isLoading: false,
        }),
    }),
    {
      name: "lovestory-store",
      partialize: (state) => ({
        language: state.language,
        // Don't persist user data — reload from Firebase on mount
      }),
    }
  )
);
