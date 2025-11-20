"use client";

import SessionGuard from "@/components/SessionGuard";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import { useSunBitzStore } from "@/store/sunBitzStore";
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/lib/auth";
import { fetchLatestProgress } from "@/lib/db/progress";
import AvatarModel from "@/three/AvatarModel";
import Link from "next/link";

export default function DashboardPage() {
  const { child, hydrated } = useHydratedChildProfile();
  const balance = useSunBitzStore((s) => s.balance);
  const setBalance = useSunBitzStore((s) => s.setBalance);
  const [lastLesson, setLastLesson] = useState<{
    subject: string;
    score: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!child) {
        setLoading(false);
        return;
      }
      try {
        const user = await getCurrentUser();
        if (!user) return;
        const latest = await fetchLatestProgress(user.id, child.id);
        if (latest) {
          setLastLesson({
            subject: latest.subject,
            score: Math.round((latest.score_percentage ?? 0) * 100),
          });
        }
      } catch (err) {
        console.warn("[Dashboard] failed to load latest progress", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [child]);

  return (
    <SessionGuard>
      <main className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-sm text-white/70 mt-1">
              {hydrated && child
                ? `Welcome back, ${child.name}!`
                : "Welcome back to BrightWorld 3D"}
            </p>
          </div>
          <Link
            href="/account"
            className="text-sm text-white/70 hover:text-buttercup transition"
          >
            Account Settings
          </Link>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-buttercup/25 via-babypink/20 to-gelatin/25 border border-white/10 p-5 shadow-lg shadow-buttercup/20">
          <div className="flex flex-wrap items-center gap-3 text-white">
            <div className="w-20 h-20 rounded-2xl bg-midnight/70 border border-white/10 overflow-hidden">
              <AvatarModel
                bodyId={child?.avatar_body_id ?? "body-round"}
                hairId={child?.avatar_hair_id ?? "hair-short"}
                outfitId={child?.avatar_outfit_id ?? "outfit-comfy"}
                petId={child?.avatar_pet_id ?? undefined}
                simple
              />
            </div>
            <div>
              <p className="text-sm text-white/80">
                {hydrated && child ? `Today’s quest for ${child.name}` : "Start your first quest"}
              </p>
              <p className="text-base font-semibold">
                Earn Sun Bitz by finishing a lesson and keep your streak glowing.
              </p>
            </div>
            <Link
              href="/world"
              className="ml-auto rounded-full bg-white text-midnight px-4 py-2 text-sm font-semibold shadow hover:bg-babypink transition"
            >
              Enter world
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/world"
            className="group rounded-3xl bg-gradient-to-br from-buttercup/20 via-babypink/20 to-gelatin/20 border border-white/10 p-6 hover:border-buttercup/50 transition"
          >
            <div className="text-4xl mb-3">🌍</div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-buttercup transition">
              Enter 3D World
            </h2>
            <p className="text-sm text-white/70">
              Explore the learning islands and start your quests
            </p>
          </Link>

          <Link
            href="/avatar"
            className="group rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-babypink/50 transition"
          >
            <div className="text-4xl mb-3">👤</div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-babypink transition">
              Customize Avatar
            </h2>
            <p className="text-sm text-white/70">
              Change your look with earned cosmetics
            </p>
          </Link>

          <Link
            href="/shop"
            className="group rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-gelatin/50 transition"
          >
            <div className="text-4xl mb-3">🛍️</div>
            <h2 className="text-xl font-bold mb-2 group-hover:text-gelatin transition">
              Sun Bitz Shop
            </h2>
            <p className="text-sm text-white/70">
            Spend your rewards on cool items
          </p>
          </Link>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
            <div className="text-4xl mb-3">📊</div>
            <h2 className="text-xl font-bold mb-2">Progress Overview</h2>
            {loading ? (
              <p className="text-sm text-white/70">Loading...</p>
            ) : hydrated && child && lastLesson ? (
              <div className="space-y-2 text-sm text-white/80">
                <p>
                  Last lesson:{" "}
                  <span className="font-semibold text-white">{lastLesson.subject}</span>
                </p>
                <p>
                  Score:{" "}
                  <span className="font-semibold text-buttercup">{lastLesson.score}%</span>
                </p>
                <p>
                  Sun Bitz: <span className="font-semibold text-white">{balance}</span>
                </p>
              </div>
            ) : (
              <p className="text-sm text-white/70">No progress yet. Start your first quest!</p>
            )}
          </div>
        </div>
      </main>
    </SessionGuard>
  );
}
