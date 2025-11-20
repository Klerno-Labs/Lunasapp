export type MathLessonType =
  | "counting"
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "fractions"
  | "decimals"
  | "geometry"
  | "measurement"
  | "patterns";

export interface MathQuestion {
  question: string;
  answers: string[];
  correctIndex: number;
  hint?: string;
  visual?: string; // emoji or description for visual aid
}

export interface MathLesson {
  id: string;
  title: string;
  type: MathLessonType;
  difficulty: number; // 1-10
  description: string;
  emoji: string;
  sunBitzReward: number;
  questions: MathQuestion[];
  isPremium: boolean;
}

export const MATH_LESSONS: MathLesson[] = [
  // Difficulty 1-2: Ages 3-5 (PreK/K)
  {
    id: "count-to-10",
    title: "Counting to 10",
    type: "counting",
    difficulty: 1,
    description: "Learn to count from 1 to 10 with fun objects!",
    emoji: "🔢",
    sunBitzReward: 10,
    isPremium: false,
    questions: [
      {
        question: "How many apples are there? 🍎🍎🍎",
        answers: ["2", "3", "4", "5"],
        correctIndex: 1,
        hint: "Count each apple one by one!",
        visual: "🍎🍎🍎"
      },
      {
        question: "Count the stars! ⭐⭐⭐⭐⭐",
        answers: ["4", "5", "6", "7"],
        correctIndex: 1,
        hint: "Touch each star as you count!",
        visual: "⭐⭐⭐⭐⭐"
      },
      {
        question: "How many suns? 🌞🌞",
        answers: ["1", "2", "3", "4"],
        correctIndex: 1,
        visual: "🌞🌞"
      },
      {
        question: "Count the flowers! 🌸🌸🌸🌸🌸🌸🌸",
        answers: ["6", "7", "8", "9"],
        correctIndex: 1,
        visual: "🌸🌸🌸🌸🌸🌸🌸"
      },
      {
        question: "How many hearts? ❤️",
        answers: ["0", "1", "2", "3"],
        correctIndex: 1,
        visual: "❤️"
      }
    ]
  },
  {
    id: "simple-addition",
    title: "Adding Up to 5",
    type: "addition",
    difficulty: 2,
    description: "Add small numbers together!",
    emoji: "➕",
    sunBitzReward: 15,
    isPremium: false,
    questions: [
      {
        question: "2 + 1 = ?",
        answers: ["2", "3", "4", "5"],
        correctIndex: 1,
        hint: "Start at 2 and count up 1 more!",
        visual: "🍎🍎 + 🍎"
      },
      {
        question: "1 + 1 = ?",
        answers: ["1", "2", "3", "4"],
        correctIndex: 1,
        visual: "⭐ + ⭐"
      },
      {
        question: "3 + 2 = ?",
        answers: ["4", "5", "6", "7"],
        correctIndex: 1,
        visual: "🌞🌞🌞 + 🌞🌞"
      },
      {
        question: "2 + 2 = ?",
        answers: ["2", "3", "4", "5"],
        correctIndex: 2,
        visual: "❤️❤️ + ❤️❤️"
      },
      {
        question: "4 + 1 = ?",
        answers: ["4", "5", "6", "7"],
        correctIndex: 1,
        visual: "🌸🌸🌸🌸 + 🌸"
      }
    ]
  },

  // Difficulty 3-4: Ages 6-7 (G1/2)
  {
    id: "addition-to-20",
    title: "Addition to 20",
    type: "addition",
    difficulty: 3,
    description: "Practice adding numbers up to 20!",
    emoji: "🧮",
    sunBitzReward: 20,
    isPremium: false,
    questions: [
      {
        question: "7 + 5 = ?",
        answers: ["11", "12", "13", "14"],
        correctIndex: 1,
        hint: "Count up from 7: 8, 9, 10, 11, 12!"
      },
      {
        question: "9 + 3 = ?",
        answers: ["11", "12", "13", "14"],
        correctIndex: 1
      },
      {
        question: "6 + 8 = ?",
        answers: ["12", "13", "14", "15"],
        correctIndex: 2
      },
      {
        question: "10 + 7 = ?",
        answers: ["15", "16", "17", "18"],
        correctIndex: 2
      },
      {
        question: "8 + 8 = ?",
        answers: ["14", "15", "16", "17"],
        correctIndex: 2
      }
    ]
  },
  {
    id: "simple-subtraction",
    title: "Subtraction Basics",
    type: "subtraction",
    difficulty: 4,
    description: "Learn to subtract small numbers!",
    emoji: "➖",
    sunBitzReward: 20,
    isPremium: false,
    questions: [
      {
        question: "5 - 2 = ?",
        answers: ["2", "3", "4", "5"],
        correctIndex: 1,
        hint: "Start with 5 and take away 2!"
      },
      {
        question: "10 - 3 = ?",
        answers: ["6", "7", "8", "9"],
        correctIndex: 1
      },
      {
        question: "8 - 4 = ?",
        answers: ["3", "4", "5", "6"],
        correctIndex: 1
      },
      {
        question: "12 - 5 = ?",
        answers: ["6", "7", "8", "9"],
        correctIndex: 1
      },
      {
        question: "15 - 8 = ?",
        answers: ["5", "6", "7", "8"],
        correctIndex: 2
      }
    ]
  },

  // Difficulty 5-6: Ages 8-9 (G3/4)
  {
    id: "multiplication-tables",
    title: "Times Tables",
    type: "multiplication",
    difficulty: 5,
    description: "Master your multiplication facts!",
    emoji: "✖️",
    sunBitzReward: 25,
    isPremium: false,
    questions: [
      {
        question: "3 × 4 = ?",
        answers: ["10", "11", "12", "13"],
        correctIndex: 2,
        hint: "Think: 3 groups of 4"
      },
      {
        question: "5 × 6 = ?",
        answers: ["25", "28", "30", "32"],
        correctIndex: 2
      },
      {
        question: "7 × 8 = ?",
        answers: ["54", "56", "58", "60"],
        correctIndex: 1
      },
      {
        question: "9 × 6 = ?",
        answers: ["52", "54", "56", "58"],
        correctIndex: 1
      },
      {
        question: "8 × 7 = ?",
        answers: ["54", "56", "58", "60"],
        correctIndex: 1
      }
    ]
  },
  {
    id: "division-basics",
    title: "Division Intro",
    type: "division",
    difficulty: 6,
    description: "Learn to divide numbers evenly!",
    emoji: "➗",
    sunBitzReward: 30,
    isPremium: true,
    questions: [
      {
        question: "12 ÷ 3 = ?",
        answers: ["3", "4", "5", "6"],
        correctIndex: 1,
        hint: "How many groups of 3 are in 12?"
      },
      {
        question: "20 ÷ 4 = ?",
        answers: ["4", "5", "6", "7"],
        correctIndex: 1
      },
      {
        question: "18 ÷ 6 = ?",
        answers: ["2", "3", "4", "5"],
        correctIndex: 1
      },
      {
        question: "24 ÷ 8 = ?",
        answers: ["2", "3", "4", "5"],
        correctIndex: 1
      },
      {
        question: "35 ÷ 7 = ?",
        answers: ["4", "5", "6", "7"],
        correctIndex: 1
      }
    ]
  },

  // Difficulty 7-8: Ages 10-11 (G5/6)
  {
    id: "fractions-intro",
    title: "Understanding Fractions",
    type: "fractions",
    difficulty: 7,
    description: "Learn about parts of a whole!",
    emoji: "🍕",
    sunBitzReward: 35,
    isPremium: true,
    questions: [
      {
        question: "What is 1/2 + 1/2?",
        answers: ["1/4", "1/2", "1", "2"],
        correctIndex: 2,
        hint: "Two halves make a whole!"
      },
      {
        question: "What is 1/4 of 8?",
        answers: ["1", "2", "3", "4"],
        correctIndex: 1
      },
      {
        question: "Which is larger: 1/2 or 1/4?",
        answers: ["1/4", "1/2", "They're equal", "Can't tell"],
        correctIndex: 1
      },
      {
        question: "3/4 + 1/4 = ?",
        answers: ["3/8", "1/2", "4/8", "1"],
        correctIndex: 3
      },
      {
        question: "What is 1/3 of 12?",
        answers: ["3", "4", "5", "6"],
        correctIndex: 1
      }
    ]
  },
  {
    id: "decimals-basics",
    title: "Decimal Numbers",
    type: "decimals",
    difficulty: 8,
    description: "Work with decimal points!",
    emoji: "🔢",
    sunBitzReward: 40,
    isPremium: true,
    questions: [
      {
        question: "0.5 + 0.3 = ?",
        answers: ["0.7", "0.8", "0.9", "1.0"],
        correctIndex: 1
      },
      {
        question: "1.2 - 0.7 = ?",
        answers: ["0.4", "0.5", "0.6", "0.7"],
        correctIndex: 1
      },
      {
        question: "Which is larger: 0.6 or 0.59?",
        answers: ["0.59", "0.6", "They're equal", "Can't tell"],
        correctIndex: 1
      },
      {
        question: "0.25 × 4 = ?",
        answers: ["0.5", "0.75", "1.0", "1.25"],
        correctIndex: 2
      },
      {
        question: "2.5 + 1.75 = ?",
        answers: ["4.0", "4.15", "4.25", "4.5"],
        correctIndex: 2
      }
    ]
  },

  // Difficulty 9-10: Ages 12-13 (G7/8)
  {
    id: "geometry-angles",
    title: "Angles and Shapes",
    type: "geometry",
    difficulty: 9,
    description: "Explore angles and geometric shapes!",
    emoji: "📐",
    sunBitzReward: 45,
    isPremium: true,
    questions: [
      {
        question: "How many degrees in a right angle?",
        answers: ["45°", "60°", "90°", "180°"],
        correctIndex: 2
      },
      {
        question: "How many sides does a hexagon have?",
        answers: ["5", "6", "7", "8"],
        correctIndex: 1
      },
      {
        question: "What is the sum of angles in a triangle?",
        answers: ["90°", "180°", "270°", "360°"],
        correctIndex: 1
      },
      {
        question: "A triangle with all equal sides is called?",
        answers: ["Scalene", "Isosceles", "Equilateral", "Right"],
        correctIndex: 2
      },
      {
        question: "How many degrees in a full circle?",
        answers: ["180°", "270°", "360°", "450°"],
        correctIndex: 2
      }
    ]
  },
  {
    id: "advanced-word-problems",
    title: "Math Word Problems",
    type: "patterns",
    difficulty: 10,
    description: "Solve real-world math challenges!",
    emoji: "🧩",
    sunBitzReward: 50,
    isPremium: true,
    questions: [
      {
        question: "If 5 apples cost $2.50, how much does 1 apple cost?",
        answers: ["$0.25", "$0.50", "$0.75", "$1.00"],
        correctIndex: 1,
        hint: "Divide the total cost by the number of apples"
      },
      {
        question: "A train travels 60 miles in 1 hour. How far in 3 hours?",
        answers: ["120 miles", "150 miles", "180 miles", "200 miles"],
        correctIndex: 2
      },
      {
        question: "What comes next: 2, 4, 8, 16, __?",
        answers: ["24", "28", "32", "36"],
        correctIndex: 2,
        hint: "Each number is doubled!"
      },
      {
        question: "If you save $5 per week, how much after 8 weeks?",
        answers: ["$30", "$35", "$40", "$45"],
        correctIndex: 2
      },
      {
        question: "A rectangle is 6 cm wide and 10 cm long. What's the area?",
        answers: ["16 cm²", "32 cm²", "60 cm²", "100 cm²"],
        correctIndex: 2,
        hint: "Area = length × width"
      }
    ]
  }
];

export function getMathLessonsByDifficulty(minDiff: number, maxDiff: number): MathLesson[] {
  return MATH_LESSONS.filter(
    lesson => lesson.difficulty >= minDiff && lesson.difficulty <= maxDiff
  );
}

export function getMathLessonById(id: string): MathLesson | undefined {
  return MATH_LESSONS.find(lesson => lesson.id === id);
}
