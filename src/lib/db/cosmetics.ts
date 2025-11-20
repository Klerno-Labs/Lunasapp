import { supabase } from "@/lib/supabaseClient";
import { fetchSunBitz, subtractSunBitzRemote } from "./sunBitz";
import { recordTransaction } from "./ledger";

export async function fetchOwnedItems(userId: string, childId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from("owned_cosmetics")
    .select("item_id")
    .eq("user_id", userId)
    .eq("child_id", childId);

  if (error) throw error;
  return (data ?? []).map((row: any) => row.item_id);
}

export async function purchaseItem(
  userId: string,
  childId: string,
  itemId: string,
  price: number
): Promise<{ balance: number }> {
  const nextBalance = await subtractSunBitzRemote(userId, childId, price);

  const { error } = await supabase.from("owned_cosmetics").insert({
    user_id: userId,
    child_id: childId,
    item_id: itemId,
  });

  if (error) {
    throw error;
  }

  await recordTransaction(userId, childId, itemId, -price, nextBalance);

  return { balance: nextBalance };
}
