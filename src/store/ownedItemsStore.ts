"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OwnedItemsState {
  owned: Set<string>;
  addItem: (id: string) => void;
  hasItem: (id: string) => boolean;
  setOwned: (ids: string[]) => void;
}

export const useOwnedItemsStore = create<OwnedItemsState>()(
  persist(
    (set, get) => ({
      owned: new Set<string>(),
      addItem: (id) =>
        set((state) => {
          const next = new Set(state.owned);
          next.add(id);
          return { owned: next };
        }),
      hasItem: (id) => get().owned.has(id),
      setOwned: (ids) => set({ owned: new Set(ids) }),
    }),
    {
      name: "bw-owned-items",
      // persist Set as array
      partialize: (state) => ({ owned: Array.from(state.owned) }),
      merge: (persisted, current) => {
        const owned = new Set<string>((persisted as any)?.owned ?? []);
        return { ...current, owned };
      },
    }
  )
);
