import { supabase } from "@/lib/supabaseClient";

export async function fetchSunBitz(userId: string, childId: string): Promise<number> {
  const { data, error } = await supabase
    .from("children")
    .select("sun_bitz")
    .eq("user_id", userId)
    .eq("id", childId)
    .single();

  if (error) throw error;
  return (data as { sun_bitz: number }).sun_bitz ?? 0;
}

export async function addSunBitzRemote(
  userId: string,
  childId: string,
  amount: number
): Promise<number> {
  try {
    const { data, error } = await supabase.rpc("increment_sun_bitz", {
      p_user_id: userId,
      p_child_id: childId,
      p_amount: amount,
    });
    if (error) throw error;
    if (typeof data === "number") return data;
    throw new Error("RPC increment_sun_bitz returned no value");
  } catch (err) {
    throw err;
  }

  // Should never reach here if RPC is present
  throw new Error("increment_sun_bitz RPC not available");
}

export async function subtractSunBitzRemote(
  userId: string,
  childId: string,
  amount: number
): Promise<number> {
  try {
    const { data, error } = await supabase.rpc("decrement_sun_bitz", {
      p_user_id: userId,
      p_child_id: childId,
      p_amount: amount,
    });
    if (error) throw error;
    if (typeof data === "number") return data;
    throw new Error("RPC decrement_sun_bitz returned no value");
  } catch (err) {
    throw err;
  }

  throw new Error("decrement_sun_bitz RPC not available");
}
