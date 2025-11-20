// Admin user configuration
const ADMIN_EMAILS = [
  "c.hatfield309@gmail.com",
];

/**
 * Check if the given email belongs to an admin user
 */
export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}

/**
 * Check if the current user is an admin
 * Returns true if admin, false otherwise
 */
export async function isCurrentUserAdmin(): Promise<boolean> {
  try {
    const { getCurrentUser } = await import("./auth");
    const user = await getCurrentUser();
    return isAdminEmail(user?.email);
  } catch {
    return false;
  }
}

/**
 * Get effective subscription type for a user
 * Admins always get FAMILY tier
 */
export function getEffectiveSubscriptionType(
  actualSubscription: string,
  userEmail: string | undefined | null
): "FREE" | "SUN_PASS_SINGLE" | "SUN_PASS_FAMILY" {
  if (isAdminEmail(userEmail)) {
    return "SUN_PASS_FAMILY";
  }
  return actualSubscription as "FREE" | "SUN_PASS_SINGLE" | "SUN_PASS_FAMILY";
}
