"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Client-only UI state. Server data (projects, keys, analytics) lives in TanStack Query;
 * this store only remembers which project the user is working in.
 */
interface AppState {
  activeProjectId: string | null;
  setActiveProjectId: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeProjectId: null,
      setActiveProjectId: (id) => set({ activeProjectId: id }),
    }),
    { name: "avorun.app" },
  ),
);
