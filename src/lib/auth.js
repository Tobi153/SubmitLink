import { supabase } from "./supabase";

// ─── Sign Up ────────────────────────────────────────────────────────────────
// Creates a Supabase Auth user AND inserts a row in public.lecturers.
export async function signUp({ email, password, fullName, institution = null, department = null }) {
  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, institution }, // stored in auth.users.raw_user_meta_data
    },
  });

  if (authError) throw authError;

  const user = authData.user;
  if (!user) throw new Error("Sign up succeeded but no user returned.");

  // 2. Upsert lecturer profile row (upsert avoids duplicate errors on retry)
  const { error: profileError } = await supabase
    .from("lecturers")
    .upsert({
      id: user.id,           // matches auth.uid()
      email,
      full_name: fullName,
      institution,           // university/school name
      department,            // academic department (optional, set later)
    });

  if (profileError) {
    console.warn("Profile insert failed:", profileError.message);
    // Don't block navigation — fallback in AuthContext will retry on load
  }

  return user;
}

// ─── Sign In ────────────────────────────────────────────────────────────────
export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.session;
}

// ─── Sign Out ───────────────────────────────────────────────────────────────
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// ─── Get current session ────────────────────────────────────────────────────
export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

// ─── Get current user ───────────────────────────────────────────────────────
export async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user;
}
