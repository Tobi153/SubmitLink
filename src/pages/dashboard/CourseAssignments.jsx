import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, AlertCircle } from "lucide-react";
import AssignmentManagerCard from "../../components/AssignmentManagerCard";
import { useAssignments } from "../../hooks/useAssignments";
import { useCourses } from "../../hooks/useCourses";

const PALETTE = ["#4059aa","#7c3aed","#0891b2","#059669","#d97706","#dc2626","#0f172a"];
function derivedColor(code = "") {
  const s = [...code].reduce((a, c) => a + c.charCodeAt(0), 0);
  return PALETTE[s % PALETTE.length];
}

function Skeleton() {
  return <div className="animate-pulse bg-light-gray rounded-2xl h-40" />;
}

export default function CourseAssignments() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, loading: cLoading } = useCourses();
  const { assignments, loading: aLoading, error, toggle, remove } = useAssignments(courseId);

  const course  = courses.find((c) => c.id === courseId);
  const loading = cLoading || aLoading;
  const color   = derivedColor(course?.code);

  return (
    <div className="px-5 md:px-8 py-6">
      <button onClick={() => navigate("/courses")}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary mb-5 font-medium">
        <ArrowLeft size={16} /> Courses
      </button>

      {/* Course badge */}
      {course && (
        <div className="flex items-center gap-4 mb-6 bg-card border border-border rounded-2xl p-5">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ backgroundColor: color }}>
            {course.code?.split(" ")[0].slice(0, 3) ?? "???"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest">{course.code}</p>
            <p className="font-bold text-text-primary text-base truncate">{course.title}</p>
            {course.units && (
              <p className="text-xs text-text-muted mt-0.5">{course.units} credit units</p>
            )}
          </div>
          <button
            onClick={() => navigate(`/create-assignment?courseId=${courseId}`)}
            className="flex items-center gap-1.5 text-sm font-bold text-white
              bg-sapphire px-4 py-2.5 rounded-xl hover:bg-sapphire-dark transition-colors shrink-0 shadow-sm"
          >
            <Plus size={15} /> Add Assignment
          </button>
        </div>
      )}

      {!loading && (
        <p className="text-xs font-medium text-text-muted mb-4">
          {assignments.length} assignment{assignments.length !== 1 ? "s" : ""}
          {" · "}
          {assignments.filter((a) => a.is_published).length} active
        </p>
      )}

      {error && (
        <div className="flex items-center gap-2 bg-danger-light border border-soft-blush
          rounded-xl px-4 py-3 mb-4">
          <AlertCircle size={14} className="text-danger shrink-0" />
          <p className="text-xs text-danger font-medium">{error}</p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => <Skeleton key={i} />)}
        </div>
      )}

      {!loading && assignments.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assignments.map((a) => (
            <AssignmentManagerCard key={a.id} assignment={a}
              onToggleStatus={() => toggle(a.id, a.is_published)}
              onDelete={() => remove(a.id)} />
          ))}
        </div>
      )}

      {!loading && assignments.length === 0 && !error && (
        <div className="text-center py-20">
          <p className="font-semibold text-text-primary mb-1">No assignments yet</p>
          <p className="text-sm text-text-muted mb-4">Create the first one for this course</p>
          <button onClick={() => navigate(`/create-assignment?courseId=${courseId}`)}
            className="text-sm font-bold text-sapphire hover:underline">
            Create assignment →
          </button>
        </div>
      )}
    </div>
  );
}
