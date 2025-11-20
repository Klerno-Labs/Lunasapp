import type { LessonResult } from "@/types/game";

export const REWARD_CONFIG = {
  baseReward: 10,
  streakBonusMultiplier: 0.3,
  premiumMultiplier: 0.5,
  passThreshold: 0.8,
  smallRewardThreshold: 0.6,
};

export function calculateSunBitz(result: LessonResult): number {
  const { baseReward, streakBonusMultiplier, premiumMultiplier, passThreshold, smallRewardThreshold } =
    REWARD_CONFIG;

  const score = result.scorePercentage;
  if (score < smallRewardThreshold) {
    return 1; // tiny reward for effort
  }

  let reward =
    score >= passThreshold ? baseReward : Math.round(baseReward * 0.5);

  if (result.streakCount > 1) {
    reward += Math.round(reward * streakBonusMultiplier);
  }

  if (result.isPremiumUser) {
    reward += Math.round(reward * premiumMultiplier);
  }

  return reward;
}
