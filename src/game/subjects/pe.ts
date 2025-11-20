import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

export function generatePeQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 4) {
    return {
      id,
      text: "How do you warm up before exercise?",
      answer: "Stretch and move gently",
      choices: shuffle([
        "Stretch and move gently",
        "Sit still",
        "Eat a big meal",
        "Lie down",
      ]),
    };
  }

  return {
    id,
    text: "Why is balance important?",
    answer: "It helps you stay steady and safe",
    choices: shuffle([
      "It helps you stay steady and safe",
      "It makes you invisible",
      "It makes you faster than light",
      "It stops gravity",
    ]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
