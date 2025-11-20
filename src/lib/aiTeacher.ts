import type { SubjectSlug } from "@/types/game";

interface ExplainParams {
  subject: SubjectSlug;
  age: number;
  difficultyLevel: number;
  question: string;
  wrongAnswer: string;
  correctAnswer: string;
}

export async function getEncouragement(
  scorePercentage: number,
  subject?: SubjectSlug
): Promise<string> {
  const subjectNote = subject ? ` in ${subject}` : "";
  if (scorePercentage >= 0.95) return `Legendary${subjectNote}! You aced it. 🌟`;
  if (scorePercentage >= 0.85) return `Amazing work${subjectNote}! You really shined. ✨`;
  if (scorePercentage >= 0.7) return `Great job${subjectNote}! Keep it up! 🌈`;
  if (scorePercentage >= 0.5) return `Nice try${subjectNote}! A little more practice and you'll nail it. 💪`;
  return `That was tricky${subjectNote}, but you’re learning every time you try. Let's go again together! 🤝`;
}

const SUBJECT_TONES: Partial<Record<SubjectSlug, string>> = {
  math: "Try breaking the problem into tiny steps.",
  reading: "Look for the main idea in the sentence.",
  science: "Think about what we observe in the real world.",
  art: "There are many creative answers—focus on the feeling.",
  music: "Clap or tap the rhythm to feel it.",
  history: "Remember the story and what happened first.",
};

export async function explainWrongAnswer(params: ExplainParams): Promise<string> {
  const hint = SUBJECT_TONES[params.subject] ?? "Let's look again carefully.";
  return `${hint}
The correct answer is ${params.correctAnswer}.
Want to try one more together?`;
}
