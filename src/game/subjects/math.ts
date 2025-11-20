import { nanoid } from "nanoid";

export type MathQuestionType =
  | "counting"
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "fractions"
  | "decimals"
  | "percentages"
  | "word";

export interface MathQuestion {
  id: string;
  text: string;
  answer: number;
  choices: number[];
  type: MathQuestionType;
}

function choicePool(correct: number, count: number, min: number, max: number): number[] {
  const choices = new Set<number>([correct]);
  while (choices.size < count) {
    const candidate = Math.max(min, Math.min(max, correct + randomInt(-5, 5)));
    if (!choices.has(candidate)) choices.add(candidate);
  }
  return Array.from(choices).sort(() => Math.random() - 0.5);
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMathQuestion(difficultyLevel: number): MathQuestion {
  const id = nanoid();

  if (difficultyLevel <= 2) {
    const a = randomInt(1, 5);
    const b = randomInt(1, 5);
    const answer = a + b;
    return {
      id,
      text: `What is ${a} + ${b}?`,
      answer,
      choices: choicePool(answer, 4, 0, 10),
      type: "addition",
    };
  }

  if (difficultyLevel <= 4) {
    const subtract = Math.random() > 0.5;
    if (subtract) {
      const a = randomInt(5, 20);
      const b = randomInt(1, a);
      const answer = a - b;
      return {
        id,
        text: `What is ${a} - ${b}?`,
        answer,
        choices: choicePool(answer, 4, 0, 20),
        type: "subtraction",
      };
    }
    const fillIn = Math.random() > 0.7;
    if (fillIn) {
      const a = randomInt(5, 15);
      const b = randomInt(1, 10);
      const answer = a + b;
      return {
        id,
        text: `Fill the blank: ${a} + __ = ${answer}`,
        answer: b,
        choices: choicePool(b, 4, 0, 15),
        type: "addition",
      };
    }
    const a = randomInt(5, 15);
    const b = randomInt(1, 10);
    const answer = a + b;
    return {
      id,
      text: `What is ${a} + ${b}?`,
      answer,
      choices: choicePool(answer, 4, 0, 25),
      type: "addition",
    };
  }

  if (difficultyLevel <= 6) {
    const divide = Math.random() > 0.5;
    if (divide) {
      const divisor = randomInt(1, 10);
      const quotient = randomInt(1, 10);
      const dividend = divisor * quotient;
      return {
        id,
        text: `What is ${dividend} ÷ ${divisor}?`,
        answer: quotient,
        choices: choicePool(quotient, 4, 0, 100),
        type: "division",
      };
    }
    const a = randomInt(2, 10);
    const b = randomInt(2, 10);
    const answer = a * b;
    return {
      id,
      text: `What is ${a} × ${b}?`,
      answer,
      choices: choicePool(answer, 4, 0, 100),
      type: "multiplication",
    };
  }

  if (difficultyLevel <= 8) {
    const numerator = randomInt(1, 9);
    const denominator = randomInt(numerator + 1, 12);
    const fraction = Number((numerator / denominator).toFixed(2));
    const percent = Math.round(fraction * 100);
    return {
      id,
      text: `About what percent is ${numerator}/${denominator}?`,
      answer: percent,
      choices: choicePool(percent, 4, 0, 100),
      type: "percentages",
    };
  }

  const wordProblem = Math.random() > 0.5;
  if (wordProblem) {
    const cookies = randomInt(8, 20);
    const friends = randomInt(2, 5);
    const each = Math.floor(cookies / friends);
    return {
      id,
      text: `You have ${cookies} cookies to share evenly with ${friends} friends. How many cookies does each get?`,
      answer: each,
      choices: choicePool(each, 4, 0, cookies),
      type: "word",
    };
  }
  const base = randomInt(30, 80);
  const percent = randomInt(5, 25);
  const answer = Math.round((base * percent) / 100);
  return {
    id,
    text: `${percent}% of ${base} is... ?`,
    answer,
    choices: choicePool(answer, 4, 0, 120),
    type: "percentages",
  };
}
