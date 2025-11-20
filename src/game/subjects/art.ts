import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

export function generateArtQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 4) {
    return {
      id,
      text: "Which colors mix to make orange?",
      answer: "Red and yellow",
      choices: shuffle(["Red and yellow", "Blue and yellow", "Red and blue", "Green and purple"]),
    };
  }

  return {
    id,
    text: "What do we call a quick drawing to plan a painting?",
    answer: "Sketch",
    choices: shuffle(["Sketch", "Statue", "Mosaic", "Collage"]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
