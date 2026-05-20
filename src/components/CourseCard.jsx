import { useNavigate } from "react-router-dom";
import { ClipboardList, ChevronRight } from "lucide-react";

const PALETTE = ["#4059aa", "#7c3aed", "#0891b2", "#059669", "#d97706", "#dc2626", "#0f172a"];

// Derive a consistent colour from the course code string
function derivedColor(code = "") {
  const sum = [...code].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const color = course.color ?? derivedColor(course.code);
  const assignmentCount = course.assignments?.[0]?.count ?? 0;

  return (
    <div
      onClick={() => navigate(`/courses/${course.id}/assignments`)}
      className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden cursor-pointer
        hover:shadow-md hover:border-light-gray transition-all duration-200 active:scale-[0.99]"
    >
      <div className="h-1.5 w-full" style={{ backgroundColor: color }} />

      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-[11px] font-bold tracking-wide"
            style={{ backgroundColor: color }}
          >
            {course.code?.split(" ")[0].slice(0, 3) ?? "???"}
          </div>
          <ChevronRight size={17} className="text-text-muted mt-1 shrink-0" />
        </div>

        <p className="text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1">{course.code}</p>
        <h3 className="font-semibold text-text-primary text-sm leading-snug mb-1">{course.title}</h3>
        {course.units && (
          <p className="text-xs text-text-muted mb-4">{course.units} credit unit{course.units !== 1 ? "s" : ""}</p>
        )}

        <div className="flex items-center gap-4 pt-3 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <ClipboardList size={12} className="text-text-muted" />
            <span>{assignmentCount} assignment{assignmentCount !== 1 ? "s" : ""}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
