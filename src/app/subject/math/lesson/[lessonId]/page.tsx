"use client";

import SessionGuard from "@/components/SessionGuard";
import MathGame from "@/components/MathGame";
import { getMathLessonById } from "@/game/config/math-lessons";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import { useSunBitzStore } from "@/store/sunBitzStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { saveProgress } from "@/lib/db/progress";
import { awardSunBitz } from "@/lib/db/sunBitz";
import { getSunBitzMultiplier } from "@/lib/subscription";
import { useSubscriptionStore } from "@/store/subscriptionStore";

export default function MathLessonPage({
  params,
}: {
  params: { lessonId: string };
}) {
  const { lessonId } = params;
  const router = useRouter();
  const { child, hydrated } = useHydratedChildProfile();
  const addSunBitz = useSunBitzStore((s) => s.add);
  const subscription = useSubscriptionStore((s) => s.subscription);
  const [gameComplete, setGameComplete] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [sunBitzEarned, setSunBitzEarned] = useState(0);
  const [saving, setSaving] = useState(false);

  const lesson = getMathLessonById(lessonId);

  if (!hydrated || !child) {
    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-4xl animate-pulse">🌞</div>
            <p className="text-midnight/70">Loading lesson...</p>
          </div>
        </main>
      </SessionGuard>
    );
  }

  if (!lesson) {
    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center space-y-4">
            <div className="text-5xl">🤔</div>
            <h1 className="text-2xl font-bold text-midnight">Lesson not found</h1>
            <Link
              href="/subject/math"
              className="text-buttercup hover:text-gelatin transition-colors"
            >
              ← Back to Math lessons
            </Link>
          </div>
        </main>
      </SessionGuard>
    );
  }

  const handleGameComplete = async (score: number, total: number) => {
    setFinalScore(score);
    setTotalQuestions(total);
    const percentage = score / total;

    // Calculate Sun Bitz with multiplier
    const user = await getCurrentUser();
    const multiplier = getSunBitzMultiplier(subscription, user?.email);
    const baseReward = Math.round(lesson.sunBitzReward * percentage);
    const earnedBitz = Math.round(baseReward * multiplier);

    setSunBitzEarned(earnedBitz);
    setGameComplete(true);

    // Save progress and award Sun Bitz
    setSaving(true);
    try {
      if (user) {
        await saveProgress(user.id, child.id, "math", lessonId, percentage);
        await awardSunBitz(user.id, child.id, earnedBitz);
        addSunBitz(earnedBitz);
      }
    } catch (err) {
      console.error("[MathLesson] Failed to save progress:", err);
    } finally {
      setSaving(false);
    }
  };

  if (gameComplete) {
    const percentage = Math.round((finalScore / totalQuestions) * 100);
    const isPerfect = finalScore === totalQuestions;
    const isGood = percentage >= 70;

    return (
      <SessionGuard>
        <main className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-2xl w-full space-y-6">
            {/* Celebration */}
            <div className="text-center space-y-4">
              <div className="text-8xl animate-bounce">
                {isPerfect ? "🌟" : isGood ? "⭐" : "💭"}
              </div>
              <h1 className="text-4xl font-extrabold text-midnight">
                {isPerfect ? "Perfect Score!" : isGood ? "Great Job!" : "Keep Practicing!"}
              </h1>
              <p className="text-lg text-midnight/70">
                {isPerfect
                  ? "You're a math superstar! Every answer was correct!"
                  : isGood
                  ? "You're doing really well! Keep up the great work!"
                  : "Good effort! Try again to improve your score!"}
              </p>
            </div>

            {/* Results Card */}
            <div className="rounded-3xl bg-white/80 border-2 border-buttercup/30 p-8 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <div className="text-6xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
                  {percentage}%
                </div>
                <p className="text-midnight/70">
                  {finalScore} out of {totalQuestions} correct
                </p>
              </div>

              {/* Rewards */}
              <div className="rounded-2xl bg-gradient-to-r from-buttercup/20 to-gelatin/20 border border-buttercup/30 p-6 text-center">
                <p className="text-sm text-midnight/60 mb-2">Sun Bitz Earned</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl">🌞</span>
                  <span className="text-4xl font-bold text-midnight">+{sunBitzEarned}</span>
                </div>
                {getSunBitzMultiplier(subscription, null) > 1 && (
                  <p className="text-xs text-midnight/60 mt-2">
                    ({getSunBitzMultiplier(subscription, null)}x multiplier active!)
                  </p>
                )}
              </div>

              {/* Progress Message */}
              <div className="text-center">
                <p className="text-sm text-midnight/60">
                  {saving ? "Saving your progress..." : "✓ Progress saved!"}
                </p>
              </div>

              {/* Actions */}
              <div className="grid gap-3 md:grid-cols-2">
                <button
                  onClick={() => router.push(`/subject/math/lesson/${lessonId}`)}
                  className="rounded-2xl bg-white border-2 border-buttercup/30 px-6 py-3 font-bold text-midnight hover:border-buttercup hover:scale-105 transition-all"
                >
                  Try Again
                </button>
                <button
                  onClick={() => router.push("/subject/math")}
                  className="rounded-2xl bg-gradient-to-r from-buttercup via-babypink to-gelatin px-6 py-3 font-bold text-midnight shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                  More Lessons →
                </button>
              </div>

              <div className="text-center pt-4">
                <Link
                  href="/world"
                  className="text-sm text-midnight/60 hover:text-buttercup transition-colors"
                >
                  ← Back to World
                </Link>
              </div>
            </div>
          </div>
        </main>
      </SessionGuard>
    );
  }

  return (
    <SessionGuard>
      <main className="max-w-4xl mx-auto py-8 px-4">
        {/* Lesson Header */}
        <div className="mb-8 text-center space-y-2">
          <div className="text-6xl mb-2">{lesson.emoji}</div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-buttercup via-babypink to-gelatin bg-clip-text text-transparent">
            {lesson.title}
          </h1>
          <p className="text-midnight/70">{lesson.description}</p>
        </div>

        {/* Math Game */}
        <MathGame
          questions={lesson.questions}
          onComplete={handleGameComplete}
          lessonTitle={lesson.title}
        />

        {/* Exit Link */}
        <div className="mt-8 text-center">
          <Link
            href="/subject/math"
            className="text-sm text-midnight/60 hover:text-buttercup transition-colors font-medium"
          >
            ← Exit Lesson
          </Link>
        </div>
      </main>
    </SessionGuard>
  );
}
