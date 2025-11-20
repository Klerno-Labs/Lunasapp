"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SunBitzState {
  balance: number;
  setBalance: (value: number) => void;
  add: (amount: number) => void;
  subtract: (amount: number) => void;
}

export const useSunBitzStore = create<SunBitzState>()(
  persist(
    (set) => ({
      balance: 0,
      setBalance: (value) => set({ balance: value }),
      add: (amount) => set((state) => ({ balance: state.balance + amount })),
      subtract: (amount) =>
        set((state) => ({ balance: Math.max(0, state.balance - amount) })),
    }),
    { name: "bw-sun-bitz" }
  )
);
