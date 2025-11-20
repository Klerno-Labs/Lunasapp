import { supabase } from "@/lib/supabaseClient";
import type { ChildProfile } from "@/types/user";

type DbChildRow = {
  id: string;
  parent_id: string;
  name: string;
  age: number;
  age_band: ChildProfile["ageBand"];
  difficulty_level: number;
  avatar_config_id?: string | null;
};

function mapRowToChildProfile(row: DbChildRow): ChildProfile {
  return {
    id: row.id,
    name: row.name,
    age: row.age,
    ageBand: row.age_band,
    difficultyLevel: row.difficulty_level,
    avatarConfigId: row.avatar_config_id ?? undefined,
  };
}

export async function upsertChildProfileForUser(
  userId: string,
  profile: Omit<ChildProfile, "id">
): Promise<ChildProfile> {
  const { data, error } = await supabase
    .from("children")
    .insert({
      parent_id: userId,
      name: profile.name,
      age: profile.age,
      age_band: profile.ageBand,
      difficulty_level: profile.difficultyLevel,
      avatar_config_id: profile.avatarConfigId ?? null,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapRowToChildProfile(data as DbChildRow);
}

export async function listChildProfiles(userId: string): Promise<ChildProfile[]> {
  const { data, error } = await supabase
    .from("children")
    .select("*")
    .eq("parent_id", userId)
    .order("name", { ascending: true });

  if (error) {
    throw error;
  }

  return (data as DbChildRow[]).map(mapRowToChildProfile);
}
