import { supabase } from "../lib/supabase";

// ─── Get lecturer profile ───────────────────────────────────────────────────
export async function getLecturer(userId) {
  const { data, error } = await supabase
    .from("lecturers")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw error;
  return data;
}

// ─── Update lecturer profile ────────────────────────────────────────────────
export async function updateLecturer(userId, updates) {
  const { data, error } = await supabase
    .from("lecturers")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}
