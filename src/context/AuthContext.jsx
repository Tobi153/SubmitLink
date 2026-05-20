import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

// ─── Fetch or auto-create lecturer profile ───────────────────────────────────
async function fetchOrCreateLecturer(user) {
  const { data, error } = await supabase
    .from("lecturers")
    .select("*")
    .eq("id", user.id)
    .single();

  // PGRST116 = no rows — profile wasn't created during signUp (RLS timing issue)
  if (error && error.code === "PGRST116") {
    const meta = user.user_metadata ?? {};
    const { data: created, error: createError } = await supabase
      .from("lecturers")
      .upsert({
        id: user.id,
        email: user.email ?? "",
        full_name: meta.full_name ?? "Lecturer",
        institution: meta.institution ?? null,
        department: meta.department ?? null,
      })
      .select()
      .single();

    if (createError) {
      console.warn("Could not auto-create lecturer profile:", createError.message);
      return null;
    }
    return created;
  }

  if (error) {
    console.warn("fetchLecturer error:", error.message);
    return null;
  }

  return data;
}

export function AuthProvider({ children }) {
  const [session, setSession]   = useState(undefined); // undefined = initialising
  const [lecturer, setLecturer] = useState(null);
  const [loading, setLoading]   = useState(true);

  const handleSession = useCallback(async (s) => {
    setSession(s);
    if (s?.user) {
      const profile = await fetchOrCreateLecturer(s.user);
      setLecturer(profile);
    } else {
      setLecturer(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // ── Single source of truth: onAuthStateChange fires immediately on mount
    // with the persisted session (INITIAL_SESSION event), so we don't need a
    // separate getSession() call — that's what causes the lock race condition.
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, s) => { handleSession(s); }
    );

    return () => subscription.unsubscribe();
  }, [handleSession]);

  const value = {
    session,
    user: session?.user ?? null,
    lecturer,
    loading,                         // true while session is resolving
    isAuthenticated: !!session,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
