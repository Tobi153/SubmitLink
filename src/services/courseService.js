import { supabase } from "../lib/supabase";

// Supabase aggregate syntax: assignments(count) returns [{count: N}]
// We normalise it to a plain number in every query.

export async function getCourses() {
  const { data, error } = await supabase
    .from("courses")
    .select(
      `
        id,
        created_at,
        title:course_title,
        code:course_code,
        units:course_units,
        lecturer_id,
        assignments(count)
      `,
    )
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return (data ?? []).map((course) => ({
    ...course,
    assignmentCount: course.assignments?.[0]?.count ?? 0,
  }));
}

export async function getCourse(courseId) {
  const { data, error } = await supabase
    .from("courses")
    .select(
      `
  id,
  created_at,
  title:course_title,
  code:course_code,
  units:course_units,
  lecturer_id
`,
    )
    .eq("id", courseId)
    .single();

  if (error) throw error;
  return data;
}

export async function createCourse({ title, code, units, lecturerId }) {
  const { data, error } = await supabase
    .from("courses")
    .insert({
      course_title: title,
      course_code: code,
      course_units: units || null,
      lecturer_id: lecturerId,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateCourse(courseId, updates) {
  const { data, error } = await supabase
    .from("courses")
    .update(updates)
    .eq("id", courseId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteCourse(courseId) {
  const { error } = await supabase.from("courses").delete().eq("id", courseId);

  if (error) throw error;
}
