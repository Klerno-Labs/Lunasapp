"use client";

import { useState, useEffect } from "react";
import type { MathQuestion } from "@/game/config/math-lessons";

interface MathGameProps {
  questions: MathQuestion[];
  onComplete: (score: number, totalQuestions: number) => void;
  lessonTitle: string;
}

export default function MathGame({ questions, onComplete, lessonTitle }: MathGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswerSelect = (index: number) => {
    if (answered) return;

    setSelectedAnswer(index);
    setAnswered(true);
    const correct = index === question.correctIndex;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowHint(false);
      setAnswered(false);
    } else {
      onComplete(score + (isCorrect ? 1 : 0), questions.length);
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-midnight/70">
          <span className="font-semibold">{lessonTitle}</span>
          <span>Question {currentQuestion + 1} of {questions.length}</span>
        </div>
        <div className="h-3 bg-white/60 rounded-full overflow-hidden border border-buttercup/20">
          <div
            className="h-full bg-gradient-to-r from-buttercup via-babypink to-gelatin transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-white/80 border-2 border-buttercup/30 p-8 shadow-xl">
        {/* Visual Aid */}
        {question.visual && (
          <div className="text-center mb-6 text-5xl leading-relaxed">
            {question.visual}
          </div>
        )}

        {/* Question */}
        <h2 className="text-2xl font-bold text-midnight mb-6 text-center">
          {question.question}
        </h2>

        {/* Answer Options */}
        <div className="grid grid-cols-2 gap-4">
          {question.answers.map((answer, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = index === question.correctIndex;
            const showAsCorrect = answered && isCorrectAnswer;
            const showAsWrong = answered && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={answered}
                className={`
                  rounded-2xl p-6 text-xl font-bold transition-all transform
                  ${!answered && "hover:scale-105 hover:shadow-lg"}
                  ${!answered && "bg-white border-2 border-buttercup/20 text-midnight"}
                  ${!answered && isSelected && "border-buttercup bg-buttercup/10"}
                  ${showAsCorrect && "bg-gradient-to-r from-green-400 to-green-500 text-white border-2 border-green-600"}
                  ${showAsWrong && "bg-gradient-to-r from-red-400 to-red-500 text-white border-2 border-red-600"}
                  ${answered && !isSelected && !isCorrectAnswer && "opacity-40"}
                  disabled:cursor-not-allowed
                `}
              >
                {answer}
                {showAsCorrect && " ✓"}
                {showAsWrong && " ✗"}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div className={`mt-6 rounded-xl p-4 text-center font-semibold ${
            isCorrect
              ? "bg-green-100 border-2 border-green-300 text-green-800"
              : "bg-red-100 border-2 border-red-300 text-red-800"
          }`}>
            {isCorrect ? (
              <>
                <span className="text-2xl mr-2">🎉</span>
                Excellent work! That's correct!
              </>
            ) : (
              <>
                <span className="text-2xl mr-2">💭</span>
                Not quite! The answer was: {question.answers[question.correctIndex]}
              </>
            )}
          </div>
        )}

        {/* Hint Button */}
        {question.hint && !answered && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-sm text-midnight/60 hover:text-buttercup transition-colors font-medium"
            >
              {showHint ? "Hide hint" : "💡 Need a hint?"}
            </button>
            {showHint && (
              <p className="mt-2 text-sm text-midnight/70 bg-buttercup/10 rounded-lg p-3 border border-buttercup/20">
                {question.hint}
              </p>
            )}
          </div>
        )}

        {/* Next Button */}
        {answered && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNext}
              className="rounded-2xl bg-gradient-to-r from-buttercup via-babypink to-gelatin px-8 py-3 text-lg font-bold text-midnight shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              {currentQuestion < questions.length - 1 ? "Next Question →" : "Finish Lesson 🌟"}
            </button>
          </div>
        )}
      </div>

      {/* Score Display */}
      <div className="text-center text-sm text-midnight/60">
        Current Score: <span className="font-bold text-midnight">{score}/{currentQuestion + (answered ? 1 : 0)}</span>
      </div>
    </div>
  );
}
