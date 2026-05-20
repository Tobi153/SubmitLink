import { useNavigate } from "react-router-dom";
import { Calendar, Link2, Clock } from "lucide-react";
import { buildSubmissionUrl } from "../services/assignmentService";

function StatusBadge({ isPublished }) {
  return isPublished ? (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-success-light text-success shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-success" /> Active
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-light-gray text-text-muted shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-text-muted" /> Closed
    </span>
  );
}

function ProgressBar({ submitted, total }) {
  const pct = total > 0 ? Math.round((submitted / total) * 100) : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11px] text-text-muted">
        <span>{submitted} submitted</span>
        <span className="font-semibold">{pct}%</span>
      </div>
      <div className="h-1.5 bg-light-gray rounded-full overflow-hidden">
        <div className="h-full rounded-full bg-sapphire transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function AssignmentCard({ assignment, showCourse = false }) {
  const navigate = useNavigate();

  // Support both Supabase shape and legacy mock shape
  const isPublished = assignment.is_published ?? assignment.status === "active";
  const dueDate = assignment.due_date ?? assignment.dueDate;
  const token = assignment.submission_token;
  const courseCode = assignment.courses?.code ?? assignment.courseCode;
  const submissionCount = assignment.submissions?.[0]?.count ?? assignment.submissionCount ?? 0;
  const totalStudents = assignment.totalStudents ?? 0;

  const due = dueDate ? new Date(dueDate) : null;
  const isOverdue = due && due < new Date() && isPublished;

  const copyLink = (e) => {
    e.stopPropagation();
    if (token) navigator.clipboard.writeText(buildSubmissionUrl(token));
  };

  return (
    <div
      onClick={() => navigate(`/assignments/${assignment.id}`)}
      className="bg-card rounded-2xl border border-border shadow-sm p-5 cursor-pointer
        hover:shadow-md hover:border-light-gray transition-all duration-200 active:scale-[0.99]"
    >
      <div className="flex items-start justify-between mb-3 gap-3">
        <div className="flex-1 min-w-0">
          {showCourse && courseCode && (
            <p className="text-[11px] font-bold text-sapphire uppercase tracking-widest mb-1">{courseCode}</p>
          )}
          <h3 className="font-semibold text-text-primary text-sm leading-snug">{assignment.title}</h3>
        </div>
        <StatusBadge isPublished={isPublished} />
      </div>

      {assignment.description && (
        <p className="text-xs text-text-muted line-clamp-2 mb-4 leading-relaxed">{assignment.description}</p>
      )}

      {totalStudents > 0 && (
        <div className="mb-4">
          <ProgressBar submitted={submissionCount} total={totalStudents} />
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className={`flex items-center gap-1.5 text-xs font-medium ${isOverdue ? "text-danger" : "text-text-muted"}`}>
          {isOverdue ? <Clock size={12} /> : <Calendar size={12} />}
          {due ? (
            <span>
              {isOverdue ? "Overdue · " : "Due "}
              {due.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </span>
          ) : (
            <span>No due date</span>
          )}
        </div>

        {token && (
          <button
            onClick={copyLink}
            className="flex items-center gap-1.5 text-xs text-sapphire font-semibold
              hover:text-sapphire-dark transition-colors px-2.5 py-1.5 rounded-lg hover:bg-sapphire-light"
          >
            <Link2 size={12} /> Copy link
          </button>
        )}
      </div>
    </div>
  );
}
