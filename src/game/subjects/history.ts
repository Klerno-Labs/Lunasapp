import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

export function generateHistoryQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 4) {
    return {
      id,
      text: "What do we call the study of past events?",
      answer: "History",
      choices: shuffle(["History", "Math", "Biology", "Music"]),
    };
  }

  return {
    id,
    text: "Why do we read about people from long ago?",
    answer: "To learn from their stories",
    choices: shuffle([
      "To learn from their stories",
      "To copy their mistakes",
      "To forget the present",
      "To travel time",
    ]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
