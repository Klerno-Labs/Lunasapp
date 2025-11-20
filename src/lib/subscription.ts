import type { SubscriptionType } from "@/types/user";
import { isAdminEmail } from "./admin";

/**
 * Check if a user can access premium content
 * Admins always have access
 */
export function canAccessPremiumContent(
  subscriptionType: SubscriptionType,
  userEmail?: string | null
): boolean {
  if (isAdminEmail(userEmail)) {
    return true;
  }
  return (
    subscriptionType === "SUN_PASS_SINGLE" ||
    subscriptionType === "SUN_PASS_FAMILY"
  );
}

/**
 * Check if a user can access a specific difficulty level
 */
export function canAccessDifficulty(
  difficultyLevel: number,
  subscriptionType: SubscriptionType,
  userEmail?: string | null
): boolean {
  if (isAdminEmail(userEmail)) {
    return true;
  }
  if (subscriptionType === "FREE") {
    return difficultyLevel <= 5;
  }
  return true;
}

/**
 * Get max number of children allowed
 */
export function getMaxChildren(
  subscriptionType: SubscriptionType,
  userEmail?: string | null
): number {
  if (isAdminEmail(userEmail)) {
    return 5;
  }
  if (subscriptionType === "SUN_PASS_FAMILY") {
    return 3;
  }
  return 1;
}

/**
 * Get Sun Bitz multiplier
 */
export function getSunBitzMultiplier(
  subscriptionType: SubscriptionType,
  userEmail?: string | null
): number {
  if (isAdminEmail(userEmail)) {
    return 2;
  }
  if (
    subscriptionType === "SUN_PASS_SINGLE" ||
    subscriptionType === "SUN_PASS_FAMILY"
  ) {
    return 1.5;
  }
  return 1;
}

/**
 * Get subscription perks list
 */
export function getSubscriptionPerks(
  subscriptionType: SubscriptionType,
  userEmail?: string | null
): string[] {
  if (isAdminEmail(userEmail)) {
    return [
      "🌟 Admin access - all features unlocked",
      "⚡ 2x Sun Bitz multiplier",
      "🎓 Access to all difficulty levels (1-10)",
      "👨‍👩‍👧‍👦 Up to 5 child profiles",
      "🎨 All premium cosmetics unlocked",
      "✨ Early access to new features",
    ];
  }

  if (subscriptionType === "SUN_PASS_FAMILY") {
    return [
      "⚡ 1.5x Sun Bitz multiplier",
      "🎓 Access to all difficulty levels (1-10)",
      "👨‍👩‍👧‍👦 Up to 3 child profiles",
      "🎨 Premium cosmetics available in shop",
      "📊 Detailed progress reports",
    ];
  }

  if (subscriptionType === "SUN_PASS_SINGLE") {
    return [
      "⚡ 1.5x Sun Bitz multiplier",
      "🎓 Access to all difficulty levels (1-10)",
      "👤 1 child profile",
      "🎨 Premium cosmetics available in shop",
      "📊 Detailed progress reports",
    ];
  }

  return [
    "🎓 Access to difficulty levels 1-5",
    "👤 1 child profile",
    "🎨 Basic cosmetics",
    "📚 All 7 core subjects",
  ];
}

export function canAccessContent(
  subscription: SubscriptionType,
  content: "difficulty" | "cosmetic" | "childProfile",
  value?: number
): boolean {
  if (content === "childProfile") {
    return subscription === "SUN_PASS_FAMILY" ? true : (value ?? 1) <= 1;
  }
  if (content === "difficulty") {
    return subscription === "FREE" ? (value ?? 1) <= 5 : true;
  }
  if (content === "cosmetic") {
    return subscription === "FREE" ? (value ?? 0) === 0 : true;
  }
  return false;
}
