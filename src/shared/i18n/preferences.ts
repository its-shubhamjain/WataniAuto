import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Language = 'en' | 'ar';

type Preferences = {
  language: Language;
  hasChosenLanguage: boolean;
  hasSeenTutorial: boolean;
  chooseLanguage: (language: Language) => void;
  finishTutorial: () => void;
};

export const usePreferences = create<Preferences>()(
  persist(
    (set) => ({
      language: 'ar',
      hasChosenLanguage: false,
      hasSeenTutorial: false,
      chooseLanguage: (language) => set({ language, hasChosenLanguage: true }),
      finishTutorial: () => set({ hasSeenTutorial: true }),
    }),
    {
      name: 'watani-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ language, hasChosenLanguage, hasSeenTutorial }) => ({
        language,
        hasChosenLanguage,
        hasSeenTutorial,
      }),
    },
  ),
);
