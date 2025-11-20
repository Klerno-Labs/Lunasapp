"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SessionGuard from "@/components/SessionGuard";
import { signOut, getCurrentUser } from "@/lib/auth";
import { useChildProfileStore } from "@/store/childProfileStore";
import { isAdminEmail } from "@/lib/admin";
import { getSubscriptionPerks } from "@/lib/subscription";
import Link from "next/link";

export default function AccountPage() {
  const router = useRouter();
  const { clearCurrentChild } = useChildProfileStore();
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    checkAdminStatus();
  }, []);

  async function checkAdminStatus() {
    try {
      const user = await getCurrentUser();
      if (user?.email) {
        setUserEmail(user.email);
        setIsAdmin(isAdminEmail(user.email));
      }
    } catch (err) {
      console.error("Error checking admin status:", err);
    }
  }

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      clearCurrentChild();
      router.push("/");
    } catch (err) {
      console.error("Sign out error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SessionGuard>
      <main className="space-y-8 max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            Account Settings
          </h1>
        </div>

        <div className="space-y-4">
          {isAdmin && (
            <div className="rounded-2xl bg-gradient-to-r from-buttercup/30 via-babypink/30 to-gelatin/30 border-2 border-buttercup p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">👑</span>
                <div>
                  <h2 className="text-xl font-bold text-midnight">Admin Access</h2>
                  <p className="text-xs text-midnight/70">{userEmail}</p>
                </div>
              </div>
              <div className="space-y-2">
                {getSubscriptionPerks("FREE", userEmail).map((perk, i) => (
                  <p key={i} className="text-sm text-midnight/80">
                    {perk}
                  </p>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl bg-white/60 border border-buttercup/20 p-6 shadow-md" id="sun-pass">
            <h2 className="text-xl font-bold mb-4 text-midnight">Subscription</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-midnight">Current Plan</p>
                  <p className="text-sm text-midnight/60">
                    {isAdmin ? "ADMIN (Full Access)" : "FREE"}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isAdmin
                    ? "bg-buttercup/30 border-2 border-buttercup text-midnight"
                    : "bg-white/60 border border-midnight/20 text-midnight/70"
                }`}>
                  {isAdmin ? "Admin Account" : "Free Account"}
                </span>
              </div>
              {!isAdmin && (
                <div className="rounded-xl bg-gradient-to-r from-buttercup/20 to-gelatin/20 border-2 border-buttercup/30 p-4">
                  <p className="text-sm font-semibold mb-2 text-midnight">
                    Upgrade to Sun Pass
                  </p>
                  <p className="text-xs text-midnight/60 mb-3">
                    Unlock advanced lessons, bonus rewards, and special cosmetics
                  </p>
                  <Link
                    href="/account#sun-pass"
                    className="inline-block rounded-xl bg-gradient-to-r from-buttercup to-gelatin px-4 py-2 text-sm font-semibold text-midnight hover:shadow-lg hover:scale-105 transition-all"
                  >
                    View Sun Pass Options
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white/60 border border-buttercup/20 p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-midnight">Child Profiles</h2>
            <div className="space-y-3">
              <div className="rounded-xl bg-white/80 border border-babypink/20 p-4">
                <p className="text-sm text-midnight/60">
                  Child profile management coming soon
                </p>
              </div>
              <button className="w-full rounded-xl bg-white/80 hover:bg-gradient-to-r hover:from-buttercup/20 hover:to-babypink/20 border border-buttercup/20 py-2 text-sm font-medium text-midnight transition-all">
                + Add Another Child
              </button>
              <p className="text-xs text-midnight/50 text-center">
                {isAdmin
                  ? "Admin accounts support up to 5 children"
                  : "Sun Pass Family supports up to 3 children"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white/60 border border-buttercup/20 p-6 shadow-md">
            <h2 className="text-xl font-bold mb-4 text-midnight">Account Actions</h2>
            <div className="space-y-3">
              <button
                onClick={handleSignOut}
                disabled={loading}
                className="w-full rounded-xl bg-red-100 hover:bg-red-200 border-2 border-red-300 text-red-700 font-semibold py-2 text-sm transition-all disabled:opacity-50"
              >
                {loading ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 text-sm">
          <Link
            href="/dashboard"
            className="text-midnight/60 hover:text-buttercup transition-colors font-medium"
          >
            ← Back to dashboard
          </Link>
        </div>
      </main>
    </SessionGuard>
  );
}
