import { createClient } from "@/src/lib/supabase/client";

const supabase = createClient();

export const getExpenseById = async (id: number) => {
  return await supabase.from("expenses").select("*").eq("id", id).single();
};

export const deleteExpense = async (id: number) => {
  return await supabase.from("expenses").delete().eq("id", id);
};

export const updateExpense = async (id: number, payload: any) => {
  return await supabase
    .from("expenses")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
};
