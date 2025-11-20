"use client";

import SessionGuard from "@/components/SessionGuard";
import { getSubjects } from "@/lib/subjects";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import SceneWrapper from "@/three/SceneWrapper";
import AvatarModel from "@/three/AvatarModel";
import Link from "next/link";

export default function WorldPage() {
  const subjects = getSubjects();
  const { child, hydrated } = useHydratedChildProfile();

  if (!hydrated) {
    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-4xl animate-pulse">🌞</div>
            <p className="text-white/70">Loading your world...</p>
          </div>
        </main>
      </SessionGuard>
    );
  }

  if (!child) {
    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center space-y-4 max-w-md">
            <div className="text-5xl">🌞</div>
            <h1 className="text-2xl font-bold">Add your child to begin</h1>
            <p className="text-sm text-white/70">
              Create a child profile so we can tailor quests to their age and level.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                href="/onboarding"
                className="rounded-2xl bg-gradient-to-r from-buttercup to-gelatin px-6 py-3 font-semibold text-midnight shadow-lg hover:shadow-gelatin/50 transition"
              >
                Set up child profile
              </Link>
              <Link
                href="/dashboard"
                className="text-sm text-white/70 hover:text-buttercup transition"
              >
                ← Back to dashboard
              </Link>
            </div>
          </div>
        </main>
      </SessionGuard>
    );
  }

  return (
    <SessionGuard>
      <main className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            BrightWorld 3D
          </h1>
          <p className="text-sm text-white/70">
            Choose a subject to begin your learning quest
          </p>
          <div className="mx-auto w-24 h-24 rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
            <AvatarModel
              bodyId={child.avatar_body_id ?? "body-round"}
              hairId={child.avatar_hair_id ?? "hair-short"}
              outfitId={child.avatar_outfit_id ?? "outfit-comfy"}
              petId={child.avatar_pet_id ?? undefined}
              simple
            />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 overflow-hidden">
          <SceneWrapper accentColor={child.avatar_outfit_id ? "#FFD75E" : undefined} />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <Link
              key={subject.slug}
              href={`/subject/${subject.slug}`}
              className="group rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-buttercup/50 transition backdrop-blur-sm"
            >
              <div className="text-5xl mb-3">{subject.icon}</div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-buttercup transition">
                {subject.displayName}
              </h2>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <span>Start quest →</span>
              </div>
            </Link>
          ))}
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
    </SessionGuard>
  );
}
