import { supabase } from "@/lib/supabaseClient";
import type { SubjectSlug } from "@/types/game";

type StreakRow = {
  id: string;
  user_id: string;
  child_id: string;
  subject: SubjectSlug;
  count: number;
  last_completed_at: string | null;
};

export async function fetchStreak(
  userId: string,
  childId: string,
  subject: SubjectSlug
): Promise<StreakRow | null> {
  const { data, error } = await supabase
    .from("streaks")
    .select("*")
    .eq("user_id", userId)
    .eq("child_id", childId)
    .eq("subject", subject)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }

  return data as StreakRow;
}

export async function updateStreak(
  userId: string,
  childId: string,
  subject: SubjectSlug
): Promise<number> {
  const existing = await fetchStreak(userId, childId, subject);
  const today = new Date().toDateString();

  let nextCount = 1;
  if (existing?.last_completed_at) {
    const last = new Date(existing.last_completed_at).toDateString();
    if (last === today) {
      nextCount = existing.count; // same day, keep
    } else {
      nextCount = existing.count + 1;
    }
  }

  const payload = {
    user_id: userId,
    child_id: childId,
    subject,
    count: nextCount,
    last_completed_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("streaks")
    .upsert(payload, { onConflict: "user_id,child_id,subject" })
    .select("count")
    .single();

  if (error) throw error;
  return (data as { count: number }).count ?? nextCount;
}
