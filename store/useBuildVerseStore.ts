"use client";

import { create } from "zustand";

type BuildVerseState = {
  role: "student" | "parent";
  xp: number;
  streak: number;
  saved: string[];
  onboardingAnswers: Record<string, string[]>;
  setRole: (role: "student" | "parent") => void;
  toggleSaved: (id: string) => void;
  setAnswer: (key: string, value: string, mode?: "single" | "multi") => void;
  completeChallenge: (xp: number) => void;
};

export const useBuildVerseStore = create<BuildVerseState>((set) => ({
  role: "student",
  xp: 1840,
  streak: 9,
  saved: ["filmmaking", "sports-analytics"],
  onboardingAnswers: {},
  setRole: (role) => set({ role }),
  toggleSaved: (id) =>
    set((state) => ({
      saved: state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved, id]
    })),
  setAnswer: (key, value, mode = "multi") =>
    set((state) => {
      const current = state.onboardingAnswers[key] ?? [];
      return {
        onboardingAnswers: {
          ...state.onboardingAnswers,
          [key]:
            mode === "single"
              ? [value]
              : current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value]
        }
      };
    }),
  completeChallenge: (reward) => set((state) => ({ xp: state.xp + reward, streak: state.streak + 1 }))
}));
