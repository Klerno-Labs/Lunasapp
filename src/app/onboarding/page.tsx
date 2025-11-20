"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import SessionGuard from "@/components/SessionGuard";
import { getAgeBand, getInitialDifficulty } from "@/game/config/difficulties";
import { useChildProfileStore } from "@/store/childProfileStore";
import { getCurrentUser } from "@/lib/auth";
import { upsertChildProfileForUser } from "@/lib/db/children";
import type { ChildProfile } from "@/types/user";

export default function OnboardingPage() {
  const router = useRouter();
  const { setCurrentChild } = useChildProfileStore();
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState<number>(5);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Calculate age band and difficulty
      const ageBand = getAgeBand(childAge);
      const difficultyLevel = getInitialDifficulty(childAge);

      const childProfile = {
        name: childName,
        age: childAge,
        ageBand,
        difficultyLevel,
      };

      // Try to persist in Supabase; fall back to a local-only profile if unavailable.
      let savedProfile: ChildProfile;
      try {
        const user = await getCurrentUser();
        if (!user) {
          throw new Error("No authenticated user");
        }
        savedProfile = await upsertChildProfileForUser(user.id, childProfile);
      } catch (err) {
        console.warn("[Onboarding] Falling back to local child profile", err);
        savedProfile = { ...childProfile, id: crypto.randomUUID() };
      }

      setCurrentChild(savedProfile);

      // Redirect to world
      router.push("/world");
    } catch (err) {
      console.error("Error creating child profile:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SessionGuard>
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="text-5xl mb-4">🌞</div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
              Let&apos;s Set Up Your Child&apos;s Profile
            </h1>
            <p className="text-sm text-white/70">
              We&apos;ll use their age to customize their learning journey
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="childName" className="text-sm font-medium">
                  Child&apos;s First Name
                </label>
                <input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  required
                  className="w-full rounded-xl bg-midnight/50 border border-white/10 px-4 py-2.5 text-white placeholder:text-white/40 focus:border-buttercup focus:outline-none focus:ring-2 focus:ring-buttercup/30"
                  placeholder="e.g., Luna"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="childAge" className="text-sm font-medium">
                  Child&apos;s Age
                </label>
                <select
                  id="childAge"
                  value={childAge}
                  onChange={(e) => setChildAge(Number(e.target.value))}
                  className="w-full rounded-xl bg-midnight/50 border border-white/10 px-4 py-2.5 text-white focus:border-buttercup focus:outline-none focus:ring-2 focus:ring-buttercup/30"
                >
                  {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((age) => (
                    <option key={age} value={age}>
                      {age} years old
                    </option>
                  ))}
                </select>
                <p className="text-xs text-white/60">
                  Age band: {getAgeBand(childAge).replace(/_/g, " ")} • Difficulty
                  level: {getInitialDifficulty(childAge)}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-buttercup to-gelatin px-6 py-3 font-semibold text-midnight shadow-lg shadow-buttercup/40 hover:shadow-gelatin/50 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating profile..." : "Start exploring BrightWorld"}
              </button>
            </form>
          </div>

          <div className="text-center text-xs text-white/60">
            <p>You can add up to 3 children with a Sun Pass Family subscription</p>
          </div>
        </div>
      </main>
    </SessionGuard>
  );
}
