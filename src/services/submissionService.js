import { supabase } from "../lib/supabase";

const BUCKET = "assignment-files";

// ─── Upload file to Supabase Storage ─────────────────────────────────────────
// Returns the public URL of the uploaded file.
async function uploadFile(file, assignmentId, matricNumber) {
  // Sanitise the filename so storage path is predictable and safe
  const ext = file.name.split(".").pop().toLowerCase();
  const safeName = matricNumber.replace(/[^a-zA-Z0-9]/g, "_").toLowerCase();
  const timestamp = Date.now();
  const filePath = `${assignmentId}/${safeName}_${timestamp}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) throw uploadError;

  // Get public URL
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

// ─── Submit assignment (public — no auth required) ────────────────────────────
// Uploads the file first, then inserts a row in public.submissions.
export async function submitAssignment({
  assignmentId,
  studentName,
  studentEmail,
  matricNumber,
  file,
}) {
  // 1. Upload file and get its URL
  const fileUrl = await uploadFile(file, assignmentId, matricNumber);

  // 2. Insert submission record
  const { data, error } = await supabase
    .from("submissions")
    .insert({
      assignment_id: assignmentId,
      student_name: studentName,
      student_email: studentEmail,
      matric_number: matricNumber,
      file_url: fileUrl,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ─── Get submissions for an assignment (lecturer only) ─────────────────────────
export async function getSubmissions(assignmentId) {
  const { data, error } = await supabase
    .from("submissions")
    .select("*")
    .eq("assignment_id", assignmentId)
    .order("submitted_at", { ascending: false });

  if (error) throw error;
  return data;
}

// ─── Update score (lecturer grades a submission) ───────────────────────────────
export async function gradeSubmission(submissionId, score) {
  const { data, error } = await supabase
    .from("submissions")
    .update({ score })
    .eq("id", submissionId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ─── Delete submission ─────────────────────────────────────────────────────────
export async function deleteSubmission(submissionId) {
  const { error } = await supabase
    .from("submissions")
    .delete()
    .eq("id", submissionId);

  if (error) throw error;
}
