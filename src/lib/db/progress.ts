import { supabase } from "@/lib/supabaseClient";
import type { LessonResult, SubjectSlug } from "@/types/game";

type LessonProgressRow = {
  id: string;
  user_id: string;
  child_id: string;
  subject: SubjectSlug;
  difficulty_level: number;
  score_percentage: number;
  sun_bitz_earned: number;
  created_at: string;
};

export async function saveLessonProgress(
  userId: string,
  childId: string,
  payload: Omit<LessonResult, "subject"> & { subject: SubjectSlug; sunBitzEarned: number }
) {
  const { error } = await supabase.from("lesson_progress").insert({
    user_id: userId,
    child_id: childId,
    subject: payload.subject,
    difficulty_level: payload.difficultyLevel,
    score_percentage: payload.scorePercentage,
    sun_bitz_earned: payload.sunBitzEarned,
  });

  if (error) throw error;
}

export async function fetchRecentProgress(
  userId: string,
  childId: string,
  subject: SubjectSlug
): Promise<LessonProgressRow[]> {
  const { data, error } = await supabase
    .from("lesson_progress")
    .select("*", { count: "exact" })
    .eq("user_id", userId)
    .eq("child_id", childId)
    .eq("subject", subject)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) throw error;
  return (data ?? []) as LessonProgressRow[];
}

export async function fetchLatestProgress(
  userId: string,
  childId: string
): Promise<LessonProgressRow | null> {
  const { data, error } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("child_id", childId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return (data as LessonProgressRow) ?? null;
}
