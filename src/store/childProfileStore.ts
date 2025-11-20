"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChildProfile } from "@/types/user";
import { useEffect, useState } from "react";

interface ChildProfileState {
  currentChild: ChildProfile | null;
  setCurrentChild: (child: ChildProfile) => void;
  clearCurrentChild: () => void;
}

export const useChildProfileStore = create<ChildProfileState>()(
  persist(
    (set) => ({
      currentChild: null,
      setCurrentChild: (child) => set({ currentChild: child }),
      clearCurrentChild: () => set({ currentChild: null }),
    }),
    {
      name: "bw-current-child",
    }
  )
);

export function useHydratedChildProfile() {
  const child = useChildProfileStore((state) => state.currentChild);
  const [hydrated, setHydrated] = useState(
    typeof useChildProfileStore.persist?.hasHydrated === "function"
      ? useChildProfileStore.persist.hasHydrated()
      : false
  );

  useEffect(() => {
    const unsub =
      useChildProfileStore.persist?.onFinishHydration?.(() => {
        setHydrated(true);
      }) ?? undefined;

    if (
      typeof useChildProfileStore.persist?.hasHydrated === "function" &&
      useChildProfileStore.persist.hasHydrated()
    ) {
      setHydrated(true);
    }

    return () => {
      if (unsub) unsub();
    };
  }, []);

  return { child, hydrated };
}
