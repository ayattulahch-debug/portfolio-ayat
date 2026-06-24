import { create } from "zustand";
import { persist } from "zustand/middleware";

type HomeFocus = "Semua" | "Farmasi" | "Web" | "Data" | "Admin";

type HomeState = {
  focus: HomeFocus;
  setFocus: (focus: HomeFocus) => void;
};

export const useHomeStore = create<HomeState>()(
  persist(
    (set) => ({
      focus: "Semua",
      setFocus: (focus) => set({ focus }),
    }),
    {
      name: "home-store",
      partialize: (state) => ({ focus: state.focus }),
    },
  ),
);
