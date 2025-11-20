"use client";

import { canAccessContent, getSubscriptionPerks } from "@/lib/subscription";
import { useSubscriptionStore } from "@/store/subscriptionStore";
import type { SubscriptionType } from "@/types/user";
import Link from "next/link";

interface SubscriptionGateProps {
  required: { type: "difficulty" | "cosmetic"; value: number };
  children: React.ReactNode;
}

export default function SubscriptionGate({ required, children }: SubscriptionGateProps) {
  const subscription = useSubscriptionStore((s) => s.subscription);

  if (canAccessContent(subscription, required.type, required.value)) {
    return <>{children}</>;
  }

  return <GateUpsell current={subscription} />;
}

function GateUpsell({ current }: { current: SubscriptionType }) {
  const perks = getSubscriptionPerks("SUN_PASS_SINGLE");
  return (
    <div className="rounded-2xl border border-buttercup/40 bg-buttercup/10 p-4 text-midnight">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <span className="text-lg">🌞</span>
        Sun Pass required
      </div>
      <p className="text-xs text-midnight/80 mt-1">
        Unlock this feature with Sun Pass. Current plan: {current}.
      </p>
      <ul className="mt-2 space-y-1 text-xs text-midnight/80">
        {perks.map((perk) => (
          <li key={perk}>• {perk}</li>
        ))}
      </ul>
      <Link
        href="/account#sun-pass"
        className="inline-block mt-3 rounded-xl bg-gradient-to-r from-buttercup to-gelatin px-4 py-2 text-sm font-semibold text-midnight shadow hover:shadow-lg"
      >
        View Sun Pass options
      </Link>
    </div>
  );
}
