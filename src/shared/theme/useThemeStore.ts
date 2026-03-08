import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ThemeType = "light" | "dark";

interface ThemeState {
  theme: ThemeType;
  setTheme: () => void;
}

export const useTheme = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",

      setTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),

    {
      name: "theme-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
