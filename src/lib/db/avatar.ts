import { supabase } from "@/lib/supabaseClient";

export interface AvatarConfig {
  bodyId: string;
  hairId: string;
  outfitId: string;
  petId?: string;
}

export async function fetchAvatarConfig(
  userId: string,
  childId: string
): Promise<AvatarConfig | null> {
  const { data, error } = await supabase
    .from("avatar_configs")
    .select("*")
    .eq("user_id", userId)
    .eq("child_id", childId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return {
    bodyId: data.body_id,
    hairId: data.hair_id,
    outfitId: data.outfit_id,
    petId: data.pet_id ?? undefined,
  };
}

export async function saveAvatarConfig(
  userId: string,
  childId: string,
  config: AvatarConfig
): Promise<void> {
  const { error } = await supabase
    .from("avatar_configs")
    .upsert(
      {
        user_id: userId,
        child_id: childId,
        body_id: config.bodyId,
        hair_id: config.hairId,
        outfit_id: config.outfitId,
        pet_id: config.petId ?? null,
      },
      { onConflict: "user_id,child_id" }
    );
  if (error) throw error;

  const { error: childError } = await supabase
    .from("children")
    .update({
      avatar_body_id: config.bodyId,
      avatar_hair_id: config.hairId,
      avatar_outfit_id: config.outfitId,
      avatar_pet_id: config.petId ?? null,
    })
    .eq("user_id", userId)
    .eq("id", childId);

  if (childError) throw childError;
}
