"use client";

import SessionGuard from "@/components/SessionGuard";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import LessonPlayer from "@/components/LessonPlayer";
import Link from "next/link";

export default function SubjectPlayPage({
  params,
}: {
  params: { subjectSlug: string };
}) {
  const { subjectSlug } = params;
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
              Set up a child profile to start lessons tailored to their level.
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
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="text-5xl">🎮</div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
              {subjectSlug.charAt(0).toUpperCase() + subjectSlug.slice(1)} Lesson
            </h1>
            <p className="text-sm text-white/70">
              Answer the questions to earn Sun Bitz. Lessons adapt to difficulty level {child.difficultyLevel}.
            </p>
          </div>

          <LessonPlayer subject={subjectSlug as any} difficulty={child.difficultyLevel} />

          <div className="text-center">
            <Link
              href={`/subject/${subjectSlug}`}
              className="inline-block text-sm text-white/70 hover:text-buttercup transition"
            >
              ← Back to {subjectSlug}
            </Link>
          </div>
        </div>
      </main>
    </SessionGuard>
  );
}
