import { Link2, Trash2, Eye, ToggleLeft, ToggleRight } from "lucide-react";
import { buildSubmissionUrl } from "../services/assignmentService";

export default function AssignmentManagerCard({ assignment, onToggleStatus, onDelete, onViewSubmissions }) {
  const isPublished = assignment.is_published ?? false;
  const dueDate = assignment.due_date ?? assignment.dueDate;
  const token = assignment.submission_token;
  const submissionCount = assignment.submissions?.[0]?.count ?? assignment.submissionCount ?? 0;

  const due = dueDate ? new Date(dueDate) : null;
  const copyLink = () => {
    if (token) navigator.clipboard.writeText(buildSubmissionUrl(token));
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm p-5">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-text-primary text-sm flex-1 leading-snug">{assignment.title}</h3>
        <span className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full
          ${isPublished ? "bg-success-light text-success" : "bg-light-gray text-text-muted"}`}>
          {isPublished ? "Active" : "Closed"}
        </span>
      </div>

      <p className="text-xs text-text-muted mb-3">
        {due
          ? `Due ${due.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`
          : "No due date"}
        {" · "}
        {submissionCount} submission{submissionCount !== 1 ? "s" : ""}
      </p>

      {/* Thin progress bar (submission count only — no total in Supabase shape) */}
      <div className="h-1.5 bg-light-gray rounded-full overflow-hidden mb-5">
        <div
          className="h-full rounded-full bg-sapphire"
          style={{ width: submissionCount > 0 ? "100%" : "0%" }}
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {token && (
          <button onClick={copyLink}
            className="flex items-center gap-1.5 text-xs font-semibold text-sapphire
              bg-sapphire-light hover:bg-ghost-white px-3 py-2 rounded-lg transition-colors">
            <Link2 size={12} /> Copy Link
          </button>
        )}

        <button onClick={onToggleStatus}
          className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary
            bg-surface hover:bg-light-gray px-3 py-2 rounded-lg transition-colors border border-border">
          {isPublished ? <ToggleRight size={13} className="text-success" /> : <ToggleLeft size={13} />}
          {isPublished ? "Close" : "Reopen"}
        </button>

        <button onClick={() => onViewSubmissions?.(assignment.id)}
          className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary
            bg-surface hover:bg-light-gray px-3 py-2 rounded-lg transition-colors border border-border">
          <Eye size={12} /> Submissions
        </button>

        <button onClick={onDelete}
          className="flex items-center gap-1.5 text-xs font-semibold text-danger
            bg-danger-light hover:bg-soft-blush px-3 py-2 rounded-lg transition-colors ml-auto">
          <Trash2 size={12} /> Delete
        </button>
      </div>
    </div>
  );
}
