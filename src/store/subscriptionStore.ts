"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SubscriptionType } from "@/types/user";

interface SubscriptionState {
  subscription: SubscriptionType;
  setSubscription: (plan: SubscriptionType) => void;
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      subscription: "FREE",
      setSubscription: (plan) => set({ subscription: plan }),
    }),
    { name: "bw-subscription" }
  )
);
