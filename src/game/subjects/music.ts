import { nanoid } from "nanoid";
import type { SubjectQuestion } from "./types";

export function generateMusicQuestion(difficultyLevel: number): SubjectQuestion {
  const id = nanoid();
  if (difficultyLevel <= 4) {
    return {
      id,
      text: "What do we call a steady beat in music?",
      answer: "Rhythm",
      choices: shuffle(["Rhythm", "Silence", "Painting", "Shadow"]),
    };
  }

  return {
    id,
    text: "Which instrument is a string instrument?",
    answer: "Violin",
    choices: shuffle(["Violin", "Drum", "Trumpet", "Flute"]),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
