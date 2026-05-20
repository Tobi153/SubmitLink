import { supabase } from "../lib/supabase";

function generateToken(length = 12) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (b) => chars[b % chars.length]).join("");
}

// ─── Shared select string ────────────────────────────────────────────────────
const ASSIGNMENT_SELECT = `
  id,
  created_at,
  title,
  description,
  due_date,
  is_published,
  max_score,
  submission_token,
  course_id,
  lecturer_id,
  courses (
    id,
    title:course_title,
    code:course_code
  ),
  submissions(count)
`;

function normalise(a) {
  return {
    ...a,
    submissionCount: a.submissions?.[0]?.count ?? 0,
  };
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export async function getAssignmentsByCourse(courseId) {
  const { data, error } = await supabase
    .from("assignments")
    .select(ASSIGNMENT_SELECT)
    .eq("course_id", courseId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map(normalise);
}

export async function getAllAssignments(lecturerId) {
  let query = supabase
    .from("assignments")
    .select(ASSIGNMENT_SELECT)
    .order("created_at", { ascending: false });

  // Explicit lecturer filter as belt-and-braces on top of RLS
  if (lecturerId) query = query.eq("lecturer_id", lecturerId);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(normalise);
}

export async function getAssignment(assignmentId) {
  const { data, error } = await supabase
    .from("assignments")
    .select(ASSIGNMENT_SELECT)
    .eq("id", assignmentId)
    .single();

  if (error) throw error;
  return normalise(data);
}

// Public — no auth, used on student page
export async function getAssignmentByToken(token) {
  const { data, error } = await supabase
    .from("assignments")
    .select(
      `
      id,
      title,
      description,
      due_date,
      is_published,
      max_score,
      submission_token,
      courses (
        id,
        title:course_title,
        code:course_code
      )
    `,
    )
    .eq("submission_token", token)
    .single();

  if (error) throw error;
  return data;
}

export async function createAssignment({
  title,
  description,
  courseId,
  lecturerId,
  dueDate,
  maxScore = 100,
  isPublished = true,
}) {
  const { data, error } = await supabase
    .from("assignments")
    .insert({
      title,
      description: description || null,
      course_id: courseId,
      lecturer_id: lecturerId,
      due_date: dueDate || null,
      max_score: maxScore,
      is_published: isPublished,
      submission_token: generateToken(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function toggleAssignmentPublished(assignmentId, currentStatus) {
  const { data, error } = await supabase
    .from("assignments")
    .update({ is_published: !currentStatus })
    .eq("id", assignmentId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateAssignment(assignmentId, updates) {
  const { data, error } = await supabase
    .from("assignments")
    .update(updates)
    .eq("id", assignmentId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteAssignment(assignmentId) {
  const { error } = await supabase
    .from("assignments")
    .delete()
    .eq("id", assignmentId);

  if (error) throw error;
}

export function buildSubmissionUrl(token) {
  return `${window.location.origin}/submit/${token}`;
}
