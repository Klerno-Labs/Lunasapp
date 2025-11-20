"use client";

import SessionGuard from "@/components/SessionGuard";
import { getSubjectBySlug } from "@/lib/subjects";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchRecentProgress } from "@/lib/db/progress";
import { getCurrentUser } from "@/lib/auth";
import { fetchStreak } from "@/lib/db/streaks";
import { MATH_LESSONS, getMathLessonsByDifficulty } from "@/game/config/math-lessons";
import { canAccessDifficulty } from "@/lib/subscription";
import { useSubscriptionStore } from "@/store/subscriptionStore";

export default function SubjectPage({
  params,
}: {
  params: { subjectSlug: string };
}) {
  const { subjectSlug } = params;
  const { child, hydrated } = useHydratedChildProfile();
  const subscription = useSubscriptionStore((s) => s.subscription);
  const subject = getSubjectBySlug(subjectSlug);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [lessonCount, setLessonCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [userEmail, setUserEmail] = useState<string>("");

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
              Set up a child profile to unlock subject quests tailored to their level.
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

  useEffect(() => {
    async function loadProgress() {
      if (!child || !subject) return;
      try {
        const user = await getCurrentUser();
        if (!user) return;
        if (user.email) setUserEmail(user.email);
        const history = await fetchRecentProgress(user.id, child.id, subject.slug);
        if (history.length > 0) {
          setLastScore(history[0].score_percentage);
          setLessonCount(history.length);
        }
        const streakRow = await fetchStreak(user.id, child.id, subject.slug);
        if (streakRow) setStreak(streakRow.count);
      } catch (err) {
        console.warn("[SubjectPage] Progress fetch failed", err);
      } finally {
        setLoadingProgress(false);
      }
    }
    loadProgress();
  }, [child, subject]);

  // Get available math lessons for this child's difficulty
  const availableLessons = subjectSlug === "math" && child
    ? getMathLessonsByDifficulty(1, child.difficulty_level)
    : [];

  if (!subject) {
    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-xl text-white/70">Subject not found</p>
            <Link href="/world" className="text-buttercup hover:text-gelatin">
              ← Back to world
            </Link>
          </div>
        </main>
      </SessionGuard>
    );
  }

  return (
    <SessionGuard>
      <main className="space-y-8 max-w-3xl mx-auto">
        <div className="text-center space-y-4">
          <div className="text-7xl">{subject.icon}</div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            {subject.displayName}
          </h1>
          <p className="text-midnight/70 max-w-xl mx-auto">{subject.description}</p>
        </div>

        <div className="rounded-3xl bg-white/70 border-2 border-buttercup/30 p-6 shadow-lg space-y-4">
          <h2 className="text-xl font-bold text-midnight">Progress Summary</h2>
          <div className="grid gap-3 md:grid-cols-4 text-sm">
            <div className="rounded-xl bg-white/80 border border-babypink/20 p-4 shadow-sm">
              <p className="text-midnight/60 text-xs mb-1">Quests Completed</p>
              <p className="text-2xl font-bold text-buttercup">
                {loadingProgress ? "…" : lessonCount}
              </p>
            </div>
            <div className="rounded-xl bg-white/80 border border-babypink/20 p-4 shadow-sm">
              <p className="text-midnight/60 text-xs mb-1">Current Streak</p>
              <p className="text-2xl font-bold text-gelatin">
                {loadingProgress ? "…" : streak} 🔥
              </p>
            </div>
            <div className="rounded-xl bg-white/80 border border-babypink/20 p-4 shadow-sm">
              <p className="text-midnight/60 text-xs mb-1">Sun Bitz Earned</p>
              <p className="text-2xl font-bold text-babypink">0</p>
            </div>
            <div className="rounded-xl bg-white/80 border border-babypink/20 p-4 shadow-sm">
              <p className="text-midnight/60 text-xs mb-1">Last Score</p>
              <p className="text-2xl font-bold text-midnight">
                {loadingProgress
                  ? "…"
                  : lastScore !== null
                  ? `${Math.round(lastScore * 100)}%`
                  : "—"}
              </p>
            </div>
          </div>
        </div>

        {subjectSlug === "math" && child ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-midnight text-center">Choose a Lesson</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {availableLessons.map((lesson) => {
                const canAccess = canAccessDifficulty(lesson.difficulty, subscription, userEmail);
                const isLocked = lesson.isPremium && !canAccess;

                return (
                  <Link
                    key={lesson.id}
                    href={isLocked ? "#" : `/subject/math/lesson/${lesson.id}`}
                    className={`
                      rounded-2xl p-6 border-2 transition-all
                      ${isLocked
                        ? "bg-white/40 border-midnight/20 cursor-not-allowed opacity-60"
                        : "bg-white/70 border-buttercup/30 hover:border-buttercup hover:shadow-lg hover:scale-105"
                      }
                    `}
                    onClick={(e) => isLocked && e.preventDefault()}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{lesson.emoji}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-midnight">{lesson.title}</h3>
                          {isLocked && <span className="text-xl">🔒</span>}
                        </div>
                        <p className="text-sm text-midnight/70 mb-3">{lesson.description}</p>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="px-2 py-1 rounded-full bg-buttercup/20 text-midnight font-semibold">
                            Level {lesson.difficulty}
                          </span>
                          <span className="text-midnight/60">
                            🌞 {lesson.sunBitzReward} Sun Bitz
                          </span>
                          {lesson.isPremium && (
                            <span className="px-2 py-1 rounded-full bg-gelatin/20 text-midnight font-semibold">
                              Premium
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
            {availableLessons.length === 0 && (
              <div className="text-center py-8 text-midnight/60">
                <p>No lessons available for your current level yet.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Link
              href={`/subject/${subjectSlug}/play`}
              className="rounded-2xl bg-gradient-to-r from-buttercup to-gelatin px-8 py-4 text-lg font-semibold text-midnight shadow-lg shadow-buttercup/40 hover:shadow-gelatin/50 transition"
            >
              Start Today&apos;s Quest
            </Link>
          </div>
        )}

        <div className="flex justify-center mt-8">
          <Link
            href="/world"
            className="text-sm text-midnight/60 hover:text-buttercup transition-colors font-medium"
          >
            ← Back to world
          </Link>
        </div>
      </main>
    </SessionGuard>
  );
}
