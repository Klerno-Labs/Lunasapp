import type { SubjectSlug } from "@/types/game";
import { generateMathQuestion } from "./math";
import { generateReadingQuestion } from "./reading";
import { generateScienceQuestion } from "./science";
import { generateArtQuestion } from "./art";
import { generatePeQuestion } from "./pe";
import { generateMusicQuestion } from "./music";
import { generateHistoryQuestion } from "./history";
import type { SubjectQuestion } from "./types";

export type QuestionGenerator = (difficulty: number) => SubjectQuestion;

export function getQuestionGenerator(subject: SubjectSlug): QuestionGenerator {
  switch (subject) {
    case "math":
      return generateMathQuestion;
    case "reading":
      return generateReadingQuestion;
    case "science":
      return generateScienceQuestion;
    case "art":
      return generateArtQuestion;
    case "pe":
      return generatePeQuestion;
    case "music":
      return generateMusicQuestion;
    case "history":
      return generateHistoryQuestion;
    default:
      return generateMathQuestion;
  }
}
