import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

export function generateScienceQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 3) {
    return {
      id,
      text: "What do plants need to grow?",
      answer: "Sunlight and water",
      choices: shuffle(["Sunlight and water", "Candy", "Sand only", "No light"]),
    };
  }

  if (difficultyLevel <= 6) {
    return {
      id,
      text: "Which gas do humans need to breathe?",
      answer: "Oxygen",
      choices: shuffle(["Oxygen", "Carbon dioxide", "Helium", "Nitrogen only"]),
    };
  }

  return {
    id,
    text: "What part of the cell holds the DNA?",
    answer: "Nucleus",
    choices: shuffle(["Nucleus", "Cell wall", "Membrane", "Cytoplasm"]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
