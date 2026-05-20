import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { faHeading, faAlignLeft, faCalendar } from "@fortawesome/free-solid-svg-icons";
import { ArrowLeft, Check, Copy, Link2 } from "lucide-react";
import InputGroup from "../../components/InputGroup";
import SelectCourseDropdown from "../../components/SelectCourseDropdown";
import Button from "../../components/Button";
import { useCourses } from "../../hooks/useCourses";
import { createAssignment, buildSubmissionUrl } from "../../services/assignmentService";
import { useAuth } from "../../context/AuthContext";

export default function CreateAssignment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { courses, loading: cLoading } = useCourses();

  const [form, setForm] = useState({
    courseId: searchParams.get("courseId") || "",
    title: "", description: "", dueDate: "",
  });
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(null);
  const [copied, setCopied]   = useState(false);
  const [error, setError]     = useState("");

  const handle = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const assignment = await createAssignment({
        title: form.title,
        description: form.description,
        courseId: form.courseId,
        lecturerId: user.id,
        dueDate: form.dueDate || null,
        isPublished: true,
      });
      setCreated(assignment);
    } catch (err) {
      setError(err.message || "Failed to create assignment.");
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(buildSubmissionUrl(created.submission_token));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Success screen ─────────────────────────────────────────────────────────
  if (created) {
    const link = buildSubmissionUrl(created.submission_token);
    return (
      <div className="px-5 md:px-8 py-6">
        <div className="max-w-lg mx-auto md:mx-0">
          <div className="flex flex-col items-center text-center py-8 mb-6">
            <div className="w-16 h-16 bg-success-light rounded-full flex items-center justify-center mb-4">
              <Check size={28} className="text-success" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-1">Assignment created!</h3>
            <p className="text-sm text-text-muted">Share this link with your students</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 mb-6">
            <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
              <Link2 size={12} /> Submission Link
            </p>
            <div className="bg-surface rounded-xl px-4 py-3 border border-border mb-4">
              <p className="text-xs text-text-secondary font-medium break-all">{link}</p>
            </div>
            <button onClick={copyLink}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold
                transition-all ${copied
                  ? "bg-success-light text-success"
                  : "bg-sapphire text-white hover:bg-sapphire-dark"}`}>
              {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy Link</>}
            </button>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => navigate("/assignments")}>
              View Assignments
            </Button>
            <Button fullWidth onClick={() => {
              setCreated(null);
              setForm({ courseId: "", title: "", description: "", dueDate: "" });
            }}>
              New Assignment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ── Form ───────────────────────────────────────────────────────────────────
  return (
    <div className="px-5 md:px-8 py-6">
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary mb-6 font-medium">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="max-w-2xl">
        <div className="mb-7">
          <h1 className="text-xl md:text-2xl font-bold text-text-primary mb-1">Create assignment</h1>
          <p className="text-sm text-text-muted">A submission link will be generated for students</p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-6">
          {cLoading ? (
            <div className="h-14 animate-pulse bg-light-gray rounded-xl" />
          ) : (
            <SelectCourseDropdown courses={courses} value={form.courseId}
              onChange={(id) => setForm((f) => ({ ...f, courseId: id }))}
              label="Course" required />
          )}

          <InputGroup label="Assignment title" icon1={faHeading}
            placeholder="e.g. Binary Search Tree Implementation"
            id="title" value={form.title} onChange={handle("title")} required />

          <InputGroup label="Description (optional)" icon1={faAlignLeft}
            placeholder="Describe the task for students…"
            id="description" value={form.description} onChange={handle("description")}
            as="textarea" rows={4}
            hint="Visible to students on the submission page." />

          <div className="md:max-w-xs">
            <InputGroup label="Due date (optional)" icon1={faCalendar}
              type="date" id="dueDate"
              value={form.dueDate} onChange={handle("dueDate")} />
          </div>

          {error && (
            <div className="bg-danger-light border border-soft-blush rounded-xl px-4 py-3">
              <p className="text-xs text-danger font-medium">{error}</p>
            </div>
          )}

          <div className="pt-2 md:max-w-xs">
            <Button type="submit" fullWidth disabled={loading || !form.courseId || !form.title}>
              {loading ? "Creating…" : "Create & Generate Link"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
