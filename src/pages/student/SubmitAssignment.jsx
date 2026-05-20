import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Upload, FileText, X, Check, AlertCircle, Loader2 } from "lucide-react";
import { getAssignmentByToken } from "../../services/assignmentService";
import { submitAssignment } from "../../services/submissionService";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/zip",
  "text/plain",
];
const ALLOWED_EXT_LABEL = "PDF, DOC, DOCX, ZIP, TXT · Max 20 MB";
const MAX_SIZE = 20 * 1024 * 1024;

// ── Screens ──────────────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <Loader2 size={32} className="text-sapphire animate-spin" />
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-5">
      <div className="text-center">
        <div className="w-14 h-14 bg-danger-light rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={26} className="text-danger" />
        </div>
        <h2 className="text-lg font-bold text-text-primary mb-1">Unavailable</h2>
        <p className="text-sm text-text-muted max-w-xs">{message}</p>
      </div>
    </div>
  );
}

function SuccessScreen({ name, matric, fileName, assignment }) {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-5">
      <div className="bg-card border border-border rounded-3xl p-8 w-full max-w-sm text-center shadow-sm">
        <div className="w-16 h-16 bg-success-light rounded-full flex items-center justify-center mx-auto mb-5">
          <Check size={30} className="text-success" />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Submitted!</h2>
        <p className="text-sm text-text-muted mb-5 leading-relaxed">
          Your assignment has been received. Screenshot this page for your records.
        </p>
        <div className="bg-surface rounded-xl p-4 text-left space-y-2.5 border border-border">
          <Row label="Name" value={name} />
          <Row label="Matric No." value={matric} />
          <Row label="File" value={fileName} />
          <Row label="Assignment" value={assignment.title} />
          <Row label="Course" value={assignment.courses?.code} />
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex gap-2">
      <span className="text-xs font-bold text-text-primary w-24 shrink-0">{label}:</span>
      <span className="text-xs text-text-muted flex-1 break-all">{value ?? "—"}</span>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function SubmitAssignment() {
  const { token } = useParams();

  const [assignment, setAssignment] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [form, setForm] = useState({ name: "", email: "", matric: "" });
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const inputRef = useRef(null);

  // ── Load assignment by token ──────────────────────────────────────────────
  useEffect(() => {
    async function load() {
      try {
        const data = await getAssignmentByToken(token);
        setAssignment(data);
      } catch {
        setPageError("This submission link is invalid or has expired.");
      } finally {
        setPageLoading(false);
      }
    }
    load();
  }, [token]);

  // ── File validation ───────────────────────────────────────────────────────
  const selectFile = (f) => {
    if (!ALLOWED_TYPES.includes(f.type)) {
      setFileError("File type not supported. Please upload a PDF, DOC, DOCX, ZIP, or TXT file.");
      return;
    }
    if (f.size > MAX_SIZE) {
      setFileError("File exceeds the 20 MB limit.");
      return;
    }
    setFileError("");
    setFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files[0]) selectFile(e.dataTransfer.files[0]);
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setSubmitError("");
    setSubmitting(true);
    try {
      await submitAssignment({
        assignmentId: assignment.id,
        studentName: form.name,
        studentEmail: form.email,
        matricNumber: form.matric,
        file,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Render guards ─────────────────────────────────────────────────────────
  if (pageLoading) return <LoadingScreen />;
  if (pageError)   return <ErrorScreen message={pageError} />;
  if (!assignment.is_published)
    return <ErrorScreen message="This assignment is no longer accepting submissions." />;
  if (submitted)
    return (
      <SuccessScreen
        name={form.name}
        matric={form.matric}
        fileName={file?.name}
        assignment={assignment}
      />
    );

  const due = assignment.due_date ? new Date(assignment.due_date) : null;

  return (
    <div className="min-h-screen bg-surface px-5 py-8 flex flex-col max-w-sm mx-auto">
      {/* Brand */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-7 h-7 bg-sapphire rounded-lg flex items-center justify-center shrink-0">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M2 13V7.5L8 3l6 4.5V13h-4v-4H6v4H2z" fill="white" />
          </svg>
        </div>
        <span className="font-bold text-text-primary text-base tracking-tight">
          submit<span className="text-sapphire">link</span>
        </span>
      </div>

      {/* Assignment info card */}
      <div className="bg-card border border-border rounded-2xl p-5 mb-6 shadow-sm">
        <p className="text-[11px] font-bold text-sapphire uppercase tracking-widest mb-1">
          {assignment.courses?.code ?? "Assignment"}
        </p>
        <h1 className="font-bold text-text-primary text-lg leading-snug mb-2">
          {assignment.title}
        </h1>
        {assignment.description && (
          <p className="text-xs text-text-muted leading-relaxed mb-3">
            {assignment.description}
          </p>
        )}
        {due && (
          <div className="flex items-center gap-1.5 text-xs text-text-muted pt-3 border-t border-border">
            <span>Due:</span>
            <span className="font-semibold text-text-primary">
              {due.toLocaleDateString("en-GB", {
                weekday: "short", day: "numeric", month: "long", year: "numeric",
              })}
            </span>
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
        {/* Full name */}
        <Field label="Full name" required>
          <input
            type="text" placeholder="Enter your full name"
            value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required className={inputCls}
          />
        </Field>

        {/* Email */}
        <Field label="Email address" required>
          <input
            type="email" placeholder="you@student.edu"
            value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            required className={inputCls}
          />
        </Field>

        {/* Matric number */}
        <Field label="Matric number" required>
          <input
            type="text" placeholder="e.g. 20/0042"
            value={form.matric} onChange={(e) => setForm((f) => ({ ...f, matric: e.target.value }))}
            required className={inputCls}
          />
        </Field>

        {/* File upload */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-text-primary">
            Assignment file <span className="text-danger">*</span>
          </label>

          {file ? (
            <div className="flex items-center gap-3 bg-success-light border border-light-green rounded-xl px-4 py-3.5">
              <FileText size={18} className="text-success shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{file.name}</p>
                <p className="text-xs text-text-muted">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button type="button" onClick={() => setFile(null)}>
                <X size={16} className="text-text-muted hover:text-danger transition-colors" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`border-2 border-dashed rounded-xl px-5 py-8 flex flex-col items-center gap-2
                cursor-pointer transition-all select-none
                ${dragging
                  ? "border-sapphire bg-sapphire-light"
                  : "border-border hover:border-sapphire bg-card"}`}
            >
              <div className="w-10 h-10 bg-sapphire-light rounded-xl flex items-center justify-center">
                <Upload size={18} className="text-sapphire" />
              </div>
              <p className="text-sm font-semibold text-text-primary">Drop file or click to browse</p>
              <p className="text-xs text-text-muted">{ALLOWED_EXT_LABEL}</p>
              <input
                ref={inputRef} type="file" className="hidden"
                accept={ALLOWED_TYPES.join(",")}
                onChange={(e) => e.target.files?.[0] && selectFile(e.target.files[0])}
              />
            </div>
          )}

          {fileError && (
            <p className="text-xs text-danger flex items-center gap-1.5 font-medium">
              <AlertCircle size={12} /> {fileError}
            </p>
          )}
        </div>

        {submitError && (
          <div className="bg-danger-light border border-soft-blush rounded-xl px-4 py-3">
            <p className="text-xs text-danger font-medium">{submitError}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || !file || !form.name || !form.email || !form.matric}
          className="mt-2 w-full py-4 bg-sapphire hover:bg-sapphire-dark text-white font-bold text-sm
            rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]
            flex items-center justify-center gap-2"
        >
          {submitting ? (
            <><Loader2 size={16} className="animate-spin" /> Submitting…</>
          ) : (
            "Submit Assignment"
          )}
        </button>
      </form>

      <p className="text-center text-[11px] text-text-muted mt-6">
        Powered by <span className="font-bold">SubmitLink</span>
      </p>
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const inputCls = `w-full px-4 py-3.5 rounded-xl border border-border bg-card text-text-primary text-sm
  outline-none transition-all focus:border-sapphire focus:ring-3 focus:ring-sapphire-light
  placeholder:text-text-muted`;

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-text-primary">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      {children}
    </div>
  );
}
