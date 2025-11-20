"use client";

import Link from "next/link";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import { useSunBitzStore } from "@/store/sunBitzStore";
import { useEffect, useState } from "react";
import { fetchSunBitz } from "@/lib/db/sunBitz";
import { getCurrentUser } from "@/lib/auth";
import Toast from "./Toast";

export default function GlobalHeader() {
  const { child, hydrated: childHydrated } = useHydratedChildProfile();
  const balance = useSunBitzStore((s) => s.balance);
  const setBalance = useSunBitzStore((s) => s.setBalance);
  const [sunHydrated, setSunHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    setSunHydrated(true);
  }, []);

  useEffect(() => {
    async function syncBalance() {
      if (!child) return;
      setSyncing(true);
      try {
        const user = await getCurrentUser();
        if (!user) return;
        // simple retry once
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const remoteBalance = await fetchSunBitz(user.id, child.id);
            setBalance(remoteBalance);
            setSyncing(false);
            return;
          } catch (err) {
            if (attempt === 1) throw err;
          }
        }
      } catch (err) {
        console.warn("[GlobalHeader] Failed to fetch Sun Bitz", err);
        setToast("Could not sync Sun Bitz balance. Check your connection.");
      } finally {
        setSyncing(false);
      }
    }
    syncBalance();
  }, [child, setBalance]);

  const showBalance = childHydrated && sunHydrated;

  return (
    <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="text-xl font-bold text-midnight hover:text-gelatin transition-colors">
          🌞 BrightWorld 3D
        </Link>
        <nav className="flex items-center gap-3 text-sm text-midnight/60">
          <Link href="/world" className="hover:text-buttercup transition-colors font-medium">
            World
          </Link>
          <Link href="/shop" className="hover:text-buttercup transition-colors font-medium">
            Shop
          </Link>
          <Link href="/avatar" className="hover:text-buttercup transition-colors font-medium">
            Avatar
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {showBalance ? (
          <div className="rounded-full bg-gradient-to-r from-buttercup/20 to-gelatin/20 border border-buttercup/40 px-3 py-1 text-sm text-midnight flex items-center gap-2 shadow-sm">
            <span className="text-lg">🌞</span>
            <span className="font-semibold">{syncing ? "…" : balance}</span>
            <span className="text-midnight/60 text-xs">Sun Bitz</span>
          </div>
        ) : (
          <div className="rounded-full bg-white/60 border border-buttercup/20 px-3 py-1 text-sm text-midnight/60">
            Loading…
          </div>
        )}
        {childHydrated && child && (
          <div className="text-xs text-midnight/60">
            Playing as <span className="font-semibold text-midnight">{child.name}</span>
          </div>
        )}
      </div>
      <Toast message={toast} onClose={() => setToast(null)} variant="error" />
    </header>
  );
}
