import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

const sentences = [
  { text: "The dog dug a hole to bury the bone.", idea: "Dog buried a bone" },
  { text: "Luna runs to the park to play with friends.", idea: "Luna plays at the park" },
];

export function generateReadingQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 2) {
    const word = "cat";
    return {
      id,
      text: `Which word spells "${word}"?`,
      answer: word,
      choices: shuffle([word, "cta", "tac", "act"]),
    };
  }

  if (difficultyLevel <= 4) {
    const pick = sentences[Math.floor(Math.random() * sentences.length)];
    return {
      id,
      text: `Main idea: "${pick.text}"`,
      answer: pick.idea,
      choices: shuffle([pick.idea, "Dog flew to the moon", "Cat drove a car", "Bird swam in space"]),
    };
  }

  return {
    id,
    text: `Fill the blank: "She felt ____ after finishing her book."`,
    answer: "proud",
    choices: shuffle(["proud", "tired", "lost", "confused"]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
