"use client";

import { useEffect, useState, useTransition } from "react";
import { calculateSunBitz } from "@/game/config/rewards";
import { getQuestionGenerator } from "@/game/subjects";
import type { SubjectQuestion } from "@/game/subjects/types";
import { getEncouragement } from "@/lib/aiTeacher";
import { useSunBitzStore } from "@/store/sunBitzStore";
import { saveLessonProgress } from "@/lib/db/progress";
import { getCurrentUser } from "@/lib/auth";
import { useHydratedChildProfile } from "@/store/childProfileStore";
import { addSunBitzRemote } from "@/lib/db/sunBitz";
import { updateStreak } from "@/lib/db/streaks";
import { useSubscriptionStore } from "@/store/subscriptionStore";
import { canAccessContent } from "@/lib/subscription";
import type { SubjectSlug } from "@/types/game";

interface LessonPlayerProps {
  subject: SubjectSlug;
  difficulty: number;
  onComplete?: (result: LessonSessionResult) => void;
  questionCount?: number;
}

interface LessonSessionResult {
  correct: number;
  total: number;
  scorePercentage: number;
  sunBitzEarned: number;
  encouragement: string;
}

type ChoiceValue = string | number;

interface AnswerState {
  selected: ChoiceValue | null;
  isCorrect: boolean | null;
}

export default function LessonPlayer({
  subject,
  difficulty,
  onComplete,
  questionCount = 5,
}: LessonPlayerProps) {
  const { child } = useHydratedChildProfile();
  const subscription = useSubscriptionStore((s) => s.subscription);
  const [questions, setQuestions] = useState<SubjectQuestion[]>([]);
  const [generator] = useState(() => getQuestionGenerator(subject));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({
    selected: null,
    isCorrect: null,
  });
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionResult, setSessionResult] = useState<LessonSessionResult | null>(null);
  const [encouragement, setEncouragement] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [saveError, setSaveError] = useState<string | null>(null);
  const addSunBitz = useSunBitzStore((s) => s.add);

  useEffect(() => {
    const maxDifficulty = canAccessContent(subscription, "difficulty", difficulty)
      ? difficulty
      : Math.min(difficulty, 5);
    const generated = Array.from({ length: questionCount }, () => generator(maxDifficulty));
    setQuestions(generated);
    setCurrentIndex(0);
    setCorrectCount(0);
    setAnswerState({ selected: null, isCorrect: null });
    setSessionResult(null);
    setEncouragement(null);
  }, [difficulty, questionCount, generator, subscription]);

  const currentQuestion = questions[currentIndex];

  function handleAnswer(selection: ChoiceValue) {
    if (!currentQuestion || answerState.selected !== null) return;
    const isCorrect = selection === currentQuestion.answer;
    setAnswerState({ selected: selection, isCorrect });
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }
    startTransition(() => {
      setTimeout(() => {
        const nextIndex = currentIndex + 1;
        if (nextIndex >= questions.length) {
          finishSession();
        } else {
          setCurrentIndex(nextIndex);
          setAnswerState({ selected: null, isCorrect: null });
        }
      }, 750);
    });
  }

  async function finishSession() {
    const total = questions.length;
    const scorePercentage = total === 0 ? 0 : correctCount / total;
    const sunBitzEarned = calculateSunBitz({
      subject,
      difficultyLevel: difficulty,
      scorePercentage,
      streakCount: 1,
      isPremiumUser: false,
    });
    addSunBitz(sunBitzEarned);
    const encouragementText = await getEncouragement(scorePercentage, subject);
    const result: LessonSessionResult = {
      correct: correctCount,
      total,
      scorePercentage,
      sunBitzEarned,
      encouragement: encouragementText,
    };

    // Fire-and-forget persistence
    (async () => {
      try {
        const user = await getCurrentUser();
        if (user && child) {
          await saveLessonProgress(user.id, child.id, {
            subject,
            difficultyLevel: difficulty,
            scorePercentage,
            streakCount: 1,
            isPremiumUser: false,
            sunBitzEarned,
          });
          await addSunBitzRemote(user.id, child.id, sunBitzEarned);
          await updateStreak(user.id, child.id, subject);
        }
      } catch (err) {
        console.warn("[LessonPlayer] Failed to save lesson progress", err);
        setSaveError("We couldn't save your progress. Check your connection.");
      }
    })();

    setSessionResult(result);
    setEncouragement(encouragementText);
    onComplete?.(result);
  }

  if (sessionResult) {
    return (
      <div className="space-y-4 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="text-2xl font-bold">Lesson Complete!</h2>
        <p className="text-white/80">
          You answered {sessionResult.correct} of {sessionResult.total} correctly.
        </p>
        <p className="text-lg font-semibold text-buttercup">
          +{sessionResult.sunBitzEarned} Sun Bitz
        </p>
        {encouragement && (
          <p className="text-sm text-white/80 mt-2">{encouragement}</p>
        )}
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center gap-2">
        <p className="text-white/70">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-white/70">
        <span>
          Question {currentIndex + 1} / {questions.length}
        </span>
        <span>Correct: {correctCount}</span>
      </div>

      <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-3">
        <p className="text-lg font-semibold text-white">{currentQuestion.text}</p>
        <div className="grid gap-3">
          {currentQuestion.choices.map((choice) => {
            const selected = answerState.selected === choice;
            const correct = currentQuestion.answer === choice;
            const showState = answerState.selected !== null;
            const isSuccess = showState && selected && correct;
            const isError = showState && selected && !correct;
            return (
              <button
                key={String(choice)}
                onClick={() => handleAnswer(choice)}
                disabled={answerState.selected !== null || isPending}
                className={`w-full rounded-xl px-4 py-3 text-left transition border ${
                  isSuccess
                    ? "bg-green-500/20 border-green-400/50 text-white"
                    : isError
                    ? "bg-red-500/20 border-red-400/50 text-white"
                    : "bg-midnight/50 border-white/10 text-white hover:border-buttercup/60"
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {String(choice)}
              </button>
            );
          })}
        </div>
      </div>
      {saveError && (
        <p className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-2">
          {saveError}
        </p>
      )}
    </div>
  );
}
