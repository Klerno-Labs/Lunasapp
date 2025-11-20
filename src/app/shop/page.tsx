"use client";

import SessionGuard from "@/components/SessionGuard";
import Link from "next/link";
import { useSunBitzStore } from "@/store/sunBitzStore";
import { useSubscriptionStore } from "@/store/subscriptionStore";
import { canAccessContent } from "@/lib/subscription";
import { SHOP_ITEMS } from "@/game/config/shop-items";
import { useOwnedItemsStore } from "@/store/ownedItemsStore";
import { useEffect, useState } from "react";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import { getCurrentUser } from "@/lib/auth";
import { fetchOwnedItems, purchaseItem } from "@/lib/db/cosmetics";
import Toast from "@/components/Toast";

export default function ShopPage() {
  const balance = useSunBitzStore((s) => s.balance);
  const setBalance = useSunBitzStore((s) => s.setBalance);
  const subscription = useSubscriptionStore((s) => s.subscription);
  const { addItem, hasItem, setOwned } = useOwnedItemsStore();
  const { child, hydrated } = useHydratedChildProfile();
  const deduct = useSunBitzStore((s) => s.subtract);
  const [message, setMessage] = useState<string | null>(null);
  const [toastVariant, setToastVariant] = useState<"success" | "error" | "info">("info");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadOwned() {
      if (!child) return;
      try {
        const user = await getCurrentUser();
        if (!user) return;
        const ids = await fetchOwnedItems(user.id, child.id);
        setOwned(ids);
      } catch (err) {
        console.warn("[Shop] failed to load owned items", err);
      }
    }
    loadOwned();
  }, [child, setOwned]);

  function handleBuy(itemId: string, price: number, premium: boolean) {
    setMessage(null);
    if (!hydrated || !child) {
      setMessage("Add a child profile to buy items.");
      return;
    }
    const gated = premium && !canAccessContent(subscription, "cosmetic", 1);
    if (gated) {
      setMessage("Sun Pass required for this item.");
      setToastVariant("error");
      return;
    }
    if (hasItem(itemId)) {
      setMessage("You already own this item.");
      return;
    }
    if (balance < price) {
      setMessage("Not enough Sun Bitz. Play a lesson to earn more!");
      setToastVariant("error");
      return;
    }
    setLoading(true);
    (async () => {
      try {
        const user = await getCurrentUser();
        if (!user) throw new Error("Not signed in");
        const { balance: remoteBalance } = await purchaseItem(
          user.id,
          child.id,
          itemId,
          price
        );
        setBalance(remoteBalance);
        addItem(itemId);
        setMessage("Purchased! You can equip it in Avatar soon.");
        setToastVariant("success");
      } catch (err: any) {
        setMessage(err?.message || "Purchase failed.");
        setToastVariant("error");
      } finally {
        setLoading(false);
      }
    })();
  }
  return (
    <SessionGuard>
      <main className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            Sun Bitz Shop
          </h1>
          <p className="text-sm text-white/70">
            Spend your earned rewards on cool cosmetics
          </p>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-buttercup/20 to-gelatin/20 border border-white/10 p-4 text-center">
          <p className="text-xs text-white/70 mb-1">Your Balance</p>
          <p className="text-3xl font-bold">
            🌞 <span className="text-buttercup">{balance}</span> Sun Bitz
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold">Shop Items</h2>
          {message && (
            <div className="rounded-xl border border-buttercup/40 bg-buttercup/10 px-4 py-2 text-sm text-white/90">
              {message}
            </div>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {SHOP_ITEMS.map((item) => {
              const gated = item.premium && !canAccessContent(subscription, "cosmetic", 1);
              const ownedItem = hasItem(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 hover:border-buttercup/30 transition"
                >
                  <div className="text-4xl text-center mb-2">{item.icon}</div>
                  <h3 className="font-semibold text-center mb-2">{item.name}</h3>
                  <div className="text-center space-y-1">
                    <span className="text-sm font-bold">
                      {gated ? (
                        <span className="text-white/70">Sun Pass</span>
                      ) : (
                        <span className="text-buttercup">🌞 {item.price}</span>
                      )}
                    </span>
                    {item.premium && (
                      <div className="text-[0.7rem] text-babypink">Premium item</div>
                    )}
                  </div>
                  <button
                    disabled={gated || ownedItem}
                    onClick={() => handleBuy(item.id, item.price, item.premium)}
                    className="w-full mt-3 rounded-xl bg-white/10 hover:bg-buttercup/20 border border-white/10 py-2 text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {ownedItem ? "Owned" : gated ? "Sun Pass required" : loading ? "..." : "Buy"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-babypink/10 border border-babypink/20 p-4 text-sm text-center">
          <p className="text-white/80">
            Shop system coming in Phase 5. Earn Sun Bitz by completing quests!
          </p>
        </div>

        <div className="flex justify-center gap-4 text-sm">
          <Link
            href="/dashboard"
            className="text-white/70 hover:text-buttercup transition"
          >
            ← Back to dashboard
          </Link>
        </div>
      </main>
      <Toast message={message} onClose={() => setMessage(null)} variant={toastVariant} />
    </SessionGuard>
  );
}
