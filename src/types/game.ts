export type SubjectSlug =
  | "math"
  | "reading"
  | "science"
  | "art"
  | "pe"
  | "music"
  | "history";

export interface SubjectConfig {
  slug: SubjectSlug;
  displayName: string;
  description: string;
  icon: string;
  color: string;
}

export interface RewardConfig {
  baseReward: number;
  streakBonusMultiplier: number;
  premiumMultiplier: number;
  passThreshold: number;
}

export interface LessonResult {
  subject: SubjectSlug;
  difficultyLevel: number;
  scorePercentage: number; // 0–1
  streakCount: number;
  isPremiumUser: boolean;
}
