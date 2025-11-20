import { supabase } from "@/lib/supabaseClient";

export async function recordTransaction(
  userId: string,
  childId: string,
  itemId: string,
  delta: number,
  balanceAfter: number
) {
  const { error } = await supabase.from("sunbit_ledger").insert({
    user_id: userId,
    child_id: childId,
    item_id: itemId,
    delta,
    balance_after: balanceAfter,
  });
  if (error) throw error;
}
